
  import { useState, useEffect } from "react";
  import { ArrowRight, Users, Heart, Target } from "lucide-react";
  import { motion } from "framer-motion";
  import InViewWrapper from "@/hooks/InViewWrapper";
  import { useNavigate } from "react-router-dom";


  // Import your local images
  import img1 from "@/assets/HomePage/1.jpg";
  import img2 from "@/assets/HomePage/2.jpg";
  import img3 from "@/assets/HomePage/3.jpg";
  import img4 from "@/assets/HomePage/4.jpg";
  import img5 from "@/assets/HomePage/5.jpg";
  import img6 from "@/assets/HomePage/6.jpg";
  import img7 from "@/assets/HomePage/7.jpg";
  import img8 from "@/assets/HomePage/8.jpg";
  import img9 from "@/assets/HomePage/9.jpg";
  import img10 from "@/assets/HomePage/10.jpg";

  const HeroSection = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const heroImages = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10];

    const navigate = useNavigate();

  const goToProjects = () => navigate("/projects");
  const goToContact = () => navigate("/contact");


    useEffect(() => {
      const timer = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % heroImages.length);
      }, 4000);
      return () => clearInterval(timer);
    }, [heroImages.length]);

    const nextSlide = () =>
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);

    const prevSlide = () =>
      setCurrentSlide((prev) => (prev - 1 + heroImages.length) % heroImages.length);

    const scrollToSection = (sectionId: string) => {
      const element = document.getElementById(sectionId);
      if (element) element.scrollIntoView({ behavior: "smooth" });
    };

    return (
      <section className="relative min-h-[100dvh] pt-10 sm:pt-14 lg:pt-16 flex items-center justify-center overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-800">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(34,197,94,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(34,197,94,0.1)_1px,transparent_1px)] bg-[size:50px_50px] animate-pulse"></div>
        </div>

        {/* Enhanced Neon Glow Overlays */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Large animated glows */}
          <div className="absolute top-10 left-10 w-96 h-96 bg-green-500/40 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/40 rounded-full blur-3xl animate-pulse delay-2000" />
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-yellow-400/30 rounded-full blur-3xl animate-pulse delay-1000" />
          
          {/* Additional smaller glows for more depth */}
          <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-green-400/30 rounded-full blur-2xl animate-pulse delay-500" />
          <div className="absolute bottom-1/4 left-1/4 w-64 h-64 bg-purple-400/30 rounded-full blur-2xl animate-pulse delay-1500" />
          
          {/* Gradient overlay for more futuristic look */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/30"></div>
        </div>

        {/* Futuristic border glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400/60 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-400/60 to-transparent"></div>
          <div className="absolute top-0 bottom-0 left-0 w-px bg-gradient-to-b from-transparent via-yellow-400/60 to-transparent"></div>
          <div className="absolute top-0 bottom-0 right-0 w-px bg-gradient-to-b from-transparent via-green-400/60 to-transparent"></div>
        </div>

        <div className="relative z-10 text-center text-white max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
          {/* Heading left-to-right slide-in */}
          <motion.h1
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1.2 }}
            className="text-2xl sm:text-4xl md:text-4xl lg:text-4xl font-bold mb-3 sm:mb-4 leading-tight drop-shadow-[0_0_10px_rgba(34,197,94,0.5)]"
          >
            Welcome to{" "}
            <span className="bg-gradient-to-r from-green-400 via-yellow-400 to-purple-500 bg-clip-text text-transparent block sm:inline drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]">
              Human Life Care
            </span>{" "}
            <span className="block">Charitable Trust</span>
             <span className="bg-gradient-to-r from-green-400 via-yellow-400 to-purple-500 bg-clip-text text-transparent block sm:inline drop-shadow-[0_0_20px_rgba(34,197,94,0.8)]">
              (HLCCT-NGO)
            </span>{" "}
          </motion.h1>

          {/* Paragraph */}
          <InViewWrapper delay={150}>
            <p className="text-sm sm:text-base md:text-lg mb-5 sm:mb-7 text-gray-200 max-w-3xl mx-auto leading-relaxed smooth-justify drop-shadow-lg">
              An NGO dedicated to serving humanity with compassion and empathy. Our
              mission is to provide essential support to vulnerable individuals and
              communities, ensuring dignity, equality and opportunities for holistic
              growth.
            </p>
          </InViewWrapper>

          {/* Image Slider */}
          <InViewWrapper delay={300}>
            <div className="relative w-full max-w-5xl mx-auto mb-8 h-[350px] sm:h-[450px] rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(0,255,128,0.6)] border border-green-400/30">
              {/* Glowing border effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-green-400/20 via-transparent to-purple-400/20 p-[1px]">
                <div className="w-full h-full rounded-2xl bg-black/20"></div>
              </div>
              
              {heroImages.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Slide ${index}`}
                  className={`absolute inset-0 w-full h-full object-contain bg-black transition-opacity duration-1000 ${
                    index === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                />
              ))}

              <button
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white bg-green-500/50 hover:bg-green-500/80 rounded-full p-2 shadow-[0_0_15px_rgba(34,197,94,0.6)] border border-green-400/30 hover:border-green-400/60 transition-all duration-300"
                onClick={prevSlide}
              >
                ‹
              </button>
              <button
                className="absolute right-3 top-1/2 -translate-y-1/2 text-white bg-green-500/50 hover:bg-green-500/80 rounded-full p-2 shadow-[0_0_15px_rgba(34,197,94,0.6)] border border-green-400/30 hover:border-green-400/60 transition-all duration-300"
                onClick={nextSlide}
              >
                ›
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-2">
                {heroImages.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      index === currentSlide
                        ? "bg-green-400 shadow-[0_0_12px_#22c55e]"
                        : "bg-white/40 hover:bg-white/60"
                    }`}
                  />
                ))}
              </div>
            </div>
          </InViewWrapper>

          {/* Buttons */}
          <InViewWrapper delay={450}>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-7 sm:mb-10 mx-auto">
            <button
    onClick={goToProjects}
    className="bg-gradient-to-r from-green-500 to-purple-600 hover:from-green-600 hover:to-purple-700 text-white font-semibold text-xs sm:text-sm py-2 sm:py-2.5 px-4 sm:px-5 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-[0_0_25px_rgba(34,197,94,0.4)] hover:shadow-[0_0_35px_rgba(34,197,94,0.6)] border border-green-400/30"
  >
    Explore Our Projects
    <ArrowRight className="ml-2 h-4 w-4" />
  </button>

  <button
    onClick={goToContact}
    className="bg-gradient-to-r from-yellow-400 to-pink-500 hover:from-yellow-500 hover:to-pink-600 text-white font-semibold text-xs sm:text-sm py-2 sm:py-2.5 px-4 sm:px-5 rounded-lg flex items-center justify-center transition-all duration-300 transform hover:scale-105 shadow-[0_0_25px_rgba(251,191,36,0.4)] hover:shadow-[0_0_35px_rgba(251,191,36,0.6)] border border-yellow-400/30"
  >
    Get Involved
  </button>

            </div>
          </InViewWrapper>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-7 mt-6 sm:mt-12 max-w-3xl mx-auto">
            <InViewWrapper delay={600}>
              <div className="text-center bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-green-400/20 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                <div className="flex items-center justify-center mb-1.5 sm:mb-2">
                  <Users className="h-6 w-6 sm:h-7 sm:w-7 text-green-400 drop-shadow-[0_0_8px_rgba(34,197,94,0.8)]" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-green-300 drop-shadow-[0_0_8px_rgba(34,197,94,0.6)]">
                  3,000+
                </div>
                <p className="text-gray-300 text-xs sm:text-sm">
                  Beneficiaries Served
                </p>
              </div>
            </InViewWrapper>

            <InViewWrapper delay={750}>
              <div className="text-center bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-purple-400/20 shadow-[0_0_20px_rgba(147,51,234,0.2)]">
                <div className="flex items-center justify-center mb-1.5 sm:mb-2">
                  <Target className="h-6 w-6 sm:h-7 sm:w-7 text-purple-400 drop-shadow-[0_0_8px_rgba(147,51,234,0.8)]" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-purple-300 drop-shadow-[0_0_8px_rgba(147,51,234,0.6)]">
                  9+
                </div>
                <p className="text-gray-300 text-xs sm:text-sm">Active Projects</p>
              </div>
            </InViewWrapper>

            <InViewWrapper delay={900}>
              <div className="text-center bg-black/20 backdrop-blur-sm rounded-xl p-4 border border-yellow-400/20 shadow-[0_0_20px_rgba(251,191,36,0.2)]">
                <div className="flex items-center justify-center mb-1.5 sm:mb-2">
                  <Heart className="h-6 w-6 sm:h-7 sm:w-7 text-yellow-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
                </div>
                <div className="text-xl sm:text-2xl font-bold text-yellow-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]">
                  15+
                </div>
                <p className="text-gray-300 text-xs sm:text-sm">Focus Areas</p>
              </div>
            </InViewWrapper>
          </div>

          {/* Slogan */}
          <InViewWrapper delay={1050}>
            <div className="mt-10 sm:mt-14 lg:mt-20">
              <p className="text-base sm:text-lg lg:text-xl font-semibold bg-gradient-to-r from-green-400 via-yellow-400 to-purple-500 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]">
                Caring for Humanity
              </p>
            </div>
          </InViewWrapper>
        </div>
      </section>
    );
  };

  export default HeroSection;