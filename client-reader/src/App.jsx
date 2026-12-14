import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PostList from './pages/PostList.jsx';
import PostDetail from './pages/PostDetail.jsx';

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
            <Route path='/' element={<PostList />} />
            <Route path='/posts/:postId' element={<PostDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
