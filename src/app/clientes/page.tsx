import { ClientsDashboard } from "@/components/ClientsDashboard";

export const metadata = {
  title: "Base de Clientes | Habita Studio",
  description: "Gestión de clientes, cotizaciones e imágenes de referencia de trabajos de Habita Studio.",
};

export default function ClientesPage() {
  return <ClientsDashboard />;
}
