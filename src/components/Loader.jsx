export default function Loader({ count = 6 }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="rounded-2xl border border-dark-200 dark:border-dark-700 bg-white dark:bg-dark-800 p-5"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full skeleton" />
            <div className="flex-1 space-y-2">
              <div className="h-4 w-3/4 rounded skeleton" />
              <div className="h-3 w-1/2 rounded skeleton" />
            </div>
          </div>
          <div className="h-3 w-full rounded skeleton mb-2" />
          <div className="h-3 w-2/3 rounded skeleton mb-4" />
          <div className="flex gap-2">
            <div className="h-6 w-16 rounded-md skeleton" />
            <div className="h-6 w-16 rounded-md skeleton" />
            <div className="h-6 w-16 rounded-md skeleton" />
          </div>
        </div>
      ))}
    </div>
  );
}
