// Hero.jsx – Banner chính nền sáng, nút gọi/Zalo nổi bật
import { motion } from 'framer-motion';
import { CheckCircle2, Phone } from 'lucide-react';
import {
  handleContactConversion,
  PHONE_URL,
  ZALO_URL,
} from '../utils/googleAdsConversion';

// Ảnh ghép từ ảnh thật của khách hàng, nền trắng cùng tone với trang.
const HERO_IMG = '/images/thuc-te/hero-trang-chu-moi.webp';

const BADGES = [
  'Khảo sát tận nơi',
  'Hỗ trợ tháo dỡ',
  'Thanh toán nhanh tại chỗ',
];

const STATS = [
  { num: '500+', label: 'Đơn thu mua' },
  { num: '10+', label: 'Năm kinh nghiệm' },
  { num: '100%', label: 'Khách hàng hài lòng' },
  { num: '24h', label: 'Phản hồi & định giá' },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: [0.4, 0, 0.2, 1] },
});

export default function Hero() {
  return (
    <section id="hero" className="home-hero relative overflow-hidden">
      <div className="relative z-10 mx-auto grid w-full max-w-[1400px] gap-7 px-4 pb-10 pt-[84px] md:gap-10 md:px-10 md:pb-16 md:pt-28 lg:grid-cols-[minmax(0,1.1fr)_minmax(380px,0.9fr)] lg:items-center lg:gap-14 lg:px-12 lg:py-28 2xl:px-16">
        <div className="min-w-0">
          <motion.p
            {...fadeUp(0.05)}
            className="mb-3 inline-flex items-center gap-2 rounded-full bg-sand px-3.5 py-1.5 font-body text-xs font-semibold text-amber md:mb-5 md:text-sm"
          >
            Đồ Cũ Duy Đông · Thu mua tận nơi TP.HCM
          </motion.p>

          <motion.h1
            {...fadeUp(0.1)}
            className="hero-title mb-4 font-display font-700 text-walnut md:mb-6"
          >
            Thu Mua <span className="text-amber">Cửa Gỗ Cũ, Cửa Nhôm Kính Cũ</span>
            <br className="hidden md:block" />
            <span className="md:hidden">{' '}</span>
            & Cửa Nhôm Xingfa Cũ <span className="text-amber">Tại TP.HCM</span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.2)}
            className="mb-5 max-w-xl font-body text-[15px] leading-7 text-muted md:mb-7 md:text-lg md:leading-relaxed"
          >
            Nhận thu mua cửa gỗ cũ, cửa nhôm kính cũ và cửa nhôm Xingfa cũ
            tại TP.HCM. Khảo sát tận nơi, hỗ trợ tháo dỡ và thanh toán nhanh
            tại chỗ.
          </motion.p>

          <motion.div
            {...fadeUp(0.28)}
            className="mb-5 grid gap-3 min-[400px]:grid-cols-2 sm:flex sm:flex-wrap md:mb-7"
          >
            <a
              href={PHONE_URL}
              onClick={(event) => handleContactConversion(event, PHONE_URL)}
              className="btn-primary justify-center"
            >
              <Phone size={17} /> Gọi 0334 636 810
            </a>
            <a
              href={ZALO_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(event) => handleContactConversion(event, ZALO_URL, { openInNewTab: true })}
              className="inline-flex items-center justify-center gap-2 rounded-full border-[1.5px] border-[#0068FF] bg-white px-6 py-3.5 font-body text-sm font-semibold text-[#0068FF] transition-transform hover:-translate-y-0.5"
            >
              <img src="/images/zalo-icon.png" alt="" width="22" height="22" className="h-[22px] w-[22px] object-contain" />
              Gửi ảnh qua Zalo
            </a>
          </motion.div>

          <motion.ul
            {...fadeUp(0.36)}
            data-hero-benefits
            className="flex flex-wrap gap-2 md:mb-10 md:gap-3"
          >
            {BADGES.map((badge) => (
              <li
                key={badge}
                className="inline-flex items-center gap-1.5 rounded-full border border-amber/20 bg-white px-3 py-1.5 font-body text-xs font-semibold text-charcoal md:px-4 md:py-2"
              >
                <CheckCircle2 size={14} className="text-amber" />
                {badge}
              </li>
            ))}
          </motion.ul>

          <motion.div
            {...fadeUp(0.5)}
            className="hidden grid-cols-4 gap-3 md:grid"
          >
            {STATS.map(({ num, label }) => (
              <div
                key={label}
                className="rounded-2xl border border-amber/10 bg-white px-3 py-5 text-center shadow-card xl:px-5"
              >
                <div className="stat-number">{num}</div>
                <p className="mt-1 font-body text-[11px] tracking-wide text-muted xl:text-xs">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.figure
          {...fadeUp(0.3)}
          data-mobile-hero-collage
          className="mx-auto w-full max-w-[520px] overflow-hidden rounded-[22px] bg-white shadow-[0_20px_55px_rgba(28,25,23,0.12)] md:rounded-[26px] lg:justify-self-end lg:rounded-[28px]"
        >
          <img
            src={HERO_IMG}
            alt="Cửa gỗ cũ, cửa nhôm kính cũ và cửa nhôm Xingfa cũ thực tế"
            width="1065"
            height="1476"
            className="block h-auto w-full"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
        </motion.figure>
      </div>
    </section>
  );
}
