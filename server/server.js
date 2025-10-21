//Importaciones

import express from 'express'

const app = express();

const PORT = 8080;

const personas = [
    { name: "Maxi", edad: 37},
    { name: "Sandra", edad: 54},
    { name: "Ramon", edad: 65},
    { name: "Nicolas", edad: 22},
    {name: "Camila", edad: 21},
    { name: "Valeria", edad: 35},
    { name: "Noelia", edad: 36}
    
]

//MIDLEWARE
app.use(express.json())
app.use(express.urlencoded({extended:true}))

//MANEJO DE  RUTAS COMPLEJAS 
app.route('/personas2').get((req,res)=>{
    res.send("Te conectaste con el metodo GET")}).post((req,res)=>{
        res.send("Te conectaste por el metodo POST")
    })

//RUTAS

app.use(express.static('public'))


app.get('/personas',(req,res)=>{
    res.statusMessage = "LEST GOOO"
    res.status(201).json(personas)
})


app.post('/personas',(req,res)=>{
    console.log(req.body)
    const {name, edad} = req.body;
    if(!name || !edad){
        return res.status(405).json({menssaje:"Falta una de las entradas"})
    }
    const newPerson ={name, edad}
    personas.push(newPerson)
    res.status(201).json(newPerson)
    
})

app.get('/personas/:name',(req,res)=>{
    const name = req.params.name;
    console.log(name)
    const persona = personas.find(per => per.name==name)
    if(!persona){
        return res.status(404).json({messaje:"No hay persona con ese nombre"})
    }
    res.status(201).json(persona)
})



//LISTEN
app.listen(PORT,()=>{
    console.log(`The server is up and running with the port ${PORT}`)

})

