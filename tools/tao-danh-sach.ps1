# Quet thu muc noidung va ghi noidung\danhsach.json. Chay lai moi khi them HOAC SUA file bai:
# 'ma' la ma kiem tra noi dung, app dua vao do de chi tai lai file da doi.
$root = Join-Path (Split-Path $PSScriptRoot -Parent) 'noidung'
$utf8 = New-Object Text.UTF8Encoding $false
$list = Get-ChildItem $root -Recurse -File | Where-Object { $_.DirectoryName -ne $root -and ($_.Extension -eq '.md' -or $_.Name -like 'BaiTap_*.json') } | Sort-Object FullName | ForEach-Object {
  $dau = if ($_.Extension -eq '.md') { (Get-Content -LiteralPath $_.FullName -Encoding UTF8 -TotalCount 6) -join "`n" } else { '' }
  $ma = (Get-FileHash -LiteralPath $_.FullName -Algorithm SHA1).Hash.Substring(0, 12).ToLower()
  [pscustomobject]@{ muc = $_.Directory.Name; file = $_.Name; dau = $dau; ma = $ma }
}
[IO.File]::WriteAllText((Join-Path $root 'danhsach.json'), (ConvertTo-Json @($list) -Compress), $utf8)
"Da ghi $(@($list).Count) file vao noidung\danhsach.json"

# ----- Bang tu gop: noidung\khotu\<mon>.json, moi file bai co bang tu la mot muc [tu, phien am, tu loai, nghia].
# Doc bang giong het parseVocab trong js/tudien.js; test.html so hai ben, lech la bao.
$opt = [Text.RegularExpressions.RegexOptions]'IgnoreCase, CultureInvariant'
$laTu = [regex]::new('^(từ|mục từ|chữ hán|thuật ngữ|từ vựng|idiom|thành ngữ|cụm từ|word \/ phrase|word|phrase)$', $opt)
$laNghia = [regex]::new('^nghĩa', $opt)
$laAm = [regex]::new('^(pinyin|phiên âm|cách đọc|kana)', $opt)
$laLoai = [regex]::new('^từ loại', $opt)
function Find-Cot($row, $re) { for ($i = 0; $i -lt $row.Count; $i++) { if ($re.IsMatch($row[$i])) { return $i } } return -1 }
function Get-O($row, $i) { if ($i -ge 0 -and $i -lt $row.Count) { $row[$i] } else { '' } }
function ConvertTo-Chuoi([string]$s) { '"' + $s.Replace('\', '\').Replace('"', '\"').Replace("`t", '\t') + '"' }
function Read-BangTu($path) {
  $out = [Collections.Generic.List[string]]::new()
  $cot = $null; $trongBang = $false
  foreach ($line in [IO.File]::ReadAllText($path) -split "\r?\n") {
    if (-not $line.StartsWith('|')) { $trongBang = $false; $cot = $null; continue }
    $parts = $line.Replace('\|', [string][char]1).Split('|')
    $row = @(for ($i = 1; $i -lt $parts.Count - 1; $i++) { $parts[$i].Replace([string][char]1, '|').Trim().Replace('*', '').Trim() })
    if (-not $trongBang) {
      $trongBang = $true
      $w = Find-Cot $row $laTu; $m = Find-Cot $row $laNghia
      $cot = if ($w -ge 0 -and $m -ge 0 -and ($m -eq 0 -or $row[$m - 1] -ne '')) { @{ w = $w; m = $m; p = (Find-Cot $row $laAm); l = (Find-Cot $row $laLoai) } } else { $null }
      continue
    }
    if ($null -eq $cot -or $line -match '^[\s|:-]+$') { continue }
    $tho = Get-O $row $cot.w
    $nghia = Get-O $row $cot.m
    if ($tho -match '^\d+\.\s' -and $nghia -match '^[A-La-l]\.\s') { continue }
    $tu = @($tho -split '\s*[｜|]\s*')
    $am = @((Get-O $row $cot.p) -split '\s*[｜|]\s*')
    for ($i = 0; $i -lt $tu.Count; $i++) {
      $t = (($tu[$i] -replace '^[★◆\s]+', '') -replace '\s*[(（][^()（）]*[)）]\s*$', '').Trim()
      if (-not $t -or -not $nghia -or $nghia -eq '—') { continue }
      $a = if ($i -lt $am.Count -and $am[$i]) { $am[$i] } else { $am[0] }
      $out.Add('[' + (ConvertTo-Chuoi $t) + ',' + (ConvertTo-Chuoi $a) + ',' + (ConvertTo-Chuoi (Get-O $row $cot.l)) + ',' + (ConvertTo-Chuoi $nghia) + ']')
    }
  }
  return ,$out
}
$kho = Join-Path $root 'khotu'
if (-not (Test-Path $kho)) { New-Item -ItemType Directory $kho | Out-Null }
$mon = Get-Content -LiteralPath (Join-Path $root 'muc.json') -Raw -Encoding UTF8 | ConvertFrom-Json
$gop = [ordered]@{}
foreach ($muc in $mon | ForEach-Object { $_.id }) {
  if ($muc -eq 'hskk') { continue }
  foreach ($f in Get-ChildItem (Join-Path $root $muc) -Filter *.md -File | Sort-Object Name) {
    # HSK chia theo cap (khoCua trong js/tai.js chia y het)
    $ten = if ($muc -eq 'hsk' -and $f.Name -match '_HSK(\d+)_') { "hsk-$($Matches[1])" } else { $muc }
    if (-not $gop.Contains($ten)) { $gop[$ten] = [Collections.Generic.List[string]]::new() }
    $tu = Read-BangTu $f.FullName
    if ($tu.Count) { $gop[$ten].Add((ConvertTo-Chuoi "noidung/$muc/$($f.Name)") + ':[' + ($tu -join ',') + ']') }
  }
}
foreach ($ten in $gop.Keys) { [IO.File]::WriteAllText((Join-Path $kho "$ten.json"), '{' + ($gop[$ten] -join ',') + '}', $utf8) }
# thu muc nay chi chua file do script tao: bo file cua lan chia truoc
Get-ChildItem $kho -Filter *.json -File | Where-Object { -not $gop.Contains($_.BaseName) } | Remove-Item
"Da ghi bang tu gop vao noidung\khotu"
