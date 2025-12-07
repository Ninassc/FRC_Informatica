import Logo from '../../assets/Logo.png';
import { useState, useEffect } from "react";
import Menu from './Menu';

export default function Header(props) {

    const {isOpen, setIsOpen, Open, Close} = props

    return (
        <>
            <header>
                <nav>
                    <img src={Logo} alt="Logo" />
                    <div className="content-header">
                        <div className="links-header">
                            <a href="inicio">Início</a>
                            <a href="sobre">Sobre</a>
                            <a href="serviços">Serviços</a>
                            <a href="componentes">Componentes</a>
                            <a href="contato">Contato</a>
                        </div>
                        <a href='' className="telefone-header">
                            <svg width="23" height="23" viewBox="0 0 23 23" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1.75738 2.48511L3.9496 0.292892C4.34012 -0.0976326 4.97329 -0.0976319 5.36381 0.292892L9.21276 4.14184C9.60328 4.53236 9.60328 5.16552 9.21276 5.55605L6.63102 8.13778C6.23776 8.53105 6.14026 9.13184 6.38899 9.62929C7.82682 12.505 10.1586 14.8367 13.0343 16.2746C13.5317 16.5233 14.1325 16.4258 14.5258 16.0325L17.1075 13.4508C17.498 13.0603 18.1312 13.0603 18.5217 13.4508L22.3707 17.2997C22.7612 17.6903 22.7612 18.3234 22.3707 18.7139L20.1784 20.9062C18.0671 23.0175 14.7245 23.2551 12.3358 21.4635L8.60107 18.6625C6.85754 17.3548 5.30872 15.806 4.00107 14.0625L1.20002 10.3277C-0.59152 7.93903 -0.35397 4.59646 1.75738 2.48511Z" fill="black" />
                            </svg>
                            <h3>(31) 98867-0134</h3>
                        </a>
                    </div>
                    <div id='bars' className="button-menu" onClick={Open}>
                        <svg width="18" height="16" viewBox="0 0 18 16" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 3H16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                            <path d="M2 8H16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                            <path d="M2 13H16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                        </svg>
                    </div>
                </nav>
            </header>
            <Menu isOpen={isOpen} Close={Close}/>
        </>
    )
}
