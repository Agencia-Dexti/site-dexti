import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head>
        <meta charSet="UTF-8" />
        <meta name="description" content="Sites profissionais e automações inteligentes para pequenas e médias empresas. A Dexti transforma a presença digital do seu negócio." />
        <link rel="icon" href="/favicon-dexti.ico" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
