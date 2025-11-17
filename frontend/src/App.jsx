import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import CreatePost from './components/CreatePost';
import PostList from './components/PostList';
import Login from './components/Login';
import Register from './components/Register';

function App() {
  return (
    <Router>
      <div className="flex h-screen overflow-hidden">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/*"
            element={
              <div className="flex flex-1">
                <main className="flex-1 flex flex-col">
                  <Routes>
                    <Route path="/" element={<PostList />} />
                    <Route path="/create" element={<CreatePost />} />
                  </Routes>
                </main>
                <Navbar />
              </div>
            }
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
