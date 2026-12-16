export default function Loading() {
  return (
    <div className="mx-auto max-w-[1500px] px-5 pt-20 md:px-10">
      <div className="skeleton mb-16 h-20 w-72" />
      <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i}><div className="skeleton aspect-[4/5]" /><div className="skeleton mt-4 h-3 w-2/3" /></div>
        ))}
      </div>
    </div>
  );
}
