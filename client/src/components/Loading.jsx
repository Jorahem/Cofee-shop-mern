import './Loading.css';

const Loading = () => {
    return (
        <div className="loading-container">
            <div className="coffee-cup">
                <div className="cup"></div>
                <div className="steam steam1"></div>
                <div className="steam steam2"></div>
                <div className="steam steam3"></div>
            </div>
            <p className="loading-text">Brewing your experience...</p>
        </div>
    );
};

export default Loading;
