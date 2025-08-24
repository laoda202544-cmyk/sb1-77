import React from 'react';
import { Link } from 'react-router-dom';
import { Play, Mail, Phone, MapPin } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 网站信息 */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Play className="h-8 w-8 text-red-600" />
              <span className="text-xl font-bold">精品小视频</span>
            </div>
            <p className="text-gray-300 mb-4">
              专业的国产精品小视频大全平台，每日更新热门短视频内容。
              手机电脑均可流畅播放，我们致力于为用户提供最优质的视频内容和服务。
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-red-600" />
                <span className="text-gray-300">客服邮箱：service@bukavideo.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-red-600" />
                <span className="text-gray-300">客服热线：400-888-9999</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-red-600" />
                <span className="text-gray-300">地址：北京市朝阳区科技园区</span>
              </div>
            </div>
          </div>

          {/* 快速链接 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li><Link to="/category/hot" className="text-gray-300 hover:text-white transition-colors">热门推荐</Link></li>
              <li><Link to="/category/new" className="text-gray-300 hover:text-white transition-colors">最新上传</Link></li>
              <li><Link to="/category/hd" className="text-gray-300 hover:text-white transition-colors">高清视频</Link></li>
              <li><Link to="/category/short" className="text-gray-300 hover:text-white transition-colors">短视频</Link></li>
              <li><Link to="/category/series" className="text-gray-300 hover:text-white transition-colors">连续剧</Link></li>
              <li><Link to="/category/movie" className="text-gray-300 hover:text-white transition-colors">电影</Link></li>
            </ul>
          </div>

          {/* 用户服务 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">用户服务</h3>
            <ul className="space-y-2">
              <li><Link to="/user" className="text-gray-300 hover:text-white transition-colors">个人中心</Link></li>
              <li><Link to="/terms" className="text-gray-300 hover:text-white transition-colors">使用条款</Link></li>
              <li><Link to="/privacy" className="text-gray-300 hover:text-white transition-colors">隐私政策</Link></li>
            </ul>
          </div>
        </div>

        {/* SEO关键词区域 */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">热门关键词：</h4>
            <div className="flex flex-wrap gap-2">
              {[
                '国产精品小视频', '热门短视频', '每日更新', '手机播放',
                '电脑播放', '流畅播放', '精品视频大全', '短视频平台',
                '高清视频', '移动端视频', '视频分享平台', '在线观看'
              ].map((keyword, index) => (
                <span key={index} className="bg-gray-800 text-gray-300 px-2 py-1 rounded text-xs">
                  {keyword}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-4">
            <h4 className="text-sm font-semibold text-gray-400 mb-2">服务支持：</h4>
            <p className="text-gray-300 text-sm">
              我们提供7×24小时技术支持，确保用户能够流畅观看国产精品小视频。
              每日更新热门内容，手机电脑均可流畅播放，让您随时随地享受精品短视频体验。
              如遇播放问题，请及时联系客服获得帮助。
            </p>
          </div>

          <div className="flex flex-col md:flex-row justify-between items-center pt-4 border-t border-gray-800">
            <p className="text-gray-400 text-sm">
              © 2024 国产精品小视频大全. 保留所有权利. 
              <span className="ml-2">ICP备案号：京ICP备2024000001号</span>
            </p>
            <p className="text-gray-400 text-sm mt-2 md:mt-0">
              专注国产精品小视频服务 | 每日更新热门短视频
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;