"use client";

import { Skeleton } from "@heroui/react";
import { FC } from "react";

const ForecastSkeleton: FC = () => {
  return (
    <section className="weather-card px-6 pb-3 pt-5">
      <Skeleton className="h-4 w-36 rounded-lg" />
      <ol className="mt-1">
        {[...Array(5)].map((_, index) => (
          <li
            key={index}
            className="grid grid-cols-[minmax(0,1fr)_2rem_minmax(3rem,1fr)] items-center gap-4 border-t border-divider py-3 first:border-t-0 sm:grid-cols-[minmax(9rem,1.2fr)_2.25rem_minmax(5rem,2fr)]"
          >
            <div>
              <Skeleton className="h-5 w-32 max-w-full rounded-lg" />
              <Skeleton className="mt-1.5 h-4 w-24 max-w-full rounded-lg" />
            </div>
            <Skeleton className="size-8 rounded-full" />
            <Skeleton className="h-2 w-full rounded-full" />
          </li>
        ))}
      </ol>
    </section>
  );
};

export default ForecastSkeleton;
