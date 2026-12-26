# Opens the site from this folder, with the "Adjust" tool in the map room.
#
#   powershell -ExecutionPolicy Bypass -File tools\edit.ps1
#
# "Save" there writes the new position into data/maps.js in this folder and
# nowhere else. The public site changes only through a pull request.
# Press Ctrl + C to stop.
param([int]$Port = 8125, [switch]$NoBrowser)

$root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..')).TrimEnd('\') + '\'
$list = Join-Path $root 'data\maps.js'
$home_ = "http://localhost:$Port"
$utf8 = New-Object Text.UTF8Encoding $false
$dot = [Globalization.CultureInfo]::InvariantCulture
$types = @{ '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'; '.js' = 'text/javascript; charset=utf-8'; '.svg' = 'image/svg+xml'; '.png' = 'image/png'; '.jpg' = 'image/jpeg' }

function Save-Corners($request) {
  # only our own page may save: other sites cannot send this header or this origin
  if ($request.Headers['Origin'] -ne $home_ -or $request.Headers['X-Map-Room'] -ne 'adjust') { return 403, 'Not allowed' }
  if ($request.ContentLength64 -lt 1 -or $request.ContentLength64 -gt 4000) { return 400, 'Unexpected size' }
  $asked = (New-Object IO.StreamReader($request.InputStream, $utf8)).ReadToEnd() | ConvertFrom-Json

  $corners = @($asked.corners)
  if ($corners.Count -ne 4) { return 400, 'Four corners are needed' }
  $pairs = @()
  foreach ($corner in $corners) {
    if (@($corner).Count -ne 2) { return 400, 'Each corner needs two numbers' }
    $east = [double]$corner[0]; $north = [double]$corner[1]
    if (-not ([Math]::Abs($east) -le 180 -and [Math]::Abs($north) -le 85)) { return 400, 'Not a place on the map' }
    $pairs += '[' + $east.ToString('0.######', $dot) + ', ' + $north.ToString('0.######', $dot) + ']'
  }

  # the map is found by its source page; only its corners line is replaced
  $text = [IO.File]::ReadAllText($list, $utf8)
  $source = 'source: "' + $asked.source + '"'
  $at = $text.IndexOf($source, [StringComparison]::Ordinal)
  if ($at -lt 0 -or $text.IndexOf($source, $at + 1, [StringComparison]::Ordinal) -ge 0) { return 404, 'This map is not in the list' }
  $end = $text.IndexOf("`n  }", $at, [StringComparison]::Ordinal)
  $line = [regex]::new('corners: \[\[[^\r\n]*?\]\]').Match($text, $at)
  if (-not $line.Success -or $end -lt 0 -or $line.Index -gt $end) { return 404, 'This map has no corners yet' }
  $text = $text.Substring(0, $line.Index) + 'corners: [' + ($pairs -join ', ') + ']' + $text.Substring($line.Index + $line.Length)
  [IO.File]::WriteAllText($list, $text, $utf8)
  return 200, 'Saved'
}

$server = New-Object Net.HttpListener
$server.Prefixes.Add("$home_/")
$server.Start()
Write-Host "The map room is open at $home_/maps.html?view=map  (Ctrl + C stops it)"
if (-not $NoBrowser) { Start-Process "$home_/maps.html?view=map" }

try {
  while ($server.IsListening) {
    # waiting in short steps lets Ctrl + C through
    $next = $server.GetContextAsync()
    while (-not $next.AsyncWaitHandle.WaitOne(300)) { }
    $request = $next.Result.Request; $response = $next.Result.Response
    $status = 200; $body = $null; $type = 'text/plain; charset=utf-8'
    try {
      $path = [Uri]::UnescapeDataString($request.Url.AbsolutePath).TrimStart('/')
      if ($path -eq 'save-corners' -and $request.HttpMethod -eq 'POST') { $status, $word = Save-Corners $request; $body = $utf8.GetBytes([string]$word) }
      elseif ($path -eq 'can-save') { $status = 204 }
      else {
        if (-not $path) { $path = 'index.html' }
        $file = [IO.Path]::GetFullPath((Join-Path $root $path))
        $kind = $types[[IO.Path]::GetExtension($file)]
        if ($kind -and $file.StartsWith($root, [StringComparison]::OrdinalIgnoreCase) -and (Test-Path -LiteralPath $file -PathType Leaf)) { $body = [IO.File]::ReadAllBytes($file); $type = $kind }
        else { $status = 404 }
      }
    } catch { $status = 500; $body = $utf8.GetBytes('That did not work: ' + $_.Exception.Message) }
    try {
      $response.StatusCode = $status
      $response.Headers.Add('Cache-Control', 'no-store')
      if ($body) { $response.ContentType = $type; $response.OutputStream.Write($body, 0, $body.Length) }
      $response.Close()
    } catch { $response.Abort() } # the browser went away
  }
} finally { $server.Close() }
