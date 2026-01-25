import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar, Footer, WhatsAppButton } from './components';
import { HomePage, PropertiesPage, PropertyDetailPage, AdminPage, LeadsAdminPage, AgentsAdminPage } from './pages';

function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/propiedades" element={<PropertiesPage />} />
            <Route path="/propiedad/:id" element={<PropertyDetailPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/admin/leads" element={<LeadsAdminPage />} />
            <Route path="/admin/agentes" element={<AgentsAdminPage />} />
            {/* Placeholder routes */}
            <Route path="/tasaciones" element={<PlaceholderPage title="Tasaciones" />} />
            <Route path="/nosotros" element={<PlaceholderPage title="Quiénes Somos" />} />
            <Route path="/contacto" element={<PlaceholderPage title="Contacto" />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
      </div>
    </Router>
  );
}

// Placeholder component for routes not yet implemented
function PlaceholderPage({ title }: { title: string }) {
  return (
    <div style={{ paddingTop: '150px', minHeight: '60vh', textAlign: 'center' }}>
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '3rem', marginBottom: '1rem' }}>
        {title}
      </h1>
      <p style={{ color: 'var(--text-muted)', maxWidth: '500px', margin: '0 auto' }}>
        Esta página está en construcción. Pronto tendremos más información disponible.
      </p>
    </div>
  );
}

export default App;
