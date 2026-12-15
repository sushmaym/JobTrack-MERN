import { Routes, Route, Link } from 'react-router-dom';
import Layout from './components/Layout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Applications from './pages/Applications.jsx';
import AddApplication from './pages/AddApplication.jsx';
import ApplicationDetails from './pages/ApplicationDetails.jsx';
import EditApplication from './pages/EditApplication.jsx';

function NotFound() {
  return (
    <div className="empty-state">
      <h2>Page not found</h2>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="btn btn-primary">Go to dashboard</Link>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="applications" element={<Applications />} />
        <Route path="applications/new" element={<AddApplication />} />
        <Route path="applications/:id" element={<ApplicationDetails />} />
        <Route path="applications/:id/edit" element={<EditApplication />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
