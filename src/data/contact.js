const number = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '5514981484563').trim();
const email = import.meta.env.VITE_CONTACT_EMAIL?.trim() ?? '';
const instagram = (import.meta.env.VITE_INSTAGRAM_USERNAME ?? 'dropsports.cp').trim();

export const contact = {
    whatsapp: /^[1-9]\d{7,14}$/.test(number) ? number : '',
    email: /^[a-z\d.!$'*+_~-]+@[a-z\d-]+(?:\.[a-z\d-]+)+$/i.test(email) ? email : '',
    instagram: /^[a-z\d_](?:[a-z\d_.]{0,28}[a-z\d_])?$/i.test(instagram) ? instagram : ''
};
