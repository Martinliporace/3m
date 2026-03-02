import { useState, useEffect } from 'react';
import cardsData from '../data/cards.json';

const PH_INITIAL = 5;
const PLAYERS_INITIAL = [
    { id: 1, name: 'Jugador 1', chapa: null, ph: PH_INITIAL, hand: [] },
    { id: 2, name: 'Jugador 2', chapa: null, ph: PH_INITIAL, hand: [] },
    { id: 3, name: 'Jugador 3', chapa: null, ph: PH_INITIAL, hand: [] },
];

export function useGameLogic() {
    const [players, setPlayers] = useState(PLAYERS_INITIAL);
    const [crisisDeck, setCrisisDeck] = useState([]);
    const [currentCrisis, setCurrentCrisis] = useState(null);
    const [phase, setPhase] = useState('setup'); // setup, debate, voting
    const [timer, setTimer] = useState(0);
    const [currentSpeakerIndex, setCurrentSpeakerIndex] = useState(0);
    const [turnStatus, setTurnStatus] = useState('preparing'); // reading, preparing, speaking

    // Initialize game
    useEffect(() => {
        if (phase === 'setup' && crisisDeck.length === 0) {
            const newCrisisDeck = [...cardsData.mazos.crisis].sort(() => Math.random() - 0.5);
            const chapaDeck = [...cardsData.mazos.chapas].sort(() => Math.random() - 0.5);

            const newPlayers = players.map(p => ({
                ...p,
                chapa: chapaDeck.pop()
            }));

            setPlayers(newPlayers);
            setCrisisDeck(newCrisisDeck);

            const firstCrisis = newCrisisDeck.pop();
            setCurrentCrisis(firstCrisis);
            setPhase('debate');
            setCurrentSpeakerIndex(0);
            setTurnStatus('reading'); // Start with reading
            setTimer(0);
        }
    }, []);

    // Timer logic
    useEffect(() => {
        let interval;
        if (phase === 'debate' && timer > 0 && turnStatus !== 'reading') {
            interval = setInterval(() => setTimer(t => t - 1), 1000);
        } else if (timer === 0 && phase === 'debate' && turnStatus !== 'reading') {
            if (turnStatus === 'preparing') {
                // Prep over, start speaking
                setTurnStatus('speaking');
                setTimer(60);
            } else if (turnStatus === 'speaking') {
                // Speaking over, checking next
                if (currentSpeakerIndex < players.length - 1) {
                    setCurrentSpeakerIndex(prev => prev + 1);
                    setTurnStatus('preparing');
                    setTimer(15);
                } else {
                    setPhase('voting');
                }
            }
        }
        return () => clearInterval(interval);
    }, [timer, phase, turnStatus, currentSpeakerIndex, players.length]);

    const startRound = () => {
        setTurnStatus('preparing');
        setTimer(15);
    };

    const nextRound = () => {
        if (crisisDeck.length === 0) {
            alert("Fin del Juego! No hay más crisis.");
            return;
        }
        const nextCrisis = crisisDeck.pop();
        setCurrentCrisis(nextCrisis);
        setPhase('debate');
        setCurrentSpeakerIndex(0);
        setTurnStatus('reading'); // Start reading
        setTimer(0);
        setCrisisDeck([...crisisDeck]);
    };

    const skipTurn = () => {
        setTimer(0);
    };

    const vote = (playerId) => {
        if (phase !== 'voting') return;
        setPlayers(prevPlayers => prevPlayers.map(p =>
            p.id === playerId ? { ...p, ph: p.ph + 1 } : p
        ));
    };

    return {
        players,
        currentCrisis,
        phase,
        timer,
        currentSpeakerIndex,
        turnStatus,
        nextRound,
        startRound,
        skipTurn,
        vote,
    };
}
