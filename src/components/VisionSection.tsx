
import { Card, CardContent } from "@/components/ui/card";
import InViewWrapper from "@/hooks/InViewWrapper";
import presidentImg from "@/assets/president.jpg";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";


const VisionCard = () => {
  const visionPoints = [
    "A world where every individual has access to quality healthcare, education, and social welfare, empowering them to live with dignity and purpose. Our vision encompasses a future where geographical, economic, and social barriers no longer prevent people from accessing essential services. We aim to build communities where every person has the opportunity to thrive and contribute meaningfully to society.",
    "Through our continued efforts, we seek to create a ripple effect of positive change that extends far beyond our immediate reach, inspiring others to join us in building a more equitable and compassionate world.",
    "We focus on sustainable development, community empowerment, and inclusive growth to ensure long-term impact and lasting transformation.",
  ];

  return (
    <section className="bg-background py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Vision Section */}
        <InViewWrapper>
          <Card className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden">
            <CardContent className="p-6 sm:p-8 md:p-12">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-green-600 mb-6 text-center">
                Our Vision
              </h2>

              {/* Paragraphs with stagger animation */}
              <div className="space-y-6 text-base sm:text-lg text-muted-foreground leading-relaxed text-justify">
                {visionPoints.map((text, idx) => (
                  <InViewWrapper key={idx} delay={idx * 300}>
                    <p>{text}</p>
                  </InViewWrapper>
                ))}
              </div>
            </CardContent>
          </Card>
        </InViewWrapper>

        {/* Future Plans */}
        <InViewWrapper>
          <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl mt-8 p-6 sm:p-8 md:p-12 text-center animate-fade-in">
            <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-foreground mb-6">
              Future Plans & Aspirations
            </h3>
            As we look toward the future, we remain committed to expanding our reach and deepening our impact. Our plans include establishing new healthcare centers, old age homes, and shelter house for rescued vagabonds. We will also launch educational initiatives and develop innovative programs that address emerging social challenges.
          </div>
        </InViewWrapper>

        {/* President's Note */}


        <InViewWrapper>
          <Card className="bg-white/5 backdrop-blur-md border border-white/10 rounded-xl overflow-hidden mt-8 transform transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl">
            <CardContent className="p-6 sm:p-8 md:p-12 text-center">
              <Dialog>
                <DialogTrigger asChild>
                  <div className="relative inline-block cursor-pointer group">
                    {/* Image */}
                    <img
                      src={presidentImg}
                      alt="President"
                      className="mx-auto w-48 h-48 object-cover object-top rounded-full shadow-lg transition group-hover:opacity-80"
                    />

                    {/* Overlay text */}
                    <span className="absolute inset-0 flex items-center justify-center text-green-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition">
                      View Full Size
                    </span>
                  </div>

                </DialogTrigger>

                {/* Modal with full-size image */}
                <DialogContent className="p-0 max-w-4xl">
                  <img
                    src={presidentImg}
                    alt="President full size"
                    className="w-full h-auto rounded-lg"
                  />
                </DialogContent>
              </Dialog>
              <InViewWrapper>
                <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-8 sm:p-12">
                  <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-700 mb-6 text-center">
                    President&apos;s Note
                  </h3>
                  <InViewWrapper>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                      Welcome to <span className="font-semibold">Human Life Care Charitable Trust</span>,
                      a non-profit organization dedicated to serving humanity with compassion and empathy.
                      As President, I am honored to lead this noble endeavor, driven by our mission to provide
                      essential support to those in need.
                    </p>
                  </InViewWrapper>

                  <InViewWrapper>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                      At Human Life Care Charitable Trust, we believe every individual deserves dignity, care,
                      and opportunity. Our team works tirelessly to address the critical challenges facing our
                      communities, from healthcare and education to social welfare and disaster relief.
                    </p>
                  </InViewWrapper>

                  <InViewWrapper>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-6">
                      Our vision is a world where every person has access to basic necessities, equal
                      opportunities, and a chance to thrive. We invite you to join with us on this journey, as we
                      work together to create a brighter future for all.
                    </p>
                  </InViewWrapper>

                  <InViewWrapper>
                    <p className="text-base sm:text-lg text-gray-700 leading-relaxed mb-10">
                      Thank you for your support and partnership.
                    </p>
                  </InViewWrapper>

                  <InViewWrapper>
                    <div className="text-right">
                      <p className="text-base sm:text-lg italic text-gray-600">Sincerely,</p>
                      <p className="text-lg sm:text-xl font-semibold text-blue-700">Kausik Biswas</p>
                      <p className="text-gray-600">Founder & President</p>
                      <p className="text-gray-600">Human Life Care Charitable Trust</p>
                    </div>
                  </InViewWrapper>

                </div>
              </InViewWrapper>
            </CardContent>
          </Card>
        </InViewWrapper>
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

export default VisionCard;
