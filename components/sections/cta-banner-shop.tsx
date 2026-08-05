import Image from "next/image";

const ABOUT_POINTS = [
  {
    label: "Trayectoria",
    text: "Más de 25 años operando en la zona de Maldonado y la zona Este del país.",
  },
  {
    label: "Enfoque de Servicio",
    text: "Servicio oficial de la marca Citroën, además de brindar atención especializada para Renault y Nissan, cubriendo también todas las demás marcas del mercado.",
  },
  {
    label: "Filosofía de Atención",
    text: "Un equipo competente y comprometido que ofrece un servicio de calidad personalizado, adaptado a las necesidades y expectativas de cada cliente bajo los requisitos de las marcas.",
  },
] as const;

export function CtaBannerShop() {
  return (
    <section
      id="nosotros"
      className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white"
    >
      <Image
        src="/images/shop-section.png"
        alt="Vista general del taller con vehículos en elevadores"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black to-transparent" />
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mr-auto flex max-w-xl flex-col gap-6 text-left">
          <h2 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl">
            Acerca de Nosotros
          </h2>
          <div className="flex flex-col gap-5">
            {ABOUT_POINTS.map((point) => (
              <div key={point.label} className="flex flex-col gap-1">
                <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel-tint">
                  {point.label}
                </h3>
                <p className="text-sm text-white/80 sm:text-base">{point.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
