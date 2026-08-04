import { ServiceCard } from "@/components/ui/service-card";

const SERVICES = [
  {
    id: "diagnostico",
    title: "Diagnóstico",
    description:
      "Escaneo computarizado para identificar fallas con precisión antes de intervenir.",
  },
  {
    id: "sintonizacion",
    title: "Sintonización",
    description:
      "Puesta a punto del motor para recuperar potencia, respuesta y eficiencia de combustible.",
  },
  {
    id: "mantenimiento",
    title: "Mantenimiento multimarcas",
    description:
      "Service completo para Citroën, Renault, Nissan y todas las marcas, con piezas originales.",
  },
  {
    id: "autolavado",
    title: "Autolavado",
    description: "Lavado y detailing para que tu auto salga del taller tan cuidado como entró.",
  },
] as const;

export function ServicesGrid() {
  return (
    <div className="grid gap-6 px-4 pb-16 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-0 lg:pb-24">
      {SERVICES.map((service) => (
        <ServiceCard
          key={service.id}
          id={service.id}
          title={service.title}
          description={service.description}
        />
      ))}
    </div>
  );
}
