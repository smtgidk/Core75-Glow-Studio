$ErrorActionPreference='Stop'
$work=Join-Path $env:TEMP ("urx-test-"+[Guid]::NewGuid())
New-Item -ItemType Directory -Path $work | Out-Null
$project=Split-Path $PSScriptRoot
$version=(Get-Content "$project\package.json" -Raw | ConvertFrom-Json).version
$page=[IO.File]::ReadAllText("$project\dist\URX-Glow-Studio-$version.html")
$hook='drawField();setInterval(drawField,33);'
if (!$page.Contains($hook)){throw 'App entry changed'}
$test=[IO.File]::ReadAllText("$PSScriptRoot\focus-parity.js")
$page=$page.Replace('<body>','<body><script>window.urxDesktop={onActivity:fn=>window.testPosition=fn};</script>').Replace($hook,$test)
[IO.File]::WriteAllText("$work\parity.html",$page)
$uri=([uri](Resolve-Path "$work\parity.html").Path).AbsoluteUri
& 'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe' --headless=new --disable-extensions --disable-gpu --no-first-run --user-data-dir="$work\profile" --virtual-time-budget=1000 --dump-dom $uri 2> "$work\edge.log" | Select-String '<title>' | ForEach-Object {$_.Line}
