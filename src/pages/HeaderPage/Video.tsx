

import React, { useEffect, useState } from "react";
import InViewWrapper from "@/hooks/InViewWrapper";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import api from "@/api/api"; // your axios instance

interface Video {
  _id: string;
  title: string;
  description?: string;
  videoId: string;
  thumbnail?: string;
}

const VideoPage = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const videosPerPage = 2;

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        setLoading(true);
        const res = await api.get("/videos"); // backend API
        setVideos(res.data.data || []);
      } catch (err) {
        console.error(err);
        setError("Failed to load videos.");
      } finally {
        setLoading(false);
      }
    };

    fetchVideos();
  }, []);

  const totalPages = Math.ceil(videos.length / videosPerPage);
  const startIndex = (currentPage - 1) * videosPerPage;
  const currentVideos = videos.slice(startIndex, startIndex + videosPerPage);

  const goToPage = (page: number) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <div>
      <Header />
     <section id="videos" className="bg-white py-16 sm:py-20 md:py-28">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <InViewWrapper>
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center text-green-700 mb-6 sm:mb-8 md:mb-10 leading-snug break-words">
        Videos
      </h2>
      <p className="text-center text-gray-600 text-sm sm:text-base md:text-lg max-w-2xl mx-auto">
        Watch how our community comes together to make a difference. Each story is a step towards hope.
      </p>
    </InViewWrapper>
{loading ? (
  <div className="flex justify-center items-center space-x-2 py-8">
    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-green-600"></div>
    <span className="text-gray-600 text-base md:text-lg">Loading videos...</span>
  </div>
) : error ? (
  <p className="text-center text-red-500">{error}</p>
) : videos.length === 0 ? (
  <p className="text-center text-gray-500">No videos found.</p>
) : (
  <>
    {/* Video Grid */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {currentVideos.map((video, idx) => (
        <InViewWrapper key={video._id} delay={idx * 200}>
          <div className="relative w-full overflow-hidden rounded-xl shadow-lg">
            <iframe
              src={`https://www.youtube.com/embed/${video.videoId}`}
              title={video.title}
              className="w-full h-64 sm:h-80 md:h-96"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
            <div className="mt-2 p-2">
              <h3 className="text-lg font-semibold">{video.title}</h3>
              {video.description && (
                <p className="text-gray-600 text-sm">{video.description}</p>
              )}
            </div>
          </div>
        </InViewWrapper>
      ))}
    </div>

    {/* Pagination */}
    {totalPages > 1 && (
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
            className={`px-3 py-1 text-sm rounded ${
              currentPage === i + 1
                ? "bg-green-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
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
  </>
)}

        </div>
      </section>
      <Footer />
    </div>
  );
};

export default VideoPage;
