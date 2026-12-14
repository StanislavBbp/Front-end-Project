import { createContext, useContext, useEffect, useId, useRef } from 'react';
import { createPortal } from 'react-dom';
import styles from './Modal.module.css';

const ModalContext = createContext(null);

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

function useModalContext(partName) {
  const context = useContext(ModalContext);
  if (!context) throw new Error(`Modal.${partName} должен использоваться внутри <Modal>`);
  return context;
}

export function Modal({ isOpen, onClose, children }) {
  const titleId = useId();
  const descriptionId = useId();
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previouslyFocused = document.activeElement;
    const dialog = dialogRef.current;
    const firstFocusable = dialog.querySelector(FOCUSABLE);
    (firstFocusable ?? dialog).focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.stopPropagation();
        onCloseRef.current?.();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = [...dialog.querySelectorAll(FOCUSABLE)];
      if (focusable.length === 0) {
        event.preventDefault();
        return;
      }
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    dialog.addEventListener('keydown', handleKeyDown);
    return () => {
      dialog.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleBackdropMouseDown = (event) => {
    if (event.target === event.currentTarget) onClose?.();
  };

  return createPortal(
    <div className={styles.backdrop} onMouseDown={handleBackdropMouseDown}>
      <div ref={dialogRef} className={styles.dialog} role="dialog" aria-modal="true" aria-labelledby={titleId} aria-describedby={descriptionId} tabIndex={-1}>
        <ModalContext.Provider value={{ onClose, titleId, descriptionId }}>
          {children}
        </ModalContext.Provider>
      </div>
    </div>,
    document.body,
  );
}

function ModalTitle({ children }) {
  const { titleId } = useModalContext('Title');
  return <h2 id={titleId} className={styles.title}>{children}</h2>;
}

function ModalBody({ children }) {
  const { descriptionId } = useModalContext('Body');
  return <div id={descriptionId} className={styles.body}>{children}</div>;
}

function ModalActions({ children }) {
  useModalContext('Actions');
  return <div className={styles.actions}>{children}</div>;
}

function ModalClose({ children = 'Закрыть' }) {
  const { onClose } = useModalContext('Close');
  return <button type="button" className={styles.secondaryButton} onClick={onClose}>{children}</button>;
}

Modal.Title = ModalTitle;
Modal.Body = ModalBody;
Modal.Actions = ModalActions;
Modal.Close = ModalClose;
