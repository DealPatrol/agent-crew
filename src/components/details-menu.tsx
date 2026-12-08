"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function DetailsMenu({
  className,
  summary,
  summaryClassName,
  panelClassName,
  children,
}: {
  className?: string;
  summary: ReactNode;
  summaryClassName?: string;
  panelClassName?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    function menu() {
      return ref.current;
    }

    function onPointerDown(event: PointerEvent) {
      const node = menu();
      if (!node?.open) return;
      if (event.target instanceof Node && node.contains(event.target)) return;
      node.open = false;
    }

    function onKeyDown(event: KeyboardEvent) {
      const node = menu();
      if (event.key === "Escape" && node) node.open = false;
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  return (
    <details
      ref={ref}
      className={className}
      onClick={(event) => {
        const target = event.target;
        if (!(target instanceof Node)) return;
        const element = target instanceof Element ? target : target.parentElement;
        if (element?.closest("a") && ref.current) {
          ref.current.open = false;
        }
      }}
    >
      <summary className={summaryClassName}>{summary}</summary>
      <div className={panelClassName}>{children}</div>
    </details>
  );
}
