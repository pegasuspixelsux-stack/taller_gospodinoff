import Image from "next/image";

export function CtaBannerStore() {
  return (
    <section
      id="mision"
      className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white"
    >
      <Image
        src="/images/store.png"
        alt="Showroom del taller con vehículo en exhibición"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-l from-black to-transparent" />
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="ml-auto flex max-w-xl flex-col gap-6 text-right">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-steel-tint">
            Hacia dónde vamos
          </span>
          <h2 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl">
            Nuestra Misión y Visión
          </h2>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel-tint">
                Misión
              </h3>
              <p className="text-sm text-white/80 sm:text-base">
                Proveer atención de posventa de excelencia para vehículos Citroën, Renault y
                Nissan mediante un equipo comprometido que garantiza calidad, personalización y
                satisfacción en cada servicio.
              </p>
            </div>
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-sm font-bold uppercase tracking-wide text-steel-tint">
                Visión
              </h3>
              <p className="text-sm text-white/80 sm:text-base">
                Consolidarnos como el taller mecánico referente en la atención automotriz en el
                departamento de Maldonado y toda la zona este del país, fidelizando a nuestros
                clientes con la organización y las marcas que representamos.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
