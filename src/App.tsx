import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import Home from './pages/Home';
import Counter from './pages/Counter';
import TodoList from './pages/TodoList';
import FormDemo from './pages/FormDemo';
import ApiDemo from './pages/ApiDemo';
import SearchFilter from './pages/SearchFilter';
import ThemeToggle from './pages/ThemeToggle';
import CustomHookDemo from './pages/CustomHookDemo';
import TitleUpdate from './pages/TitleUpdate';
import Pagination from './pages/Pagination';
import ParentChild from './pages/ParentChild';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <main className="pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/counter" element={<Counter />} />
            <Route path="/todo" element={<TodoList />} />
            <Route path="/form" element={<FormDemo />} />
            <Route path="/api-demo" element={<ApiDemo />} />
            <Route path="/search" element={<SearchFilter />} />
            <Route path="/theme" element={<ThemeToggle />} />
            <Route path="/custom-hook" element={<CustomHookDemo />} />
            <Route path="/title-update" element={<TitleUpdate />} />
            <Route path="/pagination" element={<Pagination />} />
            <Route path="/parent-child" element={<ParentChild />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
