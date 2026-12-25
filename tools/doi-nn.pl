# Chuyển bộ langpack (Hàn, Nhật, Pháp) sang noidung/. Dùng: perl tools/doi-nn.pl <thư mục langpack> <thư mục noidung>
# Câu hỏi đã có dạng rõ ràng nên ghi thẳng ra JSON, app không phải đoán từ chữ.
use strict;
use warnings;
use utf8;
use open qw(:std :utf8);
use JSON::PP;

my ($in, $out) = @ARGV;
utf8::decode($in);
utf8::decode($out);
sub path { my $p = shift; utf8::encode($p); return $p }
sub slurp { open my $f, '<:encoding(UTF-8)', path(shift) or die "doc: $!"; local $/; my $t = <$f>; $t =~ s/^\x{FEFF}//; $t =~ s/\r//g; return $t }
sub spit { open my $f, '>:raw', path(shift) or die "ghi: $!"; my $s = shift; utf8::encode($s); print $f $s; close $f }
sub front { my $t = shift; my %m; if ($t =~ s/^---\n(.*?)\n---\n//s) { for (split /\n/, $1) { $m{$1} = $2 if /^(\w+):\s*(.*)$/ } } return (\%m, $t) }

# "### ID" rồi các dòng "- khóa: giá trị", "  + mục con"
sub blocks {
  my ($text, $file) = @_;
  (undef, $text) = front($text);
  $text =~ s/^## Thống kê.*?(?=^## Tự luận|\z)//ms;
  $text =~ s/^## [^\n]*$//mg;
  my @all;
  for my $chunk (split /^### /m, $text) {
    next unless $chunk =~ s/^([A-Z]{2}-S\d+-[LRF]\d+-\w+)\s*\n//;
    my %b = (id => $1);
    my $key = '';
    for my $line (split /\n/, $chunk) {
      next if $line =~ /^\s*$/;
      if ($line =~ /^- (\w+):\s*(.*?)\s*$/) { $key = $1; $b{$key} = $2 }
      elsif ($line =~ /^\s+\+\s*(.*?)\s*$/ && $key) { $b{$key} = [] unless ref $b{$key}; push @{ $b{$key} }, $1 }
      elsif ($key && !ref $b{$key}) { $b{$key} .= "\n" . ($line =~ s/^\s+//r) }
      else { die "$file: dong la trong $b{id}: $line" }
    }
    push @all, \%b;
  }
  return @all;
}

sub chunks {
  my ($size, @list) = @_;
  return () unless @list;
  my $n = int(@list / $size + 0.5) || 1;
  my ($at, @res) = (0);
  for my $i (1 .. $n) { my $end = int(@list * $i / $n + 0.5); push @res, [ @list[$at .. $end - 1] ]; $at = $end }
  return @res;
}

my %MUC = (ko => 'topik', ja => 'jlpt', fr => 'delf');
my %count;
my $json = JSON::PP->new->canonical;
# giai đoạn 2: ba câu gói ghi đáp án Sai mà thật ra Đúng; câu hỏi thanh điệu lặp ở gần mọi bài nên chỉ giữ một
my %DUNG = map { $_ => 1 } qw(KO-S2-L04-Q144 KO-S2-L15-Q151 FR-S2-L05-Q163);
my %thanhdieu;

# chia các nhóm câu thành từng bài rồi ghi ra file
sub ghiBai {
  my ($file, %group) = @_;
      my @sections;
      for my $g (['mc', 'Trắc nghiệm', 'tracnghiem', 20], ['tf', 'Đúng hay sai', 'tracnghiem', 20], ['fill', 'Điền đáp án', 'dien', 20],
                 ['nghe', 'Nghe', 'nghe', 20], ['order', 'Sắp xếp', 'sapxep', 20], ['doc', 'Đọc hiểu', 'doc', 15],
                 ['match', 'Nối cặp', 'noi', 3], ['mau', 'Tự luyện (không tính điểm)', 'mau', 8]) {
        my ($key, $name, $type, $size) = @$g;
        my @parts = chunks($size, @{ $group{$key} || [] });
        my $p = 0;
        for my $part (@parts) {
          $p++;
          my $num = @sections + 1;
          my $i = 0;
          my @items = map { my %it = %$_; my $q = delete $it{q}; $it{num} = ++$i; $it{q} = $q; \%it } @$part;
          push @sections, { key => "B$num", kind => 'Bài', num => $num, title => @parts > 1 ? "$name (phần $p)" : $name,
            type => $type, raw => '', whole => '', items => \@items };
        }
      }
  spit($file, $json->encode({ sections => \@sections }));
}

# các khối câu hỏi và tự luận thành nhóm theo dạng
sub gom {
  my ($lang, $qs, $mo) = @_;
  my @qs = grep { defined $_->{renderer} } @$qs;
  my (%group, %passage);
      $passage{ $_->{id} } = $_->{text} for grep { $_->{renderer} eq 'passage' } @qs;

      for my $b (@qs) {
        my $r = $b->{renderer};
        next if $r eq 'passage';
        next if $b->{id} =~ /-S2-/ && $b->{question} =~ /^Tiếng (?:Nhật|Hàn|Pháp) có .*thanh điệu/ && $thanhdieu{$lang}++;
        $b->{answer} = 'A' if $DUNG{ $b->{id} };
        my $why = $b->{explanation} // '';
        my %item = (id => $b->{id}, text => $b->{question}, options => [], group => 0);
        $item{passage} = $passage{ $b->{context} } // die "$b->{id}: khong thay doan $b->{context}" if $b->{context} && $b->{context} ne 'null';
        my %q = (text => $b->{question}, note => '', explain => $why);
        my $kind;
        if ($r eq 'mcq') {
          my @o = map { { key => $_, text => $b->{$_} } } grep { defined $b->{$_} } qw(A B C D);
          die "$b->{id}: dap an la" unless defined $b->{ $b->{answer} };
          @q{qw(kind options keys)} = ('mc', \@o, [ $b->{answer} ]);
          $item{options} = \@o;
          $item{answer} = "$b->{answer} – $why";
          $kind = 'mc';
        } elsif ($r eq 'tf') {
          die "$b->{id}: tf" unless $b->{answer} =~ /^[AB]$/;
          @q{qw(kind value)} = ('tf', $b->{answer} eq 'A' ? 'Đ' : 'S');
          $item{answer} = ($q{value} eq 'Đ' ? 'Đúng' : 'Sai') . " – $why";
          $kind = 'tf';
        } elsif ($r eq 'fill') {
          my $acc = $b->{accept} // '';
          $acc =~ s/^\[|\]$//g;
          my %seen;
          my @ok = grep { $_ ne '' && !$seen{$_}++ } $b->{answer}, split /\s*,\s*/, $acc;
          @q{qw(kind blanks)} = ('fill', [ \@ok ]);
          $item{answer} = "$b->{answer} – $why";
          $kind = 'fill';
        } elsif ($r eq 'order') {
          (my $t = $b->{tiles}) =~ s/^\[|\]$//g;
          @q{qw(kind tokens accept)} = ('order', [ split /\s*\|\s*/, $t ], [ $b->{answer} ]);
          $item{answer} = "$b->{answer} – $why";
          $kind = 'order';
        } elsif ($r eq 'match') {
          # bảng dài thì chia thành nhiều bảng tối đa 6 cặp
          my @pairs = map { [ split /\s*=>\s*/, $_, 2 ] } @{ $b->{pairs} };
          my $n = 0;
          for my $part (chunks(5, @pairs)) {
            $n++;
            my @keys = ('a' .. 'z')[0 .. $#$part];
            my $i = 0;
            my @left = map { { id => "$b->{id}-$n-$keys[$_]", num => $_ + 1, text => $part->[$_][0], key => $keys[$_], explain => '' } } 0 .. $#$part;
            my @right = map { { key => $keys[$_], text => $part->[$_][1] } } 0 .. $#$part;
            push @{ $group{match} }, {
              %item, id => "$b->{id}-$n", passage => $item{passage} // '',
              answer => join('; ', map { "$_->[0] → $_->[1]" } @$part),
              q => { kind => 'match', text => $b->{question}, note => '', explain => '', left => \@left, right => \@right },
            };
            $count{"$lang noi"} += @$part;
          }
          next;
        } else { die "$b->{id}: renderer la $r" }
        $count{"$lang cau"}++;
        if ($b->{audio_text}) {
          $item{listen} = $b->{audio_text};
          $q{listen} = { text => $b->{audio_text}, lang => $b->{audio_lang} || $lang, type => 'doan' };
          $kind = 'nghe';
        } elsif ($item{passage}) { $kind = 'doc' }
        $item{passage} //= '';
        push @{ $group{$kind} }, { %item, q => \%q };
      }

      for my $b (@$mo) {
        my $sample = $b->{model_answer} // '';
        for my $k (['rubric', 'Cần đạt'], ['self_check', 'Tự xem lại']) {
          $sample .= "\n\n**$k->[1]:**\n" . join("\n", map { "• $_" } @{ $b->{ $k->[0] } }) if ref $b->{ $k->[0] };
        }
        push @{ $group{mau} }, { id => $b->{id}, text => $b->{prompt}, options => [], group => 0, passage => '', answer => $b->{model_answer} // '',
          q => { kind => 'mau', text => $b->{prompt}, sample => $sample, note => '', explain => '' } };
        if ($b->{audio_text}) {    # bài chép chính tả, nhại theo: phải có nút nghe
          $group{mau}[-1]{listen} = $b->{audio_text};
          $group{mau}[-1]{q}{listen} = { text => $b->{audio_text}, lang => $b->{audio_lang} || $lang, type => "doan" };
        }
        $count{"$lang tu luan"}++;
      }

  return %group;
}

for my $lang (qw(ko ja fr)) {
  my $dir = "$out/$MUC{$lang}";
  mkdir path($dir);
  for my $stage (0, 1, 2, 3) {
    for my $lesson (1 .. 35) {
      my $src = sprintf '%s/%s/stage-%d/lesson-%02d', $in, $lang, $stage, $lesson;
      next unless -d path($src);
      my $tag = sprintf 'S%d_L%02d', $stage, $lesson;

      # lý thuyết
      my ($meta, $theory) = front(slurp("$src/theory.md"));
      my $title = $meta->{title} or die "$src: thieu tieu de";
      $title =~ s/\s+–\s+/, /g;
      $theory =~ s/^\s*# .*$/# Chủ đề $lesson: $title/m;
      $theory =~ s/^\s+//;
      spit("$dir/LyThuyet_$tag.md", $theory);

      # thẻ từ: đổi tiêu đề cột cho app nhận ra
      my (undef, $cards) = front(slurp("$src/cards.md"));
      my %front;
      my $table = "# Thẻ từ bài $lesson\n\n| Từ | Phiên âm | Nghĩa | Ví dụ |\n|---|---|---|---|\n";
      for my $line (split /\n/, $cards) {
        next unless $line =~ /^\|\s*[A-Z]{2}-S/;
        my @c = map { s/^\s+|\s+$//gr } split /(?<!\\)\|/, $line;
        shift @c;
        next if $front{ $c[3] };    # thẻ lật ngược (nghĩa → chữ) thì bỏ, chỉ giữ chiều chữ → nghĩa
        next if ($c[7] // "null") ne "null" || $c[1] =~ /___/;    # thẻ ôn bài cũ, thẻ điền chỗ trống không phải từ mới
        $c[2] =~ s/^\((.*)\)$/$1/;
        $front{ $c[1] } = 1;
        my $vd = $c[4] . ($c[5] ? " — $c[5]" : '');
        $table .= "| $c[1] | $c[2] | $c[3] | $vd |\n";
        $count{"$lang the"}++;
      }
      spit("$dir/TheTu_$tag.md", $table);

      my @files = sort map { my $n = $_; "$src/quiz-$n.md" } grep { -e path("$src/quiz-$_.md") } map { sprintf '%02d', $_ } 1 .. 30;
      my %group = gom($lang, [ map { blocks(slurp($_), $_) } @files ], [ blocks(slurp("$src/open.md"), "$src/open.md") ]);

      ghiBai("$dir/BaiTap_$tag.json", %group);
      $count{"$lang bai hoc"}++;
    }
  }
  # giai đoạn 3: bài ôn tích lũy (mỗi bài 4 bài học) và bài kiểm tra cuối giai đoạn
  for my $n (1 .. 12) {
    my $src = sprintf '%s/%s/stage-3/review-%02d.md', $in, $lang, $n;
    next unless -e path($src);
    my @all = blocks(slurp($src), $src);
    ghiBai(sprintf('%s/BaiTap_S3_R%02d.json', $dir, $n), gom($lang, [ grep { defined $_->{renderer} } @all ], [ grep { defined $_->{prompt} } @all ]));
    $count{"$lang bai on"}++;
  }
  my $src = "$in/$lang/stage-3/final-test-01.md";
  if (-e path($src)) {
    my @all = blocks(slurp($src), $src);
    my %group = gom($lang, [ grep { defined $_->{renderer} } @all ], [ grep { defined $_->{prompt} } @all ]);
    my @qs;
    for my $g (qw(mc tf fill nghe order doc match)) {
      push @qs, map { { id => $_->{id}, passage => $_->{passage} // '', q => { %{ $_->{q} }, ($_->{listen} ? (listen => $_->{q}{listen}) : ()) } } } @{ $group{$g} || [] };
    }
    my @mo = map { { text => $_->{text}, sample => $_->{q}{sample} } } @{ $group{mau} || [] };
    mkdir path("$out/thicuoi");
    spit(sprintf('%s/thicuoi/BaiTap_%s_GD3_De1.json', $out, uc $MUC{$lang}), $json->encode({ qs => \@qs, open => \@mo }));
    $count{"$lang cau cuoi"} = @qs;
  }
  my (undef, $road) = front(slurp("$in/$lang/00_roadmap.md"));
  spit("$dir/LoTrinh_TongQuan.md", $road =~ s/^\s+//r);
}
print "$_: $count{$_}\n" for sort keys %count;
