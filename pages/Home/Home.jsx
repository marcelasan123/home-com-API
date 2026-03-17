import Header from "../../components/Header/Header";
import Banner from "../../components/Banner/Banner.jsx";
import Cards from "../../components/Cards/Cards.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import Titulo from "../../components/Titulo/Titulo.jsx";
import Footer from "../../components/Footer/Footer.jsx";
import { useState, useEffect } from "react";

export default function Home() {
    const [total, setTotal] = useState(0);
    const [livros, setLivros] = useState([]);

    // Função para buscar os livros
    async function buscarLivros() {
        let busca = await fetch("https://apps-api-livros.ucxocw.easypanel.host/livro?=machado", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });

        busca = await busca.json();
        setLivros(busca.livros);
        setTotal(busca.total);

        console.log("Livros carregados");
    }

    // Chama a função ao carregar o componente
    useEffect(() => {
        buscarLivros();
    }, []); // Chama uma vez quando o componente for montado

    return (
        <>
            <Header titulo="BOOKPLUS" />
            <Banner />
            <Titulo
                subtitulo="NOVIDADES"
                titulo="Destaques da Semana"
            />
            <div className="container mt-5">
                <div className="row g-4">
                    {/* Mapeando os livros da API para exibir */}
                    {livros.map((livro, index) => (
                        <div key={index} className="col-6 col-md-4 col-lg-3">
                            <Cards
                                titulo={livro.titulo}
                                descricao={livro.descricao}
                                imagem={livro.imagem || "/img1.png"} // Usa uma imagem padrão caso não tenha
                            />
                        </div>
                    ))}
                </div>
            </div>
            <Footer />
        </>
    );
}