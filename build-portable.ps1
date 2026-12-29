param([string]$WebView2Sdk, [switch]$TestDesktop)

$ErrorActionPreference = 'Stop'
function Read-StudioFile([string]$Name) {
    return [IO.File]::ReadAllText((Join-Path $PSScriptRoot $Name))
}
$html = Read-StudioFile 'index.html'
$html = $html.Replace('  <link rel="manifest" href="manifest.webmanifest">','')
$icon = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $PSScriptRoot 'assets\studio-96.png')))
$html = $html.Replace('assets/studio-96.png',"data:image/png;base64,$icon")
$css = Read-StudioFile 'styles.css'
$html = $html -replace '<link rel="stylesheet" href="styles.css[^"]*">', '<style>INLINE_STYLES</style>'
$html = $html.Replace('INLINE_STYLES',$css)
foreach ($file in @('patterns.js','prism.js','colour.js','response.js','wireless.js','clock.js','shortcuts.js','cadence.js','playlists.js','app.js')) {
    $script = Read-StudioFile $file
    $tag = '<script src="' + [regex]::Escape($file) + '[^"]*"></script>'
    $html = ($html -replace $tag, '<script>INLINE_SCRIPT</script>').Replace('INLINE_SCRIPT',$script)
}
if ($html -match '<script src=|rel="stylesheet"') {throw 'Unexpected external dependency'}
$out = Join-Path $PSScriptRoot 'dist'
New-Item -ItemType Directory -Force -Path $out | Out-Null
$version = (Read-StudioFile 'package.json' | ConvertFrom-Json).version
$portable = Join-Path $out "URX-Glow-Studio-$version"
[IO.File]::WriteAllText("$portable.html",$html,[Text.UTF8Encoding]::new($false))
if ($env:OS -eq 'Windows_NT') {
    $compiler = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
    $sdkVersion = '1.0.2903.40'
    if (!$WebView2Sdk) {
        $WebView2Sdk = Join-Path $env:USERPROFILE ".nuget\packages\microsoft.web.webview2\$sdkVersion"
        if (!(Test-Path $WebView2Sdk)) {
            $WebView2Sdk = Join-Path $env:TEMP ("urx-webview2-" + [Guid]::NewGuid())
            $zip = "$WebView2Sdk.zip"
            Invoke-WebRequest -UseBasicParsing "https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/$sdkVersion/microsoft.web.webview2.$sdkVersion.nupkg" -OutFile $zip
            Expand-Archive -Path $zip -DestinationPath $WebView2Sdk
        }
    }
    $sdk = (Resolve-Path $WebView2Sdk).Path
    $managed = $native = $sdk
    if (Test-Path "$sdk\lib") {
        $managed = "$sdk\lib\net462"
        if (!(Test-Path $managed)) { $managed = "$sdk\lib\net45" }
        $native = "$sdk\runtimes\win-x64\native"
    }
    $options = @('/nologo','/codepage:65001','/target:winexe','/platform:x64','/optimize+',
        "/win32manifest:$PSScriptRoot\windows\Studio.manifest","/win32icon:$PSScriptRoot\assets\studio.ico",'/reference:System.Windows.Forms.dll','/reference:System.Drawing.dll',
        "/resource:$portable.html,Studio.html","/resource:$PSScriptRoot\windows\bridge.js,Bridge.js",
        "/resource:$native\WebView2Loader.dll,WebView2Loader.dll")
    foreach ($assembly in @('Microsoft.Web.WebView2.Core.dll','Microsoft.Web.WebView2.WinForms.dll')) {
        $options += @("/reference:$managed\$assembly","/resource:$managed\$assembly,$assembly")
    }
    $files = @("$PSScriptRoot\windows\StudioLauncher.cs","$PSScriptRoot\windows\ShortcutHost.cs","$PSScriptRoot\windows\Core75.cs","$PSScriptRoot\windows\ActivityPulse.cs")
    if ($TestDesktop) {
        $options += '/define:TEST'
        $files += "$PSScriptRoot\tests\DesktopTest.cs"
        $portable += '-test'
    }
    & $compiler @options "/out:$portable.exe" @files
    if ($LASTEXITCODE -ne 0) { throw 'Portable Windows build failed' }
}
