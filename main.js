const express = require("express")
const app = express();
const mongoose = require("mongoose");
app.use(express.json());
// conexion DB
mongoose.connect("mongodb://localhost:27017/logindb", {
    // Las opciones useNewUrlParser y useUnifiedTopology ya no son necesarias en Mongoose 6+
    // pero pueden dejarse si se usa una versión anterior a Mongoose 6.0
})
    .then(() => {
        console.log('✅ Conectado a MongoDB exitosamente');
        // Aquí puedes iniciar tu servidor, por ejemplo:
        // app.listen(3000, () => console.log('Servidor en puerto 3000'));
    })
    .catch(err => {
        console.error('❌ Error de conexión a MongoDB:', err);
    });

//SCHEMA

const sch = {
    name: String,
    email: String,
    id: Number
}
const monmodel = mongoose.model("logindb", sch);

//POST

app.post("/post", async (req, res) => {
    console.log("Ingreso funcion post");

    const data = new monmodel({
        name: req.body.name,
        email: req.body.email,
        id: req.body.id
    });

    const val = await data.save();
    res.json(val);
})

app.listen(3000, () => {
    console.log("on port 3000")
})
