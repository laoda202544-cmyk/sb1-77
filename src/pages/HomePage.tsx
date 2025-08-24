import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Play, Eye, Heart, Clock, TrendingUp, Star } from 'lucide-react';
import { useVideo } from '../contexts/VideoContext';

const HomePage: React.FC = () => {
  const { videos, getRecommendedVideos } = useVideo();
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', name: '全部', icon: Star },
    { id: 'hot', name: '热门推荐', icon: TrendingUp },
    { id: 'new', name: '最新上传', icon: Clock },
    { id: 'hd', name: '高清视频', icon: Play },
    { id: 'short', name: '短视频', icon: Eye },
    { id: 'series', name: '连续剧', icon: Heart }
  ];

  const featuredVideos = videos.slice(0, 6);
  const displayVideos = activeCategory === 'all' 
    ? videos.slice(0, 24) 
    : videos.filter(video => video.category === activeCategory).slice(0, 24);

  const formatViews = (views: number): string => {
    if (views >= 10000) {
      return `${(views / 10000).toFixed(1)}万`;
    }
    return views.toString();
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays === 1) return '今天';
    if (diffDays <= 7) return `${diffDays}天前`;
    if (diffDays <= 30) return `${Math.ceil(diffDays / 7)}周前`;
    return `${Math.ceil(diffDays / 30)}个月前`;
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-red-800 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              国产精品小视频大全
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-red-100">
              每日更新 · 热门短视频 · 流畅播放
            </p>
            <p className="text-lg mb-8 text-red-100 max-w-3xl mx-auto">
              每日更新，手机电脑均可流畅播放！专业的国产精品小视频大全平台，
              为您提供最新热门短视频内容，高清画质，极致体验。
            </p>
            <Link
              to="/category/hot"
              className="inline-flex items-center bg-white text-red-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              <Play className="mr-2 h-5 w-5" />
              立即观看
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Videos */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            精选推荐
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVideos.map((video) => (
              <Link
                key={video.id}
                to={`/video/${video.id}`}
                className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/logo.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <Play className="text-white opacity-0 group-hover:opacity-100 transition-opacity h-12 w-12" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                    {video.duration}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">
                    {video.title}
                  </h3>
                  <div className="flex items-center text-sm text-gray-500 space-x-4">
                    <span className="flex items-center">
                      <Eye className="h-4 w-4 mr-1" />
                      {formatViews(video.views)}
                    </span>
                    <span className="flex items-center">
                      <Heart className="h-4 w-4 mr-1" />
                      {video.likes}
                    </span>
                    <span>{formatDate(video.uploadDate)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${
                    activeCategory === category.id
                      ? 'bg-red-600 text-white shadow-lg'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <IconComponent className="h-5 w-5" />
                  <span>{category.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Video Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {displayVideos.map((video) => (
              <Link
                key={video.id}
                to={`/video/${video.id}`}
                className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="relative aspect-video">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = '/logo.jpg';
                    }}
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <Play className="text-white opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8" />
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-xs">
                    {video.duration}
                  </div>
                </div>
                <div className="p-3">
                  <h3 className="font-medium text-gray-900 mb-1 line-clamp-2 text-sm">
                    {video.title}
                  </h3>
                  <div className="flex items-center text-xs text-gray-500 space-x-3">
                    <span className="flex items-center">
                      <Eye className="h-3 w-3 mr-1" />
                      {formatViews(video.views)}
                    </span>
                    <span>{formatDate(video.uploadDate)}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* SEO Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              为什么选择我们的国产精品小视频大全？
            </h2>
            <p className="text-lg text-gray-600">
              每日更新热门内容，为用户提供最优质的短视频观看体验
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Play className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">流畅播放</h3>
              <p className="text-gray-600">
                采用先进的视频编码技术，确保手机电脑均可流畅播放国产精品小视频
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Eye className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">高清画质</h3>
              <p className="text-gray-600">
                支持多种分辨率选择，从标清到超高清，满足不同用户的观看需求
              </p>
            </div>
            <div className="text-center">
              <div className="bg-red-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <Heart className="h-8 w-8 text-red-600" />
              </div>
              <h3 className="text-xl font-semibold mb-2">精品内容</h3>
              <p className="text-gray-600">
                每日更新热门短视频内容，精心筛选的国产精品视频，为您带来最佳观看体验
              </p>
            </div>
          </div>

          <div className="prose prose-lg mx-auto text-gray-600">
            <p>
              我们的国产精品小视频大全平台专注于每日更新热门短视频内容，为用户提供高质量的视频和流畅的播放体验。
              通过先进的CDN技术和智能缓存系统，确保视频在任何设备上都能快速加载和播放。
              手机电脑均可流畅播放，让您随时随地享受精品短视频内容。
            </p>
            <p>
              我们的内容团队每日更新，为用户筛选和推荐最优质的国产精品小视频。
              从热门短视频到最新上传，我们的分类系统让您能够轻松找到感兴趣的内容。
              智能推荐算法会根据您的观看历史推荐相关的精彩短视频。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;