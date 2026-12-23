param([int]$Port = 8080)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
$mime = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".ico"  = "image/x-icon"
  ".md"   = "text/plain; charset=utf-8"
}

$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $Port)
try {
  $listener.Start()
} catch {
  Write-Host "Port $Port is not available. Close the process using it or change -Port." -ForegroundColor Red
  exit 1
}

Write-Host ""
Write-Host "Career Radar local server is running" -ForegroundColor Cyan
Write-Host "PC   : http://localhost:$Port/"
try {
  $ips = Get-NetIPAddress -AddressFamily IPv4 -ErrorAction Stop |
    Where-Object { $_.IPAddress -notlike "127.*" -and $_.IPAddress -notlike "169.254.*" } |
    Select-Object -ExpandProperty IPAddress
  if ($ips) {
    foreach ($ip in $ips) { Write-Host "Phone: http://$($ip):$Port/   (same Wi-Fi as PC)" -ForegroundColor Green }
  }
} catch { }
Write-Host "Press Ctrl+C to stop." -ForegroundColor DarkGray
Write-Host ""

function Send-Response($stream, [int]$code, [string]$type, [byte[]]$body) {
  $reason = "OK"
  if ($code -ne 200) { $reason = "Not Found" }
  $head = "HTTP/1.1 $code $reason`r`nContent-Type: $type`r`nContent-Length: $($body.Length)`r`nCache-Control: no-cache`r`nConnection: close`r`n`r`n"
  $hb = [System.Text.Encoding]::ASCII.GetBytes($head)
  $stream.Write($hb, 0, $hb.Length)
  if ($body.Length -gt 0) { $stream.Write($body, 0, $body.Length) }
  $stream.Flush()
}

while ($true) {
  $client = $listener.AcceptTcpClient()
  try {
    $client.ReceiveTimeout = 3000
    $stream = $client.GetStream()
    $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII, $false, 4096, $true)
    $requestLine = $reader.ReadLine()
    while ($true) {
      $line = $reader.ReadLine()
      if ($null -eq $line -or $line.Length -eq 0) { break }
    }
    if ([string]::IsNullOrWhiteSpace($requestLine)) { $client.Close(); continue }
    $parts = $requestLine.Split(" ")
    $rawUrl = if ($parts.Length -ge 2) { $parts[1] } else { "/" }
    $path = [System.Uri]::UnescapeDataString(($rawUrl -split "\?")[0])
    if ($path -eq "/" -or $path -eq "") { $path = "/index.html" }
    $full = [System.IO.Path]::GetFullPath((Join-Path $root $path.TrimStart("/")))
    if (-not $full.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase) -or -not (Test-Path -LiteralPath $full -PathType Leaf)) {
      $b = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
      Send-Response $stream 404 "text/plain; charset=utf-8" $b
    } else {
      $bytes = [System.IO.File]::ReadAllBytes($full)
      $ext = [System.IO.Path]::GetExtension($full).ToLower()
      $type = if ($mime.ContainsKey($ext)) { $mime[$ext] } else { "application/octet-stream" }
      Send-Response $stream 200 $type $bytes
    }
  } catch {
  } finally {
    try { $client.Close() } catch { }
  }
}
