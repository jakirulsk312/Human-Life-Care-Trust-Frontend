import React, { useEffect, useState } from "react";
import api from "@/api/api"; // axios instance
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Pencil, Trash2 } from "lucide-react";

type Member = {
  _id: string;
  name: string;
  professionDesignation: string;
  ngoDesignation: string;
};

const MemberManagement: React.FC = () => {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ name: "", professionDesignation: "", ngoDesignation: "" });
  const [editingId, setEditingId] = useState<string | null>(null);

  // Fetch members
  const fetchMembers = async () => {
    try {
      setLoading(true);
      const res = await api.get("/members");
      setMembers(res.data || []);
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

  // Handle form submit (Add / Update)
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.professionDesignation || !form.ngoDesignation) {
      setError("All fields are required.");
      return;
    }

    try {
      if (editingId) {
        const res = await api.put(`/members/${editingId}`, form);
        setMembers(members.map((m) => (m._id === editingId ? res.data : m)));
        setEditingId(null);
      } else {
        const res = await api.post("/members", form);
        setMembers([...members, res.data]);
      }
      setForm({ name: "", professionDesignation: "", ngoDesignation: "" });
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to save member.");
    }
  };

  // Delete member
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this member?")) return;
    try {
      await api.delete(`/members/${id}`);
      setMembers(members.filter((m) => m._id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete member.");
    }
  };

  // Start editing
  const handleEdit = (member: Member) => {
    setEditingId(member._id);
    setForm({
      name: member.name,
      professionDesignation: member.professionDesignation,
      ngoDesignation: member.ngoDesignation,
    });
  };

  // Cancel editing
  const handleCancel = () => {
    setEditingId(null);
    setForm({ name: "", professionDesignation: "", ngoDesignation: "" });
  };

  return (
    <Card className="bg-card/40 backdrop-blur-sm border-primary/20 shadow-lg">
      <CardContent>
        <h2 className="text-xl font-bold mb-4">
          {editingId ? "Edit Member" : "Add New Member"}
        </h2>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-6">
          <Input
            placeholder="Member Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <Input
            placeholder="Professional Designation"
            value={form.professionDesignation}
            onChange={(e) => setForm({ ...form, professionDesignation: e.target.value })}
            required
          />
          <Input
            placeholder="NGO Position"
            value={form.ngoDesignation}
            onChange={(e) => setForm({ ...form, ngoDesignation: e.target.value })}
            required
          />
          <div className="flex gap-2">
            <Button type="submit" size="sm" disabled={loading}>
              {editingId ? "Update" : "Add"}
            </Button>
            {editingId && (
              <Button type="button" variant="outline" size="sm" onClick={handleCancel}>
                Cancel
              </Button>
            )}
          </div>
        </form>

        {/* Error message */}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-3 py-2 rounded text-sm mb-4">
            {error}
          </div>
        )}

        <h3 className="text-lg font-bold mb-3">Members List ({members.length} total)</h3>

        {/* Excel-like Table */}
        {loading ? (
          <p className="text-center py-4">Loading members...</p>
        ) : members.length === 0 ? (
          <p className="text-center py-4 text-gray-500">No members found.</p>
        ) : (
          <div className="overflow-x-auto border border-gray-200 rounded-lg">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-3 py-2 text-left font-medium text-gray-700 border-r">#</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-700 border-r">Name</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-700 border-r">Professional Title</th>
                  <th className="px-3 py-2 text-left font-medium text-gray-700 border-r">NGO Position</th>
                  <th className="px-3 py-2 text-center font-medium text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody>
                {members.map((member, index) => (
                  <tr
                    key={member._id}
                    className={`border-b hover:bg-gray-50 ${editingId === member._id ? 'bg-blue-50' : ''}`}
                  >
                    <td className="px-3 py-2 border-r text-gray-600">{index + 1}</td>
                    <td className="px-3 py-2 border-r font-medium text-gray-900">{member.name}</td>
                    <td className="px-3 py-2 border-r text-gray-700">{member.professionDesignation}</td>
                    <td className="px-3 py-2 border-r text-gray-700">{member.ngoDesignation}</td>
                    <td className="px-3 py-2 text-center">
                      <div className="flex justify-center gap-1">
                        <Button 
                          size="sm" 
                          variant="outline" 
                          onClick={() => handleEdit(member)}
                          className="h-7 px-2 text-xs"
                        >
                          <Pencil className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(member._id)}
                          className="h-7 px-2 text-xs"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Summary */}
        {members.length > 0 && (
          <div className="mt-4 text-sm text-gray-600">
            Total Members: <span className="font-medium">{members.length}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default MemberManagement;