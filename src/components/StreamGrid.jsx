import React from 'react';
import StreamCard from './StreamCard';

const StreamGrid = ({ streams, onStreamClick }) => {
  if (streams.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No streams found</p>
        <p className="text-gray-400 text-sm mt-2">
          Try adjusting your search or category filter
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {streams.map((stream) => (
        <StreamCard
          key={stream.streamId}
          stream={stream}
          variant={stream.isLive ? 'live' : 'vod'}
          onClick={onStreamClick}
        />
      ))}
    </div>
  );
};

export default StreamGrid;