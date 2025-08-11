import React from 'react';
import MarkdownRenderer from '../MarkdownRenderer';
import './ChatMessage.css';

interface ChatMessageProps {
  message: {
    text: string;
    sender: 'user' | 'bot';
  };
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  return (
    <div className={`chat-message ${message.sender}`}>
      <div className="chat-bubble">
        <MarkdownRenderer markdown={message.text} />
      </div>
    </div>
  );
};

export default ChatMessage;