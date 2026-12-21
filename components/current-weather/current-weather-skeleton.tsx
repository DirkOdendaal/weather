import { Skeleton } from "@heroui/react";
import { FC } from "react";

const CurrentWeatherSkeleton: FC = () => {
  return (
    <section className="weather-card p-6">
      <div className="flex items-center gap-5">
        <Skeleton className="size-20 flex-none rounded-full" />
        <div>
          <Skeleton className="h-14 w-24 rounded-lg" />
          <Skeleton className="mt-2 h-5 w-32 rounded-lg" />
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4 border-t border-divider pt-5">
        {[...Array(4)].map((_, index) => (
          <div key={index}>
            <Skeleton className="h-4 w-20 rounded-lg" />
            <Skeleton className="mt-1.5 h-5 w-14 rounded-lg" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default CurrentWeatherSkeleton;
