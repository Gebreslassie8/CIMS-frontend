import React, { useState } from 'react';

// --- Helper Function ---
/**
 * Generates a consistent hex color from a string.
 * This is used to give each user's avatar a unique, consistent color.
 * @param {string} str - The input string (e.g., a name).
 * @returns {string} A 6-digit hex color code without the '#'.
 */
const getHexColorFromString = (str) => {
    let hash = 0;
    if (str.length === 0) return '808080'; // Return a default color for empty strings
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
    }
    let color = '';
    for (let i = 0; i < 3; i++) {
        const value = (hash >> (i * 8)) & 0xFF;
        // Adjust value to ensure colors are not too dark
        const adjustedValue = Math.floor(50 + value * 0.6);
        color += ('00' + adjustedValue.toString(16)).substr(-2);
    }
    return color;
};

// --- Child Components ---

/**
 * Renders the form for adding a new comment.
 * @param {object} props
 * @param {function(string, string): void} props.onCommentSubmit - Callback to handle form submission.
 */
const CommentForm = ({ onCommentSubmit }) => {
    const [name, setName] = useState('');
    const [comment, setComment] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!comment.trim()) {
            return; // Don't submit empty comments
        }
        onCommentSubmit(name.trim() || 'Anonymous', comment.trim());
        setName('');
        setComment('');
    };

    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6 mb-8">
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                    <input
                        type="text"
                        id="name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter your name (optional)"
                    />
                </div>
                <div className="mb-4">
                    <label htmlFor="comment" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Comment</label>
                    <textarea
                        id="comment"
                        rows="4"
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Write your comment here..."
                        required
                    ></textarea>
                </div>
                <div className="text-right">
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg shadow-sm transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                        Post Comment
                    </button>
                </div>
            </form>
        </div>
    );
};

/**
 * Renders a single comment item.
 * @param {object} props
 * @param {object} props.comment - The comment object to display.
 */
const Comment = ({ comment }) => {
    const avatarLetter = comment.name.charAt(0).toUpperCase() || '?';
    const avatarColor = getHexColorFromString(comment.name);
    const avatarUrl = `https://placehold.co/40x40/${avatarColor}/ffffff?text=${avatarLetter}`;

    return (
        <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm animate-fadeIn">
            <div className="flex items-center mb-2">
                <img src={avatarUrl} alt={`${comment.name}'s Avatar`} className="w-10 h-10 rounded-full mr-3" />
                <div>
                    <p className="font-semibold text-gray-900 dark:text-white">{comment.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{comment.timestamp}</p>
                </div>
            </div>
            <p className="text-gray-700 dark:text-gray-300 break-words">{comment.text}</p>
        </div>
    );
};

// --- Main Comment Section Component ---
export default function CommentSection() {
    const [comments, setComments] = useState([
        {
            id: 1,
            name: 'Alice',
            text: 'This is a great starting point for a comment section!',
            timestamp: new Date().toLocaleString('en-US', { hour: 'numeric', minute: 'numeric', hour12: true })
        }
    ]);

    const handleAddComment = (name, text) => {
        const newComment = {
            id: Date.now(), // Use timestamp for a simple unique ID
            name: name,
            text: text,
            timestamp: new Date().toLocaleString('en-US', {
                hour: 'numeric',
                minute: 'numeric',
                hour12: true,
                day: 'numeric',
                month: 'short',
            })
        };
        setComments([newComment, ...comments]);
    };
    
    // This style is for the fadeIn animation
    const animationStyle = `
        @keyframes fadeIn {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fadeIn {
            animation: fadeIn 0.5s ease-out;
        }
    `;

    return (
        <div className="bg-gray-100 dark:bg-gray-900 text-gray-800 dark:text-gray-200 min-h-screen" style={{ fontFamily: "'Inter', sans-serif" }}>
            <style>{animationStyle}</style>
            <div className="container mx-auto max-w-2xl px-4 py-8">
                <header className="mb-8 text-center">
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Leave a Comment</h1>
                    <p className="text-gray-600 dark:text-gray-400 mt-2">Share your thoughts with the community.</p>
                </header>
                
                <CommentForm onCommentSubmit={handleAddComment} />

                <h2 className="text-2xl font-semibold mb-4 text-gray-900 dark:text-white">Comments ({comments.length})</h2>
                <div className="space-y-4">
                    {comments.map(comment => (
                        <Comment key={comment.id} comment={comment} />
                    ))}
                </div>
            </div>
        </div>
    );
}
