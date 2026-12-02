import { useEffect, useRef } from "react";

export default function Modal({ openBtn, onClose, children }) {
  const dialogRef = useRef(null);

  const openModal = () => {
    dialogRef.current.showModal();
  };

  const closeModal = () => {
    dialogRef.current.close();
  };

  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
    }
  }, []);

  return (
    <>
      {openBtn && <button onClick={() => openModal()}>Open Modal</button>}
      <dialog ref={dialogRef} onClose={onClose}>
        <button
          onClick={() => {
            closeModal();
          }}
        >
          X
        </button>
        {children}
      </dialog>
    </>
  );
}
