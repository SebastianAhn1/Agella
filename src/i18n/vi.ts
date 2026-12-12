import type { Content } from './types'

const vnd = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 })
const num = new Intl.NumberFormat('vi-VN')

export const vi: Content = {
  lang: 'vi',
  htmlLang: 'vi',
  locale: 'vi-VN',
  assetBase: '../',
  langLinks: [
    { lang: 'ko', label: '한국어', href: '../' },
    { lang: 'en', label: 'English', href: '../en/' },
    { lang: 'vi', label: 'Tiếng Việt', href: './' },
  ],

  pricePerLiter: 180000,
  stockPpm: 6000,
  formatMoney: (v) => vnd.format(v),
  unitTon: 'tấn',

  site: {
    brand: 'Agella',
    brandSub: 'Chlorine dioxide',
    company: 'DYC Co., Ltd.',
    contactName: 'Hoa Nguyen',
    contacts: [{ label: 'Email', text: 'kovie.biz@gmail.com', href: 'mailto:kovie.biz@gmail.com' }],
    email: 'kovie.biz@gmail.com',
    quick: { label: 'Gửi email', href: 'mailto:kovie.biz@gmail.com' },
  },

  ui: {
    skip: 'Chuyển đến nội dung',
    logoAria: 'Agella – về đầu trang',
    navAria: 'Menu chính',
    menuOpen: 'Mở menu',
    menuClose: 'Đóng menu',
    sampleCta: 'Yêu cầu mẫu',
    langAria: 'Ngôn ngữ',
  },

  nav: [
    { id: 'problem', label: 'Vấn đề' },
    { id: 'solution', label: 'Về Agella' },
    { id: 'usage', label: 'Cách dùng' },
    { id: 'cost', label: 'Chi phí' },
    { id: 'cases', label: 'Thực tế áp dụng' },
    { id: 'safety', label: 'An toàn' },
    { id: 'faq', label: 'Hỏi đáp' },
    { id: 'video', label: 'Video hướng dẫn' },
  ],

  hero: {
    eyebrow: 'Nước chlorine dioxide dành cho trại chăn nuôi',
    h1: ['Nước nhìn trong,', 'nhưng vấn đề nằm trong đường ống', ''],
    lead:
      'Agella là nước chlorine dioxide được cấp bằng sáng chế, pha vào nước để sử dụng. Từ xử lý lớp màng bám (biofilm) trong đường ống nước đến giữ vệ sinh chuồng trại, đây là sản phẩm kinh tế, dùng an toàn tại trại.',
    pipeAria: 'Sơ đồ mặt cắt đường ống',
    pipeTitle: 'Sơ đồ mặt cắt đường ống',
    pipeDesc: 'Hình minh họa: bên trái là đường ống bị màng bám làm hẹp dòng nước, bên phải là đường ống có dòng nước thông thoáng.',
    pipeBad: 'Đường ống bị màng bám làm hẹp dòng nước',
    pipeGood: 'Đường ống có dòng nước thông thoáng',
    trustAria: 'Căn cứ tin cậy',
    trust: [
      { big: 'Bằng sáng chế', small: 'Hàn Quốc và Mỹ' },
      { big: 'Trên 1 năm', small: 'Ổn định ở nhiệt độ thường' },
      { big: 'Không có dấu hiệu độc tính', small: 'Thử độc tính đường uống KTR' },
      { big: 'Độc tính sinh thái 0 TU', small: 'Thử với bọ nước và vi khuẩn phát quang' },
    ],
  },

  problem: {
    eyebrow: '01 · Nỗi lo của trại',
    h2: 'Trại của bạn có gặp những chuyện này không?',
    lead:
      'Nước cho gia súc uống đi một quãng dài từ bồn chứa đến núm uống. Mặt trong của đường ống có thể trở thành nơi ẩn náu của mầm bệnh lây qua nước.',
    items: [
      { title: 'Núm uống, vòi hay bị tắc', body: 'Màng bám (biofilm) tích tụ trong đường ống cũ có thể bong ra làm tắc cuối đường, khiến nước chảy yếu.' },
      { title: 'Khử trùng xong lại tái phát', body: 'Lớp màng bám bao bọc vi khuẩn và che chở cho chúng, nên chỉ khử trùng bề mặt thì vi khuẩn có thể quay lại.' },
      { title: 'Cả đàn uống chung một nguồn nước', body: 'Đường nước dùng chung cho nhiều ô chuồng. Nếu nguồn nước hoặc đường ống bị nhiễm, tất cả gia súc uống chung nguồn đó đều có thể bị ảnh hưởng.' },
      { title: 'Chuồng nặng mùi', body: 'Mùi từ phân và bùn thải làm môi trường làm việc khó chịu và dễ bị hàng xóm phàn nàn.' },
    ],
    bridge: 'Xử lý từ phần đường ống mà mắt không nhìn thấy, nền tảng vệ sinh của trại sẽ khác đi.',
    bridgeBtn: 'Agella khác ở điểm nào?',
  },

  solution: {
    eyebrow: '02 · Về Agella',
    h2: 'Agella: nước chlorine dioxide pha vào nước để dùng',
    lead:
      'Là dung dịch khử trùng chlorine dioxide (ClO₂) hòa trong nước. Là phụ gia thực phẩm, chất xử lý nước và chất khử trùng dụng cụ, không phải thuốc.',
    features: [
      { title: 'Chỉ cần pha với nước', body: 'Pha loãng dung dịch gốc (6.000 ppm) đến nồng độ cần dùng. Với đường nước, có thể châm tự động bằng bơm định lượng.' },
      { title: 'Để lâu vẫn dùng được', body: 'Chế phẩm có bằng sáng chế, giữ ổn định ở nhiệt độ thường từ 1 năm trở lên. Không cần tự pha chế tại trại mỗi lần dùng.' },
      { title: 'Ít phiền hơn thuốc tẩy và ozone', body: 'Gần như không mùi và ít ăn mòn. Ít lo về sản phẩm phụ như THMs sinh ra từ thuốc tẩy.' },
      { title: 'Có sẵn bảng nồng độ cho bạn', body: 'Nồng độ và tỷ lệ pha cho đường nước, súc rửa ống, phun chuồng và khử trùng chuồng trống đều được liệt kê rõ.' },
    ],
    compareTitle: 'Khác gì so với thuốc tẩy và ozone?',
    compareAria: 'Bảng so sánh chất khử trùng',
    compare: {
      head: ['', 'Agella (chlorine dioxide)', 'Thuốc tẩy (chlorine)', 'Ozone'],
      rows: [
        ['Sản phẩm phụ chính', 'Chlorite, chlorate (sinh ra trong giới hạn cho phép)', 'Trihalomethane (THMs), axit haloacetic (HAAs)', 'Bromate'],
        ['Tính ăn mòn', 'Yếu', 'Có', 'Rất mạnh'],
        ['Mùi', 'Nhẹ', 'Hắc, khó chịu', 'Rất nặng'],
        ['Khoảng pH hoạt động', '2–10', '6,5–7,5', '6,5–7,5'],
      ],
      note: 'Lưu ý: không trộn chlorine dioxide với chlorine — có thể tạo ra sản phẩm phụ halogen.',
    },
  },

  usage: {
    eyebrow: '03 · Cách dùng',
    h2: 'Cách dùng theo từng khu vực',
    lead: 'Chuồng trại được quản lý theo bốn khu vực. Dung dịch gốc là 6.000 ppm nên pha loãng theo [6.000 ÷ nồng độ mục tiêu].',
    labels: { how: 'Cách làm', amount: 'Lượng dùng', goal: 'Mục đích' },
    zones: [
      { zone: '1) Đường nước (khử trùng nước uống)', state: 'Có gia súc', ppm: '0,25 – 1 ppm', how: 'Bơm định lượng châm tự động liên tục', amount: 'Khoảng 42–167 mL dung dịch gốc cho mỗi tấn nước', goal: 'Hạn chế hình thành màng bám (biofilm) trong ống; vệ sinh nước uống' },
      { zone: '2) Súc rửa đường ống (loại bỏ biofilm)', state: 'Có gia súc', ppm: '6 – 24 ppm', how: '1 lần/ngày trong 30 ngày, pha loãng 250–1.000 lần', amount: '1–4 L dung dịch gốc cho mỗi tấn nước', goal: 'Loại bỏ màng bám (biofilm) trong ống' },
      { zone: '3) Phun trong chuồng (khử trùng không khí)', state: 'Có gia súc', ppm: '12 – 24 ppm', how: 'Phun, pha loãng 250–500 lần', amount: '5–20 L dung dịch pha loãng cho 300 ㎡', goal: 'Khử trùng không khí và kiểm soát mùi hôi' },
      { zone: '4) Khử trùng chuồng trống (All-In All-Out)', state: 'Chuồng trống trước khi nhập gia súc', ppm: '250 – 500 ppm', how: 'Pha loãng 12–24 lần, 5–10 phút', amount: 'Bề mặt thiết bị và ô chuồng', goal: 'Khử trùng toàn diện, loại bỏ màng bám' },
    ],
    notes: [
      'Nồng độ (ppm) = 6.000 ÷ tỷ lệ pha loãng. Ví dụ: pha loãng 500 lần = 12 ppm.',
      'Phun khi có gia súc phụ thuộc vào thông gió và độ tuổi gia súc. Hãy bắt đầu ở nồng độ thấp và trao đổi với DYC trước.',
      'Tần suất phun (theo hướng dẫn): chuồng đẻ và chuồng heo con 1 lần/ngày, toàn bộ chuồng 2 lần/tuần, khi cần chặn dịch thì 1–2 lần/ngày.',
    ],
    timelineTitle: 'Quá trình xử lý đường ống diễn ra thế nào',
    timeline: [
      { when: 'Tuần đầu', what: 'Màng bám bong ra khỏi thành ống có thể làm tắc vòi ở cuối đường. Đây là hiện tượng bình thường — nghĩa là đường ống đang được làm sạch.' },
      { when: 'Sau 7 ngày', what: 'Có thể thấy dòng nước chảy tốt hơn.' },
      { when: 'Sau 1 tháng', what: 'Có thể xác nhận màng bám trong ống đã được loại bỏ hoàn toàn.' },
    ],
    timelineNote: 'Diễn tiến thường gặp theo hướng dẫn áp dụng tại trại của DYC. Thay đổi tùy tình trạng đường ống và chất lượng nước.',
  },

  cost: {
    eyebrow: '04 · Chi phí',
    h2: 'Trại của bạn tốn bao nhiêu mỗi ngày?',
    leadPre: 'Giá Agella là ',
    priceStrong: '180.000 ₫ mỗi lít',
    leadPost: '. Hãy nhập ‘Lượng nước dùng mỗi ngày (tấn)’ và chọn nồng độ mục tiêu để tính chi phí.',
    water: 'Lượng nước dùng mỗi ngày (tấn)',
    ppm: 'Nồng độ mục tiêu',
    ppmOptions: [
      { value: 0.25, label: '0,25 ppm (nước uống, thấp)' },
      { value: 0.5, label: '0,5 ppm (nước uống)' },
      { value: 1, label: '1 ppm (nước uống, cao)' },
      { value: 6, label: '6 ppm (súc rửa ống)' },
    ],
    presetsTitle: 'Chưa biết lượng nước? Hãy chọn một trại mẫu bên dưới',
    presetTip: 'Mỗi lần bấm cùng một nút, số lượng đàn và lượng nước cùng tăng lên (tối đa 10 lần). Bấm tiếp sẽ quay về quy mô ban đầu.',
    presetNow: (n) => ` Hiện ${n} lần`,
    scaleMax: 10,
    scales: [
      { id: 'pig', tons: 5.5, hint: 'Khoảng 3,5–7,5 tấn/ngày (1.000 heo gồm 110 nái)' },
      { id: 'layer', tons: 25, hint: 'Khoảng 18–32 tấn/ngày (100.000 gà đẻ)' },
      { id: 'broiler', tons: 6, hint: 'Khoảng 1,5–10 tấn/ngày, tăng theo tuổi (30.000 con, 1 chuồng)' },
    ],
    scaleLabel: (id, n) =>
      id === 'pig'
        ? `${num.format(1000 * n)} heo (${num.format(110 * n)} nái)`
        : id === 'layer'
          ? `${num.format(100000 * n)} gà đẻ`
          : `${num.format(30000 * n)} gà thịt (${n} chuồng kín)`,
    outL: 'Dung dịch gốc mỗi ngày',
    outDay: 'Chi phí mỗi ngày',
    outMonth: 'Chi phí mỗi tháng (30 ngày)',
    note:
      'Công thức: dung dịch gốc (L) = nước (L) × nồng độ mục tiêu (ppm) ÷ 6.000. Lượng dùng thực tế thay đổi theo bơm định lượng và tình trạng đường ống. Lượng nước theo quy mô trại là ước tính dựa trên tài liệu nước ngoài và có thể chênh lệch 15–50% trở lên tùy nắng nóng mùa hè, loại núm uống và giai đoạn nuôi, vì vậy hãy ưu tiên số liệu thực tế của trại. Giá đã gồm thuế và vận chuyển hay chưa sẽ được xác nhận trong báo giá.',
  },

  cases: {
    eyebrow: '05 · Thực tế áp dụng',
    h2: 'Đang được áp dụng như thế này',
    lead: 'Cách áp dụng theo từng tình huống tại trại. Bấm vào từng mục để xem.',
    tabsAria: 'Thực tế áp dụng',
    list: [
      {
        id: 'prrs',
        tab: 'PRRS',
        title: 'PRRS độc lực cao (hội chứng rối loạn sinh sản và hô hấp ở heo): cách áp dụng',
        tag: 'Trường hợp tại Hàn Quốc',
        intro:
          'Khi mới bắt đầu, khử trùng nước uống ở mức 12 ppm và khử trùng không khí ở mức 24 ppm, mỗi ngày 1 lần tại chuồng đẻ và chuồng nái mang thai. Từ tuần thứ 3 sau khi áp dụng, nếu quan sát thấy tỷ lệ chết của heo con theo mẹ giảm, hãy chuyển sang 6 ppm cho nước và 12 ppm cho khử trùng.',
        cards: [
          { name: 'Cho nước uống', rows: [['Nước 500 L : 1 L', 'Khi heo chết nhiều', '12 ppm'], ['Nước 1.000 L : 1 L', 'Mục đích phòng bệnh', '6 ppm'], ['Nước 2.000 L : 1 L', 'Mục đích quản lý chất lượng nước', '3 ppm']] },
          { name: 'Cho khử trùng không khí', rows: [['Nước 250 L : 1 L', 'Khi heo chết nhiều', '24 ppm'], ['Nước 500 L : 1 L', 'Mục đích phòng bệnh', '12 ppm']] },
        ],
        note: '※ Khi dùng máy phun ULV (hạt siêu mịn), hãy điều chỉnh lượng nước theo khuyến nghị.',
      },
      {
        id: 'weaner',
        tab: 'Heo cai sữa tiêu chảy',
        title: 'Cách áp dụng cho nhóm heo bệnh ở chuồng heo cai sữa',
        tag: 'Trường hợp tại Hàn Quốc',
        intro:
          'Heo con cai sữa bị tiêu chảy do stress cai sữa và miễn dịch thấp được chuyển sang ô nuôi heo bệnh riêng. Sử dụng thiết bị như ‘máng ăn tròn’, pha loãng Agella ở mức 24 ppm (nước 250 : Agella 1) rồi cho uống. Loại bỏ vi khuẩn có hại gây tiêu chảy sẽ giúp làm ngừng tình trạng tiêu chảy.',
      },
      {
        id: 'npd',
        tab: 'Heo con theo mẹ tiêu chảy',
        title: 'Tiêu chảy heo con theo mẹ (NPD): cách áp dụng',
        tag: 'Trường hợp tại Việt Nam',
        intro:
          'Để loại bỏ vi khuẩn gây NPD (Clostridium perfringens, Escherichia coli, Clostridioides difficile) lây qua nước uống, áp dụng Agella ở mức khoảng 6–12 ppm có thể giúp giảm số heo chết do NPD.',
        bullets: [
          'Vi khuẩn tạo bào tử (Clostridium perfringens, C. difficile) khó bị loại bỏ bằng chất khử trùng thông thường, nên cần chất khử trùng có khả năng diệt bào tử.',
          'Agella là chất khử trùng nước uống có khả năng diệt bào tử. Hợp chất amoni bậc bốn và phenol hiệu quả với nhiều vi khuẩn và virus nhưng không diệt được bào tử.',
          'Formaldehyde tuy hiệu quả trong việc diệt bào tử nhưng nguy hiểm vì khói gây kích ứng và có nguy cơ gây nổ, còn hydrogen peroxide có nguy cơ nổ. Ngược lại, Agella không cháy và không phải chất nguy hiểm hay chất độc.',
          'Chlorine (thuốc tẩy) và axit peracetic có thể ăn mòn bề mặt, nhưng chlorine dioxide có tính ăn mòn yếu nên an toàn.',
        ],
      },
      {
        id: 'broiler',
        tab: 'Gà thịt con',
        title: 'Cách khử trùng nước uống trong tuần đầu sau khi nhập gà thịt con',
        tag: 'Trường hợp tại Hàn Quốc',
        intro:
          'Áp dụng Agella ở mức 3–6 ppm để loại bỏ màng bám (biofilm). Đồng thời đưa độ pH của nước về mức axit nhẹ, ức chế sự phát triển của vi khuẩn có hại trong mề của gà con và tăng hoạt tính của enzyme tiêu hóa pepsin.',
      },
      {
        id: 'odor',
        tab: 'Khử mùi hôi',
        title: 'Khử mùi hôi',
        tag: 'Trường hợp tại Hàn Quốc',
        intro:
          'Sử dụng hệ thống phun sương trong chuồng heo và chuồng gà, phun nước đã pha loãng Agella 250–500 lần mỗi ngày 1–2 lần để loại bỏ hiệu quả mầm bệnh và mùi hôi. Khi thêm Agella vào bộ lọc rửa khí (scrubber) ở cửa thoát khí, các chất gây mùi được phân hủy tận gốc.',
      },
      {
        id: 'metals',
        tab: 'Kim loại nặng trong nước thải',
        title: 'Loại bỏ kim loại nặng trong nước thải sau xử lý',
        tag: 'Trường hợp tại Hàn Quốc',
        intro: 'Agella loại bỏ các kim loại nặng như sắt, mangan, asen, thủy ngân, crom, đồng, chì, kẽm, niken và cadmi bằng cách chuyển chúng thành kết tủa không tan.',
      },
    ],
    recordTitle: 'Kết quả thực chứng tại trại (Hongseong, Chungnam, Hàn Quốc)',
    recordIntro: 'Số liệu sản xuất 3 năm của trại Songwol (quy mô 3.000 con, bắt đầu dùng Agella từ tháng 9/2021).',
    recordAria: 'Bảng số liệu sản xuất',
    recordHead: ['Chỉ tiêu', '2020', '2021', '2022'],
    recordRows: [
      ['PSY (số heo cai sữa/nái/năm)', '24,3', '27,6', '28,5'],
      ['MSY (số heo xuất bán/nái/năm)', '19,3', '20,8', '22,6'],
    ],
    recordNote: 'Số liệu theo từng năm của một trại, không có nhóm đối chứng. Không đảm bảo kết quả giống nhau ở mọi trại. (Số liệu do công ty thức ăn chăn nuôi cung cấp)',
  },

  safety: {
    eyebrow: '06 · An toàn và căn cứ',
    h2: 'Dùng an toàn, và kiểm chứng bằng căn cứ',
    evidence: [
      { title: 'Thử độc tính đường uống', big: 'Không có dấu hiệu độc tính', body: 'Trong thử nghiệm độc tính đường uống liều đơn (KTR, Korea Testing & Research Institute, 2021, TGK-2021-000016), không ghi nhận dấu hiệu độc tính và liều gây chết ước tính từ 2.000 mg/kg trở lên.' },
      { title: 'Độc tính sinh thái', big: '0 TU', body: 'Tỷ lệ sống của bọ nước và vi khuẩn phát quang đạt 100% sau 30 và 60 phút tiếp xúc — chất khử trùng thân thiện với môi trường, ít gây áp lực lên môi trường.' },
      { title: 'Dung dịch gốc (MSDS)', big: 'Không cháy', body: 'Chlorine dioxide từ 0,6% trở lên, nước tinh khiết tối đa 99,4% (từ 6.000 ppm trở lên). pH 6–7, không cháy, không phải chất nguy hiểm hay chất độc (MSDS 25/02/2024).' },
    ],
    explainTitle: 'Kết quả thử độc tính có nghĩa là gì',
    explain: [
      '“Liều gây chết từ 2.000 mg/kg trở lên” nghĩa là chuột thử nghiệm được cho uống 2.000 mg (2 g) trên mỗi kg thể trọng trong một lần, không bị chết và không ghi nhận dấu hiệu độc tính. Với chuột nặng 200 g thì tương đương 400 mg.',
      'Con số càng lớn nghĩa là phải nạp một lượng rất lớn trong một lần mới nguy hiểm, nên độc tính cấp khi uống một lần được đánh giá là thấp.',
    ],
    howTitle: 'Sử dụng an toàn',
    key: [
      { title: 'Không trộn', body: 'Không trộn với thuốc tẩy (chlorine) hoặc hóa chất khác.' },
      { title: 'Bảo quản', body: 'Để nơi mát, tránh ánh nắng trực tiếp và tầm với của trẻ em.' },
    ],
    list: [
      'Kích ứng mắt và da: chlorine dioxide có thể gây kích ứng mắt và da. Khi thao tác với dung dịch gốc, hãy đeo găng tay cao su, kính bảo hộ và mặt nạ phòng độc. Nếu dính vào người, rửa kỹ bằng nước.',
      'Thông gió: khi phun, hãy mang đồ bảo hộ và kiểm tra thông gió.',
    ],
    patentTitle: 'Tài liệu bằng sáng chế',
    patents: [
      { img: 'img/patent-kr.jpg', caption: 'Bằng sáng chế Hàn Quốc số 10-2147093 (đã che thông tin cá nhân)', href: 'https://patents.google.com/patent/KR102147093B1/en' },
      { img: 'img/patent-us.jpg', caption: 'Công bố đơn sáng chế Hoa Kỳ US 2022/0153580 A1 (đã che thông tin cá nhân)', href: 'https://patents.google.com/patent/US20220153580A1/en' },
    ],
    patentNote: 'Các sáng chế này nói về chế phẩm chlorine dioxide giữ ổn định từ 1 năm trở lên ở nhiệt độ thường. Bấm vào hình để mở trang sáng chế. Có thể cung cấp báo cáo thử nghiệm và MSDS theo yêu cầu.',
  },

  faq: {
    eyebrow: '07 · Hỏi đáp',
    h2: 'Hãy xem câu trả lời cho thắc mắc của bạn',
    items: [
      { q: 'Có dùng nguyên dung dịch gốc được không?', a: 'Không. Agella phải được pha loãng với nước trước khi dùng. Nồng độ mục tiêu khác nhau theo từng khu vực, và nồng độ (ppm) được tính bằng 6.000 ÷ tỷ lệ pha loãng. Dung dịch gốc gây kích ứng mắt và da nên cần đeo đồ bảo hộ.' },
      { q: 'Có dùng được cho mọi loại gia súc không?', a: 'Agella được áp dụng cho đường nước và chuồng trại của mọi trại chăn nuôi. Nồng độ thay đổi theo loại và độ tuổi gia súc, vì vậy hãy liên hệ để nhận bảng nồng độ phù hợp với trại của bạn.' },
      { q: 'Giá bao nhiêu?', a: 'Giá là 180.000 ₫ cho mỗi lít dung dịch gốc. Pha 1 ppm cho 1 tấn nước tốn khoảng 30.000 ₫. Giá đã gồm thuế và vận chuyển hay chưa, cũng như điều kiện theo số lượng, sẽ được thông báo trong báo giá.' },
      { q: 'Đây có phải là thuốc không?', a: 'Không. Agella là phụ gia thực phẩm, chất xử lý nước và chất khử trùng dụng cụ. Không cam kết điều trị hay phòng bệnh, và kết quả thay đổi theo điều kiện trại và cách sử dụng.' },
      { q: 'Bảo quản như thế nào?', a: 'Để nơi mát, tránh ánh nắng trực tiếp và tầm với của trẻ em. Không trộn với thuốc tẩy hoặc hóa chất khác.' },
      { q: 'Làm sao để nhận mẫu?', a: 'Hãy chọn ‘Yêu cầu mẫu’ trong biểu mẫu bên dưới và để lại thông tin trại cùng cách liên hệ. Chúng tôi sẽ liên lạc sau khi kiểm tra.' },
    ],
    note: 'Nếu vẫn còn thắc mắc, hãy để lại trong biểu mẫu bên dưới. Nhân viên sẽ trực tiếp trả lời bạn.',
  },

  video: {
    eyebrow: '08 · Hướng dẫn áp dụng tại trại (video)',
    h2: 'Cắt đứt đồng nhiễm trên trại lợn bằng nước và không khí',
    id: '3b7MeNsHI1s',
    title: 'Cắt đứt đồng nhiễm trên trại lợn bằng nước và không khí | Chương trình khử trùng nước uống & không khí Agella',
    lead: 'Giới thiệu nguy cơ đồng nhiễm trên trại lợn (PRRS, PED, ASF và nhiễm khuẩn thứ phát) và chương trình Agella giúp giảm số lượng và lượng mầm bệnh bằng khử trùng nước uống và không khí liên tục.',
    note: 'Video này giới thiệu chương trình khử trùng, không đảm bảo điều trị hay phòng bệnh. Vui lòng tuân thủ tỷ lệ pha loãng khuyến nghị.',
    play: 'Phát video',
    watchOn: 'Xem trên YouTube',
    chaptersLabel: 'Chuyển đến chương',
    chapters: [
      { t: '0:00', label: 'Mở đầu' },
      { t: '0:26', label: 'Nguy cơ đồng nhiễm' },
      { t: '1:07', label: 'Vòng đồng nhiễm' },
      { t: '2:18', label: 'Bản đồ bệnh trên trại' },
      { t: '2:38', label: 'Các bệnh gây thiệt hại lớn nhất' },
      { t: '4:00', label: 'Vì sao là nước và không khí' },
      { t: '4:28', label: '5 tiêu chí chọn thuốc khử trùng' },
      { t: '5:09', label: 'Khử trùng nước uống' },
      { t: '5:36', label: 'Khử trùng không khí ULV' },
      { t: '6:22', label: 'Chương trình áp dụng' },
      { t: '6:44', label: 'Hiệu quả kỳ vọng' },
      { t: '7:12', label: 'Liên hệ' },
    ],
  },

  inquiry: {
    eyebrow: '09 · Liên hệ · Yêu cầu mẫu',
    h2: ['Cùng bạn xây dựng phương án', 'phù hợp cho trại'],
    intro:
      'Hãy cho chúng tôi biết tình trạng đường ống, cách cấp nước và cách khử trùng hiện tại. Chúng tôi sẽ tư vấn nồng độ và cách châm. Mẫu sẽ được gửi kèm hướng dẫn sử dụng.',
    steps: [
      { title: 'Khảo sát trại', body: 'Xem tuổi đường ống, nguồn nước và cách khử trùng hiện tại.' },
      { title: 'Thử nghiệm 30 ngày', body: 'Súc rửa ống và châm vào nước uống song song với cách làm hiện tại.' },
      { title: 'Đánh giá và mở rộng', body: 'So sánh dòng nước, tình trạng tiêu chảy và số liệu sản xuất rồi áp dụng cho toàn trại.' },
    ],
    directTitle: 'Bạn cũng có thể liên hệ trực tiếp.',
    formAria: 'Biểu mẫu liên hệ và yêu cầu mẫu',
    typeLegend: 'Loại yêu cầu',
    typeSample: 'Yêu cầu mẫu',
    typeProduct: 'Hỏi về sản phẩm',
    required: 'bắt buộc',
    fOrg: 'Tên đơn vị / trại',
    fOrgPh: 'Ví dụ: Trại ○○',
    fName: 'Tên người liên hệ',
    fNamePh: 'Ví dụ: Nguyễn Văn A',
    fContact: 'Liên hệ (email hoặc điện thoại)',
    fContactPh: '0912 345 678 hoặc name@mail.com',
    fTitle: 'Tiêu đề',
    fMessage: 'Chi tiết',
    messagePh: 'Hãy cho biết loại gia súc và quy mô đàn, cách khử trùng hiện tại và câu hỏi của bạn.\nVí dụ: 1.000 heo, đường ống cũ, vòi hay bị tắc.',
    sampleHint: 'Vui lòng ghi địa chỉ nhận mẫu (kèm mã bưu chính) sau mục ‘Địa chỉ nhận mẫu’. Hãy điền vào các dòng bên dưới.',
    titleSample: 'Tôi muốn yêu cầu mẫu Agella',
    titleProduct: 'Tôi muốn hỏi về sản phẩm Agella',
    addressLabel: 'Địa chỉ nhận mẫu (kèm mã bưu chính):',
    sampleTemplate: 'Địa chỉ nhận mẫu (kèm mã bưu chính): \n\nLoại gia súc và quy mô đàn: \nCách khử trùng hiện tại: \nCâu hỏi: ',
    sending: 'Đang gửi…',
    submitSample: 'Gửi yêu cầu mẫu',
    submitProduct: 'Gửi câu hỏi',
    privacy: 'Thông tin bạn để lại chỉ dùng để trả lời và sắp xếp gửi mẫu.',
    honeyLabel: 'Để trống',
    errOrg: 'Vui lòng nhập tên đơn vị hoặc trại.',
    errName: 'Vui lòng nhập tên người liên hệ.',
    errContactEmpty: 'Vui lòng nhập email hoặc số điện thoại.',
    errContactFormat: 'Vui lòng nhập email (ví dụ: name@mail.com) hoặc số điện thoại.',
    errTitle: 'Vui lòng nhập tiêu đề.',
    errMessage: 'Vui lòng viết ít nhất 5 ký tự trong phần chi tiết.',
    errAddress: 'Vui lòng ghi địa chỉ nhận mẫu sau mục ‘Địa chỉ nhận mẫu’.',
    failServer: 'Gửi không thành công. Vui lòng thử lại sau ít phút hoặc liên hệ trực tiếp.',
    failNetwork: 'Không gửi được do lỗi mạng. Vui lòng kiểm tra kết nối và thử lại.',
    doneMailtoTitle: 'Cửa sổ email đã được mở',
    doneMailtoBody: 'Bạn cần bấm ‘Gửi’ trong ứng dụng email vừa mở thì thư mới được chuyển đi. Nếu không có ứng dụng email nào mở ra, vui lòng viết thư đến địa chỉ bên dưới.',
    doneOkTitle: 'Chúng tôi đã nhận được yêu cầu của bạn',
    doneOkBody: 'Chúng tôi sẽ kiểm tra và liên lạc qua thông tin bạn để lại trong vòng 1–2 ngày làm việc. Xin cảm ơn.',
    another: 'Viết yêu cầu khác',
    mailSubject: (type, title) => `[Agella ${type}] ${title}`,
    mailLines: { type: 'Loại', org: 'Đơn vị / trại', name: 'Người liên hệ', contact: 'Liên hệ' },
    fieldKeys: { type: 'type', org: 'organization', name: 'name', contact: 'contact', title: 'subject', message: 'details' },
  },

  footer: {
    disclaimer:
      'Agella là phụ gia thực phẩm, chất xử lý nước và chất khử trùng dụng cụ, không phải thuốc. Không cam kết điều trị hay phòng bệnh. Nồng độ và trường hợp trong trang này chỉ để tham khảo và thay đổi theo điều kiện thực tế.',
    copy: '© 2026 DYC Co., Ltd.',
    // 위에서부터 보여줄 순서: 유통사(Kovie Vina) → 제조사(DYC)
    blocks: [
      {
        label: 'Nhà phân phối tại Việt Nam',
        name: 'Kovie Vina Co., Ltd.',
        rows: [
          { label: 'Địa chỉ', text: 'Lô D, KCN Bình Long, Xã Châu Phú, Tỉnh An Giang' },
          { label: 'Người liên hệ', text: 'Hoa Nguyen' },
          { label: 'Email', text: 'kovie.biz@gmail.com', href: 'mailto:kovie.biz@gmail.com' },
          { label: 'Điện thoại', text: '+84 (0)296 368 4801', href: 'tel:+842963684801' },
        ],
      },
      {
        label: 'Nhà sản xuất',
        name: 'DYC Co., Ltd.',
        rows: [
          { label: 'Địa chỉ nhà máy', text: '173 Cheolmasan-gil, Geumma-myeon, Hongseong-gun, Chungcheongnam-do, Hàn Quốc' },
          { label: 'Website', text: 'www.with-dyc.co.kr', href: 'https://www.with-dyc.co.kr' },
        ],
      },
    ],
  },
}
