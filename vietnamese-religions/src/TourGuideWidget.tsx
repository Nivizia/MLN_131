// TourGuideWidget.tsx
// Drop this component vào App.tsx — xem hướng dẫn tích hợp trong SETUP_GUIDE.md

import { useEffect, useRef, useState, useCallback } from "react";
import {
  LiveKitRoom,
  useVoiceAssistant,
  BarVisualizer,
  RoomAudioRenderer,
  VoiceAssistantControlBar,
  DisconnectButton,
} from "@livekit/components-react";
import "@livekit/components-styles";

type AgentState =
  | "disconnected"
  | "connecting"
  | "initializing"
  | "listening"
  | "thinking"
  | "speaking";
import { MediaDeviceFailure } from "livekit-client";
import { Mic, MicOff, X, MessageSquare, Loader2, Bot } from "lucide-react";

// ─── Types ───────────────────────────────────────────────────────────────────

interface TourGuideWidgetProps {
  /** ID của section đang hiển thị trên màn hình (dùng để AI context-aware) */
  activeSectionId?: string;
  /** Token endpoint trên backend của bạn */
  tokenEndpoint?: string;
  /** LiveKit server URL */
  livekitUrl?: string;
}

interface ConnectionDetails {
  serverUrl: string;
  roomName: string;
  participantName: string;
  participantToken: string;
}

// ─── Constants ────────────────────────────────────────────────────────────────

const DEFAULT_TOKEN_ENDPOINT =
  import.meta.env.VITE_TOKEN_ENDPOINT ?? "http://localhost:7880/api/token";
const DEFAULT_LIVEKIT_URL =
  import.meta.env.VITE_LIVEKIT_URL ?? "wss://your-project.livekit.cloud";

// ─── Inner voice UI (rendered inside LiveKitRoom) ─────────────────────────────

function VoiceUI({ onClose }: { onClose: () => void }) {
  const { state, audioTrack } = useVoiceAssistant();

  const stateLabel: Record<AgentState, string> = {
    disconnected: "Đã ngắt kết nối",
    connecting: "Đang kết nối…",
    initializing: "Đang khởi động AI…",
    listening: "Đang lắng nghe bạn…",
    thinking: "Đang suy nghĩ…",
    speaking: "Đang nói…",
  };

  const stateColor: Record<AgentState, string> = {
    disconnected: "#94a3b8",
    connecting: "#f59e0b",
    initializing: "#f59e0b",
    listening: "#22c55e",
    thinking: "#3b82f6",
    speaking: "#a855f7",
  };

  return (
    <div className="tg-voice-ui">
      {/* Header */}
      <div className="tg-voice-header">
        <div className="tg-agent-avatar">
          <Bot size={22} />
        </div>
        <div className="tg-agent-info">
          <span className="tg-agent-name">Tour Guide AI</span>
          <span
            className="tg-agent-status"
            style={{ color: stateColor[state] }}
          >
            {stateLabel[state] ?? state}
          </span>
        </div>
        <button className="tg-close-btn" onClick={onClose} aria-label="Đóng">
          <X size={18} />
        </button>
      </div>

      {/* Visualizer */}
      <div className="tg-visualizer">
        <BarVisualizer
          state={state}
          barCount={32}
          trackRef={audioTrack}
          style={{ width: "100%", height: "80px" }}
          options={{ minHeight: 4 }}
        />
      </div>

      {/* Hint text */}
      <p className="tg-hint">
        {state === "listening"
          ? "Hãy đặt câu hỏi về chủ đề tôn giáo Việt Nam…"
          : state === "speaking"
            ? "Tour guide đang trình bày…"
            : "Nhấn micro để bắt đầu hỏi"}
      </p>

      {/* Controls */}
      <VoiceAssistantControlBar controls={{ leave: false }} />

      {/* Renders agent audio */}
      <RoomAudioRenderer />
    </div>
  );
}

// ─── Main Widget ──────────────────────────────────────────────────────────────

export default function TourGuideWidget({
  activeSectionId,
  tokenEndpoint = DEFAULT_TOKEN_ENDPOINT,
  livekitUrl = DEFAULT_LIVEKIT_URL,
}: TourGuideWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [connectionDetails, setConnectionDetails] =
    useState<ConnectionDetails | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch connection token từ backend
  const connect = useCallback(async () => {
    setIsConnecting(true);
    setError(null);
    try {
      const url = new URL(tokenEndpoint);
      // Truyền context section hiện tại cho agent
      if (activeSectionId) {
        url.searchParams.set("section", activeSectionId);
      }
      const res = await fetch(url.toString());
      if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
      const data: ConnectionDetails = await res.json();
      setConnectionDetails(data);
      setIsOpen(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Không thể kết nối. Kiểm tra backend.",
      );
    } finally {
      setIsConnecting(false);
    }
  }, [tokenEndpoint, activeSectionId]);

  const disconnect = useCallback(() => {
    setConnectionDetails(null);
    setIsOpen(false);
    setError(null);
  }, []);

  const handleDeviceError = useCallback((e: MediaDeviceFailure) => {
    setError(`Lỗi micro: ${e}. Hãy cấp quyền microphone.`);
  }, []);

  // ── Floating button ────────────────────────────────────────────────────────
  return (
    <>
      {/* FAB */}
      {!isOpen && (
        <button
          className="tg-fab"
          onClick={connect}
          disabled={isConnecting}
          aria-label="Mở Tour Guide AI"
          title="Nói chuyện với Tour Guide AI"
        >
          {isConnecting ? (
            <Loader2 size={24} className="tg-spin" />
          ) : (
            <MessageSquare size={24} />
          )}
          <span className="tg-fab-label">Tour Guide AI</span>
        </button>
      )}

      {/* Error toast */}
      {error && (
        <div className="tg-error-toast">
          <span>{error}</span>
          <button onClick={() => setError(null)}>
            <X size={14} />
          </button>
        </div>
      )}

      {/* LiveKit Room */}
      {isOpen && connectionDetails && (
        <div className="tg-panel">
          <LiveKitRoom
            token={connectionDetails.participantToken}
            serverUrl={connectionDetails.serverUrl}
            connect={true}
            audio={true}
            video={false}
            onMediaDeviceFailure={handleDeviceError}
            onDisconnected={disconnect}
          >
            <VoiceUI onClose={disconnect} />
          </LiveKitRoom>
        </div>
      )}
    </>
  );
}
