import { useEffect, useState } from 'react';
import RNFS from 'react-native-fs';
import type { PickedDoc } from '../components/DocumentViewer';

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = global.atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}

function resolveLocalPath(uri: string): string {
  return decodeURIComponent(uri.replace(/^file:\/\//, ''));
}

export function useDocumentLoader<T>(
  doc: PickedDoc,
  transform: (buffer: ArrayBuffer) => Promise<T>,
): { loading: boolean; error: string | null; result: T | null } {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<T | null>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      setLoading(true);
      setError(null);
      setResult(null);
      try {
        let base64: string;

        if (doc.base64) {
          base64 = doc.base64.replace(/^data:[^;]+;base64,/, '');
        } else if (doc.uri) {
          const path = resolveLocalPath(doc.uri);

          const stat = await RNFS.stat(path);
          if (stat.size > MAX_FILE_BYTES) {
            throw new Error(
              `File is too large (${Math.round(stat.size / 1024 / 1024)} MB). Maximum is 10 MB.`,
            );
          }

          base64 = await RNFS.readFile(path, 'base64');
        } else {
          throw new Error('No document source provided');
        }

        const arrayBuffer = base64ToArrayBuffer(base64);
        const value = await transform(arrayBuffer);

        if (!cancelled) {
          setResult(value);
        }
      } catch (e: unknown) {
        if (!cancelled) {
          setError(e instanceof Error ? e.message : 'Failed to read document');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [doc.uri, doc.base64]);

  return { loading, error, result };
}
