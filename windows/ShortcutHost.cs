using System;
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Windows.Forms;

internal sealed class ShortcutHost : IDisposable
{
#if TEST
    static bool RegisterHotKey(IntPtr handle, int id, uint modifiers, uint vk) { return id==vk && modifiers==0x4004; }
    static bool UnregisterHotKey(IntPtr handle, int id) { return true; }
#else
    [DllImport("user32.dll", SetLastError=true)]
    static extern bool RegisterHotKey(IntPtr handle, int id, uint modifiers, uint vk);
    [DllImport("user32.dll")] static extern bool UnregisterHotKey(IntPtr handle, int id);
#endif
    readonly Dictionary<int,string> active=new Dictionary<int,string>();
    readonly IntPtr window;
    public ShortcutHost(IntPtr handle) { window=handle; }

    public string Update(bool enabled,string slots)
    {
        var wanted=new Dictionary<int,string>();
        if (enabled) {
            wanted[(int)Keys.Up]="ArrowUp";
            wanted[(int)Keys.Down]="ArrowDown";
            wanted[(int)Keys.Right]="ArrowRight";
            wanted[(int)Keys.Left]="ArrowLeft";
            wanted[(int)Keys.PageUp]="PageUp";
            wanted[(int)Keys.PageDown]="PageDown";
            foreach (char digit in slots)
                if (digit>='1' && digit<='9') wanted[(int)digit]="Digit"+digit;
        }
        foreach (var code in new List<int>(active.Keys)) {
            if (wanted.ContainsKey(code)) continue;
            UnregisterHotKey(window,code);
            active.Remove(code);
        }
        var failed=new List<string>();
        bool denied=false;
        foreach (var pair in wanted) {
            if (active.ContainsKey(pair.Key)) continue;
            // MOD_SHIFT | MOD_NOREPEAT. Only explicitly enabled chords are reserved.
            if (RegisterHotKey(window,pair.Key,0x4004,(uint)pair.Key)) active.Add(pair.Key,pair.Value);
            else {
                if (Marshal.GetLastWin32Error()==5) denied=true;
                failed.Add(pair.Value);
            }
        }
        if (denied && active.Count==0) return "denied";
        return "ready:"+String.Join(",",failed);
    }
    public string Lookup(int id)
    {
        string key;
        return active.TryGetValue(id,out key)?key:null;
    }
    public void Dispose() { Update(false,""); }
}
