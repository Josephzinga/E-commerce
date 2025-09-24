import { categoriesData, quickLinksData } from "@/constants/indext";
import Container from "./Container";
import FooterTop from "./FooterTop";
import Logo from "./Logo";
import SocialMedia from "./SocialMedia";
import { Input } from "./ui/input";
import Link from "next/link";
import getSeverSideProps from "./GetSeverSideProps";

const Footer = () => {
  return (
    <footer className="bg-white border-t border-t-border font-family-roboto">
      <Container className="flex flex-col mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FooterTop />
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo>Tulos</Logo>
            <p className="text-gray-600 text-sm">
              Lorem ipsum dolor, sit amet consectetur adipisicing elit. Ipsam
              fugit facere magni voluptates minus voluptatibus, hic, explicabo
              voluptatem quasi architecto modi saepe quod aliquid molestias,
              itaque et cumque! Doloribus, numquam.
            </p>
            <SocialMedia
              className="text-slate-500"
              iconClassName="border-slate-500 hover:text-slate-700 hover:text-slate-700"
              tooltipClassNampe="bg-slate-500 text-white"
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">Quik Links</h3>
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
              Newsletter
            </h3>
            <p className="text-gray-600 text-sm mb-4">
              Subscribe to our newsletter to recieve updates and exclusive
              offers
            </p>
            <form action="submit" className="space-y-3">
              <Input
                type="email"
                placeholder="Enter your email"
                required
                className="w-full px-4 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-white"
              />
              <button
                type="submit"
                className="w-full bg-gray-900 text-white px-4 py-2 rounded-lg">
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
