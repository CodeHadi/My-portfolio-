"use client";
import { useEffect, useState } from "react";

export default function Typing({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[i];
    let delay = deleting ? 40 : 90;
    if (!deleting && text === word) delay = 1400;

    const t = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
        return;
      }
      if (deleting && text === "") {
        setDeleting(false);
        setI((i + 1) % words.length);
        return;
      }
      setText(
        deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)
      );
    }, delay);

    return () => clearTimeout(t);
  }, [text, deleting, i, words]);

  return (
    <span className="bg-gradient-to-r from-cyan-400 to-violet-500 bg-clip-text text-transparent">
      {text}
      <span className="animate-pulse text-cyan-400">|</span>
    </span>
  );
}