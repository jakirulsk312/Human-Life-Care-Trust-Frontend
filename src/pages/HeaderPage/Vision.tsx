import Footer from '@/components/Footer';
import Header from '@/components/Header';

import VisionSection from '@/components/VisionSection';

const Vision = () => {
  return (
     <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <VisionSection/>
      </div>
      <Footer/>
    </div>
  );
};

export default Vision;