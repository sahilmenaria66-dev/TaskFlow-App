import { Navigate, Route, Routes } from 'react-router';
import Header from './Componaints/Header';
import SearchBaar from './Componaints/SearchBaar';
import ShowALLPages from './Componaints/ShowALLPages';
import All from './Pages/All';
import Pending from './Pages/Pending';
import Complate from './Pages/Complate';
import NoteFound from './Pages/NoteFound';
import NotFound2 from './Componaints/NotFound2';

export default function App() {
  return (
    <main className="min-h-screen w-full bg-[#0F1117] px-4 pb-8 pt-8 text-white sm:px-6">
      <div className="mx-auto flex w-full max-w-5xl flex-col">
        <Header />
        <SearchBaar />
        <ShowALLPages />
        <section className="mt-6 w-full">
          <Routes>
            <Route path="/" element={<Navigate to="/notefound" replace />} />
            <Route path="/all" element={<All />} />
            <Route path="/pending" element={<Pending />} />
            <Route path="/complate" element={<Complate />} />
            <Route path="/notefound" element={<NoteFound />} />
            <Route path="*" element={<NotFound2 />} />
          </Routes>
        </section>
      </div>
    </main>
  );
}
