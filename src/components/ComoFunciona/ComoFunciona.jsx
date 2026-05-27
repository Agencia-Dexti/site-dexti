import estilos from './ComoFunciona.module.css';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const passos = [
  {
    numero: '01',
    titulo: 'Conversa inicial',
    descricao: 'Você nos conta sobre o seu negócio e o que precisa. Sem formulários complicados — é só uma conversa.',
  },
  {
    numero: '02',
    titulo: 'Proposta sob medida',
    descricao: 'Montamos uma proposta personalizada com prazo e valor claros. Sem surpresas.',
  },
  {
    numero: '03',
    titulo: 'Desenvolvimento',
    descricao: 'A equipe entra em ação. Você acompanha o progresso e valida cada etapa.',
  },
  {
    numero: '04',
    titulo: 'Entrega e suporte',
    descricao: 'Seu projeto no ar, pronto para gerar resultados. E a gente continua do seu lado.',
  },
];

function Passo({ p, i, delay }) {
  const ref = useScrollReveal({ threshold: 0.15 });
  return (
    <div ref={ref} className={`${estilos.passo} reveal reveal-delay-${delay}`}>
      <div className={estilos.passoCabecalho}>
        <div className={estilos.passoNumero}>{p.numero}</div>
        {i < passos.length - 1 && (
          <div className={estilos.passoConector}></div>
        )}
      </div>
      <h3 className={estilos.passoTitulo}>{p.titulo}</h3>
      <p className={estilos.passoDesc}>{p.descricao}</p>
    </div>
  );
}

export default function ComoFunciona() {
  const labelRef     = useScrollReveal();
  const tituloRef    = useScrollReveal();
  const subtituloRef = useScrollReveal();
  const ctaRef       = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="como-funciona" className={estilos.como}>
      <div className={estilos.fundo}>
        <div className={estilos.gradiente}></div>
        <div className={estilos.orbe1}></div>
        <div className={estilos.orbe2}></div>
      </div>

      <div className={`container ${estilos.conteudo}`}>
        <div className={estilos.cabecalhoSecao}>
          <span ref={labelRef} className="label-secao reveal">Como Funciona</span>
          <h2 ref={tituloRef} className={`${estilos.titulo} reveal reveal-delay-1`}>
            Do primeiro contato ao seu site no ar —{' '}
            <span className="texto-gradiente">simples assim</span>
          </h2>
          <p ref={subtituloRef} className={`${estilos.subtitulo} reveal reveal-delay-2`}>
            Sem burocracia, sem complicação. Um processo pensado para funcionar para quem tem um negócio para cuidar.
          </p>
        </div>

        <div className={estilos.passos}>
          {passos.map((p, i) => (
            <Passo key={i} p={p} i={i} delay={i + 1} />
          ))}
        </div>

        <div ref={ctaRef} className={`${estilos.cta} reveal reveal-delay-2`}>
          <a
            href="https://wa.me/5511991648369?text=Olá!%20Tenho%20interesse%20em%20um%20projeto%20para%20o%20meu%20negócio.%20Pode%20me%20passar%20mais%20informações%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primario"
          >
            Quero meu projeto
          </a>
        </div>
      </div>
    </section>
  );
}