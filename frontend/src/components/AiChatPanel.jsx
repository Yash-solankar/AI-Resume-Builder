'use client';

import { useState, useEffect, useRef } from 'react';
import { Bot, Send, User, Loader2, Sparkles } from 'lucide-react';
import { apiRequest } from '@/lib/api';

export default function AiChatPanel({
  data: resumeData,
  setData: setResumeData
}) {
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "👋 Hi! I'm Resu-Mind, your agentic resume assistant. I can read and write your resume directly. \n\nHow can I help you today? \n\nTry asking: 'Write me a professional summary' or 'Add my React skills'",
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);

  const textareaRef = useRef(null);

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';

      textareaRef.current.style.height =
        textareaRef.current.scrollHeight + 'px';
    }
  }, [inputValue]);

  // Send message to AI backend
  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputValue.trim() || loading) return;

    const currentInput = inputValue;

    const userMessage = {
      sender: 'user',
      text: currentInput,
    };

    setMessages((prev) => [...prev, userMessage]);

    setInputValue('');
    setLoading(true);

    // Remove focus from textarea
    textareaRef.current?.blur();

    // Scroll to the top immediately after sending
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });

    try {
      const response = await apiRequest('/ai/chat', {
        method: 'POST',
        body: JSON.stringify({
          message: currentInput,
          history: [],
          resumeData: resumeData,
        }),
      });

      const aiMessage = {
        sender: 'ai',
        text: response.response,
      };

      setMessages((prev) => [...prev, aiMessage]);

      // Update resume without changing scroll position
      if (response.updatedResumeData) {
        setResumeData(response.updatedResumeData);
      }

    } catch (error) {
      console.error('AI Chat Error:', error);

      const errorMessage = {
        sender: 'ai',
        text: `😕 I'm having trouble connecting right now. Please try again. \n\nError: ${error.message}`,
      };

      setMessages((prev) => [...prev, errorMessage]);

    } finally {
      setLoading(false);
    }
  };

  // Enter to send, Shift + Enter for new line
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  return (
    <div className="flex flex-col h-full min-h-0 overflow-hidden">

      {/* Header */}
      <div className="shrink-0 px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-blue-600" />

          <span className="text-sm font-medium text-slate-700">
            Agentic AI Assistant (Gemini 2.0 Flash)
          </span>
        </div>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 space-y-6">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${
              msg.sender === 'user'
                ? 'flex-row-reverse'
                : ''
            }`}
          >

            {/* Message Avatar */}
            <div
              className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center shadow-sm ${
                msg.sender === 'ai'
                  ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white'
                  : 'bg-slate-200 text-slate-700'
              }`}
            >
              {msg.sender === 'ai'
                ? <Bot size={20} />
                : <User size={20} />
              }
            </div>

            {/* Message Content */}
            <div
              className={`max-w-lg min-w-0 ${
                msg.sender === 'user'
                  ? 'items-end'
                  : 'items-start'
              } flex flex-col gap-1`}
            >
              <div
                className={`px-5 py-3 rounded-2xl shadow-sm ${
                  msg.sender === 'ai'
                    ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-none'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-none'
                }`}
              >
                <p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words">
                  {msg.text}
                </p>
              </div>
            </div>

          </div>
        ))}

        {/* Loading Animation */}
        {loading && (
          <div className="flex items-start gap-3">

            <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white shadow-sm">
              <Bot size={20} />
            </div>

            <div className="px-5 py-4 rounded-2xl bg-white border border-slate-200 rounded-tl-none shadow-sm">
              <div className="flex items-center gap-2">

                <div className="flex space-x-1">

                  <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.3s]" />

                  <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce [animation-delay:-0.15s]" />

                  <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce" />

                </div>

                <span className="text-sm text-slate-500">
                  Thinking...
                </span>

              </div>
            </div>

          </div>
        )}

      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSendMessage}
        className="shrink-0 p-6 border-t border-slate-200 bg-white"
      >
        <div className="relative">

          <textarea
            ref={textareaRef}
            placeholder="Type your message... (Shift+Enter for new line)"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
            className="w-full pl-5 pr-14 py-4 bg-slate-50 text-slate-900 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none overflow-y-auto"
            style={{
              minHeight: '56px',
              maxHeight: '200px',
            }}
            disabled={loading}
          />

          <button
            type="submit"
            disabled={loading || !inputValue.trim()}
            className="absolute bottom-2 right-2 flex items-center justify-center w-10 h-10 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95"
          >
            {loading
              ? <Loader2 size={20} className="animate-spin" />
              : <Send size={20} />
            }
          </button>

        </div>

        <p className="text-xs text-slate-500 mt-2">
          Press Enter to send • Shift+Enter for new line
        </p>

      </form>

    </div>
  );
}