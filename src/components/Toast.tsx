type ToastProps = { message: string; show: boolean };
export default function Toast({ message, show }: ToastProps) {
  if (!show) return null;
  return (
    <div className="fixed z-50 px-4 py-3 text-sm bg-white shadow-lg right-6 top-16 rounded-xl ring-1 ring-emerald-200">
      <div className="flex items-center gap-2 text-emerald-700">
        <span className="inline-block w-2 h-2 rounded-full bg-emerald-500"></span>
        {message}
      </div>
    </div>
  );
}
