import React, { useState, useEffect } from 'react';
import { ArrowLeft, Heart, DollarSign, Users, Share2 } from 'lucide-react';
import ChatWindow from './ChatWindow';
import TipButton from './TipButton';
import { mockChatMessages } from '../data/mockData';

const StreamView = ({ stream, onBack }) => {
  const [messages, setMessages] = useState(mockChatMessages);
  const [isFollowing, setIsFollowing] = useState(false);

  // Simulate new chat messages
  useEffect(() => {
    const interval = setInterval(() => {
      const newMessage = {
        id: Date.now().toString(),
        username: `Viewer${Math.floor(Math.random() * 1000)}`,
        message: [
          'Great stream!',
          'How do you do that?',
          'Amazing technique!',
          'Can you show that again?',
          'Love this content!'
        ][Math.floor(Math.random() * 5)],
        timestamp: new Date().toISOString(),
        isCreator: false
      };
      
      setMessages(prev => [...prev.slice(-19), newMessage]); // Keep last 20 messages
    }, 8000 + Math.random() * 12000); // Random interval between 8-20 seconds

    return () => clearInterval(interval);
  }, []);

  const handleSendMessage = (message) => {
    const newMessage = {
      id: Date.now().toString(),
      username: 'You',
      message,
      timestamp: new Date().toISOString(),
      isCreator: false
    };
    setMessages(prev => [...prev, newMessage]);
  };

  const handleTipSent = (amount, message) => {
    // Add tip notification to chat
    const tipMessage = {
      id: Date.now().toString(),
      username: 'You',
      message: `💰 Tipped $${amount}${message ? ': ' + message : ''}`,
      timestamp: new Date().toISOString(),
      isCreator: false,
      isTip: true
    };
    setMessages(prev => [...prev, tipMessage]);
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <div className="bg-surface shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button
              onClick={onBack}
              className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
            >
              <ArrowLeft className="h-5 w-5 mr-2" />
              Back to Streams
            </button>
            
            <div className="flex items-center space-x-4">
              <div className="flex items-center text-sm text-gray-600">
                <Users className="h-4 w-4 mr-1" />
                {stream.viewerCount} viewers
              </div>
              <button className="p-2 text-gray-400 hover:text-gray-600">
                <Share2 className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Video Player */}
            <div className="bg-black rounded-lg overflow-hidden mb-6">
              <div className="aspect-video">
                <video
                  className="w-full h-full"
                  controls
                  autoPlay
                  muted
                  poster="https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800&h=450&fit=crop"
                >
                  <source src={stream.streamUrl} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </div>

            {/* Stream Info */}
            <div className="bg-surface rounded-lg shadow-card p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2">
                    {stream.title}
                  </h1>
                  <p className="text-gray-600 mb-4">{stream.description}</p>
                  
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-3">
                      <img
                        src={stream.creator.profileImageUrl}
                        alt={stream.creator.username}
                        className="w-12 h-12 rounded-full"
                      />
                      <div>
                        <h3 className="font-semibold text-gray-900">
                          {stream.creator.username}
                        </h3>
                        <p className="text-sm text-gray-500">Creator</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row items-end sm:items-center space-y-2 sm:space-y-0 sm:space-x-3">
                  <button
                    onClick={() => setIsFollowing(!isFollowing)}
                    className={`flex items-center px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      isFollowing
                        ? 'bg-gray-200 text-gray-800 hover:bg-gray-300'
                        : 'bg-primary text-white hover:bg-blue-700'
                    }`}
                  >
                    <Heart className={`h-4 w-4 mr-2 ${isFollowing ? 'fill-current' : ''}`} />
                    {isFollowing ? 'Following' : 'Follow'}
                  </button>
                  
                  <TipButton onTipSent={handleTipSent} />
                </div>
              </div>

              {/* Live indicator */}
              {stream.isLive && (
                <div className="flex items-center text-red-600 font-medium">
                  <div className="w-3 h-3 bg-red-600 rounded-full mr-2 animate-pulse"></div>
                  Live Now
                </div>
              )}
            </div>
          </div>

          {/* Chat Sidebar */}
          <div className="lg:col-span-1">
            <ChatWindow
              messages={messages}
              onSendMessage={handleSendMessage}
              streamTitle={stream.title}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamView;