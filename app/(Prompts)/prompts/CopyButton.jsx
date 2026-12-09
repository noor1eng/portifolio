"use client";

import { useState } from "react";
import styles from "./prompts.module.css";

export default function CopyButton({ text }) {
  const [done, setDone] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      document.body.removeChild(area);
    }
    setDone(true);
    setTimeout(() => setDone(false), 1600);
  }

  return (
    <button type="button" className={styles.copy} onClick={copy}>
      {done ? "تم النسخ" : "نسخ البرومبت"}
    </button>
  );
}
