# Quet thu muc noidung va ghi noidung\danhsach.json. Chay lai moi khi them file bai.
$root = Join-Path (Split-Path $PSScriptRoot -Parent) 'noidung'
$utf8 = New-Object Text.UTF8Encoding $false
$list = Get-ChildItem $root -Recurse -File | Where-Object { $_.DirectoryName -ne $root -and ($_.Extension -eq '.md' -or $_.Name -like 'BaiTap_*.json') } | Sort-Object FullName | ForEach-Object {
  $dau = if ($_.Extension -eq '.md') { (Get-Content -LiteralPath $_.FullName -Encoding UTF8 -TotalCount 6) -join "`n" } else { '' }
  [pscustomobject]@{ muc = $_.Directory.Name; file = $_.Name; dau = $dau }
}
[IO.File]::WriteAllText((Join-Path $root 'danhsach.json'), (ConvertTo-Json @($list) -Compress), $utf8)
"Da ghi $(@($list).Count) file vao noidung\danhsach.json"
