
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import InViewWrapper from '@/hooks/InViewWrapper';

// ---------------- Images ----------------
import char1 from "@/assets/CharitableActivities/1.jpg";
import child1 from "@/assets/ChildCare/1.jpg";
import health1 from "@/assets/HealthCare/1.jpg";
import leprosy1 from "@/assets/LeprosyCare/1.jpg";
import street1 from "@/assets/StreetLivesCare/1.jpg";

import thal1 from "@/assets/Thalassemia/1.jpg";
import blood1 from "@/assets/BloodDonation/1.jpg";
import feed1 from "@/assets/FeedHungry/1.jpg";
import cancer1 from "@/assets/CancerCare/1.jpg";

// ---------------- Projects with Slugs ----------------
const projects = [
  { 
    id: 1, 
    slug: 'charity-relief',
    title: 'Charity & Relief Project', 
    description: 'Providing support and resources to vulnerable populations.', 
    image: char1 
  },
  { 
    id: 2, 
    slug: 'healthcare-medical',
    title: 'Health Care & Medical Project', 
    description: 'Comprehensive healthcare services including medical aid, treatments, and health awareness programs.', 
    image: health1 
  },
  { 
    id: 3, 
    slug: 'street-lives-care',
    title: 'Street Lives Care & Street to Home Project', 
    description: 'Rehabilitation programs for street dwellers and regular food distribution for the hungry.', 
    image: street1 
  },
  { 
    id: 4, 
    slug: 'cancer-care',
    title: 'Cancer Care Project', 
    description: 'Comprehensive support for cancer patients including treatment assistance and emotional support.', 
    image: cancer1 
  },
  { 
    id: 5, 
    slug: 'leprosy-care',
    title: 'Leprosy Care Project', 
    description: 'Specialized care and rehabilitation services for leprosy patients.', 
    image: leprosy1 
  },
  { 
    id: 6, 
    slug: 'child-care',
    title: 'Child Care Project', 
    description: 'Comprehensive care for orphaned and vulnerable children.', 
    image: child1 
  },
  { 
    id: 7, 
    slug: 'thalassemia-prevention',
    title: 'Thalassemia Prevention & Awareness', 
    description: 'Awareness campaigns and support services for thalassemia prevention and care.', 
    image: thal1 
  },
  { 
    id: 8, 
    slug: 'blood-donation',
    title: 'Blood Donation & Awareness', 
    description: 'Regular blood donation camps and awareness programs.', 
    image: blood1 
  },
  { 
    id: 9, 
    slug: 'feed-hungry',
    title: 'Feed the Hungry', 
    description: 'Daily meals and food distribution to those in need, ensuring no one goes to sleep hungry.', 
    image: feed1 
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section-padding bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <InViewWrapper>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-4">
              Our Projects & Programmes
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-justify">
              Comprehensive initiatives addressing critical needs across healthcare, education, and social welfare.
            </p>
          </div>
        </InViewWrapper>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <InViewWrapper key={project.id} delay={index * 100}>
              {/* Using slug instead of numeric id for SEO-friendly URLs */}
              <Link to={`/projects/${project.slug}`} className="group relative">
                <Card className="overflow-hidden cursor-pointer hover:shadow-xl transform transition-transform duration-300 hover:-translate-y-2 hover:scale-105">
                  <div className="relative w-full aspect-[4/3] overflow-hidden rounded-t-lg">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                    {/* Hover overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="text-white font-bold text-lg text-center px-2">View Project</span>
                    </div>
                  </div>

                  <CardHeader className="pb-2 px-4">
                    <CardTitle className="text-lg font-semibold text-foreground text-center">{project.title}</CardTitle>
                  </CardHeader>

                  <CardContent className="px-4 pb-4">
                    <p className="text-sm text-muted-foreground text-center">{project.description}</p>
                  </CardContent>
                </Card>
              </Link>
            </InViewWrapper>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;