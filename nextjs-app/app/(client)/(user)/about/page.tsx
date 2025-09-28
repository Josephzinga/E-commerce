import Container from "@/components/Container";
import { CheckCircle, Truck, Shirt, Users, Cog } from "lucide-react";
import { Section } from "@/components/Section";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "À propos - Tulos",
  description: "Decouvrez notre histoire, notre mission et notre équipe",
  keywords: "à propos, équipe, histoire, valeurs, mission",
  openGraph: {
    title: "À propos de Tulos",
    description: "Apprenez-en plus sur notre entreprise et nos valuers",
    type: "website",
  },
};

export const AboutPage = () => {
  return (
    <Container className="mt-[5rem] max-w-4xl px-3 l flex flex-col ">
      <h1 className="text-4xl md:text-5xl font-extrabold">
        Bienvenue chez{" "}
        <span className="bg-gradient-to-br from-blue-500 to-violet-500 bg-clip-text text-transparent">
          TULOS
        </span>
      </h1>
      <p
        id="joseph"
        className="mt-4 text-lg md:text-xl lg:text-2xl  font-semibold text-gray-600 text-center">
        Boutique de mode à Bamako, spécialisée dans les vêtements, chaussures et
        accessoires tendance. Livraison partout à Bamako 🚚.
      </p>

      <Section icon={Users} title="À propos de nous">
        <p>
          Nous proposons un large choix de t-shirts, jeans, vestes, chemises,
          pantalons (tissu et jeans) ainsi que des accessoires tendance,
          soigneusement sélectionnés pour répondre à vos besoins.
        </p>
      </Section>

      <Section icon={Shirt} title="Notre spécialité">
        <p>
          La qualité de nos articles et la diversité de nos collections. Du look
          décontracté au style professionnel, vous trouverez toujours une pièce
          qui vous correspond.
        </p>
      </Section>

      <Section icon={Cog} title="Nos compétences et notre fiabilité">
        <ul className="list-disc ml-6 ">
          <li>Équipe passionnée, à l’écoute de vos besoins.</li>
          <li>Produits authentiques et durables.</li>
          <li>Service client réactif et personnalisé.</li>
        </ul>
      </Section>

      <Section icon={CheckCircle} title="Pourquoi nous choisir ?">
        <div className="grid md:grid-cols-2 gap-4">
          <div>✅ Large choix de vêtements et accessoires.</div>
          <div>✅ Prix compétitifs pour tous les budgets.</div>
          <div>✅ Livraison rapide et fiable dans tout Bamako.</div>
          <div>✅ Achat en ligne simple et sécurisé.</div>
        </div>
      </Section>

      <Section icon={Truck} title="Notre vision">
        <p className="mb-4 md:mb-8">
          Chez TULOS, notre mission est de rendre la mode accessible à tous à
          Bamako, tout en garantissant la qualité, la fiabilité et une
          expérience d’achat agréable, en boutique comme en ligne.
        </p>
      </Section>
    </Container>
  );
};

export default AboutPage;
