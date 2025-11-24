type ModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
};
export function Modal({ open, onClose, title, children }: ModalProps) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-40 flex items-center justify-center p-4 bg-black/40">
      <div className="relative w-full max-w-5xl p-6 bg-white shadow-xl rounded-2xl">
        <button
          onClick={onClose}
          className="absolute p-1 rounded-full right-4 top-4 text-slate-500 hover:bg-slate-100"
        >
          ✕
        </button>
        <h3 className="mb-4 text-xl font-bold text-center text-slate-800">
          {title}
        </h3>
        <div>{children}</div>
      </div>
    </div>
  );
}
