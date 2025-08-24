import React, { createContext, useContext, useState, useEffect } from 'react';

export interface Video {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  views: number;
  likes: number;
  uploadDate: string;
  category: string;
  tags: string[];
  uploader: string;
}

interface VideoContextType {
  videos: Video[];
  getVideosByCategory: (category: string) => Video[];
  getVideoById: (id: string) => Video | undefined;
  searchVideos: (query: string) => Video[];
  getRecommendedVideos: (currentVideoId?: string) => Video[];
}

const VideoContext = createContext<VideoContextType | undefined>(undefined);

export const useVideo = () => {
  const context = useContext(VideoContext);
  if (context === undefined) {
    throw new Error('useVideo must be used within a VideoProvider');
  }
  return context;
};

// 生成50条视频数据
const generateVideos = (): Video[] => {
  const categories = ['hot', 'new', 'hd', 'short', 'series', 'movie'];
  const videoFiles = ['/1.mp4', '/2.mp4', '/3.mp4', '/4.mp4', '/5.mp4'];
  
  const titles = [
    '精彩国产精品小视频合集第一期',
    '高清流畅观看体验 - 每日更新',
    '最新上传精品短视频精选',
    '手机端完美播放 - 短视频专区',
    '国产精品内容 - 连续剧推荐',
    '电影级画质体验 - 高清专区',
    '移动端优化播放 - 流畅不卡',
    '用户热门收藏 - 精品视频',
    '全网最火爆内容 - 每日更新',
    '专业制作团队 - 品质保证'
  ];

  const descriptions = [
    '这是一部精心制作的国产精品小视频，采用先进的编码技术确保播放流畅，手机电脑均可观看。内容丰富多彩，画质清晰，是您休闲娱乐的最佳选择。',
    '高清画质，流畅播放，每日更新的热门短视频内容。我们致力于为用户提供最佳的观看体验，确保在任何网络环境下都能流畅播放。',
    '最新上传的优质视频内容，经过专业团队精心制作和优化。支持多种分辨率选择，满足不同用户的观看需求。',
    '短小精悍的视频内容，适合快节奏的现代生活。每个视频都经过精心剪辑，确保内容精彩且播放流畅。',
    '连续剧形式的视频内容，情节连贯，制作精良。采用最新的视频压缩技术，在保证画质的同时减少加载时间。'
  ];

  const uploaders = ['优质内容制作组', '专业视频团队', '热门UP主', '精品工作室', '创意制作人'];

  return Array.from({ length: 50 }, (_, index) => ({
    id: (index + 1).toString(),
    title: `${titles[index % titles.length]} - 第${index + 1}集`,
    description: descriptions[index % descriptions.length],
    thumbnail: `/${(index % 50) + 1}.webp`,
    videoUrl: videoFiles[index % videoFiles.length],
    duration: `${Math.floor(Math.random() * 20) + 5}:${String(Math.floor(Math.random() * 60)).padStart(2, '0')}`,
    views: Math.floor(Math.random() * 100000) + 1000,
    likes: Math.floor(Math.random() * 5000) + 100,
    uploadDate: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString(),
    category: categories[index % categories.length],
    tags: [
      '国产精品小视频',
      '高清播放',
      '流畅观看',
      '每日更新',
      '热门短视频',
      '移动端优化',
    ].slice(0, Math.floor(Math.random() * 3) + 2),
    uploader: uploaders[index % uploaders.length]
  }));
};

export const VideoProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [videos] = useState<Video[]>(generateVideos());

  const getVideosByCategory = (category: string): Video[] => {
    if (category === 'all') return videos;
    return videos.filter(video => video.category === category);
  };

  const getVideoById = (id: string): Video | undefined => {
    return videos.find(video => video.id === id);
  };

  const searchVideos = (query: string): Video[] => {
    const lowercaseQuery = query.toLowerCase();
    return videos.filter(video => 
      video.title.toLowerCase().includes(lowercaseQuery) ||
      video.description.toLowerCase().includes(lowercaseQuery) ||
      video.tags.some(tag => tag.toLowerCase().includes(lowercaseQuery))
    );
  };

  const getRecommendedVideos = (currentVideoId?: string): Video[] => {
    let filteredVideos = videos;
    if (currentVideoId) {
      filteredVideos = videos.filter(video => video.id !== currentVideoId);
    }
    
    // 随机推荐，实际项目中可以基于用户行为和视频相似度
    return filteredVideos
      .sort(() => Math.random() - 0.5)
      .slice(0, 12);
  };

  return (
    <VideoContext.Provider value={{
      videos,
      getVideosByCategory,
      getVideoById,
      searchVideos,
      getRecommendedVideos
    }}>
      {children}
    </VideoContext.Provider>
  );
};