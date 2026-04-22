import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { GlassCard, AnimatedItem } from '../components/design-system';
import { useNavigate } from 'react-router-dom';

// 隐私政策内容数据
const privacySections = [
  {
    title: '一、信息收集',
    content: `我们可能会收集以下类型的信息：

1. 账户信息：当您注册成为我们的用户时，我们会收集您的手机号码、用户名、密码等基本信息。

2. 使用数据：我们会自动收集您使用我们服务时的相关信息，包括访问时间、浏览记录、点击行为等。

3. 设备信息：我们会收集您使用的设备类型、操作系统版本、设备标识符等技术信息。

4. 位置信息：经您授权后，我们可能会收集您的地理位置信息，以便为您提供更精准的服务。`,
  },
  {
    title: '二、信息使用',
    content: `我们收集的信息将用于以下目的：

1. 提供和维护我们的服务，包括个性化内容推荐。

2. 改进和优化我们的产品，提升用户体验。

3. 与您进行沟通，包括发送服务通知、安全警报和支持消息。

4. 防止欺诈和滥用行为，保障账户安全。

5. 遵守法律法规要求，配合相关部门的合法调查。`,
  },
  {
    title: '三、信息保护',
    content: `我们高度重视您的信息安全，采取了以下保护措施：

1. 数据加密：我们使用行业标准的加密技术保护您的数据传输和存储安全。

2. 访问控制：严格限制对员工访问用户数据的权限，仅授权人员可访问必要信息。

3. 安全审计：定期进行安全审计和漏洞扫描，及时发现和修复安全隐患。

4. 数据备份：建立完善的数据备份机制，防止数据丢失。`,
  },
  {
    title: '四、信息共享',
    content: `我们承诺不会出售您的个人信息。仅在以下情况下，我们可能会共享您的信息：

1. 经您明确同意或授权。

2. 与我们的关联公司共享，以提供更好的服务。

3. 与可信赖的合作伙伴共享，用于提供您请求的服务。

4. 根据法律法规要求，或应政府部门、司法机关的合法要求。`,
  },
  {
    title: '五、您的权利',
    content: `您对自己的个人信息享有以下权利：

1. 访问权：您有权访问我们持有的关于您的个人信息。

2. 更正权：您有权要求更正不准确的个人信息。

3. 删除权：在符合法律规定的情况下，您有权要求删除您的个人信息。

4. 撤回同意权：您有权随时撤回之前给予的同意。

5. 投诉权：如果您认为我们处理您的个人信息违反了相关法律，您有权向监管部门投诉。`,
  },
  {
    title: '六、Cookie 和类似技术',
    content: `我们使用 Cookie 和类似技术来：

1. 记住您的登录状态和偏好设置。

2. 分析用户使用行为，改进我们的服务。

3. 提供个性化的内容和广告。

您可以通过浏览器设置管理 Cookie 偏好，但请注意，禁用 Cookie 可能会影响某些功能的正常使用。`,
  },
  {
    title: '七、未成年人保护',
    content: `我们的服务主要面向成年人。如果您是未成年人，请在监护人的指导下使用我们的服务，并在征得监护人同意后提供个人信息。

如果我们发现自己在未获得监护人同意的情况下收集了未成年人的个人信息，我们会尽快删除相关数据。`,
  },
  {
    title: '八、政策更新',
    content: `我们可能会不时更新本隐私政策。当我们对政策进行重大变更时，我们会通过应用内通知或其他适当方式告知您。

建议您定期查看本政策，以了解我们如何保护您的信息。政策变更后的继续使用将被视为您接受修改后的政策。`,
  },
  {
    title: '九、联系我们',
    content: `如果您对本隐私政策有任何疑问、意见或建议，或希望行使您的权利，请通过以下方式联系我们：

邮箱：privacy@dazongshi.com

电话：400-888-8888

地址：北京市朝阳区大宗大厦 18 层

我们将在收到您的请求后 15 个工作日内予以回复。`,
  },
];

export function PrivacyPolicy() {
  const navigate = useNavigate();

  return (
    <div className="pb-6 pt-4 px-4 bg-[#F8FAFC] min-h-screen font-sans">
      {/* NavBar */}
      <header className="flex items-center gap-3 mb-4">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <ChevronLeft size={20} className="text-[#64748B]" />
        </motion.button>
        <h1 className="text-xl font-bold text-[#0F172A]">隐私政策</h1>
      </header>

      {/* 更新日期 */}
      <AnimatedItem index={0}>
        <div className="mb-4 text-center">
          <span className="text-xs text-[#94A3B8]">最后更新日期：2024年1月1日</span>
        </div>
      </AnimatedItem>

      {/* 隐私政策内容 */}
      <div className="space-y-3">
        {privacySections.map((section, index) => (
          <AnimatedItem key={section.title} index={index + 1}>
            <GlassCard>
              <div className="space-y-3">
                <h2 className="text-base font-semibold text-[#0F172A]">
                  {section.title}
                </h2>
                <div className="text-sm text-[#334155] leading-relaxed whitespace-pre-line">
                  {section.content}
                </div>
              </div>
            </GlassCard>
          </AnimatedItem>
        ))}
      </div>

      {/* 底部声明 */}
      <AnimatedItem index={privacySections.length + 1}>
        <div className="mt-6 text-center">
          <div className="text-xs text-[#94A3B8]">
            感谢您阅读我们的隐私政策
          </div>
          <div className="text-xs text-[#94A3B8] mt-1">
            大宗师 保留所有权利
          </div>
        </div>
      </AnimatedItem>
    </div>
  );
}

export default PrivacyPolicy;
