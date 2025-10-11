import Container from "@/components/Container";
import { Query } from "@/components/Queries";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact - Tulos",
  description: "Contactez notre service client par téléphone, email ou chat",
  keywords: "contact, service client, support, aide",
  openGraph: {
    title: "Contactez-nous - VotreBoutique",
    description: "Notre équipe est à votre écoute 7j/7",
    type: "website",
  },
  robots: "index, follow", // Autorise l'indexation
};

const ContactPage = () => {
  return (
    <Container className="mt-[5rem] max-w-5xl lg:px-8 py-12 flex flex-col">
      <h1 className="text-4xl font-extrabold mb-6">Nous contacter</h1>
      <p className="text-lg text-gray-600 mb-10">
        Une question ? Un besoin particulier ? Nous sommes disponibles pour vous
        répondre rapidement.
      </p>

      <form className="space-y-4 w-full max-w-xl lg:max-w-3xl text-lg md:text-lg  bg-slate-500/50 p-10 rounded-2xl">
        <div className="space-y-1.5">
          <Label htmlFor="name" className="ml-2">
            Nom
          </Label>
          <Input
            type="text"
            autoComplete="name"
            id="name"
            name="name"
            className="w-full px-3 py-2 border border-border rounded-md"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="email" className="ml-2">
            Email
          </Label>
          <Input
            type="email"
            autoComplete="email"
            id="email"
            name="email"
            className="w-full px-3 py-2 border border-border rounded-md"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="message" className="ml-2">
            Message
          </Label>
          <Textarea
            name="message"
            id="message"
            rows={7}
            className="w-full px-3 py-2 border border-border rounded-md resize-none"
            required
          />
        </div>
        <div className="w-full flex justify-center">
          <button
            type="submit"
            className="bg-gray-700 text-white px-6 py-3 rounded-md text-sm font-semibold hover:bg-gray-900 hoverEffect ">
            Envoyer votre message
          </button>
        </div>
      </form>

      <div className="grid md:grid-cols-2 gap-8 mt-4 md:mt-8">
        {/* Email */}
        <div className="flex items-start space-x-4">
          <Mail className="w-6 h-6 text-blue-600" />
          <div>
            <h2 className="font-bold text-xl">Email</h2>
            <a
              href="mailto:futizingajoseph@gmail.com"
              target="_blank"
              className="text-blue-500 underline hover:text-blue-700">
              futizingajoseph@gmail.com
            </a>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="flex items-start space-x-4 relative">
          <MessageCircle className="w-7 h-7 text-emerald-500" />
          <Phone className="w-3 h-3 absolute top-2 left-2 text-emerald-500 " />
          <div>
            <h2 className="font-bold text-xl">WhatsApp</h2>
            <a
              href="https://wa.me/22395248106"
              className="text-emerald-500 hover:text-emerald-700 underline md:hover:underline visited:text-purple-400"
              target="_blank">
              Discuter avec nous
            </a>
          </div>
        </div>

        {/* Téléphone */}
        <div className="flex items-start space-x-4">
          <Phone className="w-6 h-6 text-violet-600" />
          <div>
            <h2 className="font-bold text-xl">Téléphone</h2>
            <a
              href="tel:+22395248106"
              className="text-violet-500 hover:text-violet-700 underline visited:text-purple-400">
              +223 95 24 81 06
            </a>
          </div>
        </div>

        {/* Adresse (optionnelle) */}
        <div className="flex items-start space-x-4">
          <MapPin className="w-6 h-6 text-red-500" />
          <div>
            <h2 className="font-bold text-xl">Adresse</h2>
            <p className="text-gray-600">
              Rue 123, Quartier du centre, Bamako, Mali
            </p>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default ContactPage;
