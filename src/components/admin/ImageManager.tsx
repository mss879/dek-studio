import React, { useRef, useState } from 'react';
import { Upload, X, Link as LinkIcon, Loader2 } from 'lucide-react';
import { uploadProjectImage } from '../../lib/admin';

interface ImageManagerProps {
  images: string[];
  onChange: (images: string[]) => void;
}

/**
 * Manages the ordered list of image URLs for a project. Supports uploading
 * files to Supabase Storage or pasting an existing URL. The first image is the
 * card thumbnail; the second is the hover image.
 */
const ImageManager: React.FC<ImageManagerProps> = ({ images, onChange }) => {
  const [uploading, setUploading] = useState(false);
  const [urlInput, setUrlInput] = useState('');
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    setUploading(true);
    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        uploaded.push(await uploadProjectImage(file));
      }
      onChange([...images, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const addUrl = () => {
    const url = urlInput.trim();
    if (!url) return;
    onChange([...images, url]);
    setUrlInput('');
  };

  const removeAt = (index: number) => {
    onChange(images.filter((_, i) => i !== index));
  };

  const move = (index: number, dir: -1 | 1) => {
    const next = [...images];
    const target = index + dir;
    if (target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-3">
        {images.map((src, index) => (
          <div
            key={`${src}-${index}`}
            className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-200 group bg-gray-50"
          >
            <img src={src} alt={`Image ${index + 1}`} className="w-full h-full object-cover" />
            {index === 0 && (
              <span className="absolute top-0 left-0 bg-blue-600 text-white text-[10px] px-1.5 py-0.5 rounded-br">
                Main
              </span>
            )}
            <button
              type="button"
              onClick={() => removeAt(index)}
              className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 opacity-0 group-hover:opacity-100 transition-opacity"
              aria-label="Remove image"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <div className="absolute bottom-1 left-1 right-1 flex justify-between opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                type="button"
                onClick={() => move(index, -1)}
                className="bg-black/60 text-white rounded px-1 text-xs disabled:opacity-30"
                disabled={index === 0}
                aria-label="Move left"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => move(index, 1)}
                className="bg-black/60 text-white rounded px-1 text-xs disabled:opacity-30"
                disabled={index === images.length - 1}
                aria-label="Move right"
              >
                ›
              </button>
            </div>
          </div>
        ))}
        {images.length === 0 && (
          <p className="text-sm text-gray-400 self-center">No images yet.</p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="inline-flex items-center gap-2 px-3 py-2 rounded-md bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 disabled:opacity-60"
        >
          {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
          {uploading ? 'Uploading…' : 'Upload image(s)'}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => handleFiles(e.target.files)}
        />

        <div className="flex items-center gap-2">
          <input
            type="url"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addUrl();
              }
            }}
            placeholder="…or paste an image URL"
            className="px-3 py-2 border border-gray-300 rounded-md text-sm w-56 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            type="button"
            onClick={addUrl}
            className="inline-flex items-center gap-1 px-3 py-2 rounded-md bg-gray-100 text-gray-800 text-sm font-medium hover:bg-gray-200"
          >
            <LinkIcon className="w-4 h-4" /> Add
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-600 mt-2">{error}</p>}
    </div>
  );
};

export default ImageManager;
