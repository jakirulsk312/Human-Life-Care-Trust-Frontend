
import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { Search, ChevronLeft, ChevronRight } from "lucide-react"; // icons
import Footer from "@/components/Footer";
import Header from "@/components/Header";

// ---------------------- Imports ----------------------
// CharitableActivities folder
import char1 from "@/assets/CharitableActivities/1.jpg";
import char2 from "@/assets/CharitableActivities/2.jpg";
import char3 from "@/assets/CharitableActivities/3.jpg";
import char4 from "@/assets/CharitableActivities/4.jpg";
import char5 from "@/assets/CharitableActivities/5.jpg";
import char6 from "@/assets/CharitableActivities/6.jpg";

// ChildCare folder
import child1 from "@/assets/ChildCare/1.jpg";
import child2 from "@/assets/ChildCare/2.jpg";
import child3 from "@/assets/ChildCare/3.jpg";
import child4 from "@/assets/ChildCare/4.jpg";
import child5 from "@/assets/ChildCare/5.jpg";
import child6 from "@/assets/ChildCare/6.jpg";

// Healthcare folder
import health1 from "@/assets/HealthCare/1.jpg";
import health2 from "@/assets/HealthCare/2.jpg";
import health3 from "@/assets/HealthCare/3.jpg";
import health4 from "@/assets/HealthCare/4.jpg";
import health5 from "@/assets/HealthCare/5.jpg";
import health6 from "@/assets/HealthCare/6.jpg";

// LeprosyCare folder
import leprosy1 from "@/assets/LeprosyCare/1.jpg";
import leprosy2 from "@/assets/LeprosyCare/2.jpg";
import leprosy3 from "@/assets/LeprosyCare/3.jpg";
import leprosy4 from "@/assets/LeprosyCare/4.jpg";
import leprosy5 from "@/assets/LeprosyCare/5.jpg";
import leprosy6 from "@/assets/LeprosyCare/6.jpg";

// StreetLivesCare folder
import street1 from "@/assets/StreetLivesCare/1.jpg";
import street2 from "@/assets/StreetLivesCare/2.jpg";
import street3 from "@/assets/StreetLivesCare/3.jpg";
import street4 from "@/assets/StreetLivesCare/4.jpg";
import street5 from "@/assets/StreetLivesCare/5.jpg";
import street6 from "@/assets/StreetLivesCare/6.jpg";

// Thalassemia folder
import thal1 from "@/assets/Thalassemia/1.jpg";
import thal2 from "@/assets/Thalassemia/2.jpg";
import thal3 from "@/assets/Thalassemia/3.jpg";
import thal4 from "@/assets/Thalassemia/4.jpg";
import thal5 from "@/assets/Thalassemia/5.jpg";
import thal6 from "@/assets/Thalassemia/6.jpg";

// BloodDonation folder
import blood1 from "@/assets/BloodDonation/1.jpg";
import blood2 from "@/assets/BloodDonation/2.jpg";
import blood3 from "@/assets/BloodDonation/3.jpg";
import blood4 from "@/assets/BloodDonation/4.jpg";
import blood5 from "@/assets/BloodDonation/5.jpg";
import blood6 from "@/assets/BloodDonation/6.jpg";

// FeedHungry folder
import feed1 from "@/assets/FeedHungry/1.jpg";
import feed2 from "@/assets/FeedHungry/2.jpg";
import feed3 from "@/assets/FeedHungry/3.jpg";
import feed4 from "@/assets/FeedHungry/4.jpg";
import feed5 from "@/assets/FeedHungry/5.jpg";
import feed6 from "@/assets/FeedHungry/6.jpg";

// CancerCare folder
import cancer1 from "@/assets/CancerCare/1.jpg";
import cancer2 from "@/assets/CancerCare/2.jpg";
import cancer3 from "@/assets/CancerCare/3.jpg";
import cancer4 from "@/assets/CancerCare/4.jpg";
import cancer5 from "@/assets/CancerCare/5.jpg";
import cancer6 from "@/assets/CancerCare/6.jpg";

// ---------------------- Project Data ----------------------
// Using slugs as keys for SEO-friendly URLs
const projectData: Record<
  string,
  { 
    id: string;
    slug: string;
    title: string; 
    description: string; 
    images: string[] 
  }
> = {
  "charity-relief": {
    id: "1",
    slug: "charity-relief",
    title: "Charity & Relief Project",
    description:
      "Providing support and resources to vulnerable populations, promoting dignity, equality and opportunity for all.",
    images: [char1, char2, char3, char4, char5, char6],
  },
  "healthcare-medical": {
    id: "2",
    slug: "healthcare-medical",
    title: "Health Care & Medical Project",
    description:
      "Comprehensive healthcare services including medical aid, treatments, and health awareness programs.",
    images: [health1, health2, health3, health4, health5, health6],
  },
  "street-lives-care": {
    id: "3",
    slug: "street-lives-care",
    title: "Street Lives Care Project",
    description:
      "Rehabilitation programs for street dwellers and regular food distribution for the hungry.",
    images: [street1, street2, street3, street4, street5, street6],
  },
  "leprosy-care": {
    id: "4",
    slug: "leprosy-care",
    title: "Leprosy Care Project",
    description:
      "Specialized care and rehabilitation services for leprosy patients with focus on social reintegration.",
    images: [leprosy1, leprosy2, leprosy3, leprosy4, leprosy5, leprosy6],
  },
  "child-care": {
    id: "5",
    slug: "child-care",
    title: "Child Care Project",
    description:
      "Comprehensive care for orphaned and vulnerable children including education and healthcare.",
    images: [child1, child2, child3, child4, child5, child6],
  },
  "cancer-care": {
    id: "6",
    slug: "cancer-care",
    title: "Cancer Care & Awareness",
    description:
      "Support services, treatment assistance, and awareness campaigns for cancer patients.",
    images: [cancer1, cancer2, cancer3, cancer4, cancer5, cancer6],
  },
  "blood-donation": {
    id: "7",
    slug: "blood-donation",
    title: "Blood Donation & Awareness",
    description:
      "Regular blood donation camps and awareness programs to save precious lives.",
    images: [blood1, blood2, blood3, blood4, blood5, blood6],
  },
  "thalassemia-prevention": {
    id: "8",
    slug: "thalassemia-prevention",
    title: "Thalassemia Prevention & Awareness",
    description:
      "Awareness campaigns and support services for thalassemia prevention and care.",
    images: [thal1, thal2, thal3, thal4, thal5, thal6],
  },
  "feed-hungry": {
    id: "9",
    slug: "feed-hungry",
    title: "Feed the Hungry",
    description:
      "Daily meals and food distribution to those in need, ensuring no one goes to sleep hungry.",
    images: [feed1, feed2, feed3, feed4, feed5, feed6],
  },
};

// Helper function to get project by slug
const getProjectBySlug = (slug: string) => {
  return projectData[slug] || null;
};

// Helper function to get project by numeric ID (for backward compatibility)
const getProjectById = (id: string) => {
  const numericId = parseInt(id);
  if (isNaN(numericId)) return null;

  return Object.values(projectData).find(project => 
    project.id === numericId.toString()
  ) || null;
};

// ---------------------- Component ----------------------
const ProjectDetails = () => {
  const { slug } = useParams<{ slug: string }>();

  // Try to get project by slug first, then by numeric ID for backward compatibility
  let project = null;
  if (slug) {
    project = getProjectBySlug(slug) || getProjectById(slug);
  }

  const [isOpen, setIsOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto-slide effect
  useEffect(() => {
    if (isOpen && project) {
      const timer = setInterval(() => {
        setCurrentIndex((prev) => (prev + 1) % project.images.length);
      }, 3000);
      return () => clearInterval(timer);
    }
  }, [isOpen, project]);

  // Handle case when project is not found
  if (!slug || !project) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <main className="flex-grow flex items-center justify-center">
          <div className="text-center py-20">
            <h1 className="text-3xl font-bold text-red-500 mb-4">Project not found!</h1>
            <p className="text-gray-600 mb-6">The requested project does not exist.</p>
            <div className="text-sm text-gray-500">
              <p>Available projects:</p>
              <ul className="mt-2 space-y-1">
                {Object.values(projectData).map((proj) => (
                  <li key={proj.slug} className="text-green-600">
                    /projects/{proj.slug} - {proj.title}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const nextImage = () => {
    setCurrentIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? project.images.length - 1 : prev - 1
    );
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Sticky Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-grow max-w-6xl mx-auto px-4 py-12 pt-24">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-6">
          <span>Home</span> 
          <span className="mx-2">›</span> 
          <span>Projects</span>
          <span className="mx-2">›</span>
          <span className="text-green-600 font-medium">{project.title}</span>
        </nav>

        <h1 className="text-3xl md:text-4xl font-bold text-green-600 mb-6 text-center">
          {project.title}
        </h1>
        <p className="text-lg text-gray-600 mb-10 text-center max-w-3xl mx-auto">
          {project.description}
        </p>

        {/* Responsive Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {project.images.map((image, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
              onClick={() => {
                setIsOpen(true);
                setCurrentIndex(index);
              }}
            >
              <img
                src={image}
                alt={`${project.title} ${index + 1}`}
                className="w-full h-full object-cover aspect-[4/3] group-hover:scale-110 transition-transform"
              />
              {/* Overlay with icon + text */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
                <Search className="w-10 h-10 text-green-500 mb-2" />
                <span className="text-green-500 font-semibold">
                  View Full Size Image
                </span>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <Footer />

      {/* Fullscreen Modal */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
          {/* Close button */}
          <button
            className="absolute top-4 right-6 text-white text-2xl hover:text-gray-300 transition-colors"
            onClick={() => setIsOpen(false)}
            aria-label="Close modal"
          >
            ✕
          </button>

          {/* Prev button */}
          <button
            onClick={prevImage}
            className="absolute left-4 text-white bg-black/50 p-3 rounded-full hover:bg-black/70 transition-colors"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Image */}
          <div className="relative w-full max-w-4xl px-6">
            <img
              src={project.images[currentIndex]}
              alt={`${project.title} - Image ${currentIndex + 1}`}
              className="w-full h-[80vh] object-contain rounded-lg"
            />

            {/* Image counter */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full">
              {currentIndex + 1} / {project.images.length}
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={nextImage}
            className="absolute right-4 text-white bg-black/50 p-3 rounded-full hover:bg-black/70 transition-colors"
            aria-label="Next image"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectDetails;










// // import { useEffect, useState } from "react";
// // import { useParams } from "react-router-dom";
// // import api from "@/api/api";

// // interface Project {
// //   _id: string;
// //   title: string;
// //   slug: string;
// //   description: string;
// //   images: string[];
// //   category: string;
// // }

// // const ProjectDetails = () => {
// //   const { slug } = useParams<{ slug: string }>();
// //   const [project, setProject] = useState<Project | null>(null);

// //   useEffect(() => {
// //     if (!slug) return;
// //     api.get(`/projects/${slug}`)
// //       .then(res => setProject(res.data.data))
// //       .catch(err => console.error(err));
// //   }, [slug]);

// //   if (!project) return <p>Loading...</p>;

// //   return (
// //     <div className="max-w-6xl mx-auto py-12">
// //       <h1 className="text-3xl font-bold text-green-600 mb-4">{project.title}</h1>
// //       <p className="mb-8">{project.description}</p>
// //       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
// //         {project.images.map((img, i) => (
// //           <img key={i} src={img} alt={`${project.title} ${i+1}`} className="w-full h-64 object-cover rounded-lg" />
// //         ))}
// //       </div>
// //     </div>
// //   );
// // };

// // export default ProjectDetails;






// import { useEffect, useState } from "react";
// import { useParams } from "react-router-dom";
// import { ChevronLeft, ChevronRight, X } from "lucide-react";
// import api from "@/api/api";
// import Header from "@/components/Header";
// import Footer from "@/components/Footer";

// // Default images for categories if no images uploaded
// const defaultImages: Record<string, string[]> = {
//   "charity-relief": ["/assets/CharitableActivities/1.jpg"],
//   "health-care-medical": ["/assets/HealthCare/1.jpg"],
//   "street-lives-care": ["/assets/StreetLivesCare/1.jpg"],
//   "cancer-care": ["/assets/CancerCare/1.jpg"],
//   "leprosy-care": ["/assets/LeprosyCare/1.jpg"],
//   "child-care": ["/assets/ChildCare/1.jpg"],
//   "thalassemia-prevention": ["/assets/Thalassemia/1.jpg"],
//   "blood-donation": ["/assets/BloodDonation/1.jpg"],
//   "feed-hungry": ["/assets/FeedHungry/1.jpg"],
// };

// const ProjectDetails = () => {
//   const { slug } = useParams<{ slug: string }>();
//   const [images, setImages] = useState<string[]>([]);
//   const [isOpen, setIsOpen] = useState(false);
//   const [currentIndex, setCurrentIndex] = useState(0);

//   useEffect(() => {
//     const fetchImages = async () => {
//       try {
//         const res = await api.get(`/projects/category/${slug}`);
//         if (res.data.data.length > 0) {
//           setImages(res.data.data.flatMap((p) => p.images));
//         } else {
//           setImages(defaultImages[slug] || []);
//         }
//       } catch (err) {
//         console.error(err);
//         setImages(defaultImages[slug] || []);
//       }
//     };
//     fetchImages();
//   }, [slug]);

//   // Auto-slide effect when modal is open
//   useEffect(() => {
//     if (!isOpen || images.length === 0) return;
//     const timer = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % images.length);
//     }, 3000);
//     return () => clearInterval(timer);
//   }, [isOpen, images]);

//   const nextImage = () => setCurrentIndex((prev) => (prev + 1) % images.length);
//   const prevImage = () => setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));

//   return (
//     <div className="flex flex-col min-h-screen">
//       <Header />

//       <main className="flex-grow max-w-6xl mx-auto px-4 py-12 pt-24">
//         <h1 className="text-3xl md:text-4xl font-bold text-green-600 mb-6 text-center">
//           {slug?.replace(/-/g, " ").toUpperCase()}
//         </h1>

//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
//           {images.map((img, index) => (
//             <div
//               key={index}
//               className="relative overflow-hidden rounded-lg shadow-lg group cursor-pointer"
//               onClick={() => {
//                 setIsOpen(true);
//                 setCurrentIndex(index);
//               }}
//             >
//               <img
//                 src={img}
//                 alt={`${slug} ${index + 1}`}
//                 className="w-full h-full object-cover aspect-[4/3] group-hover:scale-110 transition-transform"
//               />
//               <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex flex-col items-center justify-center transition-opacity">
//                 <span className="text-green-500 font-semibold">View Full Size Image</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </main>

//       <Footer />

//       {isOpen && (
//         <div className="fixed inset-0 bg-black/90 flex items-center justify-center z-50">
//           <button
//             className="absolute top-4 right-6 text-white text-2xl hover:text-gray-300 transition-colors"
//             onClick={() => setIsOpen(false)}
//             aria-label="Close modal"
//           >
//             <X className="w-6 h-6" />
//           </button>

//           <button
//             onClick={prevImage}
//             className="absolute left-4 text-white bg-black/50 p-3 rounded-full hover:bg-black/70 transition-colors"
//             aria-label="Previous image"
//           >
//             <ChevronLeft className="w-6 h-6" />
//           </button>

//           <div className="relative w-full max-w-4xl px-6">
//             <img
//               src={images[currentIndex]}
//               alt={`Image ${currentIndex + 1}`}
//               className="w-full h-[80vh] object-contain rounded-lg"
//             />
//             <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full">
//               {currentIndex + 1} / {images.length}
//             </div>
//           </div>

//           <button
//             onClick={nextImage}
//             className="absolute right-4 text-white bg-black/50 p-3 rounded-full hover:bg-black/70 transition-colors"
//             aria-label="Next image"
//           >
//             <ChevronRight className="w-6 h-6" />
//           </button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProjectDetails;
