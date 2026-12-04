import { useEffect, useRef } from "react";

export default function Modal({ onClose, children }) {
  const dialogRef = useRef(null);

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
