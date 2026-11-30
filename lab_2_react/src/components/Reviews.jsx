
import React, { useEffect, useState } from 'react';

function Reviews() {
    const [comments, setComments] = useState([]);

    useEffect(() => {
        fetch('https://jsonplaceholder.typicode.com/posts/13/comments')
            .then(response => response.json())
            .then(data => setComments(data))
            .catch(error => console.error('Error:', error));
    }, []);

    return (
        <section className="mt-12">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">
                Відгуки попередніх роботодавців
            </h2>

            <div className="grid gap-4">
                {comments.map((comment) => (
                    <div key={comment.id} className="p-4 bg-white border border-slate-200 rounded-lg shadow-sm">
                        <h4 className="font-semibold text-blue-600">
                            {comment.name}
                        </h4>

                        <p className="text-xs text-slate-400 mb-2">
                            {comment.email}
                        </p>

                        <p className="text-sm text-slate-600">
                            {comment.body}
                        </p>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Reviews;
