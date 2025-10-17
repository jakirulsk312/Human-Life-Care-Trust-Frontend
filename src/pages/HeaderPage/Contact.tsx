import { Phone, Mail, MapPin, Clock, Facebook, Youtube } from "lucide-react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InViewWrapper from "@/hooks/InViewWrapper";

const socialLinks = [
  { name: "Facebook", href: "https://www.facebook.com/humanlifecarecharitabletrust", icon: Facebook, color: "text-blue-600", bgColor: "bg-blue-600" },
  { name: "Youtube", href: "https://youtube.com/@humanlifecarengo", icon: Youtube, color: "text-red-600", bgColor: "bg-red-600" },
];

const ContactSection = () => {
  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 7076248777"],
      color: "text-green-500",
      bgColor: "bg-green-50",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["humanlifecarect777@gmail.com"],
      color: "text-blue-500",
      bgColor: "bg-blue-50",
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["Panchudanga, P.O. Adra, Dist.- Purulia, West Bengal, PIN-723121, India"],
      color: "text-red-500",
      bgColor: "bg-red-50",
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Mon - Fri: 9:00 AM - 8:00 PM", "Sat: 9:00 AM - 2:00 PM"],
      color: "text-purple-500",
      bgColor: "bg-purple-50",
    },
  ];

  return (
    <>
      <Header />
      <section id="contact" className="bg-secondary/50 py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <div className="text-center mb-12">
            <InViewWrapper>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                Get In Touch
              </h2>
            </InViewWrapper>
            <InViewWrapper delay={150}>
              <p className="text-base text-muted-foreground max-w-2xl mx-auto">
                Ready to make a difference? Contact us to learn how you can get
                involved in our mission to serve humanity with compassion and
                empathy.
              </p>
            </InViewWrapper>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left - Contact Information */}
            <div className="space-y-6 mx-auto w-full">
              <InViewWrapper>
                <h3 className="text-xl font-bold text-foreground mb-4 text-center">
                  Contact Information
                </h3>
              </InViewWrapper>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {contactInfo.map((info, index) => (
                  <InViewWrapper key={index} delay={index * 150}>
                    <Card className="card-shadow transition-all duration-300 hover:scale-105 hover:shadow-2xl h-full">
                      <CardContent className="p-6 text-center flex flex-col items-center justify-center h-full">
                        <div className={`${info.bgColor} p-3 rounded-full w-fit mb-4`}>
                          <info.icon className={`h-6 w-6 ${info.color}`} />
                        </div>
                        <h4 className="font-semibold text-foreground text-base mb-2">
                          {info.title}
                        </h4>
                        {info.details.map((detail, detailIndex) => (
                          <p key={detailIndex} className="text-sm text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </CardContent>
                    </Card>
                  </InViewWrapper>
                ))}
              </div>
            </div>

            {/* Right column - Join Our Mission */}
            <div className="flex items-stretch justify-center">
              <InViewWrapper delay={300}>
                <div className="w-full h-full flex items-center justify-center">
                  <div className="bg-gradient-to-br from-primary/10 to-primary/5 rounded-lg p-8 text-center w-full hover:scale-105 hover:shadow-2xl transition-all duration-300 border border-primary/20">
                    <h3 className="text-2xl font-bold text-foreground mb-4">Join Our Mission</h3>
                    <p className="text-base text-muted-foreground max-w-md mx-auto mb-4">
                      Together, we can create a world where every individual has
                      access to dignity, equality, and opportunities for holistic
                      growth. Your support makes a difference.
                    </p>
                    <div className="text-xl font-semibold text-primary mb-8">
                      "Caring for Humanity"
                    </div>

                    {/* Social Links with bounce animation */}
                    <div className="flex justify-center space-x-8">
                      {socialLinks.map((social, index) => (
                        <Link
                          key={index}
                          to={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group relative"
                        >
                          <div className={`flex items-center justify-center w-14 h-14 rounded-full ${social.bgColor} shadow-lg transition-all duration-300 group-hover:scale-110 animate-bounce`}
                            style={{
                              animationDuration: '1.5s',
                              animationDelay: `${index * 0.2}s`
                            }}
                          >
                            <social.icon className="h-7 w-7 text-white" />
                          </div>
                          <span className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-medium text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
                            {social.name}
                          </span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </InViewWrapper>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default ContactSection;