import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { motion } from "framer-motion";
import api from "../../api/api";

type PressItem = {
  _id?: string;
  imageUrl: string;
};

const PressManagement = () => {
  const [pressItems, setPressItems] = useState<PressItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [showDialog, setShowDialog] = useState(false);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const fetchPressItems = async () => {
    try {
      setLoading(true);
      const res = await api.get("/press");
      setPressItems(res.data || []);
    } catch {
      setError("Failed to fetch press items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPressItems();
  }, []);

  useEffect(() => {
    if (showDialog) {
      const timer = setTimeout(() => setShowDialog(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showDialog]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFile(e.target.files[0]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Please select an image.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const formDataCloud = new FormData();
      formDataCloud.append("file", file);

      // Upload to Cloudinary (assuming /upload endpoint returns { url })
      const uploadRes = await api.post("/upload?folder=press", formDataCloud, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      const imageUrl = uploadRes.data.url;

      await api.post("/press", { imageUrl });
      setSuccess("✅ Image added successfully!");
      setShowDialog(true);

      setFile(null);
      fetchPressItems();
    } catch {
      setError("❌ Failed to upload image.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id?: string) => {
    if (!id) return;
    if (!confirm("Are you sure?")) return;
    try {
      await api.delete(`/press/${id}`);
      setPressItems(pressItems.filter((i) => i._id !== id));
    } catch {
      alert("Failed to delete image.");
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(pressItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = pressItems.slice(startIndex, startIndex + itemsPerPage);

  return (
    <Card className="bg-card/40 backdrop-blur-sm border-primary/20 shadow-lg p-6">
      <CardContent>
        <h2 className="text-xl font-bold mb-4">Add New Press Image</h2>

        {error && <p className="text-red-500 mb-2">{error}</p>}

        <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-6">
          <Input type="file" accept="image/*" onChange={handleFileChange} />

          {file && (
            <img
              src={URL.createObjectURL(file)}
              alt="Preview"
              className="h-32 w-32 object-cover rounded-md border"
            />
          )}

          <Button type="submit" disabled={loading} className="flex items-center justify-center">
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-b-2 border-white"></div>
                Uploading...
              </div>
            ) : (
              "Add Image"
            )}
          </Button>
        </form>

        <h3 className="text-lg font-bold mb-2">All Press Images</h3>

        {loading ? (
          <div className="flex justify-center items-center py-10">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          </div>
        ) : pressItems.length === 0 ? (
          <p>No press images found.</p>
        ) : (
          <>
            <motion.div
              className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4"
              initial="hidden"
              animate="show"
              variants={{
                hidden: { opacity: 0 },
                show: { opacity: 1, transition: { staggerChildren: 0.15 } },
              }}
            >
              {currentItems.map((item) => (
                <motion.div
                  key={item._id}
                  className="bg-card/50 p-2 rounded-lg shadow-lg relative"
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    show: { opacity: 1, y: 0 },
                  }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                >
                  <img
                    src={item.imageUrl}
                    alt="Press"
                    className="w-full h-40 object-cover rounded-md"
                  />
                  <div className="flex gap-2 mt-2">
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </Button>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {totalPages > 1 && (
              <div className="flex justify-center items-center gap-4 mt-6">
                <Button
                  size="sm"
                  variant="outline"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((p) => p - 1)}
                >
                  Previous
                </Button>

                <span className="px-3 py-1 rounded-md bg-primary text-primary-foreground text-sm font-medium">
                  {currentPage}
                </span>

                <Button
                  size="sm"
                  variant="outline"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((p) => p + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </CardContent>

      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Success</DialogTitle>
          </DialogHeader>
          <p>{success}</p>
          <DialogFooter>
            <Button onClick={() => setShowDialog(false)}>OK</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </Card>
  );
};

export default PressManagement;
