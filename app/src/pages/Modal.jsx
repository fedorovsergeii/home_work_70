import React from 'react';
import ReactDOM from 'react-dom';

const Modal = ({ show, onClose, children }) => {
  if (!show) return null;

  return ReactDOM.createPortal(
    <div className="modal-backdrop">
      <div className="modal-window">
        <button
          onClick={onClose}
          className="modal-close"
        >
          &times;
        </button>
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;