"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { JobDetail } from "../types";

type JobPatch = Partial<JobDetail>;

interface JobDetailLiveContextValue {
  job: JobDetail;
  /** Keys that should play the flash animation (cleared after the effect). */
  flashingKeys: ReadonlySet<string>;
  patchJob: (patch: JobPatch) => void;
}

const JobDetailLiveContext = createContext<JobDetailLiveContextValue | null>(
  null,
);

const FLASH_MS = 750;

function sameValue(a: unknown, b: unknown): boolean {
  if (Object.is(a, b)) return true;
  if (Array.isArray(a) && Array.isArray(b)) {
    return (
      a.length === b.length && a.every((value, index) => Object.is(value, b[index]))
    );
  }
  return false;
}

/**
 * Holds the live job snapshot for the detail shell so the sticky info panel
 * (and header) stay in sync across tabs when any surface patches fields.
 */
export function JobDetailLiveProvider({
  job: initialJob,
  children,
}: {
  job: JobDetail;
  children: React.ReactNode;
}) {
  const [job, setJob] = useState(initialJob);
  const [flashingKeys, setFlashingKeys] = useState<ReadonlySet<string>>(
    () => new Set(),
  );
  const jobRef = useRef(job);
  jobRef.current = job;

  useEffect(() => {
    setJob(initialJob);
    setFlashingKeys(new Set());
  }, [initialJob]);

  const patchJob = useCallback((patch: JobPatch) => {
    const current = jobRef.current;
    const keys = (Object.keys(patch) as (keyof JobDetail)[]).filter(
      (key) => !sameValue(patch[key], current[key]),
    );
    if (keys.length === 0) return;

    setJob({ ...current, ...patch });
    setFlashingKeys(new Set(keys.map(String)));
  }, []);

  useEffect(() => {
    if (flashingKeys.size === 0) return;
    const timer = window.setTimeout(() => setFlashingKeys(new Set()), FLASH_MS);
    return () => window.clearTimeout(timer);
  }, [flashingKeys]);

  const value = useMemo(
    () => ({ job, flashingKeys, patchJob }),
    [job, flashingKeys, patchJob],
  );

  return (
    <JobDetailLiveContext.Provider value={value}>
      {children}
    </JobDetailLiveContext.Provider>
  );
}

export function useJobDetailLive(): JobDetailLiveContextValue {
  const context = useContext(JobDetailLiveContext);
  if (!context) {
    throw new Error("useJobDetailLive must be used within JobDetailLiveProvider");
  }
  return context;
}
