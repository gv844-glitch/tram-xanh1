import { CategoryInfo } from '../types';

export const CATEGORIES: CategoryInfo[] = [
  {
    id: 'song-khoe',
    name: 'Sống Khỏe',
    slug: 'song-khoe',
    description: 'Chăm sóc sức khỏe thể chất và tinh thần tự nhiên qua dinh dưỡng lành mạnh, giấc ngủ và không khí sạch.',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=1200&q=80',
    articleCount: 20,
    iconName: 'HeartPulse'
  },
  {
    id: 'loi-song-xanh',
    name: 'Lối Sống Xanh',
    slug: 'loi-song-xanh',
    description: 'Bản tiệm sống tối giản, giảm thiểu rác thải nhựa, tiêu dùng bền vững và xây dựng thói quen xanh hàng ngày.',
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    articleCount: 21,
    iconName: 'Leaf'
  },
  {
    id: 'thien-nhien',
    name: 'Thiên Nhiên',
    slug: 'thien-nhien',
    description: 'Khám phá vẻ đẹp đa dạng sinh học của vương quốc động thực vật Việt Nam, rừng già, biển cả và đất mẹ.',
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    articleCount: 21,
    iconName: 'Trees'
  },
  {
    id: 'khoa-hoc-moi-truong',
    name: 'Khoa Học Môi Trường',
    slug: 'khoa-hoc-moi-truong',
    description: 'Tìm hiểu kiến thức chuẩn xác về biến đổi khí hậu, năng lượng tái tạo, kinh tế tuần hoàn và sinh thái học.',
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
    articleCount: 23,
    iconName: 'Microscope'
  },
  {
    id: 'goc-huong-dan',
    name: 'Góc Hướng Dẫn',
    slug: 'goc-huong-dan',
    description: 'Các cẩm nang thực hành DIY từng bước: Ủ phân compost, trồng rau sân thượng, làm chất tẩy rửa sinh học.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?auto=format&fit=crop&w=1200&q=80',
    articleCount: 23,
    iconName: 'Compass'
  }
];
