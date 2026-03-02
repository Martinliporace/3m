import React from 'react';
import { Card } from './Card';

export const PlayerPanel = ({ player, canVote, onVote, isSpeaker, isPreparing }) => {
    return (
        <div className={`player-panel player-${player.id} ${isSpeaker ? (isPreparing ? 'preparing' : 'active-speaker') : ''}`}>
            <div className="player-header">
                <h3 className="player-name">{player.name}</h3>
                <div className="player-stats">
                    <span className="ph-points">💨 {player.ph} PH</span>
                </div>
            </div>

            <div className="player-chapa">
                <h4>Chapa Actual:</h4>
                {player.chapa ? (
                    <Card card={player.chapa} type="chapa" />
                ) : (
                    <div className="empty-slot">Sin Chapa</div>
                )}
            </div>

            <div className="player-actions">
                <button
                    className="btn-power"
                    onClick={() => console.log('Poder lanzado')}
                >
                    ⚡ Lanzar Poder
                </button>
                <button
                    onClick={onVote}
                    disabled={!canVote}
                    className={`btn-vote ${canVote ? 'active' : ''}`}
                >
                    {canVote ? '¡Votar!' : 'Esperando...'}
                </button>
            </div>
        </div>
    );
};
