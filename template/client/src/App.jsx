import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import UsersList from './features/users/UsersList';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<UsersList />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
