import React, { useState } from 'react';
import ChatMessage from './ChatMessage';
import './ChatWindow.css';

interface Message {
  text: string;
  sender: 'user' | 'bot';
}

const ChatWindow: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: 'Hello! How can I help you today?',
      sender: 'bot',
    },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (input.trim()) {
      setMessages([...messages, { text: input, sender: 'user' }]);
      // Simulate a bot response
      setTimeout(() => {
        setMessages((prevMessages) => [
          ...prevMessages,
          { text: `You said: ${input}`,
            sender: 'bot',
          },
        ]);
      }, 1000);
      setInput('');
    }
  };

  const handleTestButtonClick = () => {
    const testMessage = {
      text: `# Test Message\n\nThis is a test message to showcase chart and code rendering.\n\n## Mermaid Chart\n\n\`\`\`mermaid\ngraph TD;\n    A-->B;\n    A-->C;\n    B-->D;\n    C-->D;\n\`\`\`\n\n## Code Block\n\n\`\`\`javascript\nconst greeting = "Hello, World!";\nconsole.log(greeting);\n\`\`\`\n`,
      sender: 'bot' as const,
    };
    setMessages([...messages, testMessage]);
  };

  return (
    <div className="chat-window">
      <div className="chat-messages">
        {messages.map((msg, index) => (
          <ChatMessage key={index} message={msg} />
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
        <button onClick={handleTestButtonClick}>Test</button>
      </div>
    </div>
  );
};

export default ChatWindow;