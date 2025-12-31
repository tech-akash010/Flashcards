import { useState, useEffect, useCallback } from 'react';
import DeckPanel from './components/DeckPanel';
import StudyArea from './components/StudyArea';
import CardEditor from './components/CardEditor';
import { BookIcon, EditIcon, LayersIcon } from './components/Icons';
import './App.css';

// LocalStorage keys
const STORAGE_KEYS = {
  DECKS: 'flashcard_decks',
  CURRENT_DECK: 'flashcard_current_deck',
};

// Default sample data
const getDefaultDecks = () => ({
  'sample-deck': {
    id: 'sample-deck',
    name: 'Sample Deck',
    cards: [
      {
        id: 'card-1',
        question: 'What is the capital of France?',
        answer: 'Paris is the capital and largest city of France, located on the Seine River.',
        image: null,
      },
      {
        id: 'card-2',
        question: 'What is photosynthesis?',
        answer: 'Photosynthesis is the process by which plants convert sunlight, water, and carbon dioxide into glucose and oxygen.',
        image: null,
      },
    ],
    stats: {
      reviewed: 0,
      known: 0,
      needsPractice: 0,
    },
  },
});

function App() {
  // State management
  const [decks, setDecks] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.DECKS);
      return saved ? JSON.parse(saved) : getDefaultDecks();
    } catch {
      return getDefaultDecks();
    }
  });

  const [currentDeckId, setCurrentDeckId] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_DECK);
    return saved || 'sample-deck';
  });

  const [view, setView] = useState('study'); // 'study' or 'edit'
  const [editingCard, setEditingCard] = useState(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.DECKS, JSON.stringify(decks));
    } catch (e) {
      console.error('Error saving decks:', e);
    }
  }, [decks]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.CURRENT_DECK, currentDeckId);
    } catch (e) {
      console.error('Error saving current deck:', e);
    }
  }, [currentDeckId]);

  // Current deck helper
  const currentDeck = decks[currentDeckId] || null;

  // Deck operations
  const createDeck = useCallback((name) => {
    const id = `deck-${Date.now()}`;
    setDecks(prev => ({
      ...prev,
      [id]: {
        id,
        name: name.trim(),
        cards: [],
        stats: { reviewed: 0, known: 0, needsPractice: 0 },
      },
    }));
    setCurrentDeckId(id);
  }, []);

  const renameDeck = useCallback((deckId, newName) => {
    setDecks(prev => ({
      ...prev,
      [deckId]: {
        ...prev[deckId],
        name: newName.trim(),
      },
    }));
  }, []);

  const deleteDeck = useCallback((deckId) => {
    setDecks(prev => {
      const newDecks = { ...prev };
      delete newDecks[deckId];
      return newDecks;
    });

    if (currentDeckId === deckId) {
      const remainingIds = Object.keys(decks).filter(id => id !== deckId);
      setCurrentDeckId(remainingIds[0] || null);
    }
  }, [currentDeckId, decks]);

  // Card operations
  const addCard = useCallback((deckId, card) => {
    const cardId = `card-${Date.now()}`;
    setDecks(prev => ({
      ...prev,
      [deckId]: {
        ...prev[deckId],
        cards: [
          ...prev[deckId].cards,
          { ...card, id: cardId },
        ],
      },
    }));
  }, []);

  const updateCard = useCallback((deckId, cardId, updates) => {
    setDecks(prev => ({
      ...prev,
      [deckId]: {
        ...prev[deckId],
        cards: prev[deckId].cards.map(card =>
          card.id === cardId ? { ...card, ...updates } : card
        ),
      },
    }));
  }, []);

  const deleteCard = useCallback((deckId, cardId) => {
    setDecks(prev => ({
      ...prev,
      [deckId]: {
        ...prev[deckId],
        cards: prev[deckId].cards.filter(card => card.id !== cardId),
      },
    }));
  }, []);

  // Stats operations
  const updateStats = useCallback((deckId, statType) => {
    setDecks(prev => ({
      ...prev,
      [deckId]: {
        ...prev[deckId],
        stats: {
          ...prev[deckId].stats,
          reviewed: prev[deckId].stats.reviewed + 1,
          [statType]: prev[deckId].stats[statType] + 1,
        },
      },
    }));
  }, []);

  const resetStats = useCallback((deckId) => {
    setDecks(prev => ({
      ...prev,
      [deckId]: {
        ...prev[deckId],
        stats: { reviewed: 0, known: 0, needsPractice: 0 },
      },
    }));
  }, []);

  // Handle deck change with stats reset
  const handleDeckChange = useCallback((deckId) => {
    setCurrentDeckId(deckId);
    // Stats persist - only reset when explicitly requested
  }, []);

  return (
    <div className="app">
      <header className="app-header">
        <div className="app-header-content">
          <div className="app-logo">
            <svg className="app-logo-icon" viewBox="0 0 100 100">
              <defs>
                <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#667eea" />
                  <stop offset="100%" stopColor="#764ba2" />
                </linearGradient>
              </defs>
              <rect x="10" y="20" width="60" height="70" rx="8" fill="#e0e7ff" transform="rotate(-10 40 55)" />
              <rect x="20" y="15" width="60" height="70" rx="8" fill="#c7d2fe" transform="rotate(-5 50 50)" />
              <rect x="30" y="10" width="60" height="70" rx="8" fill="url(#logoGrad)" />
              <text x="60" y="52" fontFamily="Inter, sans-serif" fontSize="24" fontWeight="bold" fill="white" textAnchor="middle">?</text>
            </svg>
            <span className="app-logo-text">Flashcard Tool</span>
          </div>

          {currentDeck && (
            <div className="view-toggle">
              <button
                className={`view-toggle-btn ${view === 'study' ? 'active' : ''}`}
                onClick={() => { setView('study'); setEditingCard(null); }}
              >
                <BookIcon size={16} /> Study
              </button>
              <button
                className={`view-toggle-btn ${view === 'edit' ? 'active' : ''}`}
                onClick={() => setView('edit')}
              >
                <EditIcon size={16} /> Edit Cards
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="app-main">
        <div className="app-container">
          <aside className="sidebar">
            <DeckPanel
              decks={decks}
              currentDeckId={currentDeckId}
              onSelectDeck={handleDeckChange}
              onCreateDeck={createDeck}
              onRenameDeck={renameDeck}
              onDeleteDeck={deleteDeck}
            />
          </aside>

          <div className="main-content">
            {!currentDeck ? (
              <div className="empty-state fade-in">
                <div className="empty-state-icon">
                  <LayersIcon size={64} />
                </div>
                <h2 className="empty-state-title">No Deck Selected</h2>
                <p className="empty-state-text">
                  Create a new deck or select an existing one to start studying
                </p>
              </div>
            ) : view === 'study' ? (
              <StudyArea
                deck={currentDeck}
                onMarkKnown={() => updateStats(currentDeckId, 'known')}
                onMarkPractice={() => updateStats(currentDeckId, 'needsPractice')}
                onResetStats={() => resetStats(currentDeckId)}
              />
            ) : (
              <CardEditor
                deck={currentDeck}
                editingCard={editingCard}
                onEditCard={setEditingCard}
                onAddCard={(card) => addCard(currentDeckId, card)}
                onUpdateCard={(cardId, updates) => updateCard(currentDeckId, cardId, updates)}
                onDeleteCard={(cardId) => deleteCard(currentDeckId, cardId)}
                onClose={() => setEditingCard(null)}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
