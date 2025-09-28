import { MapPin, Phone } from "lucide-react";

interface Props {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}
const data: Props[] = [
  {
    title: "Nous visité",
    subtitle: "Bamako, Mali",
    icon: (
      <MapPin className="text-gray-600 group-hover:text-muted-foreground transition-colors duration-100" />
    ),
  },
  {
    title: "Nous contacter",
    subtitle: "+223 95 24 81 06",
    icon: (
      <Phone className="text-gray-600 group-hover:text-muted-foreground transition-colors duration-100" />
    ),
  },
  {
    title: "Heure de travaille",
    subtitle: "Mon - Sat: 10:00 AM - 7:00 PM",
    icon: (
      <MapPin className="text-gray-600 group-hover:text-muted-foreground transition-colors duration-100" />
    ),
  },
  {
    title: "Nous envoyer un Email",
    subtitle: "futizingajoseph@gmail.com",
    icon: (
      <MapPin className="text-gray-600 group-hover:text-muted-foreground transition-colors duration-100" />
    ),
  },
];

const FooterTop = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 border-b border-border ">
      {data.map((item, index) => (
        <ContactItem
          key={index}
          icon={item.icon}
          title={item.title}
          subtitle={item.subtitle}
        />
      ))}
    </div>
  );
};

const ContactItem = ({ icon, title, subtitle }: Props) => {
  return (
    <div className="flex items-center gap-3 group hover:bg-gray-100 p-4 transition-colors hover:cursor-pointer">
      {icon}
      <div>
        <h3 className="font-semibold text-gray-900 group-hover:text-muted-foreground transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 text-sm mt-1 group-hover:text-gray-900 transition-colors">
          {subtitle}
        </p>
      </div>
    </div>
  );
};

export default FooterTop;
