import React, { Suspense } from "react";
import { IntroExperience } from "@/components/IntroExperience";

export default function HomePage() {
  return (
    <Suspense fallback={<div className="min-h-screen site-canvas-bg" />}>
      <IntroExperience />
    </Suspense>
  );
}
