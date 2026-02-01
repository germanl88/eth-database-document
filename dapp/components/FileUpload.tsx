'use client';

import { useState } from 'react';
import { calculateFileHash } from '../lib/utils';
import { UploadCloud, File as FileIcon, Loader2, XCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onHashCalculated: (file: File, hash: string) => void;
  onFileRemoved?: () => void;
  isDisabled?: boolean;
}

export function FileUpload({ onHashCalculated, onFileRemoved, isDisabled = false }: FileUploadProps) {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [calculatingHash, setCalculatingHash] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setCalculatingHash(true);
      setError(null);

      if (file.size > 100 * 1024 * 1024) {
        throw new Error('File size must be less than 100MB');
      }

      const hash = await calculateFileHash(file);
      setSelectedFile(file);
      onHashCalculated(file, hash);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error calculating hash';
      setError(errorMessage);
      setSelectedFile(null);
    } finally {
      setCalculatingHash(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {!selectedFile ? (
        <label className={cn(
          "group relative flex flex-col items-center justify-center p-12 border-2 border-dashed rounded-2xl transition-all duration-300 cursor-pointer overflow-hidden",
          "border-white/10 hover:border-primary/50 hover:bg-white/5",
          (isDisabled || calculatingHash) && "opacity-50 cursor-not-allowed",
          "shadow-lg hover:shadow-primary/5"
        )}>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

          <div className="bg-white/5 p-4 rounded-full mb-4 shadow-inner group-hover:scale-110 transition-transform duration-300 border border-white/5">
            {calculatingHash ? (
              <Loader2 className="w-8 h-8 text-primary animate-spin" />
            ) : (
              <UploadCloud className="w-8 h-8 text-primary drop-shadow-md" />
            )}
          </div>

          <h3 className="font-bold text-lg mb-2 text-foreground">
            {calculatingHash ? 'Calculating Secure Hash...' : 'Upload Document'}
          </h3>
          <p className="text-muted-foreground text-center max-w-xs text-sm">
            Drag & drop your file here or click to browse. Files are processed locally and never uploaded to a server.
          </p>

          <input
            type="file"
            className="hidden"
            onChange={handleFileChange}
            disabled={isDisabled || calculatingHash}
          />
        </label>
      ) : (
        <div className="glass-card p-6 rounded-2xl border border-primary/20 bg-primary/5 relative group">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center">
              <FileIcon className="w-6 h-6 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate text-foreground">{selectedFile.name}</p>
              <p className="text-xs text-muted-foreground">{(selectedFile.size / 1024).toFixed(2)} KB</p>
            </div>
            <button
              onClick={() => {
                setSelectedFile(null);
                if (onFileRemoved) onFileRemoved();
              }}
              className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors"
            >
              <XCircle className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive flex items-center gap-3">
          <XCircle className="w-5 h-5" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}
    </div>
  );
}
