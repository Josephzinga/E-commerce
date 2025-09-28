export const Section = ({
  icon: Icon,
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
  icon: React.ComponentType<any>;
}) => (
  <section className="mt-8 w-full flex flex-col">
    <h2 className="flex items-center text-2xl md:text-3xl font-bold text-gray-900 mb-3">
      <Icon className="w-6 h-6 mr-3 text-blue-600" /> {title}
    </h2>
    <div className="text-base md:text-lg text-gray-700 space-y-3 ml-3 md:ml-8">
      {children}
    </div>
  </section>
);
