"use client";

import { useState, useId } from "react";
import { cn } from "@/utils/cn";
import styles from "./Tabs.module.css";

export type TabsVariant = "underline" | "pills";

export interface TabItem {
  id: string;
  label: React.ReactNode;
  panel: React.ReactNode;
}

export interface TabsProps {
  items: TabItem[];
  variant?: TabsVariant;
  defaultValue?: string;
  className?: string;
}

export function Tabs({
  items,
  variant = "underline",
  defaultValue,
  className,
}: TabsProps) {
  const baseId = useId();
  const [value, setValue] = useState(defaultValue ?? items[0]?.id ?? "");

  return (
    <div className={cn(styles.tabs, className)}>
      <div
        role="tablist"
        aria-label="Tabs"
        className={cn(styles.list, styles[variant])}
      >
        {items.map((item) => {
          const isSelected = value === item.id;
          const tabId = `${baseId}-tab-${item.id}`;
          const panelId = `${baseId}-panel-${item.id}`;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={tabId}
              aria-selected={isSelected}
              aria-controls={panelId}
              tabIndex={isSelected ? 0 : -1}
              className={cn(
                styles.trigger,
                isSelected && styles.triggerSelected
              )}
              onClick={() => setValue(item.id)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => {
        const isSelected = value === item.id;
        const tabId = `${baseId}-tab-${item.id}`;
        const panelId = `${baseId}-panel-${item.id}`;
        return (
          <div
            key={item.id}
            role="tabpanel"
            id={panelId}
            aria-labelledby={tabId}
            hidden={!isSelected}
            className={styles.panel}
          >
            {item.panel}
          </div>
        );
      })}
    </div>
  );
}
