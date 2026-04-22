import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { GlassCard, AnimatedItem } from '../components/design-system';

export function UserAgreement() {
  const navigate = useNavigate();

  const agreementSections = [
    {
      title: '一、服务条款',
      content: [
        '1.1 本协议是您与本平台之间关于使用本平台服务所订立的协议。您在使用本平台服务之前，应当仔细阅读本协议的全部内容。',
        '1.2 本平台提供的服务包括但不限于行情数据、资讯信息、分析工具等。您同意并遵守本平台公布的各项服务规则和管理规定。',
        '1.3 本平台有权根据实际情况随时修改本协议内容，并在平台上予以公告。如您继续使用本平台服务，即视为您接受修改后的协议。',
        '1.4 您在使用本平台服务时，应当遵守国家法律法规，不得利用本平台从事任何违法违规活动。',
      ],
    },
    {
      title: '二、用户权利',
      content: [
        '2.1 您有权按照本平台的规定，使用本平台提供的各项服务。',
        '2.2 您有权对本平台的服务提出意见和建议，本平台将认真对待您的反馈。',
        '2.3 您有权随时终止使用本平台服务，但应妥善处理相关数据和资产。',
        '2.4 您有权要求本平台保护您的个人信息安全，本平台将采取合理措施保护您的隐私。',
      ],
    },
    {
      title: '三、隐私保护',
      content: [
        '3.1 本平台重视用户隐私保护，将严格按照法律法规收集、使用和保护您的个人信息。',
        '3.2 本平台收集的个人信息包括但不限于您的注册信息、使用记录、设备信息等，仅用于提供服务和改善用户体验。',
        '3.3 未经您的同意，本平台不会向第三方披露您的个人信息，但法律法规另有规定的除外。',
        '3.4 您有权查询、更正、删除您的个人信息，具体操作方法请参阅本平台的隐私政策。',
      ],
    },
    {
      title: '四、免责声明',
      content: [
        '4.1 本平台提供的行情数据、资讯信息仅供参考，不构成任何投资建议。您应当独立判断并自行承担投资风险。',
        '4.2 因不可抗力、系统维护、网络故障等原因导致服务中断或数据丢失的，本平台不承担责任。',
        '4.3 对于因您违反本协议或相关法律法规而导致的任何损失，本平台不承担责任。',
        '4.4 本平台对第三方链接的内容不承担责任，您访问第三方链接的风险由您自行承担。',
      ],
    },
    {
      title: '五、知识产权',
      content: [
        '5.1 本平台的所有内容，包括但不限于文字、图片、图表、数据、软件等，均受知识产权法律法规保护。',
        '5.2 未经本平台书面许可，您不得复制、修改、传播、销售本平台的内容。',
        '5.3 您在本平台发布的内容，您保留相应的知识产权，但您授予本平台免费使用、复制、修改、传播该内容的权利。',
      ],
    },
    {
      title: '六、协议终止',
      content: [
        '6.1 如您违反本协议的任何条款，本平台有权随时终止向您提供服务。',
        '6.2 您可随时停止使用本平台服务，本协议即告终止。',
        '6.3 协议终止后，本平台仍有权保留您的相关数据，法律法规另有规定的除外。',
      ],
    },
    {
      title: '七、其他条款',
      content: [
        '7.1 本协议的订立、执行和解释均适用中华人民共和国法律。',
        '7.2 因本协议引起的或与本协议有关的任何争议，双方应友好协商解决；协商不成的，任何一方均可向本平台所在地有管辖权的人民法院提起诉讼。',
        '7.3 本协议的任何条款被认定为无效或不可执行的，不影响其他条款的效力。',
        '7.4 本平台未行使或执行本协议任何权利或规定，不构成对该权利或规定的放弃。',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans">
      {/* NavBar */}
      <header className="flex items-center p-4 sticky top-0 bg-[#F8FAFC] z-10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate(-1)}
          className="p-2 rounded-full bg-white border border-slate-100 shadow-sm"
        >
          <ArrowLeft size={18} className="text-[#64748B]" />
        </motion.button>
        <h1 className="flex-1 text-center text-lg font-bold text-[#0F172A]">用户协议</h1>
        <div className="w-10" />
      </header>

      {/* 协议内容区域 */}
      <div className="px-4 pb-8">
        <AnimatedItem>
          <GlassCard className="mb-4">
            <div className="py-2">
              <h2 className="text-base font-bold text-[#0F172A] mb-3">用户协议</h2>
              <p className="text-sm text-[#64748B] leading-relaxed">
                欢迎使用本平台服务！请您仔细阅读以下用户协议内容。本协议构成您与本平台之间的法律协议，规范您对本平台服务的使用。
              </p>
              <p className="text-sm text-[#64748B] leading-relaxed mt-2">
                最后更新日期：2026年4月23日
              </p>
            </div>
          </GlassCard>
        </AnimatedItem>

        {agreementSections.map((section, index) => (
          <AnimatedItem key={section.title} index={index + 1}>
            <GlassCard className="mb-3">
              <div className="py-2">
                <h3 className="text-sm font-bold text-[#0F172A] mb-3">{section.title}</h3>
                <div className="space-y-2">
                  {section.content.map((paragraph, pIndex) => (
                    <p
                      key={pIndex}
                      className="text-sm text-[#334155] leading-relaxed"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </GlassCard>
          </AnimatedItem>
        ))}

        {/* 底部提示 */}
        <AnimatedItem index={agreementSections.length + 1}>
          <div className="mt-6 text-center">
            <p className="text-xs text-[#94A3B8]">
              如您对本协议有任何疑问，请联系客服
            </p>
          </div>
        </AnimatedItem>
      </div>
    </div>
  );
}

export default UserAgreement;
