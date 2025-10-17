import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Header from "./Header";
import Footer from "./Footer";
import api from "@/api/api"; // axios instance

interface Member {
  _id: string;
  name: string;
  professionDesignation: string;
  ngoDesignation: string;
}

const MemberSection = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/members");
      console.log("API response:", res.data);

      // Ensure we always set an array
      const data: Member[] = Array.isArray(res.data)
        ? res.data
        : Array.isArray(res.data.members)
        ? res.data.members
        : [];

      setMembers(data);
    } catch (err) {
      console.error(err);
      setError("Failed to load members.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  // Defensive: ensure members is an array
  const memberArray = Array.isArray(members) ? members : [];
  const president = memberArray.find(
    (m) => m.ngoDesignation?.toLowerCase() === "president"
  );
  const restMembers = memberArray.filter((m) => m._id !== president?._id);

  return (
    <>
      <Header />
      <section id="members" className="pt-24 section-padding bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
              Our Team Members
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto text-center">
              Meet the dedicated individuals driving our mission forward.
            </p>
          </div>

         {loading ? (
  <div className="flex justify-center items-center space-x-2 py-8">
    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-green-600"></div>
    <span className="text-gray-600 text-base md:text-lg">Loading members...</span>
  </div>
) : error ? (
  <p className="text-center text-red-500">{error}</p>
) : memberArray.length === 0 ? (
  <p className="text-center text-gray-500">No members found.</p>
) : (
  <>
    {president && (
      <div className="flex justify-center mb-12">
        <Card className="w-full max-w-sm text-center shadow-lg border-2 border-green-500">
          <CardHeader className="bg-gradient-to-r from-green-400 to-blue-400 text-white rounded-t-lg py-4">
            <CardTitle className="text-xl font-bold">{president.name}</CardTitle>
            <p className="text-sm">Role in NGO : {president.ngoDesignation}</p>
            <p className="text-sm italic">Profession  : {president.professionDesignation}</p>
          </CardHeader>
        </Card>
      </div>
    )}

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {restMembers.map((member, idx) => {
        const bgColors = ["bg-orange-50", "bg-yellow-50", "bg-green-50", "bg-blue-50"];
        const textColors = ["text-orange-600", "text-yellow-600", "text-green-600", "text-blue-600"];
        const bgColor = bgColors[idx % bgColors.length];
        const textColor = textColors[idx % textColors.length];

        return (
          <Card
            key={member._id}
            className={`text-center shadow hover:shadow-lg transition transform hover:scale-105 ${bgColor}`}
          >
            <CardHeader className="py-4">
              <CardTitle className={`text-lg font-semibold ${textColor}`}>{member.name}</CardTitle>
              <p className="text-sm text-muted-foreground">Role in NGO: {member.ngoDesignation}</p>
              <p className="text-xs text-gray-500 italic">Profession : {member.professionDesignation}</p>
            </CardHeader>
          </Card>
        );
      })}
    </div>
  </>
)}

        </div>
      </section>
      <Footer />
    </>
  );
};

export default MemberSection;
