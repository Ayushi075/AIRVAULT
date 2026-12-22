function Modal({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">

      <div className="bg-white p-6 rounded-xl w-full max-w-md">

        <button
          onClick={onClose}
          className="float-right text-xl"
        >
          &times;
        </button>

        {children}

      </div>
    </div>
  );
}

export default Modal;