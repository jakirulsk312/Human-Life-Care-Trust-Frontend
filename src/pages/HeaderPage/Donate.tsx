import React from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import InViewWrapper from "@/hooks/InViewWrapper";

// Import QR Image
import qrImage from "@/assets/bank-qr.jpg";

function Donate() {
  return (
    <>
      <Header />
      <div className="min-h-screen bg-gray-50 flex flex-col justify-between pt-28">
        <div className="max-w-3xl mx-auto px-4 py-12">
          {/* Heading */}
          <InViewWrapper>
            <h2 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-10">
              Human Life Care Charitable Trust
            </h2>
          </InViewWrapper>

          {/* Bank Details Card */}
          <InViewWrapper>
            <div className="bg-white shadow-lg rounded-xl p-10 md:p-12 border border-gray-200 text-center mb-6">
              <h3 className="text-xl md:text-2xl font-semibold text-green-700 mb-4">
                Bank Transfer Details
              </h3>
              <ul className="space-y-3 text-gray-700 text-base">
                <h2 className="font-bold">Human Life Care Charitable Trust</h2>
                <li>
                  <span className="font-medium">Bank Name:</span> Canara Bank
                </li>
                <li>
                  <span className="font-medium">Branch Name:</span> Adra
                </li>
                <li>
                  <span className="font-medium">Account No:</span> 4104201000229
                </li>
                <li>
                  <span className="font-medium">IFSC Code:</span> CNRB0004104
                </li>
              </ul>
            </div>
          </InViewWrapper>

          {/* OR Divider */}
          <div className="text-center text-gray-500 font-semibold mb-6">OR</div>

          {/* QR Code Card (Extra Large & Responsive) */}
          <InViewWrapper>
            <div className="bg-white shadow-lg rounded-xl p-16 md:p-20 border border-gray-200 flex flex-col items-center justify-center">
              <h3 className="text-2xl md:text-4xl font-semibold text-green-700 mb-10">
                Scan & Pay
              </h3>
              <img
                src={qrImage}
                alt="Donation QR Code"
                className="w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 lg:w-[30rem] lg:h-[30rem] border rounded-md shadow-lg"
              />
              <p className="mt-10 text-base md:text-lg text-gray-600 text-center max-w-lg">
                Use any UPI app to scan this code and donate instantly.
              </p>
            </div>
          </InViewWrapper>

          {/* Thank You Section */}
          <InViewWrapper>
            <div className="mt-12 text-center">
              <h2 className="text-2xl md:text-3xl font-bold text-green-700 mb-2">
                Thank You 💚
              </h2>
              <p className="text-base md:text-lg text-gray-600 max-w-2xl mx-auto">
                Your generous support helps us bring healthcare, education, and social
                care to those who need it the most. Together, we can make a difference.
              </p>
            </div>
          </InViewWrapper>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default Donate;
