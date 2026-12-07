import {Link} from 'react-router-dom';
import {ArrowUpRight, GraduationCap, Trophy} from 'lucide-react';
import {PageHero, SectionHeading, CTA} from '../components/Layout';
import Photo from '../components/Photo';
import {portraitIds} from '../data/cloudinary';

export default function NosConheca() {
    return <><PageHero eyebrow="NOSSA ESSÊNCIA / DROP SPORTS" title={<>MUITO ALÉM<br/><em>DO TREINO.</em></>}
                       description="Conheça a filosofia por trás da Drop Sports: movimento, compromisso e evolução constante."/>
        <section className="section">
            <div className="container about-full-grid">
                <div className="about-photo"><Photo
                    publicId={portraitIds.trainer}
                    deliveryWidth={1200}
                    alt="Treinador da Drop Sports"
                    className="trainer-photo"
                /></div>
                <div><SectionHeading eyebrow="NOS CONHEÇA" title={<>Treinar é um começo. <span className="muted">Evoluir é a jornada.</span></>}/>
                    <p>Na Drop Sports, acreditamos no poder do movimento como parte de uma vida mais ativa e consciente.
                        Nossa proposta é oferecer orientação para quem deseja começar, recomeçar ou buscar novos
                        desafios.</p><p>Valorizamos o compromisso com cada etapa do processo, respeitando a
                        individualidade, a rotina e os objetivos de quem treina.</p>
                    <Link to="/contato" className="button">Vamos conversar <ArrowUpRight size={18}/></Link>
                </div>
                <div className="trainer-credentials">
                    <section className="trainer-credential">
                        <h3><GraduationCap size={22} aria-hidden="true"/> Formações acadêmicas</h3>
                        <ul>
                            <li>Bacharel em Educação Física pela Escola de Educação Física do Exército</li>
                            <li>Especialista em Psicologia do Esporte</li>
                            <li>Fisiologia do Exercício</li>
                            <li>Cinesiologia e Biomecânica</li>
                        </ul>
                    </section>
                    <section className="trainer-credential">
                        <h3><Trophy size={22} aria-hidden="true"/> Competições e resultados mais expressivos</h3>
                        <ul className="trainer-results">
                            <li>
                                <strong>Top 10 geral</strong>
                                <span>Provas 70.3 de Florianópolis e do Rio de Janeiro · 2019</span>
                            </li>
                            <li>
                                <strong>Participação no Campeonato Mundial de 70.3</strong>
                                <span>2019</span>
                            </li>
                            <li>
                                <strong>6º lugar na categoria de 25 a 29 anos</strong>
                                <span>Campeonato Mundial da ITU (Grand Final) · Lausanne, Suíça · 2019</span>
                            </li>
                            <li>
                                <strong>Campeão geral</strong>
                                <span>Campeonato Brasileiro de Triathlon · Vila Velha · 2017 e 2019</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </div>
        </section>
        <section className="section section-alt">
            <div className="container"><SectionHeading eyebrow="NOSSOS PILARES"
                                                       title={<>O que nos <span className="muted">move.</span></>}/>
                <div
                    className="steps-grid">{[['01', 'Propósito', 'Cada treino tem um motivo e cada pessoa tem sua própria meta.'], ['02', 'Consistência', 'A evolução é construída com dedicação e passos possíveis.'], ['03', 'Respeito ao processo', 'O caminho importa tanto quanto o resultado.']].map(([n, t, d]) =>
                    <article className="step" key={n}><span>{n}</span>
                        <div className="step-line"/>
                        <h3>{t}</h3><p>{d}</p></article>)}</div>
            </div>
        </section>
        <CTA/></>
}
