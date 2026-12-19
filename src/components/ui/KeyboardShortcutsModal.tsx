"use client";

import React from "react";
import { Keyboard } from "lucide-react";
import { Modal } from "./Modal";

const SHORTCUTS = [
  { keys: "Ctrl / Cmd + K", action: "Open global anatomical search" },
  { keys: "Escape", action: "Close active modal or drawer" },
  { keys: "Left Drag (3D)", action: "Orbit camera 360° around model" },
  { keys: "Scroll Wheel (3D)", action: "Zoom camera smoothly in/out" },
  { keys: "Right Drag (3D)", action: "Pan camera laterally/vertically" },
  { keys: "Tab / Shift+Tab", action: "Navigate interactive controls via keyboard" },
];

export function KeyboardShortcutsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <Modal open={open} onClose={onClose} title="Keyboard & Viewport Shortcuts">
      <div className="p-5 space-y-3">
        <div className="flex items-center gap-2 text-xs text-corvant-muted">
          <Keyboard className="h-4 w-4 text-corvant-cyan" />
          <span>Navigate CORVANT effortlessly with keyboard, mouse, or touch.</span>
        </div>
        <ul className="divide-y divide-corvant-border/70 rounded-xl border border-corvant-border bg-corvant-bg/70">
          {SHORTCUTS.map((sc) => (
            <li key={sc.keys} className="flex items-center justify-between gap-4 px-4 py-2.5 text-xs">
              <span className="text-corvant-text/90">{sc.action}</span>
              <kbd className="rounded border border-corvant-border bg-corvant-panel px-2 py-0.5 font-mono text-[10px] text-corvant-cyan shrink-0">
                {sc.keys}
              </kbd>
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}
