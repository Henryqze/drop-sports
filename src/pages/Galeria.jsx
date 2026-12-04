import { useRef, useState } from 'react';
import { ArrowUpRight, Instagram, X } from 'lucide-react';
import { CTA, PageHero, SectionHeading } from '../components/Layout';
import { fotos } from '../data/fotos';
import { contact } from '../data/contact';
import Photo from '../components/Photo';

export default function Galeria() {
    const { instagram } = contact;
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
                            <a className="text-link" href={`https://www.instagram.com/${instagram}/`}
                               target="_blank" rel="noopener noreferrer">
                                <Instagram size={18} /> Ver Instagram <ArrowUpRight size={18} />
                            </a>
                        )}
                    </div>

                    <div className="gallery-grid">
                        {fotos.map((foto, index) => (
                            <button
                                key={foto.key}
                                type="button"
                                className="gallery-thumbnail"
                                aria-label={`Ampliar foto ${index + 1} da Drop Sports`}
                                onClick={() => abrirFoto(foto, index + 1)}
                            >
                                <Photo className="gallery-photo" publicId={foto.publicId}
                                       deliveryWidth={800} alt="" loading="lazy" decoding="async" />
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
                            <Photo publicId={fotoAberta.foto.publicId}
                                   deliveryWidth={1600} alt={`Atividade da Drop Sports, foto ${fotoAberta.numero}`} />
                        )}
                    </dialog>
                </div>
            </section>
            <CTA />
        </>
    );
}
