"use client";

import { useCallback, useRef, useState } from "react";
import Image from "next/image";
import { UploadCloud, X, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { uploadProductImages } from "@/lib/api/upload";

interface ImageUploaderProps {
  value: string[];
  onChange: (urls: string[]) => void;
  maxFiles?: number;
}

export function ImageUploader({ value, onChange, maxFiles = 6 }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFiles = useCallback(
    async (fileList: FileList | null) => {
      if (!fileList || fileList.length === 0) return;

      const files = Array.from(fileList).slice(0, Math.max(0, maxFiles - value.length));
      if (files.length === 0) {
        toast.error(`You can upload up to ${maxFiles} images`);
        return;
      }

      setUploading(true);
      try {
        const urls = await uploadProductImages(files);
        onChange([...value, ...urls]);
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Image upload failed. Please try again.");
      } finally {
        setUploading(false);
      }
    },
    [value, onChange, maxFiles]
  );

  function removeImage(url: string) {
    onChange(value.filter((v) => v !== url));
  }

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center rounded-2xl border border-dashed p-10 text-center transition-all",
          isDragging ? "border-primary bg-primary/5" : "border-border bg-secondary/25 hover:border-primary/40 hover:bg-primary/[0.03]"
        )}
      >
        {uploading ? (
          <Loader2 className="h-6 w-6 animate-spin" />
        ) : (
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><UploadCloud className="h-5 w-5" /></span>
        )}
        <p className="mt-3 text-sm">Drag &amp; drop images, or click to browse</p>
        <p className="mt-1 text-xs text-muted-foreground">
          JPEG, PNG, WEBP up to 8MB — {value.length}/{maxFiles} uploaded
        </p>
        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          multiple
          className="hidden"
          onChange={(e) => {
            const files = e.target.files;
            void handleFiles(files);
            // Let the admin retry the same file after a failed request.
            e.target.value = "";
          }}
        />
      </div>

      {value.length > 0 && (
        <div className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-6">
          {value.map((url) => (
            <div key={url} className="group relative aspect-square overflow-hidden rounded-2xl border border-border">
              <Image src={url} alt="Product" fill className="object-cover" sizes="120px" />
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage(url);
                }}
                className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/70 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100"
                aria-label="Remove image"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
