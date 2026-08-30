import express, {} from "express";
import cors from "cors";
const app = express();
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST"],
}));
app.use(express.json());
const PORTA = process.env.PORT;
app.get("/", (req, res) => {
    res.json({
        message: "API funcionando!"
    });
});
app.get("/consulta/", async (req, res) => {
    const { cep } = req.query;
    try {
        const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
        if (!resposta.ok) {
            return res.status(resposta.status).json({
                error: "Erro ao consultar API externa"
            });
        }
        const dados = await resposta.json();
        res.json(dados);
    }
    catch (error) {
        res.status(500).json({
            error: "Erro ao conectar com API externa"
        });
    }
});
app.listen(PORTA, () => {
    console.log(`Servidor rodando na porta ${PORTA}`);
});
