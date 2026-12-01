import { useEffect, useState } from 'react';

export function Footer() {
  const [info, setInfo] = useState(null);

  useEffect(() => {
    const sysData = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
    };
    localStorage.setItem('reactSysInfo', JSON.stringify(sysData));
    
    const stored = JSON.parse(localStorage.getItem('reactSysInfo'));
    setInfo(stored);
  }, []);

  return (
    <footer style={{ marginTop: '2rem', padding: '1rem', borderTop: '1px solid #ccc' }}>
      {info ? (
        <p>Платформа: {info.platform} | UserAgent: {info.userAgent}</p>
      ) : (
        <p>Завантаження системної інформації...</p>
      )}
    </footer>
  );
}