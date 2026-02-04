import { createPortal } from 'react-dom';

export default function Modal({ children, onClose }) {
    return createPortal(
        <div style={overlayStyle}>
            <div style={modalStyle}>
                <button type="button" onClick={onClose} style={closeBtnStyle}>x</button>
                {children}
            </div>
        </div>,
        document.body
    );
}

const overlayStyle = {
    position: "fixed",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
    color: 'white'
};

const modalStyle = {
    background: "#1a1a1a",
    padding: "20px",
    borderRadius: "8px",
    minWidth: "500px",
    maxWidth: "90%",
    position: "relative",
    color: 'white'
};

const closeBtnStyle = {
    position: 'absolute',
    top: "8px",
    right: "8px",
    cursor: "pointer"
};