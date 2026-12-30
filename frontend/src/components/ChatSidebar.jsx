
import { MessageSquare, Plus, Trash2 } from "lucide-react";

function ChatSidebar({
  conversations,
  activeId,
  onNewChat,
  onSelectChat,
  onDeleteChat,
}) {
  return (
    <aside className="chat-sidebar">
      <div className="chat-sidebar-header">
        <h2>Conversations</h2>

        <button
          className="new-chat-button"
          onClick={onNewChat}
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="chat-history">
        {conversations.length === 0 ? (
          <p className="empty-history">
            No conversations yet.
          </p>
        ) : (
          conversations.map((conversation) => (
            <div
              key={conversation.id}
              className={`chat-history-item ${
                activeId === conversation.id ? "active" : ""
              }`}
            >
              <button
                className="chat-history-select"
                onClick={() => onSelectChat(conversation.id)}
              >
                <MessageSquare size={17} />

                <span>{conversation.title}</span>
              </button>

              <button
                className="delete-chat-button"
                title="Delete conversation"
                onClick={() => onDeleteChat(conversation.id)}
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))
        )}
      </div>

      <div className="chat-sidebar-footer">
        <p>Enterprise AI Assistant</p>
        <span>Your workspace conversations</span>
      </div>
    </aside>
  );
}

export default ChatSidebar;
