import React from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InViewWrapper from "@/hooks/InViewWrapper";
import { CheckCircle } from "lucide-react";

const certificates = [
  { name: "Trust Registration under Public Charitable Trust Act", status: "Available" },
  { name: "PAN", status: "Available" },
  { name: "NGO Darpan Registration by NITI Aayog", status: "Available" },
  { name: "CSR-1", status: "Available" },
  { name: "12A Registration under Income Tax Act 1961", status: "Available" },
  { name: "80G(5) Registration under Income Tax Act 1961", status: "Available" },
];

const Certificate = () => {
  return (
    <div>
      <Header />

      <section className="bg-gray-50 pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <InViewWrapper>
            <h2 className="text-center font-bold text-green-700 mb-10 
              text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug px-4">
              Available Certificates
            </h2>
          </InViewWrapper>

          {/* Certificates List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {certificates.map((cert, idx) => (
              <InViewWrapper key={idx} delay={idx * 150}>
                <div className="flex flex-col justify-between bg-white rounded-2xl shadow-md hover:shadow-lg transition p-5 border border-gray-100 min-h-[120px]">
                  <div className="text-gray-800 font-semibold text-base sm:text-lg">
                    {idx + 1}) {cert.name}
                  </div>
                  <div className="flex items-center gap-2 text-green-600 font-medium text-sm sm:text-base mt-4">
                    <CheckCircle className="w-5 h-5 text-green-500" />
                    {cert.status}
                  </div>
                </div>
              </InViewWrapper>
            ))}
          </div>

        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Certificate;
