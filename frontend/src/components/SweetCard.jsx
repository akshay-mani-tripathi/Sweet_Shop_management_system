// SweetCard component displays information about a single sweet
const SweetCard = ({ sweet, onPurchase, showPurchase }) => {
  return (
    <div className="card">
      <h3>{sweet.name}</h3>
      <p>Category: {sweet.category}</p>
      <p>Price: ₹{sweet.price}</p>
      <p>Available: {sweet.quantity}</p>

      {/* Show purchase button only if showPurchase is true */}
      {showPurchase && (
        <button
          disabled={sweet.quantity === 0} // Disable button if out of stock
          onClick={() => onPurchase(sweet._id)} // Call onPurchase with sweet ID
        >
          Purchase
        </button>
      )}
    </div>
  );
};

export default SweetCard;
