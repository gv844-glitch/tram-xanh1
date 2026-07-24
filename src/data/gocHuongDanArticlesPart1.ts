import { Article } from '../types';

export const GOC_HUONG_DAN_ARTICLES_PART1: Article[] = [
  {
    id: 'ghd-1',
    title: 'Hướng dẫn bắt đầu sống xanh từ con số 0',
    slug: 'huong-dan-bat-dau-song-xanh-tu-con-so-0',
    summary: 'Cẩm nang nhập môn toàn diện giúp bạn từng bước xây dựng thói quen sống xanh từ những điều nhỏ nhất trong sinh hoạt gia đình mà không gây xáo trộn hay tốn kém.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Trần Thanh Mai',
      role: 'Chuyên gia Thực hành Lối sống Bền vững',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '9 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    tags: ['Nhập Môn Sống Xanh', 'Zero Waste', 'Thói Quen Xanh', 'Hướng Dẫn Chi Tiết'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['Bình nước cá nhân', 'Túi vải đi chợ', 'Bộ hộp thủy tinh', 'Ý chí thay đổi nhỏ mỗi ngày'],
    keyTakeaways: [
      'Sống xanh là một chuỗi thói quen nhỏ tích lũy theo thời gian, không đòi hỏi sự hoàn hảo tuyệt đối.',
      'Tập trung thay đổi từng không gian một: bắt đầu từ chiếc ba lô đi làm, sau đó đến căn bếp và phòng ngủ.',
      'Tiết kiệm chi phí tiêu dùng nhờ mua sắm tỉnh thức và cắt giảm những vật dụng không cần thiết.'
    ],
    quote: {
      text: 'Đừng đợi cho đến khi bạn có thể làm mọi thứ hoàn hảo rồi mới bắt đầu. Hãy bắt đầu ngay bây giờ với những gì bạn đang có.',
      author: 'Trạm Xanh Handbook'
    },
    practicalTips: [
      'Sử dụng quy tắc 24h: Chờ 24 tiếng trước khi quyết định mua một món đồ không nằm trong danh sách mua sắm.',
      'Chuẩn bị một "Bộ dụng cụ xanh" luôn để sẵn trong cốp xe hoặc ba lô cá nhân.',
      'Theo dõi lượng rác thải ra mỗi tuần để thấy rõ sự tiến bộ của bản thân.'
    ],
    sections: [
      {
        id: 'ghd1-sec1',
        title: 'I. Giới thiệu & Khởi đầu từ nhận thức đúng đắn',
        content: [
          'Bạn muốn bắt đầu hành trình sống xanh nhưng cảm thấy hoang mang trước quá nhiều thông tin? Bạn lo lắng rằng việc bảo vệ môi trường sẽ tốn kém chi phí, phức tạp và khiến cuộc sống xáo trộn?',
          'Thực tế hoàn toàn ngược lại. Sống xanh không phải là bỏ hết đồ nhựa trong nhà để mua sắm đồ mây tre đắt đỏ. Sống xanh cốt lõi là sống tỉnh thức, trân trọng những gì đang có và giảm thiểu tác động tiêu cực đến Trái Đất.',
          'Hãy gạt bỏ áp lực "phải hoàn hảo". Một người thực hành lối sống giảm rác thải ở mức 70% đã tạo ra tác động tuyệt vời hơn gấp hàng ngàn lần so với việc không làm gì cả.'
        ]
      },
      {
        id: 'ghd1-sec2',
        title: 'II. Tại sao thói quen sống xanh lại quan trọng đối với bạn?',
        content: [
          'Mỗi ngày, một hộ gia đình trung bình thải ra khoảng 1.5 - 2kg rác thải sinh hoạt, trong đó 60% là rác nhựa dùng một lần và rác hữu cơ không được phân loại.',
          'Bắt đầu sống xanh từ con số 0 mang lại 3 lợi ích trực tiếp:',
          '1. Bảo vệ sức khỏe: Giảm tiếp xúc với hóa chất độc hại từ túi nilon, hộp xốp và chất tẩy rửa tổng hợp.',
          '2. Tiết kiệm tài chính: Giảm bớt chi phí mua sắm vô bổ, tiết kiệm điện nước và tận dụng vật dụng cũ.',
          '3. Thư thái tâm trí: Lối sống tối giản giúp không gian sống gọn gàng, giảm căng thẳng sau giờ làm việc.'
        ]
      },
      {
        id: 'ghd1-sec3',
        title: 'III. Quy trình 4 bước bắt đầu sống xanh cho người mới',
        content: [
          '• Bước 1: Kiểm toán rác thải cá nhân (Waste Audit). Trong 3 ngày, hãy quan sát xem món đồ nào bạn thải ra nhiều nhất (chai nước, ống hút, túi nilon hay đồ ăn thừa).',
          '• Bước 2: Thay thế dễ trước, khó sau. Thay thế các vật dụng dùng 1 lần bằng đồ tái sử dụng: Bình nước cá nhân -> Túi vải đi chợ -> Hộp thủy tinh đựng thực phẩm.',
          '• Bước 3: Áp dụng nguyên tắc "Dùng cạn kiệt, dùng đến hỏng". Tận dụng tối đa những gì đang có trước khi mua món mới.',
          '• Bước 4: Lan tỏa thói quen tích cực. Chia sẻ niềm vui sống xanh với người thân trong gia đình một cách tự nhiên.'
        ]
      },
      {
        id: 'ghd1-sec4',
        title: 'IV. Mẹo hay & Sai lầm phổ biến người mới hay mắc phải',
        content: [
          'Mẹo hay:',
          '• Chuẩn bị sẵn túi vải nhỏ gấp gọn cất trong mọi túi xách, ba lô.',
          '• Tự thưởng cho bản thân một món quà nhỏ sau khi duy trì thói quen xanh được 30 ngày.',
          'Sai lầm cần tránh:',
          '• Vội vã vứt bỏ toàn bộ đồ nhựa còn dùng tốt trong nhà để mua đồ gỗ/tre.',
          '• Ép buộc người khác phải sống xanh theo tiêu chuẩn của mình gây căng thẳng quan hệ.',
          '• Bỏ cuộc sớm khi lỡ quên mang túi vải vài lần.'
        ]
      },
      {
        id: 'ghd1-sec5',
        title: 'V. Câu hỏi thường gặp & Checklist thực hành',
        content: [
          'FAQ - Hỏi đáp nhanh:',
          'Q: Sống xanh có đắt đỏ hơn sống bình thường không?',
          'A: Không! Sống xanh giúp bạn tiết kiệm tiền bằng cách tiêu dùng ít hơn và tái sử dụng nhiều hơn.',
          'Checklist bắt đầu tuần đầu tiên:',
          '✓ Luôn mang theo bình nước cá nhân khi ra ngoài.',
          '✓ Nối "Không" với túi nilon khi mua món đồ nhỏ.',
          '✓ Tắt toàn bộ nguồn điện chờ khi không sử dụng.',
          '✓ Đăng ký nhận bản tin mẹo xanh từ Trạm Xanh.'
        ]
      }
    ],
    content: [
      'Cẩm nang nhập môn toàn diện giúp bạn từng bước xây dựng thói quen sống xanh từ những điều nhỏ nhất trong sinh hoạt gia đình.',
      'Sống xanh cốt lõi là sống tỉnh thức, trân trọng những gì đang có và giảm thiểu tác động tiêu cực đến Trái Đất.',
      'Bắt đầu từ việc mang theo bình nước cá nhân, túi vải đi chợ và giảm bớt việc tiêu dùng đồ nhựa một lần.'
    ]
  },
  {
    id: 'ghd-2',
    title: 'Cách phân loại rác tại nhà đúng cách',
    slug: 'cach-phan-loai-rac-tai-nha-dung-cach',
    summary: 'Hướng dẫn chi tiết phương pháp phân loại rác thải tại nguồn cho gia đình Việt Nam theo 3 nhóm cốt lõi, giúp tối ưu hóa quy trình tái chế và bảo vệ môi trường.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Nguyễn Văn An',
      role: 'Kỹ sư Quản lý Môi trường',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Phân Loại Rác', 'Tái Chế', 'Rác Hữu Cơ', 'Sống Xanh Gia Đình'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['3 thùng rác phân màu', 'Nhãn dán phân loại', 'Túi đựng rác tái chế'],
    keyTakeaways: [
      'Phân loại rác tại nguồn là chìa khóa quyết định rác thải có thể tái chế hay trở thành gánh nặng bãi lấp.',
      'Phân chia thành 3 nhóm cơ bản: Rác hữu cơ, Rác tái chế và Rác còn lại (vô cơ/nguy hại).',
      'Rửa sạch và làm khô bao bì tái chế trước khi bỏ vào thùng để không làm bẩn toàn bộ lô hàng.'
    ],
    quote: {
      text: 'Rác thải chỉ là tài nguyên đặt sai chỗ. Phân loại rác đúng chính là trả lại giá trị cho tài nguyên.',
      author: 'Chuyên gia Môi trường Trạm Xanh'
    },
    practicalTips: [
      'Bố trí thùng rác tái chế ngay bên cạnh thùng rác bếp để dễ thao tác.',
      'Tráng sơ chai nhựa, vỏ hộp sữa bằng nước rửa chén cũ trước khi tích trữ.',
      'Ép dẹp chai nhựa và bìa carton để tiết kiệm diện tích chứa rác.'
    ],
    sections: [
      {
        id: 'ghd2-sec1',
        title: 'I. Giới thiệu thực trạng rác thải tại Việt Nam',
        content: [
          'Mỗi ngày Việt Nam phát sinh hơn 60.000 tấn rác thải sinh hoạt. Tuy nhiên, hơn 70% trong số đó vẫn đang được xử lý bằng phương pháp chôn lấp lạc hậu, gây ô nhiễm nguồn nước ngầm và bốc mùi hôi thối.',
          'Nguyên nhân lớn nhất bắt nguồn từ việc rác thải không được phân loại tại nguồn. Khi rác hữu cơ trộn lẫn với giấy, nhựa và thủy tinh, toàn bộ khối rác sẽ bị nhiễm bẩn và không thể đưa vào dây chuyền tái chế công nghiệp.',
          'Phân loại rác tại nhà chính là hành động đơn giản nhưng có sức mạnh thay đổi toàn bộ hệ thống quản lý chất thải của quốc gia.'
        ]
      },
      {
        id: 'ghd2-sec2',
        title: 'II. Phân loại 3 nhóm rác thải sinh hoạt cơ bản',
        content: [
          '1. Nhóm Rác Hữu Cơ (Thùng màu xanh lá):',
          '• Bao gồm: Vỏ rau củ, thức ăn thừa, bã trà, bã cà phê, hoa lá cây cành nhỏ, vỏ trứng.',
          '• Hướng xử lý: Ủ làm phân bón compost tại nhà hoặc bàn giao cho đơn vị xử lý phân bón vi sinh.',
          '2. Nhóm Rác Tái Chế (Thùng màu xanh dương/màu xám):',
          '• Bao gồm: Chai nhựa (PET, HDPE), vỏ lon nhôm, giấy báo, bìa carton, vỏ hộp sữa tráng nhôm, thủy tinh.',
          '• Hướng xử lý: Làm sạch, phơi khô, gom lại bán ve ve hoặc gửi các trạm thu gom tái chế.',
          '3. Nhóm Rác Còn Lại & Nguy Hại (Thùng màu đỏ/màu đen):',
          '• Bao gồm: Túi nilon dơ, tã bỉm, khẩu trang cũ, pin, bóng đèn vỡ, vỏ thuốc bảo vệ thực vật.',
          '• Hướng xử lý: Thu gom riêng để thiêu đốt hoặc xử lý nguy hại tiêu chuẩn.'
        ]
      },
      {
        id: 'ghd2-sec3',
        title: 'III. Các bước thiết lập hệ thống phân loại rác tại gia đình',
        content: [
          '• Bước 1: Chuẩn bị 3 thùng rác phân rõ màu sắc hoặc dán nhãn to rõ ở góc bếp.',
          '• Bước 2: Hướng dẫn tất cả các thành viên trong gia đình (đặc biệt là trẻ em và người lớn tuổi).',
          '• Bước 3: Sơ chế rác tái chế: Tráng sạch dầu mỡ trên hộp nhựa, phơi khô giấy carton.',
          '• Bước 4: Tìm kiếm điểm thu gom rác tái chế hoặc nhóm nhặt rác uy tín tại địa phương.'
        ]
      },
      {
        id: 'ghd2-sec4',
        title: 'IV. Những sai lầm cực kỳ phổ biến khi phân loại rác',
        content: [
          '• Bỏ trực tiếp chai nhựa còn nguyên chất lỏng vào thùng rác tái chế.',
          '• Nhầm lẫn các loại nhựa dẻo không thể tái chế (như màng bọc thực phẩm) là rác tái chế.',
          '• Vứt pin cũ và thiết bị điện tử chung với rác sinh hoạt thông thường (rất nguy hiểm gây cháy nổ và rò rỉ kim loại nặng).'
        ]
      },
      {
        id: 'ghd2-sec5',
        title: 'V. Checklist kiểm tra quy trình phân loại rác hàng ngày',
        content: [
          '✓ Thùng rác hữu cơ được đổ hoặc đậy kín mỗi ngày để tránh ruồi muỗi.',
          '✓ Chai lọ nhựa được tráng sạch và vặn chặt nắp.',
          '✓ Giấy vụn khô ráo không dính dầu mỡ.',
          '✓ Pin cũ được tích vào hũ thủy tinh riêng chờ ngày thu gom nguy hại.'
        ]
      }
    ],
    content: [
      'Hướng dẫn chi tiết phương pháp phân loại rác thải tại nguồn cho gia đình Việt Nam theo 3 nhóm cốt lõi.',
      'Phân chia thành Rác hữu cơ, Rác tái chế và Rác còn lại giúp nâng cao hiệu quả tái chế tài nguyên.',
      'Rửa sạch bao bì nhựa và thu gom pin cũ riêng biệt là hai thói quen vô cùng quan trọng.'
    ]
  },
  {
    id: 'ghd-3',
    title: '10 bước giảm rác nhựa trong gia đình',
    slug: '10-buoc-giam-rac-nhua-trong-gia-dinh',
    summary: 'Lộ trình 10 bước thực tế giúp ngôi nhà của bạn dần cắt giảm đến 80% rác thải nhựa dùng một lần mà vẫn đảm bảo tiện nghi và thoải mái sinh hoạt.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Lê Minh Hương',
      role: 'Tác giả Sách Lối Sống Tối Giản',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '10 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?auto=format&fit=crop&w=1200&q=80',
    tags: ['Giảm Rác Nhựa', 'Zero Waste', 'Gia Đình Xanh', 'Mẹo Tiêu Dùng'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['Túi lưới đi chợ', 'Bình nước inox', 'Xà bông cục', 'Ống hút thủy tinh/inox'],
    keyTakeaways: [
      'Nhựa dùng một lần mất từ 450 đến 1.000 năm để phân rã thành vi nhựa độc hại.',
      'Tập trung thay thế 5 nguồn rác nhựa lớn nhất: Túi nilon, chai nước, ly trà sữa, hộp xốp và màng bọc thực phẩm.',
      'Sử dụng các giải pháp tự nhiên bền vững có tuổi thọ sử dụng nhiều năm.'
    ],
    quote: {
      text: 'Mỗi lần bạn chi tiền là một lần bạn bình chọn cho thế giới mà bạn muốn sống.',
      author: 'Anna Lappé'
    },
    practicalTips: [
      'Chụp ảnh chiếc cốp xe đã chuẩn bị sẵn túi vải để tự nhắc nhở trước khi đi chợ.',
      'Để sẵn bộ muỗng đũa cá nhân tại bàn làm việc ở văn phòng.',
      'Mua các sản phẩm dung dịch tẩy rửa khổ lớn (bulk/refill) để giảm lượng vỏ chai nhựa.'
    ],
    sections: [
      {
        id: 'ghd3-sec1',
        title: 'I. Vấn nạn rác nhựa gia đình & Lý do cần hành động',
        content: [
          'Hãy thử mở thùng rác nhà bạn tối nay: Túi nilon đựng rau, hộp nhựa đựng cơm, vỏ chai nước rửa chén, màng bọc thực phẩm... Hơn 70% khối lượng rác thải sinh hoạt hàng ngày là nhựa.',
          'Nhựa không tự biến mất. Chúng rã thành vô số hạt vi nhựa xâm nhập vào nguồn nước, hải sản và đi ngược vào cơ thể con người qua chuỗi thức ăn.',
          'Cắt giảm rác nhựa trong gia đình không chỉ cứu đại dương mà còn trực tiếp bảo vệ gia đình bạn khỏi các chất gây rối loạn nội tiết như BPA, Phthalates.'
        ]
      },
      {
        id: 'ghd3-sec2',
        title: 'II. Lộ trình 10 bước giảm rác nhựa thần tốc',
        content: [
          '• Bước 1: Mang theo túi vải & túi lưới khi đi siêu thị/chợ truyền thống.',
          '• Bước 2: Luôn mang bình nước cá nhân khi ra khỏi nhà.',
          '• Bước 3: Từ chối ống hút nhựa & ly nhựa khi mua thức uống mang đi.',
          '• Bước 4: Thay màng bọc thực phẩm bằng màng bọc sáp ong (Beeswax wrap) hoặc nắp silicone.',
          '• Bước 5: Chuyển sang dùng xà bông tắm/gội dạng cục thay vì chai nhựa bơi lội trong nhà tắm.',
          '• Bước 6: Dùng bàn chải đánh răng tre phân hủy sinh học.',
          '• Bước 7: Mua sắm tại các cửa hàng Refill station (đem vỏ chai cũ đi đong chất tẩy rửa).',
          '• Bước 8: Dùng xơ mướp rửa chén tự nhiên thay cho miếng xốp nhựa nhân tạo.',
          '• Bước 9: Chọn mua thực phẩm tươi thay vì đồ đóng gói nhiều lớp nilon.',
          '• Bước 10: Tự làm các món ăn vặt tại nhà để giảm bao bì nhựa nilon bánh kẹo.'
        ]
      },
      {
        id: 'ghd3-sec3',
        title: 'III. So sánh chi phí & Tuổi thọ vật dụng',
        content: [
          'Nhiều người nghĩ mua đồ thay thế đắt đỏ, nhưng tính theo tuổi thọ lại cực kỳ tiết kiệm:',
          '• 1 Màng bọc sáp ong (150.000đ): Dùng được 1 năm -> Rẻ hơn 4 cuộn màng bọc nilon (200.000đ).',
          '• 1 Xơ mướp rửa chén (15.000đ): Phân hủy 100% trong đất -> Bằng giá miếng mút nhựa độc hại.'
        ]
      },
      {
        id: 'ghd3-sec4',
        title: 'IV. Giải đáp thắc mắc (FAQ) & Lời khuyên duy trì',
        content: [
          'Q: Làm sao để từ chối túi nilon ở chợ truyền thống khi người bán cứ tiện tay cho vào?',
          'A: Hãy xòe túi vải của bạn ra trước và nói vui vẻ với cô bán hàng: "Cháu mang sẵn túi rồi, cô cho trực tiếp vào đây giúp cháu nhé!".',
          'Checklist 10 bước giảm rác nhựa:',
          '[ ] Túi vải [ ] Bình nước [ ] Xà bông cục [ ] Xơ mướp [ ] Màng sáp ong [ ] Hộp bento [ ] Bàn chải tre [ ] Đút đũa cá nhân [ ] Bình refill [ ] Mua thực phẩm tươi.'
        ]
      }
    ],
    content: [
      'Lộ trình 10 bước thực tế giúp ngôi nhà của bạn dần cắt giảm đến 80% rác thải nhựa dùng một lần.',
      'Thay thế màng bọc nilon bằng màng sáp ong, dùng xơ mướp rửa chén và luôn mang bình nước cá nhân.',
      'Sống ít nhựa giúp tiết kiệm chi phí dài hạn và bảo vệ sức khỏe gia đình khỏi hóa chất độc hại.'
    ]
  },
  {
    id: 'ghd-4',
    title: 'Hướng dẫn tái sử dụng đồ dùng hằng ngày',
    slug: 'huong-dan-tai-su-dung-do-dung-hang-ngay',
    summary: 'Khám phá 20+ ý tưởng sáng tạo biến đồ cũ thành vật dụng hữu ích trong gia đình, nâng cao tuổi thọ sản phẩm và tiết kiệm chi phí sinh hoạt tối đa.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Phạm Hoàng Nam',
      role: 'Thiết kế Sản phẩm Đột phá Xanh',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Tái Sử Dụng', 'Upcycling', 'DIY Khéo Tay', 'Mẹo Gia Đình'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['Chai thủy tinh cũ', 'Áo phông cũ', 'Chậu nhựa hỏng', 'Kéo, keo dán'],
    keyTakeaways: [
      'Tái sử dụng (Reuse/Upcycle) giúp kéo dài vòng đời vật phẩm trước khi chúng biến thành rác thải.',
      'Khơi dậy tư duy sáng tạo nghệ thuật ngay trong chính các đồ vật bỏ đi.',
      'Tiết kiệm khoản tiền lớn mua sắm đồ trang trí nhà cửa và dụng cụ lưu trữ.'
    ],
    quote: {
      text: 'Không có gì bị vứt bỏ hoàn toàn nếu bạn nhìn nó bằng đôi mắt của một người sáng tạo.',
      author: 'Trạm Xanh DIY'
    },
    practicalTips: [
      'Rửa sạch chai thủy tinh đựng sốt cà chua/mứt để làm hũ đựng gia vị hạt khô tuyệt đẹp.',
      'Cắt áo phông cotton cũ thành những miếng giẻ lau bếp vô cùng thấm hút.',
      'Tận dụng vỏ hộp sữa giấy làm chậu ươm mầm cây con.'
    ],
    sections: [
      {
        id: 'ghd4-sec1',
        title: 'I. Ý nghĩa của hành động Tái sử dụng (Upcycling)',
        content: [
          'Trong chuỗi 5R (Refuse - Reduce - Reuse - Recycle - Rot), "Reuse" (Tái sử dụng) nằm ở vị trí ưu tiên hơn rất nhiều so với "Recycle" (Tái chế).',
          'Tái chế công nghiệp vẫn tiêu tốn rất nhiều năng lượng và điện nước để nấu chảy nhựa hay thủy tinh. Trong khi đó, việc tái sử dụng tại nhà tốn gần như 0 đồng năng lượng mà lại mang lại giá trị tức thì.'
        ]
      },
      {
        id: 'ghd4-sec2',
        title: 'II. 5 Nhóm đồ cũ dễ tái sử dụng nhất trong nhà',
        content: [
          '1. Chai lọ thủy tinh & Hũ mứt cũ:',
          '• Làm hũ cắm hoa phong cách Vintage.',
          '• Đựng hạt ngũ cốc, gia vị khô, trà thảo mộc.',
          '2. Quần áo & Khăn tắm cũ:',
          '• Cắt thành giẻ lau nhà siêu thấm.',
          '• Bện thành thảm chùi chân độc đáo.',
          '3. Bìa carton & Hộp giày:',
          '• Làm khay ngăn tủ quần áo gọn gàng.',
          '• Tự chế đồ chơi sáng tạo cho trẻ nhỏ.',
          '4. Bã cà phê & Vỏ cam quýt:',
          '• Làm túi thơm khử mùi tủ lạnh, tủ giày.',
          '• Đun làm nước lau sàn tự nhiên.',
          '5. Vỏ hộp nhựa & Chậu thủng:',
          '• Khoét lỗ đáy làm chậu trồng rau gia vị ban công.'
        ]
      },
      {
        id: 'ghd4-sec3',
        title: 'III. Hướng dẫn chi tiết dự án DIY: Biến chai thủy tinh thành lọ hoa nghệ thuật',
        content: [
          '• Bước 1: Ngâm chai thủy tinh trong nước ấm 15 phút để bóc sạch nhãn dán.',
          '• Bước 2: Dùng cồn lau sạch keo thừa trên bề mặt chai.',
          '• Bước 3: Dùng dây thừng đay (jute twine) quấn quanh thân chai hoặc sơn một lớp sơn xịt màu pastel mờ.',
          '• Bước 4: Cắm hoa khô hoặc nhánh trầu bà thủy sinh.'
        ]
      },
      {
        id: 'ghd4-sec4',
        title: 'IV. Checklist ý tưởng tái chế nhanh cho cuối tuần',
        content: [
          '✓ Biến 3 hũ thủy tinh cũ thành bộ hũ đựng gia vị bếp.',
          '✓ Cắt 2 chiếc áo phông cũ làm giẻ lau phòng bếp.',
          '✓ Tận dụng 5 vỏ hộp sữa làm chậu gieo mầm cây.'
        ]
      }
    ],
    content: [
      'Khám phá 20+ ý tưởng sáng tạo biến đồ cũ thành vật dụng hữu ích trong gia đình.',
      'Tái sử dụng kéo dài vòng đời vật phẩm, cắt giảm chi phí tiêu dùng và nâng cao tư duy sáng tạo.',
      'Biến hũ thủy tinh thành lọ hoa, áo cũ làm giẻ lau và vỏ hộp sữa làm chậu ươm mầm.'
    ]
  },
  {
    id: 'ghd-5',
    title: 'Cách tiết kiệm điện hiệu quả mà không ảnh hưởng sinh hoạt',
    slug: 'cach-tiet-kiem-dien-hieu-qua-ma-khong-anh-huong-sinh-hoat',
    summary: 'Tổng hợp các mẹo kỹ thuật và thói quen thông minh giúp cắt giảm đến 30% hóa đơn tiền điện hàng tháng cho gia đình mà vẫn giữ trọn sự tiện nghi.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Nguyễn Bích Ngọc',
      role: 'Chuyên gia Lối sống Bền vững',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '9 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1200&q=80',
    tags: ['Tiết Kiệm Điện', 'Năng Lượng Xanh', 'Mẹo Môi Trường', 'Chi Phí Sinh Hoạt'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['Thiết bị hẹn giờ', 'Bóng đèn LED', 'Băng keo dán khe cửa'],
    keyTakeaways: [
      'Phần lớn điện năng lãng phí đến từ "Dòng điện ma" (Standby power) của các thiết bị cắm điện liên tục.',
      'Cài đặt máy điều hòa ở nhiệt độ tối ưu 26 - 28°C kết hợp quạt gió giúp tiết kiệm 10% điện năng mỗi độ tăng lên.',
      'Vệ sinh định kỳ màng lọc máy lạnh và cuộn tản nhiệt tủ lạnh để duy trì hiệu suất năng lượng.'
    ],
    quote: {
      text: 'Năng lượng tiết kiệm được hôm nay chính là nguồn năng lượng sạch nhất cho tương lai.',
      author: 'Cẩm nang Tiết kiệm Năng lượng'
    },
    practicalTips: [
      'Rút phích cắm TV, sạc điện thoại và bếp từ khi không dùng đến.',
      'Thay toàn bộ bóng đèn sợi đốt/huỳnh quang cũ bằng bóng LED tiết kiệm điện.',
      'Tận dụng ánh sáng tự nhiên ban ngày bằng cách mở rèm cửa rộng.'
    ],
    sections: [
      {
        id: 'ghd5-sec1',
        title: 'I. Lý do tiết kiệm điện là hành động bảo vệ môi trường trực tiếp',
        content: [
          'Tại Việt Nam, hơn 50% sản lượng điện quốc gia vẫn đang được sản xuất từ các nhà máy nhiệt điện đốt than và khí đốt.',
          'Mỗi Kilowatt giờ (kWh) điện bạn tiết kiệm đồng nghĩa với việc giảm bớt 0.8kg khí thải CO2 xả vào khí quyển.',
          'Tiết kiệm điện vừa giúp "ví tiền" của bạn bớt gánh nặng vừa trực tiếp giảm áp lực lên biến đổi khí hậu.'
        ]
      },
      {
        id: 'ghd5-sec2',
        title: 'II. Mẹo tiết kiệm điện cho các thiết bị công suất lớn',
        content: [
          '1. Máy điều hòa (Máy lạnh):',
          '• Cài đặt nhiệt độ ban đêm từ 26 - 27°C, kết hợp quạt cây số nhẹ.',
          '• Rửa màng lọc bụi 2 tuần/lần.',
          '2. Tủ lạnh:',
          '• Không chất đồ ăn quá chật chội làm cản trở luồng khí lạnh.',
          '• Đặt tủ cách tường ít nhất 10cm để tản nhiệt tốt.',
          '3. Máy giặt & Bình nóng lạnh:',
          '• Chỉ giặt khi đủ tải quần áo.',
          '• Bật bình nóng lạnh 15 phút trước khi tắm rồi tắt hẳn phích cắm.'
        ]
      },
      {
        id: 'ghd5-sec3',
        title: 'III. Tiêu diệt "Dòng điện ma" (Phantom Load)',
        content: [
          'Bạn có biết: Dù tắt TV bằng điều khiển từ xa, TV vẫn tiêu thụ điện ngầm? Cục sạc điện thoại ghim sẵn trên ổ cắm cũng liên tục ngốn điện.',
          'Giải pháp: Dùng ổ cắm nối có công tắc bật/tắt tổng. Khi ra khỏi nhà, chỉ cần ngắt 1 công tắc duy nhất.'
        ]
      },
      {
        id: 'ghd5-sec4',
        title: 'IV. Checklist kiểm tra an toàn điện gia đình',
        content: [
          '✓ Đã rút sạc điện thoại sau khi sạc xong.',
          '✓ Máy lạnh để mức 26°C có hẹn giờ tắt đêm.',
          '✓ Toàn bộ hệ thống chiếu sáng dùng đèn LED.',
          '✓ Tắt bình nóng lạnh trước khi bước vào phòng tắm.'
        ]
      }
    ],
    content: [
      'Tổng hợp các mẹo kỹ thuật và thói quen thông minh giúp cắt giảm 30% hóa đơn tiền điện.',
      'Tiết kiệm điện giúp giảm phát thải khí CO2 từ nhà máy nhiệt điện than.',
      'Cài đặt máy lạnh 26°C, ngắt dòng điện ma và sử dụng đèn LED là 3 việc cần làm ngay.'
    ]
  },
  {
    id: 'ghd-6',
    title: 'Hướng dẫn tiết kiệm nước mỗi ngày',
    slug: 'huong-dan-tiet-kiem-nuoc-moi-ngay',
    summary: 'Cẩm nang quản lý và sử dụng tài nguyên nước thông minh trong sinh hoạt gia đình, phòng tránh lãng phí và bảo vệ nguồn nước sạch quý giá.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Trần Thanh Mai',
      role: 'Chuyên gia Thực hành Lối sống Bền vững',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '7 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1200&q=80',
    tags: ['Tiết Kiệm Nước', 'Bảo Vệ Nguồn Nước', 'Sống Xanh', 'Mẹo Sinh Hoạt'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['Đầu vòi tăng áp', 'Xô hứng nước', 'Chai nhựa đặt thùng bồn cầu'],
    keyTakeaways: [
      'Chỉ 1% lượng nước trên Trái Đất là nước ngọt có thể sử dụng cho con người.',
      'Khắc phục ngay các điểm rò rỉ nước nhỏ trong nhà tắm vì chúng có thể lãng phí hàng trăm lít nước mỗi tháng.',
      'Tái sử dụng nước rửa rau củ để tưới cây và dội rửa sân vườn.'
    ],
    quote: {
      text: 'Chúng ta chỉ biết giá trị của nước khi giếng đã cạn khô.',
      author: 'Benjamin Franklin'
    },
    practicalTips: [
      'Tắt vòi nước trong lúc đánh răng hoặc xoa xà phòng rửa tay.',
      'Đặt một chai nhựa đầy nước vào thùng chứa của bồn cầu để giảm lượng xả mỗi lần.',
      'Lắp đầu vòi sục khí (aerator) để giảm lưu lượng nước xả ra mà vẫn đảm bảo áp lực mạnh.'
    ],
    sections: [
      {
        id: 'ghd6-sec1',
        title: 'I. Bức tranh suy giảm nguồn nước sạch ngọt',
        content: [
          'Nhiều người lầm tưởng nước là tài nguyên vô tận. Tuy nhiên, biến đổi khí hậu và ô nhiễm nguồn nước sông hồ đang đẩy hàng triệu người vào nguy cơ thiếu nước sạch.',
          'Mỗi thói quen xả nước lãng phí khi rửa bát hay tắm rửa đều đang bào mòn nguồn tài nguyên vô giá này.'
        ]
      },
      {
        id: 'ghd6-sec2',
        title: 'II. Mẹo tiết kiệm nước từng khu vực trong nhà',
        content: [
          '1. Trong Nhà Tắm:',
          '• Rút ngắn thời gian tắm tắm dưới vòi hoa sen xuống dưới 5 phút.',
          '• Tắt vòi nước khi đang gội đầu hoặc đánh răng.',
          '2. Trong Căn Bếp:',
          '• Hứng nước vào chậu để rửa rau thay vì xả xả trực tiếp dưới vòi.',
          '• Tái sử dụng nước vo gạo, nước rửa rau để tưới cây cảnh.',
          '3. Sân Vườn & Giặt Giũ:',
          '• Tưới cây vào buổi sáng sớm hoặc chiều mát để tránh bốc hơi nước.',
          '• Gom đủ quần áo mới bật máy giặt.'
        ]
      },
      {
        id: 'ghd6-sec3',
        title: 'III. Phát hiện & Xử lý rò rỉ nước ẩn',
        content: [
          'Cách kiểm tra rò rỉ bồn cầu: Nhỏ vài giọt màu thực phẩm vào thùng chứa bồn cầu. Nếu sau 15 phút nước trong lòng bồn cầu đổi màu mà chưa xả, bồn cầu nhà bạn đang bị rò rỉ!'
        ]
      },
      {
        id: 'ghd6-sec4',
        title: 'IV. Checklist tiết kiệm nước hàng ngày',
        content: [
          '✓ Vòi nước tắt chặt hoàn toàn sau khi dùng.',
          '✓ Nước rửa rau được giữ lại tưới cây ban công.',
          '✓ Không xả rác hay giấy vệ sinh vào bồn cầu gây tắc nghẽn.'
        ]
      }
    ],
    content: [
      'Cẩm nang quản lý và sử dụng tài nguyên nước thông minh trong sinh hoạt gia đình.',
      'Tắt vòi nước khi đánh răng, hứng nước rửa rau tưới cây và kiểm tra rò rỉ bồn cầu.',
      'Bảo vệ nguồn nước ngọt giúp đảm bảo an ninh nguồn nước cho thế hệ tương lai.'
    ]
  },
  {
    id: 'ghd-7',
    title: 'Cách xây dựng căn bếp xanh thân thiện với môi trường',
    slug: 'cach-xay-dung-can-bep-xanh-than-thien-voi-moi-truong',
    summary: 'Biến không gian nấu nướng của gia đình thành căn bếp xanh chuẩn mực: Không rác thải nhựa, tiết kiệm năng lượng và tràn ngập thực phẩm lành mạnh.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Lê Minh Hương',
      role: 'Tác giả Sách Lối Sống Tối Giản',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '9 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=1200&q=80',
    tags: ['Bếp Xanh', 'Zero Waste Kitchen', 'Nấu Ăn Bền Vững', 'Mẹo Nội Trợ'],
    difficultyLevel: 'Trung bình',
    materialsNeeded: ['Hộp thủy tinh/Inox', 'Nước rửa bát sinh học', 'Xơ mướp', 'Thau ủ compost mini'],
    keyTakeaways: [
      'Căn bếp là nguồn phát sinh rác thải nhựa và rác hữu cơ lớn nhất trong toàn bộ ngôi nhà.',
      'Chuyển đổi sang đồ dùng chế biến bằng gốm, thủy tinh, inox giúp tránh phơi nhiễm hóa chất.',
      'Tự sản xuất dung dịch rửa bát sinh học từ vỏ cam quýt giúp bảo vệ nguồn nước thải.'
    ],
    quote: {
      text: 'Một căn bếp xanh là trái tim ấm áp của một ngôi nhà bền vững.',
      author: 'Trạm Xanh Kitchen'
    },
    practicalTips: [
      'Thay thế miếng mút rửa bát nhựa bằng miếng xơ mướp khô tự nhiên.',
      'Dùng hộp thủy tinh chịu nhiệt để bảo quản đồ ăn trong tủ lạnh thay túi nilon.',
      'Nấu ăn vừa đủ khẩu phần để tránh lãng phí thức ăn thừa.'
    ],
    sections: [
      {
        id: 'ghd7-sec1',
        title: 'I. Khái niệm Căn Bếp Xanh (Eco-Kitchen)',
        content: [
          'Căn bếp xanh không chỉ là nơi nấu ăn mà là trung tâm tuần hoàn năng lượng của ngôi nhà.',
          'Tại đây, nguyên liệu thực phẩm tươi ngon được ưu tiên, rác thải nhựa bị loại bỏ và phần thừa sinh học được trả lại cho đất mẹ.'
        ]
      },
      {
        id: 'ghd7-sec2',
        title: 'II. 5 Trụ cột nâng cấp căn bếp xanh',
        content: [
          '1. Dụng cụ lưu trữ không nhựa: Chuyển sang hộp thủy tinh, hũ gốm và màng bọc sáp ong.',
          '2. Chất tẩy rửa sinh học: Dùng Eco-Enzyme lên men từ vỏ dứa/cam quýt.',
          '3. Dụng cụ vệ sinh tự nhiên: Xơ mướp, bàn chải gội dừa, khăn vải xô cotton.',
          '4. Thiết bị tiết kiệm điện: Dùng nồi áp suất, bếp từ hiệu suất cao.',
          '5. Xử lý rác bếp khép kín: Thùng rác ủ compost mini góc bếp.'
        ]
      },
      {
        id: 'ghd7-sec3',
        title: 'III. Công thức tự làm nước rửa bát sinh học từ vỏ cam dứa',
        content: [
          '• Nguyên liệu: 3 phần vỏ cam/dứa + 1 phần đường đen + 10 phần nước sạch.',
          '• Thực hiện: Cho tất cả vào bình nhựa, đậy nắp ủ trong 3 tháng. Thu được dung dịch Eco-Enzyme tẩy rửa thơm mát, an toàn da tay.'
        ]
      },
      {
        id: 'ghd7-sec4',
        title: 'IV. Checklist căn bếp xanh cho bà nội trợ',
        content: [
          '✓ Không túi nilon trong tủ lạnh.',
          '✓ Dùng xơ mướp rửa chén.',
          '✓ Nước rửa bát sinh học lành tính.',
          '✓ Rác hữu cơ được gom riêng làm phân bón.'
        ]
      }
    ],
    content: [
      'Biến không gian nấu nướng của gia đình thành căn bếp xanh chuẩn mực.',
      'Loại bỏ túi nilon tủ lạnh, thay mút rửa bát bằng xơ mướp và tự làm nước rửa chén Eco-Enzyme.',
      'Căn bếp xanh giúp bảo vệ sức khỏe cả gia đình khỏi chất độc nhựa.'
    ]
  },
  {
    id: 'ghd-8',
    title: 'Mẹo bảo quản thực phẩm để giảm lãng phí',
    slug: 'meo-bao-quan-thuc-pham-de-giam-lang-phi',
    summary: 'Bí quyết bảo quản rau củ, thịt cá và đồ khô khoa học giúp kéo dài độ tươi ngon gấp 3 lần, tiết kiệm chi phí mua sắm và đẩy lùi vấn nạn rác thải thực phẩm.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Nguyễn Văn An',
      role: 'Kỹ sư Quản lý Môi trường',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
    tags: ['Bảo Quản Thực Phẩm', 'Giảm Lãng Phí', 'Mẹo Tủ Lạnh', 'Tiết Kiệm Tiền'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['Hộp bảo quản thực phẩm', 'Giấy thấm dầu/khăn vải', 'Nhãn ghi ngày'],
    keyTakeaways: [
      'Hơn 1/3 lượng thực phẩm sản xuất ra trên toàn cầu bị lãng phí, phát sinh 8% khí nhà kính.',
      'Sắp xếp tủ lạnh theo quy tắc FIFO (First In, First Out - Mua trước dùng trước).',
      'Độ ẩm là kẻ thù số 1 làm rau củ mau úa hỏng: Hãy giữ rau khô ráo trước khi cho vào tủ.'
    ],
    quote: {
      text: 'Trân trọng từng búp rau, hạt cơm là trân trọng công sức của người nông dân và tài nguyên đất mẹ.',
      author: 'Trạm Xanh Food Science'
    },
    practicalTips: [
      'Bọc gốc rau xanh bằng khăn giấy hoặc khăn vải ẩm để giữ độ tươi nguyên cả tuần.',
      'Không để chuối, cà chua và táo cạnh các loại rau khác vì chúng phát ra khí Ethylene làm mau chín hỏng.',
      'Cấp đông thịt cá chia nhỏ thành từng phần vừa đủ 1 bữa ăn.'
    ],
    sections: [
      {
        id: 'ghd8-sec1',
        title: 'I. Tác hại sinh thái nghiêm trọng của rác thải thực phẩm',
        content: [
          'Thức ăn thừa bị vứt ra bãi rác sẽ phân hủy trong điều kiện yếm khí, tạo ra khí Metan (CH4) - loại khí nhà kính có khả năng gây biến đổi khí hậu mạnh gấp 28 lần khí CO2.',
          'Học cách bảo quản thực phẩm đúng cách là hành động đơn giản nhất để cắt giảm rác thải thực phẩm ngay tại bếp nhà.'
        ]
      },
      {
        id: 'ghd8-sec2',
        title: 'II. Hướng dẫn bảo quản từng nhóm thực phẩm',
        content: [
          '1. Rau lá xanh (Xà lách, cải, rau muống):',
          '• Không rửa rau trước khi cất tủ lạnh (trừ khi làm khô tuyệt đối).',
          '• Lót 1 lớp khăn giấy khô vào đáy hộp để hút ẩm.',
          '2. Củ quả (Khoai tây, hành tây, tỏi):',
          '• Bảo quản ở nơi khô thoáng, tránh ánh nắng trực tiếp.',
          '• Không để khoai tây chung với hành tây.',
          '3. Mẹo dán nhãn tủ lạnh:',
          '• Dán nhãn ngày mua lên từng hộp đồ ăn chín để dùng đúng hạn.'
        ]
      },
      {
        id: 'ghd8-sec3',
        title: 'III. Checklist bảo quản thực phẩm tuần này',
        content: [
          '✓ Tủ lạnh được dọn dẹp và phân loại mỗi cuối tuần.',
          '✓ Đồ ăn thừa được cấp đông ngay sau khi nguội.',
          '✓ Mua sắm có kế hoạch thực đơn theo ngày.'
        ]
      }
    ],
    content: [
      'Bí quyết bảo quản rau củ, thịt cá và đồ khô khoa học giúp kéo dài độ tươi ngon gấp 3 lần.',
      'Thực phẩm lãng phí tạo ra khí Metan gây biến đổi khí hậu nghiêm trọng.',
      'Sắp xếp tủ lạnh FIFO và giữ rau khô ráo giúp giảm lãng phí thức ăn tối đa.'
    ]
  },
  {
    id: 'ghd-9',
    title: 'Hướng dẫn trồng cây trong nhà cho người mới bắt đầu',
    slug: 'huong-dan-trong-cay-trong-nha-cho-nguoi-moi-bat-dau',
    summary: 'Cẩm nang chọn giống, chuẩn bị đất trồng và kỹ thuật chăm sóc các loại cây cảnh lọc không khí cực kỳ dễ sống cho không gian sống và làm việc.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Phạm Hoàng Nam',
      role: 'Thiết kế Sản phẩm Đột phá Xanh',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '9 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=1200&q=80',
    tags: ['Trồng Cây Trong Nhà', 'Cây Lọc Không Khí', 'Không Gian Xanh', 'Chăm Cây Đơn Giản'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['Chậu cây có lỗ thoát nước', 'Đất thịt trộn xơ dừa', 'Cây giống (Trầu bà/Lưỡi hổ)', 'Bình xịt nước'],
    keyTakeaways: [
      'Cây xanh trong nhà giúp thanh lọc bụi mịn, hấp thụ độc tố Formaldehyde và tăng độ ẩm không khí.',
      'Nguyên nhân khiến cây chết nhiều nhất là do "Tưới quá nhiều nước" gây thối rễ.',
      'Chọn các loài cây dễ chăm sóc như Trầu bà, Lưỡi hổ, Lan ý, Kim tiền cho người mới bắt đầu.'
    ],
    quote: {
      text: 'Trồng một cái cây là bạn đang gieo một niềm hy vọng xanh cho ngày mai.',
      author: 'Trạm Xanh Green Living'
    },
    practicalTips: [
      'Kiểm tra độ ẩm đất bằng cách chọc ngón tay sâu 2cm trước khi quyết định tưới.',
      'Lau sạch bụi trên lá cây 1 tuần/lần bằng khăn ẩm để cây quang hợp tốt.',
      'Đảm bảo đáy chậu luôn có lỗ thoát nước tốt.'
    ],
    sections: [
      {
        id: 'ghd9-sec1',
        title: 'I. Lợi ích sức khỏe của cây xanh trong nhà',
        content: [
          'Nghiên cứu Clean Air Study của NASA chỉ ra rằng một số loài cây nội thất có khả năng loại bỏ đến 87% chất ô nhiễm không khí trong vòng 24 giờ.',
          'Màu xanh lá cây còn giúp giảm hormone căng thẳng Cortisol, cải thiện khả năng tập trung khi làm việc.'
        ]
      },
      {
        id: 'ghd9-sec2',
        title: 'II. Top 5 cây nội thất "Bất tử" dễ sống nhất',
        content: [
          '1. Cây Trầu Bà (Pothos): Sống tốt cả trong đất lẫn nước thủy sinh, chịu bóng râm tuyệt vời.',
          '2. Cây Lưỡi Hổ (Sansevieria): Nhả khí Oxy vào ban đêm, lọc bụi mịn và cực kỳ chịu hạn.',
          '3. Cây Kim Tiền (Zamioculcas): Lá xanh bóng mượt, chỉ cần tưới 2 tuần/lần.',
          '4. Cây Lan Ý (Peace Lily): Lọc độc tố VOCs tốt, nở hoa trắng thanh khiết.',
          '5. Cây Nhện (Spider Plant): Nhân giống dễ dàng, an toàn cho thú cưng.'
        ]
      },
      {
        id: 'ghd9-sec3',
        title: 'III. Quy trình 4 bước trồng cây cho người mới',
        content: [
          '• Bước 1: Chọn chậu phù hợp có lỗ thoát nước dưới đáy.',
          '• Bước 2: Trộn giá thể đất tơi xốp (50% đất thịt + 30% xơ dừa/trấu + 20% phân trùn hạ).',
          '• Bước 3: Đặt cây vào giữa chậu, nén nhẹ đất xung quanh gốc.',
          '• Bước 4: Tưới đẫm nước lần đầu tiên và đặt ở nơi có ánh sáng tán xạ nhẹ.'
        ]
      },
      {
        id: 'ghd9-sec4',
        title: 'IV. Checklist chăm sóc cây trong nhà',
        content: [
          '✓ Đất khô mới tưới nước.',
          '✓ Lá được lau sạch bụi định kỳ.',
          '✓ Xoay chậu cây 180 độ mỗi tuần để cây phát triển cân đối.'
        ]
      }
    ],
    content: [
      'Cẩm nang chọn giống và kỹ thuật chăm sóc các loại cây cảnh lọc không khí cực kỳ dễ sống.',
      'Cây xanh giúp thanh lọc bụi mịn, hấp thụ độc tố và cải thiện tâm trạng.',
      'Bắt đầu với Trầu bà hoặc Lưỡi hổ và lưu ý quy tắc: Đất khô mới tưới.'
    ]
  },
  {
    id: 'ghd-10',
    title: 'Cách chăm sóc cây xanh đơn giản',
    slug: 'cach-cham-soc-cay-xanh-don-gian',
    summary: 'Giải mã các tín hiệu báo động của cây trồng (vàng lá, rủ lá, cháy mép) và thiết lập lịch trình chăm sóc cây xanh tối giản cho người bận rộn.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Trần Thanh Mai',
      role: 'Chuyên gia Thực hành Lối sống Bền vững',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '23 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Chăm Sóc Cây', 'Mẹo Trồng Cây', 'Cây Cảnh Ban Công', 'Bảo Vệ Cây'],
    difficultyLevel: 'Dễ làm',
    materialsNeeded: ['Phân trùn quế/Phân vi sinh', 'Kéo tỉa cành', 'Nước vôi trong/Dầu neem'],
    keyTakeaways: [
      'Hiểu rõ nhu cầu về ánh sáng, nước và phân bón của từng loại cây.',
      'Đọc vị sức khỏe cây qua lá: Lá vàng rủ = thừa nước; Lá nhăn héo = thiếu nước; Mép lá cháy = nắng gắt hoặc dư phân.',
      'Bón phân hữu cơ định kỳ 1 tháng/lần vào mùa tăng trưởng.'
    ],
    quote: {
      text: 'Chăm sóc cây xanh chính là học cách kiên nhẫn và lắng nghe nhịp điệu của tự nhiên.',
      author: 'Trạm Xanh Botany'
    },
    practicalTips: [
      'Bón bã cà phê phơi khô hoặc vỏ trứng xay mịn quanh gốc cây để bổ sung Nitơ và Canxi tự nhiên.',
      'Phun dung dịch dầu Neem pha loãng để phòng trừ rệp sáp an toàn không hóa chất.',
      'Thường xuyên cắt tỉa lá vàng, lá bệnh để cây tập trung dinh dưỡng nuôi mầm mới.'
    ],
    sections: [
      {
        id: 'ghd10-sec1',
        title: 'I. Tầm quan trọng của việc hiểu ngôn ngữ của cây',
        content: [
          'Cây trồng không thể nói chuyện, nhưng chúng liên tục gửi tín hiệu qua màu sắc của lá, độ cứng của thân và trạng thái của đất.',
          'Học cách đọc vị cây giúp bạn dễ dàng cấp cứu kịp thời trước khi cây bị suy kiệt.'
        ]
      },
      {
        id: 'ghd10-sec2',
        title: 'II. Giải mã 4 bệnh phổ biến ở cây cảnh gia đình',
        content: [
          '1. Lá bị vàng mềm & Rụng loạt:',
          '• Nguyên nhân: Thừa nước làm thối rễ.',
          '• Khắc phục: Ngừng tưới ngay, thông lỗ thoát nước chậu, đem cây ra nơi thoáng gió.',
          '2. Mép lá bị khô cháy nâu:',
          '• Nguyên nhân: Độ ẩm không khí quá thấp hoặc chát nắng.',
          '• Khắc phục: Di chuyển cây vào chỗ mát, xịt phun sương quanh lá.',
          '3. Cây bị vươn dài ngầy ngật, lá nhạt màu:',
          '• Nguyên nhân: Thiếu ánh sáng nghiêm trọng.',
          '• Khắc phục: Chuyển cây gần cửa sổ hoặc ban công.',
          '4. Rệp sáp trắng bám dưới mặt lá:',
          '• Khắc phục: Dùng bông thấm cồn 70 độ lau sạch hoặc xịt nước tỏi ớt.'
        ]
      },
      {
        id: 'ghd10-sec3',
        title: 'III. Lịch trình chăm sóc cây tối giản trong tuần',
        content: [
          '• Thứ 2: Kiểm tra độ ẩm đất toàn bộ chậu cây.',
          '• Thứ 4: Phun sương tạo độ ẩm cho cây ưa ẩm.',
          '• Thứ 7: Lau bụi lá & tỉa lá khô cằn.'
        ]
      },
      {
        id: 'ghd10-sec4',
        title: 'IV. Checklist kiểm tra sức khỏe cây xanh',
        content: [
          '✓ Đất thoát nước tốt.',
          '✓ Mặt lá sạch bụi.',
          '✓ Không có dấu hiệu rệp sáp.',
          '✓ Cây ra mầm non khỏe mạnh.'
        ]
      }
    ],
    content: [
      'Giải mã các tín hiệu báo động của cây trồng và thiết lập lịch trình chăm sóc tối giản.',
      'Đọc vị ngôn ngữ của lá: Vàng mềm do thừa nước, khô cháy do nắng gắt.',
      'Sử dụng phân hữu cơ tự nhiên và dầu Neem phòng trừ sâu bệnh an toàn.'
    ]
  }
];
