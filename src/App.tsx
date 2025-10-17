import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/HeaderPage/About";
import Mission from "./pages/HeaderPage/Mission";
import Vision from "./pages/HeaderPage/Vision";
import Projects from "./pages/HeaderPage/Projects";
import MemberSection from "./components/MemberSection";
import Events from "./components/EventSection"
import Donate from "./pages/HeaderPage/Donate";
import Contact from "./pages/HeaderPage/Contact";
import AdminLogin from "./pages/Admin/AdminLogin";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import NotFound from "./pages/NotFound";
import ProjectDetails from "./pages/ProjectDetails";
import Photo from "./pages/HeaderPage/Photo";
import Video from "./pages/HeaderPage/Video";
import ProtectedRoute from "./components/ProtectedRoute";
import Certificate from "./pages/HeaderPage/Certificate";
import ScrollToTop from "./hooks/ScrollToTop";
import PressReleased from "./pages/PressReleased";

const queryClient = new QueryClient();
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop /> {/* scrolls to top on route change */}
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/mission" element={<Mission />} />
          <Route path="/vision" element={<Vision />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/members" element={<MemberSection />} />
          <Route path="/events" element={<Events />} />
          <Route path="/donate" element={<Donate />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/photo" element={<Photo />} />
          <Route path="/video" element={<Video />} />
          <Route path="/certificate" element ={<Certificate/>}/>
          <Route path="/pressreleased" element ={<PressReleased/>}/>
          

          {/* Project routes - both slug and numeric id supported for backward compatibility */}
          <Route path="/projects/:slug" element={<ProjectDetails />} />
          {/* <Route path="/projects/:id" element={<ProjectDetails />} /> */}
          
          {/* Admin */}
          <Route path="/admin" element={<AdminLogin />} />
          <Route
            path="/admin/dashboard"
            element={
              <ProtectedRoute>
                <AdminDashboard />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;