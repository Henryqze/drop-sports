import {Link} from 'react-router-dom';
import {ArrowUpRight, Check} from 'lucide-react';
import {PageHero, SectionHeading} from '../components/Layout';
import {nutritionBenefit} from '../data/content';
import profilePhoto from '../assets/nutricao/nutricionista-perfil.png';
import premiumPhoto from '../assets/nutricao/nutricionista-premium.png';

const credentials = [
    'Pós-graduação em Nutrição Esportiva',
    'Pós-graduação em Fisiologia do Exercício',
    'Certificação internacional pelo American College of Sports Medicine (ACSM)',
    'Cursando Educação Física'
];

export default function Nutricao() {
    return <>
        <PageHero eyebrow="NUTRIÇÃO / DROP SPORTS"
                  title={<>NUTRIÇÃO<br/><em>ESPORTIVA.</em></>}
                  description="Acompanhamento nutricional que considera sua rotina de treinos e seus objetivos no esporte."/>

        <section className="section">
            <div className="container about-full-grid">
                <img className="nutrition-portrait" src={profilePhoto} alt="Nutricionista da Drop Sports"
                     width={854} height={1280}/>
                <div>
                    <SectionHeading eyebrow="FORMAÇÃO PROFISSIONAL" title="Conheça a nutricionista"/>
                    <ul className="nutrition-credentials">
                        {credentials.map(credential => (
                            <li key={credential}><Check size={18} aria-hidden="true"/>{credential}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>

        <section className="section section-alt">
            <div className="container about-full-grid">
                <div>
                    <SectionHeading eyebrow="PLANOS PREMIUM" title={nutritionBenefit}
                                    description="Benefício incluído nos planos Premium de Corrida e Multi Esportes, nas opções semestral e anual."/>
                    <Link className="button" to={`/contato?interesse=${encodeURIComponent(nutritionBenefit)}`}>
                        Tenho interesse <ArrowUpRight size={18} aria-hidden="true"/>
                    </Link>
                </div>
                <img className="nutrition-portrait" src={premiumPhoto} alt=""
                     width={854} height={1280} loading="lazy"/>
            </div>
        </section>
    </>;
}
