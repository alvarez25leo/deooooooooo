interface LoadingSkeletonProps {
  count?: number;
}

export function LoadingSkeleton({ count = 3 }: LoadingSkeletonProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, index) => (
        <div key={index} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700 animate-pulse">
          {/* Header skeleton */}
          <div className="flex justify-between items-start mb-4">
            <div className="flex-1">
              <div className="h-5 bg-gray-300 dark:bg-gray-600 rounded mb-2"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-3/4"></div>
            </div>
            <div className="h-6 w-16 bg-gray-300 dark:bg-gray-600 rounded-full"></div>
          </div>

          {/* Progress skeleton */}
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <div className="h-4 w-16 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="h-4 w-12 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div className="h-2.5 bg-gray-300 dark:bg-gray-600 rounded-full w-1/3"></div>
            </div>
          </div>

          {/* Stats skeleton */}
          <div className="grid grid-cols-3 gap-4 mb-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="text-center">
                <div className="h-6 w-8 bg-gray-300 dark:bg-gray-600 rounded mx-auto mb-1"></div>
                <div className="h-3 w-16 bg-gray-300 dark:bg-gray-600 rounded mx-auto"></div>
              </div>
            ))}
          </div>

          {/* Button skeleton */}
          <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded-lg"></div>
        </div>
      ))}
    </div>
  );
}
