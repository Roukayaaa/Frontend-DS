import React, { useState } from 'react';
import './ChatBot.css';

export const ChatBot = () => {
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Bonjour ! Je suis ton assistant. Pose-moi une question !' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    // Message utilisateur
    setMessages(prev => [...prev, { from: 'user', text: input }]);

    // Réponse automatique simple
    let botReply = 'Je ne comprends pas, peux-tu reformuler ?';
    const text = input.toLowerCase();
    if (text.includes('bonjour')) botReply = 'Bonjour ! Comment ça va ?';
    else if (text.includes('aide')) botReply = 'Je peux t’aider avec ton site !';
    else if (text.includes('merci')) botReply = 'Avec plaisir ! 😃';

    // Ajouter la réponse après un petit délai
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'bot', text: botReply }]);
    }, 500);

    setInput('');
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <div className="chatbot-container">
      <h3>ChatBot</h3>
      <div className="chat-window">
        {messages.map((msg, idx) => (
          <div key={idx} className={msg.from === 'bot' ? 'bot-msg' : 'user-msg'}>
            {msg.text}
          </div>
        ))}
      </div>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Écrire un message..."
      />
      <button onClick={handleSend}>Envoyer</button>
    </div>
  );
};
