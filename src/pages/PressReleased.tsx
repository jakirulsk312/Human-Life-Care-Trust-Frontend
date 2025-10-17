import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import api from "@/api/api";

type PressItem = {
  _id: string;
  imageUrl: string;
};

const PressReleased = () => {
  const [pressItems, setPressItems] = useState<PressItem[]>([]);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchPressItems = async () => {
    try {
      setLoading(true);
      const res = await api.get("/press");
      setPressItems(res.data);
    } catch (err) {
      setError("Failed to load press releases.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPressItems();
  }, []);

  // Pagination calculations
  const totalPages = Math.ceil(pressItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = pressItems.slice(startIndex, startIndex + itemsPerPage);

  return (
    <>
      <Header />

      <section className="min-h-screen bg-gray-50 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto bg-white shadow-md rounded-xl p-6 sm:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-center text-green-700 mb-10">
            Press Release
          </h1>

          {loading ? (
            <p className="text-center text-gray-500">Loading...</p>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : pressItems.length === 0 ? (
            <p className="text-center text-gray-500">No press releases found.</p>
          ) : (
            <>
              {/* Image Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
                {currentItems.map((item) => (
                  <div
                    key={item._id}
                    className="relative group cursor-pointer overflow-hidden rounded-lg shadow-md transition-transform duration-300 hover:scale-105"
                    onClick={() => setSelectedImage(item.imageUrl)}
                  >
                    <img
                      src={item.imageUrl}
                      alt="Press Release"
                      className="w-full h-auto rounded-lg object-cover"
                    />
                    <div className="absolute inset-0 bg-green-600 bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300 flex items-center justify-center">
                      <span className="text-white text-sm sm:text-base font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        Click to enlarge
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pagination Controls */}
              {totalPages > 1 && (
                <div className="flex justify-center items-center gap-4 mt-6">
                  <button
                    className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => p - 1)}
                  >
                    Previous
                  </button>

                  <span className="px-3 py-1 rounded-md bg-green-700 text-white font-medium">
                    {currentPage} / {totalPages}
                  </span>

                  <button
                    className="px-3 py-1 rounded-md bg-gray-200 hover:bg-gray-300 disabled:opacity-50"
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => p + 1)}
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-6xl w-full max-h-[90vh] flex justify-center">
            <img
              src={selectedImage}
              alt="Enlarged view"
              className="max-h-[90vh] w-auto rounded-lg shadow-lg object-contain"
            />
            <button
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
              className="absolute top-2 right-2 bg-white text-gray-800 rounded-full px-2 py-1 text-sm font-semibold hover:bg-gray-200"
            >
              ✕ Close
            </button>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default PressReleased;
