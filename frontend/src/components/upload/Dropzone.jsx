import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { UploadCloud } from "lucide-react";
import { cn } from "@/lib/utils";

export default function Dropzone({ onFiles }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) onFiles(e.dataTransfer.files);
  };

  return (
    <motion.div
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && inputRef.current?.click()}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-14 text-center transition-colors duration-200",
        isDragging
          ? "border-primary bg-primary/5"
          : "border-border hover:border-primary/40 hover:bg-white/[0.02]"
      )}
    >
      <span
        className={cn(
          "flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform",
          isDragging && "scale-110"
        )}
      >
        <UploadCloud size={22} />
      </span>
      <p className="mt-4 text-sm font-medium text-heading">
        Drag and drop resumes here
      </p>
      <p className="mt-1 text-xs text-muted">
        PDF or TXT, up to 5MB each · or click to browse
      </p>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept=".pdf,.txt,application/pdf,text/plain"
        className="hidden"
        onChange={(e) => e.target.files?.length && onFiles(e.target.files)}
      />
    </motion.div>
  );
}
