// import { useEffect, useState, useRef } from 'react';

// export default function Home() {
//   const [message, setMessage] = useState('');
//   const [messages, setMessages] = useState([]);
//   const [error, setError] = useState(null);
//   const chatContainerRef = useRef(null);

//   // Fetch messages on mount
//   useEffect(() => {
//     const fetchMessages = async () => {
//       try {
//         const response = await fetch('http://localhost:5000/api/messages');
//         if (!response.ok) throw new Error('Failed to fetch messages');
//         const data = await response.json();
//         setMessages(data);
//       } catch (err) {
//         console.error('Fetch error:', err.message);
//         setError('Failed to load messages. Please try again.');
//       }
//     };
//     fetchMessages();
//   }, []);

//   // Auto-scroll to latest message
//   useEffect(() => {
//     if (chatContainerRef.current) {
//       chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
//     }
//   }, [messages]);

//   // Send a new message/task
//   const sendMessage = async () => {
//     if (message.trim() === '') return;
//     try {
//       const response = await fetch('http://localhost:5000/api/messages', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({ sender: 'User1', content: message }),
//       });
//       if (!response.ok) throw new Error('Failed to send message');
//       const newMessage = await response.json();
//       setMessages((prev) => [...prev, newMessage]);
//       setMessage('');
//       setError(null);
//     } catch (err) {
//       console.error('Send error:', err.message);
//       setError('Failed to send message. Please try again.');
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center p-6">
//       <header className="w-full max-w-4xl mb-8">
//         <h1 className="text-4xl font-bold text-blue-400">DevsCollab</h1>
//         <p className="text-lg text-gray-400">A platform for developers to collaborate, share tasks, and innovate together</p>
//       </header>
//       <main className="w-full max-w-4xl bg-gray-800 rounded-2xl shadow-xl p-6">
//         <div className="mb-6">
//           <h2 className="text-2xl font-semibold text-gray-100 mb-4">Collaboration Feed</h2>
//           {error && (
//             <div className="bg-red-600 text-white p-3 rounded-lg mb-4">
//               {error}
//             </div>
//           )}
//           <div
//             ref={chatContainerRef}
//             className="h-96 overflow-y-auto bg-gray-700 p-4 rounded-lg border border-gray-600"
//           >
//             {messages.length === 0 ? (
//               <p className="text-gray-400 text-center">No tasks or messages yet. Start collaborating!</p>
//             ) : (
//               messages.map((msg, i) => (
//                 <div
//                   key={i}
//                   className={`mb-4 p-4 rounded-lg ${
//                     msg.sender === 'User1'
//                       ? 'bg-blue-600 text-white ml-auto'
//                       : 'bg-gray-600 text-gray-100'
//                   } max-w-md`}
//                 >
//                   <div className="flex items-center gap-2 mb-1">
//                     <span className="font-semibold">{msg.sender}</span>
//                     <span className="text-xs text-gray-300">
//                       {new Date(msg.timestamp).toLocaleTimeString()}
//                     </span>
//                   </div>
//                   <p>{msg.content}</p>
//                 </div>
//               ))
//             )}
//           </div>
//         </div>
//         <div className="flex gap-3">
//           <input
//             className="flex-1 p-3 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
//             value={message}
//             onChange={(e) => setMessage(e.target.value)}
//             placeholder="Share a task or message..."
//             onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
//           />
//           <button
//             className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-500 disabled:cursor-not-allowed"
//             onClick={sendMessage}
//             disabled={message.trim() === ''}
//           >
//             Post
//           </button>
//         </div>
//       </main>
//       <footer className="w-full max-w-4xl mt-8 text-center text-gray-400">
//         <p>&copy; {new Date().getFullYear()} DevsCollab. Built for developers, by developers.</p>
//       </footer>
//     </div>
//   );
// }



// client/src/Home.jsx
import { useEffect, useState, useRef } from 'react';

export default function Home() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([]);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [authForm, setAuthForm] = useState({ username: '', password: '' });
  const chatContainerRef = useRef(null);

  // Fetch messages only when user is signed in
  useEffect(() => {
    if (!user) return; // Skip fetch if not signed in
    const fetchMessages = async () => {
      try {
        const response = await fetch('/api/messages');
        if (!response.ok) throw new Error('Failed to fetch messages');
        const data = await response.json();
        setMessages(data);
        setError(null);
      } catch (err) {
        console.error('Fetch error:', err.message);
        setError('Failed to load messages. Please try again.');
      }
    };
    fetchMessages();
  }, [user]); // Depend on user state

  // Auto-scroll to latest message
  useEffect(() => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  }, [messages]);

  // ... (rest of the code remains unchanged)
  // Handle sign-in/sign-up form input
  const handleAuthInput = (e) => {
    setAuthForm({ ...authForm, [e.target.name]: e.target.value });
  };

  // Sign-up
  const handleSignUp = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/auth/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authForm),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to sign up');
      }
      const data = await response.json();
      setUser({ username: data.username });
      setShowSignUp(false);
      setAuthForm({ username: '', password: '' });
      setError(null);
    } catch (err) {
      console.error('Signup error:', err.message);
      setError(err.message);
    }
  };

  // Sign-in
  const handleSignIn = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch('/api/auth/signin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authForm),
      });
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to sign in');
      }
      const data = await response.json();
      setUser({ username: data.username });
      setShowSignIn(false);
      setAuthForm({ username: '', password: '' });
      setError(null);
    } catch (err) {
      console.error('Signin error:', err.message);
      setError(err.message);
    }
  };

  // Send a new message/task
  const sendMessage = async () => {
    if (message.trim() === '' || !user) return;
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sender: user.username, content: message }),
      });
      if (!response.ok) throw new Error('Failed to send message');
      const newMessage = await response.json();
      setMessages((prev) => [...prev, newMessage]);
      setMessage('');
      setError(null);
    } catch (err) {
      console.error('Send error:', err.message);
      setError('Failed to send message. Please try again.');
    }
  };

  // ... (JSX remains unchanged)
  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col">
      {/* Navigation */}
      <nav className="bg-gray-800 shadow-lg p-4 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <svg className="w-8 h-8 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <h1 className="text-2xl font-bold text-blue-400">DevsCollab</h1>
          </div>
          <div className="flex items-center gap-4">
            {user ? (
              <>
                <span className="text-gray-300">Welcome, {user.username}</span>
                <button
                  className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
                  onClick={() => setUser(null)}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                  onClick={() => setShowSignIn(true)}
                >
                  Sign In
                </button>
                <button
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  onClick={() => setShowSignUp(true)}
                >
                  Sign Up
                </button>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-20 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-5xl font-bold mb-4 tracking-tight">Code, Collaborate, Succeed</h2>
          <p className="text-xl mb-8 text-gray-200">DevsCollab connects developers to share tasks, code snippets, and ideas seamlessly.</p>
          <button
            className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition"
            onClick={() => !user && setShowSignUp(true)}
          >
            {user ? 'Start Collaborating' : 'Join Now'}
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto py-12 px-6">
        <h2 className="text-3xl font-bold text-gray-100 mb-8 text-center">Why Choose DevsCollab?</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <svg className="w-12 h-12 text-blue-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
            <h3 className="text-xl font-semibold mb-2">Share Code</h3>
            <p className="text-gray-400">Post and review code snippets with your team for instant feedback.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <svg className="w-12 h-12 text-blue-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <h3 className="text-xl font-semibold mb-2">Track Tasks</h3>
            <p className="text-gray-400">Organize and monitor project tasks with ease and clarity.</p>
          </div>
          <div className="bg-gray-800 p-6 rounded-lg shadow-lg hover:shadow-xl transition">
            <svg className="w-12 h-12 text-blue-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2m-4 0H7a2 2 0 01-2-2v-6a2 2 0 012-2h2m4 0V6a2 2 0 00-2-2H7a2 2 0 00-2 2v2" />
            </svg>
            <h3 className="text-xl font-semibold mb-2">Team Collaboration</h3>
            <p className="text-gray-400">Discuss ideas and solve problems in a unified platform.</p>
          </div>
        </div>
      </section>

      {/* Collaboration Feed */}
      <main className="max-w-4xl mx-auto bg-gray-800 rounded-2xl shadow-xl p-6 mb-12">
        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-gray-100 mb-4 flex items-center gap-2">
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
            Project Feed
          </h2>
          {error && (
            <div className="bg-red-600 text-white p-3 rounded-lg mb-4 flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {error}
            </div>
          )}
          <div
            ref={chatContainerRef}
            className="h-96 overflow-y-auto bg-gray-700 p-4 rounded-lg border border-gray-600 scrollbar-thin scrollbar-thumb-gray-500 scrollbar-track-gray-700"
          >
            {messages.length === 0 ? (
              <p className="text-gray-400 text-center">No tasks or messages yet. Start collaborating!</p>
            ) : (
              messages.map((msg, i) => (
                <div
                  key={i}
                  className={`mb-4 p-4 rounded-lg ${
                    msg.sender === user?.username
                      ? 'bg-blue-600 text-white ml-auto'
                      : 'bg-gray-600 text-gray-100'
                  } max-w-md transition-all hover:shadow-md`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{msg.sender}</span>
                    <span className="text-xs text-gray-300">
                      {new Date(msg.timestamp).toLocaleString()}
                    </span>
                  </div>
                  <p className="break-words">{msg.content}</p>
                </div>
              ))
            )}
          </div>
        </div>
        {user ? (
          <div className="flex gap-3">
            <input
              className="flex-1 p-3 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share a task, idea, or code snippet..."
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
            />
            <button
              className="px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:bg-gray-500 disabled:cursor-not-allowed transition"
              onClick={sendMessage}
              disabled={message.trim() === ''}
            >
              Post
            </button>
          </div>
        ) : (
          <p className="text-gray-400 text-center">Please sign in to post messages or tasks.</p>
        )}
      </main>

      {/* Sign-In Modal */}
      {showSignIn && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full">
            <h3 className="text-2xl font-semibold text-gray-100 mb-4">Sign In</h3>
            <form onSubmit={handleSignIn}>
              <div className="mb-4">
                <label className="block text-gray-300 mb-1">Username</label>
                <input
                  type="text"
                  name="username"
                  value={authForm.username}
                  onChange={handleAuthInput}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter username"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-300 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={authForm.password}
                  onChange={handleAuthInput}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter password"
                />
              </div>
              {error && (
                <p className="text-red-500 mb-4">{error}</p>
              )}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                  onClick={() => setShowSignIn(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sign-Up Modal */}
      {showSignUp && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gray-800 p-6 rounded-lg shadow-xl max-w-md w-full">
            <h3 className="text-2xl font-semibold text-gray-100 mb-4">Sign Up</h3>
            <form onSubmit={handleSignUp}>
              <div className="mb-4">
                <label className="block text-gray-300 mb-1">Username</label>
                <input
                  type="text"
                  name="username"
                  value={authForm.username}
                  onChange={handleAuthInput}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Choose a username"
                />
              </div>
              <div className="mb-4">
                <label className="block text-gray-300 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  value={authForm.password}
                  onChange={handleAuthInput}
                  className="w-full p-2 bg-gray-700 border border-gray-600 rounded-lg text-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Choose a password"
                />
              </div>
              {error && (
                <p className="text-red-500 mb-4">{error}</p>
              )}
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                >
                  Sign Up
                </button>
                <button
                  type="button"
                  className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition"
                  onClick={() => setShowSignUp(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <footer className="max-w-7xl mx-auto py-6 text-center text-gray-400">
        <p>&copy; {new Date().getFullYear()} DevsCollab. Built for developers, by developers.</p>
      </footer>
    </div>
  );
}