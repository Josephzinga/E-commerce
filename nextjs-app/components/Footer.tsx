import { categoriesData, quickLinksData } from "@/constants/indext";
import Container from "./Container";
import FooterTop from "./FooterTop";
import Logo from "./Logo";
import SocialMedia from "./SocialMedia";
import { Input } from "./ui/input";
import Link from "next/link";
import { roboto } from "@/app/layout";
import ParticlesFooterBackground from "./FooterParticlesBackground";

const Footer = () => {
  return (
    <footer
      className={`relative bg-transparen border-t border-t-border font-[400] ${roboto.variable}`}>
      <div className="absolute inset-0 w-full h-full bg-slate-300/50 -z-40 " />
      <Container className="flex flex-col mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FooterTop />
        <div className="py-12 grid grid-cols-1 text-center md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo>Tulos</Logo>
            <p className="text-gray-600 text-sm text-left md:text-center">
              La qualité de nos articles et la diversité de nos collections. Du
              look décontracté au style professionnel, vous trouverez toujours
              une pièce qui vous correspond.
            </p>
            <SocialMedia
              className="text-slate-500"
              iconClassName="border-slate-500 hover:text-slate-700 hover:text-slate-700"
              tooltipClassNampe="bg-slate-500 text-white"
            />
          </div>
          <div className="text-center ">
            <h3 className="font-semibold text-gray-900 mb-4">Liens rapides</h3>
            <div className="flex flex-col gap-3">
              {quickLinksData.map((item) => (
                <Link
                  key={item.title}
                  href={item?.href}
                  className="text-slate-500 hover:text-gray-900 text-sm font-medium">
                  {item?.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Categories</h3>
            <div className="flex flex-col gap-3">
              {categoriesData.map((item) => (
                <Link
                  key={item.title}
                  href={`/category${item?.href}`}
                  className="text-slate-500 hover:text-gray-900 text-sm font-medium">
                  {item?.title}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="font-semibold text-muted-foreground mb-4">
              Lettre d&apos;information
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Abonnez-vous à notre newsletter pour recevoir des mises à jour et
              des offres exclusives
            </p>
            <form action="submit" className="space-y-3">
              <Input
                type="email"
                placeholder="Entrez voutre email"
                required
                className="w-full px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg">
                S&apos;abonner
              </button>
            </form>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
