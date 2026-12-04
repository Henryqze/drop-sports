import {Link} from 'react-router-dom';
import {ArrowUpRight} from 'lucide-react';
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
                    <div className="bio-notice"><strong>Sobre o profissional</strong>
                        <blockquote className="trainer-account">
                            <p>Comecei minha preparação cerca de um ano antes do curso. Eu sabia que meu ponto fraco era a natação. Conciliar os treinos com a rotina pesada do trabalho era um desafio diário. Muitas vezes o tempo e a energia não davam para tudo, e foi aí que a Drop entrou.</p>
                            <p>Com treinos bem planejados, cada um com um objetivo claro, e acompanhamento de perto, parei de só treinar e passei a evoluir de verdade. Cada ajuste na técnica, cada série e cada correção tinha um porquê. Pela primeira vez, eu sentia que estava construindo algo, e não só cumprindo tabela.</p>
                            <p>Teve dia de chegar cansado do trabalho e ainda cair na piscina, de nadar com o corpo pedindo pra parar e a cabeça dizendo que dava pra deixar pra amanhã. Cada treino era um tijolo, e eu sabia que nenhum deles podia faltar.</p>
                            <p>A evolução veio. No fim da preparação, eu conseguia ficar mais de 50 minutos na água com mais peso do que o exigido. Quem me viu no começo, lutando pra me manter na piscina, sabe o quanto isso significou. E não foi só na água: na corrida e na musculação, atingi índices que no início pareciam impossíveis. Não foi talento, foi constância.</p>
                            <p>Cheguei ao curso preparado, e isso fez toda a diferença. Foram meses de muita exigência física e mental, e a base que construí antes me sustentou em cada etapa. Nos momentos mais duros, eu lembrava de todos os treinos e sabia que estava pronto.</p>
                            <p>Agradeço à Drop por acreditar no processo comigo, até quando eu mesmo duvidava. Pra quem está se preparando: confie no plano, respeite o processo e não pule etapas. O curso começa muito antes do primeiro dia.</p>
                        </blockquote>
                    </div>
                    <Link to="/contato" className="button">Vamos conversar <ArrowUpRight size={18}/></Link></div>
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
