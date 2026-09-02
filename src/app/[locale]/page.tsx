import { useTranslations } from 'next-intl';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function Home() {
  const t = useTranslations('home');

  return (
    <div>
      <Header />
      <main>
        <h1>{t('title')}</h1>
        <p>{t('description')}</p>
      </main>
      <Footer />
    </div>
  );
}
