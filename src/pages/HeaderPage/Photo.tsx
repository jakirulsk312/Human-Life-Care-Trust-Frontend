import React, { useState, useEffect, useRef } from "react";
import InViewWrapper from "@/hooks/InViewWrapper";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import api from "@/api/api";

type Image = {
  _id: string;
  title: string;
  description?: string;
  imageUrl: string;
};

const Photo = () => {
  const [photos, setPhotos] = useState<Image[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [modalIndex, setModalIndex] = useState<number | null>(null);
  const [mode, setMode] = useState<"pagination" | "infinite">("pagination");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const photosPerPage = 9;
  const totalPages = Math.ceil(photos.length / photosPerPage);
  const startIndex = (currentPage - 1) * photosPerPage;
  const currentPhotos = photos.slice(startIndex, startIndex + photosPerPage);
  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  // Infinite Scroll
  const [visibleCount, setVisibleCount] = useState(9);
  const loaderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (mode !== "infinite") return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleCount((prev) => Math.min(prev + 6, photos.length));
        }
      },
      { threshold: 1.0 }
    );

    if (loaderRef.current) observer.observe(loaderRef.current);

    return () => {
      if (loaderRef.current) observer.unobserve(loaderRef.current);
    };
  }, [mode, photos.length]);

  // Fetch photos from backend
  const fetchGallery = async () => {
    try {
      setLoading(true);
      const res = await api.get("/gallery");
      setPhotos(res.data.data || []);
    } catch {
      setError("Failed to load gallery.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const openModal = (index: number) => setModalIndex(index);
  const closeModal = () => setModalIndex(null);

  const showPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (modalIndex !== null) setModalIndex((modalIndex - 1 + photos.length) % photos.length);
  };

  const showNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (modalIndex !== null) setModalIndex((modalIndex + 1) % photos.length);
  };

  return (
    <div>
      <Header />

      <section className="bg-gray-50 pt-20 sm:pt-24 md:pt-28 pb-12 sm:pb-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Heading */}
          <InViewWrapper>
            <h2 className="text-center font-bold text-green-700 mb-6 text-2xl sm:text-3xl md:text-4xl lg:text-5xl leading-snug sm:leading-snug md:leading-tight px-4">
              Gallery
            </h2>
          </InViewWrapper>

          {/* Toggle Mode */}
          <div className="flex justify-center mb-8">
            <button
              onClick={() => setMode(mode === "pagination" ? "infinite" : "pagination")}
              className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Switch to {mode === "pagination" ? "Infinite Scroll" : "Pagination"}
            </button>
          </div>

          {/* Loading / Error */}
          {loading ? (
            <div className="flex justify-center items-center space-x-2 py-8">
              <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-green-600"></div>
              <span className="text-gray-600 text-base md:text-lg">Loading images...</span>
            </div>
          ) : error ? (
            <p className="text-center text-red-500">{error}</p>
          ) : photos.length === 0 ? (
            <p className="text-center text-muted-foreground">No photos available.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {(mode === "pagination" ? currentPhotos : photos.slice(0, visibleCount)).map(
                (photo, idx) => (
                  <InViewWrapper key={photo._id} delay={idx * 100}>
                    <div
                      className="relative group rounded-xl overflow-hidden shadow-lg cursor-pointer"
                      onClick={() => openModal(idx)}
                    >
                      <img
                        src={photo.imageUrl}
                        alt={photo.title}
                        className="w-full h-64 object-cover transform group-hover:scale-105 transition duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = "/placeholder.svg";
                        }}
                      />
                      <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-white text-lg font-semibold">
                        View Full Size
                      </div>

                      {/* Title & Description */}
                      <div className="p-4 bg-white/70">
                        <h3 className="text-lg font-bold text-foreground">{photo.title}</h3>
                        {photo.description && (
                          <p className="text-muted-foreground text-sm line-clamp-2">{photo.description}</p>
                        )}
                      </div>
                    </div>
                  </InViewWrapper>
                )
              )}
            </div>
          )}


          {/* Pagination Controls */}
          {mode === "pagination" && totalPages > 1 && (
            <div className="flex justify-center items-center mt-10 space-x-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50"
              >
                Prev
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => goToPage(i + 1)}
                  className={`px-3 py-1 text-sm rounded ${currentPage === i + 1 ? "bg-green-600 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 text-sm bg-gray-200 rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}

          {/* Infinite Scroll Loader */}
          {mode === "infinite" && visibleCount < photos.length && (
            <div ref={loaderRef} className="flex justify-center mt-10 text-gray-500">
              Loading more photos...
            </div>
          )}
        </div>
      </section>

      {/* Full Size Modal */}
      {modalIndex !== null && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={closeModal}
        >
          <div className="relative max-w-4xl w-full p-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={photos[modalIndex].imageUrl}
              alt={photos[modalIndex].title}
              className="w-full h-auto rounded-lg shadow-lg"
            />
            <p className="text-white mt-2 text-center font-bold">{photos[modalIndex].title}</p>
            {photos[modalIndex].description && (
              <p className="text-gray-300 text-center">{photos[modalIndex].description}</p>
            )}

            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-2 right-2 text-white text-2xl font-bold hover:text-red-500"
            >
              &times;
            </button>

            {/* Previous Button */}
            {photos.length > 1 && (
              <button
                onClick={showPrev}
                className="absolute left-2 top-1/2 -translate-y-1/2 text-white text-3xl font-bold hover:text-gray-300"
              >
                &#10094;
              </button>
            )}

            {/* Next Button */}
            {photos.length > 1 && (
              <button
                onClick={showNext}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-3xl font-bold hover:text-gray-300"
              >
                &#10095;
              </button>
            )}

            {/* Image counter */}
            <div className="absolute top-4 left-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
              {modalIndex + 1} of {photos.length}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Photo;
