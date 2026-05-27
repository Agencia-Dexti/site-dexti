import estilos from './Depoimentos.module.css';

export default function Depoimentos() {
  return (
    <section id="depoimentos" className={estilos.depoimentos}>
      <div className={`container ${estilos.conteudo}`}>
        <div className={estilos.cabecalhoSecao}>
          <span className="label-secao">Depoimentos</span>
          <h2 className={estilos.titulo}>
            O que nossos clientes{' '}
            <span className="texto-gradiente">dizem</span>
          </h2>
        </div>

        <div className={estilos.placeholder}>
          <div className={estilos.placeholderIcone}>
            <span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span><span>⭐</span>
          </div>
          <p className={estilos.placeholderTexto}>
            Estamos reunindo os feedbacks dos nossos clientes. Em breve você encontra aqui
            as experiências reais de quem já trabalhou com a Dexti.
          </p>

          <div className={estilos.cardsPreview}>
            {[1, 2, 3].map(n => (
              <div key={n} className={estilos.cardPreview}>
                <div className={estilos.cardPreviewAvatar}></div>
                <div className={estilos.cardPreviewLinhas}>
                  <div className={estilos.linha} style={{ width: '80%' }}></div>
                  <div className={estilos.linha} style={{ width: '60%' }}></div>
                  <div className={estilos.linha} style={{ width: '90%' }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={estilos.cta}>
          <p className={estilos.ctaTexto}>Quer ser o próximo?</p>
          <a
            href="https://wa.me/5511991648369?text=Olá!%20Tenho%20interesse%20em%20um%20projeto%20para%20o%20meu%20negócio.%20Pode%20me%20passar%20mais%20informações%3F"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primario"
          >
            Começar meu projeto
          </a>
        </div>
      </div>
    </section>
  );
}
