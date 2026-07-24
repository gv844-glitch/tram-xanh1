import { Article } from '../types';
import { SONG_KHOE_ARTICLES_PART1 } from './songKhoeArticlesPart1';
import { SONG_KHOE_ARTICLES_PART2 } from './songKhoeArticlesPart2';
import { LOI_SONG_XANH_ARTICLES_PART1 } from './loiSongXanhArticlesPart1';
import { LOI_SONG_XANH_ARTICLES_PART2 } from './loiSongXanhArticlesPart2';
import { THIEN_NHIEN_ARTICLES_PART1 } from './thienNhienArticlesPart1';
import { THIEN_NHIEN_ARTICLES_PART2 } from './thienNhienArticlesPart2';
import { KHOA_HOC_MOI_TRUONG_ARTICLES_PART1 } from './khoaHocMoiTruongArticlesPart1';
import { KHOA_HOC_MOI_TRUONG_ARTICLES_PART2 } from './khoaHocMoiTruongArticlesPart2';
import { GOC_HUONG_DAN_ARTICLES_PART1 } from './gocHuongDanArticlesPart1';
import { GOC_HUONG_DAN_ARTICLES_PART2 } from './gocHuongDanArticlesPart2';

export const ARTICLES: Article[] = [
  ...GOC_HUONG_DAN_ARTICLES_PART1,
  ...GOC_HUONG_DAN_ARTICLES_PART2,
  ...LOI_SONG_XANH_ARTICLES_PART1,
  ...LOI_SONG_XANH_ARTICLES_PART2,
  ...SONG_KHOE_ARTICLES_PART1,
  ...SONG_KHOE_ARTICLES_PART2,
  ...THIEN_NHIEN_ARTICLES_PART1,
  ...THIEN_NHIEN_ARTICLES_PART2,
  ...KHOA_HOC_MOI_TRUONG_ARTICLES_PART1,
  ...KHOA_HOC_MOI_TRUONG_ARTICLES_PART2,
  {
    id: 'bai-1',
    title: 'Cẩm nang sống tối giản & không rác thải cho gia đình Việt hiện đại',
    slug: 'cam-nang-song-toi-gian-khong-rac-thai',
    summary: 'Chuyển đổi sang lối sống ít rác thải không hề phức tạp hay tốn kém. Bắt đầu từ những thay đổi nhỏ trong gian bếp và thói quen mua sắm hàng ngày.',
    category: 'loi-song-xanh',
    categoryName: 'Lối Sống Xanh',
    author: {
      name: 'Nguyễn Bích Ngọc',
      role: 'Chuyên gia Lối sống Bền vững',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '22 Tháng 7, 2026',
    readTime: '6 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    tags: ['Sống Tối Giản', 'Zero Waste', 'Tái Sử Dụng', 'Mẹo Gia Đình'],
    isFeatured: true,
    isLatest: true,
    keyTakeaways: [
      'Mang theo túi vải và hộp đựng cá nhân khi đi chợ hoặc siêu thị.',
      'Ưu tiên sản phẩm có bao bì phân hủy sinh học hoặc không bao bì.',
      'Tái chế phần thừa thực phẩm thành phân bón compost cho cây trồng tại nhà.'
    ],
    quote: {
      text: 'Chúng ta không cần một vài người làm Zero Waste một cách hoàn hảo. Chúng ta cần hàng triệu người làm Zero Waste một cách không hoàn hảo.',
      author: 'Anne-Marie Bonneau'
    },
    practicalTips: [
      'Chuẩn bị bộ dụng cụ xanh cá nhân (bình nước, ống hút inox, hộp bento) luôn sẵn trong ba lô.',
      'Mua sắm theo danh sách cố định để tránh mua thừa thực phẩm gây lãng phí.',
      'Ưu tiên mua sắm ở các cửa hàng đong đếm (refill station) nội địa.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Khởi đầu hành trình Zero Waste',
        content: [
          'Lối sống Zero Waste (không rác thải) không đòi hỏi bạn phải hoàn hảo ngay từ ngày đầu tiên. Đó là một hành trình liên tục học cách cân nhắc trước mỗi quyết định tiêu dùng, giảm bớt những thứ không cần thiết và tôn trọng nguồn tài nguyên tự nhiên.',
          'Tại các đô thị lớn ở Việt Nam, khối lượng rác thải sinh hoạt trung bình mỗi người xả ra dao động từ 0.8 đến 1.2 kg mỗi ngày, trong đó túi nilon và đồ nhựa dùng một lần chiếm tỷ lệ đáng ngại. Để thay đổi điều này, căn bếp chính là nơi lý tưởng nhất để bắt đầu.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Nguyên tắc 5R ứng dụng vào đời sống',
        content: [
          'Bước đầu tiên là thực hiện nguyên tắc 5R: Refuse (Từ chối đồ nhựa dùng một lần), Reduce (Tiết giảm tiêu dùng), Reuse (Tái sử dụng), Recycle (Tái chế) và Rot (Ủ phân hữu cơ). Thay vì mua nước đóng chai nhựa, hãy mang theo bình giữ nhiệt cá nhân. Thay vì nhận vô số túi nilon đi chợ, hãy chuẩn bị sẵn 2-3 chiếc túi vải canvas bền chắc.',
          'Khi mua hàng thực phẩm tươi sống, việc trao đổi thân thiện với tiểu thương đi chợ để dùng hộp nhựa Lock&Lock cá nhân đựng thịt cá vừa giữ an toàn vệ sinh, vừa ngăn hàng ngàn túi nilon bị thải bỏ chỉ sau vài phút vận chuyển.'
        ]
      },
      {
        id: 'sec-3',
        title: 'III. Phân loại rác tại nguồn & Khép kín vòng đời',
        content: [
          'Bên cạnh đó, việc phân loại rác tại nguồn ngay từ gian bếp gia đình giúp giảm áp lực đáng kể cho các bãi tập kết rác địa phương. Rác hữu cơ như vỏ hoa quả, rau củ có thể dễ dàng chuyển hóa thành dưỡng chất cho cây trồng thông qua các mô hình thùng ủ đơn giản.',
          'Mỗi hành động nhỏ khi cộng hưởng cùng cộng đồng sẽ tạo nên làn sóng chuyển dịch xanh tích cực, bảo vệ môi trường cho các thế hệ tương lai.'
        ]
      }
    ],
    content: [
      'Lối sống Zero Waste (không rác thải) không đòi hỏi bạn phải hoàn hảo ngay từ ngày đầu tiên. Đó là một hành trình liên tục học cách cân nhắc trước mỗi quyết định tiêu dùng, giảm bớt những thứ không cần thiết và tôn trọng nguồn tài nguyên tự nhiên.',
      'Tại các đô thị lớn ở Việt Nam, khối lượng rác thải sinh hoạt trung bình mỗi người xả ra dao động từ 0.8 đến 1.2 kg mỗi ngày, trong đó túi nilon và đồ nhựa dùng một lần chiếm tỷ lệ đáng ngại. Để thay đổi điều này, căn bếp chính là nơi lý tưởng nhất để bắt đầu.',
      'Bước đầu tiên là thực hiện nguyên tắc 5R: Refuse (Từ chối đồ nhựa dùng một lần), Reduce (Tiết giảm tiêu dùng), Reuse (Tái sử dụng), Recycle (Tái chế) và Rot (Ủ phân hữu cơ). Thay vì mua nước đóng chai nhựa, hãy mang theo bình giữ nhiệt cá nhân. Thay vì nhận vô số túi nilon đi chợ, hãy chuẩn bị sẵn 2-3 chiếc túi vải canvas bền chắc.',
      'Bên cạnh đó, việc phân loại rác tại nguồn ngay từ gian bếp gia đình giúp giảm áp lực đáng kể cho các bãi tập kết rác địa phương. Rác hữu cơ như vỏ hoa quả, rau củ có thể dễ dàng chuyển hóa thành dưỡng chất cho cây trồng thông qua các mô hình thùng ủ đơn giản.'
    ]
  },
  {
    id: 'bai-2',
    title: '5 Loại thảo mộc vườn nhà giúp thanh lọc tâm trí và tăng cường đề kháng',
    slug: '5-loai-thao-moc-vuon-nha-thanh-loc-tam-tri',
    summary: 'Sở hữu một góc vườn nhỏ với tía tô, húng chanh, sả, đinh lăng và bạc hà không chỉ cung cấp gia vị tươi sạch mà còn mang lại liệu pháp thư giãn tinh thần tuyệt vời.',
    category: 'song-khoe',
    categoryName: 'Sống Khỏe',
    author: {
      name: 'Lê Hoàng Nam',
      role: 'Bác sĩ Y học Cổ truyền',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '20 Tháng 7, 2026',
    readTime: '5 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=1200&q=80',
    tags: ['Thảo Mộc', 'Sức Khỏe', 'Trồng Cây Ban Công', 'Thanh Lọc'],
    isFeatured: true,
    isLatest: true,
    keyTakeaways: [
      'Sả và bạc hà chứa nhiều tinh dầu giúp giảm căng thẳng thần kinh.',
      'Húng chanh và tía tô hỗ trợ đường hô hấp rất hiệu quả vào mùa lạnh.',
      'Việc chăm sóc cây thảo mộc hằng ngày là một hình thức thiền định thư thái.'
    ],
    quote: {
      text: 'Thuốc Nam chữa bệnh người Nam. Thiên nhiên xung quanh chúng ta luôn ẩn chứa những phương thuốc diệu kỳ nhất.',
      author: 'Thiền sư Tuệ Tĩnh'
    },
    practicalTips: [
      'Uống trà sả gừng ấm mỗi sáng để làm ấm dạ dày và tỉnh táo đầu óc.',
      'Sử dụng lá tía tô đun nước xông mặt giải cảm tự nhiên.',
      'Vò nhẹ lá bạc hà tươi hít hà khi cần tập trung làm việc.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Gia trị y học cổ truyền trong vườn nhà',
        content: [
          'Trong văn hóa Việt Nam, vườn thuốc nam ngay cạnh nhà là nét đẹp y học cổ truyền vô cùng quý giá. Trong nhịp sống hối hả ngày nay, việc dành ra một góc nhỏ ban công hay bên cửa sổ để trồng vài chậu thảo mộc đem lại lợi ích sức khỏe bất ngờ.',
          'Không chỉ cung cấp hương vị tươi ngon cho các bữa ăn, tinh dầu thảo mộc còn tác động trực tiếp lên hệ thần kinh thông qua khứu giác, kích thích cơ thể tiết ra hormone serotonin giúp giải tỏa lo âu.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Khám phá 5 loại thảo mộc cốt lõi',
        content: [
          'Cây Sả không chỉ là gia vị quen thuộc mà tinh dầu citral trong sả còn có tác dụng kháng khuẩn, xua đuổi muỗi và giải tỏa lo âu. Một tách trà sả gừng ấm nóng vào buổi sáng giúp kích thích hệ tiêu hóa và làm bừng tỉnh năng lượng tích cực.',
          'Tía tô giàu chất chống oxy hóa và axit rosmarinic giúp chống viêm. Khi kết hợp cùng húng chanh - loài cây chứa hoạt chất cavacrol tự nhiên - bạn đã có trong tay liều thuốc dịu nhẹ bảo vệ cổ họng trước những thay đổi thời tiết đột ngột.',
          'Đinh lăng được ví như "nhân sâm của người nghèo" giúp bổ khí huyết, trong khi bạc hà tươi mát làm dịu bớt cái nóng oi ả ngày hè.'
        ]
      },
      {
        id: 'sec-3',
        title: 'III. Liệu pháp "Làm vườn Thiền định"',
        content: [
          'Không chỉ dừng lại ở giá trị dược liệu, hành trình quan sát lá cây xanh tươi mỗi ngày, chạm tay vào hương thơm tự nhiên là liệu pháp "tắm rừng" thu nhỏ giúp chữa lành những căng thẳng đô thị.'
        ]
      }
    ],
    content: [
      'Trong văn hóa Việt Nam, vườn thuốc nam ngay cạnh nhà là nét đẹp y học cổ truyền vô cùng quý giá. Trong nhịp sống hối hả ngày nay, việc dành ra một góc nhỏ ban công hay bên cửa sổ để trồng vài chậu thảo mộc đem lại lợi ích sức khỏe bất ngờ.',
      'Cây Sả không chỉ là gia vị quen thuộc mà tinh dầu citral trong sả còn có tác dụng kháng khuẩn, xua đuổi muỗi và giải tỏa lo âu. Một tách trà sả gừng ấm nóng vào buổi sáng giúp kích thích hệ tiêu hóa và làm bừng tỉnh năng lượng tích cực.',
      'Tía tô giàu chất chống oxy hóa và axit rosmarinic giúp chống viêm. Khi kết hợp cùng húng chanh - loài cây chứa hoạt chất cavacrol tự nhiên - bạn đã có trong tay liều thuốc dịu nhẹ bảo vệ cổ họng trước những thay đổi thời tiết đột ngột.',
      'Không chỉ dừng lại ở giá trị dược liệu, hành trình quan sát lá cây xanh tươi mỗi ngày, chạm tay vào hương thơm tự nhiên là liệu pháp "tắm rừng" thu nhỏ giúp chữa lành những căng thẳng đô thị.'
    ]
  },
  {
    id: 'bai-3',
    title: 'Giải mã Khoa học Môi trường: Hệ sinh thái rừng ngập mặn miền Tây Nam Bộ',
    slug: 'khoa-hoc-he-sinh-thai-rung-ngap-man-mieu-tay',
    summary: 'Rừng ngập mặn được ví như "Lá phổi xanh" và bức tường chắn sóng tự nhiên bảo vệ đồng bằng sông Cửu Long trước xói lở và nước biển dâng.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'TS. Trần Minh Trí',
      role: 'Nhà nghiên cứu Sinh thái biển',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '18 Tháng 7, 2026',
    readTime: '8 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Khoa Học', 'Rừng Ngập Mặn', 'Đồng Bằng Sông Cửu Long', 'Biến Đổi Khí Hậu'],
    isFeatured: true,
    isLatest: false,
    keyTakeaways: [
      'Rừng ngập mặn hấp thụ carbon cao gấp 4-5 lần so với rừng nhiệt đới trên đất liền.',
      'Bộ rễ chằng chịt của đước và mắm giữ lại trầm tích, ngăn chặn hiện tượng sạt lở bờ biển.',
      'Là môi trường sinh sản và nuôi dưỡng của hơn 70% các loài thủy sản giá trị.'
    ],
    quote: {
      text: 'Cây mắm đi trước giữ phù sa, cây đước nối bước cắm sâu lòng đất. Thiên nhiên đã ban tặng cho Miền Tây bức tường chắn sóng kiên cố nhất.',
      author: 'GS. Lê Phát Lộc'
    },
    sections: [
      {
        id: 'sec-1',
        title: 'I. Vị trí sinh thái đặc trưng của Miền Tây',
        content: [
          'Dọc theo dải bờ biển phía Nam Việt Nam, hệ sinh thái rừng ngập mặn trải dài qua Cà Mau, Bạc Liêu, Sóc Trăng đóng vai trò sống còn đối với sự ổn định địa chất và đa dạng sinh học toàn vùng.',
          'Nơi đây là điểm giao thoa giữa môi trường nước mặn và nước ngọt, tạo ra môi trường sống độc đáo cho hàng trăm loài chim, động vật lưỡng cư và sinh vật thủy sinh.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Bộ rễ kỳ diệu của Mắm và Đước',
        content: [
          'Cây Mắm là loài tiên phong mở đất. Với bộ rễ thở (rễ khí sinh) mọc ngược lên khỏi mặt bùn, cây mắm bẫy giữ phù sa từ các dòng sông đổ ra, làm bồi đắp bờ bãi. Theo sau cây mắm là cây Đước với hệ rễ chống vững chắc cắm sâu vào lòng đất mềm.',
          'Hệ rễ đan xen chằng chịt không chỉ giảm tốc độ sóng biển đập vào bờ mà còn tạo ra chiếc "nôi" bảo vệ ấu trùng tôm, cua, cá trước các loài săn mồi.'
        ]
      },
      {
        id: 'sec-3',
        title: 'III. Bể chứa Carbon Xanh (Blue Carbon)',
        content: [
          'Dưới góc độ khoa học khí hậu, rừng ngập mặn là những bể chứa "carbon xanh" (Blue Carbon) cực kỳ hiệu quả. Khả năng tích tụ carbon trong đất mùn dưới tán rừng ngập mặn kéo dài hàng ngàn năm nếu không bị tác động xáo trộn.',
          'Tuy nhiên, áp lực từ nuôi trồng thủy sản thâm canh và tác động của biến đổi khí hậu đang đe dọa diện tích rừng ngập mặn. Bảo tồn và khôi phục những vạt rừng đước là chìa khóa then chốt cho sự phát triển bền vững của miền Tây.'
        ]
      }
    ],
    content: [
      'Dọc theo dải bờ biển phía Nam Việt Nam, hệ sinh thái rừng ngập mặn trải dài qua Cà Mau, Bạc Liêu, Sóc Trăng đóng vai trò sống còn đối với sự ổn định địa chất và đa dạng sinh học toàn vùng.',
      'Cây Mắm là loài tiên phong mở đất. Với bộ rễ thở (rễ khí sinh) mọc ngược lên khỏi mặt bùn, cây mắm bẫy giữ phù sa từ các dòng sông đổ ra, làm bồi đắp bờ bãi. Theo sau cây mắm là cây Đước với hệ rễ chống vững chắc cắm sâu vào lòng đất mềm.',
      'Dưới góc độ khoa học khí hậu, rừng ngập mặn là những bể chứa "carbon xanh" (Blue Carbon) cực kỳ hiệu quả. Khả năng tích tụ carbon trong đất mùn dưới tán rừng ngập mặn kéo dài hàng ngàn năm nếu không bị tác động xáo trộn.',
      'Tuy nhiên, áp lực từ nuôi trồng thủy sản thâm canh và tác động của biến đổi khí hậu đang đe dọa diện tích rừng ngập mặn. Bảo tồn và khôi phục những vạt rừng đước là chìa khóa then chốt cho sự phát triển bền vững của miền Tây.'
    ]
  },
  {
    id: 'bai-4',
    title: 'Hướng dẫn tự làm phân bón hữu cơ Compost từ rác bếp tại nhà trong 14 ngày',
    slug: 'huong-dan-tu-lam-phan-bon-compost-tai-nha',
    summary: 'Cẩm nang thực hành chi tiết giúp bạn biến vỏ rau củ, bã cà phê và vỏ trứng thành nguồn dinh dưỡng tuyệt hảo cho chậu cây cảnh mà không gây mùi hôi.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Võ Thị Mai Hương',
      role: 'Tác giả sách Nông nghiệp Đô thị',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '15 Tháng 7, 2026',
    readTime: '7 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Hướng Dẫn DIY', 'Compost', 'Nông Nghiệp Đô Thị', 'Rác Hữu Cơ'],
    isFeatured: false,
    isLatest: true,
    difficultyLevel: 'Dễ làm',
    materialsNeeded: [
      'Thùng nhựa có lỗ thoát khí hoặc thùng xốp (30-50 lit)',
      'Rác xanh: Vỏ rau củ tươi, bã trà, bã cà phê, vỏ trái cây',
      'Rác nâu: Lá khô, bìa carton xé nhỏ, xơ dừa, mùn cưa',
      'Men vi sinh IMO hoặc Bổ sung vi sinh sẵn có'
    ],
    keyTakeaways: [
      'Duy trì tỷ lệ 1 phần rác xanh (rau củ) : 2 phần rác nâu (lá khô/carton).',
      'Đảo trộn thùng ủ 3 ngày một lần để cung cấp oxy cho vi sinh vật hiếu khí.',
      'Đảm bảo độ ẩm vừa phải như một chiếc khăn bông được vắt ráo nước.'
    ],
    practicalTips: [
      'Thêm vỏ trứng đập dập để tăng cường hàm lượng Canxi giúp cây chắc khỏe.',
      'Tránh bỏ thịt cá hôi thối hoặc dầu mỡ nhiều vào thùng ủ quy mô nhỏ.',
      'Nếu thùng bị quá ẩm hoặc có mùi, bổ sung ngay lá khô hoặc bìa bìa xé.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Lý do nên làm Compost tại nhà',
        content: [
          'Khoảng 50-60% lượng rác thải ra từ mỗi gia đình là rác hữu cơ dễ phân hủy. Việc vứt bỏ chúng chung với rác nhựa vừa làm bốc mùi hôi thối vừa tạo ra khí methane (CH4) tại các bãi rác. Làm compost tại nhà là giải pháp khép kín chu trình dinh dưỡng hoàn hảo.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Các bước thực hiện từng bước',
        content: [
          'Bước 1: Chuẩn bị thùng ủ. Đục các lỗ nhỏ đường kính 0.5cm quanh thân thùng nhựa để không khí lưu thông. Rải một lớp rác nâu (lá khô hoặc carton xé) dày khoảng 5cm ở đáy thùng để hút ẩm.',
          'Bước 2: Xếp lớp nguyên liệu. Rải một lớp rác xanh (vỏ củ quả cắt nhỏ) lên trên, bổ sung thêm bã cà phê để tăng hàm lượng đạm. Rắc một lớp mỏng men vi sinh hoặc đất sạch để bổ sung hệ vi khuẩn có lợi.',
          'Bước 3: Đậy kín nắp thùng và đặt nơi thoáng mát, tránh mưa trực tiếp. Sau 10-14 ngày, đống ủ sẽ tản nhiệt và chuyển sang màu nâu đen xốp mịn với mùi đất thơm dễ chịu, sẵn sàng bón cho cây trồng.'
        ]
      },
      {
        id: 'sec-3',
        title: 'III. Cách thu hoạch và sử dụng thành phẩm',
        content: [
          'Thành phẩm compost giàu mùn dinh dưỡng, kích thích rễ cây phát triển mạnh mẽ. Bạn có thể trộn 20% compost vào đất trồng cũ để hồi sinh đất bạc màu trên ban công.'
        ]
      }
    ],
    content: [
      'Khoảng 50-60% lượng rác thải ra từ mỗi gia đình là rác hữu cơ dễ phân hủy. Việc vứt bỏ chúng chung với rác nhựa vừa làm bốc mùi hôi thối vừa tạo ra khí methane (CH4) tại các bãi rác. Làm compost tại nhà là giải pháp khép kín chu trình dinh dưỡng hoàn hảo.',
      'Bước 1: Chuẩn bị thùng ủ. Đục các lỗ nhỏ đường kính 0.5cm quanh thân thùng nhựa để không khí lưu thông. Rải một lớp rác nâu (lá khô hoặc carton xé) dày khoảng 5cm ở đáy thùng để hút ẩm.',
      'Bước 2: Xếp lớp nguyên liệu. Rải một lớp rác xanh (vỏ củ quả cắt nhỏ) lên trên, bổ sung thêm bã cà phê để tăng hàm lượng đạm. Rắc một lớp mỏng men vi sinh hoặc đất sạch để bổ sung hệ vi khuẩn có lợi.',
      'Bước 3: Đậy kín nắp thùng và đặt nơi thoáng mát, tránh mưa trực tiếp. Sau 10-14 ngày, đống ủ sẽ tản nhiệt và chuyển sang màu nâu đen xốp mịn với mùi đất thơm dễ chịu, sẵn sàng bón cho cây trồng.'
    ]
  },
  {
    id: 'bai-5',
    title: 'Hành trình khám phá Vườn Quốc gia Cúc Phương: Ngôi nhà của muôn loài cổ thụ',
    slug: 'hanh-trinh-kham-pha-vuon-quoc-gia-cuc-phuong',
    summary: 'Nằm giữa ba tỉnh Ninh Bình, Hòa Bình và Thanh Hóa, Cúc Phương là vườn quốc gia đầu tiên của Việt Nam - nơi lưu giữ thảm thực vật nhiệt đới cổ xưa.',
    category: 'thien-nhien',
    categoryName: 'Thiên Nhiên',
    author: {
      name: 'Phạm Đăng Khoa',
      role: 'Nhiếp ảnh gia Nhiệt đới',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '12 Tháng 7, 2026',
    readTime: '6 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1200&q=80',
    tags: ['Vườn Quốc Gia', 'Rừng Già', 'Đa Dạng Sinh Học', 'Khám Phá Việt Nam'],
    isFeatured: false,
    isLatest: true,
    keyTakeaways: [
      'Mùa bướm rừng Cúc Phương rực rỡ nhất từ cuối tháng 4 đến tháng 5 hàng năm.',
      'Cây Đăng ngàn năm tuổi có đường kính thân lớn tới vài người ôm không xẻ.',
      'Trung tâm Bảo tồn Động vật Hoang dã tại Cúc Phương nuôi dưỡng nhiều loài thú quý hiếm.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Vị thế của Vườn Quốc Gia đầu tiên',
        content: [
          'Bước chân vào cánh rừng nguyên sinh Cúc Phương, bạn như lạc vào một thế giới hoàn toàn khác biệt. Không khí mát lạnh phủ tràn không gian, rộn rã tiếng ve ngân và hương ẩm ướt rêu phong quyến rũ.',
          'Được thành lập từ năm 1962, Cúc Phương trở thành biểu tượng đi đầu trong công tác bảo tồn đa dạng sinh học tại Việt Nam.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Thảm thực vật nhiệt đới phong phú',
        content: [
          'Nơi đây có hơn 2.200 loài thực vật bậc cao, nhiều loài ghi tên trong Sách Đỏ Việt Nam. Những cây chò ngàn năm tuổi đứng sừng sững xuyên qua tầng tán, vươn cao hơn 40 mét hứng lấy ánh nắng mặt trời.',
          'Đặc biệt, mùa bướm rừng nở rộ thu hút hàng ngàn đàn bướm trắng dập dìu tạo nên khung cảnh cổ tích lãng mạn.'
        ]
      },
      {
        id: 'sec-3',
        title: 'III. Công tác bảo tồn linh trưởng quý hiếm',
        content: [
          'Đặc biệt, công tác cứu hộ và bảo tồn động vật tại Cúc Phương đang đạt những bước tiến ấn tượng. Trung tâm Cứu hộ Linh trưởng Quý hiếm đang chăm sóc các cá thể Voọc mông trắng, Voọc ngũ sắc - những biểu tượng của đa dạng sinh học đặc hữu.',
          'Hành trình trải nghiệm rừng xanh nhắc nhở chúng ta về tầm quan trọng của việc tôn trọng thiên nhiên hoang dã. Mỗi bước chân không để lại rác, chỉ để lại những ký ức trân trọng vô giá.'
        ]
      }
    ],
    content: [
      'Bước chân vào cánh rừng nguyên sinh Cúc Phương, bạn như lạc vào một thế giới hoàn toàn khác biệt. Không khí mát lạnh phủ tràn không gian, rộn rã tiếng ve ngân và hương ẩm ướt rêu phong quyến rũ.',
      'Nơi đây có hơn 2.200 loài thực vật bậc cao, nhiều loài ghi tên trong Sách Đỏ Việt Nam. Những cây chò ngàn năm tuổi đứng sừng sững xuyên qua tầng tán, vươn cao hơn 40 mét hứng lấy ánh nắng mặt trời.',
      'Đặc biệt, công tác cứu hộ và bảo tồn động vật tại Cúc Phương đang đạt những bước tiến ấn tượng. Trung tâm Cứu hộ Linh trưởng Quý hiếm đang chăm sóc các cá thể Voọc mông trắng, Voọc ngũ sắc - những biểu tượng của đa dạng sinh học đặc hữu.',
      'Hành trình trải nghiệm rừng xanh nhắc nhở chúng ta về tầm quan trọng của việc tôn trọng thiên nhiên hoang dã. Mỗi bước chân không để lại rác, chỉ để lại những ký ướt trân trọng vô giá.'
    ]
  },
  {
    id: 'bai-6',
    title: 'Giải pháp thay thế túi nilon: Lựa chọn nào thực sự thân thiện với môi trường?',
    slug: 'giai-phap-thay-the-tui-nilon-dung-cach',
    summary: 'So sánh khoa học giữa túi vải canvas, túi giấy, túi phân hủy sinh học tự nhiên và thói quen tái sử dụng túi cũ.',
    category: 'loi-song-xanh',
    categoryName: 'Lối Sống Xanh',
    author: {
      name: 'Nguyễn Bích Ngọc',
      role: 'Chuyên gia Lối sống Bền vững',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '10 Tháng 7, 2026',
    readTime: '5 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Nhựa Dùng 1 Lần', 'Túi Vải', 'Tiêu Dùng Xanh', 'Giải Pháp'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      'Túi vải canvas cần được sử dụng ít nhất 131 lần để bù đắp dấu chân carbon sản xuất.',
      'Hãy cẩn trọng với các loại túi dán nhãn "phân hủy" nhưng thực chất là nhựa vi sinh ô-xi hóa.',
      'Túi tốt nhất chính là chiếc túi bạn đã có sẵn trong nhà.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Góc nhìn Đánh giá Vòng đời Sản phẩm (LCA)',
        content: [
          'Trong nỗ lực giảm bớt rác thải nhựa, nhiều người dùng đã chuyển sang túi giấy hoặc túi vải. Tuy nhiên, tính toán dấu chân sinh thái toàn bộ vòng đời sản phẩm (Life Cycle Assessment) mang lại những góc nhìn bất ngờ.',
          'Sản xuất túi giấy tốn năng lượng và nước gấp 4 lần so với sản xuất túi nilon thông thường. Trong khi đó, việc trồng bông và dệt vải canvas đòi hỏi lượng tài nguyên nước vô cùng lớn.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Giải pháp tiêu dùng thông minh',
        content: [
          'Vì vậy, thông điệp cốt lõi của tiêu dùng xanh không phải là vội vã mua thêm túi vải mới. Giải pháp xanh nhất là tận dụng tối đa những chiếc túi đang có, giặt sạch và dùng đi dùng lại hàng trăm lần cho đến khi hỏng hoàn toàn.',
          'Nếu cần dùng bao bì phân hủy, hãy ưu tiên vật liệu từ tinh bột sắn, xơ ngô đạt chứng nhận phân hủy sinh học hoàn toàn (Biodegradable & Compostable) trong môi trường tự nhiên.'
        ]
      }
    ],
    content: [
      'Trong nỗ lực giảm bớt rác thải nhựa, nhiều người dùng đã chuyển sang túi giấy hoặc túi vải. Tuy nhiên, tính toán dấu chân sinh thái toàn bộ vòng đời sản phẩm (Life Cycle Assessment) mang lại những góc nhìn bất ngờ.',
      'Sản xuất túi giấy tốn năng lượng và nước gấp 4 lần so với sản xuất túi nilon thông thường. Trong khi đó, việc trồng bông và dệt vải canvas đòi hỏi lượng tài nguyên nước vô cùng lớn.',
      'Vì vậy, thông điệp cốt lõi của tiêu dùng xanh không phải là vội vã mua thêm túi vải mới. Giải pháp xanh nhất là tận dụng tối đa những chiếc túi đang có, giặt sạch và dùng đi dùng lại hàng trăm lần cho đến khi hỏng hoàn toàn.',
      'Nếu cần dùng bao bì phân hủy, hãy ưu tiên vật liệu từ tinh bột sắn, xơ ngô đạt chứng nhận phân hủy sinh học hoàn toàn (Biodegradable & Compostable) trong môi trường tự nhiên.'
    ]
  },
  {
    id: 'bai-7',
    title: 'Năng lượng Mặt trời mái nhà cho hộ gia đình: Hiệu quả kinh tế và lợi ích môi trường',
    slug: 'nang-luong-mat-troi-mai-nha-cho-gia-dinh',
    summary: 'Tìm hiểu nguyên lý hoạt động, chi phí đầu tư ban đầu và lượng phát thải CO2 giảm thiểu khi lắp đặt điện mặt trời mái nhà.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'KTS. Lê Minh Hoàng',
      role: 'Chuyên gia Công trình Xanh',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '08 Tháng 7, 2026',
    readTime: '7 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1200&q=80',
    tags: ['Năng Lượng Tái Tạo', 'Điện Mặt Trời', 'Tiết Kiệm Điện', 'Nhà Bền Vững'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      'Hệ thống 3kWp trung bình tạo ra 350 - 400 kWh điện mỗi tháng ở miền Nam Việt Nam.',
      'Giúp cắt giảm khoảng 3.5 tấn phát thải CO2 mỗi năm.',
      'Kết hợp cùng thiết kế thông gió tự nhiên để tối ưu nhiệt độ mái.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Bức xạ mặt trời tại Việt Nam',
        content: [
          'Việt Nam có bức xạ mặt trời dồi dào, đặc biệt ở các tỉnh miền Trung và miền Nam với số giờ nắng trung bình từ 2.000 đến 2.600 giờ/năm. Lắp đặt điện mặt trời mái nhà đang trở thành xu hướng hấp dẫn cho các hộ gia đình.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Nguyên lý & Lợi ích vận hành',
        content: [
          'Một hệ thống điện mặt trời hòa lưới gồm tấm quang điện (solar panel) biến đổi ánh nắng thành dòng điện một chiều (DC) và bộ biến tần (inverter) chuyển thành điện xoay chiều (AC) sử dụng trực tiếp cho thiết bị gia dụng.',
          'Không chỉ cắt giảm chi phí tiền điện hàng tháng trong giờ cao điểm ban ngày, việc dùng điện sạch giúp giảm áp lực cho các nhà máy nhiệt điện than - nguồn gây ô nhiễm không khí lớn.',
          'Tuổi thọ trung bình của tấm pin mặt trời hiện nay lên tới 20-25 năm. Với quy trình tái chế tấm pin ngày càng hoàn thiện, điện mặt trời mái nhà là bước tiến vững chắc hướng tới tương lai carbon thấp.'
        ]
      }
    ],
    content: [
      'Việt Nam có bức xạ mặt trời dồi dào, đặc biệt ở các tỉnh miền Trung và miền Nam với số giờ nắng trung bình từ 2.000 đến 2.600 giờ/năm. Lắp đặt điện mặt trời mái nhà đang trở thành xu hướng hấp dẫn cho các hộ gia đình.',
      'Một hệ thống điện mặt trời hòa lưới gồm tấm quang điện (solar panel) biến đổi ánh nắng thành dòng điện một chiều (DC) và bộ biến tần (inverter) chuyển thành điện xoay chiều (AC) sử dụng trực tiếp cho thiết bị gia dụng.',
      'Không chỉ cắt giảm chi phí tiền điện hàng tháng trong giờ cao điểm ban ngày, việc dùng điện sạch giúp giảm áp lực cho các nhà máy nhiệt điện than - nguồn gây ô nhiễm không khí lớn.',
      'Tuổi thọ trung bình của tấm pin mặt trời hiện nay lên tới 20-25 năm. Với quy trình tái chế tấm pin ngày càng hoàn thiện, điện mặt trời mái nhà là bước tiến vững chắc hướng tới tương lai carbon thấp.'
    ]
  },
  {
    id: 'bai-8',
    title: 'Cách làm dung dịch tẩy rửa sinh học Enzyme từ vỏ cam quýt đơn giản tại nhà',
    slug: 'huong-dan-lam-dung-dich-tay-rua-enzyme-vo-cam',
    summary: 'Giải pháp thay thế chất tẩy hóa học công nghiệp bằng nước lau sàn, rửa chén sinh học vừa thơm ngát vừa an toàn cho nguồn nước.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Võ Thị Mai Hương',
      role: 'Tác giả sách Nông nghiệp Đô thị',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '05 Tháng 7, 2026',
    readTime: '4 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1585336261026-875a60a1c96b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Eco Enzyme', 'Tẩy Rửa Sinh Học', 'DIY Dễ Làm', 'An Toàn Sức Khỏe'],
    isFeatured: false,
    isLatest: false,
    difficultyLevel: 'Dễ làm',
    materialsNeeded: [
      '100g đường đen hoặc đường thốt nốt',
      '300g vỏ cam, vỏ bưởi, chanh hoặc dứa (thái nhỏ)',
      '1 lit nước sạch',
      'Bình nhựa có nắp đậy (dung tích 1.5 - 2 lit)'
    ],
    keyTakeaways: [
      'Công thức chuẩn tỷ lệ 1 Đường : 3 Vỏ Trái Cây : 10 Nước.',
      'Ủ trong 3 tháng nơi thoáng mát, mở nắp xả khí trong tuần đầu tiên.',
      'Dung dịch thu được dùng để rửa chén, lau nhà, thông cống và đuổi côn trùng.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Tác hại của chất tẩy rửa hóa học',
        content: [
          'Hầu hết các loại nước rửa chén và xà phòng công nghiệp chứa chất hoạt động bề mặt gốc dầu mỏ (LAS) cùng hương liệu tổng hợp. Khi xả xuống cống, chúng tích tụ làm ô nhiễm nguồn nước ngầm và hệ sinh thái sông hồ.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Khái niệm Eco-Enzyme sinh học',
        content: [
          'Eco-Enzyme do Tiến sĩ Rosukon Poompanvong (Thái Lan) phát triển là dung dịch lên men tự nhiên giàu axit hữu cơ và enzyme tự nhiên có khả năng phân hủy mỡ bẩn xuất sắc.',
          'Cách thực hiện vô cùng đơn giản: Hòa tan 100g đường đen vào 1 lit nước trong bình nhựa. Cho 300g vỏ cam/bưởi đã rửa sạch thái nhỏ vào bình. Đậy nắp kín.',
          'Trong tháng đầu tiên, phản ứng lên men tạo ra nhiều khí CO2 nên bạn cần mở nhẹ nắp xả khí mỗi ngày một lần. Sau 90 ngày, lọc lấy phần nước trong có màu vàng nâu thơm nức mùi tinh dầu để sử dụng hàng ngày.'
        ]
      }
    ],
    content: [
      'Hầu hết các loại nước rửa chén và xà phòng công nghiệp chứa chất hoạt động bề mặt gốc dầu mỏ (LAS) cùng hương liệu tổng hợp. Khi xả xuống cống, chúng tích tụ làm ô nhiễm nguồn nước ngầm và hệ sinh thái sông hồ.',
      'Eco-Enzyme do Tiến sĩ Rosukon Poompanvong (Thái Lan) phát triển là dung dịch lên men tự nhiên giàu axit hữu cơ và enzyme tự nhiên có khả năng phân hủy mỡ bẩn xuất sắc.',
      'Cách thực hiện vô cùng đơn giản: Hòa tan 100g đường đen vào 1 lit nước trong bình nhựa. Cho 300g vỏ cam/bưởi đã rửa sạch thái nhỏ vào bình. Đậy nắp kín.',
      'Trong tháng đầu tiên, phản ứng lên men tạo ra nhiều khí CO2 nên bạn cần mở nhẹ nắp xả khí mỗi ngày một lần. Sau 90 ngày, lọc lấy phần nước trong có màu vàng nâu thơm nức mùi tinh dầu để sử dụng hàng ngày.'
    ]
  },
  {
    id: 'bai-9',
    title: 'Sức mạnh của Shinrin-yoku (Tắm Rừng): Liệu pháp giảm stress cho người đô thị',
    slug: 'suc-manh-cua-tam-rung-shinrin-yoku',
    summary: 'Dành 2 giờ hòa mình trong không gian cây xanh giúp kích hoạt hệ thần kinh phó giao cảm, giảm hormone cortisol và tăng cường tế bào miễn dịch NK.',
    category: 'song-khoe',
    categoryName: 'Sống Khỏe',
    author: {
      name: 'Lê Hoàng Nam',
      role: 'Bác sĩ Y học Cổ truyền',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '02 Tháng 7, 2026',
    readTime: '6 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80',
    tags: ['Tắm Rừng', 'Sức Khỏe Tinh Thần', 'Thiên Nhiên Trị Liệu', 'Thiền Định'],
    isFeatured: true,
    isLatest: false,
    keyTakeaways: [
      'Tắm rừng không phải là tập thể dục nặng, mà là việc mở rộng 5 giác quan cảm nhận thiên nhiên.',
      'Thực vật tiết ra chất phytoncides bảo vệ chúng khỏi vi khuẩn, mang lại tác dụng kháng viêm cho con người.',
      'Dành ít nhất 120 phút mỗi tuần trong công viên xanh mang lại lợi ích phục hồi tối ưu.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Nguồn gốc Nhật Bản của Shinrin-yoku',
        content: [
          'Shinrin-yoku (Thắp hương rừng hay Tắm rừng) bắt nguồn từ Nhật Bản vào những năm 1980 như một chương trình y tế công cộng chống lại hội chứng kiệt sức (burnout) của dân văn phòng.',
          'Khác với đi bộ đường dài (hiking), tắm rừng không đặt mục tiêu quãng đường hay độ cao. Đơn giản là đi chậm lại, cởi bỏ chiếc điện thoại thông minh và đắm mình hoàn toàn vào thiên nhiên.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Minh chứng khoa học về Y học Tự nhiên',
        content: [
          'Cây cối giải phóng hợp chất hữu cơ phytoncides để tự bảo vệ. Khi con người hít thở không khí giàu phytoncides trong rừng, số lượng tế bào sát thủ tự nhiên (NK cells) trong hệ miễn dịch tăng vọt lên 40%, giúp ngăn ngừa khối u và vi-rút.',
          'Đồng thời, nhịp tim và huyết áp giảm rõ rệt, mang lại giấc ngủ ngon sâu và tinh thần minh mẫn sau chuyến đi.'
        ]
      }
    ],
    content: [
      'Shinrin-yoku (Thắp hương rừng hay Tắm rừng) bắt nguồn từ Nhật Bản vào những năm 1980 như một chương trình y tế công cộng chống lại hội chứng kiệt sức (burnout) của dân văn phòng.',
      'Khác với đi bộ đường dài (hiking), tắm rừng không đặt mục tiêu quãng đường hay độ cao. Đơn giản là đi chậm lại, cởi bỏ chiếc điện thoại thông minh và đắm mình hoàn toàn vào thiên nhiên.',
      'Cây cối giải phóng hợp chất hữu cơ phytoncides để tự bảo vệ. Khi con người hít thở không khí giàu phytoncides trong rừng, số lượng tế bào sát thủ tự nhiên (NK cells) trong hệ miễn dịch tăng vọt lên 40%, giúp ngăn ngừa khối u và vi-rút.',
      'Đồng thời, nhịp tim và huyết áp giảm rõ rệt, mang lại giấc ngủ ngon sâu và tinh thần minh mẫn sau chuyến đi.'
    ]
  },
  {
    id: 'bai-10',
    title: 'Kinh tế tuần hoàn (Circular Economy): Từ lý thuyết đến thực tiễn đời sống',
    slug: 'kinh-te-tuan-hoan-tu-ly-thuyet-den-thuc-tien',
    summary: 'Mô hình kinh tế tái tạo loại bỏ rác thải ngay từ khâu thiết kế, kéo dài tuổi thọ sản phẩm và tái sinh tài nguyên thiên nhiên.',
    category: 'khoa-hoc-moi-truong',
    categoryName: 'Khoa Học Môi Trường',
    author: {
      name: 'TS. Trần Minh Trí',
      role: 'Nhà nghiên cứu Sinh thái biển',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '28 Tháng 6, 2026',
    readTime: '7 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1200&q=80',
    tags: ['Kinh Tế Tuần Hoàn', 'Bền Vững', 'Bảo Vệ Trái Đất', 'Công Nghệ Xanh'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      'Mô hình kinh tế tuyến tính "Khai thác - Sản xuất - Vứt bỏ" đang cạn kiệt tài nguyên.',
      'Kinh tế tuần hoàn dựa trên 3 nguyên tắc: Loại bỏ rác thải, Giữ sản phẩm lưu thông, Tái tạo tự nhiên.',
      'Sản xuất chai nhựa tái chế rPET và biến rác hữu cơ thành điện năng là những bước đi thiết thực.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Sự bế tắc của Kinh tế Tuyến tính',
        content: [
          'Hàng thế kỷ qua, nền kinh tế toàn cầu vận hành theo mô hình tuyến tính: Khai thác nguyên liệu thô -> Chế tạo sản phẩm -> Sử dụng ngắn hạn -> Vứt bỏ ra bãi rác. Mô hình này làm quá tải sức chịu đựng của Trái Đất.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Ba trụ cột của Kinh tế Tuần hoàn',
        content: [
          'Kinh tế tuần hoàn thay đổi tận gốc tư duy này. Sản phẩm được thiết kế sao cho các linh kiện có thể dễ dàng tháo rời, sửa chữa, nâng cấp hoặc tái chế hoàn toàn.',
          'Ví dụ tại Việt Nam, mô hình thu gom chai nhựa rPET làm sợi dệt cho thời trang, hay quy trình ép bã mía thành ly chén dùng một lần là những minh chứng sinh động cho xu hướng này.'
        ]
      }
    ],
    content: [
      'Hàng thế kỷ qua, nền kinh tế toàn cầu vận hành theo mô hình tuyến tính: Khai thác nguyên liệu thô -> Chế tạo sản phẩm -> Sử dụng ngắn hạn -> Vứt bỏ ra bãi rác. Mô hình này làm quá tải sức chịu đựng của Trái Đất.',
      'Kinh tế tuần hoàn thay đổi tận gốc tư duy này. Sản phẩm được thiết kế sao cho các linh kiện có thể dễ dàng tháo rời, sửa chữa, nâng cấp hoặc tái chế hoàn toàn.',
      'Ví dụ tại Việt Nam, mô hình thu gom chai nhựa rPET làm sợi dệt cho thời trang, hay quy trình ép bã mía thành ly chén dùng một lần là những minh chứng sinh động cho xu hướng này.'
    ]
  },
  {
    id: 'bai-11',
    title: 'Cẩm nang thu gom và phân loại rác thải điện tử an toàn tại gia đình',
    slug: 'cam-nang-phan-loai-rac-thai-dien-tu-gia-dinh',
    summary: 'Pin cũ, điện thoại hỏng, dây cáp và linh kiện máy tính chứa kim loại nặng như chì và thủy ngân. Cách xử lý đúng cách bảo vệ nguồn nước ngầm.',
    category: 'goc-huong-dan',
    categoryName: 'Góc Hướng Dẫn',
    author: {
      name: 'Võ Thị Mai Hương',
      role: 'Tác giả sách Nông nghiệp Đô thị',
      avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '25 Tháng 6, 2026',
    readTime: '5 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?auto=format&fit=crop&w=1200&q=80',
    tags: ['Rác Điện Tử', 'Xử Lý Pin Cũ', 'An Toàn Môi Trường', 'Hướng Dẫn'],
    isFeatured: false,
    isLatest: false,
    difficultyLevel: 'Dễ làm',
    materialsNeeded: [
      'Hộp giấy hoặc hũ nhựa khô ráo ghi chữ "Xử lý Pin Cũ"',
      'Băng keo cách điện dán 2 cực pin',
      'Điểm thu gom Việt Nam Tái Chế (Vietnam Recycles) gần nhất'
    ],
    keyTakeaways: [
      '1 viên pin tiểu vứt ra môi trường có thể làm ô nhiễm 500 lit nước ngầm.',
      'Không vứt pin hỏng vào thùng rác sinh hoạt thông thường.',
      'Dán keo hai cực pin lithium để tránh chập cháy trong quá trình lưu trữ.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Nguy cơ tiềm ẩn từ Rác thải Điện tử (E-waste)',
        content: [
          'Rác thải điện tử đang là nhóm rác gia tăng nhanh nhất trên thế giới. Pin lithium, bóng đèn huỳnh quang hay bo mạch điện tử chứa độc tố cadmium, thủy ngân và chì vô cùng nguy hại nếu bị chôn lấp hoặc đốt lộ thiên.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Quy trình tích trữ & Bàn giao an toàn',
        content: [
          'Bước 1: Chuẩn bị hũ nhựa/hộp giấy riêng biệt ghi rõ "Pin & Thiết bị điện tử cũ". Đặt hũ nơi khô ráo, xa tầm tay trẻ em.',
          'Bước 2: Khi thay pin đồ chơi hay remote, dán băng keo trong lên hai cực âm dương của pin để đảm bảo an toàn tuyệt đối.',
          'Bước 3: Khi hộp đầy, mang tới các điểm thu gom miễn phí của chương trình "Việt Nam Tái Chế" tại UBND phường hoặc các siêu thị VinMart/Big C để được xử lý chuyên nghiệp.'
        ]
      }
    ],
    content: [
      'Rác thải điện tử đang là nhóm rác gia tăng nhanh nhất trên thế giới. Pin lithium, bóng đèn huỳnh quang hay bo mạch điện tử chứa độc tố cadmium, thủy ngân và chì vô cùng nguy hại nếu bị chôn lấp hoặc đốt lộ thiên.',
      'Bước 1: Chuẩn bị hũ nhựa/hộp giấy riêng biệt ghi rõ "Pin & Thiết bị điện tử cũ". Đặt hũ nơi khô ráo, xa tầm tay trẻ em.',
      'Bước 2: Khi thay pin đồ chơi hay remote, dán băng keo trong lên hai cực âm dương của pin để đảm bảo an toàn tuyệt đối.',
      'Bước 3: Khi hộp đầy, mang tới các điểm thu gom miễn phí của chương trình "Việt Nam Tái Chế" tại UBND phường hoặc các siêu thị VinMart/Big C để được xử lý chuyên nghiệp.'
    ]
  },
  {
    id: 'bai-12',
    title: 'Bảo tồn Rùa biển và Rạn san hô đảo Nam Du: Nhịp đập đại dương Việt Nam',
    slug: 'bao-ton-rua-bien-ran-san-ho-nam-du',
    summary: 'Khám phá thế giới sinh thái dưới lòng đại dương Kiên Giang và nỗ lực của các tình nguyện viên bảo vệ bãi đẻ của rùa dứa.',
    category: 'thien-nhien',
    categoryName: 'Thiên Nhiên',
    author: {
      name: 'Phạm Đăng Khoa',
      role: 'Nhiếp ảnh gia Nhiệt đới',
      avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80'
    },
    publishDate: '20 Tháng 6, 2026',
    readTime: '6 phút đọc',
    coverImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
    tags: ['Đại Dương', 'Rùa Biển', 'San Hô', 'Bảo Tồn Biển'],
    isFeatured: false,
    isLatest: false,
    keyTakeaways: [
      'Quần đảo Nam Du sở hữu hơn 100 loài san hô cứng và mềm rực rỡ.',
      'Không dùng kem chống nắng chứa chất Oxybenzone khi lặn biển vì làm tẩy trắng san hô.',
      'Tỷ lệ sống sót của rùa biển con trong tự nhiên chỉ là 1/1.000 cá thể.'
    ],
    sections: [
      {
        id: 'sec-1',
        title: 'I. Vẻ đẹp kỳ diệu dưới làn nước xanh Nam Du',
        content: [
          'Quần đảo Nam Du (Kiên Giang) được thiên nhiên ưu ái ban tặng làn nước biển trong suốt như ngọc bích cùng những thảm san hô nguyên sơ đầy màu sắc.'
        ]
      },
      {
        id: 'sec-2',
        title: 'II. Nỗ lực cứu hộ rùa biển con',
        content: [
          'Mỗi mùa sinh sản, rùa dứa và rùa quản đồng lại quay về những bãi cát mịn ở Nam Du để đẻ trứng. Các đội tình nguyện viên địa phương đã lập trạm canh gác đêm để bảo vệ trứng rùa trước nguy cơ bị săn bắt trái phép.',
          'Khi du lịch lặn biển, hãy nhớ quy tắc vàng: Không giẫm đạp lên san hô, không chạm vào sinh vật biển và mang toàn bộ rác cá nhân trở về đất liền.'
        ]
      }
    ],
    content: [
      'Quần đảo Nam Du (Kiên Giang) được thiên nhiên ưu ái ban tặng làn nước biển trong suốt như ngọc bích cùng những thảm san hô nguyên sơ đầy màu sắc.',
      'Mỗi mùa sinh sản, rùa dứa và rùa quản đồng lại quay về những bãi cát mịn ở Nam Du để đẻ trứng. Các đội tình nguyện viên địa phương đã lập trạm canh gác đêm để bảo vệ trứng rùa trước nguy cơ bị săn bắt trái phép.',
      'Khi du lịch lặn biển, hãy nhớ quy tắc vàng: Không giẫm đạp lên san hô, không chạm vào sinh vật biển và mang toàn bộ rác cá nhân trở về đất liền.'
    ]
  }
];
