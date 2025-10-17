import React, { useEffect, useState } from "react";
import Header from "./Header";
import Footer from "./Footer";
import api from "@/api/api";
import { motion } from "framer-motion";
import { Calendar, MapPin, Clock, Users, Activity, Heart } from "lucide-react";

type Event = {
  _id: string;
  date: string;
  title: string;
  description: string;
  venue: string;
};

const EVENTS_PER_PAGE = 5; // Pagination count

// Enhanced running events with icons and descriptions
const runningEvents = [
  {
    title: "Regular Health Check Up Camp",
    description: "by specialised Doctors - Twice in a week",
    icon: Heart,
    frequency: "Twice weekly",
  },
  {
    title: "Aragya Abhijan",
    description: "to different villages in every fortnight",
    icon: Users,
    frequency: "Fortnightly",
  },
  {
    title: "Mid-Day Meal Distribution",
    description: "to Street Beggars - Twice in a week",
    icon: Activity,
    frequency: "Twice weekly",
  },
  {
    title: "Leprosy Patient Care",
    description: "Dressing wounds of Leprosy Patients - Twice in a week",
    icon: Heart,
    frequency: "Twice weekly",
  },
  {
    title: "Hospital Referral Service",
    description: "Sending patients to different Hospitals",
    icon: MapPin,
    frequency: "Ongoing",
  },
  {
    title: "Mental Health Support",
    description:
      "Rescuing & Sending Street Mentally Distressed Vagabonds to different Anath Ashram/ Home or Asylum",
    icon: Users,
    frequency: "As needed",
  },
];

const EventSection: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pastPage, setPastPage] = useState(1);
  const [upcomingPage, setUpcomingPage] = useState(1);
  const [activeRunningEvent, setActiveRunningEvent] = useState<number | null>(
    null
  );

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const res = await api.get("/events");
      setEvents(res.data || []);
    } catch (err) {
      console.error(err);
      setError("Failed to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const today = new Date();

  const pastEvents = events
    .filter((e) => new Date(e.date) < today)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  const upcomingEvents = events
    .filter((e) => new Date(e.date) >= today)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

  // Pagination logic
  const pastTotalPages = Math.ceil(pastEvents.length / EVENTS_PER_PAGE);
  const upcomingTotalPages = Math.ceil(upcomingEvents.length / EVENTS_PER_PAGE);

  const pastPageEvents = pastEvents.slice(
    (pastPage - 1) * EVENTS_PER_PAGE,
    pastPage * EVENTS_PER_PAGE
  );

  const upcomingPageEvents = upcomingEvents.slice(
    (upcomingPage - 1) * EVENTS_PER_PAGE,
    upcomingPage * EVENTS_PER_PAGE
  );

  const PaginationControls = ({
    currentPage,
    totalPages,
    onPageChange,
    disabled = false,
  }: {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    disabled?: boolean;
  }) => {
    if (totalPages <= 1) return null;

    return (
      <div className="flex justify-center items-center gap-2 mt-6">
        <button
          disabled={currentPage === 1 || disabled}
          className="px-3 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors duration-200"
          onClick={() => onPageChange(currentPage - 1)}
        >
          Previous
        </button>
        <div className="flex gap-1">
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              className={`px-3 py-2 rounded-lg transition-colors duration-200 ${
                currentPage === i + 1
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-white border border-gray-300 hover:bg-gray-50"
              }`}
              onClick={() => onPageChange(i + 1)}
              disabled={disabled}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <button
          disabled={currentPage === totalPages || disabled}
          className="px-3 py-2 bg-white border border-gray-300 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors duration-200"
          onClick={() => onPageChange(currentPage + 1)}
        >
          Next
        </button>
      </div>
    );
  };

  const EventCard = ({
    event,
    type,
    index,
  }: {
    event: Event;
    type: "past" | "upcoming";
    index: number;
  }) => (
    <motion.div
      className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <Calendar
            className={`w-4 h-4 ${
              type === "past" ? "text-red-500" : "text-green-500"
            }`}
          />
          <span
            className={`text-sm font-medium ${
              type === "past" ? "text-red-600" : "text-green-600"
            }`}
          >
            {new Date(event.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "short",
              year: "numeric",
            })}
          </span>
        </div>
        <span
          className={`px-2 py-1 text-xs font-semibold rounded-full ${
            type === "past"
              ? "bg-red-100 text-red-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          {type === "past" ? "Completed" : "Upcoming"}
        </span>
      </div>

      <h4 className="text-lg font-bold text-gray-800 mb-3 leading-tight">
        {event.title}
      </h4>

      <p className="text-gray-600 text-sm mb-4 leading-relaxed">
        {event.description}
      </p>

      <div className="flex items-center gap-2 text-gray-500">
        <MapPin className="w-4 h-4 flex-shrink-0" />
        <span className="text-sm">{event.venue}</span>
      </div>
    </motion.div>
  );

  const RunningEventCard = ({
    event,
    index,
    isActive,
    onClick,
  }: {
    event: typeof runningEvents[0];
    index: number;
    isActive: boolean;
    onClick: () => void;
  }) => {
    const IconComponent = event.icon;

    return (
      <motion.div
        className={`bg-white rounded-xl shadow-lg border-2 p-6 cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
          isActive
            ? "border-purple-500 shadow-xl ring-2 ring-purple-200"
            : "border-gray-200 hover:border-purple-300"
        }`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.1 }}
        onClick={onClick}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className="flex items-start gap-4">
          <div
            className={`p-3 rounded-full ${
              isActive ? "bg-purple-100" : "bg-gray-100"
            } transition-colors duration-200`}
          >
            <IconComponent
              className={`w-6 h-6 ${
                isActive ? "text-purple-600" : "text-gray-600"
              }`}
            />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between mb-2">
              <h4 className="text-lg font-bold text-gray-800 leading-tight">
                {event.title}
              </h4>
              <div className="flex items-center gap-1 ml-2">
                <Clock className="w-3 h-3 text-purple-500" />
                <span className="text-xs font-medium text-purple-600 whitespace-nowrap">
                  {event.frequency}
                </span>
              </div>
            </div>

            <p
              className={`text-sm text-gray-600 leading-relaxed transition-all duration-200 ${
                isActive ? "text-gray-700" : ""
              }`}
            >
              {event.description}
            </p>

            <div className="mt-3">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700">
                <Activity className="w-3 h-3 mr-1" />
                Active Program
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    );
  };

  return (
    <div>
      <Header />
      <section className="pt-24 pb-16 px-4 md:px-8 lg:px-16 bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 min-h-screen">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 mb-4">
              Events Schedule
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Stay updated with our Upcomming Events, Running events and Completed events.
            </p>
          </motion.div>

          {loading ? (
            <div className="flex justify-center items-center space-x-3 py-16">
              <div className="animate-spin rounded-full h-8 w-8 border-t-3 border-b-3 border-blue-600"></div>
              <span className="text-gray-600 text-lg font-medium">
                Loading Events...
              </span>
            </div>
          ) : error ? (
            <div className="text-center py-16">
              <p className="text-red-500 text-lg">{error}</p>
              <button
                onClick={fetchEvents}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
              >
                Retry
              </button>
            </div>
          ) : (
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Upcoming Events */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <h3 className="text-2xl font-bold text-green-600">
                    Upcoming Events
                  </h3>
                </div>

                <div className="min-h-[400px]">
                  {upcomingPageEvents.length === 0 ? (
                    <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-8 text-center">
                      <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 font-medium">
                        No upcoming events
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {upcomingPageEvents.map((event, idx) => (
                        <EventCard
                          key={event._id}
                          event={event}
                          type="upcoming"
                          index={idx}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <PaginationControls
                  currentPage={upcomingPage}
                  totalPages={upcomingTotalPages}
                  onPageChange={setUpcomingPage}
                  disabled={loading}
                />
              </div>

              {/* Running Events */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-3 h-3 bg-purple-500 rounded-full animate-pulse"></div>
                  <h3 className="text-2xl font-bold text-purple-600">
                    Running Events
                  </h3>
                </div>

                <div className="space-y-4 min-h-[400px]">
                  {runningEvents.map((event, idx) => (
                    <RunningEventCard
                      key={idx}
                      event={event}
                      index={idx}
                      isActive={activeRunningEvent === idx}
                      onClick={() =>
                        setActiveRunningEvent(
                          activeRunningEvent === idx ? null : idx
                        )
                      }
                    />
                  ))}
                </div>

                <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl p-6 text-center">
                  <Activity className="w-8 h-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-purple-700">
                    {runningEvents.length} Active Programs
                  </p>
                  <p className="text-xs text-purple-600 mt-1">
                    Click on any event to highlight
                  </p>
                </div>
              </div>

              {/* Completed Events */}
              <div className="space-y-6">
                <div className="flex items-center gap-3 justify-center lg:justify-start">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <h3 className="text-2xl font-bold text-red-600">
                    Completed Events
                  </h3>
                </div>

                <div className="min-h-[400px]">
                  {pastPageEvents.length === 0 ? (
                    <div className="bg-white rounded-xl border-2 border-dashed border-gray-300 p-8 text-center">
                      <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                      <p className="text-gray-500 font-medium">
                        No completed events
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {pastPageEvents.map((event, idx) => (
                        <EventCard
                          key={event._id}
                          event={event}
                          type="past"
                          index={idx}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <PaginationControls
                  currentPage={pastPage}
                  totalPages={pastTotalPages}
                  onPageChange={setPastPage}
                  disabled={loading}
                />
              </div>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default EventSection;
