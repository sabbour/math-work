param([Parameter(Mandatory = $true)][string]$EdgePath)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$port = Get-Random -Minimum 42000 -Maximum 49000
$browserProfile = Join-Path $env:TEMP "math-work-browser-$PID"
$server = Start-Process -FilePath "python" -ArgumentList "-m", "http.server", $port, "--bind", "127.0.0.1" -WorkingDirectory $root -PassThru -WindowStyle Hidden

function Get-BrowserDom([string]$url, [string]$name, [int]$budget) {
  for ($attempt = 1; $attempt -le 3; $attempt++) {
    $profile = Join-Path $browserProfile "$name-$attempt"
    New-Item -ItemType Directory -Path $profile -Force | Out-Null
    $dom = (& $EdgePath --headless --disable-gpu --no-first-run --user-data-dir=$profile "--virtual-time-budget=$budget" --dump-dom $url 2>$null | Out-String)
    if ($LASTEXITCODE -eq 0 -and $dom.Length -gt 0) {
      return $dom
    }
    if ($attempt -eq 3) {
      throw "Edge could not load $name after 3 attempts (exit $LASTEXITCODE)."
    }
    Start-Sleep -Milliseconds 500
  }
}

try {
  $url = "http://127.0.0.1:$port/tests/access-browser.html"
  for ($attempt = 0; $attempt -lt 20; $attempt++) {
    try {
      Invoke-WebRequest -Uri $url -UseBasicParsing | Out-Null
      break
    } catch {
      Start-Sleep -Milliseconds 250
    }
  }
  $dom = Get-BrowserDom $url "access" 60000
  if ($dom -notmatch 'data-result="passed"') {
    throw "Browser access tests failed: $dom"
  }
  $adaptiveDom = Get-BrowserDom "http://127.0.0.1:$port/tests/adaptive-browser.html" "adaptive" 60000
  if ($adaptiveDom -notmatch 'data-result="passed"') {
    throw "Adaptive browser tests failed: $adaptiveDom"
  }
  node (Join-Path $root "tests\sharing-browser.cjs") $EdgePath
  if ($LASTEXITCODE -ne 0) { throw "Sharing browser tests failed." }
  node (Join-Path $root "tests\arabic-browser.cjs") $EdgePath
  if ($LASTEXITCODE -ne 0) { throw "Arabic browser tests failed." }
  $sampleUrl = "http://127.0.0.1:$port/sample-session.html"
  foreach ($profile in @("grade5", "grade1")) {
    $prefix = if ($profile -eq "grade5") { "G5P" } else { "G1P" }
    $sampleDom = Get-BrowserDom "${sampleUrl}?profile=$profile" $profile 5000
    $sampleCount = ([regex]::Matches($sampleDom, "data-question-id=`"${prefix}-S\d{2}-[CAF]\d{2}`"")).Count
    if ($sampleCount -ne 30) {
      throw "The $profile sample file rendered $sampleCount questions."
    }
  }
  Write-Output "Browser profile and access tests passed."
  Write-Output "Adaptive units, pause, reload, answers, and final results passed."
  Write-Output "Arabic fixed practice, passage feedback, pause/resume, scoring, and history passed."
  Write-Output "Both served sample profiles rendered 30 questions."
} finally {
  if (-not $server.HasExited) {
    Stop-Process -Id $server.Id
  }
  if (Test-Path $browserProfile) {
    Remove-Item -Recurse -Force $browserProfile -ErrorAction SilentlyContinue
  }
}
