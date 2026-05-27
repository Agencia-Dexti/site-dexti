import estilos from './CTAFinal.module.css';
import { Mail } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';

function WhatsAppIcon({ size = 22, color = '#1C99F7' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.968-1.378A9.955 9.955 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 12 2Zm0 18a7.95 7.95 0 0 1-4.076-1.118l-.292-.174-3.027.842.857-2.943-.19-.302A7.96 7.96 0 0 1 4 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8Zm4.393-5.996c-.24-.12-1.418-.7-1.638-.779-.22-.08-.379-.12-.538.12-.16.24-.618.778-.758.937-.14.16-.279.18-.519.06-.24-.12-1.01-.368-1.922-1.168-.71-.617-1.19-1.374-1.33-1.614-.14-.24-.015-.37.105-.49.106-.107.24-.28.358-.42.116-.14.156-.24.236-.4.08-.16.04-.3-.02-.42-.059-.12-.537-1.298-.737-1.778-.194-.468-.354-.405-.5-.412-.14-.006-.3-.008-.46-.008-.16 0-.419.06-.638.3-.22.24-.836.819-.836 1.997 0 1.178.857 2.317.977 2.477.12.16 1.665 2.673 4.115 3.637 2.033.8 2.448.642 2.89.602.442-.04 1.45-.571 1.657-1.154.207-.583.207-1.083.147-1.183-.06-.1-.22-.16-.46-.28Z"
        stroke={color}
        strokeWidth="0"
        fill={color}
      />
    </svg>
  );
}

const canais = [
  {
    href: 'https://wa.me/5511991648369?text=Olá!%20Tenho%20interesse%20em%20um%20projeto%20para%20o%20meu%20negócio.%20Pode%20me%20passar%20mais%20informações%3F',
    externo: true,
    Icone: WhatsAppIcon,
    titulo: 'WhatsApp',
    desc: 'Resposta em minutos. Prefere agilidade? É por aqui.',
  },
  {
    href: 'mailto:ag.dexti@gmail.com',
    externo: false,
    Icone: Mail,
    titulo: 'E-mail',
    desc: 'ag.dexti@gmail.com — retorno em até 1 dia útil.',
  },
];

function CanalReveal({ item, delay }) {
  const ref = useScrollReveal({ threshold: 0.1 });
  return (
    <a
      ref={ref}
      href={item.href}
      target={item.externo ? '_blank' : undefined}
      rel={item.externo ? 'noopener noreferrer' : undefined}
      className={`${estilos.canal} reveal reveal-delay-${delay}`}
    >
      <div className={estilos.canalIconeWrapper}>
        <item.Icone size={22} strokeWidth={1.6} color="#1C99F7" />
      </div>
      <div className={estilos.canalInfo}>
        <span className={estilos.canalTitulo}>{item.titulo}</span>
        <span className={estilos.canalDesc}>{item.desc}</span>
      </div>
      <span className={estilos.canalSeta}>→</span>
    </a>
  );
}

export default function CTAFinal() {
  const labelRef     = useScrollReveal();
  const tituloRef    = useScrollReveal();
  const subtituloRef = useScrollReveal();
  const btnRef       = useScrollReveal({ threshold: 0.1 });
  const rodapeRef    = useScrollReveal({ threshold: 0.1 });

  return (
    <section id="contato" className={estilos.ctaFinal}>
      <div className={estilos.fundo}>
        <div className={estilos.gradienteRadial}></div>
        <div className={estilos.grade}></div>
        <div className={estilos.orbe1}></div>
        <div className={estilos.orbe2}></div>
      </div>

      <div className={`container ${estilos.conteudo}`}>
        <div className={estilos.interno}>
          <span ref={labelRef} className="label-secao reveal">Vamos conversar?</span>

          <h2 ref={tituloRef} className={`${estilos.titulo} reveal reveal-delay-1`}>
            Pronto para levar seu negócio ao{' '}
            <span className="texto-gradiente">próximo nível?</span>
          </h2>

          <p ref={subtituloRef} className={`${estilos.subtitulo} reveal reveal-delay-2`}>
            Fale com a Dexti agora mesmo. Sem enrolação, sem compromisso —
            apenas uma conversa sobre o seu projeto.
          </p>

          <div className={estilos.canais}>
            {canais.map((item, i) => (
              <CanalReveal key={i} item={item} delay={i + 2} />
            ))}
          </div>

          <a
            ref={btnRef}
            href="https://wa.me/5511991648369?text=Olá!%20Tenho%20interesse%20em%20um%20projeto%20para%20o%20meu%20negócio.%20Pode%20me%20passar%20mais%20informações%3F"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-primario ${estilos.ctaPrincipal} reveal reveal-delay-4`}
          >
            Quero meu projeto agora
          </a>

          <p ref={rodapeRef} className={`${estilos.rodape} reveal reveal-delay-5`}>
            Atendemos pequenas e médias empresas em todo o Brasil.
          </p>
        </div>
      </div>
    </section>
  );
}