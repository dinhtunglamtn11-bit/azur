# Quet thu muc noidung va ghi noidung\danhsach.json. Chay lai moi khi them file bai.
$root = Join-Path (Split-Path $PSScriptRoot -Parent) 'noidung'
$utf8 = New-Object Text.UTF8Encoding $false
$list = Get-ChildItem $root -Recurse -File -Filter *.md | Sort-Object FullName | ForEach-Object {
  $dau = (Get-Content -LiteralPath $_.FullName -Encoding UTF8 -TotalCount 6) -join "`n"
  [pscustomobject]@{ muc = $_.Directory.Name; file = $_.Name; dau = $dau }
}
[IO.File]::WriteAllText((Join-Path $root 'danhsach.json'), (ConvertTo-Json @($list) -Compress), $utf8)
"Da ghi $(@($list).Count) file vao noidung\danhsach.json"
