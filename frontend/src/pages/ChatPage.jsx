import React from 'react';
import { v4 as uuidv4 } from 'uuid';
import { ChatBox } from '../components/ChatBox.jsx';
import { ChatMessage } from '../components/ChatMessage.jsx';
import '../styles/Chat.css';

export function ChatPage() {
  const [messages, setMessages] = React.useState([
    {
      id: uuidv4(),
      type: 'ai',
      text: 'Halo! 👋 Saya adalah AI Assistant. Apa yang bisa saya bantu Anda hari ini?',
      timestamp: new Date()
    }
  ]);
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSendMessage = (message) => {
    // Simulate chat
    setMessages([
      ...messages,
      {
        id: uuidv4(),
        type: 'user',
        text: message,
        timestamp: new Date()
      }
    ]);

    setIsLoading(true);
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          id: uuidv4(),
          type: 'ai',
          text: 'Terima kasih atas pertanyaannya! Saya sedang memproses informasi Anda...',
          timestamp: new Date()
        }
      ]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="chat-page">
      <div className="chat-wrapper">
        <div className="messages-container">
          {messages.map((msg) => (
            <ChatMessage
              key={msg.id}
              message={msg.text}
              isAI={msg.type === 'ai'}
            />
          ))}
        </div>
        <ChatBox onSendMessage={handleSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
}
