import { useEffect, useState } from 'react';

export default function Comments() {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Зберігаємо системну інформацію в localStorage
    const systemData = {
      userAgent: navigator.userAgent,
      platform: navigator.platform,
      language: navigator.language,
      cookiesEnabled: navigator.cookieEnabled,
    };
    localStorage.setItem('systemInfo', JSON.stringify(systemData));
    console.log('Дані успішно збережено у localStorage!');

    // Завантаження коментарів (варіант 12)
    const variantId = 12;
    const url = `https://jsonplaceholder.typicode.com/posts/${variantId}/comments`;

    fetch(url)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Помилка при отриманні даних');
        }
        return response.json();
      })
      .then((data) => {
        setComments(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Помилка при отриманні даних:', err);
        setError('Не вдалося завантажити відгуки.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Завантаження відгуків...</p>;
  }

  if (error) {
    return <p style={{ color: 'red' }}>{error}</p>;
  }

  return (
    <section style={{ marginTop: '40px' }}>
      <h2>Відгуки попередніх роботодавців</h2>

      {comments.map((comment) => (
        <div
          key={comment.id}
          style={{
            border: '1px solid #ddd',
            margin: '10px 0',
            padding: '15px',
            borderRadius: '8px',
            backgroundColor: '#f9f9f9',
          }}
        >
          <h4 style={{ marginTop: 0 }}>{comment.name}</h4>
          <p style={{ color: '#666', fontSize: '0.9em' }}>
            Email: {comment.email}
          </p>
          <p>{comment.body}</p>
        </div>
      ))}
    </section>
  );
}