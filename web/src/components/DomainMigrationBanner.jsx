import React, { useState } from "react";

/* ドメイン移行のお知らせバナー（2026-12-15）。
   トップ（/）とLP（/lp）でのみ表示し、×で閉じたら localStorage に記録して再表示しない。
   スタイルは styles.css のCSS変数を使い、既存レイアウトを押し下げないよう画面上部に固定表示する。 */
const STORAGE_KEY = "domain-migration-banner:bookshelf.meteora-cs.com";

function shouldShow() {
  if (typeof window === "undefined") return false;
  const path = window.location.pathname;
  if (path !== "/" && path !== "/lp" && path !== "/lp/") return false;
  try {
    return !localStorage.getItem(STORAGE_KEY);
  } catch {
    return true;
  }
}

export default function DomainMigrationBanner() {
  const [visible, setVisible] = useState(shouldShow);

  if (!visible) return null;

  const dismiss = () => {
    try { localStorage.setItem(STORAGE_KEY, "1"); } catch { /* ignore */ }
    setVisible(false);
  };

  return (
    <div
      role="status"
      style={{
        position: "fixed",
        top: "calc(10px + env(safe-area-inset-top))",
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 60,
        display: "flex",
        alignItems: "center",
        gap: "10px",
        width: "max-content",
        maxWidth: "calc(100vw - 24px)",
        boxSizing: "border-box",
        padding: "9px 8px 9px 16px",
        background: "var(--surface, #fff8f0)",
        color: "var(--fg, #2d1a08)",
        border: "1px solid #e3d7c9",
        borderRadius: "var(--radius-full, 9999px)",
        boxShadow: "var(--shadow-md, 0 4px 12px rgba(0, 0, 0, 0.08))",
        fontFamily: "var(--font-display, sans-serif)",
        fontSize: "13px",
        lineHeight: 1.5,
      }}
    >
      <span style={{ overflowWrap: "anywhere" }}>
        meteor-bookshelf.rb18vcarb.workers.devからbookshelf.meteora-cs.comに変更されました
      </span>
      <button
        type="button"
        onClick={dismiss}
        aria-label="閉じる"
        style={{
          flexShrink: 0,
          background: "none",
          border: "none",
          fontSize: "18px",
          lineHeight: 1,
          color: "var(--fg-muted, #7a5a3a)",
          padding: "4px 8px",
          cursor: "pointer",
        }}
      >
        ×
      </button>
    </div>
  );
}
