import { useState } from 'react';
import estilos from './FAQ.module.css';
import { useScrollReveal } from '@/hooks/useScrollReveal';

const perguntas = [
  {
    pergunta: 'Quanto custa um site?',
    resposta: 'Cada projeto é único, por isso trabalhamos com orçamentos personalizados. Entre em contato e montamos uma proposta sob medida para o seu negócio — sem compromisso.',
  },
  {
    pergunta: 'Quanto tempo leva para ficar pronto?',
    resposta: 'Sites institucionais e landing pages ficam prontos em até 15 dias úteis após a aprovação do briefing e do pagamento inicial.',
  },
  {
    pergunta: 'Preciso entender de tecnologia para contratar?',
    resposta: 'Não! Cuidamos de tudo — do desenvolvimento à publicação. Você só precisa nos contar sobre o seu negócio.',
  },
  {
    pergunta: 'Vocês fazem manutenção após a entrega?',
    resposta: 'Sim. Oferecemos suporte após a entrega e também planos de manutenção mensal para quem precisar de atualizações frequentes.',
  },
  {
    pergunta: 'Consigo acompanhar o desenvolvimento?',
    resposta: 'Sim, você é parte do processo. Validamos cada etapa com você antes de avançar.',
  },
];

export default function FAQ() {
  const [aberto, setAberto] = useState(null);

  const labelRef     = useScrollReveal();
  const tituloRef    = useScrollReveal();
  const subtituloRef = useScrollReveal();
  const listaRef     = useScrollReveal({ threshold: 0.1 });
  const ctaRef       = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="faq" className={estilos.faq}>
      <div className={`container ${estilos.conteudo}`}>
        <div className={estilos.cabecalhoSecao}>
          <span ref={labelRef} className="label-secao reveal" style={{ color: '#1C99F7', borderColor: 'rgba(28,153,247,0.3)' }}>
            FAQ
          </span>
          <h2 ref={tituloRef} className={`${estilos.titulo} reveal reveal-delay-1`}>
            Perguntas frequentes
          </h2>
          <p ref={subtituloRef} className={`${estilos.subtitulo} reveal reveal-delay-2`}>
            Tire suas dúvidas antes de dar o próximo passo.
          </p>
        </div>

        <div ref={listaRef} className={`${estilos.lista} reveal reveal-delay-1`}>
          {perguntas.map((item, i) => (
            <div
              key={i}
              className={`${estilos.item} ${aberto === i ? estilos.itemAberto : ''}`}
              onClick={() => setAberto(aberto === i ? null : i)}
            >
              <div className={estilos.itemCabecalho}>
                <span className={estilos.itemPergunta}>{item.pergunta}</span>
                <span className={estilos.itemIcone}>{aberto === i ? '−' : '+'}</span>
              </div>
              <div className={estilos.itemResposta}>
                <p>{item.resposta}</p>
              </div>
            </div>
          ))}
        </div>

        <div ref={ctaRef} className={`${estilos.cta} reveal reveal-delay-2`}>
          <p className={estilos.ctaTexto}>Ainda tem dúvidas?</p>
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