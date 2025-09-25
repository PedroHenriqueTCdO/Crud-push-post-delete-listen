// Query sao os itens do array e seus valores [name:"pedro"]
// quando se coloca : e considera uma const ou um let para se procurar pelo id ex
/* app.get('/usuarios/:id', (req, resp) => {
    console.log(req)
    resp.send('Voce acessou a rota Usuarios')
}) */

import express from 'express'
import cors from 'cors'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const app = express()
app.use(express.json())
app.use(cors())

app.get('/usuarios', async (req, res) => {
    const users = await prisma.user.findMany()
    res.json(users)
})

app.post('/usuarios', async (req, res) => {
    const user = await prisma.user.create({
        data: {
            name: req.body.name,
            age: req.body.age,
            email: req.body.email
        }
    })
    res.status(201).json(user)
})

app.put('/usuarios/:id', async (req, res) => {
    const user = await prisma.user.update({
        where: {
            id: req.params.id
        },
        data: {
            name: req.body.name,
            age: req.body.age,
            email: req.body.email
        }
    })

    res.status(200).json(user)
})
    app.delete('/usuarios/:id', async (req, res) => {
        await prisma.user.delete({
            where: {
                id: req.params.id,
            },
        })
        res.status(200).json({mensagem: 'Usuario foi deletado'})
    })


app.listen(3000, () => {
    console.log('Servidor rodando na porta 3000')
})


/*
p2077509_db_user
S58Gl9bO1UT7cQun 
*/