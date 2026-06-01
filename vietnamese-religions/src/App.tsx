import { useEffect, useMemo, useState } from 'react';
import './App.css';
import {
  AlertTriangle,
  BookOpen,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Heart,
  Info,
  Landmark,
  Menu,
  Moon,
  Scale,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
} from 'lucide-react';

type Tone =
  | 'first'
  | 'second'
  | 'third'
  | 'forth'
  | 'fifth'
  | 'sixth';

type Layout = 'media-left' | 'media-right' | 'media-top' | 'media-bottom';

interface SlideImage {
  url: string;
  caption: string;
}

interface StatCard {
  label: string;
  value: string;
  detail: string;
}

interface SectionData {
  id: string;
  navLabel: string;
  title: string;
  eyebrow: string;
  icon: string;
  tone: Tone;
  layout: Layout;
  summary: string;
  bullets: string[];
  callout?: string;
  tags?: string[];
  stats?: StatCard[];
  images: SlideImage[];
}

const IconSize = 45;
const IconSizeNav = 20;

const SECTIONS: SectionData[] = [
  {
    id: 'mo-dau',
    navLabel: 'Mở đầu',
    title: 'MỞ ĐẦU',
    eyebrow: 'Bối cảnh chung',
    icon: "sparkles",
    tone: 'first',
    layout: 'media-right',
    summary:
      'Tôn giáo ở Việt Nam không chỉ là vấn đề tâm linh mà còn là một phần của văn hóa, lịch sử và đời sống xã hội. Đoàn kết tôn giáo là một mắt xích quan trọng của khối đại đoàn kết dân tộc.',
    bullets: [
      'Việt Nam là đất nước đa tôn giáo, đa tín ngưỡng.',
      'Sự tôn trọng, hợp tác và phát huy giá trị tích cực giúp ổn định xã hội và phát triển chung.',
      'Tự do tín ngưỡng gắn với trách nhiệm giữ gìn hòa hợp cộng đồng.',
    ],
    callout:
      'Khi các tôn giáo cùng hướng về điều tốt đẹp, tôn giáo trở thành nguồn lực văn hóa và tinh thần cho đất nước.',
    tags: ['Đa tôn giáo', 'Đoàn kết dân tộc', 'Hòa hợp xã hội'],
    stats: [
      { label: 'Trọng tâm', value: 'Đại đoàn kết', detail: 'Gắn kết các cộng đồng' },
      { label: 'Tinh thần', value: 'Khoan dung', detail: 'Tôn trọng khác biệt' },
      { label: 'Mục tiêu', value: 'Phát triển', detail: 'Ổn định và bền vững' },
    ],
    images: [
      {
        url: 'https://i.postimg.cc/x88CSqXt/z7884996146349-73296f7bab9df0b04e02f11ea56c2094.jpg',
        caption: 'Sự đa dạng tôn giáo hòa quyện trong văn hóa Việt Nam',
      },
      {
        url: 'https://i.postimg.cc/0jkSK8b8/z7884996146329-3475c3990c6a504e684e054c25f2c141.jpg',
        caption: 'Khối đại đoàn kết dân tộc vững chắc',
      },
    ],
  },
  {
    id: 'phan-1',
    navLabel: 'I. Tôn giáo là gì',
    title: 'TÔN GIÁO LÀ GÌ?',
    eyebrow: 'Khái niệm và vai trò',
    icon: "bookopen",
    tone: 'first',
    layout: 'media-left',
    summary:
      'Tôn giáo là hệ thống niềm tin, giáo lý, nghi lễ và tổ chức của con người đối với điều thiêng liêng hoặc đời sống tâm linh.',
    bullets: [
      'Tôn giáo không chỉ thuộc về niềm tin cá nhân mà còn tác động đến đạo đức, lối sống và cộng đồng.',
      'Ở nhiều nền văn minh lớn, tôn giáo gắn với lịch sử phát triển của xã hội loài người.',
      'Tùy từng quốc gia, tôn giáo có thể giữ vai trò trung tâm hoặc được tách biệt với chính trị.',
    ],
    callout:
      'Phần lớn các tôn giáo đều hướng con người tới lòng nhân ái, tinh thần đoàn kết, khoan dung và trách nhiệm với cộng đồng.',
    tags: ['Niềm tin', 'Đạo đức', 'Cộng đồng'],
    images: [
      {
        url: 'https://i.postimg.cc/mDXLVRmR/z7884996146341-c14f0c565cc10703c3d7e7251abd174a.jpg',
        caption: 'Hệ thống niềm tin và chuẩn mực đạo đức',
      },
    ],
  },
  {
    id: 'phan-2',
    navLabel: 'II. Bối cảnh thế giới',
    title: 'TÔN GIÁO TRONG BỐI CẢNH THẾ GIỚI HIỆN NAY',
    eyebrow: 'Xu hướng toàn cầu',
    icon: "globe",
    tone: 'second',
    layout: 'media-top',
    summary:
      'Trong thế giới hiện đại, tôn giáo vẫn có vai trò quan trọng trong đời sống chính trị, văn hóa và xã hội của nhiều quốc gia.',
    bullets: [
      'Nhiều nước thừa nhận tự do tín ngưỡng là quyền cơ bản của con người.',
      'Xu hướng chung là tôn trọng đa dạng tôn giáo, thúc đẩy đối thoại và hòa hợp.',
      'Liên Hợp Quốc nhiều lần khẳng định chống phân biệt tôn giáo là điều cần thiết cho hòa bình và phát triển bền vững.',
      'Thế giới cũng đối mặt với xung đột sắc tộc – tôn giáo, cực đoan hóa và lợi dụng tôn giáo cho mục đích chính trị.',
    ],
    callout:
      'Mục tiêu chung của nhiều quốc gia là phát huy giá trị nhân văn của tôn giáo nhưng ngăn chặn mọi hành vi gây chia rẽ hoặc bạo lực.',
    tags: ['Tự do tín ngưỡng', 'Đối thoại', 'Chống cực đoan'],
    stats: [
      { label: 'Xu hướng', value: 'Đa dạng', detail: 'Tôn trọng khác biệt' },
      { label: 'Rủi ro', value: 'Cực đoan', detail: 'Cần kiểm soát' },
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
        caption: 'Tôn trọng sự đa dạng trong đời sống xã hội',
      },
      {
        url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
        caption: 'Đối thoại và hòa hợp giữa các cộng đồng',
      },
    ],
  },
  {
    id: 'phan-3',
    navLabel: 'III. Tôn giáo ở Việt Nam',
    title: 'TÔN GIÁO Ở VIỆT NAM VÀ CÔNG NHẬN HIỆN NAY',
    eyebrow: 'Thực trạng trong nước',
    icon: "compass",
    tone: 'second',
    layout: 'media-right',
    summary:
      'Hiện nay, Nhà nước công nhận 16 tôn giáo chính thức; đồng thời nhiều tổ chức tín ngưỡng, tôn giáo khác hoạt động phù hợp với pháp luật.',
    bullets: [
      'Một số tôn giáo tiêu biểu: Phật giáo, Công giáo, Tin Lành, Cao Đài, Hòa Hảo, Hồi giáo.',
      'Việt Nam là quốc gia đa tôn giáo nhưng vẫn giữ được ổn định chính trị, kinh tế và xã hội.',
      'Chủ trương tôn trọng tự do tín ngưỡng và đại đoàn kết dân tộc là nền tảng của sự ổn định đó.',
    ],
    callout:
      'Tôn giáo tại Việt Nam được nhìn nhận là một nhu cầu tinh thần của một bộ phận nhân dân, đồng thời góp phần nuôi dưỡng truyền thống nhân ái và gắn kết cộng đồng.',
    tags: ['16 tôn giáo', 'Đa tín ngưỡng', 'Ổn định xã hội'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1526786220387-6c8c8f4e84a4?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sự đa dạng tôn giáo trong không gian Việt Nam',
      },
    ],
  },
  {
    id: 'phan-4',
    navLabel: 'IV. Quan điểm Đảng',
    title: 'QUAN ĐIỂM CỦA ĐẢNG VÀ NHÀ NƯỚC VỀ TÔN GIÁO',
    eyebrow: 'Định hướng chính sách',
    icon: "shieldcheck",
    tone: 'third',
    layout: 'media-left',
    summary:
      'Đảng và Nhà nước xác định tôn giáo là nhu cầu tinh thần của một bộ phận nhân dân; không bài trừ tôn giáo và không can thiệp vào nội bộ tôn giáo khi hoạt động đúng pháp luật.',
    bullets: [
      'Nhiều người có đạo là đảng viên, cán bộ, trí thức, chiến sĩ, góp phần xây dựng và bảo vệ Tổ quốc.',
      'Mọi người đều là công dân Việt Nam, đều có trách nhiệm xây dựng khối đại đoàn kết toàn dân tộc.',
      'Nhà nước kiên quyết ngăn chặn việc lợi dụng tôn giáo để trục lợi, kích động chia rẽ hoặc chống phá chế độ.',
    ],
    callout:
      'Điểm cốt lõi là tôn trọng sự khác biệt nhưng không chấp nhận hành vi lợi dụng tôn giáo làm tổn hại cộng đồng.',
    tags: ['Tôn trọng khác biệt', 'Bình đẳng', 'Ngăn lạm dụng'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
        caption: 'Tôn trọng nhu cầu tinh thần của nhân dân',
      },
    ],
  },
  {
    id: 'phan-5',
    navLabel: 'V. Hiến pháp & pháp luật',
    title: 'HIẾN PHÁP VÀ PHÁP LUẬT NÓI GÌ VỀ TÔN GIÁO?',
    eyebrow: 'Cơ sở pháp lý',
    icon: "scale",
    tone: 'third',
    layout: 'media-top',
    summary:
      'Hiến pháp 2013, Điều 24, khẳng định quyền tự do tín ngưỡng, tôn giáo; các tôn giáo bình đẳng trước pháp luật và không ai được lợi dụng tôn giáo để chống lại Nhà nước.',
    bullets: [
      'Luật Tín ngưỡng, Tôn giáo 2016 và Nghị định 162/2017/NĐ-CP cụ thể hóa quyền và nghĩa vụ của công dân.',
      'Nhà nước bảo đảm quyền không theo tôn giáo và bảo vệ sự bình đẳng giữa các tín ngưỡng.',
      'Các quy định này tạo khung pháp lý rõ ràng để tự do tín ngưỡng đi cùng trật tự xã hội.',
    ],
    callout:
      'Tự do tín ngưỡng là quyền cơ bản, nhưng quyền đó phải được thực hiện trong khuôn khổ pháp luật.',
    tags: ['Hiến pháp 2013', 'Luật 2016', 'Bình đẳng pháp luật'],
    stats: [
      { label: 'Điều khoản', value: 'Điều 24', detail: 'Quyền tự do tín ngưỡng' },
      { label: 'Nguyên tắc', value: 'Bình đẳng', detail: 'Trước pháp luật' },
    ],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1553028826-f4804a6dba3b?auto=format&fit=crop&w=1200&q=80',
        caption: 'Pháp luật tạo khung bảo vệ quyền tự do tín ngưỡng',
      },
      {
        url: 'https://images.unsplash.com/photo-1589578527966-fdac0f44566c?auto=format&fit=crop&w=1200&q=80',
        caption: 'Quyền và trách nhiệm đi cùng nhau',
      },
    ],
  },
  {
    id: 'phan-6',
    navLabel: 'VI. Chính sách hiện nay',
    title: 'TÔN GIÁO VÀ CHÍNH SÁCH HIỆN NAY',
    eyebrow: 'Ba trọng tâm',
    icon: "info",
    tone: 'forth',
    layout: 'media-right',
    summary:
      'Chính sách tôn giáo hiện nay tập trung vào bảo đảm tự do tín ngưỡng, bảo vệ bình đẳng và ngăn chặn việc lợi dụng tôn giáo để trục lợi hoặc chia rẽ.',
    bullets: [
      'Văn kiện Đại hội XIII và XIV nhấn mạnh đoàn kết tôn giáo, hòa hợp dân tộc là yêu cầu quan trọng.',
      'Giai đoạn 2021–2025 và 2026–2030 tiếp tục hoàn thiện pháp luật, nâng cao chất lượng cán bộ làm công tác tôn giáo.',
      'Chính sách còn hướng tới xây dựng nguồn lực văn hóa – tinh thần cho phát triển đất nước.',
    ],
    callout:
      'Tôn giáo không đứng ngoài đời sống phát triển, mà có thể trở thành nguồn lực tích cực nếu được định hướng đúng.',
    tags: ['Chính sách', 'Hoàn thiện pháp luật', 'Nguồn lực văn hóa'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1527529482837-4698179dc6ce?auto=format&fit=crop&w=1200&q=80',
        caption: 'Chính sách hướng đến sự ổn định và phát triển',
      },
    ],
  },
  {
    id: 'phan-7',
    navLabel: 'VII. Thách thức',
    title: 'THỰC TIỄN: LỢI DỤNG TÔN GIÁO VÀ THÁCH THỨC XÃ HỘI',
    eyebrow: 'Nhận diện vấn đề',
    icon: "alerttriangle",
    tone: 'forth',
    layout: 'media-left',
    summary:
      'Bên cạnh giá trị tích cực, thực tế cũng xuất hiện các hành vi lợi dụng tôn giáo để trục lợi, gây chia rẽ hoặc xâm hại niềm tin cộng đồng.',
    bullets: [
      'Mê tín dị đoan: thỉnh vong, bán bùa, chữa bệnh bằng phép màu, livestream bói toán.',
      'Xuyên tạc và kích động chia rẽ dân tộc, chống phá Nhà nước.',
      'Xúc phạm tôn giáo trên mạng xã hội, gây thù hằn và làm xấu hình ảnh cộng đồng.',
      'Những hành vi đó là vi phạm pháp luật và đạo lý, không phải là tôn giáo.',
    ],
    callout:
      'Tự do tín ngưỡng không đồng nghĩa với việc được phép lợi dụng niềm tin của người khác.',
    tags: ['Mê tín', 'Trục lợi', 'Xúc phạm mạng'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
        caption: 'Cảnh giác trước trục lợi và mê tín dị đoan',
      },
    ],
  },
  {
    id: 'phan-8',
    navLabel: 'VIII. Ví dụ thực tiễn',
    title: 'VÍ DỤ THỰC TIỄN CẦN NHẮC TỚI',
    eyebrow: 'Từ thực tế đến bài học',
    icon: "users",
    tone: 'fifth',
    layout: 'media-top',
    summary:
      'Thực tiễn cho thấy tôn giáo có thể đóng góp tích cực cho xã hội, nhưng cũng có thể bị lạm dụng nếu thiếu nhận thức và trách nhiệm.',
    bullets: [
      'Sau Đổi mới, Nhà nước tạo điều kiện để các tổ chức tôn giáo hoạt động hợp pháp; nhiều cơ sở thờ tự được trùng tu, lễ hội diễn ra công khai.',
      'Đại lễ Vesak Liên Hợp Quốc 2008 và 2014 tổ chức tại Việt Nam cho thấy tôn giáo gắn với văn hóa và du lịch.',
      'Trong đại dịch COVID-19, nhiều tăng ni, giáo dân và tín đồ tham gia bếp ăn từ thiện, tặng gạo, thuốc men và vận chuyển oxy.',
      'Hiện tượng Thích Minh Tuệ (2024) cho thấy cần tiếp cận bằng thái độ tôn trọng, bình tĩnh và không cổ súy hành vi phi pháp.',
    ],
    callout:
      'Khi cùng hướng tới lợi ích cộng đồng, các tôn giáo trở thành lực lượng tích cực của xã hội.',
    tags: ['COVID-19', 'Vesak', 'Bài học truyền thông'],
    stats: [
      { label: 'Điểm sáng', value: 'Thiện nguyện', detail: 'Hỗ trợ cộng đồng' },
      { label: 'Lưu ý', value: 'Bình tĩnh', detail: 'Trước hiệu ứng đám đông' },
    ],
    images: [
      {
        url: 'https://images.vietnamtourism.gov.vn/vn//images/2025/thang_5/0505.dai_le_vesak.png',
        caption: 'Đại lễ Vesak Liên hợp quốc tổ chức tại TP. Hồ Chí Minh. Ảnh: M.H.',
      },
      {
        url: 'https://media-cdn-v2.laodong.vn/Storage/NewsPortal/2021/11/4/970525/CHUA-GIAC-NGO-13.jpg',
        caption: 'Hình ảnh người lao động đến chùa Giác Ngộ nhận những suất cơm thiện nguyện.',
      },
      {
        url: 'https://cdn.nhandan.vn/images/ba7867a685a8dd52b97960548e569bde53c4b4d831f3aba33cd68aa585bc43224ed6bcc55d08347d76af2aeb9bd72a606e314b6897905e676134167d966c6a5e/2305222662815180360-7174.jpg',
        caption: 'Những vật phẩm nhỏ sử dụng để giao dịch trên không gian mạng là "công cụ" để các đối tượng tiếp cận nạn nhân và thực hiện hành vi lừa đảo.',
      },
      {
        url: 'https://file-dangcongsan.nhandan.vn/data/0/images/2023/07/10/upload_4702/edit-img4815-1688287347204487306990.png?dpi=150&quality=100&w=800',
        caption: 'Hành vi hóa trang thành Đức Phật livestream bán hàng trên TikTok.',
      },
      {
        url: 'https://cdn.img.kevesko.vn/img/07e8/05/11/29843664_0:0:1077:773_1440x900_80_0_1_fac12e3d2765ddef19bdba23f8633c00.jpg.webp?source-sid=not_sputnik_photo',
        caption: 'Hình ảnh Thích Minh Tuệ.',
      },
    ],
  },
  {
    id: 'phan-9',
    navLabel: 'IX. Giải pháp',
    title: 'GIẢI PHÁP ĐỂ TĂNG CƯỜNG ĐOÀN KẾT TÔN GIÁO',
    eyebrow: 'Hướng đi cần làm',
    icon: "heart",
    tone: 'sixth',
    layout: 'media-right',
    summary:
      'Muốn củng cố đoàn kết tôn giáo, cần kết hợp đối thoại, giáo dục, truyền thông tích cực, pháp luật nghiêm minh và giao lưu cộng đồng.',
    bullets: [
      'Xây dựng cơ chế đối thoại liên tôn qua diễn đàn, tọa đàm, lễ hội văn hóa.',
      'Nâng cao giáo dục về tự do tín ngưỡng, bình đẳng tôn giáo và trách nhiệm xã hội.',
      'Đẩy mạnh truyền thông tích cực, lan tỏa các câu chuyện hợp tác liên tôn.',
      'Củng cố pháp luật và xử lý nghiêm hành vi lợi dụng tôn giáo.',
      'Khuyến khích giao lưu cộng đồng, thăm hỏi và hoạt động chung ở địa phương.',
    ],
    callout:
      'Đoàn kết tôn giáo không chỉ đến từ chính sách, mà còn đến từ cách mỗi cộng đồng sống và làm việc với nhau hằng ngày.',
    tags: ['Đối thoại', 'Giáo dục', 'Truyền thông', 'Giao lưu'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1491438590914-bc09fcaaf77a?auto=format&fit=crop&w=1200&q=80',
        caption: 'Đối thoại để hiểu nhau hơn',
      },
    ],
  },
  {
    id: 'phan-10',
    navLabel: 'X. Trách nhiệm trẻ',
    title: 'TRÁCH NHIỆM CỦA CÁ NHÂN VÀ THẾ HỆ TRẺ',
    eyebrow: 'Hành động cụ thể',
    icon: "users",
    tone: 'sixth',
    layout: 'media-left',
    summary:
      'Thế hệ trẻ có vai trò quan trọng trong việc xây dựng hòa hợp tôn giáo bằng những hành động nhỏ nhưng thiết thực.',
    bullets: [
      'Tôn trọng người có tín ngưỡng khác và cư xử văn minh trong giao tiếp hằng ngày.',
      'Không chia sẻ tin chưa kiểm chứng hoặc nội dung thù hằn trên mạng xã hội.',
      'Tìm hiểu phong tục, lễ hội của các tôn giáo khác để giảm định kiến.',
      'Tham gia các hoạt động thiện nguyện, giao lưu liên tôn và làm sạch môi trường.',
      'Lắng nghe câu chuyện của người theo tôn giáo khác để hiểu thêm giá trị chung.',
    ],
    callout:
      'Đoàn kết tôn giáo không chỉ là việc của Nhà nước, mà là trách nhiệm của từng cá nhân.',
    tags: ['Tôn trọng', 'Tin chính thống', 'Thiện nguyện'],
    stats: [
      { label: 'Cách làm', value: 'Nhỏ nhưng đều', detail: 'Tạo thay đổi bền vững' },
      { label: 'Kết quả', value: 'Khoan dung', detail: 'Xã hội bền vững hơn' },
    ],
    images: [
      {
        url: '../images/z7884996146329_3475c3990c6a504e684e054c25f2c141.jpg',
        caption: 'Sự đa dạng tôn giáo hòa quyện trong văn hóa Việt Nam',
      },
      {
        url: '../images/z7884996146341_c14f0c565cc10703c3d7e7251abd174a.jpg',
        caption: 'Khối đại đoàn kết dân tộc vững chắc',
      },
    ],
  },
  {
    id: 'phan-11',
    navLabel: 'XI. Kết luận',
    title: 'KẾT LUẬN',
    eyebrow: 'Thông điệp cuối cùng',
    icon: "checkcircle",
    tone: 'sixth',
    layout: 'media-bottom',
    summary:
      'Tôn giáo ở Việt Nam là một phần quan trọng của đời sống tinh thần và văn hóa; đoàn kết tôn giáo góp phần giữ gìn an ninh, trật tự và phát triển đất nước.',
    bullets: [
      'Nhà nước tôn trọng quyền tự do tín ngưỡng, đồng thời ngăn chặn lợi dụng tôn giáo để trục lợi hay chia rẽ.',
      'Thực tiễn cho thấy nhiều tôn giáo tham gia tích cực vào công tác an sinh xã hội, đặc biệt trong đại dịch COVID-19.',
      'Bên cạnh chính sách và pháp luật, sự chủ động của mỗi cá nhân — nhất là thế hệ trẻ — là điều quyết định.',
    ],
    callout:
      'Khi mỗi người hành động đúng mực, tôn giáo sẽ trở thành nguồn lực tích cực, củng cố niềm tin và góp phần xây dựng Việt Nam hòa bình, tiến bộ.',
    tags: ['Kết luận', 'Niềm tin', 'Việt Nam hòa bình'],
    images: [
      {
        url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
        caption: 'Vì một Việt Nam hòa bình, tiến bộ',
      },
    ],
  },
];

function SectionSlideshow({ images }: { images: SlideImage[] }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setCurrentIndex(0);
  }, [images]);

  if (!images.length) return null;

  const currentImage = images[currentIndex];

  return (
    <div className="slideshow">
      <div className="slideshow-frame">
        <img
          src={currentImage.url}
          alt={currentImage.caption}
          className="slide-image"
        />
        <div className="slide-overlay" />
        <div className="slide-caption">{currentImage.caption}</div>
      </div>

      {images.length > 1 && (
        <>
          <button
            type="button"
            className="slide-nav slide-nav-prev"
            onClick={() =>
              setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
            }
            aria-label="Ảnh trước"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            className="slide-nav slide-nav-next"
            onClick={() => setCurrentIndex((prev) => (prev + 1) % images.length)}
            aria-label="Ảnh sau"
          >
            <ChevronRight size={20} />
          </button>
        </>
      )}
    </div>
  );
}

function SectionBlock({ section }: { section: SectionData }) {
  const media = (
    <div className="section-media">
      <SectionSlideshow images={section.images} />
      {section.stats && (
        <div className="stat-grid">
          {section.stats.map((stat) => (
            <div key={stat.label} className="stat-card">
              <p className="stat-label">{stat.label}</p>
              <p className="stat-value">{stat.value}</p>
              <p className="stat-detail">{stat.detail}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  const body = (
    <div className="section-copy">
      <p className="section-summary">{section.summary}</p>

      <ul className="bullet-list">
        {section.bullets.map((bullet) => (
          <li key={bullet}>
            <span className="bullet-dot" />
            <span>{bullet}</span>
          </li>
        ))}
      </ul>

      {section.callout && (
        <div className="callout-box">
          <span className="callout-icon">
            <Info size={18} />
          </span>
          <p>{section.callout}</p>
        </div>
      )}

      {section.tags && section.tags.length > 0 && (
        <div className="tag-row">
          {section.tags.map((tag) => (
            <span key={tag} className="tag-pill">
              {tag}
            </span>
          ))}
        </div>
      )}
    </div>
  );

  return (
    <section id={section.id} className={`section-card tone-${section.tone}`}>
      <div className="section-head">
        <div className="section-head-left">
          <span className="section-icon-badge"><SetIcon icon={section.icon} size={IconSize}/></span>
          <div>
            <p className="section-eyebrow">{section.eyebrow}</p>
            <h2 className="section-title">{section.title}</h2>
          </div>
        </div>
      </div>

      <div className={`section-grid ${section.layout}`}>
        {(section.layout === 'media-left' || section.layout === 'media-top') && media}
        {body}
        {(section.layout === 'media-right' || section.layout === 'media-bottom') && media}
      </div>
    </section>
  );
}

function SetIcon ({ icon, size }: { icon: string, size: number }) {
  const name = (icon || '').toLowerCase().replace(/[^a-z0-9]/g, '');

  const ICON_MAP: Record<string, any> = {
    alerttriangle: AlertTriangle,
    bookopen: BookOpen,
    checkcircle: CheckCircle,
    compass: Compass,
    globe: Globe,
    heart: Heart,
    info: Info,
    scale: Scale,
    shieldcheck: ShieldCheck,
    sparkles: Sparkles,
    users: Users,
  };

  const IconComponent = ICON_MAP[name];

  return IconComponent ? <IconComponent size={size} /> : null;
}

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState(SECTIONS[0].id);

  const sidebarItems = useMemo(
    () => SECTIONS.map((section) => ({
      id: section.id,
      label: section.navLabel,
      icon: section.icon,
    })),
    []
  );

  useEffect(() => {
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const position = window.scrollY + 140;

      for (const section of SECTIONS) {
        const element = document.getElementById(section.id);
        if (
          element &&
          position >= element.offsetTop &&
          position < element.offsetTop + element.offsetHeight
        ) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (!element) return;

    window.scrollTo({
      top: element.offsetTop - 84,
      behavior: 'smooth',
    });

    setActiveSection(id);

    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  };

  return (
    <div className={`app-shell ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      <header className="app-header">
        <div className="app-header-left">
          <button
            type="button"
            className="icon-button"
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            aria-label="Mở hoặc đóng mục lục"
          >
            <Menu size={20} />
          </button>

          <div className="brand">
            <div className="brand-mark">
              <Sparkles size={18} />
            </div>
            <div>
              <p className="brand-kicker">Kịch bản thuyết trình</p>
              <h1 className="brand-title">Tôn giáo ở Việt Nam</h1>
            </div>
          </div>
        </div>

        <button
          type="button"
          className="icon-button"
          onClick={() => setDarkMode((prev) => !prev)}
          aria-label="Chuyển chế độ sáng tối"
        >
          {darkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </header>

      <aside className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-inner">
          <p className="sidebar-title">Mục lục thuyết trình</p>

          {sidebarItems.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`sidebar-item ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => scrollToSection(item.id)}
            >
              <span className="sidebar-icon"><SetIcon icon={item.icon} size={IconSizeNav}/></span>
              <span className="sidebar-label">{item.label}</span>
            </button>
          ))}
        </div>
      </aside>

      <main className={`main-content ${isSidebarOpen ? 'sidebar-open' : 'sidebar-closed'}`}>
        <div className="page-shell">
          <section className="hero-card">
            <div className="hero-badge">
              <Landmark size={16} />
              <span>Chủ đề: Đoàn kết tôn giáo và trách nhiệm thế hệ trẻ</span>
            </div>

            <h2 className="hero-title">ĐOÀN KẾT TÔN GIÁO</h2>
          </section>

          <div className="content-stack">
            {SECTIONS.map((section) => (
              <SectionBlock key={section.id} section={section} />
            ))}
          </div>
        </div>
      </main>

      <footer className="app-footer">
        © 2026 Nhóm thuyết trình. Nội dung được dựng lại từ kịch bản gốc theo bố cục web dễ đọc hơn.
      </footer>
    </div>
  );
}
