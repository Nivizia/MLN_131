import React, { useState, useEffect } from 'react';
import './App.css';
import { 
  Sun, Moon, BookOpen, Compass, ShieldCheck, 
  AlertTriangle, Users, Heart, ChevronLeft, ChevronRight,
  Sparkles, Scale, Info, CheckCircle, Menu
} from 'lucide-react';

// --- ĐỊNH NGHĨA DỮ LIỆU SLIDESHOW ---
interface SlideImage {
  url: string;
  caption: string;
}

interface PresentationSection {
  id: string;
  navLabel: string;
  title: string;
  icon: React.ReactNode;
  styleType: 'spiritual' | 'neutral' | 'legal' | 'alert' | 'action' | 'conclusion';
  images: SlideImage[];
}

const SECTIONS_DATA: PresentationSection[] = [
  {
    id: 'mo-dau',
    navLabel: 'Mở đầu',
    title: 'MỞ ĐẦU',
    icon: <Sparkles size={20} className="section-icon" />,
    styleType: 'spiritual',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=1200&q=80',
        caption: 'Sự đa dạng tôn giáo hòa quyện trong văn hóa Việt Nam',
      },
      {
        url: 'https://images.unsplash.com/photo-1548625361-155de0cbb55a?auto=format&fit=crop&w=1200&q=80',
        caption: 'Khối đại đoàn kết dân tộc vững chắc',
      },
    ],
  },
  {
    id: 'phan-1',
    navLabel: 'I. Tôn giáo là gì',
    title: 'I. TÔN GIÁO LÀ GÌ?',
    icon: <BookOpen size={20} className="section-icon" />,
    styleType: 'spiritual',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1609137144813-2dbe48dc0627?auto=format&fit=crop&w=1200&q=80',
        caption: 'Hệ thống niềm tin và chuẩn mực đạo đức',
      },
    ],
  },
  {
    id: 'phan-2',
    navLabel: 'II. Công nhận',
    title: 'II. TÔN GIÁO Ở VIỆT NAM VÀ CÔNG NHẬN HIỆN NAY',
    icon: <Compass size={20} className="section-icon" />,
    styleType: 'neutral',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=1200&q=80',
        caption: '16 tôn giáo chính thức được công nhận',
      },
    ],
  },
  {
    id: 'phan-3',
    navLabel: 'III. Quan điểm Đảng',
    title: 'III. QUAN ĐIỂM CỦA ĐẢNG VÀ NHÀ NƯỚC',
    icon: <ShieldCheck size={20} className="section-icon" />,
    styleType: 'legal',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
        caption: 'Tôn trọng nhu cầu tinh thần của nhân dân',
      },
    ],
  },
  {
    id: 'phan-4',
    navLabel: 'IV. Hiến pháp',
    title: 'IV. HIẾN PHÁP VÀ PHÁP LUẬT',
    icon: <Scale size={20} className="section-icon" />,
    styleType: 'legal',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
        caption: 'Bảo đảm tự do tín ngưỡng trong pháp luật',
      },
    ],
  },
  {
    id: 'phan-5',
    navLabel: 'V. Chính sách',
    title: 'V. CHÍNH SÁCH HỖ TRỢ ĐOÀN KẾT TÔN GIÁO',
    icon: <Info size={20} className="section-icon" />,
    styleType: 'legal',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1200&q=80',
        caption: 'Tầm nhìn chính sách giai đoạn mới',
      },
    ],
  },
  {
    id: 'phan-6',
    navLabel: 'VI. Thách thức',
    title: 'VI. THỰC TIỄN & THÁCH THỨC',
    icon: <AlertTriangle size={20} className="section-icon" />,
    styleType: 'alert',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
        caption: 'Cảnh giác trước trục lợi và mê tín dị đoan',
      },
    ],
  },
  {
    id: 'phan-7',
    navLabel: 'VII. Ví dụ thực tiễn',
    title: 'VII. VÍ DỤ THỰC TIỄN ĐIỂN HÌNH',
    icon: <Users size={20} className="section-icon" />,
    styleType: 'neutral',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1461532257341-38e413092c5e?auto=format&fit=crop&w=1200&q=80',
        caption: 'Đoàn kết trong đại dịch COVID-19',
      },
    ],
  },
  {
    id: 'phan-8',
    navLabel: 'VIII. Giải pháp',
    title: 'VIII. GIẢI PHÁP TĂNG CƯỜNG ĐOÀN KẾT',
    icon: <Heart size={20} className="section-icon" />,
    styleType: 'action',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=1200&q=80',
        caption: 'Đối thoại văn hóa và giao lưu liên tôn',
      },
    ],
  },
  {
    id: 'phan-9',
    navLabel: 'IX. Trách nhiệm trẻ',
    title: 'IX. TRÁCH NHIỆM CỦA THẾ HỆ TRẺ',
    icon: <Users size={20} className="section-icon" />,
    styleType: 'action',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=80',
        caption: 'Hành động nhỏ, ý nghĩa lớn',
      },
    ],
  },
  {
    id: 'phan-10',
    navLabel: 'Kết luận',
    title: 'X. KẾT LUẬN',
    icon: <CheckCircle size={20} className="section-icon" />,
    styleType: 'conclusion',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=1200&q=80',
        caption: 'Vì một Việt Nam hòa bình, tiến bộ',
      },
    ],
  },
];

// --- SLIDESHOW COMPONENT ---
const SectionSlideshow: React.FC<{ images: SlideImage[] }> = ({ images }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  if (!images || images.length === 0) return null;

  return (
    <div className="slideshow">
      <div className="slideshow-frame">
        <img src={images[currentIndex].url} alt={images[currentIndex].caption} className="slide-image" />
        <div className="slide-mask" />
        <div className="slide-caption">
          {images[currentIndex].caption}
        </div>
      </div>
      {images.length > 1 && (
        <>
          <button onClick={() => setCurrentIndex((currentIndex - 1 + images.length) % images.length)} className="slide-nav slide-nav-prev"><ChevronLeft/></button>
          <button onClick={() => setCurrentIndex((currentIndex + 1) % images.length)} className="slide-nav slide-nav-next"><ChevronRight /></button>
        </>
      )}
    </div>
  );
};

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [activeSection, setActiveSection] = useState('mo-dau');

  // Xử lý Scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150;
      for (const section of SECTIONS_DATA) {
        const el = document.getElementById(section.id);
        if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(section.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({ top: el.offsetTop - 80, behavior: 'smooth' });
      setActiveSection(id);
      if (window.innerWidth < 1024) setIsSidebarOpen(false); // Đóng sidebar trên mobile sau khi click
    }
  };

  const getSectionStyle = (type: string) => {
    switch (type) {
      case 'spiritual':
        return 'section-card section-spiritual';
      case 'legal':
        return 'section-card section-legal';
      case 'alert':
        return 'section-card section-alert';
      case 'action':
        return 'section-card section-action';
      case 'conclusion':
        return 'section-card section-conclusion';
      default:
        return 'section-card section-neutral';
    }
  };

  return (
    <div className={`app ${darkMode ? 'theme-dark' : 'theme-light'}`}>
      
      
      <nav className="app-header">
        <div className="app-header-left">
          <button
            onClick={() => setIsSidebarOpen((prev) => !prev)}
            className="sidebar-toggle"
          >
            <Menu className="icon icon-menu" />
          </button>
          <div className="brand">
            <Sparkles className="icon icon-accent" />
            <span className="brand-name">Tôn Giáo Việt Nam</span>
          </div>
        </div>

        <div className="app-header-right">
          <button onClick={() => setDarkMode(!darkMode)} className="theme-toggle">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      
      <aside className={`app-sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-inner">
          <div className="sidebar-title">Mục lục thuyết trình</div>
          {SECTIONS_DATA.map((sec) => (
            <button
              key={sec.id}
              onClick={() => scrollTo(sec.id)}
              className={`app-nav-item ${activeSection === sec.id ? 'active' : ''}`}
            >
              <span className="nav-icon">{sec.icon}</span>
              <span className="nav-label">{sec.navLabel}</span>
            </button>
          ))}
        </div>
      </aside>

      
      {isSidebarOpen && (
        <div 
          className="app-overlay"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      
      <main className={`app-main ${isSidebarOpen ? 'sidebar-open' : ''}`}>
        <div className="page-container">
          
          <div className="hero">
            <h1 className="hero-title">
              ĐOÀN KẾT TÔN GIÁO
            </h1>
            <div className="hero-divider" />
          </div>

          
          <div className="sections">
            
            <section id="mo-dau" className={`app-section ${getSectionStyle('spiritual')}`}>
              <h2 className="section-title">
                <Sparkles size={20} className="section-icon" /> MỞ ĐẦU
              </h2>
              <div className="section-copy">
                <p className="section-paragraph">Tôn giáo ở Việt Nam không chỉ là vấn đề tâm linh mà còn là biểu hiện văn hóa, lịch sử và đời sống xã hội. Từ Phật giáo, Công giáo, Tin Lành đến Cao Đài, Hòa Hảo, Hồi giáo và các tín ngưỡng dân gian, Việt Nam là một đất nước đa tôn giáo, đa tín ngưỡng.</p>
                <p className="section-highlight">Do đó, đoàn kết tôn giáo là một phần quan trọng của khối đại đoàn kết dân tộc.</p>
              </div>
              <SectionSlideshow images={SECTIONS_DATA[0].images} />
            </section>

            
            <section id="phan-1" className={`app-section ${getSectionStyle('spiritual')}`}>
              <h2 className="section-title">
                <BookOpen size={20} className="section-icon" /> I. TÔN GIÁO LÀ GÌ?
              </h2>
              <ul className="section-list">
                <li>• <strong>Khái niệm:</strong> Hệ thống niềm tin, giáo lý, nghi lễ và tổ chức của con người đối với một siêu nhiên.</li>
                <li>• <strong>Tại Việt Nam:</strong> Là một hình thái ý thức xã hội, chỗ dựa tinh thần và nơi nuôi dưỡng truyền thống nhân ái.</li>
              </ul>
              <div className="feature-grid">
                <div className="feature-pill">☸️ Phật giáo: Từ bi & Trí tuệ</div>
                <div className="feature-pill">✝️ Công giáo: Bác ái & Trách nhiệm</div>
                <div className="feature-pill">☪️ Hồi giáo: Đức tin & Kỷ luật</div>
              </div>
              <SectionSlideshow images={SECTIONS_DATA[1].images} />
            </section>

            {/* PHẦN II */}
            <section id="phan-2" className={`app-section ${getSectionStyle('neutral')}`}>
              <h2 className="section-title">
                <Compass size={20} className="section-icon" /> II. CÔNG NHẬN HIỆN NAY
              </h2>
              <p className="section-text">Nhà nước công nhận <span className="bold-accent">16</span> tôn giáo chính thức.</p>
              <div className="pill-list">
                {['Phật giáo', 'Công giáo', 'Tin Lành', 'Cao Đài', 'Hòa Hảo', 'Hồi giáo', 'Bửu Sơn Kỳ Hương'].map(t => (
                  <span key={t} className="pill-tag">{t}</span>
                ))}
              </div>
              <SectionSlideshow images={SECTIONS_DATA[2].images} />
            </section>

            {/* PHẦN III & IV (Gộp cho gọn) */}
            <section id="phan-3" className={`app-section ${getSectionStyle('legal')}`}>
              <h2 className="section-title">
                <ShieldCheck size={20} className="section-icon" /> III & IV. QUAN ĐIỂM VÀ PHÁP LUẬT
              </h2>
              <div className="info-box">
                 <h4 className="info-box-title">Điều 24 Hiến pháp 2013:</h4>
                 <p className="info-box-text">"Công dân có quyền tự do tín ngưỡng, tôn giáo. Các tôn giáo bình đẳng trước pháp luật."</p>
              </div>
              <p className="section-text">Đảng xác định tôn giáo là nhu cầu tinh thần, không bài trừ, tôn trọng sự khác biệt nhưng phải tuân thủ pháp luật.</p>
              <SectionSlideshow images={SECTIONS_DATA[3].images} />
            </section>

            {/* PHẦN VI - THÁCH THỨC */}
            <section id="phan-6" className={`app-section ${getSectionStyle('alert')}`}>
              <h2 className="section-title section-title-strong">
                <AlertTriangle size={20} className="section-icon" /> VI. THÁCH THỨC & THỰC TIỄN
              </h2>
              <div className="alert-grid">
                <div className="alert-card">
                  <span className="alert-mark">!</span>
                  <p>Lợi dụng tôn giáo để trục lợi, mê tín dị đoan (thỉnh vong, bán bùa...).</p>
                </div>
                <div className="alert-card">
                  <span className="alert-mark">!</span>
                  <p>Kích động chia rẽ, chống phá chính sách đại đoàn kết.</p>
                </div>
              </div>
              <SectionSlideshow images={SECTIONS_DATA[6].images} />
            </section>

            {/* PHẦN VII - VÍ DỤ (Thích Minh Tuệ...) */}
            <section id="phan-7" className={`app-section ${getSectionStyle('neutral')}`}>
               <h2 className="section-title">
                <Users size={20} className="section-icon" /> VII. CÁC VÍ DỤ ĐIỂN HÌNH
              </h2>
              <div className="example-grid">
                <div>
                  <h4 className="example-title">Đại dịch COVID-19:</h4>
                  <p className="example-text">Các tôn giáo mở bếp ăn, tặng thuốc men, vận chuyển oxy...</p>
                </div>
                <div className="highlight-box">
                  <h4 className="highlight-title">Hiện tượng Thích Minh Tuệ (2024):</h4>
                  <p className="example-text">Bài học về hiệu ứng đám đông, trào lưu mạng xã hội cần sự bình tĩnh và tôn trọng luật pháp.</p>
                </div>
              </div>
              <SectionSlideshow images={SECTIONS_DATA[7].images} />
            </section>

            {/* PHẦN IX - TRÁCH NHIỆM TRẺ */}
            <section id="phan-9" className={`app-section ${getSectionStyle('action')}`}>
              <h2 className="section-title">
                <Heart size={20} className="section-icon" /> IX. TRÁCH NHIỆM THẾ HỆ TRẺ
              </h2>
              <p className="section-text">Chúng ta đóng góp bằng cách nào?</p>
              <div className="action-grid">
                <div className="action-card">✅ Tôn trọng sự khác biệt tín ngưỡng.</div>
                <div className="action-card">✅ Không chia sẻ tin giả thù hằn.</div>
                <div className="action-card">✅ Tìm hiểu văn hóa lễ hội tôn giáo.</div>
                <div className="action-card">✅ Tham gia thiện nguyện cộng đồng.</div>
              </div>
              <SectionSlideshow images={SECTIONS_DATA[9].images} />
            </section>

            {/* KẾT LUẬN */}
            <section id="phan-10" className={`app-section section-conclusion`}>
              <h2 className="section-title section-title-conclusion">X. KẾT LUẬN</h2>
              <p className="conclusion-text">
                Tôn giáo là nguồn lực văn hóa quý báu. Đoàn kết tôn giáo là nền tảng cốt lõi để xây dựng một Việt Nam hòa bình, ổn định và giàu mạnh.
              </p>
            </section>
          </div>
        </div>
      </main>

      <footer className={`py-8 text-center text-xs opacity-50 border-t ${darkMode ? 'border-white/10' : 'border-orange-200'}`}>
        © 2026 Nhóm Thuyết Trình. Nội dung cập nhật thực tiễn Việt Nam.
      </footer>
    </div>
  );
}