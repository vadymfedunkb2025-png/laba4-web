import { useEffect, useState } from 'react';

export function Reviews() {
  const [comments, setComments] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/posts/22/comments')
      .then((res) => res.json())
      .then((data) => setComments(data))
      .catch((err) => console.error('Помилка отримання відгуків:', err));
  }, []);

  return (
    <section>
      <h2>Відгуки попередніх роботодавців</h2>
      <div>
        {comments.map((comment) => (
          <div key={comment.id} style={{ border: '1px solid #ddd', padding: '10px', margin: '10px 0' }}>
            <h4>{comment.name}</h4>
            <small>{comment.email}</small>
            <p>{comment.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}