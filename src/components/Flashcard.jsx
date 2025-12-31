import { RotateIcon } from './Icons';

function Flashcard({ card, isFlipped, onFlip }) {
    if (!card) return null;

    const hasImage = card.image && card.image.trim() !== '';

    return (
        <div className="flashcard-container" onClick={onFlip}>
            <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
                {/* Front - Question */}
                <div className="flashcard-face flashcard-front">
                    <span className="flashcard-label">Question</span>
                    <div className="flashcard-content">
                        <p className="flashcard-question">{card.question}</p>
                    </div>
                    <div className="flashcard-hint">
                        <RotateIcon size={14} /> Tap to flip
                    </div>
                </div>

                {/* Back - Answer */}
                <div className="flashcard-face flashcard-back">
                    <span className="flashcard-label">Answer</span>
                    <div className="flashcard-content">
                        {hasImage && (
                            <div className="flashcard-image-container">
                                <img
                                    src={card.image}
                                    alt="Answer illustration"
                                    className="flashcard-image"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                    }}
                                />
                            </div>
                        )}
                        <p className={`flashcard-answer ${!hasImage ? 'centered' : ''}`}>
                            {card.answer}
                        </p>
                    </div>
                    <div className="flashcard-hint">
                        <RotateIcon size={14} /> Tap to flip back
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Flashcard;
