import {useState} from 'react';
import {useSearchParams} from 'react-router-dom';
import {ArrowUpRight, Instagram, Mail, MessageCircle, ShieldCheck} from 'lucide-react';
import {parsePhoneNumberFromString} from 'libphonenumber-js/max';
import {PageHero, SectionHeading} from '../components/Layout';
import {training, consulting, nutritionBenefit} from '../data/content';
import {contact} from '../data/contact';

const modalities = training.map(item => item.title);
const plans = consulting.map(item => item.title);
const phoneError = 'Informe um número válido. Use o DDD no Brasil ou + e o DDI para outros países.';

export default function Contato() {
    const [params] = useSearchParams();
    const interesse = params.get('interesse') || '';
    const requestedPlan = params.get('plano') ?? interesse;
    const initialPlan = consulting.find(plan => plan.title === requestedPlan || plan.previousTitle === requestedPlan)?.title;
    const nutritionInquiry = interesse === nutritionBenefit;
    const [form, setForm] = useState({
        nome: '',
        telefone: '',
        interesse: modalities.includes(interesse) ? interesse : '',
        plano: initialPlan ?? '',
        mensagem: '',
        consentimento: false
    });
    const [errors, setErrors] = useState('');
    const [notice, setNotice] = useState('');
    const {whatsapp: whats, instagram, email} = contact;
    const channels = [
        whats && {
            label: 'WhatsApp',
            detail: `+${whats.replace(/^(55)(\d{2})(\d{4,5})(\d{4})$/, '$1 ($2) $3-$4')}`,
            href: `https://wa.me/${whats}`,
            icon: MessageCircle,
            external: true
        },
        instagram && {
            label: 'Instagram',
            detail: `@${instagram}`,
            href: `https://www.instagram.com/${instagram}/`,
            icon: Instagram,
            external: true
        },
        email && {label: 'E-mail', detail: email, href: `mailto:${email}`, icon: Mail}
    ].filter(Boolean);

    function update(e) {
        const {name, value, type, checked} = e.target;
        setForm(p => ({...p, [name]: type === 'checkbox' ? checked : value}));
        setErrors('');
        setNotice('')
    }

    function submit(e) {
        e.preventDefault();
        if (!form.nome.trim() || !form.telefone.trim()) {
            setErrors('Preencha seu nome e número de WhatsApp.');
            return
        }
        const modality = modalities.includes(form.interesse) ? form.interesse : '';
        const plan = plans.includes(form.plano) ? form.plano : '';
        if (!modality && !plan && !nutritionInquiry) {
            setErrors('Selecione uma modalidade, um plano ou ambos.');
            return
        }
        const phone = parsePhoneNumberFromString(form.telefone.trim(), {defaultCountry: 'BR', extract: false});
        if (!phone?.isValid() || phone.ext) {
            setErrors(phoneError);
            return
        }
        if (!form.consentimento) {
            setErrors('É necessário autorizar o uso dos dados para contato.');
            return
        }
        const msg = [
            `Olá! Meu nome é ${form.nome.trim()}. Meu WhatsApp é ${phone.formatInternational()}.`,
            modality && `Modalidade: ${modality}`,
            plan && `Plano: ${plan}`,
            nutritionInquiry && `Assunto: ${nutritionBenefit}`,
            form.mensagem.trim() && `Mensagem: ${form.mensagem.trim()}`
        ].filter(Boolean).join('\n');
        window.open(`https://wa.me/${whats.replace(/\D/g, '')}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
        setNotice('Confira a mensagem no WhatsApp e toque em Enviar.')
    }

    return <><PageHero eyebrow="CONTATO / DROP SPORTS" title={<>SEU PRÓXIMO PASSO<br/><em>COMEÇA AQUI.</em></>}
                       description="Conte um pouco sobre você e o que deseja conquistar. Vamos encontrar o melhor caminho para começar."/>
        <section className="section">
            <div className="container contact-grid">
                <div><SectionHeading eyebrow="FALE COM A GENTE"
                                     title={<>Vamos construir <span className="muted">sua evolução.</span></>}
                                     description={whats ? 'Preencha o formulário ou fale diretamente com o treinador.' :
                                         email || instagram ? 'Escolha um dos canais abaixo para falar com o treinador.' :
                                             'Os canais de contato estarão disponíveis em breve.'}/>
                    {channels.length > 0 && <ul className="contact-methods">
                        {channels.map(({label, detail, href, icon: Icon, external}) => (
                            <li key={label}>
                                <a href={href} target={external ? '_blank' : undefined}
                                   rel={external ? 'noopener noreferrer' : undefined}>
                                    <span className="contact-method-icon"><Icon size={20} aria-hidden="true"/></span>
                                    <span className="contact-method-copy">
                                        <strong>{label}</strong>
                                        <span>{detail}</span>
                                    </span>
                                    <ArrowUpRight className="contact-method-arrow" size={18} aria-hidden="true"/>
                                </a>
                            </li>
                        ))}
                    </ul>}
                </div>
                {whats && <div className="form-panel"><span className="mini-label">MENSAGEM DE INTERESSE</span><h3>Vamos
                    começar?</h3>
                    <form method="post" onSubmit={submit} noValidate>
                        <label htmlFor="nome">Seu nome *</label>
                        <input id="nome" name="nome" value={form.nome} onChange={update}
                               placeholder="Como podemos te chamar?" autoComplete="name" maxLength={100} required/>
                        <label htmlFor="telefone">Número de WhatsApp *</label>
                        <input id="telefone" name="telefone" value={form.telefone} onChange={update}
                               placeholder="+55 (21) 99999-9999" type="tel" autoComplete="tel"
                               aria-describedby={errors === phoneError ? 'telefone-ajuda form-error' : 'telefone-ajuda'}
                               aria-invalid={errors === phoneError || undefined} maxLength={32} required/>
                        <p id="telefone-ajuda" className="form-field-hint">No Brasil, inclua o DDD. Em outros países, comece com + e o DDI.</p>
                        {nutritionInquiry && <p className="form-footnote">Assunto: {nutritionBenefit}</p>}
                        <label htmlFor="interesse">Modalidade de interesse</label>
                        <select id="interesse" name="interesse" value={form.interesse} onChange={update}>
                            <option value="">Selecione uma modalidade</option>
                            {modalities.map(modality => <option key={modality} value={modality}>{modality}</option>)}
                        </select>
                        <label htmlFor="plano">Plano de interesse</label>
                        <select id="plano" name="plano" value={form.plano} onChange={update}>
                            <option value="">Selecione um plano</option>
                            {plans.map(plan => <option key={plan} value={plan}>{plan}</option>)}
                        </select>
                        <label htmlFor="mensagem">Mensagem (opcional)</label>
                        <textarea id="mensagem" name="mensagem" value={form.mensagem} onChange={update}
                                  placeholder="Conte um pouco sobre seu objetivo..." rows={4} maxLength={500}/>
                        <label className="consent"><input
                        type="checkbox" name="consentimento" checked={form.consentimento} onChange={update}/><span>Autorizo o uso dos dados informados para receber contato sobre os serviços da Drop Sports. *</span></label>{errors &&
                        <p id="form-error" role="alert" className="form-error">{errors}</p>}{notice &&
                        <p role="status" className="form-notice">{notice}</p>}
                        <button type="submit"
                                className="button form-submit">Conversar pelo WhatsApp
                            <ArrowUpRight size={19}/></button>
                        <p className="form-footnote"><ShieldCheck size={15}/> Confira os dados antes de enviar a mensagem pelo WhatsApp.</p></form>
                </div>}
            </div>
        </section>
    </>
}
