import { Advantages } from "./components/Advantages/Advantages";
import { Faq } from "./components/Faq/Faq";
import { Footer } from "./components/Footer/Footer";
import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { Request } from "./components/Request/Request";
import { Reviews } from "./components/Reviews/Reviews";
import { Services } from "./components/Services/Services";
import { Steps } from "./components/Steps/Steps";

export const App = () => (
  <>
    <Header />
    <main>
      <Hero />
      <Services />
      <Advantages />
      <Steps />
      <Reviews />
      <Faq />
      <Request />
    </main>
    <Footer />
  </>
);
