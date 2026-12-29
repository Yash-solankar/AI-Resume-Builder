'use client';

import { useState, useEffect, useRef } from 'react';
import { useParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Bot, Send, User, Sparkles } from 'lucide-react';
import { apiRequest } from '@/lib/api';

import MarkdownMessage from './MarkdownMessage';
import ActionApprovalPrompt from './ActionApprovalPrompt';

export default function EnhancedAiChatPanel(props) {

  const params = useParams();
  const resumeId = params?.resumeId;

  return (
    <ResumeChat
      key={resumeId}
      {...props}
      resumeId={resumeId}
    />
  );
}

function ResumeChat({
  data: resumeData,
  setData: setResumeData,
  resumeId,
}) {

  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: "👋 Hi! I'm **Resu-Mind**, your AI resume assistant.\n\nI can help you:\n- Write professional summaries\n- Add skills and experience\n- Optimize your resume content\n\n*Just tell me what you need!*",
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const [pendingAction, setPendingAction] = useState(null);
  const [processingApproval, setProcessingApproval] =
    useState(false);

  const chatContainerRef = useRef(null);
  const textareaRef = useRef(null);

  // Scroll only inside the chat panel
  useEffect(() => {

    const container = chatContainerRef.current;

    if (container) {

      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      });

    }

  }, [messages, loading, pendingAction]);

  // Automatically resize the textarea
  useEffect(() => {

    if (textareaRef.current) {

      textareaRef.current.style.height = 'auto';

      textareaRef.current.style.height =
        Math.min(
          textareaRef.current.scrollHeight,
          120
        ) + 'px';

    }

  }, [inputValue]);

  // Send message to Python AI service
  const sendMessage = async (
    messageText,
    approvedActionId = null
  ) => {

    try {

      // IMPORTANT: Never send requests without a resume ID.
      if (
        typeof resumeId !== 'string' ||
        !resumeId.trim()
      ) {

        throw new Error(
          'Resume ID is missing. Please reopen your resume.'
        );

      }

      const response = await apiRequest('/ai/chat', {

        method: 'POST',

        body: JSON.stringify({

          message: messageText,

          history: [],

          // IMPORTANT: Pass the actual resume ID
          resumeData: {
            ...resumeData,
            _id: resumeId,
          },

          approvedActionId,

        }),

      });

      setMessages(previous => [
        ...previous,
        {
          sender: 'ai',
          text: response.response,
        },
      ]);

      // Handle approval
      if (
        response.requiresApproval &&
        response.pendingAction
      ) {

        setPendingAction(response.pendingAction);

      } else {

        setPendingAction(null);

      }

      // Apply resume updates
      if (response.updatedResumeData) {

        setResumeData(
          response.updatedResumeData
        );

      }

      return response;

    } catch (error) {

      console.error('AI Chat Error:', error.message);

      setMessages(previous => [
        ...previous,
        {
          sender: 'ai',
          text: `😕 Connection issue. Please try again.\n\n**Error:** ${error.message}`,
        },
      ]);

      throw error;

    }

  };

  // Handle user message
  const handleSendMessage = async e => {

    e.preventDefault();

    if (
      !inputValue.trim() ||
      loading ||
      pendingAction
    ) return;

    const currentInput = inputValue;

    setMessages(previous => [
      ...previous,
      {
        sender: 'user',
        text: currentInput,
      },
    ]);

    setInputValue('');
    setLoading(true);

    textareaRef.current?.blur();

    try {

      await sendMessage(currentInput);

    } catch {

      // Error already displayed in chat.

    } finally {

      setLoading(false);

    }

  };

  // Approve action
  const handleApproveAction = async actionId => {

    if (processingApproval) return;

    setProcessingApproval(true);

    try {

      await sendMessage('', actionId);

    } catch {

      // Keep approval available on failure.

    } finally {

      setProcessingApproval(false);

    }

  };

  // Reject action
  const handleRejectAction = () => {

    setPendingAction(null);

    setMessages(previous => [
      ...previous,
      {
        sender: 'ai',
        text: "No problem! Action cancelled. What else can I help with?",
      },
    ]);

  };

  // Enter to send a message
  const handleKeyDown = e => {

    if (
      e.key === 'Enter' &&
      !e.shiftKey
    ) {

      e.preventDefault();

      handleSendMessage(e);

    }

  };

  return (

    <div className="flex flex-col h-full min-h-0 overflow-hidden">

      {/* Header */}
      <div className="shrink-0 px-4 py-3 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100 flex items-center gap-2">

        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center shrink-0">

          <Sparkles
            size={12}
            className="text-white"
          />

        </div>

        <span className="text-xs font-semibold text-slate-700">
          Resu-Mind AI Assistant
        </span>

        <span className="ml-auto text-xs text-blue-400 bg-blue-100 px-2 py-0.5 rounded-full">
          Beta
        </span>

      </div>

      {/* Scrollable Messages */}
      <div
        ref={chatContainerRef}
        className="relative flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 py-4 space-y-4"
      >

        <AnimatePresence mode="popLayout">

          {messages.map((msg, index) => (

            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex items-start gap-2.5 ${
                msg.sender === 'user'
                  ? 'flex-row-reverse'
                  : ''
              }`}
            >

              {/* Avatar */}
              <div
                className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${
                  msg.sender === 'ai'
                    ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white'
                    : 'bg-slate-200 text-slate-600'
                }`}
              >

                {msg.sender === 'ai'
                  ? <Bot size={14} />
                  : <User size={14} />
                }

              </div>

              {/* Message */}
              <div
                className={`max-w-[85%] min-w-0 break-words px-3.5 py-2.5 rounded-2xl text-sm shadow-sm ${
                  msg.sender === 'ai'
                    ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-sm'
                    : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-tr-sm'
                }`}
              >

                {msg.sender === 'ai' ? (

                  <MarkdownMessage
                    content={msg.text}
                  />

                ) : (

                  <p className="leading-relaxed whitespace-pre-wrap break-words">
                    {msg.text}
                  </p>

                )}

              </div>

            </motion.div>

          ))}

        </AnimatePresence>

        {/* Approval Prompt */}
        <AnimatePresence>

          {pendingAction && (

            <ActionApprovalPrompt
              action={pendingAction}
              onApprove={handleApproveAction}
              onReject={handleRejectAction}
              loading={processingApproval}
            />

          )}

        </AnimatePresence>

        {/* Loading Animation */}
        <AnimatePresence>

          {loading && (

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex items-start gap-2.5"
            >

              <div className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white">

                <Bot size={14} />

              </div>

              <div className="px-3.5 py-3 rounded-2xl rounded-tl-sm bg-white border border-slate-200 shadow-sm">

                <div className="flex items-center gap-1.5">

                  {[0, 0.15, 0.3].map((delay, index) => (

                    <motion.div
                      key={index}
                      animate={{
                        y: [0, -5, 0],
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        delay,
                      }}
                      className="w-1.5 h-1.5 bg-blue-400 rounded-full"
                    />

                  ))}

                  <span className="text-xs text-slate-400 ml-1">
                    Thinking...
                  </span>

                </div>

              </div>

            </motion.div>

          )}

        </AnimatePresence>

      </div>

      {/* Fixed Input Area */}
      <div className="shrink-0 p-3 border-t border-slate-200 bg-white">

        <form onSubmit={handleSendMessage}>

          <div className="flex items-end gap-2 bg-slate-50 rounded-xl border border-slate-200 focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100 transition-all px-3 py-2">

            <textarea
              ref={textareaRef}
              value={inputValue}
              onChange={e =>
                setInputValue(e.target.value)
              }
              onKeyDown={handleKeyDown}
              placeholder="Ask me to improve your resume..."
              rows={1}
              disabled={
                loading ||
                !!pendingAction
              }
              className="flex-1 min-w-0 bg-transparent text-sm text-slate-900 placeholder-slate-400 resize-none overflow-y-auto focus:outline-none disabled:opacity-50"
              style={{
                minHeight: '24px',
                maxHeight: '120px',
              }}
            />

            <button
              type="submit"
              disabled={
                loading ||
                !inputValue.trim() ||
                !!pendingAction
              }
              className="shrink-0 w-8 h-8 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg flex items-center justify-center transition-all hover:shadow-md active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
            >

              <Send size={14} />

            </button>

          </div>

          <p className="text-xs text-slate-400 mt-1.5 px-1">
            Enter to send · Shift+Enter for new line
          </p>

        </form>

      </div>

    </div>

  );
}