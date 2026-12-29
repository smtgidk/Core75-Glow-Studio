using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

[assembly:AssemblyTitle("URX Glow Studio")]
[assembly:AssemblyProduct("URX Glow Studio")]
[assembly:AssemblyVersion("2.0.6.0")]

static class StudioLauncher
{
    public static byte[] Resource(string name)
    {
        using (var input=Assembly.GetExecutingAssembly().GetManifestResourceStream(name))
        using (var copy=new MemoryStream()) {
            input.CopyTo(copy);
            return copy.ToArray();
        }
    }

    [STAThread]
    static void Main()
    {
        AppDomain.CurrentDomain.AssemblyResolve+=delegate(object sender, ResolveEventArgs args) {
            string assembly=new AssemblyName(args.Name).Name;
            if (assembly!="Microsoft.Web.WebView2.Core" && assembly!="Microsoft.Web.WebView2.WinForms") return null;
            return Assembly.Load(Resource(assembly+".dll"));
        };
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        string root=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"URX Glow Studio","Desktop");
        string name=@"Local\URXGlowStudioDesktop";
#if TEST
        root=Path.GetFullPath("test-profile");
        name+=Process.GetCurrentProcess().Id;
#endif
        bool first,firstVersion;
        while (true) {
        using (var instance=new Mutex(true,name,out first))
        using (var version=new Mutex(true,name+"-2.0.6",out firstVersion))
        using (var signal=new EventWaitHandle(false,EventResetMode.AutoReset,name+"Show")) {
            if (!first) {
                if (!firstVersion) { signal.Set(); return; }
                if (MessageBox.Show("Another version of Glow Studio is running. Right-click its icon in the Windows system tray, choose Quit, then click Retry to open 2.0.6.",
                    "URX Glow Studio 2.0.6",MessageBoxButtons.RetryCancel,MessageBoxIcon.Information)==DialogResult.Retry) continue;
                return;
            }
            try {
                Directory.CreateDirectory(root);
                foreach (string file in new[]{"WebView2Loader.dll","Studio.html"})
                    File.WriteAllBytes(Path.Combine(root,file),Resource(file));
                Application.Run(new StudioWindow(root,signal));
            } catch (Exception e) { Failed(e); }
            return;
        }
        }
    }

    public static void Failed(Exception e)
    {
#if TEST
        File.WriteAllText("desktop-result.txt",e.ToString());
#else
        MessageBox.Show(e.Message+"\n\nCheck that the Microsoft Edge WebView2 Runtime is installed.",
            "URX Glow Studio",MessageBoxButtons.OK,MessageBoxIcon.Error);
#endif
    }
}

sealed partial class StudioWindow : Form
{
    [DllImport("dwmapi.dll")]
    static extern int DwmSetWindowAttribute(IntPtr hwnd, int attribute, ref int value, int size);
    protected override void OnHandleCreated(EventArgs e)
    {
        base.OnHandleCreated(e);
        // Retain system resizing, snap layouts and caption controls.
        int dark=1, caption=0x171317, text=0xfaf6f8;
        if (DwmSetWindowAttribute(Handle,20,ref dark,4)!=0)
            DwmSetWindowAttribute(Handle,19,ref dark,4);
        DwmSetWindowAttribute(Handle,35,ref caption,4);
        DwmSetWindowAttribute(Handle,36,ref text,4);
    }

    readonly WebView2 view=new WebView2 { Dock=DockStyle.Fill, DefaultBackgroundColor=Color.FromArgb(17,18,20) };
    readonly NotifyIcon tray;
    readonly ShortcutHost keys;
    readonly Core75 board;
    readonly ActivityPulse activity;
    volatile bool background,quitting;
    bool reactive;
#if !TEST
    bool trayHint;
#endif
    volatile bool connected;
    int generation,posted;
    volatile bool replaying;
    long deadline,lastOutput=-10000;
    [DllImport("user32.dll")] static extern IntPtr GetForegroundWindow();
    string keyMode="off", slots="";
    // Only continuously animated USB lighting is eligible for replay.
    // Retain at most four seconds of LED reports, never microphone, screen
    // or keyboard input. The queue lock never spans USB writes.
    readonly System.Collections.Generic.Queue<string> recent=new System.Collections.Generic.Queue<string>();
    readonly System.Threading.SemaphoreSlim writes=new System.Threading.SemaphoreSlim(1,1);
    long lastFrame;
    int replayIndex=-1,direction=-1;
    string[] replay;
    void ClearMotion()
    {
        lock(recent) {
            generation++;
            recent.Clear();
            replay=null;
            replaying=false;
        }
    }
    void SetBackground(bool value)
    {
        if (background==value) return;
        background=value;
        Send(value?"background":"foreground");
        SyncInputs();
    }
    void SyncInputs()
    {
        if (quitting) return;
        bool enabled=keyMode=="on" || (background && keyMode=="editing");
        Send(keys.Update(enabled,slots));
        if (!activity.Set(background&&reactive)) Send("activity-unavailable");
    }
    // Run independently of the form's message pump. Queue at most one
    // callback to request live output, even if the UI thread is blocked.
    void Tick(object unused)
    {
        int period=frameRate;
        long now=clock.ElapsedMilliseconds;
        long due=Interlocked.Read(ref deadline);
        if (quitting || period==0 || now<due) return;
        // Correct for coarse Windows timer granularity without queuing catch-up bursts.
        long next=due+period;
        if (next<=now) next=now+period;
        if (Interlocked.CompareExchange(ref deadline,next,due)!=due) return;
        if (background && IsLighting(period)) ContinueMotion(now);
        if (Interlocked.Exchange(ref posted,1)!=0) return;
        try {
            BeginInvoke((Action)delegate {
                Interlocked.Exchange(ref posted,0);
                if (!quitting && frameRate!=0) Send("frame");
            });
        } catch (InvalidOperationException) { Interlocked.Exchange(ref posted,0); }
    }

    async void ContinueMotion(long now)
    {
        if (now-Interlocked.Read(ref lastFrame)<105 || !writes.Wait(0)) return;
        try {
            string payload;
            lock(recent) {
                if (quitting || !background || !IsLighting(frameRate) || recent.Count<2) return;
                if (replay==null) {
                    replay=recent.ToArray();
                    replayIndex=replay.Length-1;
                    direction=-1;
                }
                if (replayIndex==0) direction=1;
                if (replayIndex==replay.Length-1) direction=-1;
                replayIndex+=direction;
                payload=replay[replayIndex];
                replaying=true;
            }
            await OutputFrame(payload).ConfigureAwait(false);
            Interlocked.Exchange(ref lastOutput,clock.ElapsedMilliseconds);
        } catch (Exception) {
            ClearMotion();
        } finally { writes.Release(); }
    }

    string Status()
    {
        if (!connected) return "Not connected";
        if (frameRate==0) return "No active stream";
        if (frameRate==125) return "Screen sync";
        if (frameRate==320) return "Wireless audio";
        if (clock.ElapsedMilliseconds-Interlocked.Read(ref lastOutput)>1000) return "Waiting for USB frames";
        if (replaying) return "Backup animation";
        return reactive?"Live USB · key lighting":"Live USB";
    }

    async Task OutputFrame(string payload)
    {
#if TEST
        await Task.Delay(1).ConfigureAwait(false);
        if(cancelFrames>0){cancelFrames--;throw new OperationCanceledException();}
        var frame=Core75.DecodeFrame(payload);
        for (int offset=0;offset<frame.Length;offset+=32)
            SimulateBoard("write",Convert.ToBase64String(frame,offset,32));
#else
        await board.WriteFrame(payload).ConfigureAwait(false);
#endif
    }
    readonly System.Windows.Forms.Timer heartbeat=new System.Windows.Forms.Timer { Interval=500 };
    readonly MenuItem pause;
    bool ready;
    // Only the batched USB path requests the faster clock. Retain legacy
    // 33 ms sessions and keep wireless audio and screen capture separate.
    static bool IsLighting(int ms) { return ms==16 || ms==33; }
    volatile int frameRate;
    readonly Stopwatch clock=Stopwatch.StartNew();
    readonly System.Threading.Timer frames;

    [DllImport("user32.dll", EntryPoint="SystemParametersInfoW", SetLastError=true)]
    static extern bool GetSmoothing(uint action, uint param, out int enabled, uint flags);
    [DllImport("user32.dll", EntryPoint="SystemParametersInfoW", SetLastError=true)]
    static extern bool SetSmoothing(uint action, uint param, IntPtr value, uint flags);
    static bool SmoothingDisabled()
    {
        int enabled;
        return GetSmoothing(0x004A,0,out enabled,0) && enabled==0;
    }
    void OfferSmoothing()
    {
        if (!SmoothingDisabled()) return;
        if (MessageBox.Show(this,"Windows font smoothing is off. This can make letters look jagged. Enable smooth screen fonts for your Windows account? This changes text in all apps. You can turn it off in Windows Performance Options.",
            "Smooth text in Windows",MessageBoxButtons.YesNo,MessageBoxIcon.Question,MessageBoxDefaultButton.Button2)!=DialogResult.Yes) return;
        if (!SetSmoothing(0x004B,1,IntPtr.Zero,3) || SmoothingDisabled())
            MessageBox.Show(this,"Open Windows Performance Options and enable Smooth edges of screen fonts.","Could not enable font smoothing");
    }

    public StudioWindow(string root, EventWaitHandle signal)
    {
        Text="URX Glow Studio 2.0.6";
        Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
        StartPosition=FormStartPosition.CenterScreen;
        BackColor=Color.FromArgb(17,18,20);
        MinimumSize=new Size(720,540);
        var area=Screen.PrimaryScreen.WorkingArea;
        Size=new Size(Math.Min(1440,area.Width),Math.Min(940,area.Height));
        Controls.Add(view);
        keys=new ShortcutHost(Handle);
        board=new Core75(Send);
        frames=new System.Threading.Timer(Tick,null,Timeout.Infinite,Timeout.Infinite);
        activity=new ActivityPulse(Handle);
        Deactivate+=delegate { SetBackground(true); };
        Activated+=delegate { SetBackground(false); };
        Resize+=delegate { if (WindowState==FormWindowState.Minimized) SetBackground(true); };
        pause=new MenuItem("Pause global shortcuts",delegate { Send(pause.Checked?"resume":"pause"); });
        tray=new NotifyIcon {
            Icon=Icon,Text=Text,Visible=true,
            ContextMenu=new ContextMenu(new[]{
                new MenuItem("Windows font smoothing...",delegate { if (SmoothingDisabled()) OfferSmoothing(); else MessageBox.Show("Windows font smoothing is enabled."); }),
                new MenuItem("Open Studio",delegate { RestoreWindow(); }),pause,new MenuItem("-"),
                new MenuItem("Quit",delegate { Quit(); })
            })
        };
        tray.DoubleClick+=delegate { RestoreWindow(); };
        FormClosing+=delegate(object sender,FormClosingEventArgs e) {
            if (!quitting && e.CloseReason==CloseReason.UserClosing) {
                e.Cancel=true;
                SetBackground(true);
                Hide();
#if !TEST
                if (!trayHint) {
                    trayHint=true;
                    tray.ShowBalloonTip(3000,"Studio is running in the tray",Status()+". Double-click the tray icon to reopen. Choose Quit to stop.",ToolTipIcon.Info);
                }
#endif
            }
        };
        FormClosed+=delegate {
            quitting=true;
            ready=false;
            frames.Dispose(); heartbeat.Dispose(); activity.Dispose(); keys.Dispose(); board.Dispose();
            tray.Visible=false; tray.Dispose(); view.Dispose();
        };
        heartbeat.Tick+=delegate {
            if (signal.WaitOne(0)) RestoreWindow();
            // Cover missed activation events when WebView2 owns the focus.
#if !TEST
            SetBackground(!Visible || WindowState==FormWindowState.Minimized || GetForegroundWindow()!=Handle);
#endif
            string text="URX Glow Studio · "+Status();
            if(tray.Text!=text)tray.Text=text;
            Send("beat");
        };

#if TEST
        Opacity=0;ShowInTaskbar=false;tray.Visible=false;
#endif
        Shown+=async delegate {
            try {
                CoreWebView2Environment.SetLoaderDllFolderPath(root);
                var options=new CoreWebView2EnvironmentOptions("--disable-background-timer-throttling --disable-renderer-backgrounding --disable-backgrounding-occluded-windows --disable-features=CalculateNativeWinOcclusion,IntensiveWakeUpThrottling");
#if !TEST
                if (SmoothingDisabled() && !File.Exists(Path.Combine(root,"font-prompt-seen"))) {
                    OfferSmoothing();
                    File.WriteAllText(Path.Combine(root,"font-prompt-seen"),"1");
                }
#endif
                var env=await CoreWebView2Environment.CreateAsync(null,Path.Combine(root,"Data"),options);
                await view.EnsureCoreWebView2Async(env);
                var core=view.CoreWebView2;
                var page=new Uri(Path.Combine(root,"Studio.html"));
                core.Settings.AreDevToolsEnabled=false;
                core.Settings.AreDefaultContextMenusEnabled=false;
                core.Settings.AreBrowserAcceleratorKeysEnabled=false;
                core.Settings.IsZoomControlEnabled=false;
                core.NavigationStarting+=(s,e)=>{e.Cancel=e.Uri!=page.AbsoluteUri || ready;};
                core.NewWindowRequested+=(s,e)=>{e.Handled=true;};
                core.WebMessageReceived+=(s,e)=>{
                    if (e.Source==page.AbsoluteUri) Receive(e.TryGetWebMessageAsString());
                };
                await core.AddScriptToExecuteOnDocumentCreatedAsync(System.Text.Encoding.UTF8.GetString(StudioLauncher.Resource("Bridge.js")));
                core.NavigationCompleted+=(s,e)=>{
                    if (!e.IsSuccess) {
                        if (!ready) { StudioLauncher.Failed(new IOException(e.WebErrorStatus.ToString())); Quit(); }
                        return;
                    }
                    ready=true; heartbeat.Start();
                    Send(background?"background":"foreground");
#if TEST
                    RunTest();
#endif
                };
                view.Source=page;
            } catch (Exception e) { StudioLauncher.Failed(e); Quit(); }
        };
    }

    void RestoreWindow()
    {
        Show();
        if (WindowState==FormWindowState.Minimized) WindowState=FormWindowState.Normal;
        Activate();
        view.Focus();
    }
    void Quit() { quitting=true; Close(); }
    void Send(string data)
    {
        if (data=="unplug") { connected=false; ClearMotion(); }
        if (!quitting && data!=null && view.CoreWebView2!=null)
            view.CoreWebView2.PostWebMessageAsString(data);
    }
    void BoardPosition(int led,bool down)
    {
        if (background && reactive && led>=0 && led<82)
            Send((down?"led-down:":"led-up:")+led);
    }
    protected override void WndProc(ref Message m)
    {
        if (m.Msg==0xff && !quitting && background && reactive && activity!=null) {
            bool down;
            int led=activity.Read(m.LParam,out down);
            BoardPosition(led,down);
        }
        if (m.Msg==0x0312 && keys!=null) { Send(keys.Lookup(m.WParam.ToInt32())); return; }
        base.WndProc(ref m);
    }
    async void Receive(string message)
    {
        if (message==null || message.Length>500) return;
        var parts=message.Split(new[]{':'},3);
        int ms,id;
        if (parts.Length==2 && parts[0]=="reactive") {
            reactive=parts[1]=="1";
            if (!activity.Set(reactive && background)) Send("activity-unavailable");
            return;
        }
        if (parts.Length==2 && parts[0]=="rate" && int.TryParse(parts[1],out ms)) {
            ClearMotion();
            frameRate=(ms==16 || (ms>=33 && ms<=2000))?ms:0;
            Interlocked.Exchange(ref deadline,clock.ElapsedMilliseconds+frameRate);
            int period=frameRate==0?Timeout.Infinite:Math.Min(15,frameRate);
            frames.Change(period,period);
            return;
        }
        if (parts.Length!=3) return;
        if (parts[0]=="keys") {
            pause.Checked=parts[1]=="off";
            keyMode=parts[1]; slots=parts[2];
            SyncInputs();
            return;
        }
        if (!int.TryParse(parts[0],out id)) return;
        string error="";
        bool motion=parts[1]=="motion";
        if (!motion) ClearMotion();
        await writes.WaitAsync();
        try {
            if (parts[1]=="frame" || motion) {
                int token;
                lock(recent){ token=generation; replay=null; replaying=false; }
                Interlocked.Exchange(ref lastFrame,clock.ElapsedMilliseconds);
                // Release USB ownership even when the window stops processing messages.
                await OutputFrame(parts[2]).ConfigureAwait(false);
                Interlocked.Exchange(ref lastOutput,clock.ElapsedMilliseconds);
                lock(recent) if (motion && token==generation && IsLighting(frameRate)) {
                    if (recent.Count>=(frameRate==16 ? 250 : 120)) recent.Dequeue();
                    recent.Enqueue(parts[2]);
                }
            } else {
#if TEST
                await Task.Yield();
                SimulateBoard(parts[1],parts[2]);
#else
                switch (parts[1]) {
                    case "open": board.Open(int.Parse(parts[2])); break;
                    case "write": await board.Write(parts[2]); break;
                    case "close": board.Dispose(); break;
                    default: return;
                }
#endif
                if (parts[1]=="open") connected=true;
                if (parts[1]=="close") connected=false;
            }
        } catch (OperationCanceledException) {
            // Preserve the failure type across the bridge regardless of OS language.
            error="USB_CANCELLED";
            ClearMotion();
        } catch (Exception ex) { error=ex.Message; ClearMotion(); }
        finally { writes.Release(); }
        string reply="reply:"+id+":"+error;
        if (InvokeRequired) {
            try { BeginInvoke((Action)delegate { Send(reply); }); }
            catch (InvalidOperationException) { /* Window already closed. */ }
        } else if (!quitting) Send(reply);
    }
}
