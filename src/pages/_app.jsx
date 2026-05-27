import '../styles/globals.css';
import WhatsAppButton from '../components/WhatsAppButton/WhatsAppButton';

export default function App({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <WhatsAppButton />
    </>
  );
}