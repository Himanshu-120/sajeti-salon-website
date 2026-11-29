import { ArrowUpRight, X } from "lucide-react";
import { useState } from "react";

import { salon } from "../data/salon";

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!salon.announcement?.enabled || !visible) return null;

  return (
    <div className="relative flex min-h-9 items-center justify-center bg-[#242624] px-12 py-2 text-center text-[10px] tracking-wider text-[#FFFFFF]">
      <p>{salon.announcement.text}</p>

      <ArrowUpRight size={13} className="ml-2 shrink-0 text-[#D4A58F]" />

      <button
        type="button"
        onClick={() => setVisible(false)}
        aria-label="Dismiss announcement"
        className="absolute right-4 top-1/2 -translate-y-1/2"
      >
        <X size={14} />
      </button>
    </div>
  );
}