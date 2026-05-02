import Head from 'next/head';
import Cabecalho from '../components/Cabecalho/Cabecalho';
import Hero from '../components/Hero/Hero';
import Sobre from '../components/Sobre/Sobre';
import Servicos from '../components/Servicos/Servicos';
import ComoFunciona from '../components/ComoFunciona/ComoFunciona';
import Portfolio from '../components/Portfolio/Portfolio';
import Depoimentos from '../components/Depoimentos/Depoimentos';
import FAQ from '../components/FAQ/FAQ';
import CTAFinal from '../components/CTAFinal/CTAFinal';
import Rodape from '../components/Rodape/Rodape';

export default function Home() {
  return (
    <>
      <Head>
        <title>Dexti — Sites profissionais e automações inteligentes para PMEs</title>
        <meta
          name="description"
          content="A Dexti cria sites profissionais e automações inteligentes para pequenas e médias empresas. Entrega em até 15 dias. Fale com a gente!"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta property="og:title" content="Dexti — Sites profissionais para PMEs" />
        <meta property="og:description" content="Sites que convertem e automações que economizam tempo. Sem complicação." />
        <meta property="og:type" content="website" />
      </Head>

      <Cabecalho />

      <main>
        <Hero />
        <Sobre />
        <Servicos />
        <Portfolio />
        <ComoFunciona />
        {/*<Depoimentos />*/}
        <FAQ />
        <CTAFinal />
      </main>

      <Rodape />
    </>
  );
}
