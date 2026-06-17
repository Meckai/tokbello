import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Sobre from "@/components/Sobre";
import Servicos from "@/components/Servicos";
import Galeria from "@/components/Galeria";
import Depoimentos from "@/components/Depoimentos";
import Localizacao from "@/components/Localizacao";
import Footer from "@/components/Footer";
import WhatsappFloat from "@/components/WhatsappFloat";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-1 flex-col">
        <Hero />
        <Sobre />
        <Servicos />
        <Galeria />
        <Depoimentos />
        <Localizacao />
      </main>
      <Footer />
      <WhatsappFloat />
    </>
  );
}
