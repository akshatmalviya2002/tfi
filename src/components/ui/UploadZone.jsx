import { useState, useRef } from 'react';
import './UploadZone.css';

export default function UploadZone({ label, accept, hint, onFileSelect, file, id }) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef(null);
  const uploadId = id || `upload-${label?.toLowerCase().replace(/\s+/g, '-')}`;

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDragIn = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragOut = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      onFileSelect?.(files[0]);
    }
  };

  const handleClick = () => {
    inputRef.current?.click();
  };

  const handleChange = (e) => {
    const files = e.target.files;
    if (files.length > 0) {
      onFileSelect?.(files[0]);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <div className="upload-zone-wrapper">
      {label && <p className="upload-zone-label">{label}</p>}
      <div
        className={`upload-zone ${isDragging ? 'upload-zone--dragging' : ''} ${file ? 'upload-zone--has-file' : ''}`}
        onDragEnter={handleDragIn}
        onDragLeave={handleDragOut}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
        aria-label={`Upload ${label}`}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          onChange={handleChange}
          className="upload-zone__input"
          id={uploadId}
        />

        {file ? (
          <div className="upload-zone__file">
            <svg className="upload-zone__file-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
            </svg>
            <div className="upload-zone__file-info">
              <span className="upload-zone__file-name">{file.name}</span>
              <span className="upload-zone__file-size">{formatFileSize(file.size)}</span>
            </div>
            <button
              type="button"
              className="upload-zone__remove"
              onClick={(e) => {
                e.stopPropagation();
                onFileSelect?.(null);
              }}
              aria-label="Remove file"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" width="16" height="16">
                <line x1="4" y1="4" x2="12" y2="12" />
                <line x1="12" y1="4" x2="4" y2="12" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="upload-zone__empty">
            <svg className="upload-zone__upload-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="17 8 12 3 7 8" />
              <line x1="12" y1="3" x2="12" y2="15" />
            </svg>
            <p className="upload-zone__text">
              <span className="upload-zone__text-bold">Click to upload</span> or drag and drop
            </p>
            {hint && <p className="upload-zone__hint">{hint}</p>}
          </div>
        )}
      </div>
    </div>
  );
}