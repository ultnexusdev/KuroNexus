"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./WheelOfTime.module.css";

export function WheelOfTimeAtlas({ loading, unavailable }: { loading: string; unavailable: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const element = host.current;
    if (!element) return;

    const controller = new AbortController();
    const modulePath = "/zaman-carki-atlasi/scripts/embedded.mjs";
    import(/* webpackIgnore: true */ modulePath)
      .then(({ mountEmbeddedAtlas }) => mountEmbeddedAtlas(element, controller.signal))
      .then(() => {
        if (!controller.signal.aborted) setStatus("ready");
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus("error");
      });

    return () => controller.abort();
  }, []);

  return (
    <>
      {status !== "ready" && (
        <p className={styles.atlasStatus} role="status">{status === "loading" ? loading : unavailable}</p>
      )}
      <div ref={host} lang="tr" aria-busy={status === "loading"} />
    </>
  );
}
