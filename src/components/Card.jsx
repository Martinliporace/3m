export const Card = ({ card, type = 'crisis' }) => {
    if (!card) return null;

    return (
        <div className={`card ${type}-card`}>
            <h3 className="card-title">{card.titulo}</h3>
            <div className="card-content">
                <p>{card.descripcion || card.poder || card.efecto}</p>

                {type === 'crisis' && card.cat && (
                    <span className="badge category-badge">{card.cat}</span>
                )}
            </div>

            <div className="card-image-container">
                {/* Placeholder logic for images */}
                <img
                    src={`/images/${card.id}.png`}
                    alt={card.titulo}
                    className="card-img"
                    onError={(e) => {
                        e.currentTarget.style.display = 'none'; // Hide if fails
                    }}
                />
            </div>
        </div>
    );
};
