import { useCallback, useState } from "react";

const ACCEPTED_TYPES = ["application/pdf", "text/plain"];
const MAX_FILE_MB = 5;

function isAccepted(file) {
  return (
    ACCEPTED_TYPES.includes(file.type) &&
    file.size <= MAX_FILE_MB * 1024 * 1024
  );
}

/**
 * Encapsulates the resume upload list: adding via drag/drop or file
 * picker, de-duping by name+size, and removal. Kept separate from any
 * component so the upload page and future re-upload flows can share it.
 */
export function useResumeFiles() {
  const [files, setFiles] = useState([]);
  const [rejected, setRejected] = useState([]);

  const addFiles = useCallback((fileList) => {
    const incoming = Array.from(fileList);
    const accepted = [];
    const bad = [];

    incoming.forEach((file) => {
      if (isAccepted(file)) accepted.push(file);
      else bad.push(file.name);
    });

    setFiles((prev) => {
      const existingKeys = new Set(prev.map((f) => `${f.name}-${f.size}`));
      const deduped = accepted.filter(
        (f) => !existingKeys.has(`${f.name}-${f.size}`)
      );
      return [...prev, ...deduped];
    });
    setRejected(bad);
  }, []);

  const removeFile = useCallback((name, size) => {
    setFiles((prev) => prev.filter((f) => !(f.name === name && f.size === size)));
  }, []);

  const clearFiles = useCallback(() => setFiles([]), []);

  return { files, rejected, addFiles, removeFile, clearFiles };
}
