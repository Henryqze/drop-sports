import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import Consultorias from './pages/Consultorias';
import Contato from './pages/Contato';
import Galeria from './pages/Galeria';
import Home from './pages/Home';
import NosConheca from './pages/NosConheca';
import Nutricao from './pages/Nutricao';
import Psicologa from './pages/Psicologa';
import Treinos from './pages/Treinos';
import './styles.css';

function NotFound() {
    return (
        <section className="section not-found container">
            <h1>404</h1>
            <p>Esta página não existe.</p>
            <a href="/">Voltar ao início</a>
        </section>
    );
}

function App() {
    return (
        <BrowserRouter>
            <Layout>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/treinos" element={<Treinos />} />
                    <Route path="/consultorias" element={<Consultorias />} />
                    <Route path="/nutricao" element={<Nutricao />} />
                    <Route path="/psicologa" element={<Psicologa />} />
                    <Route path="/galeria" element={<Galeria />} />
                    <Route path="/contato" element={<Contato />} />
                    <Route path="/nos-conheca" element={<NosConheca />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </Layout>
        </BrowserRouter>
    );
}

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <App />
    </StrictMode>
);
