export const BUSINESS = {
  name: "Taller Gospodinoff",
  tagline: "Multimarcas",
  statusLine: [
    "Servicio Oficial CITROËN",
    "Servicio Especializado RENAULT & NISSAN",
    "Atendemos todas las marcas",
  ],
  yearsExperience: 25,
  region: "Maldonado y la región este de Uruguay",
  address:
    "Avda. Roosevelt pda. 20 casi Acuña de Figueroa, Punta del Este - Maldonado - Uruguay",
  phone: "42271626",
  phoneHref: "tel:+59842271626",
  whatsappHref: "https://wa.me/59842271626",
  email: "mecanica@gospodinoff.com.uy",
} as const;

export type NavLink = {
  label: string;
  href: string;
};

export const NAV_LINKS: NavLink[] = [
  { label: "Trayectoria", href: "#trayectoria" },
  { label: "Servicios", href: "#servicios" },
  { label: "Repuestos", href: "#repuestos" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Misión y Visión", href: "#mision" },
  { label: "BAIC", href: "#baic" },
  { label: "Contacto", href: "#contacto" },
];

export type QuickAction = {
  label: string;
  description: string;
  href: string;
};

export const QUICK_ACTIONS: QuickAction[] = [
  { label: "Llamar", description: "Hablá con el taller", href: BUSINESS.phoneHref },
  { label: "Cómo llegar", description: "Punta del Este, Maldonado", href: "#contacto" },
  {
    label: "Escribinos",
    description: "Contacto por email",
    href: `mailto:${BUSINESS.email}`,
  },
];
