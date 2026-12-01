import { useEffect, useState } from 'react';
import { Reviews } from './Reviews';
import { ContactForm } from './ContactForm';
import { Footer } from './Footer';
import './App.css'; // Переконайтеся, що тут є стилі для .dark

function App() {
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const hours = new Date().getHours();
    if (hours >= 7 && hours < 21) {
      setTheme('light');
    } else {
      setTheme('dark');
    }
  }, []);

  // Застосування класу до body при зміні теми
  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`app-container ${theme}`}>
      <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem' }}>
        <h1>Моє резюме</h1>
        <button onClick={toggleTheme}>
          Перемкнути на {theme === 'light' ? 'нічну' : 'денну'} тему
        </button>
      </header>

      <main style={{ padding: '1rem' }}>
        {/* Ваш основний контент резюме */}
        <Reviews />
      </main>

      <ContactForm />
      <Footer />
    </div>
  );
}

export default App;