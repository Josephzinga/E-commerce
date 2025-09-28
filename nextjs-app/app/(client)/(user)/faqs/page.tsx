import Container from "@/components/Container";
import Title from "@/components/Title";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqsData } from "@/constants/indext";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "FAQ - Questions fréquentes - Tulos",
  description: "Réponses à vos questions les plus courantes",
  openGraph: {
    title: "FAQ - Questions fréquentes - Tulos",
    description: "Réponses à vos questions les plus courantes",
    type: "website",
    url: "http://localhost:3000/faqs",
  },
  twitter: {
    card: "summary",
    title: "FAQ - Questions fréquentes - Tulos",
    description: "Réponses à vos questions les plus courantes",
  },
  alternates: {
    canonical: "http://localhost:3000/faqs",
  },
};

const FaqsPage = () => {
  return (
    <Container className="max-w-4xl sm:px-6 lg:px-8 py-12 flex flex-col mt-[5rem] ">
      <Title>Foire Aux Questions (FAQ)</Title>
      <Accordion
        type="single"
        collapsible
        defaultValue="item-0"
        className="w-full">
        {faqsData.map((faqs, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="group">
            <AccordionTrigger className="text-left text-lg font-semibold text-gray-900/80 group-hover:text-gray-900 hover:no-underline hoverEffect">
              {faqs.question}
            </AccordionTrigger>
            <AccordionContent className="text-gray-600">
              {faqs.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Container>
  );
};

export default FaqsPage;
