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
import tutor1 from '../../public/tutor1.png';
import tutor2 from '../../public/tutor1.png';
import Image from "next/image";

const testimonials = [
    {
        content:"Desde que comecei a levar meu cachorro para o pet shop, ele se tornou mais feliz e saudável. O atendimento é excelente e os serviços são de alta qualidade. Recomendo a todos os tutores de pets!",
      author: "Mario Dias",
      role: "Tutora da Mel, uma Golden Retriever",
      image: tutor2,
},
    {
        content:"A primeira vez que levei minha Border para o pet shop, fiquei impressionada com o cuidado e a atenção que ela recebeu. O ambiente é limpo e acolhedor, e os funcionários são muito atenciosos. Minha Luma adorou a experiência e eu me sinto tranquila sabendo que ela está em boas mãos.",
      author: "Marcio Dias",
      role: "Tutora da Luna, uma Border Collie",
      image: tutor1,
},
];

export function Testimonials () {

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true
  });

  function scrollPrev() {
    emblaApi?.scrollPrev();
  }

  function scrollNext() {
    emblaApi?.scrollNext();
  }

  return (
    <section className="bg-[#FFD449] py-16">
      <div className="container mx-auto px-4">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-center select-none">Depoimentos dos nossos clientes</h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((item, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] min-w-0 px-3"
                >
                  <article className="bg-[#1e293b] text-white rounded-2xl p-6 flex flex-col h-full min-h-[200px]">
                    <div className="flex flex-col items-center text-center space-y-4">
                        <div className="relative w-24 h-24">
                            <Image
                            src={item.image}
                            alt={item.author}
                            fillsizes="96px"
                            className="object-cover rounded-full"
                            />
                        </div>
                        <div>
                        <p className="text-gray-200 py-3">{item.content}</p>
                        <p className="font-bold">{item.author}</p>
                        <p className="text-sm text-gray-400">{item.role}</p>
                        </div>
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