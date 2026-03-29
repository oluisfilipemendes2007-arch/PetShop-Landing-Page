"use client";

import useEmblaCarousel from "embla-carousel-react";
import {
  ChevronLeft,
  ChevronRight,
  Scissors,
  Syringe,
  CarTaxiFront,
  Hotel,
  Clock,
} from "lucide-react";
import { WhatsappLogo } from "@phosphor-icons/react/dist/ssr";

const services = [
  {
    title: "Banho e Tosa",
    description:
      "Mantenha seu pet limpo e bem cuidado com nossos serviços de banho e tosa. Oferecemos uma variedade de opções para atender às necessidades específicas do seu animal de estimação, garantindo que ele fique confortável e feliz durante todo o processo.",
    duration: "1h",
    price: "Preço: R$ 100 - R$ 200",
    icon: <Scissors />,
    linkText:
      "Olá, vi no site sobre banho e tosa e gostaria de mais informações",
  },
  {
    title: "Consulta Veterinária",
    description:
      "Oferecemos consultas veterinárias para garantir a saúde e o bem-estar do seu pet. Nossos veterinários experientes estão prontos para avaliar, diagnosticar e tratar uma variedade de condições de saúde, proporcionando cuidados personalizados para cada animal de estimação.",
    duration: "1h",
    price: "Preço: R$ 100 - R$ 200",
    icon: <Syringe />,
    linkText:
      "Olá, vi no site sobre consulta veterinária e gostaria de mais informações",
  },
  {
    title: "Taxi Pet",
    description:
      "Serviço de transporte especializado para pets, garantindo segurança e conforto durante o trajeto. Ideal para levar seu animal de estimação a consultas veterinárias, pet shops ou qualquer outro destino, proporcionando tranquilidade para você e bem-estar para seu amigo de quatro patas.",
    duration: "1h",
    price: "Preço: R$ 100 - R$ 200",
    icon: <CarTaxiFront />,
    linkText:
      "Olá, vi no site sobre taxi pet e gostaria de mais informações",
  },
  {
    title: "Hotel para Pets",
    description:
      "Serviço de hospedagem para pets, oferecendo um ambiente seguro e confortável para seu animal de estimação enquanto você estiver ausente. Nosso hotel para pets é equipado com instalações adequadas, cuidados personalizados e atenção dedicada para garantir que seu amigo de quatro patas se sinta em casa durante a sua estadia.",
    duration: "1h",
    price: "Preço: R$ 100 - R$ 200",
    icon: <Hotel />,
    linkText:
      "Olá, vi no site sobre hotel para pets e gostaria de mais informações",
  },
];

export function Services() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "start",
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 3 },
    },
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-white py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold select-none">Serviços</h2>
        </div>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {services.map((item, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 md:flex-[0_0_calc(100%/3)] px-3"
                >
                  <article className="bg-[#1e293b] text-white rounded-2xl p-6 flex flex-col h-full min-h-[200px]">
  
  <div className="flex gap-3 flex-1">
    <span className="text-3xl shrink-0">{item.icon}</span>

    <div>
      <h3 className="font-bold text-xl mb-2 select-none">
        {item.title}
      </h3>
      <p className="text-gray-300 text-sm select-none">
        {item.description}
      </p>
    </div>
  </div>

  <div className="w-full h-px bg-white/20 my-4" />

  <div className="flex items-center justify-between gap-3 mt-auto">
    <div className="flex items-center gap-2">
      <Clock className="w-4 h-4" />
      <span>{item.duration}</span>
    </div>

    <a
      target='_blank'
      href="https://wa.me/55991999999"
      className="flex items-center gap-2 bg-green-500 px-5 py-2 rounded-md text-xs"
    >
      <WhatsappLogo className="w-4 h-4" />
      Contato
    </a>
  </div>

</article>
                </div>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={scrollPrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-white flex items-center justify-center rounded-full shadow-lg w-10 h-10 -right-10"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>
        </div>
      </div>
    </section>
  );
}