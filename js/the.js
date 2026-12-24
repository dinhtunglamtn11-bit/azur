// Thẻ sưu tầm: danh sách 160 thẻ, luật quay, đếm mảnh từ sổ xu. Không đụng màn hình.
// Sổ có ba loại: 'xu' là Coin (học đúng được, quay thẻ 1-3 sao), 'gem' (đạt mốc được, quay thẻ 4-5 sao),
// 'av' là Xu AVION (bán thẻ, thưởng bộ; chuyển được sang AVION).

export const THE_GIA = {
  // một lần quay được 3 phong bì; thẻ rơi ngẫu nhiên từ mọi châu, không chọn
  quay: {
    coin: { gia: 30, tile: [42, 34, 24, 0, 0] }, // tỉ lệ ra 1..5 sao (%)
    gem: { gia: 10, tile: [0, 0, 0, 70, 30] },
  },
  manh: [4, 6, 8, 10, 12], // số mảnh để ghép đủ thẻ 1..5 sao
  ban: [60, 150, 360, 900, 2400], // bán thẻ đủ mảnh được bấy nhiêu Xu AVION
  kyQuan: { tile: 0.005, av: 9999 }, // thẻ 6 sao: xác suất mỗi lần Khai Ấn, Xu AVION tặng khi nhận
  boChau: [6000, 9000, 15000], // đủ cả châu lần 1, 2, 3
};

// Mỗi châu 32 thẻ: 12 thẻ 1 sao, 8 thẻ 2 sao, 6 thẻ 3 sao, 4 thẻ 4 sao, 2 thẻ 5 sao.
// `them` là một thẻ 4 sao rồi một thẻ 5 sao thêm đợt sau.
// Mã thẻ lấy theo vị trí trong danh sách: chỉ thêm, ĐỪNG đổi chỗ.
export const CHAU = [
  { id: 'a', ten: 'Châu Á', ds: [
    'Cú Đêm|Gấu Trúc|Trâu Vàng|Mèo Tam Thể|Chó Shiba|Khỉ Vàng|Ếch Xanh|Hổ Con|Vịt Trời|Dê Núi|Nhím Con|Đom Đóm',
    'Cá Chép|Thỏ Ngọc|Voi Trắng|Rùa Vàng|Chim Công|Sếu Đầu Đỏ|Gấu Đen|Trăn Ngọc',
    'Hạc Mây|Nghê Đá|Bạch Hổ|Huyền Vũ|Chu Tước|Kỳ Lân',
    'Cáo Chín Đuôi|Tôn Ngộ Không|Phượng Hoàng Lửa',
    'Thanh Long'],
    them: ['Thánh Gióng', 'Mẹ Âu Cơ'] },
  { id: 'u', ten: 'Châu Âu', ds: [
    'Sóc Đỏ|Nhím Rừng|Cáo Tuyết|Cú Trắng|Hươu Con|Chó Chăn Cừu|Mèo Rừng|Lợn Rừng|Thiên Nga|Hải Ly|Quạ Đen|Ong Mật',
    'Sói Xám|Gấu Nâu|Đại Bàng|Tuần Lộc|Bò Rừng|Cá Voi Bạc|Dê Phù Thủy|Ngựa Trắng',
    'Kỳ Mã|Nhân Mã|Tiên Rừng|Người Cá|Sư Tử Cánh|Người Lùn Thợ Rèn',
    'Rồng Lửa|Phượng Hoàng|Thần Sấm Thor',
    'Nữ Thần Athena'],
    them: ['Lực Sĩ Hercules', 'Thần Zeus'] },
  { id: 'p', ten: 'Châu Phi', ds: [
    'Cầy Vằn|Lạc Đà|Ngựa Vằn|Hươu Cao Cổ|Hà Mã|Đà Điểu|Linh Dương|Rùa Sa Mạc|Cáo Tai To|Vượn Cáo|Tắc Kè Hoa|Bọ Hung',
    'Voi Đồng Cỏ|Sư Tử|Báo Gấm|Tê Giác|Cá Sấu|Khỉ Đột|Rắn Hổ Mang|Chim Ưng',
    'Thần Cò Thoth|Thần Ưng Horus|Sói Sa Mạc|Nhện Anansi|Voi Cổ Đại|Sư Tử Trắng',
    'Nhân Sư|Nữ Thần Bastet|Rắn Cầu Vồng',
    'Thần Anubis'],
    them: ['Nữ Thần Isis', 'Thần Mặt Trời Ra'] },
  { id: 'm', ten: 'Châu Mỹ', ds: [
    'Lạc Đà Cừu|Gấu Mèo|Sóc Bay|Chim Ruồi|Ếch Độc|Lười Ba Ngón|Chuột Lang Nước|Tê Tê Giáp|Vẹt Đỏ|Chim Toucan|Cá Hồi|Chó Đồng Cỏ',
    'Báo Đốm|Sói Đồng Cỏ|Bò Bison|Gấu Xám|Đại Bàng Đầu Trắng|Trăn Anaconda|Kền Kền Chúa|Cá Heo Sông',
    'Chim Sấm|Báo Thiêng|Linh Hồn Sói|Người Ngô|Nhện Bà|Quạ Thần',
    'Rắn Lông Vũ|Xolotl|Thần Mưa Tlaloc',
    'Nữ Thần Ixchel'],
    them: ['Thần Mặt Trời Inti', 'Thần Viracocha'] },
  { id: 'd', ten: 'Châu Đại Dương', ds: [
    'Chuột Túi|Gấu Koala|Chim Kiwi|Thú Mỏ Vịt|Chó Dingo|Gấu Túi|Nhím Gai|Cá Hề|Cua Đỏ|Sao Biển|Cá Ngựa|Bạch Tuộc Nhỏ',
    'Rùa Biển|Cá Đuối|Cá Mập Trắng|Cá Voi Lưng Gù|Hải Âu|Đà Điểu Emu|Quỷ Tasmania|Cá Sấu Nước Mặn',
    'Sứa Trăng|Mực Khổng Lồ|Chim Moa|Người Gác Đá|Rắn Đảo|Cá Voi Trắng',
    'Nữ Thần Hina|Thần Biển Tangaroa|Nữ Thần Lửa Pele',
    'Māui'],
    them: ['Thần Rừng Tāne', 'Cha Trời Ranginui'] },
];

// Thẻ đã vẽ (hình ở js/the-ve-*.js) và truyện: mở khi có mảnh đầu, được một nửa, đủ mảnh. Mã cũ giữ nguyên.
const DA_VE = {
  'Cú Đêm': { id: 'a-cu', truyen: [
    'Trong thư viện cũ sau chùa có một con cú không bao giờ ngủ trước khi đọc xong một trang.',
    'Nó không hiểu hết chữ. Đêm nào gặp chữ lạ, nó chép lại lên lá, hôm sau đọc tiếp. Lá chất thành đống dưới chân ba cuốn sách.',
    'Một trăm mùa trăng sau, người trong làng đến hỏi nó nghĩa những chữ cổ. Cú bảo: "Ta chẳng thông minh. Ta chỉ không bỏ qua chữ nào."'] },
  'Cá Chép': { id: 'a-ca', truyen: [
    'Dưới chân thác Vũ Môn, một con cá chép nhỏ ngày nào cũng nhảy lên rồi rơi xuống.',
    'Đàn cá cười nó. Nó đếm: hôm qua cao đến tảng đá thứ hai, hôm nay chạm rêu ở tảng thứ ba. Chỉ cần hơn hôm qua một chút.',
    'Ngày qua được đỉnh thác, vảy nó ánh vàng. Nhưng nó quay lại chân thác, chỉ cho lũ cá con chỗ lấy đà.'] },
  'Thỏ Ngọc': { id: 'a-tho', truyen: [
    'Trên cung trăng có một con thỏ trắng giã thuốc dưới gốc quế.',
    'Người ta tưởng nó giã thuốc trường sinh. Thật ra mỗi đêm nó chỉ giã một vị, chậm mà đều, không bỏ đêm nào, kể cả đêm trăng khuyết.',
    'Ai ngẩng lên đúng rằm mà thấy bóng nó thì được một điều: việc làm dở sẽ đủ sức làm cho xong.'] },
  'Hạc Mây': { id: 'a-hac', truyen: [
    'Con hạc này đậu trên mây, chỉ đáp xuống khi có người gọi đúng tên.',
    'Một cậu học trò nghèo gọi sai nó ba năm liền. Cậu không giận, cứ sửa dần từng âm một cho đến lúc đúng.',
    'Hạc chở cậu bay qua chín đỉnh núi. Trở về, cậu nói được tiếng của cả chín vùng, còn hạc thì lại lên mây chờ người kế tiếp.'] },
  'Cáo Chín Đuôi': { id: 'a-cao', truyen: [
    'Cáo con sinh ra chỉ có một đuôi, và rất hay quên.',
    'Cứ nhớ chắc được một điều, nhớ đến mức nằm mơ cũng đọc ra, nó lại mọc thêm một đuôi. Quên đi thì đuôi rụng, nên tối nào nó cũng ôn lại.',
    'Đủ chín đuôi, nó thành linh thú giữ đền. Ai đến xin phép tiên, nó chỉ đưa một quyển vở và hỏi: "Hôm qua học gì?"'] },
  'Thanh Long': { id: 'a-long', truyen: [
    'Rồng xanh ngủ dưới đáy biển đông từ thuở chưa có chữ viết.',
    'Nó thức dậy khi nghe tiếng người học bài ven bờ, ngày này qua ngày khác, mưa cũng không nghỉ. Nó ngoi lên xem là ai mà bền đến vậy.',
    'Từ đó mỗi mùa xuân rồng bay lên làm mưa. Ngư dân bảo mưa năm ấy rơi xuống đâu, ở đó trẻ con sáng dạ hơn.'] },
  'Gấu Trúc': { truyen: [
    'Trong rừng trúc có một chú gấu ăn rất chậm và học cũng rất chậm.',
    'Mỗi đốt trúc nó nhai, nó đọc lại một từ. Cả ngày nó chỉ thuộc năm từ, nhưng tối đến không rơi mất từ nào.',
    'Con sóc khoe học một buổi được trăm từ, hôm sau quên sạch. Gấu chẳng nói gì, chỉ bẻ thêm một đốt trúc.'] },
  'Trâu Vàng': { truyen: [
    'Có con trâu lông vàng cày ruộng từ lúc gà chưa gáy.',
    'Nó không đi nhanh. Nó chỉ không quay đầu nhìn xem còn bao nhiêu luống, mà nhìn đúng luống trước mặt.',
    'Đến mùa, cánh đồng của nó chín trước tiên. Người ta tạc tượng nó đầu làng để nhắc rằng đều tay thì việc to cũng xong.'] },
  'Mèo Tam Thể': { truyen: [
    'Mèo tam thể sống trên mái một lớp học ban đêm.',
    'Nó ngủ gần hết buổi, nhưng hễ thầy đọc đến chỗ ôn bài cũ là tai nó dựng lên.',
    'Một hôm cả lớp quên chữ hôm trước, chỉ có tiếng "meo" đúng thanh điệu từ trên mái vọng xuống.'] },
  'Chó Shiba': { truyen: [
    'Chú chó nhỏ ngày nào cũng ngồi trước cửa đợi chủ đi học về.',
    'Chủ đọc to bài mới, nó nghiêng đầu nghe. Chủ đọc sai, nó nghiêng sang bên kia.',
    'Nhờ có người nghe, chủ nó đọc to mỗi tối, chẳng bao lâu nói trôi chảy. Phần thưởng của nó là một cái xoa đầu.'] },
  'Khỉ Vàng': { truyen: [
    'Khỉ Vàng học gì cũng bắt chước được ngay, và quên cũng ngay.',
    'Nó bực lắm, bèn đem mỗi điều mới đi dạy lại cho con khỉ bé nhất đàn.',
    'Dạy đến lần thứ ba thì chính nó không quên được nữa. Từ đó quả đào ngon nhất nó để phần cho học trò.'] },
  'Ếch Xanh': { truyen: [
    'Ếch ngồi đáy giếng, nghĩ trời chỉ bằng cái vung.',
    'Một trận mưa đưa nó lên miệng giếng. Trời rộng quá, nó sợ, rồi quyết định mỗi ngày nhảy xa thêm một lá sen.',
    'Giờ nó đi qua chín cái ao và biết chín kiểu tiếng kêu. Nó vẫn bảo: còn nhiều chỗ chưa nhảy tới.'] },
  'Hổ Con': { truyen: [
    'Hổ con muốn gầm thật to như mẹ, nhưng chỉ kêu được "ẹ ẹ".',
    'Nó không xấu hổ. Sáng nào nó cũng ra bờ suối gầm mười tiếng, nghe lại tiếng mình dội từ vách đá.',
    'Hôm chim cả rừng bay dựng lên, hổ con còn đang mải đếm: mới tiếng thứ tám.'] },
  'Vịt Trời': { truyen: [
    'Vịt trời non bay cuối đàn, lúc nào cũng hụt hơi.',
    'Con đầu đàn bảo: đừng đếm quãng đường, hãy đếm nhịp cánh. Một, hai, một, hai.',
    'Mùa sau đến lượt nó bay đầu, và nó đếm thật to cho con bay cuối nghe.'] },
  'Dê Núi': { truyen: [
    'Dê Núi muốn lên đỉnh cao nhất nhưng vách đá dựng đứng.',
    'Mỗi ngày nó chỉ tìm thêm một chỗ đặt móng, rồi tụt xuống ngủ. Ngày sau leo lại từ đầu, nhanh hơn.',
    'Đường lên đỉnh hóa ra là những chỗ đặt chân nó đã thuộc lòng.'] },
  'Nhím Con': { truyen: [
    'Nhím con nhặt được chữ nào là găm lên lưng chữ ấy.',
    'Gai càng nhiều chữ càng nặng. Tối đến nó cuộn tròn, lăn từng chiếc gai mà đọc.',
    'Chữ nào đọc đủ bảy tối thì ngấm vào người, gai lại trống để găm chữ mới.'] },
  'Đom Đóm': { truyen: [
    'Có cậu bé nghèo không có đèn, bắt đom đóm bỏ vào vỏ trứng để đọc sách.',
    'Một con đom đóm thấy cậu học khuya quá, tự bay đến đậu bên trang giấy, không cần ai bắt.',
    'Cậu đỗ đạt, đêm đầu tiên trở về làng chỉ để tìm lại đốm sáng ấy và nói lời cảm ơn.'] },
  'Voi Trắng': { truyen: [
    'Voi trắng được cả vùng kính vì không quên điều gì.',
    'Kỳ thật thuở nhỏ nó quên luôn đường về. Nó tập đi lại con đường cũ trước mỗi khi đi đường mới.',
    'Trí nhớ của voi không phải trời cho. Đó là rất nhiều lần quay lại.'] },
  'Rùa Vàng': { truyen: [
    'Dưới đáy hồ sâu, Rùa Vàng giữ một thanh gươm báu.',
    'Nó chỉ trao gươm cho người biết chờ. Kẻ đến xin vội vàng thấy mặt hồ im lìm.',
    'Có người ngày nào cũng ra hồ ôn chữ, không xin gì. Một sớm, rùa nổi lên, ngậm gươm đặt ngay dưới chân người ấy.'] },
  'Chim Công': { truyen: [
    'Chim Công non chỉ có bộ lông xám ngắn ngủn.',
    'Mỗi tiếng chim lạ học được, nó lại mọc một chiếc lông có mắt xanh.',
    'Khi xòe đuôi, mỗi con mắt trên đó kể lại một ngày nó đã không lười.'] },
  'Sếu Đầu Đỏ': { truyen: [
    'Sếu đầu đỏ đứng một chân giữa đầm lầy hàng giờ liền.',
    'Lũ cò hỏi nó làm gì. Nó đáp: đang nghĩ lại điệu múa hôm qua, chỗ nào còn vấp.',
    'Đến hội mùa xuân, điệu múa của sếu không sai một bước, vì trong đầu nó đã múa cả nghìn lần.'] },
  'Gấu Đen': { truyen: [
    'Gấu đen mê mật ong, mà tổ ong thì ở tít trên cao.',
    'Lần đầu ngã, lần hai bị đốt. Nó ghi nhớ từng lỗi, lần sau tránh đúng lỗi ấy.',
    'Được hũ mật đầu tiên, nó ăn một nửa. Nửa kia để dành cho ngày học mệt nhất.'] },
  'Trăn Ngọc': { truyen: [
    'Trăn Ngọc cứ mỗi năm lại lột da một lần.',
    'Nó bảo lớp da cũ là những điều mình từng tưởng đã đúng. Không bỏ đi thì không lớn được.',
    'Lột đủ chín lần, trên trán nó hiện viên ngọc soi được chỗ sai trong câu chữ.'] },
  'Nghê Đá': { truyen: [
    'Trước cổng trường làng có một con nghê đá ngồi canh.',
    'Nó chẳng nói được, nhưng đếm được ai đi học đều. Trò nào không nghỉ, lưng áo tự dưng bớt ướt mưa.',
    'Trăm năm rêu phủ, người làng vẫn xoa đầu nghê trước ngày thi, rồi về ôn thêm một lượt cho chắc.'] },
  'Bạch Hổ': { truyen: [
    'Bạch Hổ trấn phương Tây, nổi tiếng nóng nảy.',
    'Học chữ mãi không vào, nó cào nát vách núi. Cụ già bảo: viết chậm lại, mỗi nét một hơi thở.',
    'Nét chữ cuối cùng trên đá ngay ngắn đến nỗi vằn trên trán nó xếp thành chữ vương.'] },
  'Huyền Vũ': { truyen: [
    'Rùa và rắn cùng giữ phương Bắc, tính nết trái ngược.',
    'Rùa nhớ lâu mà chậm hiểu. Rắn hiểu nhanh mà mau quên. Hai đứa chê nhau suốt một mùa đông.',
    'Rồi rắn quấn lên mai rùa, đứa giảng đứa nhớ. Từ đó chúng là một, không câu hỏi nào làm khó được.'] },
  'Chu Tước': { truyen: [
    'Chim sẻ lửa phương Nam sinh ra chỉ bằng một đốm than.',
    'Ngày nào không học, ngọn lửa trên đuôi nó nhỏ đi một chút. Học lại thì bùng lên.',
    'Nó giữ lửa qua một nghìn ngày liền, và bầu trời phương Nam từ đó mang tên nó.'] },
  'Kỳ Lân': { truyen: [
    'Kỳ Lân chỉ xuất hiện khi trong thiên hạ có người hiền.',
    'Nó đi tìm, không tìm người giỏi nhất, mà tìm người chịu nhận mình chưa biết để hỏi.',
    'Gặp một cô học trò hỏi đến câu thứ một trăm, nó cúi đầu cho cô chạm vào sừng.'] },
  'Tôn Ngộ Không': { truyen: [
    'Con khỉ đá vượt biển tìm thầy để học phép.',
    'Bảy năm đầu nó chỉ quét sân, gánh nước, nghe lỏm bài giảng. Nó không bỏ về.',
    'Một đêm thầy gõ đầu ba cái. Người khác tưởng bị phạt, nó hiểu là hẹn canh ba đến học.'] },
  'Phượng Hoàng Lửa': { truyen: [
    'Phượng Hoàng Lửa cứ học đến cùng kiệt thì hóa thành tro.',
    'Người ta tưởng nó bỏ cuộc. Từ đống tro, nó bắt đầu lại, và lần này chữ cũ quay về nhanh gấp đôi.',
    'Nó bảo: quên không phải là hết. Ôn lại chính là sống lại.'] },
  'Sóc Đỏ': { truyen: [
    'Thu đến, sóc đỏ chôn hạt dẻ khắp rừng rồi quên gần hết chỗ chôn.',
    'Nó nghĩ ra một cách: chiều nào cũng đi một vòng, ghé lại đúng những gốc cây hôm qua, hôm kia, tuần trước.',
    'Đông đến, nó tìm lại được cả. Chỗ hạt bị quên từ đầu đã mọc thành cây, còn chỗ được ghé lại thì thành bữa ăn.'] },
  'Nhím Rừng': { truyen: [
    'Nhím rừng nhút nhát, hễ ai hỏi gì là cuộn tròn thành quả bóng gai.',
    'Một hôm nó tập trả lời trong lòng quả bóng, hôm sau hé mũi ra nói một từ.',
    'Giờ nó nói được cả câu. Gai vẫn còn đó, nhưng chỉ dùng khi gặp chó sói.'] },
  'Cáo Tuyết': { truyen: [
    'Cáo tuyết sống nơi mùa đông dài đến nửa năm, chẳng có gì để làm.',
    'Nó nằm cuộn trong đuôi và nhẩm lại mọi tiếng đã nghe từ mùa hè: tiếng ngỗng, tiếng hải cẩu, tiếng người.',
    'Xuân về, bầy chim ngạc nhiên vì con cáo chào đúng giọng từng loài.'] },
  'Cú Trắng': { truyen: [
    'Cú trắng làm nghề đưa thư giữa các tháp học.',
    'Thư viết sai nó vẫn đưa, nhưng đậu lại bên cửa sổ đợi người ta đọc lại rồi sửa.',
    'Người nhận bảo thư qua tay cú ít khi có lỗi. Cú bảo: tại ta chịu chờ.'] },
  'Hươu Con': { truyen: [
    'Hươu con đứng dậy lần đầu, bốn chân khuỵu ra bốn hướng.',
    'Nó ngã đúng mười một lần. Mẹ không đỡ, chỉ đứng đợi bên cạnh.',
    'Đến chiều nó đã chạy được. Không ai nhớ những lần ngã, kể cả nó.'] },
  'Chó Chăn Cừu': { truyen: [
    'Chú chó chăn cừu mới vào nghề không nhớ nổi tên trăm con cừu.',
    'Mỗi tối nó đếm lại, con nào hay lạc thì đếm hai lần.',
    'Cuối mùa, nó nghe tiếng "be" trong sương là biết ai đang gọi.'] },
  'Mèo Rừng': { truyen: [
    'Mèo rừng muốn bắt được tiếng suối, tiếng lá, tiếng chuột trong đêm.',
    'Nó nhắm mắt ngồi yên, mỗi đêm chỉ tách ra thêm một âm.',
    'Đôi tai có chùm lông của nó giờ nghe được cả chỗ người khác đọc nhấn sai.'] },
  'Lợn Rừng': { truyen: [
    'Lợn rừng húc đầu vào mọi thứ, kể cả bài khó.',
    'Húc mãi chỉ u trán. Nó đành lùi lại, đào quanh gốc từng chút một.',
    'Cây đổ. Từ đó gặp bài to, nó chia nhỏ rồi mới húc.'] },
  'Thiên Nga': { truyen: [
    'Chú chim xám bị cả đầm chê vì kêu nghe chẳng giống ai.',
    'Nó không cãi, chỉ soi mặt nước mà tập hát, ngày nắng cũng như ngày mưa.',
    'Một sớm nó thấy trong nước một con thiên nga trắng. Nó ngoái lại tìm, hóa ra là mình.'] },
  'Hải Ly': { truyen: [
    'Hải ly xây đập bằng từng khúc gỗ một.',
    'Lũ cuốn đi ba khúc, nó đặt lại bốn. Nó không ngồi tiếc khúc đã trôi.',
    'Đến thu, sau đập là cả một hồ nước lặng. Chữ học cũng vậy, giữ được mới thành hồ.'] },
  'Quạ Đen': { truyen: [
    'Quạ khát nước gặp cái bình chỉ còn một đáy nước.',
    'Nó thả từng viên sỏi. Hai mươi viên đầu chẳng thấy gì, nó vẫn thả.',
    'Viên thứ ba mươi, nước chạm mỏ. Từ đó quạ tin vào những thứ tăng chậm.'] },
  'Ong Mật': { truyen: [
    'Ong non hỏi chị: bao nhiêu bông hoa thì được một thìa mật?',
    'Chị đáp: đừng hỏi, đậu xuống bông trước mặt đi.',
    'Hết mùa, ong non có cả một ô mật và quên mất mình từng hỏi.'] },
  'Sói Xám': { truyen: [
    'Sói đầu đàn hồi trẻ tru lạc giọng, cả bầy cười.',
    'Đêm nào nó cũng lên mỏm đá tru một mình, nghe tiếng vọng mà chỉnh.',
    'Giờ nó cất giọng là bầy đáp lời từ ba thung lũng.'] },
  'Gấu Nâu': { truyen: [
    'Gấu con đứng giữa thác tập bắt cá hồi, vồ trượt cả buổi.',
    'Gấu mẹ bảo: đừng nhìn chỗ cá đang ở, nhìn chỗ nó sắp đến.',
    'Hôm ngoạm được con đầu tiên, nó hiểu rằng mọi lần trượt đều đã dạy nó nhìn.'] },
  'Đại Bàng': { truyen: [
    'Đại bàng non sợ độ cao, chỉ nép trong tổ.',
    'Nó tập từ cành thấp, rồi mỏm đá, rồi vách núi. Mỗi ngày cao thêm một sải cánh.',
    'Khi lượn trên mây, nó thấy cả con đường mình đã leo, bé tí và liền một mạch.'] },
  'Tuần Lộc': { truyen: [
    'Con tuần lộc mũi đỏ bị bạn trêu suốt.',
    'Nó cứ lặng lẽ tập bay trong tuyết, ngã đâu nhớ đấy.',
    'Đêm sương mù dày nhất năm, chính cái mũi và những giờ tập ấy dẫn cả đoàn về.'] },
  'Bò Rừng': { truyen: [
    'Gặp bão tuyết, muông thú quay lưng chạy. Bò rừng thì đi thẳng vào.',
    'Nó biết đi ngược bão thì ra khỏi bão nhanh hơn.',
    'Phần khó nhất của bài học cũng nên đi thẳng qua, né mãi thì nó đuổi theo mãi.'] },
  'Cá Voi Bạc': { truyen: [
    'Cá voi bạc hát những bài dài hàng giờ dưới đáy biển.',
    'Nó không học một lúc cả bài. Mỗi mùa thêm một đoạn, hát lại từ đầu rồi mới nối.',
    'Bài hát của nó giờ đi qua cả đại dương, không rơi một nốt.'] },
  'Dê Phù Thủy': { truyen: [
    'Cụ dê già có quyển sách phép đã sờn gáy.',
    'Học trò xin một câu thần chú để thuộc bài ngay. Cụ đưa câu: "Mai đọc lại."',
    'Đọc đủ bảy cái "mai", trò mới biết câu ấy linh thật.'] },
  'Ngựa Trắng': { truyen: [
    'Ngựa trắng phi rất nhanh nhưng hay vấp ở khúc quanh.',
    'Nó đi bộ lại đúng khúc ấy, chậm rãi, đến khi chân tự biết đường.',
    'Từ đó người ta chỉ thấy nó phi êm, không ai thấy những vòng đi bộ.'] },
  'Kỳ Mã': { truyen: [
    'Kỳ mã chỉ cho chạm vào sừng những ai thật lòng muốn học.',
    'Một cô bé đến mỗi ngày, không xin gì, chỉ đọc bài cho nó nghe.',
    'Ngày thứ một trăm, sừng nó chạm trang sách và những chữ khó nhất bỗng dễ đọc.'] },
  'Nhân Mã': { truyen: [
    'Thầy nhân mã dạy cung và dạy chữ cùng một lối.',
    'Trò bắn trượt, thầy không chê, chỉ hỏi: lệch trái hay lệch phải?',
    'Biết mình sai kiểu gì thì mũi tên sau đã gần đích hơn.'] },
  'Tiên Rừng': { truyen: [
    'Tiên rừng giữ những đốm sáng, mỗi đốm là một điều ai đó đã nhớ được.',
    'Người quên, đốm mờ dần. Người ôn lại, đốm sáng gấp đôi.',
    'Đêm rừng sáng nhất là sau một mùa nhiều người chịu ôn bài.'] },
  'Người Cá': { truyen: [
    'Nàng cá mê tiếng nói trên bờ nhưng nước làm âm méo đi.',
    'Nàng ngoi lên mỗi hoàng hôn, nghe người chài hát rồi hát theo từng câu.',
    'Lên bờ, nàng nói năng tự nhiên đến mức không ai ngờ từ đâu tới.'] },
  'Sư Tử Cánh': { truyen: [
    'Sư tử cánh canh cổng thành cổ và ra câu đố cho khách qua đường.',
    'Trả lời sai nó không ăn thịt ai, chỉ bảo mai quay lại.',
    'Người quay lại đủ lâu đều qua được cổng. Câu đố thật ra là: bạn có quay lại không.'] },
  'Người Lùn Thợ Rèn': { truyen: [
    'Bác thợ rèn lùn rèn một thanh kiếm mất bảy mùa đông.',
    'Sắt nung rồi đập, nguội rồi lại nung. Vội một nhịp là nứt.',
    'Bác bảo trí nhớ cũng như thép: để nguội, nung lại, mỗi lần một cứng hơn.'] },
  'Rồng Lửa': { truyen: [
    'Rồng lửa canh một kho báu toàn sách cũ.',
    'Nóng tính, nó phun lửa mỗi khi không hiểu, cháy mất bao nhiêu trang. Nó học cách đếm đến mười trước đã.',
    'Giờ lửa của nó chỉ dùng để thắp đèn đọc đêm.'] },
  'Phượng Hoàng': { truyen: [
    'Phượng hoàng cứ năm trăm năm lại quên hết một lần.',
    'Nó không buồn. Học lại lần sau bao giờ cũng nhanh hơn lần trước.',
    'Đó là bí mật của nó: cái đã từng học không mất hẳn, chỉ ngủ dưới tro.'] },
  'Thần Sấm Thor': { truyen: [
    'Thor có cây búa nặng đến nỗi lần đầu nhấc không nổi.',
    'Sáng nào chàng cũng thử, mỗi ngày nhích thêm một sợi tóc.',
    'Ngày búa rời đất, trời nổi sấm. Người đời chỉ nghe tiếng sấm, không thấy những buổi sáng.'] },
  'Nữ Thần Athena': { truyen: [
    'Athena, nữ thần trí tuệ, có một con cú và không bao giờ trả lời ngay.',
    'Người hỏi nàng đường tắt đến hiểu biết. Nàng trồng một cây ô liu và bảo ngồi đợi nó ra quả.',
    'Mấy năm chăm cây, người ấy ngày nào cũng học. Quả chín, câu hỏi cũng tự hết.'] },
  'Cầy Vằn': { truyen: [
    'Cả đàn cầy phân công nhau đứng gác, chú bé nhất chưa biết nhìn gì.',
    'Nó đứng cạnh chị, mỗi ngày học thêm một bóng: bóng chim, bóng rắn, bóng mây.',
    'Một trưa nó hô đúng lúc. Cả đàn thoát, còn nó biết mình đã thuộc bài.'] },
  'Lạc Đà': { truyen: [
    'Lạc đà đi qua sa mạc, chẳng bao giờ hỏi còn bao xa.',
    'Mỗi lần gặp nước nó uống cho đủ, để dành trong bướu những ngày khô hạn.',
    'Học lúc khỏe là trữ nước. Đến hôm mệt, vẫn còn cái mà dùng.'] },
  'Ngựa Vằn': { truyen: [
    'Ngựa vằn con phải nhận ra mẹ giữa hàng trăm bộ sọc giống nhau.',
    'Nó nhìn mãi một chỗ: cái vằn cong bên vai. Ngày nào cũng nhìn.',
    'Giờ nó thấy mẹ từ rất xa. Chữ giống nhau cũng thế, nhìn kỹ một nét là phân biệt được.'] },
  'Hươu Cao Cổ': { truyen: [
    'Hươu cao cổ muốn ăn lá trên ngọn cây cao nhất.',
    'Cổ nó không dài ra trong một đêm. Mỗi ngày nó chỉ vươn quá hôm trước một chiếc lá.',
    'Ngẩng lên một hôm, nó thấy mình đã nhìn được cả đồng cỏ.'] },
  'Hà Mã': { truyen: [
    'Hà mã trông lười, cả ngày ngâm mình dưới nước.',
    'Thật ra dưới đó nó đang lẩm nhẩm lại chuyện đêm qua, chỉ chừa hai tai lên nghe.',
    'Chim nhỏ đậu trên đầu kể: bác ấy nhớ dai nhất khúc sông này.'] },
  'Đà Điểu': { truyen: [
    'Đà điểu không bay được, từng buồn vì chuyện ấy.',
    'Nó thôi nhìn trời, tập chạy. Sáng một vòng, chiều một vòng.',
    'Không ai trên đồng đuổi kịp nó. Mỗi người có một đường giỏi riêng.'] },
  'Linh Dương': { truyen: [
    'Linh dương non sinh ra đã phải tập nhảy.',
    'Nhảy qua hòn đá trước, rồi bụi cỏ, rồi con suối nhỏ. Chưa qua thì lùi lại lấy đà.',
    'Đến hôm gặp vực thật, chân nó đã biết phải làm gì.'] },
  'Rùa Sa Mạc': { truyen: [
    'Rùa sa mạc đi chậm đến mức cát kịp lấp dấu chân sau lưng.',
    'Nó không ngoái lại xem dấu. Nó nhớ đường bằng cách ngày nào cũng đi.',
    'Năm mươi mùa nắng, nó là người duy nhất còn biết hố nước ở đâu.'] },
  'Cáo Tai To': { truyen: [
    'Cáo tai to nghe được cả tiếng cát chảy.',
    'Đôi tai ấy lúc bé chỉ nghe thấy ồn. Nó nằm im mỗi đêm, tách từng tiếng một.',
    'Nay nó nghe ra con bọ dưới đất sâu. Luyện nghe cũng là nằm yên mà tách âm.'] },
  'Vượn Cáo': { truyen: [
    'Vượn cáo hay ca hát, nhưng hát chung thì lệch nhịp.',
    'Sáng nào cả đàn cũng hát lại một bài từ đầu, ai sai thì cười rồi hát tiếp.',
    'Đến mùa mưa, tiếng đàn vượn vang đều khắp rừng.'] },
  'Tắc Kè Hoa': { truyen: [
    'Tắc kè con muốn đổi màu theo lá mà cứ ra màu tím.',
    'Nó nhìn thật lâu từng chiếc lá rồi mới thử. Sai màu thì thử lại.',
    'Nói theo giọng người bản xứ cũng vậy: nghe lâu, bắt chước, chỉnh dần.'] },
  'Bọ Hung': { truyen: [
    'Bọ hung đẩy viên đất to gấp mấy lần mình lên dốc.',
    'Viên đất lăn xuống, nó đi theo, đẩy lại. Không mắng con dốc.',
    'Người xưa nhìn nó mà nghĩ: mặt trời mọc mỗi sáng chắc cũng nhờ ai đó chịu đẩy.'] },
  'Voi Đồng Cỏ': { truyen: [
    'Voi đầu đàn dẫn cả đàn đi tìm nước mùa hạn.',
    'Bà nhớ đường vì hồi nhỏ đã lẽo đẽo theo mẹ đi lại con đường ấy nhiều mùa.',
    'Ký ức của voi là của để dành từ rất nhiều lần đi lại.'] },
  'Sư Tử': { truyen: [
    'Sư tử con gầm tiếng đầu tiên nghe như mèo.',
    'Nó không nản, hoàng hôn nào cũng ngồi lên mỏm đá tập cho vững hơi.',
    'Một chiều, tiếng gầm vang xa cả cánh đồng. Nó quay lại dạy đàn em.'] },
  'Báo Gấm': { truyen: [
    'Báo gấm rình mồi rất giỏi, học chữ thì nóng ruột.',
    'Nó thử rình từng chữ như rình mồi: im lặng, nhìn kỹ, không vội vồ.',
    'Chữ nào bị nó rình kỹ thì không chạy thoát được nữa.'] },
  'Tê Giác': { truyen: [
    'Tê giác mắt kém, trước đây cứ thấy gì lạ là húc.',
    'Con chim nhỏ trên lưng bảo: hãy nghe trước, ngửi trước, rồi hẵng đoán.',
    'Từ đó nó ít húc nhầm. Đọc đề cũng nên đọc hết rồi mới chọn.'] },
  'Cá Sấu': { truyen: [
    'Cá sấu nằm im hàng giờ, ai cũng tưởng khúc gỗ.',
    'Trong lúc ấy nó đang chờ đúng một khoảnh khắc và không để trí óc đi chơi.',
    'Mười phút chăm chú hơn một giờ vừa học vừa ngó nghiêng.'] },
  'Khỉ Đột': { truyen: [
    'Khỉ đột to khỏe mà tập bóc chuối cho em bé thì lúng túng.',
    'Nó làm chậm lại, nói to từng bước, làm đi làm lại.',
    'Em bé biết bóc, còn nó hiểu rõ hơn cả trước. Dạy là cách ôn tốt nhất.'] },
  'Rắn Hổ Mang': { truyen: [
    'Hổ mang chỉ múa khi nghe đúng điệu sáo.',
    'Người thổi sáo trẻ thổi sai cả tháng, rắn chẳng buồn ngẩng đầu.',
    'Hôm nốt cuối đã đúng, rắn vươn lên xòe mang như chấm điểm mười.'] },
  'Chim Ưng': { truyen: [
    'Chim ưng săn mồi nhờ đôi mắt, nhưng mắt cũng phải luyện.',
    'Mỗi ngày nó bay cao thêm, tập nhìn ra vật nhỏ hơn hôm trước.',
    'Người đọc nhiều cũng vậy, lướt qua là thấy ngay chỗ quan trọng.'] },
  'Thần Cò Thoth': { truyen: [
    'Thoth đầu cò được coi là người bày ra chữ viết.',
    'Có vị vua hỏi: có chữ rồi thì khỏi cần nhớ chứ? Thoth lắc mỏ, bảo chữ chỉ là cái nhắc.',
    'Muốn thành của mình thì vẫn phải gấp sách lại mà đọc ra.'] },
  'Thần Ưng Horus': { truyen: [
    'Horus mất một mắt trong trận đánh, tưởng không nhìn rõ được nữa.',
    'Mắt được chữa lành từng phần một, mỗi đêm một chút như trăng đầy dần.',
    'Con mắt ấy thành bùa hộ mệnh: hỏng thì sửa, thiếu thì bù, miễn đừng bỏ.'] },
  'Sói Sa Mạc': { truyen: [
    'Sói sa mạc dẫn khách lữ hành qua đêm không trăng.',
    'Nó thuộc sao nhờ đêm nào cũng ngẩng nhìn, mỗi đêm nhận thêm một ngôi.',
    'Khách hỏi bí quyết, nó chỉ lên trời: đêm nay nhớ một ngôi thôi.'] },
  'Nhện Anansi': { truyen: [
    'Anansi muốn gom hết mọi câu chuyện trên đời vào một quả bầu.',
    'Ôm cả bầu leo cây thì không được. Cậu con bảo: đeo ra sau lưng, leo từng nấc.',
    'Anansi hiểu ra không ai giữ riêng được trí khôn, bèn đem chuyện kể khắp nơi.'] },
  'Voi Cổ Đại': { truyen: [
    'Voi lông dài ngủ trong băng suốt mấy nghìn mùa đông.',
    'Tỉnh dậy, tiếng nói quanh nó đã đổi. Nó không ngại, học lại từ tiếng chào.',
    'Người ta bảo nó già quá rồi. Nó đáp: còn thở thì còn học.'] },
  'Sư Tử Trắng': { truyen: [
    'Sư tử trắng khác cả đàn, đi đâu cũng bị nhìn.',
    'Nó không trốn. Nó thành con biết lắng nghe nhất, nhớ tên và chuyện của từng con.',
    'Về sau đàn chọn nó đứng đầu, vì màu lông thì ai cũng quên, điều nó nhớ thì không.'] },
  'Nhân Sư': { truyen: [
    'Nhân Sư nằm giữa cát hỏi khách một câu đố.',
    'Kẻ trả lời bừa đều phải quay về. Người ngồi xuống nghĩ cho kỹ mới được đi qua.',
    'Nó bảo: đáp án không quý bằng lúc ngươi chịu ngồi mà nghĩ.'] },
  'Nữ Thần Bastet': { truyen: [
    'Bastet, nữ thần đầu mèo, giữ niềm vui trong mỗi nhà.',
    'Bà thấy lũ trẻ học mà mặt mày ủ rũ, bèn gõ nhịp cho chúng vừa đọc vừa hát.',
    'Bài hát thuộc nhanh và lâu quên. Vui cũng là một cách nhớ.'] },
  'Rắn Cầu Vồng': { truyen: [
    'Rắn Cầu Vồng ngủ dưới giếng sâu, chỉ ngoi lên sau mưa.',
    'Mỗi màu trên mình là một thứ tiếng nó đã học, màu sau chậm hơn màu trước.',
    'Khi đủ bảy màu, nó vắt mình qua trời để nhắc: kiên nhẫn đến hết cơn mưa.'] },
  'Thần Anubis': { truyen: [
    'Anubis đầu sói cầm cân, đặt trái tim lên so với một chiếc lông.',
    'Người học trò sợ mình chưa giỏi. Thần bảo cân này không đo giỏi hay dở.',
    'Nó đo xem ngươi có thật lòng cố gắng không. Lòng thật thì tim nhẹ như lông.'] },
  'Lạc Đà Cừu': { truyen: [
    'Trên núi cao, lạc đà cừu chở hàng đi từng bước nhỏ.',
    'Chất nặng quá thì nó nằm xuống, không đi nữa. Bớt đi một chút, nó lại đi suốt ngày.',
    'Chia bài vừa sức thì đi được xa. Nó biết điều đó trước mọi người.'] },
  'Gấu Mèo': { truyen: [
    'Gấu mèo đêm nào cũng lục lọi, tò mò mọi thứ.',
    'Gặp cái nắp khó mở, nó xoay đủ kiểu, đêm sau lại thử tiếp đúng cái nắp ấy.',
    'Mở được một lần là nhớ mãi, vì chính tay nó tìm ra.'] },
  'Sóc Bay': { truyen: [
    'Sóc bay nhỏ đứng trên cành, không dám nhảy.',
    'Lần đầu nó chỉ lượn sang cành bên. Tối nào cũng thử xa thêm một chút.',
    'Giờ nó lượn qua cả khoảng rừng, và quên mất cành đầu tiên từng đáng sợ thế nào.'] },
  'Chim Ruồi': { truyen: [
    'Chim ruồi bé xíu, tim đập nhanh, chẳng đứng yên được lâu.',
    'Nó không ép mình ngồi một giờ. Nó ghé mỗi bông hoa một chút, nhưng ghé rất đều.',
    'Cuối ngày nó đã qua cả nghìn bông. Học nhiều lượt ngắn cũng đầy mật.'] },
  'Ếch Độc': { truyen: [
    'Ếch độc mặc áo đỏ chói giữa rừng xanh.',
    'Nó không giấu mình. Nó tập nói to, rõ từng tiếng, ai cũng nghe thấy.',
    'Nói sai cũng được nghe, được sửa. Nhờ vậy nó sửa nhanh nhất ao.'] },
  'Lười Ba Ngón': { truyen: [
    'Lười làm gì cũng chậm, một buổi chỉ leo được một đoạn cành.',
    'Nhưng nó chưa nghỉ hẳn ngày nào, và không bao giờ buông cành đang nắm.',
    'Một năm sau nó ở trên ngọn cây. Chậm mà không buông thì vẫn tới.'] },
  'Chuột Lang Nước': { truyen: [
    'Chuột lang nước ngâm mình điềm tĩnh, chim đậu đầy lưng.',
    'Bài khó đến mấy nó cũng không cuống. Thở một hơi, làm từng câu.',
    'Đi thi, nó đặt quả quýt lên đầu cho vui rồi làm bài như mọi ngày.'] },
  'Tê Tê Giáp': { truyen: [
    'Chú thú mặc giáp hễ bị chê là cuộn tròn lại.',
    'Bạn bảo: giáp để che mưa đá, đừng che lời góp ý.',
    'Nó hé ra nghe, sửa được một lỗi, và thấy chẳng đau chút nào.'] },
  'Vẹt Đỏ': { truyen: [
    'Vẹt đỏ nghe gì nhại nấy, mà chẳng hiểu nghĩa.',
    'Bà chủ rừng bảo: nói xong thì chỉ vào vật ấy. Nó làm theo, từng từ một.',
    'Từ đó nó không nhại nữa. Nó nói chuyện.'] },
  'Chim Toucan': { truyen: [
    'Toucan có cái mỏ to, ai cũng bảo chắc nói khó.',
    'Nó tập phát âm chậm, từng âm, trước mặt suối để nghe tiếng mình dội lại.',
    'Giờ tiếng nó rõ nhất rừng, cái mỏ hóa ra là loa.'] },
  'Cá Hồi': { truyen: [
    'Cá hồi bơi ngược dòng cả nghìn dặm để về suối cũ.',
    'Gặp thác, nó nhảy. Trượt thì nghỉ trong vũng lặng rồi nhảy lại.',
    'Nó về đến nơi. Nghỉ không phải là bỏ, miễn là còn quay mặt ngược dòng.'] },
  'Chó Đồng Cỏ': { truyen: [
    'Cả làng chó đồng cỏ có riêng tiếng báo cho chim, cho cáo, cho người.',
    'Con non học không hết một lượt. Mỗi ngày nó nghe và đáp lại vài tiếng.',
    'Lớn lên nó đứng gác trước hang, gọi đúng tên từng thứ.'] },
  'Báo Đốm': { truyen: [
    'Báo đốm săn đêm, mỗi lần chỉ nhắm một con mồi.',
    'Đuổi hai con là mất cả hai. Nó học điều ấy sau nhiều đêm đói.',
    'Nó đem lối ấy đi học chữ: xong một bài mới sang bài kế.'] },
  'Sói Đồng Cỏ': { truyen: [
    'Sói đồng cỏ tinh ranh, hay tìm đường tắt.',
    'Nó tìm được đường tắt cho mọi thứ, trừ việc nhớ. Học vội hôm trước, hôm sau rỗng.',
    'Đành quay lại đường dài: ôn hôm nay, ôn ngày kia, ôn tuần sau. Hóa ra đường ấy ngắn nhất.'] },
  'Bò Bison': { truyen: [
    'Bò bison đi giữa bão tuyết, đầu cúi thấp.',
    'Nó không nhìn cả đồng tuyết, chỉ gạt tuyết trước mõm tìm ngọn cỏ kế tiếp.',
    'Qua đông, đàn bò vẫn đủ. Đông dài nào cũng qua bằng từng miệng cỏ.'] },
  'Gấu Xám': { truyen: [
    'Gấu xám ngủ suốt mùa đông, tỉnh dậy quên sạch đường đến bờ cá.',
    'Nó không buồn, lần theo vết cào cũ trên thân cây do chính mình để lại.',
    'Ghi chú cho ngày sau là việc khôn nhất một con gấu từng làm.'] },
  'Đại Bàng Đầu Trắng': { truyen: [
    'Đại bàng non mổ trượt cá mười lần liền.',
    'Đại bàng mẹ không bắt hộ. Bà bay vòng trên cao cho con nhìn cách xòe vuốt.',
    'Lần thứ mười một nước tung trắng, con cá nằm gọn trong chân nó.'] },
  'Trăn Anaconda': { truyen: [
    'Trăn khổng lồ ăn một bữa thật to rồi nằm cả tháng.',
    'Đem lối ấy đi học, nó nhồi một đêm trăm từ và chẳng tiêu nổi từ nào.',
    'Nó đổi sang ăn từng miếng nhỏ mỗi ngày. Chữ vào đến đâu thấm đến đó.'] },
  'Kền Kền Chúa': { truyen: [
    'Kền kền chúa đầu đủ màu, được gọi là vua mà không tranh ăn.',
    'Nó đậu cao chờ, nhìn hết một lượt rồi mới đáp xuống.',
    'Đọc hết câu hỏi rồi hẵng trả lời, đó là cung cách của vua.'] },
  'Cá Heo Sông': { truyen: [
    'Cá heo hồng sống trong dòng nước đục, nhìn chẳng được xa.',
    'Nó luyện tai, phát tiếng rồi nghe tiếng dội về, cả ngàn lần.',
    'Nước đục mấy nó cũng biết đường. Nghe nhiều thì tiếng lạ cũng thành quen.'] },
  'Chim Sấm': { truyen: [
    'Chim Sấm vỗ cánh là trời gầm, nhưng lúc nhỏ chỉ vỗ ra gió nhẹ.',
    'Ngày nào nó cũng đập cánh trên đỉnh núi, không ai nghe thấy gì.',
    'Rồi một mùa hè, cả thung lũng ngẩng đầu. Sấm là tiếng của những ngày không ai nghe.'] },
  'Báo Thiêng': { truyen: [
    'Trong đền cũ có con báo đen mắt xanh giữ lời nguyền chữ viết.',
    'Ai đọc ẩu, nó làm chữ nhảy lung tung. Ai đọc kỹ, chữ nằm yên.',
    'Người hiểu ra nó chẳng phù phép gì, chỉ đọc kỹ thì chữ rõ.'] },
  'Linh Hồn Sói': { truyen: [
    'Linh Hồn Sói đi cạnh những người học một mình trong đêm.',
    'Nó không nhắc bài. Nó chỉ ngồi đó để người ta bớt thấy đơn độc.',
    'Người ấy đỗ đạt, quay lại tìm. Sói đã sang ngồi cạnh một ngọn đèn khác.'] },
  'Người Ngô': { truyen: [
    'Truyện kể con người đầu tiên được nặn từ bột ngô.',
    'Họ chưa biết gì, phải học gọi tên mưa, tên đất, tên nhau.',
    'Mỗi mùa gieo lại một lần, mỗi mùa nhớ thêm một ít. Người lớn lên như ngô.'] },
  'Nhện Bà': { truyen: [
    'Nhện Bà dạy người dệt vải bên đống lửa.',
    'Sợi đứt, bà không quở, chỉ bảo nối lại ngay chỗ đứt rồi dệt tiếp.',
    'Ngừng học mấy hôm cũng thế. Nối lại từ chỗ dở, tấm vải vẫn thành.'] },
  'Quạ Thần': { truyen: [
    'Thuở trời còn tối, quạ đi tìm mặt trời cất trong chiếc hộp.',
    'Nó phải học tiếng của người giữ hộp, học đến khi họ coi như người nhà.',
    'Được mở hộp xem, nó ngậm ánh sáng bay lên. Biết tiếng ai là mở được cửa nhà ấy.'] },
  'Rắn Lông Vũ': { truyen: [
    'Rắn không bay được, cứ ngước nhìn đàn chim.',
    'Mỗi điều học được hóa thành một chiếc lông. Rụng lông nào, nó ôn lại điều ấy.',
    'Đủ bộ lông, nó cưỡi gió đi dạy người làm lịch và viết chữ.'] },
  'Xolotl': { truyen: [
    'Xolotl, thần đầu chó, chuyên dẫn đường qua những chỗ tối.',
    'Người lạc bảo mình quên hết rồi. Xolotl đáp: cứ đi, đến đâu ta soi đến đó.',
    'Đi một đoạn, chuyện cũ lần lượt trở về. Ôn lại bao giờ cũng dễ hơn học mới.'] },
  'Thần Mưa Tlaloc': { truyen: [
    'Thần Mưa cho mưa từ bốn chiếc bình.',
    'Trút cả bình một lúc thì lũ, không tưới thì hạn. Thần học cách rót đều tay.',
    'Đồng ngô xanh quanh năm. Trí nhớ cũng ưa mưa dầm hơn mưa lũ.'] },
  'Nữ Thần Ixchel': { truyen: [
    'Ixchel, nữ thần trăng, dệt cầu vồng và chữa lành.',
    'Một cô bé khóc vì học mãi không thuộc. Bà chỉ lên trăng: nó cũng đầy từng đêm một.',
    'Cô bé học theo trăng, có hôm khuyết hôm tròn mà không bỏ, rồi thuộc lúc nào không hay.'] },
  'Chuột Túi': { truyen: [
    'Chuột túi con nằm trong túi mẹ, chỉ dám thò đầu ra nhìn.',
    'Hôm nào nó cũng nhảy ra một lát rồi chui vào. Mỗi lần ở ngoài lâu thêm một chút.',
    'Đến một ngày cái túi chật. Quen dần là cách lớn lên êm nhất.'] },
  'Gấu Koala': { truyen: [
    'Koala ăn lá bạch đàn rồi ngủ gần hết ngày.',
    'Ai cười nó lười, nó đáp: ngủ đủ thì lá mới tiêu, chữ cũng vậy.',
    'Thức khuya nhồi bài, sáng ra quên. Ngủ một giấc, chữ tự nằm vào chỗ.'] },
  'Chim Kiwi': { truyen: [
    'Kiwi không bay được, mắt lại kém.',
    'Nó dùng cái mỏ dài dò từng tấc đất, đánh hơi từng con sâu.',
    'Mỗi người một cách học. Cứ tìm ra cách của mình thì đêm nào cũng no.'] },
  'Thú Mỏ Vịt': { truyen: [
    'Mỏ như vịt, đuôi như hải ly, ai cũng bảo nó là trò đùa.',
    'Nó không cãi. Nó ghép từng khả năng lại: bơi, đào, dò mồi dưới bùn.',
    'Học mỗi thứ một ít rồi nối lại với nhau, thành ra không ai giống được.'] },
  'Chó Dingo': { truyen: [
    'Dingo đi rất xa mà không lạc giữa hoang mạc đỏ.',
    'Đi đến đâu nó cũng ngoái nhìn lại, nhớ hòn đá, nhớ gốc cây.',
    'Nhìn lại chỗ đã qua một lần thì đường về còn mãi. Ôn bài cũng thế.'] },
  'Gấu Túi': { truyen: [
    'Gấu túi đào hang, mỗi đêm được một đoạn ngắn.',
    'Đất cứng, móng mòn, nó nghỉ rồi đào tiếp đúng chỗ hôm qua.',
    'Cuối mùa nó có cả một ngôi nhà nhiều ngách. Không đêm nào đào được nhiều cả.'] },
  'Nhím Gai': { truyen: [
    'Nhím gai nhỏ sợ bài khó, xù hết gai lên.',
    'Mẹ bảo: đừng nuốt cả tổ kiến, thè lưỡi lấy từng con.',
    'Nó làm từng câu một. Cả tổ kiến hết lúc nào không hay.'] },
  'Cá Hề': { truyen: [
    'Cá hề muốn ở trong hải quỳ, mà tua hải quỳ châm đau.',
    'Nó chạm một cái rồi lùi, hôm sau chạm hai cái, cứ thế quen dần.',
    'Chỗ từng làm nó sợ thành nhà. Tiếng mới cũng vậy, chạm nhiều thì hết rát.'] },
  'Cua Đỏ': { truyen: [
    'Cua đỏ đi ngang, ai cũng bảo đi thế sao tới biển.',
    'Nó không bắt chước ai, cứ đi ngang từng bước đều.',
    'Sáng ra nó đã tắm sóng. Cách đi khác người vẫn tới, nếu chân không nghỉ.'] },
  'Sao Biển': { truyen: [
    'Sao biển gãy mất một cánh.',
    'Nó không khóc lâu, mỗi ngày mọc lại một chút mà mắt thường không thấy.',
    'Vài tháng sau đủ năm cánh. Quên đi một đoạn thì học lại, nó mọc nhanh hơn lần đầu.'] },
  'Cá Ngựa': { truyen: [
    'Cá ngựa bơi chậm nhất vùng san hô.',
    'Dòng nước mạnh, nó quấn đuôi vào cọng rong, giữ chỗ rồi mới đi tiếp.',
    'Lúc bận quá, chỉ cần ôn vài chữ để giữ chỗ. Không trôi mất là được.'] },
  'Bạch Tuộc Nhỏ': { truyen: [
    'Bạch tuộc nhỏ có tám tay, muốn làm tám việc một lúc.',
    'Vỏ sò thì rơi, viên ngọc thì lạc, chẳng việc nào xong.',
    'Nó thử dồn cả tám tay vào một việc. Cái nắp chai khó nhất cũng bật ra.'] },
  'Rùa Biển': { truyen: [
    'Rùa con bò từ bãi cát ra biển, quãng đường dài hơn nó tưởng.',
    'Sóng đẩy lại mấy lần, nó vẫn quay đầu ra khơi.',
    'Nhiều năm sau nó bơi khắp đại dương rồi về đúng bãi cũ. Đi chậm mà nhớ lâu.'] },
  'Cá Đuối': { truyen: [
    'Cá đuối nằm im dưới cát, tưởng như chẳng làm gì.',
    'Thật ra nó đang nghe: tiếng vỏ sò, tiếng chân cua, tiếng nước đổi chiều.',
    'Nghe đủ lâu, nó nhận ra từng tiếng. Luyện nghe cần yên và kiên nhẫn.'] },
  'Cá Mập Trắng': { truyen: [
    'Cá mập trắng cười ra cả hàm răng, ai thấy cũng chạy.',
    'Răng nào gãy, răng sau lại đẩy lên. Nó chẳng tiếc cái răng gãy.',
    'Câu nói sai cũng thế. Bỏ đi, câu đúng hơn đã đợi sẵn phía sau.'] },
  'Cá Voi Lưng Gù': { truyen: [
    'Cá voi lưng gù hát những bài dài cả buổi.',
    'Bài hát không học một lần. Mỗi mùa nó thêm một câu, sửa một đoạn.',
    'Sau nhiều mùa, cả đàn hát theo. Câu dài nào cũng ghép từ câu ngắn.'] },
  'Hải Âu': { truyen: [
    'Hải âu non đập cánh mãi mà chẳng lên được cao.',
    'Chim già bảo: đợi gió, dang cánh, đừng quẫy.',
    'Nó tập mỗi sáng. Khi đã quen gió, nó bay cả ngày gần như không tốn sức.'] },
  'Đà Điểu Emu': { truyen: [
    'Emu không biết đi lùi.',
    'Vấp ngã, nó đứng dậy đi tiếp về phía trước, chẳng ngồi tiếc.',
    'Lỡ mất mấy hôm học thì thôi. Bước tiếp từ hôm nay là được.'] },
  'Quỷ Tasmania': { truyen: [
    'Quỷ Tasmania nóng tính, sai một chút là hét ầm cả rừng.',
    'Một đêm hét khản cổ, nó mới thử ngậm miệng mà đọc lại.',
    'Hóa ra lỗi nhỏ xíu. Bình tĩnh đọc lại rẻ hơn nổi cáu rất nhiều.'] },
  'Cá Sấu Nước Mặn': { truyen: [
    'Cá sấu nằm yên như khúc gỗ từ sáng đến chiều.',
    'Nó không vội đớp mọi thứ trôi qua, chỉ đợi đúng con mồi.',
    'Đừng ôm cả chục sách. Chọn đúng một cuốn rồi ngoạm cho chắc.'] },
  'Sứa Trăng': { truyen: [
    'Sứa trăng không có não, vậy mà đêm nào cũng lên đúng giờ.',
    'Trăng gọi, nó lên. Lặp mãi thành nhịp, chẳng cần cố.',
    'Học đúng một giờ mỗi ngày, rồi đến giờ ấy tay tự mở sách.'] },
  'Mực Khổng Lồ': { truyen: [
    'Mực khổng lồ sống nơi tối nhất, mắt to bằng cái đĩa.',
    'Nơi không có đèn, nó nhìn rất kỹ từng chấm sáng nhỏ.',
    'Gặp đoạn văn tối nghĩa, soi từng chữ một. Sáng dần từ chỗ mình nhận ra.'] },
  'Chim Moa': { truyen: [
    'Người già kể về chim Moa cao lớn đã đi mất từ lâu.',
    'Không còn ai thấy, nhưng tên nó vẫn được nhắc qua từng đời.',
    'Điều được nhắc lại thì còn. Điều không ai ôn thì mất, dù to đến đâu.'] },
  'Người Gác Đá': { truyen: [
    'Tượng đá đứng nhìn ra biển đã mấy trăm năm.',
    'Mỗi viên đá được đẽo từng nhát, nhát nào cũng chẳng thấy đổi gì.',
    'Nhát cuối xong, khuôn mặt hiện ra. Công nhỏ cộng lại mới thành hình.'] },
  'Rắn Đảo': { truyen: [
    'Rắn đảo lột da mỗi khi lớn thêm.',
    'Lúc lột nó ngứa ngáy, khó chịu, nhìn gì cũng mờ.',
    'Qua mấy ngày ấy nó sáng bóng. Đoạn học thấy rối nhất thường là sắp lên bậc.'] },
  'Cá Voi Trắng': { truyen: [
    'Cá voi trắng nhại được tiếng của rất nhiều loài.',
    'Nó nghe trước, im lặng thật lâu, rồi mới thử phát ra.',
    'Sai thì nghe lại và thử nữa. Giờ cả biển băng gọi nó là kẻ biết mọi thứ tiếng.'] },
  'Nữ Thần Hina': { truyen: [
    'Hina đập vỏ cây thành vải dưới ánh trăng.',
    'Một nhát không thành vải. Bà đập đều tay, đêm này qua đêm khác.',
    'Tấm vải mềm đến mức gió cũng thích. Bà bảo trí nhớ phải đập nhiều lần mới mềm.'] },
  'Thần Biển Tangaroa': { truyen: [
    'Tangaroa giữ mọi loài dưới biển và gọi được tên từng con.',
    'Có người hỏi sao nhớ nổi. Ông đáp: sáng nào ta cũng đi một vòng chào chúng.',
    'Đi một vòng qua chữ cũ mỗi sáng, biển chữ rộng mấy cũng thuộc.'] },
  'Nữ Thần Lửa Pele': { truyen: [
    'Pele nóng như nham thạch, muốn dựng đảo trong một đêm.',
    'Lửa phun dữ quá thì đất trôi ra biển, chẳng đọng lại gì.',
    'Bà học cách chảy từng lớp, đợi nguội rồi phủ tiếp. Đảo cao dần và vững mãi.'] },
  'Māui': { truyen: [
    'Māui thấy ngày ngắn quá, chẳng ai kịp học hay làm.',
    'Chàng bện dây, buộc mặt trời lại, bắt nó đi chậm.',
    'Từ đó ngày dài hơn. Chàng bảo: ta không giữ được trời mãi, hãy dùng từng giờ.'] },
  'Thánh Gióng': { truyen: [
    'Gióng lên ba vẫn chưa nói, chưa cười, chỉ nằm yên nghe.',
    'Nghe sứ giả gọi người đánh giặc, câu đầu tiên cậu nói là xin một con ngựa sắt. Cả làng góp gạo, cậu ăn bao nhiêu lớn bấy nhiêu.',
    'Roi sắt gãy, cậu nhổ tre đánh tiếp. Thiếu thứ này thì dùng thứ kia, miễn là không dừng.'] },
  'Mẹ Âu Cơ': { truyen: [
    'Âu Cơ là tiên trên núi, nhớ tên từng loài cây thuốc.',
    'Mẹ sinh trăm trứng, nở trăm người con. Năm mươi người theo cha xuống biển, năm mươi người theo mẹ lên non.',
    'Mỗi nơi nói một giọng, mẹ đều học để hiểu. Mẹ bảo: xa mấy cũng gọi được nhau, nếu còn chịu nghe.'] },
  'Lực Sĩ Hercules': { truyen: [
    'Hercules khoẻ từ bé nhưng nóng nảy, làm gì cũng muốn xong ngay.',
    'Chàng nhận mười hai việc khó. Có việc sức không giúp được, phải ngồi nghĩ, như đổi dòng sông để rửa sạch chuồng ngựa.',
    'Xong việc cuối, người ta khen chàng khoẻ. Chàng nói thứ khoẻ lên nhiều nhất là tính kiên nhẫn.'] },
  'Thần Zeus': { truyen: [
    'Zeus lớn lên trong hang núi trên đảo Crete, giấu mình khỏi người cha.',
    'Cậu tập ném sét mỗi ngày. Ném trượt thì nhặt đá làm bia, nhắm lại.',
    'Khi làm chủ đỉnh Olympus, thần vẫn giữ tia sét đầu tiên bị ném trượt, để nhớ mình từng chưa biết gì.'] },
  'Nữ Thần Isis': { truyen: [
    'Isis muốn biết hết tên gọi của muôn vật, vì biết tên thì chữa được bệnh.',
    'Nàng ghi từng tên vào giấy cói, tên nào đọc sai thì đọc lại cho đúng.',
    'Khi người thân gặp nạn, nàng đi khắp sông Nile gom lại từng mảnh. Không mảnh nào bị bỏ sót.'] },
  'Thần Mặt Trời Ra': { truyen: [
    'Sáng nào Ra cũng chèo thuyền mặt trời qua bầu trời.',
    'Đêm đến, thần đi qua mười hai cửa tối. Cửa nào cũng phải gọi đúng tên người gác mới được qua.',
    'Đã qua bao nhiêu đêm, thần vẫn nhẩm lại mười hai cái tên trước khi đi. Nhờ vậy ngày nào trời cũng sáng.'] },
  'Thần Mặt Trời Inti': { truyen: [
    'Inti toả nắng cho ruộng bậc thang trên núi cao.',
    'Người làng hỏi cách để ngô mọc nhanh. Thần bảo đắp từng bậc ruộng, mỗi mùa một bậc.',
    'Nhiều đời sau, cả sườn núi thành ruộng. Người đắp bậc đầu tiên không thấy được, nhưng không có bậc ấy thì không có gì.'] },
  'Thần Viracocha': { truyen: [
    'Viracocha nặn người đầu tiên bằng đá bên hồ Titicaca.',
    'Thần đi khắp nơi, dạy mỗi làng một thứ tiếng, một bài hát, một nghề.',
    'Dạy xong thần bước ra biển. Ai còn ôn bài hát ấy thì còn nghe tiếng thần đáp lại.'] },
  'Thần Rừng Tāne': { truyen: [
    'Thuở đầu trời ôm chặt đất, muôn loài sống trong bóng tối.',
    'Tāne nằm ngửa, lấy chân đẩy trời lên. Lần một không nhúc nhích, thần nghỉ rồi đẩy tiếp.',
    'Trời tách khỏi đất, ánh sáng tràn vào. Thần trồng cây làm cột, để chỗ sáng ấy không khép lại.'] },
  'Cha Trời Ranginui': { truyen: [
    'Ranginui là trời, mình khoác đầy sao.',
    'Bị tách khỏi đất, cha nhớ mà khóc thành mưa. Mưa lâu ngày làm cây cối mọc lên.',
    'Đêm đêm cha xâu lại từng ngôi sao đã đặt tên. Người đi biển thuộc tên sao thì không bao giờ lạc.'] },
};

const SAO_O = [1, 2, 3, 4, 5];
export const THE = CHAU.flatMap((c) => {
  let n = 0;
  const mot = (ten, sao) => { n += 1; return { id: `${c.id}${n}`, ten, sao, chau: c.id, ...DA_VE[ten] }; };
  const goc = c.ds.flatMap((nhom, i) => nhom.split('|').map((ten) => mot(ten, SAO_O[i])));
  return [...goc, ...c.them.map((ten, i) => mot(ten, 4 + i))]; // thẻ thêm sau nối vào đuôi để mã cũ không đổi
});
const BANG = new Map(THE.map((t) => [t.id, t]));
export const theTheo = (id) => BANG.get(id);
export const daVe = (the) => the.truyen !== undefined;
export const theCuaChau = (chau) => THE.filter((t) => t.chau === chau);
export const canManh = (the) => THE_GIA.manh[the.sao - 1];
export const giaBan = (the) => THE_GIA.ban[the.sao - 1];
// truyện mở mấy phần khi đang có co mảnh
export const phanTruyen = (the, co) => (co >= canManh(the) ? 3 : co >= canManh(the) / 2 ? 2 : co >= 1 ? 1 : 0);

// Thẻ 6 sao "Kỳ quan sống", mỗi châu một thẻ (tranh ở js/the-sao6*.js). Chỉ ra ở Khai Ấn, một lần là đủ thẻ,
// không bán được, không tính vào đủ bộ châu. Sổ ghi ở trường 'kyQuan' của lượt quay.
export const KY_QUAN = [
  { id: 'a6', chau: 'a', ten: '万里长城', viet: 'Vạn Lý Trường Thành, Trung Quốc', truyen: 'Người lính trẻ đứng gác trên phong hỏa đài, đêm nào cũng nhớ nhà. Ông lão giữ tháp bảo: "Tường dài vạn dặm cũng xây từ từng viên gạch. Con nhớ nhà bao nhiêu thì học thêm bấy nhiêu chữ, mai viết thư về." Đến ngày về, anh mang theo một rương đầy thư.' },
  { id: 'u6', chau: 'u', ten: 'Colosseo', viet: 'Đấu trường La Mã, Ý', truyen: 'Đã gần hai nghìn năm, đấu trường vẫn đứng giữa thành Roma. Người ta nói mỗi ô vòm giữ một giọng nói của ngày xưa. Ai kiên nhẫn đứng đủ lâu lúc hoàng hôn sẽ nghe được một lời: thứ đổ xuống thì ít, thứ còn đứng mới đáng kể.' },
  { id: 'p6', chau: 'p', ten: 'أهرامات الجيزة', viet: 'Kim tự tháp Giza, Ai Cập', truyen: 'Nhân Sư hỏi người lữ khách: "Cái gì càng cho đi càng nhiều thêm?" Người ấy nghĩ suốt một đêm sao, sáng ra đáp: "Điều đã học." Nhân Sư nhắm mắt cười, và lần đầu tiên để một người đi qua mà không hỏi câu thứ hai.' },
  { id: 'm6', chau: 'm', ten: 'Machu Pikchu', viet: 'Thành cổ Machu Picchu, Peru', truyen: 'Thành phố ngủ trong mây mấy trăm năm. Ruộng bậc thang dạy người Inca rằng muốn lên đỉnh thì xẻ núi ra từng bậc vừa chân. Đàn lama vẫn ở đó, thong thả gặm cỏ, như thể chưa ai từng rời đi.' },
  { id: 'd6', chau: 'd', ten: 'Uluṟu', viet: 'Núi đá Uluru, Úc', truyen: 'Người Aṉangu kể rằng các bậc tổ tiên đi khắp đất, vừa đi vừa hát, và bài hát để lại dấu trên đá. Mỗi buổi chiều Uluṟu đổi màu một lượt, như đang ôn lại từng câu hát để không quên câu nào.' },
];
export const kyQuanDaCo = (ledger) => new Set(ledger.filter((r) => r.kyQuan).map((r) => r.kyQuan));
// trả thẻ 6 sao trúng được trong lần này, hoặc null; thẻ đã có thì không ra lại
export function rutKyQuan(daCo, rand = Math.random) {
  const con = KY_QUAN.filter((k) => !daCo.has(k.id));
  if (!con.length || rand() >= THE_GIA.kyQuan.tile) return null;
  return con[Math.floor(rand() * con.length)];
}

// loai: 'coin' (1-3 sao) hoặc 'gem' (4-5 sao), rơi từ mọi châu.
export function rutThe(loai = 'coin', rand = Math.random) {
  const tile = THE_GIA.quay[loai]?.tile;
  if (!tile) return null;
  let x = rand() * tile.reduce((a, b) => a + b, 0);
  let sao = tile.findIndex((t) => t > 0) + 1;
  while (sao < 5 && x >= tile[sao - 1]) x -= tile[sao++ - 1];
  const nhom = THE.filter((t) => t.sao === sao && daVe(t));
  return nhom[Math.floor(rand() * nhom.length)];
}

// Tổng mảnh từng nhận (kể cả của thẻ đã bán): quay được, cộng đổi được, trừ mảnh đem đổi.
export function tongNhan(ledger) {
  const tui = {};
  const them = (id, n) => { if (BANG.has(id)) tui[id] = (tui[id] || 0) + n; };
  for (const r of ledger) {
    if (r.type === 'quay') for (const id of r.manh) them(id, 1);
    else if (r.type === 'doi') { them(r.the, 1); for (const id of r.tru) them(id, -1); }
  }
  return tui;
}

// Số mảnh đang có: tổng từng nhận trừ mảnh của những thẻ đã bán.
export function tuiManh(ledger) {
  const tui = tongNhan(ledger);
  for (const r of ledger) if (r.type === 'ban' && BANG.has(r.the)) tui[r.the] = (tui[r.the] || 0) - canManh(theTheo(r.the));
  return tui;
}


// Đủ bộ một châu: đã đạt mấy lần, lần tiếp theo được nhận là lần nào (0 là chưa có gì để nhận).
export function boChau(ledger, chau) {
  const tui = tongNhan(ledger);
  const dat = Math.min(...theCuaChau(chau).map((t) => Math.floor(Math.max(0, tui[t.id] || 0) / canManh(t))));
  const daNhan = new Set(ledger.filter((r) => r.type === 'thuongbo' && r.chau === chau).map((r) => r.lan));
  const lan = THE_GIA.boChau.findIndex((_, i) => i < dat && !daNhan.has(i + 1)) + 1;
  return { dat, lan };
}

// Ba mảnh vừa quay: mỗi mảnh rơi vào ô nào, sau đó thẻ có mấy mảnh (dư thì tính sang bộ sau).
export function chiTiet(truoc, ids) {
  const co = { ...truoc };
  return ids.map((id) => {
    const the = theTheo(id);
    const can = canManh(the);
    const manh = Math.max(0, co[id] || 0) % can;
    co[id] = (co[id] || 0) + 1;
    return { ...the, can, manh, tong: manh + 1, du: manh + 1 === can };
  });
}
