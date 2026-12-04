import {useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight, Pause, Play} from 'lucide-react';
import Photo from './Photo';

const reducedMotionQuery = '(prefers-reduced-motion: reduce)';

function scrollOnePhoto(track, direction) {
    const [first, second] = track.children;
    if (second) track.scrollBy({left: direction * (second.offsetLeft - first.offsetLeft)});
}

export default function GalleryCarousel({photos}) {
    const trackRef = useRef(null);
    const direction = useRef(1);
    const [playing, setPlaying] = useState(() => !window.matchMedia(reducedMotionQuery).matches);

    useEffect(() => {
        const preference = window.matchMedia(reducedMotionQuery);
        const respectPreference = event => {
            if (event.matches) setPlaying(false);
        };
        preference.addEventListener('change', respectPreference);
        return () => preference.removeEventListener('change', respectPreference);
    }, []);

    useEffect(() => {
        if (!playing || photos.length < 2) return;

        const timer = window.setInterval(() => {
            const track = trackRef.current;
            const maxScroll = track.scrollWidth - track.clientWidth;
            const bounds = track.getBoundingClientRect();
            if (maxScroll < 1 || bounds.bottom <= 0 || bounds.top >= window.innerHeight ||
                document.hidden || track.matches(':hover, :focus-within')) return;

            if (track.scrollLeft >= maxScroll - 1) direction.current = -1;
            if (track.scrollLeft <= 1) direction.current = 1;
            scrollOnePhoto(track, direction.current);
        }, 4500);

        return () => window.clearInterval(timer);
    }, [playing, photos.length]);

    function navigate(step) {
        setPlaying(false);
        scrollOnePhoto(trackRef.current, step);
    }

    if (!photos.length) return null;

    return (
        <div className="gallery-carousel" role="group" aria-label="Carrossel de fotos da Drop Sports">
            {photos.length > 1 && <div className="gallery-carousel-controls">
                <button type="button" onClick={() => navigate(-1)}
                        aria-label="Foto anterior" aria-controls="gallery-carousel-track">
                    <ArrowLeft size={19} aria-hidden="true"/>
                </button>
                <button type="button" onClick={() => setPlaying(active => !active)}
                        aria-label={playing ? 'Pausar carrossel' : 'Reproduzir carrossel'}
                        aria-controls="gallery-carousel-track">
                    {playing ? <Pause size={18} aria-hidden="true"/> : <Play size={18} aria-hidden="true"/>}
                </button>
                <button type="button" onClick={() => navigate(1)}
                        aria-label="Próxima foto" aria-controls="gallery-carousel-track">
                    <ArrowRight size={19} aria-hidden="true"/>
                </button>
            </div>}
            <ul id="gallery-carousel-track" className="gallery-preview" ref={trackRef} tabIndex={0}
                aria-label="Fotos da galeria" onFocus={() => setPlaying(false)} onPointerDown={() => setPlaying(false)}>
                {photos.map((photo, index) => (
                    <li className="gallery-carousel-slide" key={photo.key}>
                        <Photo publicId={photo.publicId} deliveryWidth={800}
                               alt={`Atividade Drop Sports ${index + 1}`}
                               className="gallery-photo" loading="lazy" decoding="async"/>
                    </li>
                ))}
            </ul>
        </div>
    );
}
