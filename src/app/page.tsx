'use server';

import CachedServerComponent from "@/components/CachedServerComponent";
import {Suspense} from "react";
import {headers} from "next/headers";

export default async function Home() {
  await headers();

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <span>{new Date().toISOString()}</span>
        <Suspense fallback={<div />}>
          <CachedServerComponent />
        </Suspense>
    </div>
  );
}
