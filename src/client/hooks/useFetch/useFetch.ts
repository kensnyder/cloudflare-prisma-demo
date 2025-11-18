import { useEffect, useRef, useState } from 'react';

export type Params<ReturnPayload> = {
  url: string;
  init?: RequestInit;
  onLoad?: (state: Returns<ReturnPayload>) => void;
};

export type Returns<ReturnPayload> = {
  data: ReturnPayload;
  response: Response;
  isPending: boolean;
  hasLoadedBefore: boolean;
  error: Error | undefined;
};

export default function useFetch<ReturnPayload = any>({
  url,
  init = {},
  onLoad,
}: Params<ReturnPayload>): Returns<ReturnPayload> {
  const [data, setData] = useState<ReturnPayload>();
  const [response, setResponse] = useState<Response>();
  const [hasLoadedBefore, setHasLoadedBefore] = useState<boolean>(false);
  const [isPending, setIsPending] = useState<boolean>(true);
  const [error, setError] = useState<Error | undefined>();
  const inProgress = useRef<string>('');

  // biome-ignore lint/correctness/useExhaustiveDependencies: Don't respond to changes in init
  useEffect(() => {
    const ctrl = new AbortController();
    const { signal } = ctrl;

    let didAbort = false;
    async function run() {
      try {
        setIsPending(true);
        setError(undefined);
        inProgress.current = url;
        const res = await fetch(url, { ...init, signal });
        if (didAbort) {
          return;
        }
        setResponse(res);
        const contentType = res.headers.get('content-type') || '';
        const isJson = contentType.toLowerCase().includes('application/json');
        const body = (await (isJson
          ? res.json()
          : res.text())) as ReturnPayload;
        if (didAbort) {
          return;
        }
        setData(body);
        setHasLoadedBefore(true);
        onLoad?.({
          data: body,
          response: res,
          isPending: false,
          hasLoadedBefore: true,
          error: undefined,
        });
      } catch (err) {
        // Swallow abort errors; for other errors, set error state
        if (!didAbort) {
          const e = err as any;
          // If it's an AbortError, ignore
          if (!(e && typeof e === 'object' && e.name === 'AbortError')) {
            setError(e instanceof Error ? e : new Error(String(e)));
          }
        }
      } finally {
        if (!didAbort) {
          setIsPending(false);
        }
      }
    }

    run();

    return () => {
      didAbort = true;
      ctrl.abort();
    };
    // do not respond to changes in init
  }, [url]);

  return {
    data,
    response,
    isPending,
    hasLoadedBefore,
    error,
  } as Returns<ReturnPayload>;
}
