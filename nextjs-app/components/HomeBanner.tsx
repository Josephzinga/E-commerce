import Title from "./Title";

const HomeBanner = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-5 mt-[4.8rem] ">
      <Title className="text-3xl md:text-4xl uppercase font-bold text-center">
        Boutique de vêtements et accessoires tendance.
      </Title>
      <h2 className="text-lg text-center text-ring tracking-wide max-w-[480px] font-semibold font-family-roboto">
        Découvrez des vêtements et accessoires tendance pour hommes, femmes et
        enfants, et profitez du meilleur du shopping en ligne à Bamako.
      </h2>
    </div>
  );
};

export default HomeBanner;
