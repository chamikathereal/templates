import { Skeleton } from "@/components/ui/skeleton";

export function ProductSkeletonGrid({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-card rounded-3xl border border-border/70 p-3.5 flex flex-col space-y-3"
        >
          <Skeleton className="aspect-square w-full rounded-2xl" />
          <div className="space-y-2 pt-2">
            <div className="flex justify-between">
              <Skeleton className="h-3 w-16 rounded-full" />
              <Skeleton className="h-3 w-12 rounded-full" />
            </div>
            <Skeleton className="h-5 w-3/4 rounded-md" />
            <Skeleton className="h-3 w-1/2 rounded-md" />
            <div className="pt-2 border-t border-border/40 flex justify-between items-center">
              <Skeleton className="h-5 w-14 rounded-md" />
              <Skeleton className="h-4 w-12 rounded-md" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
