import { useEffect, useState } from 'react';

export function ContactForm() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 60000); // Відкриється через 1 хвилину

    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
      backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 1000
    }}>
      <div style={{ background: '#fff', color: '#000', padding: '20px', borderRadius: '8px', width: '320px' }}>
        <button onClick={() => setIsOpen(false)} style={{ float: 'right', cursor: 'pointer' }}>Закрити</button>
        <h3>Зворотний зв'язок</h3>
        
        <form action="https://formspree.io/f/mvkajjgz" method="POST" style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input type="text" name="name" placeholder="Ім'я" required />
          <input type="email" name="email" placeholder="Email" required />
          <input type="tel" name="phone" placeholder="Телефон" required />
          <textarea name="message" placeholder="Повідомлення" rows="4" required />
          <button type="submit">Надіслати</button>
        </form>
      </div>
    </div>
  );
}