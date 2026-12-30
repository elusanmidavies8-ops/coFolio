import { BrowserRouter, Link, Route, Routes } from 'react-router-dom';
import Landing from './pages/Landing';

function PlaceholderPage({ title, subtitle }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[#f8f6f1] px-6 text-center text-stone-900">
      <h1 className="font-serif text-3xl font-semibold">{title}</h1>
      <p className="mt-2 max-w-md text-sm text-stone-600">{subtitle}</p>
      <Link
        to="/"
        className="mt-6 rounded-lg bg-stone-900 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800"
      >
        Back to landing page
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/login"
          element={
            <PlaceholderPage
              title="Sign in to CoFolio"
              subtitle="Supabase email/password sign-in goes here next."
            />
          }
        />
        <Route
          path="/signup"
          element={
            <PlaceholderPage
              title="Create your CoFolio account"
              subtitle="Supabase account registration goes here next."
            />
          }
        />
        <Route
          path="/app"
          element={
            <PlaceholderPage
              title="Your Folios"
              subtitle="Dashboard for creating, opening, and sharing manuscripts goes here next."
            />
          }
        />
        <Route
          path="/doc/:id"
          element={
            <PlaceholderPage
              title="Writing Studio"
              subtitle="Quill + Yjs collaborative editor goes here next."
            />
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
