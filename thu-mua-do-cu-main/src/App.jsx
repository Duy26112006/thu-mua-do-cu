// App.jsx – Root component: ghép tất cả section + nút float Zalo
import Header  from './components/Header';
import Hero    from './components/Hero';
import Services from './components/Services';
import Process  from './components/Process';
import Contact  from './components/Contact';
import Footer   from './components/Footer';
import ZaloFloat from './components/ZaloFloat';
import ServicePage from './components/ServicePage';
import { useEffect } from 'react';
import { getServicePageFromPath } from './data/servicePages';

export default function App({ path }) {
  const currentPath = path ?? (typeof window !== 'undefined' ? window.location.pathname : '/');
  const servicePage = getServicePageFromPath(currentPath);

  // Trang đã sẵn sàng: từ giờ nút Gọi/Zalo do code chính đếm chuyển đổi.
  useEffect(() => {
    window.__contactReady = true;
  }, []);

  return (
    <>
      <Header forceSolid={Boolean(servicePage)} />
      <main>
        {servicePage ? (
          <>
            <ServicePage service={servicePage} />
            <Contact />
          </>
        ) : (
          <>
            <Hero />
            <Services />
            <Process />
            <Contact />
          </>
        )}
      </main>
      <Footer />
      <ZaloFloat
        phoneNumber="0334636810"
        hideInitially={Boolean(servicePage)}
      />
    </>
  );
}
