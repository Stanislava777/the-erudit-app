import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import type { Metadata } from "next";
import { Star } from "lucide-react";
import { Suspense } from "react";
import { HomeHeader } from "@/components/home/home-header";
import { getHomeCatalog } from "@/components/home/home-catalog";
import { HomeLibrary } from "@/components/home/home-library";
import { Button } from "@/components/ui/button";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Vertex — Search your learning",
  description: "Explore the Vertex course catalog and find what you want to learn.",
};

const skyline = [[0, 104, 73], [73, 69, 59], [132, 39, 40], [172, 5, 58], [230, 58, 90], [320, 93, 50], [474, 127, 28], [502, 108, 85], [587, 79, 79], [666, 40, 49], [715, 5, 62], [777, 98, 51], [828, 60, 38], [866, 20, 98]];

function HomeAuthControls() {
  return <Suspense fallback={<span className="size-11" aria-hidden="true"/>}>
    <Show when="signed-out">
      <SignInButton>
        <Button variant="text" className="px-2 sm:px-4">Sign in</Button>
      </SignInButton>
      <SignUpButton>
        <Button className="px-2 sm:px-4">Sign up</Button>
      </SignUpButton>
    </Show>
    <Show when="signed-in">
      <UserButton appearance={{ elements: { avatarBox: "size-11 sm:size-[54px]" } }}/>
    </Show>
  </Suspense>;
}

export default function Home() {
  return <div className={styles.canvas}>
    <div className={styles.frame}>
      <HomeHeader authControls={<HomeAuthControls/>}/>
      <main>
        <HomeLibrary catalog={getHomeCatalog()}/>
      </main>
      <footer className={styles.footer}>
        <div className={styles.note}><Star size={23} strokeWidth={1.6} aria-hidden="true"/><p>New courses and lessons added every week.</p></div>
        <svg className={styles.skyline} aria-hidden="true" viewBox="0 0 964 192" preserveAspectRatio="none">
          <defs><linearGradient id="home-skyline" x2="0" y2="1"><stop stopColor="#f59777" stopOpacity="0"/><stop offset=".58" stopColor="#f59777" stopOpacity=".73"/><stop offset="1" stopColor="#f59777" stopOpacity=".08"/></linearGradient></defs>
          <g fill="url(#home-skyline)">
            {skyline.map(([x, y, width]) => <rect key={x} x={x} y={y} width={width} height={192 - y}/>)}
          </g>
        </svg>
      </footer>
    </div>
  </div>;
}
