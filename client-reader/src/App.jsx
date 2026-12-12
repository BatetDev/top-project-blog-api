import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <div className='min-h-screen bg-gray-900 text-gray-100 p-8'>
        <header className='max-w-4xl mx-auto mb-8 border-b border-gray-800 pb-4'>
          <Link
            to='/'
            className='text-3xl font-bold tracking-tight text-white hover:text-gray-300'
          >
            Tech Blog
          </Link>
        </header>

        <main className='max-w-4xl mx-auto'>
          <Routes>
            <Route
              path='/'
              element={
                <div className='text-gray-400'>Post list coming next...</div>
              }
            />
            <Route
              path='/posts/:postId'
              element={
                <div className='text-gray-400'>Post detail coming next...</div>
              }
            />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
