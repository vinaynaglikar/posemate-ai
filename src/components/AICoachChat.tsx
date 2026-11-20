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

    // Generate intelligent assistant response (online provider or offline scoring)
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

  // Optional Voice Input via Web Speech API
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
          text: 'Voice recognition is not supported in this browser. Please type your question or styling request below.',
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
      maxWidth: '850px',
      margin: '0 auto',
      width: '100%',
      height: 'calc(100vh - 80px)',
      display: 'flex',
      flexDirection: 'column',
      padding: '16px',
    }}>
      {/* Chat Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '12px 16px',
        backgroundColor: 'var(--bg-card)',
        borderRadius: 'var(--radius-md)',
        border: '1px solid var(--border-subtle)',
        marginBottom: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #3b82f6, #ec4899)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Bot size={20} color="#ffffff" />
          </div>
          <div>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#ffffff' }}>
              PoseMate Assistant
            </h3>
            <span style={{ fontSize: '12px', color: '#10b981', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#10b981' }} />
              Active Photography Coach
            </span>
          </div>
        </div>
      </div>

      {/* Messages Scroll Area */}
      <div style={{
        flex: 1,
        overflowY: 'auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '14px',
        padding: '10px 4px',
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
                gap: '6px',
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
                  borderRadius: '50%',
                  backgroundColor: isUser ? '#3b82f6' : 'rgba(255, 255, 255, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  marginTop: '4px',
                }}>
                  {isUser ? <User size={15} color="#ffffff" /> : <Bot size={15} color="#38bdf8" />}
                </div>

                <div style={{
                  backgroundColor: isUser ? '#2563eb' : 'var(--bg-card)',
                  border: isUser ? 'none' : '1px solid var(--border-subtle)',
                  borderRadius: '16px',
                  padding: '12px 16px',
                  color: '#ffffff',
                  fontSize: '14px',
                  lineHeight: '1.5',
                  boxShadow: '0 4px 14px rgba(0, 0, 0, 0.3)',
                }}>
                  <div style={{ whiteSpace: 'pre-wrap' }}>
                    {msg.text}
                  </div>

                  {/* Pose Suggestion Action Card with Realistic Photo */}
                  {msg.suggestedPoseId && (() => {
                    const matchedPose = POSE_DATABASE.find((p) => p.id === msg.suggestedPoseId);
                    return (
                      <div style={{
                        marginTop: '12px',
                        padding: '10px 12px',
                        borderRadius: '10px',
                        backgroundColor: 'rgba(0, 0, 0, 0.45)',
                        border: '1px solid rgba(255, 255, 255, 0.12)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '12px',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          {matchedPose?.referenceImage && (
                            <img
                              src={matchedPose.referenceImage}
                              alt={matchedPose.name}
                              style={{
                                width: '48px',
                                height: '48px',
                                borderRadius: '8px',
                                objectFit: 'cover',
                                flexShrink: 0,
                                border: '1px solid rgba(255,255,255,0.2)',
                              }}
                            />
                          )}
                          <div>
                            <span style={{ fontSize: '10px', color: '#93c5fd', textTransform: 'uppercase', fontWeight: 700 }}>
                              Recommended Pose
                            </span>
                            <div style={{ fontSize: '13px', fontWeight: 700, color: '#ffffff' }}>
                              {msg.suggestedPoseName}
                            </div>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: '6px' }}>
                          {matchedPose && (
                            <button
                              onClick={() => onOpenDetails(matchedPose)}
                              style={{
                                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                                color: '#ffffff',
                                padding: '6px',
                                borderRadius: 'var(--radius-full)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                              }}
                              title="View instructions"
                            >
                              <Info size={14} />
                            </button>
                          )}
                          <button
                            onClick={() => {
                              if (matchedPose) {
                                onSelectPose(matchedPose);
                              } else {
                                const pose = aiConversation.generateReply(msg.suggestedPoseName || '').suggestedPose;
                                if (pose) onSelectPose(pose);
                              }
                            }}
                            style={{
                              backgroundColor: '#3b82f6',
                              color: '#ffffff',
                              padding: '6px 12px',
                              borderRadius: 'var(--radius-full)',
                              fontSize: '12px',
                              fontWeight: 600,
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px',
                            }}
                          >
                            <Camera size={13} />
                            <span>Pose Live</span>
                          </button>
                        </div>
                      </div>
                    );
                  })()}
                </div>
              </div>

              {/* Quick Action Chips from initial greeting */}
              {msg.quickActions && (
                <div style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '6px',
                  marginTop: '6px',
                  marginLeft: '36px',
                }}>
                  {msg.quickActions.map((action, i) => (
                    <button
                      key={i}
                      onClick={() => handleSend(action)}
                      style={{
                        padding: '6px 12px',
                        borderRadius: 'var(--radius-full)',
                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                        border: '1px solid var(--border-subtle)',
                        fontSize: '12px',
                        fontWeight: 500,
                        color: 'var(--text-secondary)',
                      }}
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
        marginTop: '10px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-medium)',
        borderRadius: 'var(--radius-full)',
        padding: '6px 12px',
        boxShadow: '0 8px 24px rgba(0, 0, 0, 0.4)',
      }}>
        <input
          type="text"
          placeholder="Ask for posing advice (e.g., 'What do I do with my hands at a cafe?')..."
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          style={{
            flex: 1,
            background: 'none',
            border: 'none',
            color: '#ffffff',
            fontSize: '14px',
            padding: '8px 4px',
          }}
        />

        <button
          onClick={toggleSpeechRecognition}
          style={{
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            backgroundColor: isListening ? '#ef4444' : 'rgba(255, 255, 255, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
          }}
          title={isListening ? 'Listening...' : 'Speak Question'}
        >
          {isListening ? <MicOff size={16} /> : <Mic size={16} />}
        </button>

        <button
          onClick={() => handleSend()}
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: '#3b82f6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#ffffff',
          }}
        >
          <Send size={16} />
        </button>
      </div>
    </div>
  );
};
