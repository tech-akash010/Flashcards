import { useState, useEffect, useRef } from 'react';
import {
    PlusIcon,
    EditIcon,
    TrashIcon,
    ImageIcon,
    CloseIcon,
    ListIcon
} from './Icons';

function CardEditor({
    deck,
    editingCard,
    onEditCard,
    onAddCard,
    onUpdateCard,
    onDeleteCard,
    onClose,
}) {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [image, setImage] = useState(null);
    const fileInputRef = useRef(null);

    // Reset form when editing card changes
    useEffect(() => {
        if (editingCard) {
            setQuestion(editingCard.question || '');
            setAnswer(editingCard.answer || '');
            setImage(editingCard.image || null);
        } else {
            setQuestion('');
            setAnswer('');
            setImage(null);
        }
    }, [editingCard]);

    const handleImageUpload = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                alert('Please upload an image file');
                return;
            }

            // Validate file size (max 5MB)
            if (file.size > 5 * 1024 * 1024) {
                alert('Image size should be less than 5MB');
                return;
            }

            const reader = new FileReader();
            reader.onload = (event) => {
                setImage(event.target.result);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveImage = () => {
        setImage(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!question.trim()) {
            alert('Please enter a question');
            return;
        }

        if (!answer.trim()) {
            alert('Please enter an answer');
            return;
        }

        const cardData = {
            question: question.trim(),
            answer: answer.trim(),
            image: image,
        };

        if (editingCard) {
            onUpdateCard(editingCard.id, cardData);
        } else {
            onAddCard(cardData);
        }

        // Reset form
        setQuestion('');
        setAnswer('');
        setImage(null);
        onEditCard(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleCancel = () => {
        setQuestion('');
        setAnswer('');
        setImage(null);
        onEditCard(null);

        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleDelete = (cardId) => {
        if (window.confirm('Are you sure you want to delete this card?')) {
            onDeleteCard(cardId);
        }
    };

    return (
        <div className="card-editor-container slide-up" style={{ width: '100%', maxWidth: '600px' }}>
            {/* Card Form */}
            <div className="card-editor">
                <div className="editor-header">
                    <h2 className="editor-title">
                        {editingCard ? (
                            <><EditIcon size={18} /> Edit Card</>
                        ) : (
                            <><PlusIcon size={18} /> Add New Card</>
                        )}
                    </h2>
                    {editingCard && (
                        <button className="editor-close-btn" onClick={handleCancel}>
                            <CloseIcon size={14} />
                        </button>
                    )}
                </div>

                <form className="editor-body" onSubmit={handleSubmit}>
                    {/* Question */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="question">
                            Question (Front Side)
                        </label>
                        <input
                            type="text"
                            id="question"
                            className="form-input"
                            placeholder="Enter your question..."
                            value={question}
                            onChange={(e) => setQuestion(e.target.value)}
                        />
                    </div>

                    {/* Answer */}
                    <div className="form-group">
                        <label className="form-label" htmlFor="answer">
                            Answer (Back Side)
                        </label>
                        <textarea
                            id="answer"
                            className="form-input form-textarea"
                            placeholder="Enter the answer..."
                            value={answer}
                            onChange={(e) => setAnswer(e.target.value)}
                        />
                    </div>

                    {/* Image Upload */}
                    <div className="form-group">
                        <label className="form-label">
                            Image (Optional)
                        </label>
                        {image ? (
                            <div className="image-preview">
                                <img src={image} alt="Preview" />
                                <button
                                    type="button"
                                    className="image-remove-btn"
                                    onClick={handleRemoveImage}
                                >
                                    <CloseIcon size={12} />
                                </button>
                            </div>
                        ) : (
                            <label className="image-upload">
                                <div className="image-upload-icon">
                                    <ImageIcon size={40} />
                                </div>
                                <div className="image-upload-text">
                                    Click to upload an image (max 5MB)
                                </div>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleImageUpload}
                                    ref={fileInputRef}
                                />
                            </label>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="editor-actions">
                        {editingCard && (
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>
                        )}
                        <button type="submit" className="btn btn-primary">
                            {editingCard ? 'Update Card' : 'Add Card'}
                        </button>
                    </div>
                </form>
            </div>

            {/* Cards List */}
            <div className="cards-list">
                <div className="cards-list-header">
                    <h3 className="cards-list-title">
                        <ListIcon size={18} /> Cards in Deck ({deck.cards.length})
                    </h3>
                </div>

                {deck.cards.length === 0 ? (
                    <div className="empty-state" style={{ padding: '2rem' }}>
                        <p className="empty-state-text">
                            No cards yet. Add your first card above!
                        </p>
                    </div>
                ) : (
                    <div className="cards-list-body">
                        {deck.cards.map((card, index) => (
                            <div key={card.id} className="card-list-item">
                                <div className="card-list-number">{index + 1}</div>
                                <div className="card-list-text" title={card.question}>
                                    {card.question}
                                </div>
                                <div className="card-list-actions">
                                    <button
                                        className="deck-action-btn"
                                        onClick={() => onEditCard(card)}
                                        title="Edit card"
                                    >
                                        <EditIcon size={14} />
                                    </button>
                                    <button
                                        className="deck-action-btn delete"
                                        onClick={() => handleDelete(card.id)}
                                        title="Delete card"
                                    >
                                        <TrashIcon size={14} />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

export default CardEditor;
