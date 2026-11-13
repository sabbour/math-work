param([string]$Token)

# Publishes the Math, CogAT, and Arabic practice apps plus the online save service to the Azure Static Web App.
# The token comes from: az staticwebapp secrets list -n math-practice-app -g math-practice-rg --query properties.apiKey -o tsv
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$out = Join-Path $env:TEMP "math-work-publish-$PID"
$site = Join-Path $out "site"
$api = Join-Path $out "api"

$files = @(
  "index.html", "adaptive.html", "adaptive-redirect.js", "adaptive.css", "staticwebapp.config.json",
  "section-tasks.js", "curriculum.js", "answer-checker.js", "math6plus-tasks.js",
  "adaptive-engine.js", "profiles.js", "profile-sync.js", "qrcodegen.js", "adaptive.js",
  "cogat.html", "cogat.css", "cogat-items.js", "cogat.js", "scores.js", "result-share.js",
  "arabic.html", "arabic.css", "arabic.js", "content\arabic\arabic-bank-source.json",
  "assets\NotoNaskhArabic.woff2", "assets\OFL-NotoNaskhArabic.txt"
)

try {
  New-Item -ItemType Directory -Path $site, $api -Force | Out-Null
  foreach ($file in $files) {
    $destination = Join-Path $site $file
    New-Item -ItemType Directory -Path (Split-Path -Parent $destination) -Force | Out-Null
    Copy-Item (Join-Path $root $file) $destination
  }
  Copy-Item (Join-Path $root "api\*") $api -Recurse -Exclude "node_modules"
  Push-Location $api
  npm ci --omit=dev --silent
  if ($LASTEXITCODE -ne 0) { throw "npm ci failed." }
  Pop-Location
  if (-not $Token) {
    $Token = az staticwebapp secrets list -n math-practice-app -g math-practice-rg --query properties.apiKey -o tsv
  }
  npx -y @azure/static-web-apps-cli deploy $site --api-location $api --api-language node --api-version 20 --env production --deployment-token $Token
  if ($LASTEXITCODE -ne 0) { throw "Deploy failed." }
} finally {
  Remove-Item -Recurse -Force $out -ErrorAction SilentlyContinue
}
