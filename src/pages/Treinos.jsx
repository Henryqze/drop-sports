import {Link} from 'react-router-dom';
import {training, nutritionBenefit} from '../data/content';
import {TrainingCard} from '../components/Cards';
import {PageHero, SectionHeading, CTA} from '../components/Layout';

const planos = [
    { modalidade: 'Corrida', opcoes: [{ nome: 'Básico', semestral: 200, anual: 175 }, { nome: 'Premium', semestral: 250, anual: 230 }] },
    { modalidade: 'Multi Esportes', opcoes: [{ nome: 'Básico', semestral: 350, anual: 300 }, { nome: 'Premium', semestral: 420, anual: 380 }] },
    { modalidade: 'Curso Operacional', opcoes: [{ nome: 'Plano', semestral: 300, anual: 275 }] },
];

const moeda = valor => valor.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

export default function Treinos() {
    return <><PageHero eyebrow="MODALIDADES / DROP SPORTS" title={<>SEU TREINO.<br/><em>SUA EVOLUÇÃO.</em></>}
                       description="Encontre uma modalidade alinhada ao seu objetivo e comece a construir resultados com consistência."/>
        <section className="section">
            <div className="container"><SectionHeading eyebrow="ESCOLHA SEU CAMINHO" title={<>Movimento para <span
                className="muted">cada objetivo.</span></>}
                                                       description="Conheça as modalidades disponíveis e converse com a equipe para encontrar a melhor opção."/>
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
        <section className="section" aria-label="Planos e valores">
            <div className="container">
                <SectionHeading eyebrow="PLANOS E VALORES / DROP SPORTS"
                                title={<>Escolha seu <span className="muted">plano.</span></>}
                                description="Confira os valores por modalidade e período de contratação."/>
                <div className="training-grid" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 280px), 1fr))', gap: '24px'}}>
                    {planos.map(({modalidade, opcoes}) => (
                        <article key={modalidade} style={{border: '1px solid currentColor', borderRadius: '16px', padding: '24px', minWidth: 0}}>
                            <h3 style={{marginBottom: '20px', fontSize: '1.5rem'}}>{modalidade}</h3>
                            {opcoes.map(({nome, semestral, anual}, i) => (
                                <div key={nome} style={{padding: '16px 0', borderTop: i ? '1px solid currentColor' : 'none'}}>
                                    <h4 style={{marginBottom: '12px'}}>{nome}</h4>
                                    <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
                                        {[['Semestral', semestral], ['Anual', anual]].map(([periodo, valor]) => (
                                            <div key={periodo} style={{padding: '12px', borderRadius: '10px', background: 'rgba(127,127,127,.10)'}}>
                                                <small className="muted">{periodo}</small>
                                                <strong style={{display: 'block', fontSize: 'clamp(1rem, 2vw, 1.35rem)', marginTop: '6px'}}>{moeda(valor)}</strong>
                                            </div>
                                        ))}
                                    </div>
                                    {nome === 'Premium' && (
                                        <>
                                            <Link className="text-link plan-benefit" to="/nutricao">
                                                {nutritionBenefit} incluído
                                            </Link>
                                            <Link className="text-link plan-benefit" to="/psicologa">
                                                Acesso a uma psicóloga
                                            </Link>
                                        </>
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
