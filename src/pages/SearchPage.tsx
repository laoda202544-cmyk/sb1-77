import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Play, Eye, Heart, Filter } from 'lucide-react';
import { useVideo } from '../contexts/VideoContext';

const SearchPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const { searchVideos } = useVideo();
  const [results, setResults] = useState<any[]>([]);
  const [sortBy, setSortBy] = useState('relevance');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState(query);
  const resultsPerPage = 20;

  useEffect(() => {
    if (query) {
      let searchResults = searchVideos(query);
      
      // 排序逻辑
      switch (sortBy) {
        case 'latest':
          searchResults = searchResults.sort((a, b) => 
            new Date(b.uploadDate).getTime() - new Date(a.uploadDate).getTime()
          );
          break;
        case 'popular':
          searchResults = searchResults.sort((a, b) => b.views - a.views);
          break;
        case 'likes':
          searchResults = searchResults.sort((a, b) => b.likes - a.likes);
          break;
        default:
          // 相关性排序（简单实现）
          searchResults = searchResults.sort((a, b) => {
            const aRelevance = a.title.toLowerCase().includes(query.toLowerCase()) ? 2 : 1;
            const bRelevance = b.title.toLowerCase().includes(query.toLowerCase()) ? 2 : 1;
            return bRelevance - aRelevance;
          });
          break;
      }
      
      setResults(searchResults);
      setCurrentPage(1);
    }
  }, [query, sortBy, searchVideos]);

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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  // 分页逻辑
  const totalPages = Math.ceil(results.length / resultsPerPage);
  const startIndex = (currentPage - 1) * resultsPerPage;
  const currentResults = results.slice(startIndex, startIndex + resultsPerPage);

  const renderPagination = () => {
    const pages = [];
    const maxVisiblePages = 5;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage < maxVisiblePages - 1) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          onClick={() => setCurrentPage(i)}
          className={`px-3 py-2 mx-1 rounded ${
            currentPage === i
              ? 'bg-red-600 text-white'
              : 'bg-white text-gray-700 hover:bg-gray-100'
          }`}
        >
          {i}
        </button>
      );
    }

    return (
      <div className="flex justify-center items-center space-x-2 mt-8">
        <button
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
          className="px-4 py-2 bg-white text-gray-700 rounded hover:bg-gray-100 disabled:opacity-50"
        >
          上一页
        </button>
        {pages}
        <button
          onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages}
          className="px-4 py-2 bg-white text-gray-700 rounded hover:bg-gray-100 disabled:opacity-50"
        >
          下一页
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="mb-6">
            <div className="relative max-w-2xl mx-auto">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="搜索不卡国产小视频..."
                placeholder="搜索国产精品小视频..."
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent text-lg"
              />
              <Search className="absolute left-4 top-3.5 h-6 w-6 text-gray-400" />
              <button
                type="submit"
                className="absolute right-2 top-2 bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                搜索
              </button>
            </div>
          </form>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                搜索结果: "{query}"
              </h1>
              <p className="text-gray-600">
                找到 {results.length} 个相关的国产精品小视频
              </p>
            </div>
            
            {/* Sort Controls */}
            <div className="flex items-center space-x-2 mt-4 md:mt-0">
              <Filter className="h-5 w-5 text-gray-500" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="relevance">相关性</option>
                <option value="latest">最新上传</option>
                <option value="popular">最多观看</option>
                <option value="likes">最多点赞</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Search Results */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {results.length === 0 ? (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              没有找到相关视频
            </h2>
            <p className="text-gray-600 mb-6">
              尝试使用其他关键词搜索国产精品小视频
            </p>
            <Link
              to="/"
              className="inline-flex items-center bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
            >
              返回首页
            </Link>
          </div>
        ) : (
          <>
            <div className="space-y-6">
              {currentResults.map((video) => (
                <Link
                  key={video.id}
                  to={`/video/${video.id}`}
                  className="group bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow flex"
                >
                  <div className="relative w-64 aspect-video flex-shrink-0">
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
                    <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 rounded text-sm">
                      {video.duration}
                    </div>
                  </div>
                  
                  <div className="flex-1 p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                      {video.title}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-3">
                      {video.description}
                    </p>
                    
                    <div className="flex items-center text-sm text-gray-500 space-x-6 mb-3">
                      <span className="flex items-center">
                        <Eye className="h-4 w-4 mr-1" />
                        {formatViews(video.views)} 次观看
                      </span>
                      <span className="flex items-center">
                        <Heart className="h-4 w-4 mr-1" />
                        {video.likes} 点赞
                      </span>
                      <span>{formatDate(video.uploadDate)}</span>
                      <span>上传者: {video.uploader}</span>
                    </div>
                    
                    <div className="flex flex-wrap gap-2">
                      {video.tags.slice(0, 3).map((tag: string, index: number) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && renderPagination()}
          </>
        )}
      </div>

      {/* SEO Content */}
      <section className="bg-white py-12 mt-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              搜索国产精品小视频的最佳平台
            </h2>
            <p className="text-gray-600">
              我们提供最全面的视频搜索功能，帮您快速找到想要的精品短视频内容
            </p>
          </div>
          
          <div className="prose prose-lg mx-auto text-gray-600">
            <p>
              我们的搜索功能采用智能算法，能够根据视频标题、描述、标签等多个维度进行匹配，
              确保您能够快速找到相关的国产精品小视频内容。支持多种排序方式，
              包括相关性、最新上传、观看次数和点赞数量，满足不同用户的搜索需求。
            </p>
            <p>
              无论您搜索什么类型的短视频内容，我们都能为您提供高质量的搜索结果。
              所有视频都经过优化处理，确保在各种设备上都能流畅播放，
              手机电脑均可流畅播放，为您带来最佳的观看体验。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SearchPage;