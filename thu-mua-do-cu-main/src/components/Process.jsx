// Process.jsx – Quy trình 4 bước + Google Maps
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { MessageCircle, ClipboardList, Truck, BadgeCheck, MapPin, Navigation } from 'lucide-react';

const MAPS_URL = 'https://www.google.com/maps/search/?api=1&query=1364+L%C3%AA+%C4%90%E1%BB%A9c+Th%E1%BB%8D%2C+An+H%E1%BB%99i+%C4%90%C3%B4ng%2C+H%E1%BB%93+Ch%C3%AD+Minh';

const STEPS = [
  { num: '01', icon: <MessageCircle size={28} />, title: 'Liên hệ & Mô tả', desc: 'Gọi điện hoặc nhắn tin Zalo, gửi ảnh đồ cũ cần thanh lý. Hoàn toàn miễn phí, không ràng buộc.' },
  { num: '02', icon: <ClipboardList size={28} />, title: 'Định giá nhanh', desc: 'Chúng tôi định giá trong vòng 30 phút – trực tiếp tại nhà hoặc qua hình ảnh bạn gửi.' },
  { num: '03', icon: <Truck size={28} />, title: 'Đến tận nơi vận chuyển', desc: 'Đội ngũ chuyên nghiệp đến tháo dỡ, bốc xếp hoàn toàn miễn phí. Không phát sinh phí ẩn.' },
  { num: '04', icon: <BadgeCheck size={28} />, title: 'Thanh toán ngay', desc: 'Tiền mặt hoặc chuyển khoản ngay tại chỗ sau khi bàn giao xong. Nhanh, gọn, uy tín.' },
];

function StepItem({ step, index }) {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.55, delay: index * 0.13, ease: [0.4, 0, 0.2, 1] }} className="flex items-start gap-5 group">
      <div className="flex-shrink-0 flex flex-col items-center">
        <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-2 transition-all duration-400 group-hover:scale-105" style={{ background: 'linear-gradient(135deg, var(--amber), var(--gold))', boxShadow: '0 6px 20px rgba(228,87,15,0.3)' }}>
          {step.icon}
        </div>
        {index < STEPS.length - 1 && (
          <div className="w-px flex-1 min-h-[2.5rem]" style={{ background: 'linear-gradient(to bottom, var(--amber), transparent)' }} />
        )}
      </div>
      <div className="pb-8">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-display font-700 text-3xl leading-none" style={{ color: 'rgba(228,87,15,0.28)' }}>{step.num}</span>
          <h3 className="font-display text-walnut font-700 text-xl">{step.title}</h3>
        </div>
        <p className="font-body text-muted text-sm leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  const { ref: headRef, inView: headInView } = useInView({ triggerOnce: true });
  const { ref: imgRef, inView: imgInView } = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section id="process" className="py-16 md:py-28 relative overflow-hidden" style={{ background: '#FFFFFF' }}>
      <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'rgba(228,87,15,0.06)' }} />

      <div className="max-w-7xl mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left: Google Maps */}
          <motion.div ref={imgRef} initial={{ opacity: 0, x: -50 }} animate={imgInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }} className="relative">
            <div className="relative rounded-3xl overflow-hidden shadow-warm border border-amber/10" style={{ height: '480px', background: 'linear-gradient(160deg, #FFF6EE 0%, #FFE8D6 100%)' }}>
              {/* Lớp nền dự phòng khi bản đồ chưa tải */}
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center" style={{ backgroundImage: 'linear-gradient(rgba(228,87,15,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(228,87,15,0.07) 1px, transparent 1px)', backgroundSize: '36px 36px' }}>
                <div className="flex h-16 w-16 items-center justify-center rounded-full text-white shadow-lg" style={{ background: 'linear-gradient(135deg, #E4570F, #F97316)' }}>
                  <MapPin size={30} />
                </div>
                <div>
                  <p className="font-display text-xl font-bold text-walnut">Đồ Cũ Duy Đông</p>
                  <p className="mt-1 font-body text-sm text-muted">1364 Lê Đức Thọ, An Hội Đông, TP.HCM</p>
                </div>
                <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-primary">
                  <Navigation size={16} /> Xem đường đi
                </a>
              </div>
              {imgInView && (<iframe
                className="absolute inset-0"
                title="Bản đồ Đồ Cũ Duy Đông"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3918.8!2d106.6546673!3d10.8551633!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x317529bf3ddcb0ad%3A0x552b5f6ef16a0da0!2s1364%20%C4%90.%20L%C3%AA%20%C4%90%E1%BB%A9c%20Th%E1%BB%8D%2C%20Khu%20ph%E1%BB%91%202%2C%20An%20H%E1%BB%99i%20%C4%90%C3%B4ng%2C%20H%E1%BB%93%20Ch%C3%AD%20Minh!5e0!3m2!1svi!2svn!4v1714000000000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />)}
            </div>
            <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={imgInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.5, delay: 0.4 }} className="absolute -bottom-6 -right-4 md:-right-8 rounded-2xl p-5 shadow-hover" style={{ background: '#FFFFFF', border: '1px solid rgba(228,87,15,0.25)' }}>
              <p className="font-body text-walnut text-xs font-semibold leading-relaxed">📍 1364 Lê Đức Thọ<br />An Hội Đông, TP.HCM</p>
            </motion.div>
            <div className="absolute -top-4 -left-4 w-20 h-20 rounded-tl-3xl pointer-events-none" style={{ border: '3px solid var(--amber)', borderRight: 'none', borderBottom: 'none', opacity: 0.6 }} />
          </motion.div>

          {/* Right: Steps */}
          <div>
            <motion.div ref={headRef} initial={{ opacity: 0, y: 25 }} animate={headInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-12">
              <p className="section-tag mb-4">Quy Trình Thu Mua</p>
              <h2 className="font-display font-700 text-walnut mb-4" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
                Chỉ <span className="text-amber">4 Bước</span> Đơn Giản
              </h2>
              <p className="font-body text-muted text-sm leading-relaxed">
                Quy trình minh bạch, rõ ràng — bạn nhận tiền ngay trong ngày mà không cần lo lắng bất cứ điều gì.
              </p>
            </motion.div>
            <div>
              {STEPS.map((step, i) => <StepItem key={step.num} step={step} index={i} />)}
            </div>
            <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ delay: 0.5 }} viewport={{ once: true }} className="mt-4">
              <a href="#contact" onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }} className="btn-primary">
                Bắt Đầu Ngay
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}