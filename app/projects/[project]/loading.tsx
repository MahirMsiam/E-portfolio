export default function Loading() {
  return (
    <main className="max-w-6xl mx-auto lg:px-16 px-8">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <span className="w-52 h-11 dark:bg-primary-bg bg-zinc-200 rounded-sm animate-pulse"></span>
          <div className="flex items-center gap-x-2">
            <span className="w-28 h-11 dark:bg-primary-bg bg-zinc-200 rounded-sm animate-pulse"></span>
            <span className="w-28 h-11 dark:bg-primary-bg bg-zinc-200 rounded-sm animate-pulse"></span>
          </div>
        </div>
        <div className="w-full aspect-[40/21] mb-8 dark:bg-primary-bg bg-zinc-200 rounded-xl animate-pulse"></div>
        <div className="flex flex-col gap-y-2">
          <span className="w-full h-5 dark:bg-primary-bg bg-zinc-200 rounded-sm animate-pulse"></span>
          <span className="w-full h-5 dark:bg-primary-bg bg-zinc-200 rounded-sm animate-pulse"></span>
        </div>
      </div>
    </main>
  );
}
