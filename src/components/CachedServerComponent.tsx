'use server';

import {cacheTag} from "next/dist/server/use-cache/cache-tag";
import {cacheLife} from "next/dist/server/use-cache/cache-life";

export default async function CachedServerComponent() {
  'use cache';
  cacheTag('server-component')
  cacheLife('hours')

  return (
    <div>
      <span>Cache Component: {new Date().toISOString()}</span>
    </div>
  );
}
