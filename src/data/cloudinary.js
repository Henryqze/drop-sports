const defaultCloudName = 'trbbisdp';
const configuredCloudName = import.meta.env?.VITE_CLOUDINARY_CLOUD_NAME?.trim();
const cloudName = /^[a-z0-9_-]+$/i.test(configuredCloudName ?? '') ? configuredCloudName : defaultCloudName;

export function cloudinaryImage(publicId, width) {
    const id = publicId?.trim() ?? '';
    if (!id) return undefined;

    const segments = id.split('/');
    if (segments.some(segment => !segment || segment === '.' || segment === '..')) return undefined;

    const path = segments.map(encodeURIComponent).join('/');
    return `https://res.cloudinary.com/${cloudName}/image/upload/c_limit,w_${width}/f_auto,q_auto/v1/${path}`;
}

export const portraitIds = {
    home: import.meta.env?.VITE_CLOUDINARY_HOME_ID?.trim() || 'imagemdrop',
    trainer: import.meta.env?.VITE_CLOUDINARY_TRAINER_ID?.trim() || 'imagemtreinador',
    nutritionProfile: import.meta.env?.VITE_CLOUDINARY_NUTRITION_PROFILE_ID?.trim() || 'nutricionista-perfil',
    nutritionPremium: import.meta.env?.VITE_CLOUDINARY_NUTRITION_PREMIUM_ID?.trim() || 'nutricionista-premium'
};

export const faviconUrl = `https://res.cloudinary.com/${defaultCloudName}/image/upload/f_png/favicon-DROPSPORTS.png`;
