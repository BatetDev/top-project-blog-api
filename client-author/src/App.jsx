import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

function App() {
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
        </header>

        <main className='max-w-5xl mx-auto'>
          <Routes>
            <Route path='/' element={<div>Dashboard placeholder</div>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
