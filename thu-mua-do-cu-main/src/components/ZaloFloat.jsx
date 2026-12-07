import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Phone } from 'lucide-react';
import { handleContactConversion } from '../utils/googleAdsConversion';

export default function ZaloFloat({ phoneNumber = '0334636810', hideInitially = false }) {
  const phoneUrl = `tel:${phoneNumber}`;
  const zaloUrl = `https://zalo.me/${phoneNumber}`;
  const prettyPhone = phoneNumber.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3');
  const [isVisible, setIsVisible] = useState(!hideInitially);

  useEffect(() => {
    if (!hideInitially) {
      setIsVisible(true);
      return undefined;
    }

    const updateVisibility = () => setIsVisible(window.scrollY >= 560);
    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });

    return () => window.removeEventListener('scroll', updateVisibility);
  }, [hideInitially]);

  return (
    <>
      {/* Điện thoại & máy tính bảng: thanh liên hệ cố định cuối màn hình */}
      <nav
        aria-label="Liên hệ nhanh"
        className="zalo-contact-bar fixed inset-x-0 bottom-0 z-[999] border-t border-amber/15 bg-white/95 px-3 pt-2 shadow-[0_-6px_24px_rgba(28,25,23,0.10)] backdrop-blur-md lg:hidden"
        style={{ paddingBottom: 'max(0.5rem, env(safe-area-inset-bottom))' }}
      >
        <div className="mx-auto flex max-w-xl items-stretch gap-2.5">
          <a
            href={zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(event) => handleContactConversion(event, zaloUrl, { openInNewTab: true })}
            aria-label={`Nhắn Zalo ${phoneNumber}`}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl border-[1.5px] border-[#0068FF]/30 bg-[#EEF5FF] px-3 py-2.5 font-body text-sm font-bold text-[#0068FF]"
          >
            <img src="/images/zalo-icon.png" alt="" width="26" height="26" className="h-[26px] w-[26px] object-contain" />
            Zalo
          </a>
          <a
            href={phoneUrl}
            onClick={(event) => handleContactConversion(event, phoneUrl)}
            aria-label={`Gọi ${phoneNumber}`}
            className="flex flex-[1.6] items-center justify-center gap-2.5 rounded-2xl px-3 py-2 text-white"
            style={{ background: 'linear-gradient(135deg, #E4570F, #F97316)', boxShadow: '0 4px 16px rgba(228,87,15,0.35)' }}
          >
            <motion.span
              animate={{ rotate: [0, -14, 14, -14, 14, 0] }}
              transition={{ repeat: Infinity, duration: 0.7, repeatDelay: 1.8 }}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20"
            >
              <Phone size={17} />
            </motion.span>
            <span className="text-left leading-tight">
              <span className="block font-body text-[10px] font-semibold uppercase tracking-wider text-white/85">Gọi báo giá</span>
              <span className="block font-body text-[17px] font-bold tabular-nums">{prettyPhone}</span>
            </span>
          </a>
        </div>
      </nav>

      {/* Máy tính: nút nổi góc trái */}
      <div
        aria-hidden={!isVisible}
        className={`zalo-contact-float fixed left-5 z-[999] hidden flex-col items-start gap-3 transition-all duration-300 ease-out lg:flex ${
          isVisible
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <motion.a
          href={zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(event) => handleContactConversion(event, zaloUrl, { openInNewTab: true })}
          animate={{
            rotate: [0, -15, 15, -15, 15, -10, 10, 0],
            scale: [1, 1.15, 1.15, 1.15, 1.15, 1.1, 1.1, 1],
          }}
          transition={{ repeat: Infinity, duration: 0.8, repeatDelay: 1.5 }}
          aria-label={`Mở Zalo ${phoneNumber}`}
          tabIndex={isVisible ? 0 : -1}
          className="h-14 w-14 cursor-pointer overflow-hidden rounded-full bg-white p-1.5"
          style={{ boxShadow: '0 6px 24px rgba(0,104,255,0.45)' }}
        >
          <img
            src="/images/zalo-icon.png"
            alt="Biểu tượng Zalo"
            width="56"
            height="56"
            className="h-full w-full object-contain"
          />
        </motion.a>

        <motion.a
          href={phoneUrl}
          onClick={(event) => handleContactConversion(event, phoneUrl)}
          animate={{
            scale: [1, 1.12, 0.95, 1.12, 0.95, 1.08, 1],
            x: [0, -4, 4, -4, 4, -2, 0],
          }}
          transition={{ repeat: Infinity, duration: 0.7, repeatDelay: 1.5 }}
          aria-label={`Gọi ${phoneNumber}`}
          tabIndex={isVisible ? 0 : -1}
          className="flex cursor-pointer items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-white"
          style={{ background: '#E4570F', boxShadow: '0 4px 20px rgba(228,87,15,0.5)' }}
        >
          <Phone size={16} /> {phoneNumber}
        </motion.a>
      </div>
    </>
  );
}
