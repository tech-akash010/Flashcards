import { useState, useEffect, useCallback } from 'react';
import Flashcard from './Flashcard';
import {
    ShuffleIcon,
    RefreshIcon,
    ChevronLeftIcon,
    ChevronRightIcon,
    CheckIcon,
    XIcon,
    LayersIcon
} from './Icons';

function StudyArea({ deck, onMarkKnown, onMarkPractice, onResetStats }) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isFlipped, setIsFlipped] = useState(false);
    const [isShuffled, setIsShuffled] = useState(false);
    const [shuffledCards, setShuffledCards] = useState([]);

    const cards = isShuffled ? shuffledCards : deck.cards;
    const currentCard = cards[currentIndex] || null;

    // Reset state when deck changes
    useEffect(() => {
        setCurrentIndex(0);
        setIsFlipped(false);
        setIsShuffled(false);
        setShuffledCards([]);
    }, [deck.id]);

    // Handle shuffle
    const shuffleCards = useCallback(() => {
        const shuffled = [...deck.cards].sort(() => Math.random() - 0.5);
        setShuffledCards(shuffled);
        setCurrentIndex(0);
        setIsFlipped(false);
    }, [deck.cards]);

    const toggleShuffle = () => {
        if (isShuffled) {
            setIsShuffled(false);
            setCurrentIndex(0);
            setIsFlipped(false);
        } else {
            shuffleCards();
            setIsShuffled(true);
        }
    };

    // Navigation - always reset flip state
    const goToNext = () => {
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev + 1) % cards.length);
    };

    const goToPrev = () => {
        setIsFlipped(false);
        setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
    };

    // Flip card
    const flipCard = () => {
        setIsFlipped((prev) => !prev);
    };

    // Feedback handlers
    const handleKnown = () => {
        onMarkKnown();
        goToNext();
    };

    const handlePractice = () => {
        onMarkPractice();
        goToNext();
    };

    // Empty deck state
    if (deck.cards.length === 0) {
        return (
            <div className="study-area fade-in">
                <div className="empty-state">
                    <div className="empty-state-icon">
                        <LayersIcon size={64} />
                    </div>
                    <h2 className="empty-state-title">No Cards Yet</h2>
                    <p className="empty-state-text">
                        Switch to Edit mode to add your first flashcard to this deck
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="study-area slide-up">
            {/* Header */}
            <div className="study-header">
                <h1 className="study-deck-name">{deck.name}</h1>
                <div className="study-controls">
                    <button
                        className={`control-btn ${isShuffled ? 'active' : ''}`}
                        onClick={toggleShuffle}
                        title="Toggle shuffle"
                    >
                        <ShuffleIcon size={16} /> {isShuffled ? 'Shuffled' : 'Shuffle'}
                    </button>
                    <button
                        className="control-btn"
                        onClick={onResetStats}
                        title="Reset progress"
                    >
                        <RefreshIcon size={16} /> Reset
                    </button>
                </div>
            </div>

            {/* Flashcard */}
            <Flashcard
                card={currentCard}
                isFlipped={isFlipped}
                onFlip={flipCard}
            />

            {/* Navigation */}
            <div className="navigation">
                <button
                    className="nav-btn"
                    onClick={goToPrev}
                    title="Previous card"
                >
                    <ChevronLeftIcon size={24} />
                </button>
                <div className="card-counter">
                    {currentIndex + 1} <span>/ {cards.length}</span>
                </div>
                <button
                    className="nav-btn"
                    onClick={goToNext}
                    title="Next card"
                >
                    <ChevronRightIcon size={24} />
                </button>
            </div>

            {/* Feedback buttons */}
            <div className="feedback-buttons">
                <button className="feedback-btn know" onClick={handleKnown}>
                    <CheckIcon size={18} /> I Know This
                </button>
                <button className="feedback-btn practice" onClick={handlePractice}>
                    <XIcon size={18} /> Needs Practice
                </button>
            </div>

            {/* Progress stats */}
            <div className="progress-stats">
                <div className="stat-item reviewed">
                    <div className="stat-value">{deck.stats.reviewed}</div>
                    <div className="stat-label">Reviewed</div>
                </div>
                <div className="stat-item known">
                    <div className="stat-value">{deck.stats.known}</div>
                    <div className="stat-label">Known</div>
                </div>
                <div className="stat-item practice">
                    <div className="stat-value">{deck.stats.needsPractice}</div>
                    <div className="stat-label">Needs Practice</div>
                </div>
            </div>
        </div>
    );
}

export default StudyArea;
