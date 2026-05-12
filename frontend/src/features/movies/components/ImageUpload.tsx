import { useRef } from 'react';
import { IconPhoto } from '@tabler/icons-react';

interface ImageUploadProps {
  preview: string | null;
  onFile: (file: File) => void;
  emptyLabel?: string;
}

export function ImageUpload({ preview, onFile, emptyLabel = 'Click or drag to upload poster' }: ImageUploadProps) {
  const fileRef = useRef<HTMLInputElement>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) onFile(f);
  };

  return (
    <div className="space-y-2">
      <label className="block text-label-bold font-bold uppercase tracking-wider text-outline">
        Poster
      </label>
      <div
        onClick={() => fileRef.current?.click()}
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        className="relative border-2 border-dashed border-outline-variant rounded-xl overflow-hidden cursor-pointer hover:border-primary transition-colors"
      >
        {preview ? (
          <div className="relative h-48 w-full">
            <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
              <span className="text-white text-label-bold font-bold uppercase tracking-widest">Change</span>
            </div>
          </div>
        ) : (
          <div className="h-32 flex flex-col items-center justify-center gap-2 text-on-surface-variant">
            <IconPhoto size={28} strokeWidth={1.5} />
            <span className="text-body-sm">{emptyLabel}</span>
          </div>
        )}
      </div>
      <input
        ref={fileRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) onFile(f);
        }}
      />
    </div>
  );
}