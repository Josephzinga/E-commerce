import Container from "@/components/Container";
import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

const ContactPage = () => {
  return (
    <Container className="mt-[5rem] max-w-5xl lg:px-8 py-12 flex flex-col">
      <h1 className="text-4xl font-extrabold mb-6">Nous contacter</h1>
      <p className="text-lg text-gray-600 mb-10">
        Une question ? Un besoin particulier ? Nous sommes disponibles pour vous
        répondre rapidement.
      </p>

      <div className="grid md:grid-cols-2 gap-8">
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
          <Phone className="w-3 h-3 absolute top-2 left-2 text-emerald-500 visited:text-purple-400" />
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
