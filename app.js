const express = require('express')
const app = express()
const port = 3000
 
app.use(express.json())

const alunos = [
    { 
        ra: 1010, nome: "Ana", turma:"DSM", 
        cursos: ['Javascrip', 'Java', 'Python']
    }, 
    { 
        ra: 1020, nome: "Bia", turma:"CO", 
        cursos: ['Banco', 'Ingles']
    }, 
    { 
        ra: 1030, nome: "Pablo", turma:"CDN", 
        cursos: ['Sistemas', 'Redes']
    }
];

app.post('/', (req, res) => {
    const {ra, nome, turma} = req.body;
    alunos.push({ra:ra, nome:nome, turma:turma, cursos:[]});
    res.status(201).send("Aluno adicionado com sucesso");
});


app.post('/cursos', (req, res) => {
    const {ra, curso} = req.body;
    const aluno = alunos.find(a => a.ra === req.params.ra);
    if (aluno){
        aluno.cursos.push(curso);
        res.status(201).send("Curso adicionado com sucesso");
    } else {
        res.status(404).send("Aluno não encontrado");
    }
    
});

 
app.put('/', (req, res) =>{
    const index = Alunos.findIndex(a => a.ra === req.query.ra);
    Alunos[index] = {ra: req.query.ra, cursos: req.body.cursos};
     res.status(201).send('Curso(os) adicionado com sucesso');
});


app.put('/curso', (req, res) => {
    const ra = parseInt(req.params.ra);
    const { antigo, novo } = req.body;
    const aluno = alunos.find(a => a.ra === ra);
    if (!aluno) return res.status(404).send('Aluno não encontrado');

    const index = aluno.cursos.indexOf(antigo);
    if (index === -1) return res.status(404).send('Curso antigo não encontrado');

    aluno.cursos[index] = novo;
    res.send('Curso alterado com sucesso');
});


app.delete('/aluno/:ra', (req, res) => {
    const ra = parseInt(req.params.ra);
    const index = alunos.findIndex(a => a.ra === ra);
    if (index === -1) return res.status(404).send('Aluno não encontrado');
    alunos.splice(index, 1);
    res.send('Aluno removido com sucesso');
});


app.delete('/curso', (req, res) => {
    const ra = parseInt(req.params.ra);
    const { curso } = req.body;
    const aluno = alunos.find(a => a.ra === ra);
    if (!aluno) return res.status(404).send('Aluno não encontrado');

    const index = aluno.cursos.indexOf(curso);
    if (index === -1) return res.status(404).send('Curso não encontrado');

    aluno.cursos.splice(index, 1);
    res.send('Curso removido com sucesso');
});


app.get('/', (req, res) => {
    res.send(alunos);
});


app.get('/aluno/:ra', (req, res) => {
    const ra = parseInt(req.params.ra);
    const aluno = alunos.find(a => a.ra === ra);
    if (!aluno) return res.status(404).send('Aluno não encontrado');
    res.send({
        nome: aluno.nome,
        turma: aluno.turma,
        cursos: aluno.cursos
    });
});


app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
});