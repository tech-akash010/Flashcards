import { useState } from 'react';
import { FolderIcon, EditIcon, TrashIcon } from './Icons';

function DeckPanel({
    decks,
    currentDeckId,
    onSelectDeck,
    onCreateDeck,
    onRenameDeck,
    onDeleteDeck,
}) {
    const [newDeckName, setNewDeckName] = useState('');
    const [editingDeckId, setEditingDeckId] = useState(null);
    const [editName, setEditName] = useState('');

    const deckList = Object.values(decks);

    const handleCreate = (e) => {
        e.preventDefault();
        if (newDeckName.trim()) {
            onCreateDeck(newDeckName);
            setNewDeckName('');
        }
    };

    const handleStartEdit = (e, deck) => {
        e.stopPropagation();
        setEditingDeckId(deck.id);
        setEditName(deck.name);
    };

    const handleSaveEdit = (e) => {
        e.preventDefault();
        if (editName.trim()) {
            onRenameDeck(editingDeckId, editName);
        }
        setEditingDeckId(null);
        setEditName('');
    };

    const handleDelete = (e, deckId) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this deck? This action cannot be undone.')) {
            onDeleteDeck(deckId);
        }
    };

    return (
        <div className="deck-panel">
            <div className="deck-panel-header">
                <h2 className="deck-panel-title">
                    <FolderIcon size={18} /> Your Decks
                </h2>
                <form className="deck-create" onSubmit={handleCreate}>
                    <input
                        type="text"
                        className="deck-create-input"
                        placeholder="New deck name..."
                        value={newDeckName}
                        onChange={(e) => setNewDeckName(e.target.value)}
                    />
                    <button type="submit" className="deck-create-btn">
                        + Add
                    </button>
                </form>
            </div>

            <div className="deck-list">
                {deckList.length === 0 ? (
                    <div className="empty-decks">
                        <div className="empty-decks-icon">
                            <FolderIcon size={48} />
                        </div>
                        <p>No decks yet. Create one!</p>
                    </div>
                ) : (
                    deckList.map((deck) => (
                        <div
                            key={deck.id}
                            className={`deck-item ${currentDeckId === deck.id ? 'active' : ''}`}
                            onClick={() => onSelectDeck(deck.id)}
                        >
                            <div className="deck-item-icon">
                                {deck.name.charAt(0).toUpperCase()}
                            </div>
                            <div className="deck-item-info">
                                {editingDeckId === deck.id ? (
                                    <form onSubmit={handleSaveEdit} onClick={(e) => e.stopPropagation()}>
                                        <input
                                            type="text"
                                            className="form-input"
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            onBlur={handleSaveEdit}
                                            autoFocus
                                            style={{ padding: '4px 8px', fontSize: '14px' }}
                                        />
                                    </form>
                                ) : (
                                    <>
                                        <div className="deck-item-name">{deck.name}</div>
                                        <div className="deck-item-count">
                                            {deck.cards.length} card{deck.cards.length !== 1 ? 's' : ''}
                                        </div>
                                    </>
                                )}
                            </div>
                            {!editingDeckId && (
                                <div className="deck-item-actions">
                                    <button
                                        className="deck-action-btn"
                                        onClick={(e) => handleStartEdit(e, deck)}
                                        title="Rename deck"
                                    >
                                        <EditIcon size={14} />
                                    </button>
                                    <button
                                        className="deck-action-btn delete"
                                        onClick={(e) => handleDelete(e, deck.id)}
                                        title="Delete deck"
                                    >
                                        <TrashIcon size={14} />
                                    </button>
                                </div>
                            )}
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}

export default DeckPanel;
