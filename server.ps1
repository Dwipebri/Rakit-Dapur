param(
  [int]$Port = 8080
)

$ErrorActionPreference = "Stop"
$Root = (Resolve-Path $PSScriptRoot).Path

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".jpg"  = "image/jpeg"
  ".jpeg" = "image/jpeg"
  ".png"  = "image/png"
  ".svg"  = "image/svg+xml"
  ".webp" = "image/webp"
  ".ico"  = "image/x-icon"
}

$LocalIps = [System.Net.Dns]::GetHostAddresses([System.Net.Dns]::GetHostName()) |
  Where-Object {
    $_.AddressFamily -eq [System.Net.Sockets.AddressFamily]::InterNetwork -and
    -not $_.IPAddressToString.StartsWith("127.") -and
    -not $_.IPAddressToString.StartsWith("169.254.")
  } |
  Select-Object -ExpandProperty IPAddressToString

$Listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Any, $Port)
$Listener.Start()

Write-Host ""
Write-Host "==========================================================" -ForegroundColor DarkYellow
Write-Host "  RAKIT DAPUR - SERVER LAPTOP & HANDPHONE AKTIF" -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor DarkYellow
Write-Host "  Buka di Laptop/PC  : http://localhost:$Port" -ForegroundColor Cyan
if ($LocalIps) {
  foreach ($ip in $LocalIps) {
    Write-Host "  Buka di Handphone  : http://${ip}:$Port  (pastikan Wi-Fi sama)" -ForegroundColor Yellow
  }
} else {
  Write-Host "  Buka di Handphone  : Sambungkan laptop ke Wi-Fi, lalu pakai IP Wi-Fi laptop:$Port" -ForegroundColor Yellow
}
Write-Host "  Tekan Ctrl + C untuk menghentikan server." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor DarkYellow
Write-Host ""

Start-Process "http://localhost:$Port"

try {
  while ($true) {
    $Client = $Listener.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Reader = New-Object System.IO.StreamReader($Stream, [System.Text.Encoding]::ASCII, $false, 4096, $true)
      $RequestLine = $Reader.ReadLine()
      while ($true) {
        $HeaderLine = $Reader.ReadLine()
        if ([string]::IsNullOrEmpty($HeaderLine)) { break }
      }

      if ($RequestLine -match '^(GET|HEAD)\s+([^\s]+)\s+HTTP') {
        $Method = $Matches[1]
        $RawUrl = $Matches[2]
        $PathOnly = ($RawUrl -split '\?')[0]
        if ($PathOnly -eq "/") { $PathOnly = "/index.html" }

        $DecodedRel = [System.Uri]::UnescapeDataString($PathOnly).TrimStart('/') -replace '/', '\'
        $Candidate = [System.IO.Path]::GetFullPath((Join-Path $Root $DecodedRel))

        if ($Candidate.StartsWith($Root, [System.StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $Candidate -PathType Leaf)) {
          $Ext = [System.IO.Path]::GetExtension($Candidate).ToLowerInvariant()
          $Mime = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
          $Bytes = [System.IO.File]::ReadAllBytes($Candidate)
          $HeaderText = "HTTP/1.1 200 OK`r`nContent-Type: $Mime`r`nContent-Length: $($Bytes.Length)`r`nConnection: close`r`n`r`n"
          $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($HeaderText)
          $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
          if ($Method -eq "GET") {
            $Stream.Write($Bytes, 0, $Bytes.Length)
          }
        } else {
          $NotFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
          $HeaderText = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($NotFound.Length)`r`nConnection: close`r`n`r`n"
          $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($HeaderText)
          $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
          $Stream.Write($NotFound, 0, $NotFound.Length)
        }
      }
      $Stream.Flush()
    } catch {
      # Ignore aborted client connections
    } finally {
      $Client.Close()
    }
  }
} finally {
  $Listener.Stop()
}
