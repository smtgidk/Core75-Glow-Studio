using System;
using System.IO;
using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Threading.Tasks;
using Microsoft.Win32.SafeHandles;

// Only the vendor VIA collection is opened for I/O. The normal keyboard
// collection is never read. Windows includes a report ID byte even for ID 0.
internal sealed class Core75 : IDisposable
{
    [StructLayout(LayoutKind.Sequential)]
    struct InterfaceInfo { public int Size; public Guid Class; public int Flags; public IntPtr Reserved; }
    [StructLayout(LayoutKind.Sequential, Size=64)]
    struct Capabilities { public ushort Usage, Page, Input, Output; }

    [DllImport("hid.dll")] static extern void HidD_GetHidGuid(out Guid guid);
    [DllImport("hid.dll")] static extern bool HidD_GetPreparsedData(SafeFileHandle handle, out IntPtr data);
    [DllImport("hid.dll")] static extern bool HidD_FreePreparsedData(IntPtr data);
    [DllImport("hid.dll")] static extern int HidP_GetCaps(IntPtr data, out Capabilities caps);
    [DllImport("setupapi.dll", CharSet=CharSet.Unicode, SetLastError=true)]
    static extern IntPtr SetupDiGetClassDevs(ref Guid guid, string enumerator, IntPtr parent, uint flags);
    [DllImport("setupapi.dll", SetLastError=true)]
    static extern bool SetupDiEnumDeviceInterfaces(IntPtr set, IntPtr device, ref Guid guid, uint index, ref InterfaceInfo info);
    [DllImport("setupapi.dll", CharSet=CharSet.Unicode, SetLastError=true)]
    static extern bool SetupDiGetDeviceInterfaceDetail(IntPtr set, ref InterfaceInfo info, IntPtr ptr, uint size, out uint needed, IntPtr device);
    [DllImport("setupapi.dll")] static extern bool SetupDiDestroyDeviceInfoList(IntPtr set);
    [DllImport("kernel32.dll", CharSet=CharSet.Unicode, SetLastError=true)]
    static extern SafeFileHandle CreateFile(string path, uint access, uint share, IntPtr security, uint mode, uint flags, IntPtr template);
    [DllImport("kernel32.dll")] static extern bool CancelIoEx(SafeFileHandle handle, IntPtr overlapped);

    readonly Action<string> send;
    FileStream stream;
    public Core75(Action<string> send) { this.send=send; }

    static bool IsVia(string path)
    {
        using (var h=CreateFile(path,0,3,IntPtr.Zero,3,0,IntPtr.Zero)) {
            IntPtr data;
            if (h.IsInvalid || !HidD_GetPreparsedData(h,out data)) return false;
            try {
                Capabilities caps;
                return HidP_GetCaps(data,out caps)==0x110000 && caps.Page==0xff60 &&
                    caps.Usage==0x61 && caps.Input==33 && caps.Output==33;
            } finally { HidD_FreePreparsedData(data); }
        }
    }
    static string Find(int product)
    {
        if (product!=0x3130 && product!=0x3002) throw new ArgumentException("Unsupported device.");
        string match="vid_36b0&pid_"+product.ToString("x4");
        Guid guid;
        HidD_GetHidGuid(out guid);
        var set=SetupDiGetClassDevs(ref guid,null,IntPtr.Zero,0x12);
        if (set==new IntPtr(-1)) throw new Win32Exception();
        try {
            var info=new InterfaceInfo { Size=Marshal.SizeOf(typeof(InterfaceInfo)) };
            for (uint i=0; SetupDiEnumDeviceInterfaces(set,IntPtr.Zero,ref guid,i,ref info); i++) {
                uint length;
                SetupDiGetDeviceInterfaceDetail(set,ref info,IntPtr.Zero,0,out length,IntPtr.Zero);
                if (length<8) continue;
                var buf=Marshal.AllocHGlobal((int)length);
                try {
                    Marshal.WriteInt32(buf,IntPtr.Size==8?8:6);
                    if (!SetupDiGetDeviceInterfaceDetail(set,ref info,buf,length,out length,IntPtr.Zero)) continue;
                    string path=Marshal.PtrToStringUni(IntPtr.Add(buf,4));
                    if (path.IndexOf(match,StringComparison.OrdinalIgnoreCase)>=0 && IsVia(path)) return path;
                } finally { Marshal.FreeHGlobal(buf); }
            }
        } finally { SetupDiDestroyDeviceInfoList(set); }
        throw new IOException(product==0x3130 ? "Core75 VIA interface not found. Check the USB cable and wired mode." :
            "Core75 receiver not found. Plug in the 2.4 GHz receiver, switch modes and wake the keyboard.");
    }
    public void Open(int product)
    {
        Dispose();
        var handle=CreateFile(Find(product),0xc0000000,3,IntPtr.Zero,3,0x40000000,IntPtr.Zero);
        if (handle.IsInvalid) throw new Win32Exception();
        stream=new FileStream(handle,FileAccess.ReadWrite,1,true);
        ReadReports(stream);
    }
    async void ReadReports(FileStream device)
    {
        var report=new byte[33];
        try {
            while (stream==device && await device.ReadAsync(report,0,33)==33) {
                if (stream==device && report[0]==0) send("input:"+Convert.ToBase64String(report,1,32));
            }
        } catch (IOException) {} catch (ObjectDisposedException) {} catch (OperationCanceledException) {}
        if (stream==device) { Dispose(); send("unplug"); }
    }
    // Only complete, ordered Core75 DIRECT frames are accepted on this path.
    public static byte[] DecodeFrame(string payload)
    {
        var data=Convert.FromBase64String(payload);
        if (data.Length!=352) throw new IOException("Incomplete lighting frame.");
        for (int i=0;i<11;i++) {
            int offset=i*32, size=i<7?13:27, start=(i<7?i:i-7)*size;
            if (data[offset]!=7 || data[offset+1]!=0 || data[offset+2]!=(i<7?1:2)
                || data[offset+3]!=start || data[offset+4]!=Math.Min(size,82-start))
                throw new IOException("Unexpected lighting packet.");
        }
        return data;
    }
    public async Task WriteFrame(string payload)
    {
        var device=stream;
        if (device==null) throw new IOException("Connect the keyboard first.");
        var data=DecodeFrame(payload);
        var report=new byte[33];
        for (int offset=0;offset<data.Length;offset+=32) {
            Buffer.BlockCopy(data,offset,report,1,32);
            await device.WriteAsync(report,0,report.Length).ConfigureAwait(false);
        }
    }

    public Task Write(string payload)
    {
        if (stream==null) throw new IOException("Connect the keyboard first.");
        var data=Convert.FromBase64String(payload);
        if (data.Length!=32 || !(data[0]==1 || ((data[0]==7 || data[0]==8) && (data[1]==3 || data[1]==0))
            || (data[0]==9 && data[1]==3))) throw new ArgumentException("Invalid lighting report.");
        var bytes=new byte[33];
        Buffer.BlockCopy(data,0,bytes,1,32);
        return stream.WriteAsync(bytes,0,bytes.Length);
    }
    public void Dispose()
    {
        var previous=stream;
        stream=null;
        if (previous!=null) {
            CancelIoEx(previous.SafeFileHandle,IntPtr.Zero);
            previous.Dispose();
        }
    }
}
