# Chuyển bộ IELTS sang định dạng "## Bài N" của app. Dùng: perl doi-ielts.pl <thư mục giải nén> <thư mục noidung/tienganh>
use strict;
use warnings;
use utf8;
use open qw(:std :utf8);

my ($in, $out) = @ARGV;
utf8::decode($in);
utf8::decode($out);
sub path { my $p = shift; utf8::encode($p); return $p }
sub slurp { open my $f, '<:encoding(UTF-8)', path(shift) or die "doc: $!"; local $/; my $t = <$f>; $t =~ s/^\x{FEFF}//; $t =~ s/\r//g; return $t }
sub spit { open my $f, '>:encoding(UTF-8)', path(shift) or die "ghi: $!"; print $f shift; close $f }

my %LOAI = ('Context choice' => 'Chọn theo ngữ cảnh', 'Error diagnosis' => 'Tìm lỗi', 'New-topic transfer' => 'Vận dụng chủ đề mới', 'Collocation' => 'Kết hợp từ', 'Word form' => 'Dạng từ', 'Meaning in context' => 'Nghĩa trong câu', 'Precise paraphrase' => 'Diễn đạt lại');
my @THU_TU = ('Context choice', 'Error diagnosis', 'New-topic transfer', 'Collocation', 'Word form', 'Meaning in context', 'Precise paraphrase');

# chia đều thành các bài khoảng 20 câu
sub chunks {
  my @list = @_;
  my $n = int(@list / 20 + 0.5) || 1;
  my @res;
  my $at = 0;
  for my $i (1 .. $n) {
    my $end = int(@list * $i / $n + 0.5);
    push @res, [ @list[$at .. $end - 1] ];
    $at = $end;
  }
  return @res;
}

# "... year 4. ..." trong lời giải số 3 sẽ bị tưởng là đầu câu 4: chèn ký tự nối vô hình
sub safe { my ($s, $num) = @_; my $next = $num + 1; $s =~ s/(\s)$next\.(\s)/$1$next\x{2060}.$2/g; return $s }

# gợi ý "land___" mà đáp án là "fill" thì nhận cả "landfill"
sub accept_words {
  my ($q, $a) = @_;
  return $a unless $q =~ /([A-Za-z-]*)___/;
  my $p = $1;
  return $a if $p eq '' || index(lc $a, lc $p) == 0;
  my ($head, $tail) = $p =~ /^(.*-)([^-]*)$/ ? ($1, $2) : ('', $p);
  if ($head ne '' && index(lc $a, lc $tail) == 0) { return "$a / $head$a" }
  return $a if $head eq '' && length($p) == 1;   # gợi ý lệch đáp án, giữ nguyên
  return "$a / $p$a";
}

my %TEN;
my %recall;
for my $n (1 .. 10) { $recall{$n} = "$in/2_GoiNho/GoiNho_ChuDe$n.md" }
$recall{11} = "$in/2_GoiNho/GoiNho_TuSanXuat.md";

my ($tong, $tg) = (0, 0);
for my $topic (1 .. 11) {
  my @banks;   # [tiêu đề bài, [ [đề, đáp án] ]]
  my $ten = 'Từ tổng hợp';
  if ($topic <= 10) {
    my $text = slurp("$in/1_VanDung/VanDung_ChuDe$topic.md");
    ($ten) = $text =~ /^# Topic \d+:\s*(.+?)\s*–/m or die "thieu ten $topic";
    my %theo;
    for my $block (split /^(?=Câu \d+:)/m, $text) {
      next unless $block =~ /^Câu \d+:\s*(.+?)\n((?:[A-D]\. .*\n)+)Đáp án:\s*([A-D])\s*\nGiải thích:\s*(.+?)\nDạng:\s*(.+?)\s*\nTag:\s*(.+?)\s*(?:\n|$)/s;
      my ($de, $opts, $key, $why, $loai, $tag) = ($1, $2, $3, $4, $5, $6);
      die "dang la: $loai" unless $LOAI{$loai};
      $why =~ s/\s*\n\s*/ /g;
      chomp $opts;
      push @{ $theo{$loai} }, [ "$de\n$opts", "Đáp án: $key – $why · Trọng tâm: $tag" ];
      $tong++;
    }
    for my $loai (@THU_TU) {
      my @parts = chunks(@{ $theo{$loai} });
      my $i = 0;
      push @banks, [ "$LOAI{$loai} (phần " . ++$i . ")", $_ ] for @parts;
    }
  }
  $TEN{$topic} = $ten;
  if ($recall{$topic}) {
    my @list;
    for my $line (split /\n/, slurp($recall{$topic})) {
      next unless $line =~ /^(.*___.*?)\s+::\s+(.+?)\s*$/;
      push @list, [ $1, "Đáp án: " . accept_words($1, $2) ];
      $tg++;
    }
    my @parts = chunks(@list);
    my $i = 0;
    for my $p (@parts) {
      my $so = @parts > 1 ? " (phần " . ++$i . ")" : '';
      push @banks, [ "Điền từ theo chữ cái đầu$so", $p ];
    }
  }

  my $de = "# Chủ đề $topic: $ten – Đề bài\n";
  my $giai = "# Chủ đề $topic: $ten – Lời giải\n";
  my $bai = 0;
  for my $b (@banks) {
    $bai++;
    $de .= "\n## Bài $bai. $b->[0]\n";
    $giai .= "\n## Bài $bai. $b->[0]\n";
    my $k = 0;
    for my $q (@{ $b->[1] }) {
      $k++;
      $de .= "\nCâu $k: $q->[0]\n";
      $giai .= "\n$k. " . safe($q->[1], $k) . "\n";
    }
  }
  spit("$out/BaiTap_ChuDe${topic}_DeBai.md", $de);
  spit("$out/BaiTap_ChuDe${topic}_LoiGiai.md", $giai);
}

for my $n (1 .. 10) {
  my ($f) = do { my $g = path("$in/3_KienThuc"); map { my $x = $_; utf8::decode($x); $x } grep { /KienThuc_ChuDe${n}_/ } glob("\"$g/*.md\"") };
  my $text = slurp($f);
  $text =~ s/^# Topic \d+:.*$/# Chủ đề $n: $TEN{$n}/m;
  spit("$out/KienThuc_TuVung_ChuDe$n.md", $text);
}
print "trac nghiem: $tong, dien tu: $tg\n";
