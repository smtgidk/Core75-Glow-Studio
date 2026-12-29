using System;
using System.Runtime.InteropServices;
using System.Text;

// USB Core75 only. Convert hardware positions directly to board LEDs.
// Do not translate input into characters or store a history of input.
internal sealed class ActivityPulse : IDisposable
{
    [StructLayout(LayoutKind.Sequential)]
    struct Device { public ushort Page, Usage; public uint Flags; public IntPtr Target; }
    [StructLayout(LayoutKind.Sequential)]
    struct Header { public uint Type,Size; public IntPtr Device,Param; }
    [StructLayout(LayoutKind.Sequential)]
    struct Report {
        public Header Header;
        public ushort Position,Flags;
        public uint Reserved,Unused1,Unused2;
    }
    [DllImport("user32.dll",SetLastError=true)]
    static extern bool RegisterRawInputDevices(Device[] devices,uint count,uint size);
    [DllImport("user32.dll",EntryPoint="GetRawInputData")]
    static extern uint ReadHeader(IntPtr input,uint cmd,out Header result,ref uint bytes,uint header);
    [DllImport("user32.dll",EntryPoint="GetRawInputData")]
    static extern uint ReadReport(IntPtr input,uint cmd,out Report result,ref uint bytes,uint header);
    [DllImport("user32.dll",CharSet=CharSet.Unicode)]
    static extern uint GetRawInputDeviceInfo(IntPtr device,uint cmd,StringBuilder name,ref uint size);

    readonly IntPtr window;
    bool listening;
    static readonly uint headerBytes=(uint)Marshal.SizeOf(typeof(Header));
    static readonly uint reportBytes=(uint)Marshal.SizeOf(typeof(Report));
    public ActivityPulse(IntPtr handle) { window=handle; }

    public bool Set(bool enabled)
    {
        if (enabled==listening) return true;
#if !TEST
        var keyboard=new Device {Page=1,Usage=6,Flags=enabled?0x100u:1u,Target=enabled?window:IntPtr.Zero};
        if (!RegisterRawInputDevices(new[]{keyboard},1,(uint)Marshal.SizeOf(typeof(Device)))) return false;
#endif
        listening=enabled;
        return true;
    }

    // Ordered identically to the six rows in the Core75 LED table.
    // 0x100 marks E0. Fn has no host event. The knob can emit mute.
    static readonly int[] positions={
        1,59,60,61,62,63,64,65,66,67,68,87,88,0x153,
        41,2,3,4,5,6,7,8,9,10,11,12,13,14,0x147,
        15,16,17,18,19,20,21,22,23,24,25,26,27,43,0x14f,
        58,30,31,32,33,34,35,36,37,38,39,40,28,0x149,
        42,44,45,46,47,48,49,50,51,52,53,54,0x148,0x151,
        29,0x15b,56,57,0x138,-1,0x14b,0x150,0x14d,0x120
    };
    internal static int Led(ushort position,ushort flags)
    {
        if (position==0 || position>127 || (flags&4)!=0) return -1;
        return Array.IndexOf(positions,position+((flags&2)!=0?256:0));
    }
    internal static bool Matches(string name)
    {
        return name.StartsWith(@"\\?\HID#VID_36B0&PID_3130&",StringComparison.OrdinalIgnoreCase)
            || name.StartsWith(@"\\?\HID#VID_36B0&PID_3130#",StringComparison.OrdinalIgnoreCase);
    }
    public int Read(IntPtr input,out bool down)
    {
        down=false;
        if (!listening) return -1;
        Header h;
        uint size=headerBytes;
        if (ReadHeader(input,0x10000005,out h,ref size,headerBytes)!=headerBytes ||
            h.Type!=1 || h.Device==IntPtr.Zero || h.Size!=reportBytes) return -1;
        var path=new StringBuilder(512);
        size=(uint)path.Capacity;
        if (GetRawInputDeviceInfo(h.Device,0x20000007,path,ref size)==uint.MaxValue ||
            !Matches(path.ToString())) return -1;
        Report r;
        size=reportBytes;
        if (ReadReport(input,0x10000003,out r,ref size,headerBytes)!=reportBytes) return -1;
        down=(r.Flags&1)==0;
        return Led(r.Position,r.Flags);
    }
    public void Dispose() { Set(false); }
}
