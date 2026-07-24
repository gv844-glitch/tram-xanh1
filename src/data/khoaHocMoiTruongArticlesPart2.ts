import { Article } from '../types';

export const KHOA_HOC_MOI_TRUONG_ARTICLES_PART2: Article[] = [
  {
    id: 'khmt-11',
    title: 'Điện mặt trời hoạt động như thế nào? Từ hiệu ứng quang điện đến dòng điện trong nhà',
    slug: 'dien-mat-troi-hoat-dong-nhu-the-nao',
    summary: 'Giải thích nguyên lý vật lý của tế bào quang điện Silicon, quy trình biến đổi ánh sáng mặt trời thành dòng điện sử dụng cho sinh hoạt gia đình và sản xuất.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'KTS. Lê Minh Hoàng',
      role: 'Chuyên gia Công trình Xanh',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '12 Tháng 7, 2026',
    readTime: '7 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    tags: ['Điện Mặt Trời', 'Quang Điện', 'Công Nghệ Xanh', 'Inverter'],
    isFeatured: true,
    isLatest: false,
    keyTakeaways: [
      'Hiệu ứng quang điện (Photovoltaic effect) biến năng lượng hạt Photon ánh sáng thành dòng Electron.',
      'Các tấm pin mặt trời làm từ Silicon tinh khiết lớp p-n tạo ra dòng điện một chiều (DC).',
      'Bộ biến tần Inverter có nhiệm vụ chuyển điện một chiều (DC) thành điện xoay chiều (AC) 220V.'
    ],
    quote: {
      text: 'Ánh nắng mặt trời là nguồn năng lượng dân chủ và dồi dào nhất mà vũ trụ ban tặng cho con người.',
      author: 'Trạm Xanh'
    },
    practicalTips: [
      'Lau chùi bụi bẩn bề mặt tấm pin định kỳ để duy trì hiệu suất quang điện tối đa.',
      'Lắp đặt góc nghiêng tấm pin phù hợp với hướng nắng tại địa phương.',
      'Sử dụng các thiết bị công suất lớn vào ban ngày khi điện mặt trời đạt đỉnh.'
    ],
    sections: [
      {
        id: 'khmt11-sec1',
        title: 'I. Kỳ tích của Tế bào Quang điện (Solar Cell)',
        content: [
          'Trái tim của tấm pin mặt trời là vô số tế bào quang điện siêu nhỏ được chế tạo từ bán dẫn Silicon. Khi ánh nắng mặt trời chiếu vào tấm pin, các hạt năng lượng Photon đập vào nguyên tử Silicon, bứt các Electron ra khỏi liên kết.',
          'Sự di chuyển có hướng của các Electron tự do giữa hai lớp Silicon bán dẫn loại P và loại N tạo ra dòng điện một chiều (DC).'
        ]
      },
      {
        id: 'khmt11-sec2',
        title: 'II. Vai trò không thể thiếu của Bộ Inverter',
        content: [
          'Dòng điện một chiều từ tấm pin không thể sử dụng trực tiếp cho tủ lạnh hay quạt máy gia đình. Bộ biến tần (Inverter) đóng vai trò như bộ não thông minh, chuyển đổi dòng DC thành dòng điện xoay chiều (AC) 220V chuẩn tần số 50Hz hòa vào mạng lưới điện nhà bạn.'
        ]
      },
      {
        id: 'khmt11-sec3',
        title: 'III. Các mô hình điện mặt trời phổ biến',
        content: [
          'Có ba hệ thống chính: Điện mặt trời hòa lưới (On-grid), độc lập có pin lưu trữ (Off-grid) và lai ghép (Hybrid). Tùy nhu cầu sử dụng và khu vực địa lý để lựa chọn giải pháp tối ưu.'
        ]
      }
    ],
    content: [
      'Giải thích nguyên lý vật lý của tế bào quang điện Silicon và quy trình biến đổi ánh sáng thành điện năng.',
      'Hiệu ứng quang điện kích hoạt sự di chuyển Electron tạo nên dòng điện một chiều.',
      'Bộ biến tần Inverter biến đổi dòng điện sẵn sàng cho các thiết bị sinh hoạt gia đình.',
      'Ứng dụng điện mặt trời mái nhà góp phần xây dựng hệ thống năng lượng phân tán bền vững.'
    ]
  },
  {
    id: 'khmt-12',
    title: 'Điện gió và vai trò trong phát triển bền vững: Sức mạnh đến từ những gã khổng lồ',
    slug: 'dien-gio-va-vai-tro-trong-phat-trien-ben-vung',
    summary: 'Tìm hiểu cơ chế hoạt động của tua-bin gió, điện gió trên bờ và ngoài khơi (Offshore Wind), cùng tiềm năng kinh tế biển to lớn của Việt Nam.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'ThS. Nguyễn Thu Trang',
      role: 'Chuyên gia Năng lượng Tái tạo',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '10 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1466611653911-95081537e5b7?auto=format&fit=crop&w=1200&q=80',
    tags: ['Điện Gió', 'Wind Turbine', 'Năng Lượng Ngoài Khơi', 'Phát Triển Bền Vững'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      'Tua-bin gió chuyển đổi động năng của luồng gió thành cơ năng quay máy phát điện.',
      'Điện gió ngoài khơi (Offshore Wind) có tốc độ gió mạnh và ổn định hơn nhiều so với trên đất liền.',
      'Việt Nam sở hữu tiềm năng điện gió ngoài khơi hàng đầu Đông Nam Á với hơn 160 GW.'
    ],
    quote: {
      text: 'Gió là nguồn năng lượng tự do không bao giờ gửi hóa đơn tiền điện cho nhân loại.',
      author: 'Ngạn ngữ Năng lượng'
    },
    practicalTips: [
      'Ủng hộ việc quy hoạch các trang trại điện gió ngoài khơi bền vững.',
      'Tìm hiểu tác động môi trường tích cực của điện gió trong việc thay thế nhiệt điện than.',
      'Lan tỏa nhận thức về vai trò của năng lượng gió trong phát triển kinh tế biển.'
    ],
    sections: [
      {
        id: 'khmt12-sec1',
        title: 'I. Cấu tạo của chiếc tua-bin gió hiện đại',
        content: [
          'Một tua-bin gió hiện đại có chiều cao hơn 100 mét với cánh quạt dài tới 60-80 mét được thiết kế khí động học như cánh máy bay. Khi luồng gió thổi qua, sự chênh lệch áp suất khiến cánh quạt quay, truyền lực qua hộp số tới máy phát điện.'
        ]
      },
      {
        id: 'khmt12-sec2',
        title: 'II. Lợi thế vượt trội của Điện gió ngoài khơi (Offshore Wind)',
        content: [
          'Ngoài đại dương, không có vật cản như đồi núi hay nhà cửa nên luồng gió thổi liên tục với vận tốc lớn. Các trang trại điện gió ngoài khơi tại Bình Thuận, Bạc Liêu hay Cà Mau có thể tạo ra lượng điện sạch khổng lồ.'
        ]
      },
      {
        id: 'khmt12-sec3',
        title: 'III. Tác động sinh thái và giải pháp phát triển hài hòa',
        content: [
          'Công nghệ hiện đại giúp giảm tiếng ồn tua-bin và quy hoạch hướng bay của loài chim, đảm bảo điện gió phát triển song hành hài hòa với bảo tồn thiên nhiên.'
        ]
      }
    ],
    content: [
      'Tìm hiểu cơ chế hoạt động của tua-bin gió, điện gió trên bờ và ngoài khơi.',
      'Động năng của luồng gió quay cánh quạt khổng lồ kích hoạt máy phát điện.',
      'Điện gió ngoài khơi Việt Nam mang lại nguồn cung năng lượng sạch dồi dào.',
      'Xây dựng các công trình năng lượng gió hiện đại tôn trọng hệ sinh thái.'
    ]
  },
  {
    id: 'khmt-13',
    title: 'Kinh tế tuần hoàn là gì? Từ bỏ tư duy vứt bỏ để tái sinh nguyên liệu',
    slug: 'kinh-te-tuan-hoan-la-gi-tu-duy-tai-sinh',
    summary: 'Phân tích mô hình kinh tế tuần hoàn (Circular Economy) so sánh với kinh tế tuyến tính, các nguyên tắc cơ bản và ứng dụng thực tế trong sản xuất thời trang, bao bì.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'TS. Trần Minh Trí',
      role: 'Nhà nghiên cứu Sinh thái & Môi trường',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '08 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Kinh Tế Tuần Hoàn', 'Cradle to Cradle', 'Tái Sinh Tài Nguyên', 'Thiết Kế Xanh'],
    isFeatured: true,
    isLatest: false,
    keyTakeaways: [
      'Kinh tế tuần hoàn loại bỏ rác thải ngay từ khâu thiết kế sản phẩm (Design out waste).',
      'Đó là mô hình khép kín chu trình vòng đời: Khai thác - Sản xuất - Sử dụng - Tái chế - Tái sinh.',
      'Mang lại giá trị kinh tế khổng lồ vừa giảm phát thải khí nhà kính toàn cầu.'
    ],
    quote: {
      text: 'Trong tự nhiên không có khái niệm rác thải. Chất thải của loài này chính là nguồn sống của loài khác.',
      author: 'Janine Benyus - Tác giả Biomimicry'
    },
    practicalTips: [
      'Sửa chữa, nâng cấp đồ dùng điện tử thay vì mua mới ngay khi hỏng nhẹ.',
      'Ủng hộ các thương hiệu thời trang cam kết thu gom quần áo cũ để tái chế.',
      'Ưu tiên bao bì giấy hoặc kim loại có khả năng tái chế vô hạn.'
    ],
    sections: [
      {
        id: 'khmt13-sec1',
        title: 'I. Sự bế tắc của Mô hình Khai thác - Vứt bỏ',
        content: [
          'Mô hình kinh tế truyền thống vận hành theo đường thẳng: Khai thác khoáng sản -> Chế tạo đồ dùng -> Vứt bỏ ra bãi rác sau thời gian ngắn. Mô hình này khiến tài nguyên thiên nhiên cạn kiệt nhanh chóng.'
        ]
      },
      {
        id: 'khmt13-sec2',
        title: 'II. Khái niệm Từ nôi đến nôi (Cradle to Cradle)',
        content: [
          'Kinh tế tuần hoàn lấy cảm hứng từ tự nhiên. Sản phẩm khi hết vòng đời sử dụng không trở thành rác thải mà biến thành "dinh dưỡng kỹ thuật" hoặc "dinh dưỡng sinh học" để sản xuất ra sản phẩm mới.'
        ]
      },
      {
        id: 'khmt13-sec3',
        title: 'III. Câu chuyện kinh tế tuần hoàn tại Việt Nam',
        content: [
          'Từ việc biến bã cà phê thành sợi dệt may, bã mía thành khay ăn, đến quy trình tái chế nhôm và thủy tinh - doanh nghiệp Việt đang từng bước hội nhập vào dòng chảy tuần hoàn toàn cầu.'
        ]
      }
    ],
    content: [
      'Phân tích mô hình kinh tế tuần hoàn so sánh với mô hình kinh tế tuyến tính.',
      'Thiết kế sản phẩm tuần hoàn giúp loại bỏ rác thải ngay từ khâu sản xuất ban đầu.',
      'Tự nhiên là hình mẫu hoàn hảo nhất cho một chu trình không rác thải.',
      'Thúc đẩy tiêu dùng và sản xuất tuần hoàn vì tương lai Trái Đất.'
    ]
  },
  {
    id: 'khmt-14',
    title: 'Tái chế giúp bảo vệ môi trường như thế nào? Sự thật và những hiểu lầm phổ biến',
    slug: 'tai-che-giup-bao-ve-moi-truong-nhu-the-nao',
    summary: 'Tìm hiểu quy trình tái chế giấy, nhựa, thủy tinh, kim loại, lượng điện năng tiết kiệm được và giải mã những ngộ nhận về việc "chỉ cần bỏ vào thùng tái chế là xong".',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'ThS. Nguyễn Thu Trang',
      role: 'Chuyên gia Môi trường',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '06 Tháng 7, 2026',
    readTime: '7 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Tái Chế', 'Phân Loại Rác', 'Rác Thải Nhựa', 'Tiết Kiệm Năng Lượng'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      'Tái chế 1 lon nhôm tiết kiệm 95% năng lượng so với việc sản xuất nhôm mới từ quặng bauxite.',
      'Thủy tinh và nhôm có thể tái chế vô hạn lần mà không giảm chất lượng.',
      'Rác tái chế bị dính bẩn dầu mỡ thực phẩm có thể bị từ chối và đem đi chôn lấp.'
    ],
    quote: {
      text: 'Tái chế là điều tốt, nhưng tiết giảm (Reduce) và tái sử dụng (Reuse) còn tốt hơn gấp nhiều lần.',
      author: 'Trạm Xanh'
    },
    practicalTips: [
      'Rửa sạch và tráng ráo các hộp nhựa, lon nước trước khi bỏ vào thùng rác tái chế.',
      'Ép bẹp các vỏ chai nhựa và lon nhôm để tiết kiệm diện tích lưu trữ.',
      'Phân loại riêng giấy khô, bìa carton không bị dính nước mắm dầu mỡ.'
    ],
    sections: [
      {
        id: 'khmt14-sec1',
        title: 'I. Lợi ích năng lượng của việc tái chế',
        content: [
          'Việc khai thác nguyên liệu thô từ lòng đất tốn khối lượng năng lượng và phát thải khổng lồ. Tái chế vật liệu cũ giúp giảm thiểu quá trình khai khoáng phá hủy môi trường.'
        ]
      },
      {
        id: 'khmt14-sec2',
        title: 'II. Giải mã hiện tượng "Tái chế nguyện ước" (Wishcycling)',
        content: [
          'Nhiều người có thói quen quăng tất cả đồ dùng dính bẩn vào thùng tái chế với hy vọng chúng sẽ được xử lý. Tuy nhiên, việc rác tái chế bị nhiễm bẩn thực phẩm làm hỏng cả lô hàng tái chế, buộc phải mang đi chôn lấp.'
        ]
      },
      {
        id: 'khmt14-sec3',
        title: 'III. Phân loại đúng để tái chế thực sự có hiệu quả',
        content: [
          'Làm sạch rác tái chế tại nguồn và phân loại đúng danh mục là đóng góp thiết thực nhất của bạn cho ngành công nghiệp tái chế.'
        ]
      }
    ],
    content: [
      'Tìm hiểu quy trình tái chế giấy, nhựa, thủy tinh, kim loại và lượng năng lượng tiết kiệm.',
      'Tái chế giúp cắt giảm chi phí năng lượng và bảo vệ nguồn tài nguyên khoáng sản.',
      'Tránh hiện tượng rác nhiễm bẩn làm hỏng quy trình tái chế chung.',
      'Rửa sạch phân loại đúng là chìa khóa giúp rác tái chế sống lại.'
    ]
  },
  {
    id: 'khmt-15',
    title: 'Vì sao đa dạng sinh học quan trọng với sự sống con người?',
    slug: 'vi-sao-da-dang-sinh-hoc-quan-trong',
    summary: 'Đa dạng sinh học không chỉ là sự phong phú của muôn loài mà là mạng lưới an sinh sinh thái: Cung cấp thức ăn, dược liệu, thụ phấn cây trồng và lọc sạch nguồn nước.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'GS. Hoàng Văn Đức',
      role: 'Chuyên gia Khoa học Môi trường',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '04 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1500651230702-0e2d8a49d4ad?auto=format&fit=crop&w=1200&q=80',
    tags: ['Đa Dạng Sinh Học', 'Dịch Vụ Sinh Thái', 'Bảo Tồn Thiên Nhiên', 'Môi Trường'],
    isFeatured: true,
    isLatest: false,
    keyTakeaways: [
      'Đa dạng sinh học cung cấp các dịch vụ sinh thái thiết yếu có giá trị hàng ngàn tỷ USD.',
      'Sự đứt gãy một loài sinh vật có thể gây sụp đổ dây chuyền hệ sinh thái tự nhiên.',
      'Việt Nam là một trong những trung tâm đa dạng sinh học phong phú nhất thế giới.'
    ],
    quote: {
      text: 'Mất đi đa dạng sinh học cũng giống như việc tháo rời từng đinh ốc trên chiếc máy bay đang bay.',
      author: 'Paul Ehrlich'
    },
    practicalTips: [
      'Không mua bán, tiêu dùng động thực vật hoang dã trái phép.',
      'Bảo vệ cây xanh và môi trường sống của chim muông xung quanh.',
      'Tuyên truyền nâng cao ý thức đa dạng sinh học trong gia đình.'
    ],
    sections: [
      {
        id: 'khmt15-sec1',
        title: 'I. Các dịch vụ sinh thái vô giá',
        content: [
          'Tự nhiên cung cấp miễn phí cho con người vô số dịch vụ: Côn trùng thụ phấn cho hoa màu, rừng xanh lọc sạch nước ngọt, vi khuẩn phân hủy rác thải và cây cối điều hòa không khí.'
        ]
      },
      {
        id: 'khmt15-sec2',
        title: 'II. Mối đe dọa suy giảm đa dạng sinh học',
        content: [
          'Săn bắt trái phép, phá rừng lấy đất canh tác và ô nhiễm môi trường đang đẩy hàng triệu loài sinh vật tới bờ vực tuyệt chủng với tốc độ nhanh gấp 1.000 lần tự nhiên.'
        ]
      },
      {
        id: 'khmt15-sec3',
        title: 'III. Hành động bảo tồn báu vật thiên nhiên',
        content: [
          'Thành lập các khu bảo tồn thiên nhiên và thực thi nghiêm luật bảo vệ động vật hoang dã là sứ mệnh sống còn của chúng ta.'
        ]
      }
    ],
    content: [
      'Đa dạng sinh học là mạng lưới an sinh sinh thái nuôi sống con người.',
      'Các dịch vụ sinh thái tự nhiên có giá trị không thể thay thế bằng tiền bạc.',
      'Suy giảm đa dạng sinh học đe dọa trực tiếp an ninh lương thực và y tế.',
      'Cùng chung tay giữ gìn màu xanh đa dạng sinh học trên Trái Đất.'
    ]
  },
  {
    id: 'khmt-16',
    title: 'Những phát minh xanh đang thay đổi thế giới',
    slug: 'nhung-phat-minh-xanh-thay-doi-the-gioi',
    summary: 'Điểm qua những công nghệ đột phá: Bê tông hấp thụ CO2, bao bì ăn được từ tảo biển, tua-bin gió không cánh và thịt nhân tạo từ tế bào sinh học.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'KTS. Lê Minh Hoàng',
      role: 'Chuyên gia Công nghệ Xanh',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '02 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=80',
    tags: ['Phát Minh Xanh', 'Công Nghệ Tương Lai', 'Bê Tông Carbon', 'Bao Bì Tảo Biển'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      'Bê tông carbon thu giữ khí CO2 trong quá trình trộn giúp giảm phát thải ngành xây dựng.',
      'Màng bao bì Ooho làm từ tảo biển có thể tự phân hủy hoàn toàn trong 4-6 tuần.',
      'Thịt nuôi cấy phòng thí nghiệm giúp giảm 96% lượng phát thải khí nhà kính so với chăn nuôi bò.'
    ],
    quote: {
      text: 'Sự sáng tạo của con người là nguồn tài nguyên vô hạn để giải quyết cuộc khủng hoảng môi trường.',
      author: 'Trạm Xanh'
    },
    practicalTips: [
      'Tìm hiểu và đón nhận các giải pháp công nghệ xanh mới.',
      'Ủng hộ các dự án khởi nghiệp đổi mới sáng tạo vì môi trường.',
      'Ứng dụng vật liệu thân thiện môi trường khi sửa chữa nhà cửa.'
    ],
    sections: [
      {
        id: 'khmt16-sec1',
        title: 'I. Bê tông xanh hấp thụ carbon',
        content: [
          'Ngành sản xuất xi măng chiếm tới 8% lượng phát thải CO2 toàn cầu. Công nghệ bê tông xanh mới bơm trực tiếp khí CO2 bị bắt giữ vào hỗn hợp bê tông, vừa làm bê tông cứng hơn vừa khóa vĩnh viễn khí CO2 bên trong.'
        ]
      },
      {
        id: 'khmt16-sec2',
        title: 'II. Vật liệu sinh học thay thế nhựa',
        content: [
          'Từ những giọt nước bọc trong màng tảo biển ăn được đến xốp đóng gói làm từ tơ nấm (Mycelium) - vật liệu sinh học đang mở ra kỷ nguyên bao bì hoàn toàn không rác thải.'
        ]
      }
    ],
    content: [
      'Điểm qua những công nghệ đột phá: Bê tông hấp thụ CO2, bao bì tảo biển, thịt nhân tạo.',
      'Công nghệ xanh giải quyết các điểm nghẽn môi trường bằng trí tuệ nhân loại.',
      'Sự thay thế vật liệu sinh học giúp giảm áp lực rác thải nhựa đại dương.',
      'Tương lai phát triển bền vững rộng mở nhờ đột phá khoa học.'
    ]
  },
  {
    id: 'khmt-17',
    title: 'Ứng dụng Công nghệ AI và Dữ liệu lớn trong bảo vệ môi trường',
    slug: 'cong-nghe-giup-bao-ve-moi-truong',
    summary: 'Trí tuệ nhân tạo (AI), Vệ tinh viễn thám và Cảm biến IoT đang giúp phát hiện phá rừng sớm, dự báo bão lũ chuẩn xác và tối ưu hóa lưới điện tái tạo.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'KTS. Lê Minh Hoàng',
      role: 'Chuyên gia Công nghệ Xanh',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '30 Tháng 6, 2026',
    readTime: '7 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
    tags: ['AI Môi Trường', 'Vệ Tinh Viễn Thám', 'IoT', 'Dự Báo Khí Hậu'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      'Hệ thống AI phân tích hình ảnh vệ tinh giúp phát hiện lâm tặc phá rừng chỉ sau vài phút.',
      'Cảm biến IoT gắn ngoài đại dương theo dõi độ mặn và ô nhiễm nước theo thời gian thực.',
      'AI tối ưu hóa sự phân phối điện mặt trời và điện gió vào lưới điện quốc gia.'
    ],
    quote: {
      text: 'Công nghệ là công cụ mạnh mẽ nhất nếu chúng ta dùng nó để phụng sự cho sự sống trên Trái Đất.',
      author: 'Brad Smith - Microsoft'
    },
    practicalTips: [
      'Sử dụng các ứng dụng giám sát chất lượng không khí và thời tiết thông minh.',
      'Tham gia các dự án Khoa học công dân (Citizen Science) báo cáo vi phạm môi trường.',
      'Ứng dụng thiết bị nhà thông minh (Smart Home) để giảm lãng phí điện.'
    ],
    sections: [
      {
        id: 'khmt17-sec1',
        title: 'I. AI - Mắt thần bảo vệ rừng hoang dã',
        content: [
          'Dự án Global Forest Watch sử dụng thuật toán trí tuệ nhân tạo AI phân tích ảnh vệ tinh liên tục, phát hiện những vệt rừng bị chặt phá hay cháy rừng tức thì để cảnh báo lực lượng kiểm lâm can thiệp kịp thời.'
        ]
      },
      {
        id: 'khmt17-sec2',
        title: 'II. Dự báo bão lũ và thảm họa thiên nhiên',
        content: [
          'Mô hình học máy (Machine Learning) xử lý dữ liệu khí hậu hàng trăm năm giúp cảnh báo sớm nguy cơ sạt lở đất ở miền núi và lũ quét, bảo vệ tính mạng cho hàng triệu người dân.'
        ]
      }
    ],
    content: [
      'Trí tuệ nhân tạo, vệ tinh viễn thám và cảm biến IoT giám sát môi trường toàn cầu.',
      'Phát hiện cháy rừng và cháy rừng tức thì nhờ phân tích dữ liệu AI.',
      'Ứng dụng mô hình học máy trong dự báo thảm họa thiên nhiên.',
      'Sức mạnh công nghệ đồng hành cùng sứ mệnh bảo vệ hành tinh.'
    ]
  },
  {
    id: 'khmt-18',
    title: 'Những thách thức môi trường hàng đầu tại Việt Nam và con đường phía trước',
    slug: 'nhung-thach-thuc-moi-truong-tai-viet-nam',
    summary: 'Nhìn nhận thẳng thắn vào các điểm nóng: Rác thải nhựa đại dương, ngập mặn Đồng bằng sông Cửu Long, ô nhiễm không khí đô thị và giải pháp chính sách.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'GS. Hoàng Văn Đức',
      role: 'Chuyên gia Khoa học Môi trường',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '28 Tháng 6, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
    tags: ['Môi Trường Việt Nam', 'Xâm Nhập Mặn', 'Rác Thải Nhựa', 'Chính Sách Xanh'],
    isFeatured: true,
    isLatest: false,
    keyTakeaways: [
      'Việt Nam thải ra khoảng 1.8 triệu tấn rác thải nhựa mỗi năm, nằm trong top đầu thế giới.',
      'Đồng bằng sông Cửu Long đang đối mặt nguy cơ chìm dần do sạt lở bờ sông và nước biển dâng.',
      'Luật Bảo vệ Môi trường mới quy định rõ trách nhiệm mở rộng của nhà sản xuất (EPR).'
    ],
    quote: {
      text: 'Không đánh đổi môi trường lấy tăng trưởng kinh tế đơn thuần.',
      author: 'Thông điệp Chính phủ Việt Nam'
    },
    practicalTips: [
      'Thực hiện nghiêm túc việc phân loại rác thải tại nguồn ở gia đình.',
      'Ủng hộ các chiến dịch làm sạch bãi biển và kênh rạch địa phương.',
      'Ưu tiên sử dụng sản phẩm từ các doanh nghiệp có chứng nhận xanh.'
    ],
    sections: [
      {
        id: 'khmt18-sec1',
        title: 'I. Thách thức rác thải nhựa ven biển',
        content: [
          'Với bờ biển dài, Việt Nam gánh chịu áp lực rác thải nhựa đại dương rất lớn. Các chiến dịch nhặt rác dọn bờ biển cùng chính sách EPR buộc doanh nghiệp chịu trách nhiệm thu gom bao bì là những bước đi mang tính quyết định.'
        ]
      },
      {
        id: 'khmt18-sec2',
        title: 'II. Biến đổi khí hậu tại Đồng bằng sông Cửu Long',
        content: [
          'Nghị quyết 120 về phát triển bền vững ĐBSCL thúc đẩy chuyển đổi tư duy từ "chống lại thiên nhiên" sang " thuận thiên", chủ động sống chung với lũ và mặn bằng mô hình tôm - rừng, lúa - tôm sinh thái.'
        ]
      }
    ],
    content: [
      'Thực trạng rác thải nhựa đại dương, ngập mặn Miền Tây và ô nhiễm không khí đô thị.',
      'Chuyển đổi chiến lược "thuận thiên" để thích ứng với biến đổi khí hậu.',
      'Áp dụng cơ chế EPR buộc nhà sản xuất chịu trách nhiệm thu gom bao bì.',
      'Chung tay dựng xây một Việt Nam xanh, sạch và phát triển bền vững.'
    ]
  },
  {
    id: 'khmt-19',
    title: 'Các Mục tiêu Phát triển Bền vững (SDGs): Bảng chỉ đường cho tương lai nhân loại',
    slug: 'cac-muc-tieu-phat-trien-ben-vung-sdgs',
    summary: 'Tìm hiểu 17 mục tiêu SDGs của Liên Hợp Quốc: Xóa nghèo, năng lượng sạch, hành động khí hậu, bảo vệ đại dương và vai trò ứng dụng của Việt Nam.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'ThS. Nguyễn Thu Trang',
      role: 'Chuyên gia Phát triển Bền vững',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '26 Tháng 6, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1509099836639-18ba1795216d?auto=format&fit=crop&w=1200&q=80',
    tags: ['SDGs', 'Liên Hợp Quốc', 'Phát Triển Bền Vững', 'Mục Tiêu 2030'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      '17 mục tiêu SDGs cam kết "Không để ai bị bỏ lại phía sau" (Leave no one behind).',
      'Kết hợp hài hòa giữa 3 trụ cột: Kinh tế, Xã hội và Môi trường.',
      'Mục tiêu 13 (Hành động khí hậu) và Mục tiêu 14 (Tài nguyên nước) là cốt lõi môi trường.'
    ],
    quote: {
      text: 'Chúng ta không có Hành tinh B, vì vậy chúng ta không có Kế hoạch B.',
      author: 'Ban Ki-moon'
    },
    practicalTips: [
      'Tìm hiểu các mục tiêu SDGs để định hướng lối sống cá nhân có trách nhiệm.',
      'Thực hành tiêu dùng bền vững theo Mục tiêu 12.',
      'Lan tỏa tinh thần bình đẳng và bảo vệ môi trường trong cộng đồng.'
    ],
    sections: [
      {
        id: 'khmt19-sec1',
        title: 'I. SDGs là gì?',
        content: [
          'SDGs (Sustainable Development Goals) gồm 17 mục tiêu do 193 quốc gia thành viên Liên Hợp Quốc thông qua năm 2015 nhằm hướng tới một thế giới hòa bình, thịnh vượng và hành tinh xanh vào năm 2030.'
        ]
      },
      {
        id: 'khmt19-sec2',
        title: 'II. Môi trường trong bức tranh tổng thể SDGs',
        content: [
          'Không thể có sự tăng trưởng kinh tế nếu thiên nhiên bị hủy hoại. Các mục tiêu về nước sạch (SDG 6), năng lượng sạch (SDG 7), khí hậu (SDG 13) và hệ sinh thái đất/biển (SDG 14, 15) tạo thành nền tảng cho sự phát triển xã hội.'
        ]
      }
    ],
    content: [
      'Tìm hiểu 17 mục tiêu SDGs của Liên Hợp Quốc hướng tới mốc năm 2030.',
      'Kết hợp hài hòa 3 trụ cột Kinh tế - Xã hội - Môi trường.',
      'Mỗi cá nhân đều có thể đóng góp vào việc thực thi các mục tiêu phát triển bền vững.',
      'Hướng tới tương lai nhân loại thịnh vượng và gắn kết hòa hợp.'
    ]
  },
  {
    id: 'khmt-20',
    title: 'Tương lai của hành tinh nếu chúng ta hành động ngay hôm nay: Bức tranh hy vọng',
    slug: 'tuong-lai-cua-hanh-tinh-neu-chung-ta-hanh-dong',
    summary: 'Tầm nhìn tương lai năm 2050: Những đô thị xanh rợp bóng cây, năng lượng sạch bao phủ, sông hồ trong lành và sự hồi sinh kỳ diệu của thiên nhiên.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'TS. Trần Minh Trí',
      role: 'Nhà nghiên cứu Sinh thái & Môi trường',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '24 Tháng 6, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    tags: ['Tương Lai Xanh', 'Hy Vọng Khí Hậu', 'Hành Động Ngay', 'Trạm Xanh'],
    isFeatured: true,
    isLatest: false,
    keyTakeaways: [
      'Thiên nhiên có khả năng tự phục hồi kinh ngạc nếu con người ngừng các tác động tàn phá.',
      'Chuyển đổi xanh mang lại hàng triệu việc làm mới trong ngành công nghệ và năng lượng sạch.',
      'Mỗi hành động nhỏ của bạn ngày hôm nay là viên gạch dựng xây tương lai cho thế hệ mai sau.'
    ],
    quote: {
      text: 'Trái Đất không phải là quà tặng của cha ông, mà là khoản vay từ thế hệ tương lai.',
      author: 'Tục ngữ da đỏ'
    },
    practicalTips: [
      'Bắt đầu một thói quen xanh mới ngay trong ngày hôm nay.',
      'Truyền cảm hứng và tinh thần yêu khoa học môi trường cho trẻ em.',
      'Đồng hành cùng Trạm Xanh trên hành trình lan tỏa tri thức môi trường.'
    ],
    sections: [
      {
        id: 'khmt20-sec1',
        title: 'I. Khả năng tự chữa lành kỳ diệu của Trái Đất',
        content: [
          'Lịch sử chứng minh rằng khi con người cấm chất CFC, lỗ hổng tầng Ozone đã dần khép lại. Khi các khu bảo tồn biển được thành lập, đàn cá và san hô hồi sinh nhanh chóng. Tự nhiên luôn sẵn sàng tha thứ và phục hồi nếu chúng ta cho nó cơ hội.'
        ]
      },
      {
        id: 'khmt20-sec2',
        title: 'II. Khát vọng về một Việt Nam xanh tươi',
        content: [
          'Hãy tưởng tượng về những thành phố Việt Nam năm 2050 với bầu không khí trong lành, xe điện êm ái trên đường phố, những dòng sông mát lành chảy qua đô thị và những cánh rừng nguyên sinh bạt ngàn che chở cho con người.'
        ]
      },
      {
        id: 'khmt20-sec3',
        title: 'III. Lời kết từ Trạm Xanh',
        content: [
          'Cảm ơn bạn đã đồng hành trong chuỗi 20 bài viết Khoa Học Môi Trường. Tương lai không phải là điều xảy ra thụ động, đó là kết quả từ những lựa chọn hành động của chính chúng ta ngay lúc này.'
        ]
      }
    ],
    content: [
      'Tầm nhìn tương lai năm 2050 khi năng lượng sạch và lối sống bền vững bao phủ toàn cầu.',
      'Khả năng tự chữa lành kinh ngạc của tự nhiên khi được trao cơ hội.',
      'Khát vọng dựng xây một Việt Nam trong lành, văn minh và xanh tươi.',
      'Hành động ngay hôm nay vì mái nhà chung Trái Đất.'
    ]
  }
];
