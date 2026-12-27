import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Camera, Mic, MicOff, Info } from 'lucide-react';
import { ChatMessage, PoseItem } from '../types';
import { aiConversation } from '../services/aiConversation';
import { POSE_DATABASE } from '../data/poses';

interface AICoachChatProps {
  onSelectPose: (pose: PoseItem) => void;
  onOpenDetails: (pose: PoseItem) => void;
}

export const AICoachChat: React.FC<AICoachChatProps> = ({
  onSelectPose,
  onOpenDetails,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    aiConversation.getInitialGreeting(),
  ]);
  const [inputText, setInputText] = useState('');
  const [isListening, setIsListening] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      timestamp: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');

    const historyPayload = messages.slice(-5).map((m) => ({
      role: m.sender,
      content: m.text,
    }));

    aiConversation.generateReplyAsync(query, historyPayload).then((reply) => {
      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: reply.text,
        timestamp: Date.now(),
        suggestedPoseId: reply.suggestedPose?.id,
        suggestedPoseName: reply.suggestedPose?.name,
      };

      setMessages((prev) => [...prev, assistantMsg]);
    });
  };

  const toggleSpeechRecognition = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const win = window as any;
    const SpeechRecognition = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setMessages((prev) => [
        ...prev,
        {
          id: `sys-${Date.now()}`,
          sender: 'assistant',
          text: 'Voice recognition is not supported in this browser. Type your question below instead.',
          timestamp: Date.now(),
        },
      ]);
      return;
    }

    if (isListening) {
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.lang = 'en-US';
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        setInputText(transcript);
        handleSend(transcript);
        setIsListening(false);
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  return (
    <div style={{
      maxWidth: '840px',
      margin: '0 auto',
      width: '100%',
      height: 'calc(100vh - 64px)',
      display: 'flex',
      flexDirection: 'column',
      padding: '20px 24px',
      gap: '12px',
    }}>
      {/* Chat Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: '12px',
        border: '1px solid var(--hairline)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            backgroundColor: 'var(--bg-raised)',
            border: '1px solid var(--hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--accent)',
          }}>
            <Bot size={18} strokeWidth={1.5} />
          </div>
          <div>
            <h1 style={{ fontSize: '15px', fontWeight: 500, color: 'var(--text-primary)' }}>
              Pose coach assistant
            </h1>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'var(--positive)' }} />
              <span>Ready</span>
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px',
        padding: '8px 4px',
      }}>
        {messages.map((msg) => {
          const isUser = msg.sender === 'user';
          return (
            <div
              key={msg.id}
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: isUser ? 'flex-end' : 'flex-start',
                gap: '8px',
              }}
            >
              <div style={{
                display: 'flex',
                gap: '8px',
                maxWidth: '82%',
                flexDirection: isUser ? 'row-reverse' : 'row',
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '8px',
                  backgroundColor: isUser ? 'var(--bg-raised)' : 'var(--bg-card)',
                  border: '1px solid var(--hairline)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '2px',
                  color: isUser ? 'var(--text-primary)' : 'var(--accent)',
                }}>
                  {isUser ? <User size={14} strokeWidth={1.5} /> : <Bot size={14} strokeWidth={1.5} />}
                </div>

                <div style={{
                  backgroundColor: isUser ? 'var(--bg-raised)' : 'var(--bg-card)',
                  border: isUser ? '1px solid var(--hairline-strong)' : '1px solid var(--hairline)',
                  borderRadius: '12px',
                  padding: '12px 16px',
                  color: 'var(--text-primary)',
                  fontSize: '14px',
                  lineHeight: 1.5,
                }}>
                  <div style={{ whiteSpace: 'pre-wrap' }}>
                    {msg.text}
                  </div>

                  {/* Pose Suggestion Card */}
                  {msg.suggestedPoseId && (() => {
                    const matchedPose = POSE_DATABASE.find((p) => p.id === msg.suggestedPoseId);
                    return (
                      <div style={{
                        marginTop: '12px',
                        padding: '10px 12px',
                        borderRadius: '8px',
                        backgroundColor: 'var(--bg-primary)',
                        border: '1px solid var(--hairline)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                        flexWrap: 'wrap',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {matchedPose?.referenceImage && (
                            <img
                              src={matchedPose.referenceImage}
                              alt={matchedPose.name}
                              style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '6px',
                                objectFit: 'cover',
                                flexShrink: 0,
                                border: '1px solid var(--hairline)',
                              }}
                            />
                          )}
                          <div>
                            <div style={{ fontSize: '11px', color: 'var(--accent)', fontWeight: 500 }}>
                              Suggested pose
                            </div>
                            <div style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text-primary)' }}>
                              {msg.suggestedPoseName}
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '8px' }}>
                          {matchedPose && (
                            <button
                              type="button"
                              onClick={() => onOpenDetails(matchedPose)}
                              style={{
                                width: '32px',
                                height: '32px',
                                backgroundColor: 'var(--bg-raised)',
                                border: '1px solid var(--hairline)',
                                color: 'var(--text-secondary)',
                                borderRadius: '8px',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                              title="View instructions"
                              aria-label="View instructions"
                            >
                              <Info size={14} strokeWidth={1.5} />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              if (matchedPose) {
                                onSelectPose(matchedPose);
                              } else {
                                const pose = aiConversation.generateReply(msg.suggestedPoseName || '').suggestedPose;
                                if (pose) onSelectPose(pose);
                              }
                            }}
                            className="btn-primary"
                            style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                          >
                            <Camera size={14} strokeWidth={1.5} />
                            <span>Pose live</span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Quick Actions */}
              {msg.quickActions && (
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '8px',
                  marginLeft: '36px',
                }}>
                  {msg.quickActions.map((action, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSend(action)}
                      className="pm-chip"
                      style={{ height: '32px', padding: '0 12px', fontSize: '12px' }}
                    >
                      {action}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Bar */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--hairline-strong)',
        borderRadius: '12px',
        padding: '6px 8px 6px 14px',
      }}>
        <input
          type="text"
          placeholder="Ask about posing, hands, angles, or settings"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          style={{
            flex: 1,
            background: 'none',
            border: 'none',
            color: 'var(--text-primary)',
            fontSize: '14px',
            padding: '6px 0',
          }}
        />

        <button
          type="button"
          onClick={toggleSpeechRecognition}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '8px',
            backgroundColor: isListening ? 'var(--negative-subtle)' : 'var(--bg-raised)',
            border: isListening ? '1px solid var(--negative-border)' : '1px solid var(--hairline)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isListening ? 'var(--negative)' : 'var(--text-secondary)',
          }}
          title={isListening ? 'Stop listening' : 'Voice input'}
          aria-label={isListening ? 'Stop listening' : 'Voice input'}
        >
          {isListening ? <MicOff size={16} strokeWidth={1.5} /> : <Mic size={16} strokeWidth={1.5} />}
        </button>

        <button
          type="button"
          onClick={() => handleSend()}
          className="btn-primary"
          style={{ width: '36px', height: '36px', padding: 0 }}
          aria-label="Send message"
        >
          <Send size={15} strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
};
