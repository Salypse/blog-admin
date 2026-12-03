import { useEffect, useRef } from "react";

export default function Modal({ openBtn, onClose, children }) {
  const dialogRef = useRef(null);

  const openModal = () => {
    dialogRef.current.showModal();
  };

  const closeModal = () => {
    dialogRef.current.close();
  };

  const handleOutsideClick = (event) => {
    if (event.target === dialogRef.current) {
      closeModal();
    }
  };

  useEffect(() => {
    if (dialogRef.current) {
      dialogRef.current.showModal();
    }
  }, []);

  return (
    <>
      {openBtn && <button onClick={() => openModal()}>Open Modal</button>}
      <dialog ref={dialogRef} onClose={onClose} onClick={handleOutsideClick}>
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
