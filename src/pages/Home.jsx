import CardHome from "./components/CardHome";
import Header from "./components/Header";
import SectionHome from "./components/SectionHome";
import Oque from "../assets/oque.png"
import Experiencia from "../assets/experiencia.png"
import Sobre from "../assets/sobre.png"
import Suporte from "../assets/suporte.png"
import { useState, useEffect } from "react";

export default function Home() {

    const card = [["Minhas Especialidades", "Manutenção, formatação, limpeza interna e upgrades como SSD e memória RAM.", Oque], ["Experiência técnica", "Atuação técnica com foco em desempenho, segurança e diagnóstico preciso.", Experiencia], ["Sobre a formação", "Tecnólogo em Redes de Computadores e Técnico em Eletrônica.", Sobre], ["Suporte e contato", "Suporte claro, orientações diretas e acompanhamento em todo o serviço.", Suporte]]

    const [isOpen, setIsOpen] = useState(false)

    function Open() {
        setIsOpen(true)
    }

    function Close() {
        setIsOpen(false)
    }

    return (
        <div className={`home ${isOpen ? "homeMenuOpen" : ""}`}>
            <Header isOpen={isOpen} setIsOpen={setIsOpen} Open={Open} Close={Close}/>
            <SectionHome />

            <div className="cards">
                {card.map((c, cIndex) => (
                    <CardHome
                        key={cIndex}
                        titulo={c[0]}
                        descricao={c[1]}
                        imagem={c[2]}
                    />
                ))}
            </div>
        </div>

    )
}