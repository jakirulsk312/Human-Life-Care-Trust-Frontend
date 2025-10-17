import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2 } from "lucide-react";
import api from "@/api/api";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

type Video = {
  _id: string;
  title: string;
  description: string;
  url: string;
};

const VideoManagement = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);

  // Controlled form state
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    url: "",
  });
  const [editVideoId, setEditVideoId] = useState<string | null>(null);

  const [successDialog, setSuccessDialog] = useState<{ open: boolean; message: string }>({
    open: false,
    message: "",
  });

  const [errorDialog, setErrorDialog] = useState<{ open: boolean; message: string }>({
    open: false,
    message: "",
  });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const videosPerPage = 10;

  const fetchVideos = async () => {
    try {
      setLoading(true);
      const res = await api.get("/videos");
      setVideos(res.data.data || []);
    } catch {
      setErrorDialog({ open: true, message: "Failed to fetch videos." });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVideos();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formData.title || !formData.description || !formData.url) {
    setErrorDialog({ open: true, message: "All fields are required." });
    return;
  }

  try {
    setLoading(true);

    // Prepare payload with `link` instead of `url`
    const payload = {
      title: formData.title,
      description: formData.description,
      link: formData.url, // ✅ matches backend
    };

    const token = localStorage.getItem("adminToken");

    const res = await api.post("/videos", payload, {
      headers: {
        Authorization: token ? `Bearer ${token}` : "",
      },
    });

    setSuccessDialog({
      open: true,
      message: editVideoId
        ? "Video updated successfully!"
        : "Video added successfully!",
    });

    setFormData({ title: "", description: "", url: "" });
    setEditVideoId(null);
    fetchVideos();
  } catch (err) {
    console.error("Error sending video:", err);

    if (err.response) {
      console.log("Error response data:", err.response.data);
      console.log("Error response status:", err.response.status);
      console.log("Error response headers:", err.response.headers);
    }

    setErrorDialog({
      open: true,
      message: err.response?.data?.message || "Failed to save video.",
    });
  } finally {
    setLoading(false);
  }
};



  const handleEdit = (video: Video) => {
    setEditVideoId(video._id);
    setFormData({
      title: video.title || "",
      description: video.description || "",
      url: video.url || "",
    });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this video?")) return;
    try {
      setLoading(true);
      await api.delete(`/videos/${id}`);
      setVideos((prev) => prev.filter((v) => v._id !== id));
      setSuccessDialog({ open: true, message: "Video deleted successfully!" });
    } catch {
      setErrorDialog({ open: true, message: "Failed to delete video." });
    } finally {
      setLoading(false);
    }
  };

  // Pagination logic
  const indexOfLastVideo = currentPage * videosPerPage;
  const indexOfFirstVideo = indexOfLastVideo - videosPerPage;
  const currentVideos = videos.slice(indexOfFirstVideo, indexOfLastVideo);
  const totalPages = Math.ceil(videos.length / videosPerPage);

  return (
    <>
      <Card className="bg-card/40 backdrop-blur-sm border-primary/20 shadow-lg">
        <CardContent>
          <h2 className="text-xl font-bold mb-4">
            {editVideoId ? "Edit Video" : "Add New Video"}
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4 mb-6">
            <Input
              name="title"
              placeholder="Title"
              value={formData.title}
              onChange={handleChange}
            />
            <Input
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
            />
            <Input
              name="url"
              placeholder="Video URL"
              value={formData.url}
              onChange={handleChange}
            />

            <Button type="submit" disabled={loading}>
              {loading
                ? editVideoId
                  ? "Updating..."
                  : "Adding..."
                : editVideoId
                ? "Update Video"
                : "Add Video"}
            </Button>
          </form>

          <h3 className="text-lg font-bold mb-2">All Videos</h3>
          {loading ? (
            <p>Loading videos...</p>
          ) : currentVideos.length === 0 ? (
            <p>No videos found.</p>
          ) : (
            <>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="p-2 border-b">Title</th>
                    <th className="p-2 border-b">Description</th>
                    <th className="p-2 border-b">URL</th>
                    <th className="p-2 border-b">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {currentVideos.map((video) => (
                    <tr key={video._id} className="hover:bg-primary/5">
                      <td className="p-2 border-b">{video.title}</td>
                      <td className="p-2 border-b">{video.description}</td>
                      <td className="p-2 border-b">
                        <a
                          href={video.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-blue-600 underline"
                        >
                          Watch
                        </a>
                      </td>
                      <td className="p-2 border-b flex gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEdit(video)}
                        >
                          <Pencil className="h-4 w-4 mr-1" /> Edit
                        </Button>
                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => handleDelete(video._id)}
                        >
                          <Trash2 className="h-4 w-4 mr-1" /> Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              <div className="flex justify-center items-center gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((prev) => prev - 1)}
                >
                  Previous
                </Button>
                {Array.from({ length: totalPages }, (_, i) => (
                  <Button
                    key={i + 1}
                    size="sm"
                    variant={currentPage === i + 1 ? "default" : "outline"}
                    onClick={() => setCurrentPage(i + 1)}
                  >
                    {i + 1}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((prev) => prev + 1)}
                >
                  Next
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Success Dialog */}
      <Dialog
        open={successDialog.open}
        onOpenChange={() => setSuccessDialog({ open: false, message: "" })}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Success</DialogTitle>
            <DialogDescription>{successDialog.message}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => setSuccessDialog({ open: false, message: "" })}
            >
              OK
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Error Dialog */}
      <Dialog
        open={errorDialog.open}
        onOpenChange={() => setErrorDialog({ open: false, message: "" })}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-red-500">Error</DialogTitle>
            <DialogDescription>{errorDialog.message}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              variant="destructive"
              onClick={() => setErrorDialog({ open: false, message: "" })}
            >
              Close
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default VideoManagement;
