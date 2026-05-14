import './NationCard.css';

function NationCard({ nation, isLoggedIn, onRequireLogin, onOpenPopup}) {
    const memberPrice = nation.price * 0.9;

    return (
        <div className="product-card">
            <div className="img-box" onClick={() => onOpenPopup(nation)}>
                <img src={nation.imgUrl} alt={nation.name} className='product-img' />
                <div className="hover-overlay">자세히 보기</div>
            </div>

            <div className="info-box">
                <p className="product-name">{nation.name}</p>
                <div className="price-area">
                    {isLoggedIn ? (
                        <>
                            <span className="original-price strike">{nation.price.toLocaleString()}원</span>
                            <span className="member-price">
                                <span className="sale-tag">10%</span>
                                {memberPrice.toLocaleString()}원
                            </span>
                        </>
                    ) : (
                        <>
                            <span className="original-price">{nation.price.toLocaleString()}원</span>
                            <button className="secret-sale-btn" onClick={onRequireLogin}>회원 특가 🔐</button>
                        </>
                    )}
                </div>
            </div>

        </div>
    )
}

export default NationCard;