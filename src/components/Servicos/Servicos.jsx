import estilos from './Servicos.module.css';
import { Building2, MousePointerClick, ShoppingBag, Workflow } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const servicos = [
  {
    Icone: Building2,
    titulo: 'Site Institucional',
    descricao: 'Sua empresa com presença profissional no Google. Apresente seus serviços, conquiste credibilidade e seja encontrado por quem já está procurando o que você oferece.',
    ideal: 'Empresas, prestadores de serviço, escritórios e autônomos.',
    destaque: false,
  },
  {
    Icone: MousePointerClick,
    titulo: 'Landing Page',
    descricao: 'Uma página focada em um único objetivo: converter visitantes em contatos, clientes ou vendas. Perfeita para campanhas, lançamentos e anúncios.',
    ideal: 'Quem investe em tráfego pago ou quer capturar leads com agilidade.',
    destaque: false,
  },
  {
    Icone: ShoppingBag,
    titulo: 'Loja Virtual',
    descricao: 'Venda online com uma loja completa, segura e fácil de gerenciar. Seus produtos disponíveis 24h por dia, para qualquer lugar do Brasil.',
    ideal: 'Negócios que querem vender produtos físicos ou digitais online.',
    destaque: false,
  },
  {
    Icone: Workflow,
    titulo: 'Automações Inteligentes',
    descricao: 'Reduza tarefas repetitivas e ganhe tempo para o que realmente importa. Automatize respostas, agendamentos, cobranças e muito mais — de forma simples e eficiente.',
    ideal: 'Negócios que querem escalar sem contratar mais pessoas.',
    destaque: false,
  },
];

function CardServico({ s, delay }) {
  const ref = useScrollReveal({ threshold: 0.1 });
  return (
    <div
      ref={ref}
      className={`${estilos.card} ${s.destaque ? estilos.cardDestaque : ''} reveal-left reveal-delay-${delay}`}
    >
      {s.destaque && <div className={estilos.labelDestaque}>Mais popular</div>}
      <div className={estilos.cardIcone}>
        <s.Icone size={30} strokeWidth={1.5} color="#1C99F7"/>
      </div>
      <h3 className={estilos.cardTitulo}>{s.titulo}</h3>
      <p className={estilos.cardDesc}>{s.descricao}</p>
      <div className={estilos.cardIdeal}>
        <span className={estilos.idealLabel}>Ideal para:</span>
        <span className={estilos.idealTexto}>{s.ideal}</span>
      </div>
    </div>
  );
}

export default function Servicos() {
  const labelRef    = useScrollReveal();
  const tituloRef   = useScrollReveal();
  const subtituloRef = useScrollReveal();
  const rodapeRef   = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="servicos" className={estilos.servicos}>
      <div className={estilos.fundo}>
        <div className={estilos.gradiente}></div>
      </div>

      <div className={`container ${estilos.conteudo}`}>
        <div className={estilos.cabecalhoSecao}>
          <span ref={labelRef} className="label-secao reveal">Serviços</span>
          <h2 ref={tituloRef} className={`${estilos.titulo} reveal reveal-delay-1`}>
            O que a Dexti faz pelo{' '}
            <span className="texto-gradiente">seu negócio</span>
          </h2>
          <p ref={subtituloRef} className={`${estilos.subtitulo} reveal reveal-delay-2`}>
            Soluções digitais pensadas para quem precisa de resultado, não de complicação.
          </p>
        </div>

        <div className={estilos.grade}>
          {servicos.map((s, i) => (
            <CardServico key={i} s={s} delay={i + 1} />
          ))}
        </div>

        <div ref={rodapeRef} className={`${estilos.rodapeSecao} reveal reveal-delay-2`}>
          <p className={estilos.rodapeTexto}>Não sabe qual é o ideal para você?</p>
          <a
            href="https://wa.me/5511991648369?text=Olá!%20Tenho%20interesse%20em%20um%20projeto%20para%20o%20meu%20negócio.%20Pode%20me%20passar%20mais%20informações%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primario"
          >
            Fale com a gente
          </a>
        </div>
      </div>
    </section>
  );
}