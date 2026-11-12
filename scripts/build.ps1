$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$edge = @(
  "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
  "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
) | Where-Object { Test-Path $_ } | Select-Object -First 1

if (-not $edge) {
  throw "Microsoft Edge is required to generate the PDFs."
}

Push-Location $root
try {
  node ".\scripts\validate-data.cjs"
  if ($LASTEXITCODE -ne 0) { throw "Dataset validation failed." }
  node ".\scripts\export-prompt-lists.cjs"
  if ($LASTEXITCODE -ne 0) { throw "Prompt-list generation failed." }
  node ".\scripts\validate-answers.cjs"
  if ($LASTEXITCODE -ne 0) { throw "Answer-checker validation failed." }
  node ".\scripts\validate-language.cjs"
  if ($LASTEXITCODE -ne 0) { throw "Language validation failed." }
  node --test ".\tests\adaptive-engine.test.cjs" ".\tests\profile-sync.test.cjs"
  if ($LASTEXITCODE -ne 0) { throw "Adaptive check validation failed." }
  & ".\scripts\validate-browser.ps1" -EdgePath $edge
  if ($LASTEXITCODE -ne 0) { throw "Browser access validation failed." }
  $buildStarted = Get-Date
  $student = ([Uri](Join-Path $root "print-student.html")).AbsoluteUri
  $parent = ([Uri](Join-Path $root "print-parent.html")).AbsoluteUri
  $pdfs = @(
    @{ Path = "$root\math-foundations-student.pdf"; Url = "${student}?profile=grade5"; Label = "Grade 5 student" },
    @{ Path = "$root\math-foundations-parent-key.pdf"; Url = "${parent}?profile=grade5"; Label = "Grade 5 parent" },
    @{ Path = "$root\grade1-math-foundations-student.pdf"; Url = "${student}?profile=grade1"; Label = "Grade 1 student" },
    @{ Path = "$root\grade1-math-foundations-parent-key.pdf"; Url = "${parent}?profile=grade1"; Label = "Grade 1 parent" }
  )
  $packetRoot = Join-Path $root "print-packets"
  New-Item -ItemType Directory -Path $packetRoot -Force | Out-Null
  foreach ($profile in @("grade5", "grade1")) {
    $prefix = if ($profile -eq "grade1") { "grade1-math-foundations" } else { "math-foundations" }
    for ($week = 1; $week -le 12; $week++) {
      $packet = "{0:D2}" -f $week
      $pdfs += @{
        Path = Join-Path $packetRoot "$prefix-week-$packet-student.pdf"
        Url = "${student}?profile=$profile&week=$week"
        Label = "$profile print week $week student"
      }
      $pdfs += @{
        Path = Join-Path $packetRoot "$prefix-week-$packet-parent-key.pdf"
        Url = "${parent}?profile=$profile&week=$week"
        Label = "$profile print week $week parent"
      }
    }
    for ($unit = 1; $unit -le 8; $unit++) {
      $packet = "{0:D2}" -f $unit
      $pdfs += @{
        Path = Join-Path $packetRoot "$prefix-unit-$packet-student.pdf"
        Url = "${student}?profile=$profile&unit=$unit"
        Label = "$profile unit $unit student"
      }
      $pdfs += @{
        Path = Join-Path $packetRoot "$prefix-unit-$packet-parent-key.pdf"
        Url = "${parent}?profile=$profile&unit=$unit"
        Label = "$profile unit $unit parent"
      }
    }
  }
  if ($pdfs.Count -ne 84 -or ($pdfs.Path | Sort-Object -Unique).Count -ne 84) {
    throw "The build must produce exactly 84 distinct PDF paths."
  }
  $edgeProfiles = Join-Path $env:TEMP "math-work-pdf-$PID"
  New-Item -ItemType Directory -Path $edgeProfiles | Out-Null
  $pdfIndex = 0
  foreach ($pdf in $pdfs) {
    $pdfIndex += 1
    $edgeProfile = Join-Path $edgeProfiles $pdfIndex
    $pdfStarted = Get-Date
    $edgeProcess = Start-Process -FilePath $edge -ArgumentList @(
      "--headless",
      "--disable-gpu",
      "--no-first-run",
      "--user-data-dir=$edgeProfile",
      "--no-pdf-header-footer",
      "--run-all-compositor-stages-before-draw",
      "--virtual-time-budget=5000",
      "--print-to-pdf=$($pdf.Path)",
      $pdf.Url
    ) -PassThru
    $pdfComplete = $false
    $previousSize = 0
    try {
      for ($attempt = 0; $attempt -lt 240; $attempt++) {
        Start-Sleep -Milliseconds 500
        if ($edgeProcess.HasExited -and $edgeProcess.ExitCode -ne 0) {
          throw "$($pdf.Label) PDF generation failed with exit code $($edgeProcess.ExitCode)."
        }
        if (-not (Test-Path $pdf.Path)) { continue }
        $file = Get-Item $pdf.Path
        if ($file.LastWriteTime -lt $pdfStarted -or $file.Length -lt 1024) { continue }
        if ($file.Length -eq $previousSize) {
          $bytes = [IO.File]::ReadAllBytes($pdf.Path)
          $ending = [Text.Encoding]::ASCII.GetString($bytes, $bytes.Length - 16, 16)
          if ($ending -match '%%EOF\s*$') {
            $pdfComplete = $true
            break
          }
        }
        $previousSize = $file.Length
      }
      if (-not $pdfComplete) { throw "$($pdf.Label) PDF generation exceeded 120 seconds without a complete file." }
    } finally {
      if (-not $edgeProcess.HasExited) { Stop-Process -Id $edgeProcess.Id }
    }
    Write-Output "PDF $pdfIndex/84: $($pdf.Label)"
  }
  $lastSizes = ""
  $stableReads = 0
  for ($attempt = 0; $attempt -lt 30 -and $stableReads -lt 2; $attempt++) {
    Start-Sleep -Seconds 1
    if (($pdfs | Where-Object { -not (Test-Path $_.Path) }).Count -gt 0) {
      continue
    }
    $files = $pdfs | ForEach-Object { Get-Item $_.Path }
    $sizes = ($files | ForEach-Object Length) -join ":"
    if (($files | Where-Object LastWriteTime -lt $buildStarted).Count -eq 0 -and $sizes -eq $lastSizes) {
      $stableReads += 1
    } else {
      $stableReads = 0
    }
    $lastSizes = $sizes
  }
  if ($stableReads -lt 2) { throw "Generated PDF files did not stabilize." }
  python ".\scripts\validate-pdfs.py"
  if ($LASTEXITCODE -ne 0) { throw "PDF validation failed." }
} finally {
  if ($edgeProfiles -and (Test-Path $edgeProfiles)) {
    Start-Sleep -Milliseconds 500
    Remove-Item -Recurse -Force $edgeProfiles -ErrorAction SilentlyContinue
  }
  Pop-Location
}
