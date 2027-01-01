# Ve nhan vat bang LibreSprite. But Long: nhanvat.aseprite/.png. Quat Giay: quat.aseprite/.png.
# -Bo but | quat | tatca : ve lai bo nao (file .aseprite cua bo do bi ve de).
# Sua tay trong file .aseprite xong thi chay:  dung.ps1 -ChiXuat   (khong chay lai script ve, giu nguyen net sua)
param([switch]$ChiXuat, [ValidateSet('but','quat','tatca')][string]$Bo = 'tatca', [string]$LibreSprite = 'D:\Tools\LibreSprite\app\libresprite.exe')
# LibreSprite doc sai duong dan co dau tieng Viet, nen chay ngay trong thu muc art va chi dung ten file.
function Invoke-Sprite([string]$thamSo) {
  $p = Start-Process $LibreSprite -ArgumentList $thamSo -WorkingDirectory $PSScriptRoot -Wait -PassThru -NoNewWindow
  if ($p.ExitCode -ne 0) { throw "LibreSprite bao loi $($p.ExitCode)" }
}
$cacBo = @(@{ ten = 'but'; file = 'nhanvat'; so = 34 }, @{ ten = 'quat'; file = 'quat'; so = 98 })
foreach ($m in $cacBo) {
  if ($Bo -ne 'tatca' -and $Bo -ne $m.ten) { continue }
  if (-not $ChiXuat) {
    Add-Type -AssemblyName System.Drawing
    $tam = Join-Path ([IO.Path]::GetTempPath()) "mucanh-$($m.ten)"
    New-Item -ItemType Directory -Force $tam | Out-Null
    $b = New-Object System.Drawing.Bitmap 136, 104, ([System.Drawing.Imaging.PixelFormat]::Format32bppArgb)
    # anh trong danh so lien nhau: LibreSprite mo thanh tung khung
    1..$m.so | ForEach-Object { $b.Save((Join-Path $tam ('f{0:D3}.png' -f $_))) }
    $b.Dispose()
    Invoke-Sprite "-b `"$tam\f001.png`" --script ve-nhanvat.js --save-as $($m.file).aseprite"
  }
  Invoke-Sprite "-b $($m.file).aseprite --sheet $($m.file).png --sheet-type horizontal"
}
