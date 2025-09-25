import Title from "./Title";

const HomeBanner = () => {
  return (
    <div className="flex flex-col items-center justify-center gap-5 mt-[4.8rem] ">
      <Title className="text-3xl md:text-4xl uppercase font-bold text-center">
        Best Clothing Collection
      </Title>
      <p className="text-lg text-center text-ring tracking-wide max-w-[480px] font-semibold font-family-roboto">
        Fing everyting you need to look and feel your best, and shop the latest
        men&apos;s fashion and lifestyle products
      </p>
    </div>
  );
};

export default HomeBanner;
