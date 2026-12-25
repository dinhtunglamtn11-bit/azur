#!/usr/bin/perl
# Kiểm đề kiểm tra kết khóa. Dùng: perl kiem.pl <số câu tối thiểu> <file đề>...
use strict; use warnings; use utf8;
binmode STDOUT, ':utf8';
my $can = shift or die "Dùng: perl kiem.pl <số câu tối thiểu> <file>...\n";
my (%thay, $loi);
for my $f (@ARGV) {
  open my $h, '<:utf8', $f or die "Không mở được $f\n";
  local $/; my $s = <$h>; close $h; $s =~ s/\r//g;
  my (@l, @canh, %dap, %loai); my $n = 0;
  for my $k (split /\n(?=Câu \d+:|\*\*Bài đọc)/, $s) {
    next unless $k =~ /^Câu (\d+):\s*(.*?)\nA\. /s;
    my ($so, $hoi) = ($1, $2); $n++;
    push @l, "câu $so: đánh số sai, phải là $n" if $so != $n;
    my %c = $k =~ /^([A-D])\. (.+)$/mg;
    push @l, "câu $so: cần 3 hoặc 4 đáp án (hoặc Đúng/Sai)" unless keys %c >= 3 || (keys %c == 2 && ($c{A} // "") eq "Đúng" && ($c{B} // "") eq "Sai");
    my %v; $v{$_}++ for values %c;
    push @l, "câu $so: có đáp án trùng nhau" if grep { $_ > 1 } values %v;
    my ($d) = $k =~ /^Đáp án: *([A-D]) *$/m;
    if ($d && exists $c{$d}) { $dap{$d}++ } else { push @l, "câu $so: thiếu hoặc sai dòng Đáp án" }
    push @l, "câu $so: thiếu Giải thích" unless $k =~ /^Giải thích: *\S/m;
    if ($k =~ /^Tag: *(.+)$/m) { my @t = split /,\s*/, $1; $loai{$t[-1]}++ } else { push @l, "câu $so: thiếu Tag" }
    my $khoa = lc($hoi . '|' . join('|', sort values %c)); $khoa =~ s/\s+/ /g;
    if ($thay{$khoa}) { push @canh, "câu $so trùng $thay{$khoa}" } else { $thay{$khoa} = "$f câu $so" }
  }
  push @l, "chỉ có $n câu, cần ít nhất $can" if $n < $can;
  for my $d (qw(A B C D)) {
    my $ti = $n ? ($dap{$d} || 0) / $n : 0;
    push @canh, sprintf('đáp án %s chiếm %d%%', $d, $ti * 100) if $ti < .15 || $ti > .35;
  }
  print "$f: $n câu (", join(', ', map { "$_ $loai{$_}" } sort keys %loai), ")\n";
  print "  LỖI $_\n" for @l; $loi += @l;
  print "  chú ý: $_\n" for @canh;
}
print $loi ? "Tổng $loi lỗi\n" : "Không có lỗi\n";
exit($loi ? 1 : 0);
