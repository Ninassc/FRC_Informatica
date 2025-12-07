import PcHome from '../../assets/PCHome.png'
import Typed from "typed.js";
import { useEffect, useRef } from "react";

export default function SectionHome() {

    const line1 = useRef(null);
    const line2 = useRef(null);

    useEffect(() => {
        const typed1 = new Typed(line1.current, {
            strings: ["O suporte que você confia,"],
            typeSpeed: 55,
            showCursor: false,
            loop: true,
            backDelay: 7000, // tempo parado antes de reiniciar
        });

        const typed2 = new Typed(line2.current, {
            strings: ["a solução que você merece"],
            startDelay: 2100,
            typeSpeed: 55,
            showCursor: false,
            loop: true,
            backDelay: 4900,
        });

        return () => {
            typed1.destroy();
            typed2.destroy();
        };
    }, []);

    return (
        <>
            <section className="sectionHome">
                <div className="gridHome1">
                    <div className="titleHome">
                        <h1 className="h1-branco" ref={line1}></h1>
                        <h1 className="h1-verde" ref={line2}></h1>
                    </div>
                    <div className="pHome">
                        <p>
                            Especialista em manutenção, diagnóstico e otimização de computadores e notebooks. Soluções profissionais para melhorar o desempenho e a segurança dos seus equipamentos.
                        </p>
                    </div>
                    <div className="btnHome">
                        <a className="btn-servicos" href="servicos">
                            Serviços
                        </a>
                        <a className="btn-contato" href="contato">
                            Contato
                        </a>
                    </div>
                </div>

                <div className="gridHome2">
                    <div className="fundoHome">
                        <img src={PcHome} alt="PcHome" />
                    </div>
                </div>
            </section>
        </>
    )
}