import React from "react";
import { Upload, X } from "lucide-react";

interface MultiImageUploadProps {
  images: string[];
  onChange: (imgs: string[]) => void;
  label?: string;
}

export function MultiImageUpload({ images = [], onChange, label }: MultiImageUploadProps) {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const promises = files.map((file) => {
      return new Promise<string>((resolve) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
    });

    Promise.all(promises).then((newImgs) => {
      onChange([...images, ...newImgs]);
    });
  };

  const removeImage = (idx: number) => {
    onChange(images.filter((_, i) => i !== idx));
  };

  return (
    <div>
      {label && <label style={{ display: "block", color: "#1a4d2e", fontSize: 13, fontWeight: 700, marginBottom: 6 }}>{label}</label>}
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
        {images.map((src, i) => (
          <div key={i} style={{ position: "relative", width: 80, height: 80, borderRadius: 8, overflow: "hidden", border: "1px solid #e5e7eb" }}>
            <img src={src} alt={`upload-${i}`} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
            <button
              type="button"
              onClick={() => removeImage(i)}
              style={{
                position: "absolute",
                top: 4,
                right: 4,
                backgroundColor: "rgba(0,0,0,0.6)",
                border: "none",
                borderRadius: "50%",
                width: 18,
                height: 18,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                color: "white"
              }}
            >
              <X size={12} />
            </button>
          </div>
        ))}
        <label
          style={{
            width: 80,
            height: 80,
            borderRadius: 8,
            border: "2px dashed rgba(26,77,46,0.2)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            backgroundColor: "#fafaf8"
          }}
        >
          <Upload size={18} color="#9ca3af" />
          <span style={{ fontSize: 10, color: "#9ca3af", marginTop: 4 }}>Upload</span>
          <input type="file" accept="image/*" multiple style={{ display: "none" }} onChange={handleFileChange} />
        </label>
      </div>
    </div>
  );
}
