const express = require('express')
const app = express()

app.use(express.json())

const tarefas = [
    {
        id: 1,
        titulo: "Estudar",
        descricao: "Estudar para prova",
        status: "CONCLUIDA"
    },
    {
      
        id: 2,
        titulo: "Fazer resumos",
        descricao: "Fazer resumos dos temas estudados",
        status: "EM ANDAMENTO"
      
    },
     {
      
        id: 3,
        titulo: "Realizar simulados",
        descricao: "Revizar e fazer testes referente aos temas",
        status: "PENDENTE"
      
    },


]

app.get("/tarefas", function(req, res){
    const status = req.query.status

    // se não passar query param, etorna todos. O ponto de ! inverte o valor
    // se o nome nao tiver valor ele é falso mas por conto do sinal de ! ele vira verdadeiro e executa oq esta no if
    if(!status){
        return res.json(tarefas)
    }

    const tarefasFiltradas = tarefas.filter(a =>
        a.status.toLowerCase().includes(status.toLowerCase())
    )

    res.json(tarefasFiltradas)

})

// buscar filme por id
app.get("/tarefas/:id", function(req, res){
    const id = parseInt(req.params.id) // O query parameter volta como um texto

    const tarefasFiltradas = tarefas.find(a => a.id == id)

    // se a variavel for nula é igual a falso, se tiver alguma coisa é verdade
    if(tarefas){
        return res.json(tarefasFiltradas)
    } else {
        res.status(404).json("Tarefa não encontrada")
    }
})


app.post("/tarefas", (req, res) => {
    const {titulo, descricao, status}= req.body;

    //validação
    if(!titulo || !descricao || !status ){
        return res.status(400).json({erro: "Todos os campos são obrigatórios"})

    }

    const novaTarefa = {
        id: tarefas.length + 1,
        titulo,
        descricao,
        status
       
    };
    tarefas.push(novaTarefa);
    return res.status(201).json(novaTarefa)
})

// atualizar tarefa
app.put("/tarefas/:id", function(req, res){
    const id = parseInt(req.params.id)
 
    const {titulo, descricao, status } = req.body

    

    // validação
    if(!titulo || !descricao || !status){
        return res.status(400).json("Todos os campos são obrigatórios")
    }

    // precisa descobrir em qual posição do array/lista o aluno esta pelo id
    const indexDasTarefas = tarefas.findLastIndex(a => a.id = id)

    // validação
    if(tarefas[indexDasTarefas].status === "CONCLUIDA"){
        return res.status(400).json("Não é possível alterar esta tarefa")
    }

    if(indexDasTarefas === -1){
        return res.status(404).json("Tarefas não encontrada")
    }

    // substitui os dados do aluno pelos novos dados da requisição
    tarefas[indexDasTarefas].titulo= titulo
    tarefas[indexDasTarefas].descricao = descricao
    tarefas[indexDasTarefas].status = status

    return res.json(tarefas[indexDasTarefas])

})

app.delete("/tarefas/:id", function(req, res){
    const id = parseInt(req.params.id)
    const index = tarefas.findIndex(a => a.id === id)

    if(index === -1){
        return res.status(404).json("Tarefa não encontrada")
    }
    // remove elementos a partir de um index, nesse caso ele remove um elemento a partir do index que foi informado
    // ex: frutas = ["maça", "banana", "uva", "abacaxi"]
    // frutas.splice(1, 2) essa função vai retornar o que foi removido
    // no caso banana e uva ele removeu 2 elementos depois do index 1
    //e a lista de frutas vai fica apenas ["maça", "banana"]
    const tarefaRemovida = tarefas.splice(index, 1)
    return res.status(204).json("Tarefa removida com sucesso")
})















































// Monitora/ escuta a porta 3000
app.listen(3000, function(){
    console.log("Servidor rodando na porta 3000!")
})