export const mockStreams = [
  {
    streamId: '1',
    creatorId: '1',
    title: 'Advanced Pottery Wheel Techniques',
    description: 'Learn professional pottery techniques for creating perfect bowls and vases',
    category: 'Crafts',
    startTime: new Date().toISOString(),
    endTime: null,
    isLive: true,
    streamUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    viewerCount: 127,
    creator: {
      userId: '1',
      username: 'CeramicMaster',
      profileImageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b612b1-67a4cd?w=150&h=150&fit=crop&crop=face'
    }
  },
  {
    streamId: '2',
    creatorId: '2',
    title: 'Miniature Painting: Space Marines',
    description: 'Step-by-step guide to painting Warhammer 40K Space Marines',
    category: 'Gaming',
    startTime: new Date(Date.now() - 3600000).toISOString(),
    endTime: null,
    isLive: true,
    streamUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    viewerCount: 89,
    creator: {
      userId: '2',
      username: 'MiniPainter42',
      profileImageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    }
  },
  {
    streamId: '3',
    creatorId: '3',
    title: 'Sourdough Bread Making Masterclass',
    description: 'From starter to finished loaf - master the art of sourdough',
    category: 'Cooking',
    startTime: new Date(Date.now() - 1800000).toISOString(),
    endTime: null,
    isLive: true,
    streamUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_5mb.mp4',
    viewerCount: 203,
    creator: {
      userId: '3',
      username: 'BreadWhisperer',
      profileImageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face'
    }
  },
  {
    streamId: '4',
    creatorId: '4',
    title: 'Advanced Excel Data Analysis',
    description: 'Master pivot tables, macros, and advanced formulas',
    category: 'Tech',
    startTime: new Date(Date.now() - 7200000).toISOString(),
    endTime: new Date(Date.now() - 3600000).toISOString(),
    isLive: false,
    streamUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    viewerCount: 156,
    creator: {
      userId: '4',
      username: 'ExcelNinja',
      profileImageUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face'
    }
  }
];

export const categories = [
  'All',
  'Crafts',
  'Cooking',
  'Gaming',
  'Tech',
  'Music',
  'Art',
  'Fitness',
  'Gardening',
  'Photography'
];

export const mockTips = [
  {
    tipId: '1',
    streamId: '1',
    viewerId: 'viewer1',
    viewerName: 'CraftLover23',
    amount: 5.00,
    timestamp: new Date(Date.now() - 300000).toISOString(),
    message: 'Amazing technique!'
  },
  {
    tipId: '2',
    streamId: '1',
    viewerId: 'viewer2',
    viewerName: 'PotteryFan',
    amount: 2.50,
    timestamp: new Date(Date.now() - 600000).toISOString(),
    message: 'Thanks for the tutorial'
  }
];

export const mockChatMessages = [
  {
    id: '1',
    username: 'CraftLover23',
    message: 'This is so relaxing to watch!',
    timestamp: new Date(Date.now() - 120000).toISOString(),
    isCreator: false
  },
  {
    id: '2',
    username: 'CeramicMaster',
    message: 'Thanks! The key is keeping steady pressure on the clay',
    timestamp: new Date(Date.now() - 90000).toISOString(),
    isCreator: true
  },
  {
    id: '3',
    username: 'PotteryFan',
    message: 'What type of clay are you using?',
    timestamp: new Date(Date.now() - 60000).toISOString(),
    isCreator: false
  },
  {
    id: '4',
    username: 'CeramicMaster',
    message: 'This is stoneware clay, great for beginners!',
    timestamp: new Date(Date.now() - 30000).toISOString(),
    isCreator: true
  }
];