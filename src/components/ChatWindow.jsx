import React, { useState, useRef, useEffect } from 'react';
import { Send, Smile } from 'lucide-react';

const ChatWindow = ({ messages, onSendMessage, streamTitle, variant = 'default' }) => {
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage.trim());
      setNewMessage('');
    }
  };

  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="bg-surface rounded-lg shadow-card h-96 lg:h-[600px] flex flex-col">
      {/* Chat Header */}
      <div className="border-b border-gray-200 p-4">
        <h3 className="font-semibold text-gray-900 text-sm">
          Stream Chat
        </h3>
        <p className="text-xs text-gray-500 mt-1">
          {messages.length} messages
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex flex-col space-y-1 ${
              message.isTip ? 'bg-yellow-50 p-2 rounded' : ''
            }`}
          >
            <div className="flex items-baseline space-x-2">
              <span
                className={`text-xs font-medium ${
                  message.isCreator
                    ? 'text-primary'
                    : message.isTip
                    ? 'text-yellow-600'
                    : 'text-gray-600'
                }`}
              >
                {message.username}
                {message.isCreator && (
                  <span className="ml-1 bg-primary text-white px-1 rounded text-xs">
                    Creator
                  </span>
                )}
              </span>
              <span className="text-xs text-gray-400">
                {formatTime(message.timestamp)}
              </span>
            </div>
            <p className={`text-sm ${
              message.isTip ? 'text-yellow-800 font-medium' : 'text-gray-800'
            }`}>
              {message.message}
            </p>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="border-t border-gray-200 p-4">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-sm"
            maxLength={200}
          />
          <button
            type="submit"
            disabled={!newMessage.trim()}
            className="p-2 bg-primary text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
        <p className="text-xs text-gray-500 mt-2">
          Be respectful and follow community guidelines
        </p>
      </div>
    </div>
  );
};

export default ChatWindow;