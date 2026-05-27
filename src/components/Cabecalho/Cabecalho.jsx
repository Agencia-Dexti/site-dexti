import { useState, useEffect } from 'react';
import estilos from './Cabecalho.module.css';

export default function Cabecalho() {
  const [rolado, setRolado] = useState(false);
  const [menuAberto, setMenuAberto] = useState(false);

  useEffect(() => {
    const aoRolar = () => setRolado(window.scrollY > 40);
    window.addEventListener('scroll', aoRolar);
    return () => window.removeEventListener('scroll', aoRolar);
  }, []);

  const links = [
    { href: '#sobre', texto: 'Sobre' },
    { href: '#servicos', texto: 'Serviços' },
    { href: '#portfolio', texto: 'Portfólio' },
    { href: '#como-funciona', texto: 'Como Funciona' },
    { href: '#faq', texto: 'FAQ' },
  ];

  return (
    <header className={`${estilos.cabecalho} ${rolado ? estilos.rolado : ''}`}>
      <div className={`container ${estilos.interno}`}>
        <a href="#" className={estilos.logo}>
          <img src="/imagens/logo-header.svg" alt="Logotipo Dexti" className={estilos.logoImagem} />
        </a>

        <nav className={`${estilos.nav} ${menuAberto ? estilos.navAberto : ''}`}>
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={estilos.linkNav}
              onClick={() => setMenuAberto(false)}
            >
              {link.texto}
            </a>
          ))}
          <a
            href="https://wa.me/5511991648369?text=Olá!%20Tenho%20interesse%20em%20um%20projeto%20para%20o%20meu%20negócio.%20Pode%20me%20passar%20mais%20informações%3F"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn-primario ${estilos.btnCabecalho}`}
          >
            Falar no WhatsApp
          </a>
        </nav>

        <button
          className={`${estilos.menuHamburguer} ${menuAberto ? estilos.aberto : ''}`}
          onClick={() => setMenuAberto(!menuAberto)}
          aria-label="Abrir menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
}
