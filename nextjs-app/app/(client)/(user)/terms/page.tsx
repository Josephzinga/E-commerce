import Container from "@/components/Container";
import { Section } from "@/components/Section";
import {
  Cog,
  CreditCardIcon,
  Globe,
  RefreshCw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Conditions générales de vente",
  description: "Consultez nos conditions générales de vente et d'utilisation",
  robots: "index, follow", // Important pour la transparence
  openGraph: {
    type: "website",
    title: "Conditions générales - Tulos",
    description: "Document légal régissant l'utilisation de nos services",
  },
};

const TermsPage = () => {
  return (
    <Container className="flex flex-col mt-[5rem] max-w-4xl">
      <h1 className="text-3xl md:text-4xl">Terms & Conditions</h1>
      <Section title="Introduction" icon={Cog}>
        <p>
          Bienvenue sur <strong className="font-bold">TULOS</strong>. En
          accédant à notre site et en effectuant vos achats, vous acceptez nos
          conditions générales d’utilisation. Merci de lire attentivement ces
          termes avant d’utiliser nos services.
        </p>
      </Section>
      <Section title="Utilisation du site" icon={Globe}>
        <ul className="list-disc">
          <li>
            Ce site est destiné à l’achat de vêtements, chaussures et
            accessoires.
          </li>
          <li>
            Vous vous engagez à fournir des informations exactes lors de vos
            commandes (nom, adresse, numéro de téléphone, etc.).
          </li>
        </ul>
      </Section>
      <Section title="Prix & Paiement" icon={CreditCardIcon}>
        <ul className="list-disc">
          <li>Tous les prix affichés sont en Franc CFA (XOF).</li>
          <li>
            Le paiement s’effectue au moment de la livraison (paiement à la
            réception) ou via les moyens indiqués sur le site.
          </li>
        </ul>
      </Section>
      <Section title="Livraison" icon={Truck}>
        <ul className="list-disc">
          <li>La livraison est disponible dans tout Bamako.</li>
          <li>
            Les délais varient entre 24h et 72h selon la disponibilité des
            articles.
          </li>
        </ul>
      </Section>
      <Section title="Retours & Échanges" icon={RefreshCw}>
        <ul className="list-disc">
          <li>
            Vous pouvez retourner un article sous 7 jours s’il présente un
            défaut ou s’il ne correspond pas à votre commande.
          </li>
          <li>
            Les articles doivent être non portés et dans leur emballage
            d’origine.
          </li>
        </ul>
      </Section>
      <Section title="Responsabilité" icon={ShieldCheck}>
        <ul className="list-disc mb-4 md:mb-8">
          <li>
            Nous faisons tout notre possible pour vous offrir des produits de
            qualité.
          </li>
          <li>
            [Nom de ta boutique] ne peut être tenu responsable des retards dus à
            des circonstances indépendantes de notre volonté (grève, problème de
            transport, etc.).
          </li>
        </ul>
      </Section>
    </Container>
  );
};

export default TermsPage;
