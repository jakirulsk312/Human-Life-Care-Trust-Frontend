
import { Heart, Stethoscope, GraduationCap, HandHeart } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import InViewWrapper from "@/hooks/InViewWrapper";

const missionPoints = [
  {
    icon: Heart,
    title: "Love & Care",
    description:
      "Serving humanity with genuine love, care, and respect for every individual.",
    gradient: "from-pink-500 to-red-400",
  },
  {
    icon: Stethoscope,
    title: "Healthcare",
    description:
      "Bridging gaps in healthcare to ensure quality medical services for all.",
    gradient: "from-green-400 to-blue-500",
  },
  {
    icon: GraduationCap,
    title: "Education",
    description:
      "Providing educational opportunities and skill development programs.",
    gradient: "from-yellow-400 to-orange-500",
  },
  {
    icon: HandHeart,
    title: "Social Service",
    description:
      "Comprehensive social services that uplift communities and individuals.",
    gradient: "from-purple-500 to-indigo-500",
  },
];

const MissionSection = () => {
  return (
    <section id="mission" className="bg-background py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <InViewWrapper>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-4">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Serving humanity with love, care, and respect, while bridging gaps
              in healthcare, education, and social service.
            </p>
          </div>
        </InViewWrapper>

        {/* Mission Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {missionPoints.map((point, index) => (
            <InViewWrapper key={index} delay={index * 150}>
              <Card className="group bg-white/5 backdrop-blur-md border border-white/10 rounded-xl p-6 
                               hover:shadow-2xl hover:scale-105 transition-transform duration-500 ease-out overflow-hidden">
                <CardContent className="text-center">
                  <div
                    className={`w-16 h-16 mx-auto mb-6 rounded-full flex items-center justify-center bg-gradient-to-br ${point.gradient} text-white text-2xl transform transition-all duration-500 group-hover:scale-110`}
                  >
                    <point.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground group-hover:text-green-400 transition-colors duration-500">
                    {point.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {point.description}
                  </p>
                </CardContent>
              </Card>
            </InViewWrapper>
          ))}
        </div>
      </div>

      {/* Tailwind Animation */}
      <style>{`
        @keyframes slide-up {
          from { opacity: 0; transform: translateY(40px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default MissionSection;
  
