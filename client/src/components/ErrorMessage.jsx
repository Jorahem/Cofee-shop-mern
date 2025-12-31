import { useState, useEffect } from 'react';
import './ErrorMessage.css';
import { AlertCircle, X } from 'lucide-react';

const ErrorMessage = ({ message, onClose, autoClose = true }) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (autoClose) {
            const timer = setTimeout(() => {
                setVisible(false);
                setTimeout(onClose, 300);
            }, 5000);

            return () => clearTimeout(timer);
        }
    }, [autoClose, onClose]);

    if (!visible) return null;

    return (
        <div className="error-message">
            <div className="error-icon">
                <AlertCircle size={24} />
            </div>
            <p className="error-text">{message}</p>
            <button className="error-close" onClick={() => {
                setVisible(false);
                setTimeout(onClose, 300);
            }}>
                <X size={20} />
            </button>
        </div>
    );
};

export default ErrorMessage;
