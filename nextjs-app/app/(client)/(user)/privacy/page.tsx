import Container from "@/components/Container";
import { Section } from "@/components/Section";
import { BarChart, Database, Lock, Newspaper } from "lucide-react";
import { Metadata } from "next";

import React from "react";

export const metadata: Metadata = {
  title: "Confidentialité - VotreBoutique",
  description: "Protection de vos données personnelles",
};

const PrivacyPage = () => {
  return (
    <Container className="max-w-4xl flex flex-col mt-[5rem] ">
      <h1>Politique de Confidentialité & Vie privée</h1>
      <Section title="Collecte des informations" icon={Database}>
        <p>
          Nous collectons uniquement les informations nécessaires au traitement
          de vos commandes :
        </p>
        <ul className="list-disc">
          <li>Nom et prénom</li>
          <li>Adresse de livraison</li>
          <li>Numéro de téléphone</li>
          <li>Adresse email (si fournie)</li>
        </ul>
      </Section>
      <Section title="Utilisation des données" icon={BarChart}>
        <ul className="list-disc">
          <li>
            Vos informations sont utilisées uniquement pour le traitement des
            commandes, la livraison et, si vous le souhaitez, l’inscription à
            notre newsletter.
          </li>
          <li>
            Nous ne partageons jamais vos données avec des tiers sans votre
            consentement.
          </li>
        </ul>
      </Section>
      <Section title="Sécurité de données" icon={Lock}>
        <p>
          Nous prenons des mesures pour protéger vos données et éviter tout
          accès non autorisé.
        </p>
      </Section>
      <Section title="Newsletter" icon={Newspaper}>
        <p className="mb-4 md:mb-8">
          Si vous vous inscrivez, vous recevrez nos promotions et nouveautés.
          Vous pouvez vous désabonner à tout moment.
        </p>
      </Section>
    </Container>
  );
};

export default PrivacyPage;
