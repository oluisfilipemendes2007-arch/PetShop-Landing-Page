import Image from "next/image";
import About1Img from '../../public/about-1.png';
import About2Img from '../../public/about-2.png';
import { CheckIcon, MapPin } from "lucide-react";
import { WhatsappLogo } from '@phosphor-icons/react/dist/ssr';

export function About() {
    return (
        <section className="bg-[#FDF6ec] py-16">
            <div className="container px-4 mx-auto grid-cols-1 lg:grid-cols-2 gap-12 items-center">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="relative">
                <div className="relative w-full h-[400px] rounded-3xl overflow-hidden">
                    <Image 
                    src={About1Img}
                    alt="Foto do cachhorro"
                    fill
                    quality={100}
                    className="object-cover hover:scale-110 duratior-300"
                    priority
                    />
                </div>

                <div className="absolute w-40 h-40 right-4 -bottom-8 border-4 overflow-hidden rounded-lg border-white">
                    <Image 
                    src={About2Img}
                    alt="Foto do cachorro2"
                    fill
                    quality={100}
                    priority
                    />
                </div>
            </div>

            <div className="space-y-6 mt-10">
                <h2 className="text-4xl font-bold">SOBRE</h2>

                <p>Localizado no coração de [Nome do Bairro], o [Nome do Pet Shop] oferece uma experiência completa de cuidados para cães, gatos e outros pequenos animais. Unimos conveniência com um atendimento técnico especializado para garantir a tranquilidade dos tutores.</p>

                <ul className="space-y-4">
                    <li className="flex items-center gap-2">
                        <CheckIcon className="text-red-500"/>
                        Aberto desde 2006,
                    </li>
                        <li className="flex items-center gap-2">
                        <CheckIcon className="text-red-500"/>
                        Equipe com mais de 10 veterinários.
                    </li>
                    <li className="flex items-center gap-2">
                        <CheckIcon className="text-red-500"/>
                        Qualidade é a nossa prioridade.
                    </li>
                </ul>

                <div className="flex gap-2">
                    <a 
                target='_blank'
                href="https://wa.me/55991999999"
                className="bg-[#E84C3D] text-white flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md"
                >
                    <WhatsappLogo className="w-5 h-5 text-white" />
                     Contato via whatsapp
                </a>
                <a
                target="_blank" 
                href="https://www.google.com/maps/place/O+Pentágono/@38.8718568,-77.0588472,17z/data=!3m2!4b1!5s0x89b7b7a32f363b2d:0x1c5f7b0ee3bc814d!4m6!3m5!1s0x89b7b6df29ed2c27:0xaf83d0f8c013532f!8m2!3d38.8718568!4d-77.0562669!16zL20vMDl3M2I?entry=ttu&g_ep=EgoyMDI2MDMyNC4wIKXMDSoASAFQAw%3D%3D"
                className=" text-black flex items-center justify-center w-fit gap-2 px-4 py-2 rounded-md"
                >
                    <MapPin className="w-5 h-5 text-black" />
                     Endereço da loja
                </a>
                </div>
                
                
            </div>

                </div>

            

            </div>
        </section>
    )
}