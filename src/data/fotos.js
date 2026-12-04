const defaultIds = [
    'treino-01',
    'natação-01',
    'corrida-04',
    'galeria-01',
    'galeria-02',
    'galeria-03',
    'bike-01',
    'bike-02',
    'bike-03'
];
const configuredIds = import.meta.env.VITE_CLOUDINARY_GALLERY_IDS;
const ids = [...new Set(configuredIds?.split(',').map(id => id.trim()).filter(Boolean))];

// Uma futura API pode fornecer os mesmos campos key e publicId.
export const fotos = (ids.length ? ids : defaultIds).map(publicId => ({key: publicId, publicId}));
