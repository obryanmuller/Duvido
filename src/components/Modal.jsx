import { useEffect } from "react";

function Modal({ isOpen, title, children, onClose, closeLabel = "Fechar" }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" role="presentation">
      <section className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <span className="modal__burst">!</span>
        <h2 id="modal-title">{title}</h2>
        {children}
        {onClose && (
          <button className="button button--ghost" type="button" onClick={onClose}>
            {closeLabel}
          </button>
        )}
      </section>
    </div>
  );
}

export default Modal;
