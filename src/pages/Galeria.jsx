import { useRef, useState } from 'react';
import { ArrowUpRight, Instagram, X } from 'lucide-react';
import { CTA, PageHero, SectionHeading } from '../components/Layout';
import { fotos } from '../data/fotos';

export default function Galeria() {
    const instagram = import.meta.env.VITE_INSTAGRAM_USERNAME;
    const dialog = useRef(null);
    const [fotoAberta, setFotoAberta] = useState(null);

    function abrirFoto(foto, numero) {
        setFotoAberta({ foto, numero });
        dialog.current.showModal();
    }

    return (
        <>
            <PageHero
                eyebrow="GALERIA / DROP SPORTS"
                title={<>O MOVIMENTO<br /><em>NÃO PARA.</em></>}
                description="Um espaço para compartilhar momentos, bastidores e a energia que move a Drop Sports."
            />
            <section className="section">
                <div className="container">
                    <div className="section-title-row">
                        <SectionHeading
                            eyebrow="NOSSO DIA A DIA"
                            title={<>Cada treino, <span className="muted">uma história.</span></>}
                        />
                        {instagram && (
                            <a className="text-link" href={`https://instagram.com/${instagram}`}
                               target="_blank" rel="noreferrer">
                                <Instagram size={18} /> Ver Instagram <ArrowUpRight size={18} />
                            </a>
                        )}
                    </div>

                    <div className="gallery-grid">
                        {fotos.map((foto, index) => (
                            <button
                                key={foto}
                                type="button"
                                className="gallery-thumbnail"
                                aria-label={`Ampliar foto ${index + 1} da Drop Sports`}
                                onClick={() => abrirFoto(foto, index + 1)}
                            >
                                <img className="gallery-photo" src={foto} alt="" loading="lazy" decoding="async" />
                            </button>
                        ))}
                    </div>

                    <dialog ref={dialog} className="gallery-dialog" aria-label="Foto ampliada"
                            onClose={() => setFotoAberta(null)}>
                        <form method="dialog">
                            <button type="submit" className="gallery-close" aria-label="Fechar foto">
                                <X size={24} aria-hidden="true" />
                            </button>
                        </form>
                        {fotoAberta && (
                            <img src={fotoAberta.foto} alt={`Atividade da Drop Sports, foto ${fotoAberta.numero}`} />
                        )}
                    </dialog>
                </div>
            </section>
            <CTA />
        </>
    );
}
