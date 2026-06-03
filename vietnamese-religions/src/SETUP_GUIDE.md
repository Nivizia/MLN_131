# 🎙️ Hướng dẫn tích hợp LiveKit + Gemini Tour Guide AI

Tài liệu này hướng dẫn **các bước bạn cần tự thực hiện** để Tour Guide AI
chạy được trên dự án. Tôi đã viết sẵn toàn bộ code – bạn chỉ cần làm theo
từng bước dưới đây.

---

## 📁 Các file đã được chuẩn bị sẵn

| File | Mục đích |
|------|----------|
| `TourGuideWidget.tsx` | React component – nút FAB + giao diện giọng nói |
| `TourGuideWidget.css` | Style cho widget |
| `App_integration_patch.tsx` | Hướng dẫn 3 thay đổi cần thêm vào `App.tsx` |
| `agent.py` | Python backend – AI agent dùng Gemini Live |
| `token-server.js` | Node.js backend – cấp JWT token cho LiveKit |
| `.env.example` | Mẫu biến môi trường |

---

## Phần 1 – Lấy API Keys & tài khoản

### 1.1 Tạo tài khoản LiveKit Cloud (miễn phí)

1. Truy cập **https://cloud.livekit.io** → Sign up
2. Tạo một **Project** mới (đặt tên tuỳ ý, ví dụ: `tour-guide`)
3. Vào **Settings → Keys** → **Create API Key**
4. Lưu lại 3 thứ:
   - `LIVEKIT_URL` → dạng `wss://your-project.livekit.cloud`
   - `LIVEKIT_API_KEY` → dạng `APIxxxxxxxxx`
   - `LIVEKIT_API_SECRET` → chuỗi dài ~50 ký tự

> ⚠️ **Quan trọng:** Free tier của LiveKit Cloud đủ để chạy demo. Không cần
> thẻ tín dụng cho bước đầu.

---

### 1.2 Lấy Gemini API Key (Google AI Studio – miễn phí)

1. Truy cập **https://aistudio.google.com/app/apikey**
2. Đăng nhập bằng tài khoản Google
3. Nhấn **"Create API key"** → chọn project Google Cloud (hoặc tạo mới)
4. Copy API key dạng `AIzaSyxxxxxxxxxxxxxxxxx`

> ✅ Gemini 2.0 Flash có **free tier** rất rộng – phù hợp hoàn toàn cho demo.

---

## Phần 2 – Cấu trúc thư mục đề xuất

```
my-project/
├── frontend/                ← React app (chứa App.tsx của bạn)
│   ├── src/
│   │   ├── App.tsx
│   │   ├── TourGuideWidget.tsx   ← copy vào đây
│   │   └── TourGuideWidget.css  ← copy vào đây
│   ├── .env                      ← tạo mới từ .env.example
│   └── package.json
│
├── backend/
│   ├── token-server.js      ← copy vào đây
│   ├── agent.py             ← copy vào đây
│   ├── .env                 ← tạo mới từ .env.example
│   └── requirements.txt
```

---

## Phần 3 – Cài đặt dependencies

### 3.1 Frontend (React)

```bash
cd frontend
npm install @livekit/components-react @livekit/components-styles livekit-client
```

### 3.2 Backend – Token Server (Node.js)

```bash
cd backend
npm init -y
npm install express livekit-server-sdk cors dotenv
```

### 3.3 Backend – AI Agent (Python)

```bash
cd backend
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

pip install "livekit-agents[google]>=1.4" python-dotenv
# Hoặc tách riêng:
# pip install livekit-agents livekit-plugins-google python-dotenv
```

---

## Phần 4 – Tạo file `.env`

Tạo file `.env` trong thư mục **backend/** (và copy 2 dòng VITE_ vào
frontend/.env):

```env
# LiveKit
LIVEKIT_API_KEY=APIxxxxxxxxxxxxxxxxxx
LIVEKIT_API_SECRET=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
LIVEKIT_URL=wss://your-project.livekit.cloud

# Gemini
GOOGLE_API_KEY=AIzaSyxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Frontend Vite (thêm vào frontend/.env)
VITE_TOKEN_ENDPOINT=http://localhost:3001/api/token
VITE_LIVEKIT_URL=wss://your-project.livekit.cloud
```

> ⚠️ **Không commit file `.env` lên git!** Thêm `.env` vào `.gitignore`.

---

## Phần 5 – Tích hợp TourGuideWidget vào App.tsx

Mở file `App.tsx` và thêm **3 chỗ** theo hướng dẫn trong
`App_integration_patch.tsx`:

**Thêm 1** – Import ở đầu file:
```tsx
import TourGuideWidget from "./TourGuideWidget";
import "./TourGuideWidget.css";
```

**Thêm 2** – Không cần thêm gì vì `activeSection` đã có trong App.tsx.

**Thêm 3** – Thêm component vào cuối JSX, ngay trước thẻ đóng `</div>` của
`app-shell`:
```tsx
{/* AI Tour Guide Widget */}
<TourGuideWidget
  activeSectionId={activeSection}
  tokenEndpoint={import.meta.env.VITE_TOKEN_ENDPOINT}
  livekitUrl={import.meta.env.VITE_LIVEKIT_URL}
/>
```

---

## Phần 6 – Chạy dự án

Cần **mở 3 terminal** chạy song song:

### Terminal 1 – Frontend
```bash
cd frontend
npm run dev
# Chạy tại http://localhost:5173
```

### Terminal 2 – Token Server
```bash
cd backend
node token-server.js
# Chạy tại http://localhost:3001
```

### Terminal 3 – AI Agent
```bash
cd backend
source venv/bin/activate
python agent.py dev
# Agent đăng ký với LiveKit Cloud và chờ người dùng kết nối
```

> 📌 **Thứ tự quan trọng:** Chạy agent trước (Terminal 3), sau đó mới mở
> trình duyệt và nhấn nút Tour Guide trong giao diện.

---

## Phần 7 – Kiểm tra hoạt động

1. Mở `http://localhost:5173` trên trình duyệt
2. Nhìn góc dưới bên phải → thấy nút **"Tour Guide AI"** màu tím
3. Nhấn vào nút → browser hỏi quyền microphone → nhấn **Allow**
4. Chờ vài giây → AI sẽ chào bạn bằng tiếng Việt
5. Hỏi câu hỏi về tôn giáo Việt Nam!

---

## Phần 8 – Lưu ý quan trọng về giọng nói tiếng Việt

**Gemini Live API hiện tại hỗ trợ tiếng Việt ở mức độ hạn chế:**

- Model `gemini-2.0-flash-live-001` có thể **hiểu** tiếng Việt tốt
- **Giọng đọc** (TTS) của Gemini Live chủ yếu là giọng tiếng Anh
- Có thể AI sẽ **trả lời bằng tiếng Anh** dù bạn hỏi bằng tiếng Việt

**Giải pháp thay thế nếu cần giọng Việt:**

Thay vì dùng `google_beta.realtime.RealtimeModel`, có thể dùng pipeline:
```python
# Trong agent.py, thay RealtimeModel bằng pipeline riêng:
session = AgentSession(
    stt=google.STT(model="chirp_2", language="vi-VN"),  # Nhận dạng giọng Việt
    llm=google.LLM(model="gemini-2.0-flash"),            # Gemini text
    tts=google.TTS(language="vi-VN", gender="MALE"),     # Đọc tiếng Việt
)
```

Pipeline này sẽ có giọng Việt tự nhiên hơn nhưng có độ trễ cao hơn ~0.5s.

---

## Phần 9 – Deploy lên production (tuỳ chọn)

Khi muốn đưa lên internet:

| Thành phần | Gợi ý deploy |
|------------|-------------|
| Frontend | Vercel / Netlify (miễn phí) |
| Token Server | Railway / Render (free tier) |
| AI Agent | Railway / Render / VPS |

**Lưu ý quan trọng khi deploy:**
- Cập nhật `VITE_TOKEN_ENDPOINT` trong `.env` của frontend thành URL thật
- Cấu hình CORS trong `token-server.js` để chỉ cho phép domain của bạn
- Agent Python cần chạy liên tục → dùng `screen`, `pm2`, hoặc Docker

---

## Phần 10 – Xử lý lỗi thường gặp

| Lỗi | Nguyên nhân | Cách sửa |
|-----|-------------|----------|
| `Không thể kết nối` | Token server chưa chạy | Chạy `node token-server.js` |
| `Lỗi micro` | Chưa cấp quyền microphone | Vào Settings trình duyệt → allow mic |
| Agent không trả lời | `agent.py` chưa chạy | Chạy `python agent.py dev` |
| `GOOGLE_API_KEY invalid` | API key sai hoặc thiếu | Kiểm tra file `.env` |
| `CORS error` | Backend thiếu CORS | Đã có trong `token-server.js` |
| Giọng AI nói tiếng Anh | Gemini TTS chưa hỗ trợ Việt đầy đủ | Xem Phần 8 |

---

## Tài liệu tham khảo

- [LiveKit Agents Python Docs](https://docs.livekit.io/agents/overview/)
- [LiveKit Components React](https://docs.livekit.io/components/react/)
- [Gemini Live API](https://ai.google.dev/api/multimodal-live)
- [Google AI Studio](https://aistudio.google.com)
- [LiveKit Cloud Console](https://cloud.livekit.io)

---

*Được tạo bởi Claude – Anthropic | Dự án Tour Guide Tôn giáo Việt Nam*
