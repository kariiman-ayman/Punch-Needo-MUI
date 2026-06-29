import { useRef } from "react";
import { Hero, Learning, Products, Vision, Footer } from "../components";

const Home = () => {
  const productsRef = useRef<HTMLDivElement | null>(null);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <Hero onExploreClick={scrollToProducts} />
      <Learning />
      <Products refProp={productsRef} />
      <Vision />
      <Footer />
    </>
  );
};

export default Home;
