"use client";

import { useState, useId, useCallback } from "react";
import { cn } from "@/utils/cn";
import styles from "./Accordion.module.css";

export interface AccordionItemProps {
  id?: string;
  title: React.ReactNode;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

export interface AccordionProps {
  items: AccordionItemProps[];
  allowMultiple?: boolean;
  className?: string;
}

export function Accordion({
  items,
  allowMultiple = false,
  className,
}: AccordionProps) {
  const baseId = useId();
  const [openSet, setOpenSet] = useState<Set<number>>(() =>
    new Set(
      items
        .map((item, i) => (item.defaultOpen ? i : -1))
        .filter((i) => i >= 0)
    )
  );

  const toggle = useCallback(
    (index: number) => {
      setOpenSet((prev) => {
        const next = new Set(prev);
        if (next.has(index)) {
          next.delete(index);
        } else {
          if (!allowMultiple) next.clear();
          next.add(index);
        }
        return next;
      });
    },
    [allowMultiple]
  );

  return (
    <div
      className={cn(styles.accordion, className)}
      role="region"
      aria-label="Accordion"
    >
      {items.map((item, i) => {
        const id = item.id ?? `${baseId}-${i}`;
        const panelId = `${id}-panel`;
        const isOpen = openSet.has(i);
        return (
          <div key={id} className={styles.item}>
            <h3 className={styles.heading}>
              <button
                type="button"
                id={id}
                className={cn(styles.trigger, isOpen && styles.triggerOpen)}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => toggle(i)}
              >
                {item.title}
                <span className={styles.icon} aria-hidden>
                  {isOpen ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={id}
              className={cn(styles.panel, isOpen && styles.panelOpen)}
              hidden={!isOpen}
            >
              <div className={styles.panelInner}>{item.children}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
