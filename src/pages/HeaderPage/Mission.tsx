import Footer from '@/components/Footer';
import Header from '@/components/Header';
import MissionSection from '@/components/MissionSection';

const Mission = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="pt-16">
        <MissionSection />
      </div>
      <Footer/>
    </div>
  );
};

export default Mission;
