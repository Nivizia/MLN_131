/**
 * token-server.js
 * Backend Node.js/Express đơn giản để cấp LiveKit token
 *
 * Chạy: node token-server.js
 * Cổng mặc định: 3001
 *
 * Cài: npm install express livekit-server-sdk cors dotenv
 */

require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { AccessToken } = require("livekit-server-sdk");

const app = express();
app.use(cors());
app.use(express.json());

const {
  LIVEKIT_API_KEY,
  LIVEKIT_API_SECRET,
  LIVEKIT_URL,
  PORT = 3001,
} = process.env;

if (!LIVEKIT_API_KEY || !LIVEKIT_API_SECRET || !LIVEKIT_URL) {
  console.error(
    "❌  Thiếu biến môi trường: LIVEKIT_API_KEY, LIVEKIT_API_SECRET, LIVEKIT_URL"
  );
  process.exit(1);
}

/**
 * GET /api/token?section=phan-1
 * Trả về { serverUrl, roomName, participantName, participantToken }
 */
app.get("/api/token", async (req, res) => {
  try {
    const section = req.query.section ?? "general";
    const roomName = `tour-guide-room-${Date.now()}`;
    const participantName = `user-${Math.random().toString(36).slice(2, 8)}`;

    const token = new AccessToken(LIVEKIT_API_KEY, LIVEKIT_API_SECRET, {
      identity: participantName,
      ttl: "1h",
      // Truyền section đang xem vào metadata để agent biết context
      metadata: section,
    });

    token.addGrant({
      room: roomName,
      roomJoin: true,
      canPublish: true,       // user publish microphone
      canSubscribe: true,     // user nhận audio từ agent
      canPublishData: true,
    });

    const participantToken = await token.toJwt();

    res.json({
      serverUrl: LIVEKIT_URL,
      roomName,
      participantName,
      participantToken,
    });
  } catch (err) {
    console.error("Lỗi tạo token:", err);
    res.status(500).json({ error: "Không thể tạo token" });
  }
});

app.get("/health", (_, res) => res.json({ status: "ok" }));

app.listen(PORT, () => {
  console.log(`✅  Token server đang chạy tại http://localhost:${PORT}`);
  console.log(`    Thử: curl http://localhost:${PORT}/api/token`);
});
