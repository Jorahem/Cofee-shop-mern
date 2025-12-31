import { useState, useEffect } from 'react';
import './SuccessMessage.css';
import { CheckCircle, X } from 'lucide-react';

const SuccessMessage = ({ message, onClose, autoClose = true }) => {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (autoClose) {
            const timer = setTimeout(() => {
                setVisible(false);
                setTimeout(onClose, 300);
            }, 3000);

            return () => clearTimeout(timer);
        }
    }, [autoClose, onClose]);

    if (!visible) return null;

    return (
        <div className="success-message">
            <div className="success-icon">
                <CheckCircle size={24} />
            </div>
            <p className="success-text">{message}</p>
            <button className="success-close" onClick={() => {
                setVisible(false);
                setTimeout(onClose, 300);
            }}>
                <X size={20} />
            </button>
        </div>
    );
};

export default SuccessMessage;
