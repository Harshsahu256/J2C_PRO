
import React, { useEffect, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createBanner, updateBanner } from "@/services/adminService";
import { Banner } from "@/types/banner.types";
import { UploadCloud, Loader2, X } from "lucide-react";

interface Props {
  open: boolean;
  setOpen: (open: boolean) => void;
  isEditing: boolean;
  data: Banner | null;
  onSuccess: () => void;
}

export const BannerDialog: React.FC<Props> = ({ open, setOpen, isEditing, data, onSuccess }) => {
  const [title, setTitle] = useState("");
  const [link, setLink] = useState("");
  const [image, setImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (data) {
      setTitle(data.title || "");
      setLink(data.link || "");
      setPreview(data.image || null);
    } else {
      setTitle("");
      setLink("");
      setPreview(null);
      setImage(null);
    }
  }, [data, open]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return alert("Title is required");
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("link", link);
    if (image) formData.append("image", image);

    try {
      if (isEditing && data) {
        await updateBanner(data._id, formData);
      } else {
        await createBanner(formData);
      }
      onSuccess();
      setOpen(false);
    } catch {
      alert("Error saving banner");
    } finally {
      setLoading(false);
    }
  };

  const handleImageRemove = () => {
    setImage(null);
    setPreview(null);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="sm:max-w-[520px] w-full p-0 rounded-2xl shadow-xl transform transition-all duration-300 ease-in-out">
        <DialogHeader className="p-6 pb-2">
          <DialogTitle className="text-2xl font-semibold">{isEditing ? "Edit Banner" : "Create New Banner"}</DialogTitle>
          <DialogDescription className="text-slate-600">
            Fill in the details below to update your banner display.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          {/* Image Upload */}
          <div className="space-y-2">
            <Label>Banner Image</Label>
            <div
              className={`relative border-2 border-dashed rounded-xl transition-all flex flex-col items-center justify-center min-h-[160px] bg-slate-50 hover:bg-slate-100 cursor-pointer overflow-hidden ${
                preview ? "border-primary/50" : "border-slate-300"
              }`}
              onClick={() => document.getElementById("fileInput")?.click()}
            >
              {preview ? (
                <>
                  <img
                    src={preview}
                    className="w-full h-40 object-cover rounded-xl transition-transform duration-300 hover:scale-105"
                  />
                  <button
                    type="button"
                    onClick={handleImageRemove}
                    className="absolute top-2 right-2 bg-white/80 hover:bg-white p-1 rounded-full shadow-md"
                  >
                    <X className="h-4 w-4 text-red-500" />
                  </button>
                  <div className="absolute inset-0 bg-black/25 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                    <p className="text-white font-medium">Change Image</p>
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center text-slate-500">
                  <UploadCloud className="h-10 w-10 mb-2 stroke-[1.5]" />
                  <p className="text-sm">Click to upload image</p>
                </div>
              )}
              <input
                id="fileInput"
                type="file"
                className="hidden"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setImage(file);
                    setPreview(URL.createObjectURL(file));
                  }
                }}
              />
            </div>
          </div>

          {/* Banner Details */}
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Banner Title</Label>
              <Input
                id="title"
                placeholder="Ex: Summer Sale 2024"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="link">Redirect URL (Optional)</Label>
              <Input
                id="link"
                placeholder="https://yourstore.com/collection"
                value={link}
                onChange={(e) => setLink(e.target.value)}
              />
            </div>
          </div>

          <DialogFooter className="pt-4 border-t flex justify-end gap-2">
            <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading} className="min-w-[140px] flex items-center justify-center gap-2">
              {loading && <Loader2 className="animate-spin h-4 w-4" />}
              {isEditing ? "Update Banner" : "Save Banner"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};