import {Link} from 'react-router-dom';
import {training, nutritionBenefit, premiumNutritionDiscount} from '../data/content';
import {TrainingCard} from '../components/Cards';
import {PageHero, SectionHeading, CTA} from '../components/Layout';

const planos = [
    { modalidade: 'Modalidade individual', descricao: 'Escolha uma modalidade: Natação, Ciclismo, Corrida ou Musculação.', opcoes: [{ nome: 'Básico', semestral: 200, anual: 175 }, { nome: 'Premium', semestral: 250, anual: 230 }] },
    { modalidade: 'Multi Esportes', descricao: 'Treine todas as modalidades: Natação, Ciclismo, Corrida e Musculação.', opcoes: [{ nome: 'Básico', semestral: 350, anual: 300 }, { nome: 'Premium', semestral: 420, anual: 380 }] },
    { modalidade: 'Curso Operacional', opcoes: [{ nome: 'Plano', semestral: 300, anual: 275, nutricao: nutritionBenefit }] },
];

const moeda = valor => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function Treinos() {
    return <><PageHero eyebrow="MODALIDADES / DROP SPORTS" title={<>SEU TREINO.<br/><em>SUA EVOLUÇÃO.</em></>}
                       description="Encontre uma modalidade alinhada ao seu objetivo e comece a construir resultados com consistência."/>
        <section className="section">
            <div className="container"><SectionHeading eyebrow="ESCOLHA SEU CAMINHO" title={<>Movimento para <span
                className="muted">cada objetivo.</span></>}
                                                       description={<>Conheça as modalidades disponíveis ou <a className="text-link" href="#planos-e-valores">veja os planos e valores</a>.</>}/>
                <div className="training-grid">
                    {training.map((modalidade, index) => (
                        <TrainingCard
                            key={modalidade.id}
                            item={modalidade}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
        <section id="planos-e-valores" className="section section-alt" aria-label="Planos e valores">
            <div className="container">
                <SectionHeading eyebrow="PLANOS E VALORES / DROP SPORTS"
                                title={<>Escolha seu <span className="muted">plano.</span></>}
                                description="Confira os valores por modalidade e período de contratação."/>
                <div className="plans-grid">
                    {planos.map(({modalidade, descricao, opcoes}) => (
                        <article key={modalidade} className="plan-card">
                            <h3>{modalidade}</h3>
                            {descricao && <p className="muted">{descricao}</p>}
                            {opcoes.map(({nome, semestral, anual, nutricao}) => (
                                <div key={nome} className="plan-option">
                                    <h4>{nome}</h4>
                                    <div className="plan-prices">
                                        {[['Semestral', semestral], ['Anual', anual]].map(([periodo, valor]) => (
                                            <div key={periodo} className="plan-price">
                                                <small className="muted">{periodo}</small>
                                                <strong>{moeda(valor)}</strong>
                                            </div>
                                        ))}
                                    </div>
                                    {(nome === 'Premium' || nutricao) && (
                                        <div>
                                            <Link className="text-link plan-benefit" to="/nutricao">
                                                {nutricao ?? premiumNutritionDiscount}
                                            </Link>
                                            <p className="muted"><small>Atendimento nutricional contratado à parte.</small></p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </article>
                    ))}
                </div>
            </div>
        </section>
        <CTA/></>
}
