
import InViewWrapper from "@/hooks/InViewWrapper";

const AboutSection = () => {
  const bulletPoints = [
    "Healthcare and Medical Support",
    "Education and Skill Development",
    "Community Development Programs",
    "Disaster Relief and Rehabilitation",
  ];

  return (
   <section id="about" className="bg-secondary/50 py-12">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    {/* Heading */}
    <div className="text-center mb-12">
      <InViewWrapper>
        <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-4">
          About Human Life Care Charitable Trust
        </h2>
      </InViewWrapper>
      <InViewWrapper delay={200}>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed smooth-justify">
          Located at ADRA under Raghunathpur Subdivision, Purulia, WB, we are an NGO dedicated to serving humanity
          with compassion and empathy, bridging gaps in healthcare,
          education, and social services.
        </p>
      </InViewWrapper>
    </div>

    {/* Two Column Layout */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      {/* Left Content */}
      <div>
        <InViewWrapper>
          <h3 className="text-2xl font-bold text-green-600 mb-6 text-center">
            Our Commitment to Humanity
          </h3>
        </InViewWrapper>

        <InViewWrapper delay={200}>
          <p className="text-muted-foreground mb-6 leading-relaxed smooth-justify">
            Human Life Care Charitable Trust stands as a beacon of hope for
            vulnerable individuals and communities across West Bengal. Our
            comprehensive approach addresses critical needs in healthcare,
            education, and social welfare.
          </p>
        </InViewWrapper>

        <InViewWrapper delay={400}>
          <p className="text-muted-foreground mb-6 leading-relaxed smooth-justify">
            Through our dedicated programs, we've touched the lives of over
            3,000 beneficiaries, providing essential support that transforms
            lives and builds stronger communities. Our work spans across
            multiple sectors, ensuring no one is left behind.
          </p>
        </InViewWrapper>

        <div className="space-y-4">
          {bulletPoints.map((point, idx) => (
            <InViewWrapper key={idx} delay={600 + idx * 150}>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-primary rounded-full"></div>
                <span className="text-foreground">{point}</span>
              </div>
            </InViewWrapper>
          ))}
        </div>
      </div>

      {/* Right Visual Block */}
      <InViewWrapper delay={400}>
        <div className="relative">
          <div className="aspect-video bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center transition-transform transform hover:scale-105 hover:shadow-2xl">
            <div className="text-center p-8">
              <img
                src="/logo.jpeg"
                alt="Human Life Care Logo"
                className="h-28 w-28 mx-auto mb-4 rounded-full shadow-lg"
              />
              <h4 className="text-xl font-semibold text-foreground mb-2">
                Making a Difference
              </h4>
              <p className="text-muted-foreground">
                Every life touched is a step towards a better tomorrow
              </p>
            </div>
          </div>
        </div>
      </InViewWrapper>
    </div>
  </div>

  {/* Tailwind Animation & Smooth Justify */}
  <style>{`
    @keyframes slide-up {
      from { opacity: 0; transform: translateY(40px); }
      to { opacity: 1; transform: translateY(0); }
    }
    .animate-slide-up {
      animation: slide-up 0.8s ease-out forwards;
    }
    .smooth-justify {
      text-align: justify;
      text-justify: inter-word;
      hyphens: auto;
    }
  `}</style>
</section>

  );
};

export default AboutSection;
