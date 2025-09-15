import React from 'react';
import { Eye, Clock, Circle } from 'lucide-react';

const StreamCard = ({ stream, variant = 'live', onClick }) => {
  const { title, description, creator, viewerCount, isLive, category } = stream;

  return (
    <div 
      className="bg-surface rounded-lg shadow-card overflow-hidden cursor-pointer transform transition-transform duration-200 hover:scale-105"
      onClick={() => onClick(stream)}
    >
      {/* Thumbnail/Video Preview */}
      <div className="relative aspect-video bg-gray-900">
        <img
          src={`https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=400&h=225&fit=crop`}
          alt={title}
          className="w-full h-full object-cover"
        />
        
        {/* Live indicator */}
        {isLive && (
          <div className="absolute top-2 left-2 flex items-center bg-red-600 text-white px-2 py-1 rounded text-xs font-medium">
            <Circle className="h-2 w-2 mr-1 fill-current" />
            LIVE
          </div>
        )}

        {/* Category tag */}
        <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
          {category}
        </div>

        {/* Viewer count */}
        <div className="absolute bottom-2 right-2 flex items-center bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
          <Eye className="h-3 w-3 mr-1" />
          {viewerCount}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start space-x-3">
          {/* Creator avatar */}
          <img
            src={creator.profileImageUrl}
            alt={creator.username}
            className="w-10 h-10 rounded-full flex-shrink-0"
          />
          
          <div className="flex-1 min-w-0">
            <h3 className="text-sm font-semibold text-gray-900 line-clamp-2 mb-1">
              {title}
            </h3>
            <p className="text-xs text-gray-600 mb-2">{creator.username}</p>
            <p className="text-xs text-gray-500 line-clamp-2">{description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StreamCard;