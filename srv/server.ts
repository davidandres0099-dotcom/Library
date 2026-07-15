// configurando el puerto y los endpoints, escribiéndolo tú mismo en código.

// Importamos Express y los tipos Request/Response para tipar los parámetros
import express from 'express';
import type { Request, Response } from 'express';
import { connect } from './db.config.js';

//traen los routes
import authorsRoutes from './routes/authors.routes.js';
import publisherRoutes from './routes/publisher.routes.js';
import generesRoutes from './routes/genres.routes.js';
import booksRoutes from './routes/books.routes.js';
//cors es apra poder hacer peticiones al backend
import cors from 'cors';



//request todo lo que el cliente te envía:

// Creamos la instancia de la aplicación
const app = express();

// Middleware: permite que Express entienda JSON en el body de las peticiones
app.use(express.json());

//cors es apra poder hacer peticiones al backend
app.use(cors());

// Autoriza que el navegador llame a esta dirección local desde un origen externo (BAS)
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Private-Network', 'true');
  next();
});

// Endpoint de prueba: GET /api/tareas
app.get('/api/tareas', (req: Request, res: Response) => {
  res.json({ mensaje: 'lista de tareas' });
});

//pongo las rutas de los endpoitns
app.use('/authors', authorsRoutes);
app.use('/books', booksRoutes);
app.use('/genres', generesRoutes);
app.use('/publishers', publisherRoutes);




// Levantamos el servidor en el puerto 3000
app.listen(3000, () => {
  console.log('Servidor corriendo en http://localhost:3000');
}); 


/*
const conn = await connect();
//await se pone ya que puse el promes 

conn.exec("SELECT TABLE_NAME FROM SYS.TABLES WHERE SCHEMA_NAME = 'BIBLIOTECA_1'", [], function (error, resultado) {
        //este query me trae las tablas que existen 
  if (error) {//si la query falla
    console.log('Hubo un error:');
    console.log(error);
  } else {//si no me muestra esto 
    console.log('Estas son las tablas:');
    console.log(resultado);
  }

});*/
