#!/usr/bin/perl
# Chuyển bộ tài liệu TOEIC (13 file .md) sang định dạng app.
# Dùng: perl tools/doi-toeic.pl <thư mục đã giải nén> noidung/toeic
use strict; use warnings; use utf8;
use JSON::PP;
binmode STDOUT, ':utf8';
my ($vao, $ra) = @ARGV;
die "thiếu thư mục\n" unless $vao && $ra;

sub doc { my ($f) = glob("$vao/$_[0]_*.md"); open my $h, '<:utf8', $f or die "$f: $!"; local $/; my $s = <$h>; $s =~ s/\r//g; $s =~ s/^\x{FEFF}//; return $s }
sub ghi { my ($ten, $noi) = @_; open my $h, '>:utf8', "$ra/$ten" or die; print $h $noi; close $h }
sub gon { my $s = shift; $s =~ s/\s*\((?:man|woman)(?: \d)?\)//gi; $s =~ s/\s*\((?:post meridiem|ante meridiem|United States Dollar[s]?|information technology|identification)\)//gi; return $s }

sub cau {
  my ($so) = @_;
  my @ra;
  for my $b (split /\n\s*\n/, doc($so)) {
    next unless $b =~ /^\s*Câu (\d+):\s*(.*)/;
    my ($n, $dau) = ($1, $2);
    my %o = $b =~ /^([A-D])\.\s+(.+?)\s*$/mg;
    my ($d) = $b =~ /^Đáp án:\s*([A-D])\b/m or die "$so câu $n không có đáp án";
    my ($gt) = $b =~ /^Giải thích:\s*(.+?)\s*$/m;
    my ($tag) = $b =~ /^Tag:\s*(.+?)\s*$/m;
    my $c = { file => $so, n => $n, tag => $tag, opt => \%o, key => $d, gt => $gt // '', hoi => $dau };
    if ($dau =~ /^\((Part \d|Nghe)([^)]*)\)\s*(.*)$/) {
      my ($loai, $them, $con) = ($1, $2, $3);
      $c->{loai} = $loai;
      ($c->{bai}) = $them =~ /bài (\d+)/;
      if ($con =~ /^\[(.*)\]\s*(.*)$/) { $c->{doan} = $1; $c->{hoi} = $2 } else { $c->{hoi} = $con }
    }
    push @ra, $c;
  }
  return @ra;
}

# ----- lời nghe: mỗi người một dòng "MAN: ..." -----
sub loi_thoai {
  my $s = gon(shift);
  my $bang = '';
  $bang = $1 if $s =~ s/^\s*\[([^\]]*)\]\s*//;
  my @phan = split /\b((?:M|W)\d?):\s*/, $s;
  my $dau = shift @phan;
  my @dong;
  push @dong, $dau if defined $dau && $dau =~ /\S/;
  while (@phan) {
    my ($ai, $noi) = splice @phan, 0, 2;
    my $ten = $ai =~ /^M/ ? 'MAN' : 'WOMAN';
    $ten .= ' ' . ($1 == 1 ? 'ONE' : 'TWO') if $ai =~ /(\d)/;
    $noi =~ s/\s+$//;
    push @dong, "$ten: $noi";
  }
  return (join("\n", @dong), $bang, scalar(grep {/^(?:MAN|WOMAN)/} @dong));
}

sub muc {
  my ($c, %them) = @_;
  my $id = "TOEIC-$c->{file}-$c->{n}";
  my @opt = map { { key => $_, text => $c->{opt}{$_} } } grep { exists $c->{opt}{$_} } qw(A B C D);
  my $hoi = $c->{hoi};
  $hoi =~ s/\s*Chọn câu đáp phù hợp nhất\.\s*$//;
  $hoi = "Chỗ trống ($1)" if $hoi =~ /^Chỗ \((\d)\)$/;
  my $gt = $c->{gt};
  $gt = '' if $gt =~ /^(Dựa vào|Câu đáp đúng là|Đáp án đúng)/;
  my $dung = $c->{opt}{ $c->{key} };
  my %q = (kind => 'mc', text => $hoi, options => \@opt, keys => [ $c->{key} ], explain => $gt, note => '');
  my $passage = delete $them{passage} // '';
  if (my $l = delete $them{listen}) { $q{listen} = $l; $q{text} = 'Chọn câu đáp phù hợp nhất' if $them{dap}; delete $them{dap} }
  return { id => $id, num => $c->{n} + 0, group => 0, text => $hoi, options => \@opt, passage => $passage, guide => '', bank => [], answer => "$c->{key} – $dung", q => \%q, %them };
}

sub bai { my ($num, $title, $type, $items) = @_; return { key => "B$num", kind => 'Bài', num => $num, title => $title, type => $type, items => $items, raw => '', whole => '' } }
sub ghi_bai { my ($ten, @bai) = @_; ghi($ten, JSON::PP->new->canonical->encode({ sections => \@bai })); my $t = 0; $t += @{ $_->{items} } for @bai; print "$ten: ", scalar(@bai), " bài, $t câu\n"; return $t }

# gom câu liền nhau cùng đoạn thành nhóm, rồi ghép nhóm thành bài khoảng 20 câu (không cắt đôi một đoạn)
sub nhom {
  my @ds = @_;
  my (@g, $truoc);
  for my $c (@ds) {
    my $k = defined $c->{doan} ? "$c->{file}|" . ($c->{bai} // substr(gon($c->{doan}), 0, 60)) : "$c->{file}|$c->{n}";
    push @g, [] unless defined $truoc && $k eq $truoc;
    push @{ $g[-1] }, $c;
    $truoc = $k;
  }
  return @g;
}
sub chia {
  my @g = @_;
  my @bai = ([]);
  my $n = 0;
  for my $g (@g) {
    if ($n && $n + @$g > 22) { push @bai, []; $n = 0 }
    push @{ $bai[-1] }, $g;
    $n += @$g;
  }
  # bài cuối quá ngắn thì nhập vào bài trước
  if (@bai > 1) { my $c = 0; $c += @$_ for @{ $bai[-1] }; if ($c <= 5) { my $x = pop @bai; push @{ $bai[-1] }, @$x } }
  return @bai;
}

my $tong = 0;

# ----- ngữ pháp: 10 chủ đề, lý thuyết + ví dụ và bẫy + 10 câu -----
my $lt = doc('01');
my ($co_ban, $nang_cao) = split /^# Phần nâng cao.*$/m, $lt, 2;
my ($cach) = $nang_cao =~ /^(## Cách làm câu ngữ pháp.*)/ms;
$nang_cao =~ s/^## Cách làm câu ngữ pháp.*//ms;
my %co = $co_ban =~ /^## (\d+)\. [^\n]*\n(.*?)(?=^## |\z|^---)/msg;
my %nc = $nang_cao =~ /^## (\d+)\. [^\n]*\n(.*?)(?=^## |\z)/msg;
my %ten = $co_ban =~ /^## (\d+)\. ([^\n]+)/mg;
my @np = cau('04');
for my $i (1 .. 10) {
  my $so = sprintf '%02d', $i;
  my $a = $co{$i}; my $b = $nc{$i}; s/^\s+|\s+$//g for $a, $b;
  ghi("LyThuyet_TOEIC_NguPhap_$so.md", "# Chủ đề $i: $ten{$i}\n\n## Lý thuyết\n\n$a\n\n## Ví dụ và bẫy thường gặp\n\n$b\n\n$cach");
  my @c = @np[ ($i - 1) * 10 .. $i * 10 - 1 ];
  $tong += ghi_bai("BaiTap_TOEIC_NguPhap_$so.json", bai(1, $ten{$i}, 'tracnghiem', [ map { muc($_) } @c ]));
}

# ----- từ vựng và cụm từ: 5 nhóm -----
my @ten_tv = ('Nhân sự', 'Tài chính', 'Logistics', 'Văn phòng và hợp đồng', 'Tổng hợp');
sub bang { my ($s) = @_; my %r; my $k = -1; for (split /\n/, $s) { if (/^## /) { $k++ } elsif (/^(.+?)\s*::\s*(.+?)\s*$/) { push @{ $r{$k} }, [ $1, $2 ] } } return %r }
my %tu = bang(doc('02'));
my %cum = bang(doc('03'));
my @tvq = cau('12');
my @cq = cau('13');
for my $i (0 .. 4) {
  my $so = sprintf '%02d', $i + 1;
  my $md = "# Chủ đề @{[ $i + 1 ]}: $ten_tv[$i]\n\n## Từ vựng\n\n| Từ | Nghĩa |\n|---|---|\n" . join('', map { "| $_->[0] | $_->[1] |\n" } @{ $tu{$i} });
  $md .= "\n## Cụm từ\n\n| Cụm từ | Nghĩa |\n|---|---|\n" . join('', map { "| $_->[0] | $_->[1] |\n" } @{ $cum{$i} });
  ghi("TheTu_TOEIC_TuVung_$so.md", $md);
  $tong += ghi_bai("BaiTap_TOEIC_TuVung_$so.json",
    bai(1, 'Chọn từ đúng', 'tracnghiem', [ map { muc($_) } @tvq[ $i * 10 .. $i * 10 + 9 ] ]),
    bai(2, 'Chọn cụm từ đúng', 'tracnghiem', [ map { muc($_) } @cq[ $i * 6 .. $i * 6 + 5 ] ]));
}

# ----- đọc -----
sub doan_md {
  my $s = shift;
  $s =~ s/\s*(Văn bản \d+)/\n\n**$1**/g;
  $s =~ s/^\s+//;
  return $s;
}
my @p67 = (cau('06'), cau('08'));
my @doc = (
  [ 'Part 6', [ grep { $_->{loai} eq 'Part 6' } @p67 ] ],
  [ 'Đoạn đơn', [ grep { $_->{tag} eq 'Đoạn đơn' } @p67 ] ],
  [ 'Đoạn kép', [ grep { $_->{tag} eq 'Đoạn kép' } @p67 ] ],
  [ 'Đoạn ba', [ grep { $_->{tag} eq 'Đoạn ba' } @p67 ] ],
  [ 'Tổng hợp nâng cao', [ cau('10') ] ],
);
my $k = 0;
for my $d (@doc) {
  my ($ten, $ds) = @$d;
  my $so = sprintf '%02d', ++$k;
  my @bai = chia(nhom(@$ds));
  my $num = 0;
  $tong += ghi_bai("BaiTap_TOEIC_Doc_$so.json", map {
    $num++;
    my @items;
    for my $g (@$_) {
      # câu đầu có chú thích trong ngoặc thì dùng chung bản đầu cho cả đoạn
      my $p = defined $g->[0]{doan} ? doan_md($g->[0]{doan}) : '';
      push @items, map { muc($_, passage => $p) } @$g;
    }
    bai($num, "$ten, bài $num", 'doc', \@items)
  } @bai);
}

# ----- nghe -----
my @nghe = map { cau($_) } '05', '07', '09', '11';
my %nh;
for my $g (nhom(@nghe)) {
  my $c = $g->[0];
  my $loai;
  if ($c->{tag} eq 'Nghe hỏi đáp') { $loai = 1 }
  elsif ($c->{tag} =~ /3 người|Hàm ý|Bảng biểu/) { $loai = 3 }
  else { my (undef, undef, $nguoi) = loi_thoai($c->{doan}); $loai = $nguoi >= 2 ? 2 : 4 }
  push @{ $nh{$loai} }, $g;
}
my @ten_nghe = ('Part 2 · Hỏi đáp', 'Part 3 · Hội thoại', 'Part 3 · Ba người, hàm ý, bảng biểu', 'Part 4 · Bài nói');
for my $i (1 .. 4) {
  my $so = sprintf '%02d', $i;
  my $num = 0;
  $tong += ghi_bai("BaiTap_TOEIC_Nghe_$so.json", map {
    $num++;
    my @items;
    for my $g (@$_) {
      if ($i == 1) {
        my $c = $g->[0];
        my ($q) = $c->{hoi} =~ /[“"](.+)[”"]/ or die "không tách được câu hỏi $c->{file}-$c->{n}";
        $c->{hoi} = $q;
        push @items, muc($c, listen => { text => $q, lang => 'en', type => 'doan', once => JSON::PP::true, hoiThoai => JSON::PP::true }, dap => 1);
        next;
      }
      my ($loi, $bang) = loi_thoai($g->[0]{doan});
      my $doan = "$g->[0]{file}-$g->[0]{n}";
      my $truoc = @$g > 1 ? "Đoạn này có @{[ scalar @$g ]} câu, đọc trước rồi nghe:\n" . join("\n", map { "• $_->{hoi}" } @$g) : '';
      for my $j (0 .. $#$g) {
        push @items, muc($g->[$j], listen => { text => $loi, lang => 'en', type => 'doan', once => JSON::PP::true, hoiThoai => JSON::PP::true },
          doan => $doan, truoc => $truoc, ($bang ? (bang => $bang) : ()), cuoi => ($j == $#$g ? JSON::PP::true : JSON::PP::false));
      }
    }
    bai($num, "$ten_nghe[$i - 1], bài $num", 'nghe', \@items)
  } chia(@{ $nh{$i} }));
}
print "Tổng $tong câu\n";
