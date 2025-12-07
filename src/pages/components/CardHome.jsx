import cardImg from "../../assets/card.png"

export default function CardHome(props) {
    const { titulo, descricao, imagem } = props
    return (
        <>
            <div className="card">
                <div className="imagem-card">
                    <img src={cardImg} alt="" />
                    <div className="content-card">
                        <div className="ajuste">
                            <h3>{titulo}</h3>
                        </div>
                        <p>{descricao}</p>
                        <img src={imagem} alt="" />
                    </div>
                </div>
            </div>

        </>
    )
}