const express = require("express"); 
const app = express(); 
const PORT_SERVER = process.env.PORT ?? 3000;


app.use((req, res, next) => {
    console.log("-----------------------------------------");
    console.log(`[LOG] Nova Requisição: ${req.method} ${req.originalUrl}`);
    console.log("-----------------------------------------");
    next();
});


const handleNewItem = (req, res) => {
    const nome = req.params.nomeItem;
    let mensagem;
    if (nome) {
        mensagem = `
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                <h1 style="color: orange;">Forge Concluída! 🛠️</h1>
                <p>O item lendário <strong>"${nome}"</strong> foi adicionado ao seu inventário!</p>
            </body>
        `;
    } else {
        mensagem = `
            <body style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
                <h1 style="color: gray;">Forja Iniciada...</h1>
                <p>Você iniciou o processo de criação, mas esqueceu o nome. Item genérico criado.</p>
            </body>
        `;
    }
    
    res.send(mensagem);
};


app.get("/", (req, res) => {
    res.send(`
        <body style="font-family: Arial, sans-serif; background-color: #f4f4f4; text-align: center; padding: 50px;">
            <h1 style="color: #333;">✨ Portal de Aventuras Web ✨</h1>
            <p style="color: #555;">Sua jornada começa aqui. Navegue com sabedoria!</p>
            <p>Tente: /estoque, /procurar/EspadaMagica ou /novo-item/Armadura</p>
        </body>
    `);
});


app.get("/estoque", (req, res) => {
    res.send(`
        <h1 style="color: darkgreen;">🗺️ O Grande Estoque de Tesouros!</h1>
        <p>Tudo o que você pode comprar no nosso reino.</p>
    `);
});


app.get("/procurar/:itemProcurado", (req, res) => {
    const item = req.params.itemProcurado;
    
    res.send(`
        <body style="font-family: Arial, sans-serif; text-align: center; padding: 20px;">
            <h2 style="color: blue;">🔍 Buscando o item importante: ${item}</h2>
            <p>O servidor buscou nos reinos mais distantes e retornou a consulta de:</p>
            <pre>${item}</pre>
        </body>
    `);
});



app.get("/novo-item/:nomeItem", handleNewItem);


app.get("/novo-item", handleNewItem); 


app.listen(PORT_SERVER, (erro) => {
    if (erro) {
        console.error("❌ O Portal Falhou! Erro ao Iniciar.");
    } else {
        console.log(`✅ O Portal de Aventuras está ativo em: http://localhost:${PORT_SERVER}/`);
        console.log("Pronto para receber heróis (requisições)!");
    }
});