import { useState, useRef, useCallback } from 'react';
import { Camera, X } from 'lucide-react';

interface UploadZoneProps {
  onUpload: (file: File) => void;
  isLoading: boolean;
  statusMsg?: string;
}

const UploadZone = ({ onUpload, isLoading, statusMsg }: UploadZoneProps) => {
  const [isDragging, setIsDragging] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback((file: File) => {
    const url = URL.createObjectURL(file);
    setPreview(url);
    onUpload(file);
  }, [onUpload]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) handleFile(file);
  }, [handleFile]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const clearPreview = () => {
    setPreview(null);
  };

  if (isLoading) {
    return (
      <div className="min-h-[240px] flex flex-col items-center justify-center bg-background-elevated border-2 border-dashed border-primary/30 rounded-2xl gap-4 animate-pulse">
        <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin-slow" />
        <p className="font-display text-sm text-foreground-secondary">Gemini is analyzing...</p>
        {statusMsg && <p className="text-xs font-body text-foreground-muted" role="status">{statusMsg}</p>}
      </div>
    );
  }

  if (preview) {
    return (
      <div className="min-h-[240px] flex flex-col items-center justify-center bg-background-elevated border border-border rounded-2xl p-6 gap-3">
        <div className="relative">
          <img src={preview} alt="Uploaded screenshot" className="h-20 rounded-lg object-cover" />
          <button
            onClick={clearPreview}
            className="absolute -top-2 -right-2 w-6 h-6 bg-destructive rounded-full flex items-center justify-center text-destructive-foreground"
            aria-label="Remove image"
          >
            <X size={12} />
          </button>
        </div>
        <p className="text-xs font-body text-foreground-muted">Image ready — generating component...</p>
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      onClick={() => fileRef.current?.click()}
      className={`min-h-[240px] flex flex-col items-center justify-center gap-3 cursor-pointer rounded-2xl border-2 border-dashed transition-all duration-200 ${
        isDragging
          ? 'bg-primary/[0.06] border-primary scale-[1.01]'
          : 'bg-background-elevated border-border hover:border-border-accent'
      }`}
      style={isDragging ? { boxShadow: '0 0 32px rgba(124, 92, 255, 0.15)' } : undefined}
      role="button"
      aria-label="Upload screenshot"
    >
      <Camera size={40} className={isDragging ? 'text-primary' : 'text-border-accent'} />
      <p className={`font-display font-medium text-base ${isDragging ? 'text-primary' : 'text-foreground-secondary'}`}>
        Drop screenshot here
      </p>
      <p className="text-xs font-body text-foreground-muted">or click to browse · PNG, JPG, WebP</p>
      <input
        ref={fileRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        className="hidden"
        onChange={handleInputChange}
        aria-label="File upload"
      />
    </div>
  );
};

export default UploadZone;
