import React from 'react';
import { Link } from 'react-router-dom';
import { FileText, Users, Shield, AlertTriangle, Scale, CheckCircle } from 'lucide-react';

const TermsOfService: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <FileText className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            使用条款
          </h1>
          <p className="text-lg text-gray-600">
            欢迎使用不卡国产小视频平台，请仔细阅读以下使用条款
          </p>
          <p className="text-sm text-gray-500 mt-2">
            最后更新时间：2024年1月1日
          </p>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-md p-8">
          <div className="prose prose-lg max-w-none">
            {/* 接受条款 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <CheckCircle className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">1. 接受条款</h2>
              </div>
              <p className="text-gray-600 leading-relaxed">
                欢迎使用国产精品小视频大全（以下简称"本网站"或"我们"）提供的国产精品小视频服务。
                通过访问、浏览或使用本网站，您表示同意遵守本使用条款的所有规定。
                如果您不同意本条款的任何部分，请不要使用我们的服务。
              </p>
              <p className="text-gray-600 leading-relaxed mt-4">
                本使用条款构成您与本网站之间具有法律约束力的协议。我们保留随时修改这些条款的权利，
                修改后的条款将在网站上公布后立即生效。您继续使用本网站即表示接受修改后的条款。
              </p>
            </section>

            {/* 服务描述 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Users className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">2. 服务描述</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                本网站是一个专业的国产精品小视频大全平台，为用户提供以下服务：
              </p>
              
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>高清流畅的视频在线播放服务</li>
                <li>多样化的视频内容分类和推荐</li>
                <li>智能搜索和个性化推荐功能</li>
                <li>用户账户管理和个人中心服务</li>
                <li>视频收藏、历史记录等个性化功能</li>
                <li>多设备兼容的响应式播放体验</li>
              </ul>
              
              <p className="text-gray-600 leading-relaxed mt-4">
                我们致力于为用户提供最优质的不卡国产小视频观看体验，但不保证服务的绝对连续性和完全无错误。
              </p>
            </section>

            {/* 用户账户 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Shield className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">3. 用户账户</h2>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">3.1 账户注册</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>您必须年满18周岁才能注册账户</li>
                <li>注册时提供的信息必须真实、准确、完整</li>
                <li>您有责任及时更新账户信息</li>
                <li>每个用户只能注册一个账户</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">3.2 账户安全</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>您有责任保护账户密码的安全</li>
                <li>不得与他人共享账户信息</li>
                <li>如发现账户被盗用，应立即通知我们</li>
                <li>您对账户下的所有活动承担责任</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">3.3 账户终止</h3>
              <p className="text-gray-600 leading-relaxed">
                我们保留在以下情况下暂停或终止您账户的权利：违反本使用条款、
                从事非法活动、损害其他用户利益、长期不活跃等。
              </p>
            </section>

            {/* 使用规则 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">4. 使用规则</h2>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">4.1 允许的使用</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>个人非商业目的观看国产精品小视频</li>
                <li>使用搜索、收藏等功能管理个人观看偏好</li>
                <li>与其他用户进行正当的交流互动</li>
                <li>向我们反馈意见和建议</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">4.2 禁止的行为</h3>
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>上传、传播违法、有害、威胁、辱骂、诽谤的内容</li>
                <li>侵犯他人知识产权、隐私权或其他合法权益</li>
                <li>使用技术手段干扰网站正常运行</li>
                <li>恶意攻击、入侵网站系统或数据库</li>
                <li>批量下载、复制网站内容用于商业目的</li>
                <li>传播病毒、恶意代码或其他有害程序</li>
                <li>冒充他人身份或虚假陈述与我们的关系</li>
              </ul>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">4.3 内容标准</h3>
              <p className="text-gray-600 leading-relaxed">
                我们致力于提供健康、积极的国产精品小视频内容。所有内容都经过严格审核，
                确保符合相关法律法规和社会道德标准。我们保留随时删除不当内容的权利。
              </p>
            </section>

            {/* 知识产权 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Scale className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">5. 知识产权</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                本网站的所有内容，包括但不限于：
              </p>
              
              <ul className="list-disc list-inside text-gray-600 space-y-2 mb-4">
                <li>网站设计、布局、图标、标识</li>
                <li>软件代码、算法、数据库</li>
                <li>文字、图片、音频、视频内容</li>
                <li>商标、版权和其他知识产权</li>
              </ul>
              
              <p className="text-gray-600 leading-relaxed">
                均受到相关法律保护。未经我们明确书面许可，您不得复制、修改、分发、
                传播或以其他方式使用这些内容。对于第三方内容，我们尊重其知识产权，
                如有侵权请及时联系我们处理。
              </p>
            </section>

            {/* 免责声明 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <AlertTriangle className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">6. 免责声明</h2>
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-3">6.1 服务可用性</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                我们努力确保国产精品小视频服务的稳定性和可用性，但不保证服务不会中断。
                由于技术故障、维护升级、网络问题等原因导致的服务中断，我们不承担责任。
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">6.2 内容准确性</h3>
              <p className="text-gray-600 leading-relaxed mb-4">
                我们努力确保网站内容的准确性，但不保证所有信息都是最新、准确或完整的。
                用户应自行判断内容的可靠性。
              </p>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">6.3 第三方链接</h3>
              <p className="text-gray-600 leading-relaxed">
                网站可能包含指向第三方网站的链接。我们不对这些第三方网站的内容、
                隐私政策或做法承担责任。
              </p>
            </section>

            {/* 责任限制 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Scale className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">7. 责任限制</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                在法律允许的最大范围内，我们对以下情况不承担责任：
              </p>
              
              <ul className="list-disc list-inside text-gray-600 space-y-2">
                <li>因使用或无法使用本服务而导致的任何直接、间接、偶然、特殊或后果性损害</li>
                <li>因网络故障、系统维护等技术原因导致的服务中断</li>
                <li>因用户违反使用条款而导致的任何损失</li>
                <li>因第三方行为导致的任何损害</li>
                <li>因不可抗力因素导致的服务中断或数据丢失</li>
              </ul>
            </section>

            {/* 争议解决 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Scale className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">8. 争议解决</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                本使用条款受中华人民共和国法律管辖。因使用本网站而产生的任何争议，
                双方应首先通过友好协商解决。如协商不成，任何一方均可向本网站所在地人民法院提起诉讼。
              </p>
              
              <p className="text-gray-600 leading-relaxed">
                如果本使用条款的任何条款被认定为无效或不可执行，其余条款仍然有效。
              </p>
            </section>

            {/* 联系信息 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <Users className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">9. 联系我们</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed mb-4">
                如果您对本使用条款有任何疑问或需要帮助，请通过以下方式联系我们：
              </p>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <ul className="text-gray-600 space-y-2">
                  <li><strong>客服邮箱：</strong> service@bukavideo.com</li>
                  <li><strong>客服热线：</strong> 400-888-9999</li>
                  <li><strong>在线客服：</strong> 工作日 9:00-18:00</li>
                  <li><strong>公司地址：</strong> 北京市朝阳区科技园区</li>
                  <li><strong>邮政编码：</strong> 100000</li>
                </ul>
              </div>
              
              <p className="text-gray-600 leading-relaxed mt-4">
                我们承诺在收到您的咨询后24小时内回复。为了更好地为您服务，
                请在联系时详细描述您遇到的问题。
              </p>
            </section>

            {/* 生效日期 */}
            <section className="mb-8">
              <div className="flex items-center mb-4">
                <CheckCircle className="h-6 w-6 text-red-600 mr-2" />
                <h2 className="text-2xl font-bold text-gray-900">10. 生效日期</h2>
              </div>
              
              <p className="text-gray-600 leading-relaxed">
                本使用条款自2024年1月1日起生效。我们保留随时修改本条款的权利，
                修改后的条款将在网站上公布。您继续使用本网站即表示接受修改后的条款。
              </p>
              
              <p className="text-gray-600 leading-relaxed mt-4">
                感谢您选择国产精品小视频大全平台，我们将持续为您提供优质的精品短视频服务！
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

export default TermsOfService;