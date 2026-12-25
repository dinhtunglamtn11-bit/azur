// Giải thích ngắn cho từng từ khóa (mã trùng bảng TU_KHOA trong the-ve-tran.js) và từ khóa của từng lá (theo tên gốc).
export const NGHIA = {
  'unit-guard': 'Được đứng ra đỡ đòn thay cho đơn vị khác đang bị đánh.', 'spell-guard': 'Phép của đối thủ không tác động được lá này.',
  'armored': 'Mỗi lần bị gây sát thương thì ngăn 1. Vẫn có tác dụng khi kiệt sức.', 'alert': 'Phản đòn mà không bị kiệt sức.',
  'concealed': 'Đối thủ không thể chỉ định lá này bằng đòn đánh, phép, kĩ năng hay sức mạnh xúc xắc.', 'inheritance': 'Khi bị hạ, đặt 1 dấu trạng thái lên một đơn vị.',
  'mend': 'Khi bị hạ, gỡ 1 sát thương khỏi một đơn vị hoặc Tướng.', 'blood-ritual': 'Bị hạ bởi hiệu ứng của chính bạn: Tướng hồi 1 máu và nâng 1 xúc xắc lên một bậc.',
  'undying': 'Khi bị hạ, đồng minh được trở về tay.', 'gaze': 'Khi tấn công, được chọn một đơn vị địch: nó không thể chặn hay đỡ đến hết lượt.',
  'distract': 'Hành động phụ, xoay lá: đặt 1 kiệt sức lên một đơn vị.', 'peer': 'Khi vào sân, xem ngẫu nhiên 1 lá trên tay đối thủ.',
  'memory-drain': 'Mỗi vòng, ngay sau bước rút bài, đối thủ phải tự chọn bỏ 1 lá trên tay.', 'prey': 'Khi vào sân, hạ một đơn vị có máu từ 2 trở xuống.',
  'throw': 'Khi vào sân, gây 1 sát thương lên đơn vị khác.', 'aftershock': 'Tấn công và hạ được quân địch thì được gây 1 sát thương lên một đơn vị.',
  'gigantic': 'Đơn vị có chỉ số máu từ 1 trở xuống không thể chặn hay đỡ nó.', 'overkill': 'Tấn công và hạ được quân địch thì gây 2 sát thương lên Tướng địch.',
  'bypass': 'Đến hết lượt, không ai chặn hay đỡ được đòn của nó.', 'quick-strike': 'Khi tấn công thì ra đòn trước; hạ được địch là không bị phản đòn.',
  'nightmare': 'Khi vào sân, gây 1 sát thương lên một đơn vị đang kiệt sức.', 'ambush': 'Khi vào sân, gây 1 sát thương lên một Tướng.',
  'blood-shot': 'Hành động phụ: đặt 1 dấu bị thương lên chính nó để gây 1 sát thương lên một đơn vị.', 'song-of-sorrow': 'Hành động phụ, xoay lá: gây 1 sát thương lên quân địch; hạ được thì chủ nó bỏ 1 lá trên cùng chồng rút.',
  'focus': 'Có thêm bản cùng tên trên bàn phép thì phép mạnh hơn.', 'fleeting': 'Bỏ lá này vào cuối vòng.', 'overtime': 'Bước rút bài được rút thêm tối đa 2 lá, kể cả khi kiệt sức.',
  'consume': 'Mỗi khi quân địch bị hạ, nó nhận 1 dấu và mạnh lên.', 'pain-link': 'Hành động phụ: chuyển 1 dấu bị thương từ nó sang một Tướng.',
  'cursed': 'Cuối mỗi vòng, Tướng của người đang giữ nó nhận 1 dấu bị thương.', 'self-inflict': 'Hành động phụ và 1 xúc xắc cơ bản: gây 1 sát thương lên chính nó.',
};
export const KHOA_LA = {
  'Anchornaut': ['throw'], 'Iron Worker': ['overtime'], 'Hammer Knight': ['aftershock', 'alert'], 'Iron Rhino': ['gigantic', 'overkill'],
  'Strengthen': ['focus'], 'Summon Iron Rhino': ['focus'], 'Summon Silver Snake': ['focus', 'spell-guard'], 'Silver Snake': ['consume'], 'Empower': ['focus'], 'Hypnotize': ['bypass'],
  'Gilder': ['unit-guard', 'inheritance'], 'Blue Jaguar': ['gaze'], 'Butterfly Monk': ['unit-guard', 'mend'], 'Reflections in the Water': ['fleeting'],
  'Root Armor': ['armored'], 'Massive Growth': ['spell-guard', 'fleeting'], 'Undying Heart': ['undying'], 'Blood Archer': ['blood-shot'], 'Living Doll': ['pain-link'],
  'Blood Shaman': ['blood-ritual'], 'Blood Puppet': ['cursed', 'self-inflict'], 'Purge': ['focus'], 'Abundance': ['focus'], 'Three-Eyed Owl': ['peer', 'memory-drain'],
  'Seaside Raven': ['prey', 'quick-strike'], 'Rose Fire Dancer': ['distract'], 'Enchanted Violinist': ['song-of-sorrow'], 'Small Sacrifice': ['focus'],
  'Summon Masked Wolf': ['focus'], 'False Demon': ['nightmare'], 'Stormwind Sniper': ['ambush', 'concealed'],
};
