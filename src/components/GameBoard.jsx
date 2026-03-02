import React from 'react';
import { useGameLogic } from '../hooks/useGameLogic';
import { Card } from './Card';
import { PlayerPanel } from './PlayerPanel';
import { Timer } from './Timer';
import { MateTimer } from './MateTimer';

export const GameBoard = () => {
    const {
        players,
        currentCrisis,
        phase,
        timer,
        currentSpeakerIndex,
        turnStatus,
        nextRound,
        startRound,
        skipTurn,
        vote
    } = useGameLogic();

    if (phase === 'setup') {
        return <div className="loading-screen">Cargando Juego...</div>;
    }

    const currentSpeaker = players[currentSpeakerIndex];

    return (
        <div className="game-board-container">
            <header className="game-header">
                <div>
                    <h1 className="game-title">3 Millones de...</h1>
                    {phase === 'debate' && (
                        <div className="current-turn">
                            {turnStatus === 'reading' ? (
                                <span>LEER LA CRISIS</span>
                            ) : turnStatus === 'preparing' ? (
                                <span className="scrolling-text">PREPARANDO: {currentSpeaker?.name}</span>
                            ) : (
                                <span>HABLANDO: <strong>{currentSpeaker?.name}</strong></span>
                            )}
                        </div>
                    )}
                </div>

                <div className="phase-indicator">
                    {phase === 'debate'
                        ? (turnStatus === 'reading' ? '📖 LECTURA' : (turnStatus === 'preparing' ? '⏳ PREPARACIÓN' : '🗣️ DEBATE'))
                        : '🗳️ VOTACIÓN'}
                </div>

                {/* Overlay for Preparation Phase */}
                {phase === 'debate' && turnStatus === 'preparing' && (
                    <div className="prep-overlay">
                        <div className="mate-large">
                            <MateTimer time={timer} maxTime={15} />
                        </div>
                        <div className="prep-text">
                            TURNO DE: <br />
                            <span style={{ color: '#fff', fontSize: '3rem' }}>{currentSpeaker?.name}</span>
                        </div>
                        <button onClick={skipTurn} className="btn-start-now">
                            ¡Empezar ya!
                        </button>
                    </div>
                )}

                {phase === 'debate' && turnStatus === 'speaking' && (
                    <div className="timer-container">
                        <div className="timer-wrapper">
                            <Timer time={timer} />
                        </div>
                        <button onClick={skipTurn} className="btn-skip">Terminar Turno</button>
                    </div>
                )}

                {phase === 'debate' && turnStatus === 'reading' && (
                    <div className="timer-container">
                        <button onClick={startRound} className="btn-start-round">
                            ¡Iniciar Debate!
                        </button>
                    </div>
                )}
            </header>

            <main className="game-main">
                {/* Crisis Area */}
                <section className="crisis-section">
                    <h2>⚠️ Crisis en Curso</h2>
                    {currentCrisis ? (
                        <Card card={currentCrisis} type="crisis" />
                    ) : (
                        <div className="no-card">Sin Crisis Activa</div>
                    )}
                </section>

                {/* Players Area */}
                <section className="players-section">
                    {players.map(player => (

                        <PlayerPanel
                            key={player.id}
                            player={player}
                            isSpeaker={phase === 'debate' && turnStatus !== 'reading' && currentSpeaker?.id === player.id}
                            isPreparing={turnStatus === 'preparing'}
                            canVote={phase === 'voting'}
                            onVote={() => vote(player.id)}
                        />
                    ))}
                </section>
            </main>

            <footer className="game-footer">
                <div className="controls">
                    <button onClick={nextRound} className="btn-next">
                        Siguiente Ronda (Nueva Crisis)
                    </button>
                </div>
                <p className="copyright">© 2026 - 3 Millones de...</p>
            </footer>
        </div>
    );
};
