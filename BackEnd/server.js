const express = require('express');

const app = express();

app.get('/',(req,res) => {
    res.send('Minha primeira API HelpDesk!');
}); 

app.get('/status',(req,res) =>{
    res.json({
        sistema: 'HelpDesk',
        online: true,
        porta: 3000,

    });
});

app.get('/sobre',(req,res) =>{
    res.json({
        sistema: 'HelpDesk',
        versao: '1.0',
        descricao: 'API para gerenciamento de chamados de TI'
    });
});

app.listen(3000,() => {
        console.log('Servidor rodando na porta 3000');
});