import Image from "next/image";

export function CtaBannerBaic() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden bg-ink text-white">
      <Image
        src="/images/baic_siver.png"
        alt="BAIC SUV on a dirt road in the countryside"
        fill
        className="object-cover object-center"
      />
      <div className="absolute inset-0 z-10 bg-gradient-to-r from-black to-transparent" />
      <div className="relative z-20 mx-auto w-full max-w-[1440px] px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        <div className="mr-auto flex max-w-xl flex-col gap-4 text-left">
          <h2 className="font-display text-3xl font-black uppercase leading-[1.05] sm:text-4xl">
            Expert Service for Your BAIC
          </h2>
          <p className="font-display text-sm font-bold uppercase tracking-wide text-steel-tint">
            Maintenance, diagnostics, repairs, and genuine parts.
          </p>
          <p className="text-sm text-white/80 sm:text-base">
            At Taller Gospodinoff, our team provides professional service designed to keep your
            BAIC performing at its best, whether you&apos;re driving in the city or exploring the
            countryside.
          </p>
        </div>
      </div>
    </section>
  );
}
