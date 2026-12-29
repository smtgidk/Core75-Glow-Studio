# URX Glow Studio

**Version 2.0.6** · Independent RGB lighting software for the URX Core75 keyboard.

[Windows x64 app](dist/URX-Glow-Studio-2.0.6.exe?raw=true) · [Standalone HTML](dist/URX-Glow-Studio-2.0.6.html?raw=true)

## Getting started

1. Download the Windows app and open it on a PC with the WebView2 Runtime.
2. Connect your Core75 by USB and choose **Connect USB**. Close other keyboard configuration apps first.
3. Choose a lighting effect, adjust the colours and speed, then select **Apply to keyboard**.

The library includes 53 firmware modes and 633 Studio effects. Use USB for live lighting, music sync, screen sync, the clock and per-key editing. Choose **Connect 2.4G** for firmware effects over a paired receiver.

## Desktop controls

| Shortcut | Action |
| --- | --- |
| Shift + ↑ / ↓ | Next or previous effect |
| Shift + → / ← | Increase or decrease speed |
| Shift + Page Up / Page Down | Next or previous palette |
| Shift + 1–9 | Start a saved playlist |

Use **+** next to an effect to add it to a playlist. Closing the window keeps the Windows app running in the system tray. Choose **Quit** from the tray to stop it. Pause global shortcuts when you need Shift combinations for typing or text selection.

Background reactive lighting is optional. Enabling it lets Studio respond to Core75 key positions in other windows, including password fields. The app does not save a typing log. Use microphone and screen sync only when you want the corresponding capture active.

## Keyboard clock

Choose **Clock** and enable **Large digits** to alternate hours and minutes. A left marker indicates hours and a right marker indicates minutes. Adjust the position, interval, colours, local time offset and seconds bar in **Effect controls**.

## Browser edition

Open the standalone HTML in a WebHID-compatible browser. Keep the tab open for streamed effects. Browser suspension may pause animations.

## Build and test

Run `powershell -File .\build-portable.ps1` on Windows to build the standalone app. The build uses the .NET Framework compiler and WebView2 SDK. Run the Node test suites from PowerShell with `Get-ChildItem tests\*.cjs | ForEach-Object { node $_.FullName }`. The [Windows workflow](.github/workflows/release-windows.yml) also supports the Electron installer.

## Wireless notes

The app accepts the Core75's wired PID `3130` and the 2.4 GHz receiver PID `3002`. URX documents VIA and URX HUB over 2.4 GHz as experimental. Built-in firmware effects and basic settings can be changed over 2.4 GHz; Music Sync Equalizer uses a lower-bandwidth custom mode, while other continuous custom effects and Screen Sync require USB. Wireless writes are unacknowledged and the music animation may update more slowly than USB. 2.4 GHz is not Bluetooth. The keyboard must be paired to the receiver.

## Protocol basis

The app targets the Core75 QMK definitions (`VID 36B0`, wired `PID 3130`, receiver `PID 3002`, 82 RGB-matrix LEDs), QMK VIA Raw HID (`FF60:0061`), and the custom VIA values for per-LED HSV and brightness. The AULA F75 Max reference software has a separate protocol and is not used as the hardware target.

Sources reviewed: [URX Core75 QMK keyboard definition](https://github.com/ShadowHunterX222/qmk_firmware/tree/core75/keyboards/urx/core75), [wired VIA lighting menu](https://github.com/ShadowHunterX222/qmk_firmware/blob/core75/keyboards/urx/core75/URX_Core75_VIA.json), [2.4 GHz VIA lighting menu](https://github.com/ShadowHunterX222/qmk_firmware/blob/core75/keyboards/urx/core75/URX_Core75_VIA_24G.json), and [official URX software guide](https://wiki.urx.co.in/core75/software_firmware/).
