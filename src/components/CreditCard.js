import React, { useState } from 'react';

export default function CreditCard() {
  const [cardNumber, setCardNumber] = useState('');
  const [nameOnCard, setNameOnCard] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [message, setMessage] = useState('');

  // Format card number as 1234 5678 9012 3456
  const formatCardNumber = (value) => {
    const digits = value.replace(/\D/g, '').slice(0, 16);
    return digits.match(/.{1,4}/g)?.join(' ') || '';
  };

  const handleSave = (e) => {
    e.preventDefault();
    const formatted = formatCardNumber(cardNumber);

    if (!/^\d{4} \d{4} \d{4} \d{4}$/.test(formatted)) {
      setMessage('Card number must be in format 1234 5678 9012 3456');
      return;
    }

    const cardData = { cardNumber: formatted, nameOnCard, expiry, cvv };
    localStorage.setItem('credit_card_info', JSON.stringify(cardData));
    setMessage('Card saved successfully!');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2>Checkout</h2>
      <form onSubmit={handleSave}>
        <label>
          Card Number:
          <input
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(formatCardNumber(e.target.value))}
            placeholder="1234 5678 9012 3456"
          />
        </label>
        <br />
        <label>
          Name on Card:
          <input
            type="text"
            value={nameOnCard}
            onChange={(e) => setNameOnCard(e.target.value)}
          />
        </label>
        <br />
        <label>
          Expiry (MM/YY):
          <input
            type="text"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            placeholder="MM/YY"
          />
        </label>
        <br />
        <label>
          CVV:
          <input
            type="password"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            placeholder="123"
          />
        </label>
        <br />
        <button type="submit">Save Card</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
}