import {Link} from 'react-router-dom';
import {ArrowUpRight, Check} from 'lucide-react';
import {PageHero, SectionHeading} from '../components/Layout';
import Photo from '../components/Photo';
import {nutritionBenefit, premiumNutritionDiscount} from '../data/content';
import {portraitIds} from '../data/cloudinary';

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
                  description="Acompanhamento nutricional contratado à parte, voltado à sua rotina de treinos e aos seus objetivos no esporte ou no Curso Operacional."/>

        <section className="section">
            <div className="container about-full-grid nutrition-profile">
                <div>
                    <SectionHeading eyebrow="FORMAÇÃO PROFISSIONAL" title="Conheça a nutricionista"/>
                    <ul className="nutrition-credentials">
                        {credentials.map(credential => (
                            <li key={credential}><Check size={18} aria-hidden="true"/>{credential}</li>
                        ))}
                    </ul>
                </div>
                <Photo className="nutrition-portrait" publicId={portraitIds.nutritionProfile}
                     deliveryWidth={1200} alt="Nutricionista da Drop Sports"
                     width={854} height={1280} loading="lazy" decoding="async"/>
            </div>
        </section>

        <section className="section section-alt">
            <div className="container about-full-grid">
                <div className="nutrition-premium-copy">
                    <SectionHeading eyebrow="PLANOS PREMIUM" title={premiumNutritionDiscount}
                                    description="Ao contratar um plano de treino Premium de Modalidade individual ou Multi Esportes, semestral ou anual, você ganha desconto com a nutricionista. O atendimento nutricional é opcional e contratado à parte."/>
                    <Link className="button" to={`/contato?interesse=${encodeURIComponent(nutritionBenefit)}`}>
                        Tenho interesse <ArrowUpRight size={18} aria-hidden="true"/>
                    </Link>
                </div>
                <Photo className="nutrition-portrait" publicId={portraitIds.nutritionPremium}
                     deliveryWidth={1200} alt=""
                     width={854} height={1280} loading="lazy" decoding="async"/>
            </div>
        </section>
    </>;
}
