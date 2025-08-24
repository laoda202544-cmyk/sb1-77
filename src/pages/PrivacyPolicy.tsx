import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Eye, Lock, Database, UserCheck, AlertCircle } from 'lucide-react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Shield className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            隐私政策
          </h1>
          <p className="text-lg text-gray-600">
            我们重视您的隐私，致力于保护您的个人信息安全
          </p>
          <p className="text-sm text-gray-500 mt-2">
            最后更新时间：2024年1月1日
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="prose prose-lg max-w-none">
            {/* 概述 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Eye className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">1. 概述</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                国产精品小视频大全（以下简称"我们"）深知个人信息对您的重要性，并会尽全力保护您的个人信息安全可靠。
                我们致力于维持您对我们的信任，恪守以下原则，保护您的个人信息：权责一致原则、目的明确原则、
                选择同意原则、最少够用原则、确保安全原则、主体参与原则、公开透明原则等。
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                本隐私政策适用于您通过国产精品小视频大全平台使用我们的产品和服务。我们希望通过本隐私政策向您说明，
                在您使用我们的产品或服务时，我们如何收集、使用、储存和分享这些信息，以及我们为您提供的访问、
                更新、控制和保护这些信息的方式。
              </p>
            </section>

            {/* 信息收集 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Database className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">2. 我们收集的信息</h2>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.1 您主动提供的信息</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>注册账户时提供的用户名、邮箱地址等基本信息</li>
                <li>个人资料中的头像、个人简介等可选信息</li>
                <li>您在使用服务过程中主动提交的内容和信息</li>
                <li>与客服联系时提供的相关信息</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.2 自动收集的信息</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>设备信息：设备型号、操作系统版本、浏览器类型等</li>
                <li>日志信息：IP地址、访问时间、访问页面、停留时长等</li>
                <li>使用行为：观看记录、搜索历史、收藏记录等</li>
                <li>位置信息：基于IP地址的大致地理位置（如需要）</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">2.3 第三方信息</h3>
              <p className="text-gray-600 leading-relaxed">
                当您选择使用第三方账号（如微信、QQ）登录时，我们会根据您的授权获取该第三方账号的相关信息，
                包括头像、昵称等公开信息。
              </p>
            </section>

            {/* 信息使用 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <UserCheck className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">3. 信息使用方式</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                我们会出于以下目的，收集和使用您的个人信息：
              </p>
              
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>为您提供国产精品小视频的观看服务</li>
                <li>维护和改进我们的服务质量</li>
                <li>个性化推荐您可能感兴趣的视频内容</li>
                <li>处理您的客服咨询和技术支持请求</li>
                <li>发送服务相关的通知和更新</li>
                <li>进行数据分析以优化用户体验</li>
                <li>防范安全风险，保护平台和用户安全</li>
                <li>遵守法律法规要求</li>
              </ul>
            </section>

            {/* 信息分享 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Lock className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">4. 信息分享与披露</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                我们不会向第三方出售、出租或以其他方式披露您的个人信息，除非：
              </p>
              
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>获得您的明确同意</li>
                <li>根据法律法规要求或政府主管部门的要求</li>
                <li>为保护我们的合法权益</li>
                <li>为保护公共安全和利益</li>
                <li>与我们的关联公司、服务供应商分享（仅限于提供服务所必需）</li>
              </ul>
            </section>

            {/* 信息安全 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <AlertCircle className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">5. 信息安全保护</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                我们非常重视您个人信息的安全，采取了多种安全措施来保护您的信息：
              </p>
              
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>使用加密技术对敏感信息进行加密存储和传输</li>
                <li>建立严格的数据访问权限控制和审计机制</li>
                <li>定期进行安全评估和漏洞扫描</li>
                <li>建立安全事件应急响应机制</li>
                <li>对员工进行信息安全培训</li>
              </ul>
            </section>

            {/* 用户权利 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <UserCheck className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">6. 您的权利</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                您对自己的个人信息享有以下权利：
              </p>
              
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>访问权：您有权了解我们收集、使用您个人信息的情况</li>
                <li>更正权：您有权要求我们更正或补充您的个人信息</li>
                <li>删除权：在特定情况下，您有权要求我们删除您的个人信息</li>
                <li>撤回同意：您有权撤回之前给予的同意</li>
                <li>投诉举报：您有权向有关监管部门投诉举报</li>
              </ul>
            </section>

            {/* Cookie政策 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Database className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">7. Cookie和类似技术</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                我们使用Cookie和类似技术来提供更好的用户体验：
              </p>
              
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>记住您的登录状态和偏好设置</li>
                <li>分析网站使用情况，优化服务性能</li>
                <li>提供个性化的内容推荐</li>
                <li>防范安全风险</li>
              </ul>
              
              <p className="text-gray-600 leading-relaxed mt-4">
                您可以通过浏览器设置来管理Cookie，但这可能会影响某些功能的正常使用。
              </p>
            </section>

            {/* 未成年人保护 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Shield className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">8. 未成年人信息保护</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                我们非常重视对未成年人个人信息的保护。如果您是18周岁以下的未成年人，
                在使用我们的国产精品小视频服务前，应事先取得您的家长或法定监护人的同意。
                如果您是未成年人的监护人，当您对您所监护的未成年人的个人信息处理存在疑问时，
                请通过本隐私政策公布的联系方式与我们联系。
              </p>
            </section>

            {/* 政策更新 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <AlertCircle className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">9. 隐私政策的更新</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                我们可能会适时更新本隐私政策。当隐私政策发生变更时，我们会在网站上发布更新后的隐私政策，
                并通过网站公告、弹窗提示或其他适当方式提醒您相关内容的更新。
                请您经常查看本隐私政策，以便及时了解隐私政策的变化。
              </p>
            </section>

            {/* 联系我们 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <UserCheck className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">10. 联系我们</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                如果您对本隐私政策有任何疑问、意见或建议，请通过以下方式与我们联系：
              </p>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <ul className="text-gray-600 space-y-2">
                  <li><strong>邮箱：</strong> privacy@bukavideo.com</li>
                  <li><strong>客服热线：</strong> 400-888-9999</li>
                  <li><strong>地址：</strong> 北京市朝阳区科技园区</li>
                  <li><strong>邮编：</strong> 100000</li>
                </ul>
              </div>
              
              <p className="text-gray-600 leading-relaxed mt-4">
                我们将在收到您的反馈后尽快回复您的请求。为了保障安全，
                我们可能需要您提供书面请求或以其他方式证明您的身份。
              </p>
            </section>
          </div>
        </div>

        {/* 返回链接 */}
        <div className="text-center mt-8">
          <Link
            to="/"
            className="inline-flex items-center bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition-colors"
          >
            返回首页
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;