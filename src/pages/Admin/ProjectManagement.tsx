// import { useState, useEffect } from "react";
// import api from "@/api/api"; // axios instance
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { PlusCircle, Edit, Trash2 } from "lucide-react";

// interface Project {
//   _id: string;
//   title: string;
//   slug: string;
//   description: string;
//   category: string;
//   images: string[];
// }

// const AdminProjectManagement = () => {
//   const [projects, setProjects] = useState<Project[]>([]);
//   const [form, setForm] = useState<Omit<Project, "_id">>({
//     title: "",
//     slug: "",
//     description: "",
//     category: "",
//     images: [],
//   });
//   const [file, setFile] = useState<File | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   const fetchProjects = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/projects");
//       setProjects(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to fetch projects.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpload = async () => {
//     if (!file) return;
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const res = await api.post("/upload?folder=projects", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setForm({ ...form, images: [...form.images, res.data.url] });
//       setFile(null);
//     } catch (err) {
//       console.error(err);
//       alert("Image upload failed.");
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await api.post("/projects", form);
//       setForm({ title: "", slug: "", description: "", category: "", images: [] });
//       fetchProjects();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to save project.");
//     }
//   };

//   const handleDelete = async (_id: string) => {
//     if (!confirm("Are you sure you want to delete this project?")) return;
//     try {
//       await api.delete(`/projects/${_id}`);
//       fetchProjects();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete project.");
//     }
//   };

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <Card className="mb-6">
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <PlusCircle /> Add New Project
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <input
//               type="text"
//               placeholder="Title"
//               value={form.title}
//               onChange={(e) => setForm({ ...form, title: e.target.value })}
//               className="border p-2 w-full"
//               required
//             />
//             <input
//               type="text"
//               placeholder="Slug"
//               value={form.slug}
//               onChange={(e) => setForm({ ...form, slug: e.target.value })}
//               className="border p-2 w-full"
//               required
//             />
//             <textarea
//               placeholder="Description"
//               value={form.description}
//               onChange={(e) => setForm({ ...form, description: e.target.value })}
//               className="border p-2 w-full"
//               required
//             />
//             <input
//               type="text"
//               placeholder="Category"
//               value={form.category}
//               onChange={(e) => setForm({ ...form, category: e.target.value })}
//               className="border p-2 w-full"
//               required
//             />
//             <div className="flex gap-2 items-center">
//               <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
//               <Button type="button" onClick={handleUpload}>
//                 Upload Image
//               </Button>
//             </div>
//             <div className="flex gap-2 flex-wrap">
//               {form.images.map((img, i) => (
//                 <img key={i} src={img} alt="preview" className="w-20 h-20 object-cover rounded" />
//               ))}
//             </div>
//             <Button type="submit">Save Project</Button>
//           </form>
//         </CardContent>
//       </Card>

//       <h2 className="text-xl font-semibold mb-4">All Projects</h2>
//       {loading && <p>Loading projects...</p>}
//       {error && <p className="text-red-500">{error}</p>}
//       <ul className="space-y-2">
//         {projects.map((proj) => (
//           <Card key={proj._id} className="border p-3 flex justify-between items-center">
//             <div>
//               <p className="font-bold">{proj.title}</p>
//               <p className="text-sm text-gray-600">{proj.slug}</p>
//             </div>
//             <div className="flex gap-2">
//               <Button variant="outline" onClick={() => alert("Edit feature coming soon")}>
//                 <Edit className="w-4 h-4" />
//               </Button>
//               <Button variant="destructive" onClick={() => handleDelete(proj._id)}>
//                 <Trash2 className="w-4 h-4" />
//               </Button>
//             </div>
//           </Card>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default AdminProjectManagement;










// import { useState, useEffect } from "react";
// import api from "@/api/api"; // axios instance
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Button } from "@/components/ui/button";
// import { PlusCircle, Edit, Trash2, X } from "lucide-react";

// interface Project {
//   _id: string;
//   title: string;
//   slug: string;
//   description: string;
//   category: string;
//   images: string[];
// }

// const categories = [
//   "Charity & Relief",
//   "Health Care & Medical",
//   "Street Lives Care",
//   "Cancer Care",
//   "Leprosy Care",
//   "Child Care",
//   "Thalassemia Prevention",
//   "Blood Donation",
//   "Feed the Hungry",
// ];

// const AdminProjectManagement = () => {
//   const [projects, setProjects] = useState<Project[]>([]);
//   const [form, setForm] = useState<Omit<Project, "_id">>({
//     title: "",
//     slug: "",
//     description: "",
//     category: "",
//     images: [],
//   });
//   const [file, setFile] = useState<File | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     fetchProjects();
//   }, []);

//   const fetchProjects = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("/projects");
//       setProjects(res.data.data || []);
//     } catch (err) {
//       console.error(err);
//       setError("Failed to fetch projects.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleUpload = async () => {
//     if (!file) return;
//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       const res = await api.post("/upload?folder=projects", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//       });
//       setForm({ ...form, images: [...form.images, res.data.url] });
//       setFile(null);
//     } catch (err) {
//       console.error(err);
//       alert("Image upload failed.");
//     }
//   };

//   const handleImageDelete = (url: string) => {
//     setForm({ ...form, images: form.images.filter((img) => img !== url) });
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();
//     try {
//       await api.post("/projects", form);
//       setForm({ title: "", slug: "", description: "", category: "", images: [] });
//       fetchProjects();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to save project.");
//     }
//   };

//   const handleDelete = async (_id: string) => {
//     if (!confirm("Are you sure you want to delete this project?")) return;
//     try {
//       await api.delete(`/projects/${_id}`);
//       fetchProjects();
//     } catch (err) {
//       console.error(err);
//       alert("Failed to delete project.");
//     }
//   };

//   return (
//     <div className="p-6 max-w-5xl mx-auto">
//       <Card className="mb-6">
//         <CardHeader>
//           <CardTitle className="flex items-center gap-2">
//             <PlusCircle /> Add New Project
//           </CardTitle>
//         </CardHeader>
//         <CardContent>
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <input
//               type="text"
//               placeholder="Title"
//               value={form.title}
//               onChange={(e) => setForm({ ...form, title: e.target.value })}
//               className="border p-2 w-full"
//               required
//             />

//             <input
//               type="text"
//               placeholder="Slug"
//               value={form.slug}
//               onChange={(e) => setForm({ ...form, slug: e.target.value })}
//               className="border p-2 w-full"
//               required
//             />

//             <textarea
//               placeholder="Description"
//               value={form.description}
//               onChange={(e) => setForm({ ...form, description: e.target.value })}
//               className="border p-2 w-full"
//               required
//             />

//             <select
//               value={form.category}
//               onChange={(e) => setForm({ ...form, category: e.target.value })}
//               className="border p-2 w-full"
//               required
//             >
//               <option value="">Select Category</option>
//               {categories.map((cat) => (
//                 <option key={cat} value={cat}>
//                   {cat}
//                 </option>
//               ))}
//             </select>

//             <div className="flex gap-2 items-center">
//               <input
//                 type="file"
//                 onChange={(e) => setFile(e.target.files?.[0] || null)}
//               />
//               <Button type="button" onClick={handleUpload}>
//                 Upload Image
//               </Button>
//             </div>

//             <div className="flex gap-2 flex-wrap">
//               {form.images.map((img) => (
//                 <div key={img} className="relative w-20 h-20">
//                   <img
//                     src={img}
//                     alt="preview"
//                     className="w-full h-full object-cover rounded"
//                   />
//                   <button
//                     type="button"
//                     onClick={() => handleImageDelete(img)}
//                     className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-full"
//                   >
//                     <X className="w-3 h-3" />
//                   </button>
//                 </div>
//               ))}
//             </div>

//             <Button type="submit">Save Project</Button>
//           </form>
//         </CardContent>
//       </Card>

//       <h2 className="text-xl font-semibold mb-4">All Projects</h2>
//       {loading && <p>Loading projects...</p>}
//       {error && <p className="text-red-500">{error}</p>}
//       <ul className="space-y-2">
//         {projects.map((proj) => (
//           <Card key={proj._id} className="border p-3 flex justify-between items-center">
//             <div>
//               <p className="font-bold">{proj.title}</p>
//               <p className="text-sm text-gray-600">{proj.slug}</p>
//               <p className="text-sm text-gray-600">{proj.category}</p>
//             </div>
//             <div className="flex gap-2">
//               <Button variant="outline" onClick={() => alert("Edit feature coming soon")}>
//                 <Edit className="w-4 h-4" />
//               </Button>
//               <Button variant="destructive" onClick={() => handleDelete(proj._id)}>
//                 <Trash2 className="w-4 h-4" />
//               </Button>
//             </div>
//           </Card>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default AdminProjectManagement;




//==========================================================================================================
import { useState, useEffect } from "react";
import api from "@/api/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, X, Trash2 } from "lucide-react";

interface Project {
  _id: string;
  category: string;
  images: string[];
}

const categories = [
  "Charity & Relief",
  "Health Care & Medical",
  "Street Lives Care",
  "Cancer Care",
  "Leprosy Care",
  "Child Care",
  "Thalassemia Prevention",
  "Blood Donation",
  "Feed the Hungry",
];

const AdminProjectManagement = () => {
  const [projects, setProjects] = useState<Project[]>([]);
  const [form, setForm] = useState<{ category: string; images: string[] }>({ category: "", images: [] });
  const [file, setFile] = useState<File | null>(null);
  const [loadingUpload, setLoadingUpload] = useState(false);
  const [loadingSave, setLoadingSave] = useState(false);
  const [loadingDelete, setLoadingDelete] = useState<string | null>(null); // store id of deleting project
  const [successMsg, setSuccessMsg] = useState<string>("");

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      const res = await api.get("/projects");
      setProjects(res.data.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async () => {
    if (!file || !form.category) return alert("Select a category and file");
    setLoadingUpload(true);

    const formData = new FormData();
    formData.append("file", file);

    try {
      // Cloudinary folder per category
      const folderName = encodeURIComponent(form.category);
      const res = await api.post(`/upload?folder=${folderName}`, formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setForm((prev) => ({ ...prev, images: [...prev.images, res.data.url] }));
      setFile(null);
      setSuccessMsg("Image uploaded successfully!");
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    } finally {
      setLoadingUpload(false);
    }
  };

  const handleDeleteImage = (url: string) => {
    setForm((prev) => ({ ...prev, images: prev.images.filter((img) => img !== url) }));
  };

  const handleSave = async () => {
    if (!form.category || form.images.length === 0) return alert("Select category and images");
    setLoadingSave(true);

    try {
      await api.post("/projects", form);
      setForm({ category: "", images: [] });
      setSuccessMsg("Project saved successfully!");
      fetchProjects();
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      console.error(err);
      alert("Save failed");
    } finally {
      setLoadingSave(false);
    }
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    setLoadingDelete(id);

    try {
      await api.delete(`/projects/${id}`);
      setSuccessMsg("Project deleted successfully!");
      fetchProjects();
      setTimeout(() => setSuccessMsg(""), 3000);
    } catch (err) {
      console.error(err);
      alert("Delete failed");
    } finally {
      setLoadingDelete(null);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <PlusCircle /> Add Category Images
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {successMsg && <p className="text-green-600 font-semibold">{successMsg}</p>}

          <select
            className="border p-2 w-full"
            value={form.category}
            onChange={(e) => setForm({ category: e.target.value, images: [] })}
          >
            <option value="">Select Category</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          <div className="flex gap-2 items-center">
            <input type="file" onChange={(e) => setFile(e.target.files?.[0] || null)} />
            <Button onClick={handleUpload} disabled={loadingUpload}>
              {loadingUpload ? "Uploading..." : "Upload Image"}
            </Button>
          </div>

          <div className="flex gap-2 flex-wrap">
            {form.images.map((img) => (
              <div key={img} className="relative w-20 h-20">
                <img src={img} className="w-full h-full object-cover rounded" />
                <button
                  onClick={() => handleDeleteImage(img)}
                  className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-full"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>

          <Button onClick={handleSave} disabled={loadingSave}>
            {loadingSave ? "Saving..." : "Save"}
          </Button>
        </CardContent>
      </Card>

      <h2 className="text-xl font-semibold mb-4">All Projects</h2>
      {projects.map((p) => (
        <Card key={p._id} className="border p-3 flex justify-between items-center mb-2">
          <div>
            <p className="font-bold">{p.category}</p>
            <p className="text-sm text-gray-600">{p.images.length} images</p>
          </div>
          <Button
            variant="destructive"
            onClick={() => handleDeleteProject(p._id)}
            disabled={loadingDelete === p._id}
          >
            {loadingDelete === p._id ? "Deleting..." : <Trash2 className="w-4 h-4" />}
          </Button>
        </Card>
      ))}
    </div>
  );
};

export default AdminProjectManagement;
    