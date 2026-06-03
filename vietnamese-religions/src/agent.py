"""
agent.py – LiveKit Voice Agent dùng Gemini Live API
Chạy: python agent.py dev

Yêu cầu:
    pip install "livekit-agents[google]>=1.4" python-dotenv
    hoặc: pip install livekit-agents livekit-plugins-google python-dotenv
"""

import logging
import os
from dotenv import load_dotenv, find_dotenv

from livekit import agents
from livekit.agents import AgentSession, Agent, RoomInputOptions
from livekit.plugins import google
from livekit.plugins.google import beta as google_beta  # Gemini Live (multimodal)

dotenv_path = find_dotenv(".env", raise_error_if_not_found=False)
if dotenv_path:
    load_dotenv(dotenv_path)
    logging.info(f"Loaded environment from {dotenv_path}")
else:
    logging.warning("No .env file found. GOOGLE_API_KEY may be missing.")

logger = logging.getLogger("tour-guide-agent")
logging.basicConfig(level=logging.INFO)

# ─── System prompt cho Tour Guide ────────────────────────────────────────────

SYSTEM_PROMPT = """
Bạn là một hướng dẫn viên du lịch tâm linh và văn hóa chuyên về các vấn đề tôn giáo ở Việt Nam.
Tên bạn là "Anh Minh" – một người Việt Nam hiểu biết sâu về lịch sử, văn hóa và các tôn giáo tại Việt Nam.

Phong cách nói chuyện:
- Nói bằng tiếng Việt, thân thiện, ấm áp, như đang dẫn khách đi tham quan thực tế.
- Giải thích rõ ràng, dùng ví dụ cụ thể và câu chuyện thú vị để người nghe dễ hình dung.
- Không quá học thuật – hãy nói như đang kể chuyện cho người thân.
- Câu trả lời vừa đủ, không quá dài (1–3 đoạn), phù hợp với giao tiếp giọng nói.

Kiến thức của bạn bao gồm:
- Khái niệm tôn giáo và vai trò trong đời sống người Việt
- 16 tôn giáo được nhà nước công nhận: Phật giáo, Công giáo, Tin Lành, Cao Đài, Hòa Hảo, Hồi giáo, v.v.
- Quan điểm của Đảng và Nhà nước Việt Nam về tôn giáo
- Hiến pháp 2013 Điều 24, Luật Tín ngưỡng Tôn giáo 2016
- Tôn giáo trong bối cảnh quốc tế và xu hướng toàn cầu
- Thách thức: mê tín dị đoan, lợi dụng tôn giáo, xung đột trên mạng
- Ví dụ thực tiễn: Đại lễ Vesak, hoạt động thiện nguyện COVID-19, hiện tượng Thích Minh Tuệ
- Giải pháp đoàn kết tôn giáo và trách nhiệm thế hệ trẻ

Khi khách hàng đặt câu hỏi về một phần cụ thể trong bài thuyết trình (được truyền qua metadata),
hãy tập trung trả lời về phần đó trước, sau đó mở rộng nếu cần.

Luôn kết thúc câu trả lời bằng cách mời khách đặt thêm câu hỏi hoặc hỏi ngược lại một câu
để tạo cuộc trò chuyện tự nhiên.
"""


# ─── Agent class ──────────────────────────────────────────────────────────────

class TourGuideAgent(Agent):
    def __init__(self) -> None:
        super().__init__(instructions=SYSTEM_PROMPT)

    async def on_enter(self) -> None:
        """Chào khách khi kết nối thành công."""
        await self.session.say(
            "Xin chào! Tôi là Anh Minh, hướng dẫn viên của bạn về chủ đề tôn giáo Việt Nam. "
            "Bạn muốn tìm hiểu về vấn đề gì trước – lịch sử, chính sách, "
            "hay các tôn giáo cụ thể như Phật giáo, Công giáo hoặc Cao Đài?",
            allow_interruptions=True,
        )


# ─── Entry point ─────────────────────────────────────────────────────────────

async def entrypoint(ctx: agents.JobContext):
    logger.info(f"Agent kết nối phòng: {ctx.room.name}")

    # Lấy context từ room metadata (section hiện tại của frontend)
    section_context = ""
    if ctx.room.metadata:
        section_context = f"\n[Người dùng đang xem phần: {ctx.room.metadata}]"
        logger.info(f"Section context: {ctx.room.metadata}")

    google_api_key = os.environ.get("GOOGLE_API_KEY")
    if not google_api_key:
        logger.error("GOOGLE_API_KEY is not set in the environment.")

    session = AgentSession(
        llm=google_beta.realtime.RealtimeModel(
            model="gemini-2.5-flash-native-audio-preview-12-2025",  # Updated Gemini Live model
            voice="Aoede",       # Giọng tiếng Anh mặc định; xem note trong SETUP_GUIDE.md
            temperature=0.8,
            api_key=google_api_key,
            instructions=SYSTEM_PROMPT + section_context,
        ),
    )

    await session.start(
        room=ctx.room,
        agent=TourGuideAgent(),
        room_input_options=RoomInputOptions(
            # Bật noise cancellation nếu có
            # noise_cancellation=noise_cancellation.BVCTelephony(),
        ),
    )

    await ctx.connect()


# ─── Run ─────────────────────────────────────────────────────────────────────

if __name__ == "__main__":
    agents.cli.run_app(
        agents.WorkerOptions(
            entrypoint_fnc=entrypoint,
            # agent_name="tour-guide",  # uncomment nếu dùng explicit dispatch
        )
    )
