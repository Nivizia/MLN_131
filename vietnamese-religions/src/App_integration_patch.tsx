/**
 * App.tsx – PATCH: Chỉ thêm 3 thay đổi vào file App.tsx gốc của bạn
 * Tìm từng đoạn comment "THÊM" bên dưới và áp dụng vào App.tsx
 */

// ─── THÊM 1: Import ở đầu file (sau dòng import lucide-react) ────────────────
import TourGuideWidget from "./TourGuideWidget";
import "./TourGuideWidget.css";
// ─────────────────────────────────────────────────────────────────────────────


// ─── THÊM 2: Trong component App(), thêm state activeSection đã có sẵn ───────
// (bạn đã có: const [activeSection, setActiveSection] = useState(SECTIONS[0].id);)
// Không cần thêm gì — chỉ cần dùng activeSection đã có để truyền xuống.
// ─────────────────────────────────────────────────────────────────────────────


// ─── THÊM 3: Trong JSX, thêm <TourGuideWidget> trước </div> đóng app-shell ───
//
// Tìm đoạn cuối trong return() của App:
//
//   <footer className="app-footer">...</footer>
// </div>   ← đây là thẻ đóng của app-shell
//
// Thêm <TourGuideWidget> VÀO TRƯỚC thẻ đóng đó:
//
//   <footer className="app-footer">...</footer>
//
//   {/* AI Tour Guide Widget */}
//   <TourGuideWidget
//     activeSectionId={activeSection}
//     tokenEndpoint={import.meta.env.VITE_TOKEN_ENDPOINT}
//     livekitUrl={import.meta.env.VITE_LIVEKIT_URL}
//   />
// </div>
// ─────────────────────────────────────────────────────────────────────────────
