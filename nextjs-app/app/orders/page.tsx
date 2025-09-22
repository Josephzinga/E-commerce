import { requiredUser } from "@/hooks/requiredUser";

// cette fonction recupére les infont de l'utilisater et verifie si il a accées à la page indiquer
const OrdersPage = async () => {
  await requiredUser();
  return <div>OrdersPage</div>;
};

export default OrdersPage;
