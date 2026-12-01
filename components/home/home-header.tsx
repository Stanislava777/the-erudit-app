"use client";

import { Bell } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Navbar } from "@/components/ui/navigation";

const notices = {
  learning: "My Learning is not available in this preview.",
  notifications: "No notifications in this preview.",
  profile: "This is a preview profile.",
} as const;

export function HomeHeader() {
  const [open, setOpen] = useState<keyof typeof notices | null>(null);
  const toggle = (item: keyof typeof notices) => setOpen(previous => previous === item ? null : item);

  return (
    <div className="relative z-10" onKeyDown={event => {
      if (event.key === "Escape") setOpen(null);
    }}>
      <Navbar
        variant="site"
        links={[{ href: "#courses", label: "Courses" }]}
        navigationEnd={
          <li><button type="button" className="min-h-11 cursor-pointer font-medium hover:text-primary-700" aria-expanded={open === "learning"} aria-controls="home-header-notice" onClick={() => toggle("learning")}>My Learning</button></li>
        }
        actions={<>
          <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-full text-zinc-800 hover:bg-neutral-100" aria-label="Notifications" aria-expanded={open === "notifications"} aria-controls="home-header-notice" onClick={() => toggle("notifications")}><Bell size={24} strokeWidth={1.6} aria-hidden="true"/></button>
          <button type="button" className="size-11 cursor-pointer overflow-hidden rounded-full sm:size-[54px]" aria-label="Profile" aria-expanded={open === "profile"} aria-controls="home-header-notice" onClick={() => toggle("profile")}>
            <Image src="/vertex-home-avatar.png" width={54} height={54} alt="" loading="eager"/>
          </button>
        </>}
      />
      <div id="home-header-notice" role="status" className={open ? "absolute top-full right-4 mt-2 max-w-[calc(100%-2rem)] rounded-md border border-neutral-200 bg-white px-4 py-3 text-neutral-800 shadow-md sm:right-8" : "sr-only"}>{open ? notices[open] : ""}</div>
    </div>
  );
}
