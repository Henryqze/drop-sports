import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
import {consulting, premiumNutritionDiscount} from '../data/content';
import {ConsultingCard} from '../components/Cards';
import {PageHero, SectionHeading, CTA} from '../components/Layout';

export default function Consultorias() {
    return <><PageHero eyebrow="ACOMPANHAMENTO / DROP SPORTS" title={<>ORIENTAÇÃO QUE<br/><em>FAZ DIFERENÇA.</em></>}
                       description="Cada jornada tem um ritmo. Descubra opções de acompanhamento para construir a sua com mais direção."/>
        <section className="section">
            <div className="container"><SectionHeading eyebrow="CONSULTORIA"
                                                       title="Compare os planos"
                                                       description="Escolha o nível de acompanhamento que combina com sua rotina de treinos."/>
                <div className="consulting-grid">{consulting.map(c => <ConsultingCard key={c.number} item={c}/>)}</div>
                <div className="bio-notice">
                    <strong>{premiumNutritionDiscount}</strong>
                    <span>O desconto vale para os planos de treino Premium semestrais e anuais. O atendimento nutricional é opcional e contratado à parte.</span>
                    <Link className="text-link" to="/nutricao">
                        Saiba como funciona o desconto <ArrowUpRight size={18} aria-hidden="true"/>
                    </Link>
                </div>
            </div>
        </section>
        <CTA/></>
}
