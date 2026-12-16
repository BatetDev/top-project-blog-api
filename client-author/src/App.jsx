import { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import PostForm from './pages/PostForm.jsx';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };

  return (
    <BrowserRouter>
      <div className='min-h-screen bg-gray-900 text-gray-100 p-8'>
        <header className='max-w-5xl mx-auto mb-8 border-b border-gray-800 pb-4 flex justify-between items-center'>
          <Link
            to='/'
            className='text-2xl font-bold tracking-tight text-white hover:text-gray-300'
          >
            Author Admin
          </Link>
          {token && (
            <button
              onClick={handleLogout}
              className='px-3 py-1.5 bg-gray-800 hover:bg-gray-700 text-sm text-gray-300 rounded border border-gray-700 transition'
            >
              Log Out
            </button>
          )}
        </header>

        <main className='max-w-5xl mx-auto'>
          {!token ? (
            <Login onLoginSuccess={(newToken) => setToken(newToken)} />
          ) : (
            <Routes>
              <Route path='/' element={<Dashboard token={token} />} />
              <Route path='/posts/new' element={<PostForm token={token} />} />
              <Route
                path='/posts/:postId/edit'
                element={<PostForm token={token} />}
              />
            </Routes>
          )}
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
