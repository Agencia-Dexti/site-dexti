import estilos from './Portfolio.module.css';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const projetos = [
  {
    slug: 'projeto-01',
    segmento: 'Clínica de Psicologia',
    tipo: 'Site Institucional',
    contexto: 'Site com foco em transmitir acolhimento, confiança e credibilidade, facilitando o agendamento de consultas.',
    imagem: '/imagens/site-alves.png',
    url: 'alvespsicologia.com.br/',
    site: 'https://alvespsicologia.com.br/',
  },
  {
    slug: 'projeto-02',
    segmento: 'Vidros e Esquadrias',
    tipo: 'Site Institucional',
    contexto: 'Site voltado à apresentação dos serviços e projetos realizados, com foco em gerar novos contatos.',
    imagem: '/imagens/site-dexti.png',
    url: 'dravic.com.br',
    site: 'https://site-dravic.vercel.app/',
  },
];

function MockupSite({ imagem, segmento, url }) {
  return (
    <div className={estilos.mockup}>
      <div className={estilos.mockupBarra}>
        <div className={estilos.mockupBotoes}>
          <span></span><span></span><span></span>
        </div>
        <div className={estilos.mockupUrl}>{url}</div>
      </div>
      <div className={estilos.mockupTela}>
        <img
          src={imagem}
          alt={`Screenshot do projeto ${segmento}`}
          className={estilos.mockupImagem}
        />
      </div>
    </div>
  );
}

function CardProjeto({ p, delay }) {
  const ref = useScrollReveal({ threshold: 0.15 });
  return (
    <div
      ref={ref}
      className={`${estilos.card} reveal-left reveal-delay-${delay}`}
    >
      <MockupSite imagem={p.imagem} segmento={p.segmento} url={p.url} />
      <div className={estilos.cardInfo}>
        <div className={estilos.cardTopo}>
          <span className={estilos.cardTipo}>{p.tipo}</span>
        </div>
        <h3 className={estilos.cardTitulo}>{p.segmento}</h3>
        <p className={estilos.cardContexto}>{p.contexto}</p>
        <a href={p.site} target="_blank" className={estilos.cardLink}>
          Ver projeto →
        </a>
      </div>
    </div>
  );
}

export default function Portfolio() {
  const labelRef     = useScrollReveal();
  const tituloRef    = useScrollReveal();
  const subtituloRef = useScrollReveal();
  const rodapeRef    = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="portfolio" className={estilos.portfolio}>
      <div className={estilos.fundo}>
        <div className={estilos.gradiente}></div>
      </div>
      <div className={`container ${estilos.conteudo}`}>
        <div className={estilos.cabecalhoSecao}>
          <span ref={labelRef} className="label-secao reveal">Portfólio</span>
          <h2 ref={tituloRef} className={`${estilos.titulo} reveal reveal-delay-1`}>
            Projetos que{' '}
            <span className="texto-gradiente">falam por si</span>
          </h2>
          <p ref={subtituloRef} className={`${estilos.subtitulo} reveal reveal-delay-2`}>
            Cada site que entregamos carrega atenção aos detalhes, foco no negócio do cliente e resultado de verdade.
          </p>
        </div>

        <div className={estilos.grade}>
          {projetos.map((p, i) => (
            <CardProjeto key={i} p={p} delay={i + 1} />
          ))}
        </div>

        <div ref={rodapeRef} className={`${estilos.rodape} reveal reveal-delay-2`}>
          <p className={estilos.rodapeTexto}>Portfólio em crescimento — novos projetos em breve.</p>
          <a
            href="https://wa.me/5511991648369?text=Olá!%20Tenho%20interesse%20em%20um%20projeto%20para%20o%20meu%20negócio.%20Pode%20me%20passar%20mais%20informações%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primario"
          >
            Vamos construir juntos?
          </a>
        </div>
      </div>
    </section>
  );
}