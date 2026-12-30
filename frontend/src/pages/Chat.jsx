
import { useEffect, useRef, useState } from "react";
import { Bot, Sparkles } from "lucide-react";

import ChatSidebar from "../components/ChatSidebar";
import ChatMessage from "../components/ChatMessage";
import ChatInput from "../components/ChatInput";

function Chat() {
  const [conversations, setConversations] = useState([]);
  const [activeId, setActiveId] = useState(null);

  // Store timers for individual conversations.
  const timersRef = useRef({});

  const messagesEndRef = useRef(null);
  
  const activeConversation = conversations.find(
    (conversation) => conversation.id === activeId
  );

  // Clear pending timers when this page is removed.

  useEffect(() => {
  messagesEndRef.current?.scrollIntoView({
    behavior: "smooth",
    block: "end",
  });
}, [activeConversation?.messages, activeConversation?.isLoading]);

  useEffect(() => {
    return () => {
      Object.values(timersRef.current).forEach(clearTimeout);
    };
  }, []);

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
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }

    setConversations((prev) =>
      prev.filter((conversation) => conversation.id !== id)
    );

    if (activeId === id) {
      setActiveId(null);
    }
  };

  // Generate a temporary demonstration response.
  const generateMockResponse = (question) => {
    const lowerQuestion = question.toLowerCase();

    if (lowerQuestion.includes("machine learning")) {
      return {
        content:
          "Machine learning is a branch of artificial intelligence that allows computers to learn patterns from data and make predictions or decisions without being explicitly programmed for every task. For example, an email spam filter can learn to identify unwanted emails.",
        sources: ["Demo reference: Machine Learning Guide.pdf"],
      };
    }

    if (lowerQuestion.includes("document")) {
      return {
        content:
          "A document management system helps users upload, organize, search, and manage files. In our Enterprise AI Assistant, the document processing pipeline will extract text from uploaded files before they can be used by the RAG system.",
        sources: ["Demo reference: Document Processing Guide.pdf"],
      };
    }

    return {
      content:
        "That's a good question! This is currently a demonstration response. Once we connect the FastAPI backend, document retrieval, and language model, the assistant will be able to generate answers using your uploaded documents.",
      sources: [],
    };
  };

  // Send a user message.
  const handleSendMessage = (content) => {
    const conversationId = activeId || crypto.randomUUID();

    const userMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content,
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
            content.length > 28
              ? content.slice(0, 28) + "..."
              : content,
          messages: [userMessage],
          isLoading: true,
        },
        ...prev,
      ];
    });

    // Simulate an AI response.
    timersRef.current[conversationId] = setTimeout(() => {
      const response = generateMockResponse(content);

      const assistantMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: response.content,
        sources: response.sources,
      };

      setConversations((prev) =>
        prev.map((conversation) =>
          conversation.id === conversationId
            ? {
                ...conversation,
                messages: [...conversation.messages, assistantMessage],
                isLoading: false,
              }
            : conversation
        )
      );

      delete timersRef.current[conversationId];
    }, 1200);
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
            Demo mode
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
                <ChatMessage key={message.id} message={message} />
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
            Demo responses are simulated. Connect the backend for
            real document-based answers.
          </p>
        </div>
      </main>
    </div>
  );
}

export default Chat;
