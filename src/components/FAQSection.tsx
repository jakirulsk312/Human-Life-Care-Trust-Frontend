
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import InViewWrapper from "@/hooks/InViewWrapper";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

// Example FAQ data – replace with your actual data
const faqs = [
  {
    question: "What is Human Life Care Charitable Trust?",
    answer: "Located in West Bengal, Human Life Care Charitable Trust is an NGO dedicated to serving humanity with compassion and empathy, providing essential support to vulnerable individuals and communities.",
  },
  {
    question: "What is your mission?",
    answer: "Our mission is to serve humanity with love, care, and respect, bridging gaps in healthcare, education, and social service while empowering communities for sustainable growth.",
  },
  {
    question: "How many beneficiaries have you served?",
    answer: "Through our programs, we have positively impacted over 3,000 beneficiaries across West Bengal.",
  },
  {
    question: "What projects do you run?",
    answer: `
- Charity & Relief Project
- Health Care & Medical Project
- Street Lives Care Project
- Cancer Care Project
- Leprosy Care Project
- Child Care Project
- Thalassemia Prevention & Awareness
- Blood Donation & Awareness
Each project provides critical support and services to vulnerable populations.`,
  },
  {
    question: "How can I get involved?",
    answer: "You can volunteer, donate, partner with us, or help spread awareness. Visit our Contact page to join our mission.",
  },
  {
    question: "What is your vision?",
    answer: "We envision a world where every individual has access to quality healthcare, education, and social welfare, empowering them to live with dignity and purpose.",
  },
  {
    question: "How can I contact you?",
    answer: "You can reach us via phone, email, or our contact form on the Contact page. We are happy to answer any questions or guide you to participate in our programs.",
  },
];


const FAQSection = () => {
  const navigate = useNavigate();

  return (
    <section className="py-12 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background"></div>

      <div className="container mx-auto px-3 relative z-10">
        {/* Heading */}
        <InViewWrapper>
          <div className="text-center mb-8">
            <h2 className="text-xl md:text-3xl font-bold mb-3">
              <span className="text-foreground">Frequently Asked</span>{" "}
              <span className="text-green-500 animate-glow">Questions</span>
            </h2>
            <p className="text-base text-muted-foreground max-w-xl mx-auto">
              Find answers to common questions about Human Life Care Charitable
              Trust, our mission, and ways to get involved.
            </p>
          </div>
        </InViewWrapper>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-2">
            {faqs.map((faq, index) => (
              <InViewWrapper key={index} delay={index * 100}>
                <AccordionItem
                  value={`item-${index}`}
                  className="bg-card/30 backdrop-blur-sm border border-primary/20 rounded-md px-4 hover:border-primary/50 transition-all duration-300"
                >
                  <AccordionTrigger className="text-left text-base font-medium text-foreground hover:text-green-500 transition-colors duration-300 py-3">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-3">
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="whitespace-pre-line"
                    >
                      {faq.answer}
                    </motion.div>
                  </AccordionContent>
                </AccordionItem>
              </InViewWrapper>
            ))}
          </Accordion>
        </div>

        {/* CTA Section */}
        <InViewWrapper delay={800}>
          <div className="mt-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {/* Contact Card */}
              <div className="text-center">
                <div className="bg-gradient-to-r from-green-500/10 via-purple-500/10 to-blue-500/10 
                                rounded-md p-4 border border-primary/30 h-full flex flex-col justify-center">
                  <h3 className="text-base font-semibold mb-1 text-foreground">
                    Still have questions?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Can’t find the answer? Reach out to us and we’ll be happy to
                    help!
                  </p>
                  <button
                    onClick={() => navigate("/contact")}
                    className="px-6 py-2 bg-gradient-to-r from-green-500 to-purple-600 hover:from-green-600 hover:to-purple-700 
                               text-white font-semibold text-sm rounded-lg transition-all duration-300 transform hover:scale-105 
                               shadow-lg shadow-green-500/30"
                  >
                    Contact Us
                  </button>
                </div>
              </div>

              {/* Donate Card */}
              <div className="text-center">
                <div className="bg-gradient-to-r from-orange-500/10 via-pink-500/10 to-red-500/10 
                                rounded-md p-4 border border-orange-400/30 h-full flex flex-col justify-center">
                  <h3 className="text-base font-semibold mb-1 text-foreground">
                    Want to make a difference?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-3">
                    Your donation helps us reach more lives with love, care, and
                    support.
                  </p>
                  <button
                    onClick={() => navigate("/donate")}
                    className="px-6 py-2 bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 
                               text-white font-semibold text-sm rounded-lg transition-all duration-300 transform hover:scale-105 
                               shadow-lg shadow-orange-500/30 animate-blink"
                  >
                    Donate Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </InViewWrapper>

        {/* Animations */}
        <style>{`
          @keyframes blink {
            0%, 50%, 100% { opacity: 1; }
            25%, 75% { opacity: 0.6; }
          }
          .animate-blink {
            animation: blink 1.5s infinite;
          }

          @keyframes glow {
            0%, 100% { text-shadow: 0 0 8px rgba(34, 197, 94, 0.7); }
            50% { text-shadow: 0 0 16px rgba(34, 197, 94, 1); }
          }
          .animate-glow {
            animation: glow 1.5s infinite ease-in-out;
          }
        `}</style>
      </div>
    </section>
  );
};

export default FAQSection;
