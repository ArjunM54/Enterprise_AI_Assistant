
import { useEffect, useRef, useState } from "react";
import { Bot, Sparkles } from "lucide-react";

import ChatSidebar from "../components/ChatSidebar";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";

import { sendChatMessage } from "../services/api";

function Chat() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);

  const messagesEndRef = useRef(null);

  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  );

  // Automatically scroll to the latest message.
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [activeConversation?.messages, activeConversation?.isLoading]);

  // Create a new conversation.
  const handleNewChat = () => {
    const newConversation = {
      id: crypto.randomUUID(),
      title: "New conversation",
      messages: [],
      isLoading: false,
    };

    setConversations((prev) => [newConversation, ...prev]);
    setActiveId(newConversation.id);
  };

  // Select an existing conversation.
  const handleSelectChat = (id) => {
    setActiveId(id);
  };

  // Delete a conversation.
  const handleDeleteChat = (id) => {
    setConversations((prev) =>
      prev.filter((conversation) => conversation.id !== id)
    );

    if (activeId === id) {
      setActiveId(null);
    }
  };

  // Send a message to the backend.
  const handleSendMessage = async (content) => {
    const message = content.trim();

    if (!message) return;

    const conversationId = activeId || crypto.randomUUID();

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: message,
    };

    setActiveId(conversationId);

    setConversations((prev) => {
      const existing = prev.find(
        (conversation) => conversation.id === conversationId
      );

      if (existing) {
        return prev.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                messages: [...conversation.messages, userMessage],
                isLoading: true,
              }
            : conversation
        );
      }

      return [
        {
          id: conversationId,
          title:
            message.length > 28
              ? message.slice(0, 28) + "..."
              : message,
          messages: [userMessage],
          isLoading: true,
        },
        ...prev,
      ];
    });

    try {
      // Call FastAPI backend.
      const response = await sendChatMessage(message);

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.assistant_message,
        sources: [],
      };

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                messages: [
                  ...conversation.messages,
                  assistantMessage,
                ],
                isLoading: false,
              }
            : conversation
        )
      );

    } catch (error) {
      console.error("Chat API Error:", error);

      const errorMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content:
          "Unable to connect to the backend. Please check whether the backend server is running and try again.",
        sources: [],
      };

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                messages: [
                  ...conversation.messages,
                  errorMessage,
                ],
                isLoading: false,
              }
            : conversation
        )
      );
    }
  };

  const starterQuestions = [
    "What is machine learning?",
    "How does document processing work?",
    "What is a RAG system?",
  ];

  return (
    <div className="chat-page">
      <ChatSidebar
        conversations={conversations}
        activeId={activeId}
        onNewChat={handleNewChat}
        onSelectChat={handleSelectChat}
        onDeleteChat={handleDeleteChat}
      />

      <main className="chat-main">
        <div className="chat-topbar">
          <div>
            <h2>AI Assistant</h2>
            <span>Enterprise knowledge assistant</span>
          </div>

          <div className="chat-status">
            <span className="status-dot"></span>
            Backend API
          </div>
        </div>

        <div className="chat-messages-area">
          {!activeConversation ||
          activeConversation.messages.length === 0 ? (
            <div className="chat-welcome">
              <div className="welcome-icon">
                <Bot size={34} />
              </div>

              <h1>How can I help you today?</h1>

              <p>
                Ask questions and explore how your Enterprise AI
                Assistant will work.
              </p>

              <div className="starter-questions">
                {starterQuestions.map((question) => (
                  <button
                    key={question}
                    onClick={() => handleSendMessage(question)}
                  >
                    <Sparkles size={16} />
                    {question}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="chat-messages">
              {activeConversation.messages.map((message) => (
                <ChatMessage
                  key={message.id}
                  message={message}
                />
              ))}

              {activeConversation.isLoading && (
                <div className="chat-loading">
                  <Bot size={19} />

                  <span>AI Assistant is thinking</span>

                  <div className="loading-dots">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              )}
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="chat-bottom">
          <ChatInput
            onSend={handleSendMessage}
            disabled={activeConversation?.isLoading || false}
          />

          <p className="chat-disclaimer">
            Messages are processed by the Enterprise AI backend.
            AI-powered document answers will be available after RAG
            integration.
          </p>
        </div>
      </main>
    </div>
  );
}

export default Chat;
