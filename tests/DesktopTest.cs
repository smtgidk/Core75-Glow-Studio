using System;
using System.Collections.Generic;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;

// Only compiled into the isolated -test build. Use the real JS bridge and
// native clocks, with simulated VIA replies and no OS hotkey registrations.
sealed partial class StudioWindow
{
    int count,lit;
    volatile int cancelFrames;
    int sourceLevel;
    readonly HashSet<string> unique=new HashSet<string>();
    void SimulateBoard(string command,string payload)
    {
        if (command!="write") return;
        var buffer=Convert.FromBase64String(payload);
        if (buffer[0]==7 && buffer[1]==0) {
            if (buffer[2]==2) {
                if (buffer[3]==27) sourceLevel=Math.Max(sourceLevel,(int)buffer[5+45-27]);
                for(int i=5;i<5+buffer[4];i++) if(buffer[i]!=0){lit++;break;}
            }
            if (buffer[2]==1 && buffer[3]==0) { count++; unique.Add(payload); }
            return;
        }
        if (buffer[0]==1) buffer[2]=13;
        else if (buffer[1]==3 && buffer[0]==8) buffer[3]=new byte[]{0,175,1,112}[buffer[2]];
        else if (buffer[2]==3) buffer[3]=1;
        Send("input:"+Convert.ToBase64String(buffer));
    }
    async Task Check(string code,string label)
    {
        if (await view.ExecuteScriptAsync(code)!="true") {
            string info=await view.ExecuteScriptAsync(@"[document.title,document.querySelector('.toast')?.textContent,document.querySelector('#list-now')?.textContent,document.querySelector('.effect-card.selected')?.dataset.effect,window.testError]");
            throw new Exception(label+" / "+info);
        }
    }
    void Press(Keys key)
    {
        if (keys.Lookup((int)key)==null) throw new Exception("Unregistered "+key);
        var msg=Message.Create(Handle,0x312,(IntPtr)(int)key,IntPtr.Zero);
        WndProc(ref msg);
    }
    async void RunTest()
    {
        try {
            await Check(@"!!window.urxDesktop && document.querySelectorAll('.effect-card').length>100","App boot");
            if (File.Exists("desktop-result.txt")) {
                await Task.Delay(500);
                await Check(@"document.querySelectorAll('#list-slots .filled').length===2","Reload saved lists");
                Press(Keys.D9);
                await Task.Delay(500);
                await Check(@"document.querySelector('#list-now').textContent.startsWith('Playlist 9')","Restored hotkey");
                File.AppendAllText("desktop-result.txt"," PASS restart.");
                Quit();
                return;
            }
            await view.ExecuteScriptAsync(@"window.q=s=>document.querySelector(s);
              window.Worker=class {postMessage(){} terminate(){}};
              addEventListener('error',e=>window.testError=e.message);
              q('#connect-usb').onclick().then(()=>window.connected=true);");
            for (int i=0;i<50 && await view.ExecuteScriptAsync("!!window.connected")!="true";i++) await Task.Delay(150);
            await Check("!!window.connected&&!q('#disconnect').hidden","Connect");
            await view.ExecuteScriptAsync(@"q('#list-heart').click();
                q('#list-add').click();q('#list-interval').value=5;q('#list-interval').dispatchEvent(new Event('change'));
                q('[data-effect=""3000""]').click()");
            await Task.Delay(500);
            await view.ExecuteScriptAsync(@"q('#list-add').click();
                q('[data-slot=""9""]').click();q('#list-add').click();");
            await Check(@"JSON.parse(localStorage.getItem('urx-playlists-v1'))[0].ids.join()==='1,3000'","Build playlist");
            // Lose focus with an editor still selected, then suppress renderer
            // frame delivery completely. The Windows queue must still move.
            SetBackground(false);
            await view.ExecuteScriptAsync(@"window.hasFocusOriginal=document.hasFocus;
                document.hasFocus=()=>true;q('#list-name').focus();

                window.canRender=true;

                window.postToHost=chrome.webview.postMessage.bind(chrome.webview);
                chrome.webview.postMessage=(s)=>{if(!canRender&&s.includes(':motion:')){window.intercepted=s;return;}postToHost(s)};");
            await Task.Delay(250);
            if (keys.Lookup((int)Keys.D1)!=null) throw new Exception("Editor guard missing");
            OnDeactivate(EventArgs.Empty);
            await Task.Delay(180);
            Press(Keys.Right);
            await Task.Delay(250);
            await Check("Number(q('#quick-speed').value)===125","Background speed shortcut");
            await view.ExecuteScriptAsync(@"document.hasFocus=window.hasFocusOriginal;q('#list-name').blur();");
            WindowState=FormWindowState.Minimized;
            int before=count;
            await Task.Delay(1300);
            int minimized=count-before;
            if (minimized<6) throw new Exception("Only "+minimized+" frames while minimized");
            before=count;
            unique.Clear();
            await view.ExecuteScriptAsync(@"window.canRender=false");
            await Task.Delay(180);
            int stalledStart=count;
            // A real UI-thread block must not stop the native output timer.
            System.Threading.Thread.Sleep(850);
            int independent=count-stalledStart;
            if(independent<8)throw new Exception("UI stall froze playback: "+independent);
            int recovered=count-before;
            if(recovered<8 || unique.Count<3)throw new Exception("Renderer stall froze output: "+recovered);
            // Releasing the intercepted request resumes live frame creation.
            await view.ExecuteScriptAsync(@"window.canRender=true;chrome.webview.postMessage=window.postToHost;postToHost(window.intercepted)");
            await Task.Delay(300);
            if (ActivityPulse.Led(30,0)!=45 || ActivityPulse.Led(30,1)!=45 ||
                ActivityPulse.Led(0x4d,2)!=80 || ActivityPulse.Led(0x4d,0)!=-1 ||
                ActivityPulse.Led(54,0)!=69 || ActivityPulse.Led(56,2)!=76 ||
                ActivityPulse.Matches(@"\\?\HID#VID_36B0&PID_3002&MI_00") ||
                !ActivityPulse.Matches(@"\\?\HID#VID_36B0&PID_3130&MI_00"))
                throw new Exception("Incorrect device or position");
            await view.ExecuteScriptAsync(@"window.confirm=()=>true;q('#typing-enabled').click();q('[data-effect=""4000""]').click()");
            await Task.Delay(400);
            if(!reactive||recent.Count!=0)throw new Exception("Reactive mode or replay reset failed");
            lit=0;
            await Task.Delay(250);
            if(lit>0)throw new Exception("Idle glow");
            sourceLevel=0;
            BoardPosition(ActivityPulse.Led(30,0),true);
            await Task.Delay(250);
            if(lit==0 || sourceLevel<60)throw new Exception("A did not ignite at LED 45");
            BoardPosition(ActivityPulse.Led(30,1),false);
            await view.ExecuteScriptAsync(@"q('#typing-enabled').click()");
            await Task.Delay(150);
            if(reactive)throw new Exception("Pulse disable failed");
            await view.ExecuteScriptAsync(@"q('[data-effect=""3000""]').click()");
            await Task.Delay(500);
            Close();
            if (Visible || quitting) throw new Exception("Close to tray failed");
            // Reproduce the native cancellation reported after switching windows.
            cancelFrames=4;
            await Task.Delay(1500);
            if(cancelFrames!=0)throw new Exception("Canceled frame recovery stopped early");
            int closedStart=count;
            await Task.Delay(2400);
            int closedFrames=count-closedStart;
            if(closedFrames<15 || !Status().StartsWith("Live USB")) throw new Exception("Tray lost live frames: "+Status());
            if (keys.Lookup((int)Keys.D2)!=null) throw new Exception("Empty slot registered");
            Press(Keys.D1);
            await Task.Delay(700);
            await Check("q('.effect-card.selected').dataset.effect==='1'","Shortcut 1");
            before=count;
            unique.Clear();
            await Task.Delay(6600);
            int hidden=count-before,changing=unique.Count;
            await Check("q('.effect-card.selected').dataset.effect==='3000'","Hidden playlist timer");
            if (hidden<6 || unique.Count<2) throw new Exception("Frozen while hidden: "+hidden+" / "+unique.Count);
            Press(Keys.D9);
            await Task.Delay(500);
            await Check("q('#list-now').textContent.startsWith('Playlist 9')","Shortcut 9");
            RestoreWindow();
            await Task.Delay(350);
            await Check("!document.hidden&&!window.testError","Restore");
            File.WriteAllText("desktop-result.txt","PASS. Recovered four canceled tray frames. UI blocked "+independent+" frames. After X "+closedFrames+" frames. Background shortcuts, pulses, idle darkness, renderer stall "+recovered+" frames. Minimized "+minimized+" frames. Hidden "+hidden+" frames, "+changing+" unique packets. Timed transition, slots 1 and 9, restore.");
        } catch (Exception e) { StudioLauncher.Failed(e); }
        Quit();
    }
}
