import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import MissionSection from '@/components/MissionSection';
import VisionSection from '@/components/VisionSection';
import ProjectsSection from '@/components/ProjectsSection';





import Footer from '@/components/Footer';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import FAQSection from '../components/FAQSection';

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />        
        <MissionSection />
        <VisionSection />  
         <ProjectsSection />
        <FAQSection />     
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
};

export default Index;
