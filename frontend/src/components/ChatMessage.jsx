
import { Bot, User, FileText } from "lucide-react";

function ChatMessage({ message }) {
  const isUser = message.role === "user";

  return (
    <div className={`chat-message ${isUser ? "user-message" : "assistant-message"}`}>
      <div className="message-avatar">
        {isUser ? <User size={19} /> : <Bot size={19} />}
      </div>

      <div className="message-content">
        <div className="message-author">
          {isUser ? "You" : "AI Assistant"}
        </div>

        <p>{message.content}</p>

        {!isUser && message.sources?.length > 0 && (
          <div className="message-sources">
            <h4>
              <FileText size={15} />
              Source references
            </h4>

            {message.sources.map((source, index) => (
              <div className="source-item" key={index}>
                <FileText size={15} />
                <span>{source}</span>
              </div>
            ))}

            <small>Demo references — not retrieved from your uploaded files.</small>
          </div>
        )}
      </div>
    </div>
  );
}

export default ChatMessage;
