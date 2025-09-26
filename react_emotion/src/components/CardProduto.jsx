// src/components/CardProduto.jsx
import styled from "@emotion/styled";
import { useState } from "react";

/* ======= estilos (separados por componente) ======= */
const Card = styled.div`
  background: #ffffff;
  border-radius: 12px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.12);
  padding: 22px;
  width: 320px;
  text-align: center;
  transition: transform 0.18s ease, box-shadow 0.18s ease;
  &:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.16);
  }
`;

const NomeProduto = styled.h3`
  margin: 0 0 8px;
  font-size: 1.15rem;
  color: #202427;
`;

const Preco = styled.div`
  color: #198754;
  font-weight: 700;
  margin-bottom: 16px;
  font-size: 1.05rem;
`;

/* botão com estilo dinâmico via função que recebe props */
const Botao = styled.button((props) => ({
  border: "none",
  borderRadius: 8,
  padding: "12px 14px",
  width: "100%",
  fontSize: "1rem",
  fontWeight: 700,
  color: "#fff",
  cursor: "pointer",
  backgroundColor: props.adicionado ? "#198754" : "#6c757d",
  transition: "opacity 0.18s ease",
  ":hover": {
    opacity: 0.92,
  },
}));

/* ======= componente ======= */
export const CardProduto = ({
  nome = "Notebook Gamer",
  preco = "R$ 5.999,00",
}) => {
  const [adicionado, setAdicionado] = useState(false);

  return (
    <Card>
      <NomeProduto>{nome}</NomeProduto>
      <Preco>{preco}</Preco>
      <Botao
        type="button"
        adicionado={adicionado}
        onClick={() => setAdicionado((s) => !s)}
        aria-pressed={adicionado}
      >
        {adicionado ? "Adicionado ao carrinho" : "Adicionar ao carrinho"}
      </Botao>
    </Card>
  );
};
