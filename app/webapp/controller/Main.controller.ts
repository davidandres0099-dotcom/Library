    import Controller from "sap/ui/core/mvc/Controller";
    import JSONModel from "sap/ui/model/json/JSONModel";
    import type Button from "sap/m/Button";

    /**
     * @namespace biblioteca.controller
     */

    //AUTOR 
    export default class Main extends Controller {

        public onInit(): void {

        }

        public async onEliminarAuthor (oEvent: any): Promise<void> {
            const boton = oEvent.getSource() as Button;
            // Leer el dato personalizado que pegamos en el XML (ej. "authors", "genres", etc.)
            // Obtener el contexto de la fila, usando la entidad como nombre de modelo
            const contexto = boton.getBindingContext("authors");
            const id = contexto?.getProperty("ID");

            // Eliminar en el backend
            await fetch(`http://localhost:3000/${"authors"}/${id}`, { method: "DELETE" });

            // Recargar el modelo correspondiente
            const respuestaActualizada = await fetch(`http://localhost:3000/${"authors"}`);
            const datosActualizados = await respuestaActualizada.json();
            (this.getView()?.getModel("authors") as JSONModel).setData(datosActualizados);
        }

        public async onCrearAuthor(): Promise<void> {
        // Paso 1: pedir los datos con prompt() (ventanas simples del navegador)
        const nombre = prompt("Nombre del autor:");
        const apellido = prompt("Apellido del autor:");

        // Paso 2: armar el objeto a enviar
        const nuevoAutor = {
            name: nombre,
            surname: apellido
        };

        // Paso 3: llamar a fetch() con método POST

        const respuesta = await fetch("http://localhost:3000/authors", { 
            method: "POST", //quiero hacer un post "crear"
            headers: { "Content-Type": "application/json" },//lo que te mando es JSON
            body: JSON.stringify(nuevoAutor)
            // convierto el objeto "nuevoAutor" a texto (formato JSON) para poder enviarlo

        });

        // Paso 4: recargar la tabla (mismo patrón que ya usaste en onEliminarAuthor)
        // TODO: repetir fetch + setData
        const respuestaActualizada = await fetch("http://localhost:3000/authors");
        const datosActualizados = await respuestaActualizada.json();
        (this.getView()?.getModel("authors") as JSONModel).setData(datosActualizados);
    }

            public async onEditarAuthor(oEvent: any): Promise<void> {
            //Paso 2: obtener el contexto de la fila con getBindingContext("authors")
            const boton = oEvent.getSource() as Button;//guardar el buton pulsado en una variable
            const contexto = boton.getBindingContext("authors");
    //Paso 3: leer el ID, nombre y apellido actuales con getProperty()
            const id = contexto?.getProperty("ID");
            const nombreActual = contexto?.getProperty("NAME");
            const apellidoActual = contexto?.getProperty("SURNAME");
    //Paso 4: pedir los nuevos valores con prompt(), pasando e valor actual como segundo argumento
            const nuevoNombre = prompt("Ingrese el nuevo nombre del autor:", nombreActual);
            const nuevoAepllido = prompt ("ingrese el nuevo apellido del autor ", apellidoActual);
    //Paso 5: armar el objeto con los nuevos valores
    const autorActulizado = {
        name:  nuevoNombre,
        surname: nuevoAepllido
    }
    //Paso 6: llamar a fetch con método PUT y el ID en la URL
    const actulizarAutor = await fetch(`http://localhost:3000/authors/${id}`, {
        method: "PUT",
        headers: { "content-type" : "application/json"},
        body: JSON.stringify(autorActulizado)
    });
    //Paso 7: recargar la tabla con un nuevo fetch + setData() 
    const respuestaActulizada = await fetch("http://localhost:3000/authors");
    const datosActulizados = await respuestaActulizada.json();
    //agrega la fila nueva a la tabla
    (this.getView()?.getModel("authors") as JSONModel).setData(datosActulizados);
    //? si no existe manda unditi
    }

    //GENERO 

    public async onEliminarGenre (oEvent: any): Promise<void> {
        const buton = oEvent.getSource() as Button;
        
        const contexto = buton.getBindingContext("genres");

        const id = contexto?.getProperty("ID");//trae el id especifico 
        //llamo al backend para eliminar el genero
        await fetch(`http://localhost:3000/genres/${id}`, 
            {
                 method: "DELETE" 
            });
        //actulizo la respuesta de la tabla
        const resouestaActulizada= await fetch("http://localhost:3000/genres");
        const datosActulizados = await resouestaActulizada.json();
        //desaperce la fila eliminada 
        (this.getView()?.getModel("genres") as JSONModel).setData(datosActulizados);
    }

    public async onCrearGenre(): Promise<void> {
        //pedir el nombre del genero
        const genero = prompt("nombre del genero:");
        //armar el objeto a enviar
        const nuevoGenero = {
            genre: genero
        }
        //llamar a fetch con metodo POST
        const respuesta = await fetch("http://localhost:3000/genres", {
            method: "POST",
            headers: { "content-Type": "application/json" },//lo que te mando es JSON
            body: JSON.stringify(nuevoGenero)// convierto el objeto "nuevoGenero" a texto (formato JSON) para poder enviarlo
        });
        //recargar la tabla
        const respustaActulizada = await fetch("http://localhost:3000/genres");
        const datosActulizados = await respustaActulizada.json();
        //agrega la fila nueva a la tabla
        (this.getView()?.getModel("genres") as JSONModel).setData(datosActulizados);
    }
    //put
    onEditarGenre = async (oEvent: any): Promise<void> => {
       // Paso 1: obtener el botón con oEvent.getSource()
        const boton = oEvent.getSource() as Button;
        //Paso 2: obtener el contexto con getBindingContext("genres")
        const contexto = boton.getBindingContext("genres");
        
        //Paso 3: leer ID y GENRE actuales con getProperty()
        const id = contexto?.getProperty("ID");
        const generoActual = contexto?.getProperty("GENRE");

        //Paso 4: pedir el nuevo valor con prompt(), pasando el valor actual
        const nuevoGenero = prompt("Ingrese el nuevo genero:", generoActual);
    

        //Paso 5: armar el objeto con el nuevo valor { genre: nuevoGenero }
        const generoActualizado = {
            genre: nuevoGenero
        }

        //Paso 6: fetch con método PUT a http://localhost:3000/genres/${id}
        const respuesta = await fetch(`http://localhost:3000/genres/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(generoActualizado)
        });

        //Paso 7: recargar la tabla con fetch + setData()
        const respuestaActulizada = await fetch("http://localhost:3000/genres");
        const datosActulizados = await respuestaActulizada.json();
        //edita la fila nueva a la tabla
        (this.getView()?.getModel("genres") as JSONModel).setData(datosActulizados);
        }



    //PUBLISHER
    public async onEliminarPublisher (oEvent: any): Promise<void> {
        const boton = oEvent.getSource() as Button;
        const contexto = boton.getBindingContext("publishers");
        //si el contexto no exite muestrame null 
        const id = contexto?.getProperty("ID");
//llamo al backend para eliminar el publisher
        await fetch(`http://localhost:3000/publishers/${id}`, {
            method: "DELETE"
        });
        //actualizo la respuesta de la tabla
        const resActulizada = await fetch("http://localhost:3000/publishers");
        const datActulizados = await resActulizada.json();
        //desaparece la fila eliminada
       (this.getView()?.getModel("publishers") as JSONModel).setData(datActulizados);
    }

    public async onCrearPublisher(): Promise<void> {
        const name = prompt("nombre del publisher:");
        const idLibro = prompt("id del libro:");
        //armar el objeto a enviar
        const nuevoPublisher = {
            name: name,
            booksid: Number(idLibro)
        };
        //llamar a fetch con metodo POST
        const repuesta = await fetch("http://localhost:3000/publishers", {
            method : "POST", 
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(nuevoPublisher)
        });
        //recargar la tabla
        const respuestaActulizada = await fetch("http://localhost:3000/publishers");
        const datosActulizados = await respuestaActulizada.json();
        //agrega la fila nueva a la tabla
        (this.getView()?.getModel("publishers") as JSONModel).setData(datosActulizados);
    }

    //actualizar publisher
    public async onEditarPublisher(oEvent: any): Promise<void> {
   // Paso 1: obtener el botón con oEvent.getSource()
   const boton = oEvent.getSource() as Button;
    //Paso 2: obtener el contexto con getBindingContext("genres")
    const contexto = boton.getBindingContext("publishers");
    //Paso 3: leer ID y GENRE actuales con getProperty()
    const id = contexto?.getProperty("ID");
    //Paso 4: pedir el nuevo valor con prompt(), pasando el valor actual
    const name = prompt("ingrese el nuevo nombre del publisher:", contexto?.getProperty("NAME"));
    const booksid = prompt("ingrse el nuevo id del libro: ", contexto?.getProperty("BOOKSID"));

    //Paso 5: armar el objeto con el nuevo valor { genre: nuevoGenero }
    const publisherActulizado = {//para meter los datos en el json
        name : name,
        booksid: Number(booksid)
    }
    //Paso 6: fetch con método PUT a http://localhost:3000/genres/${id}
    const respuesta = await fetch(`http://localhost:3000/publishers/${id}`, {
        //para actualizar el publisher
        method: "PUT",
        headers: { "Content-Type": "application/json" },//mando un json
        body: JSON.stringify(publisherActulizado)// convierto el objeto "publisherActulizado" a texto (formato JSON) para poder enviarlo
    });
    //Paso 7: recargar la tabla con fetch + setData()
    const respuestaActulizada = await fetch("http://localhost:3000/publishers");
    const datosActulizados = await respuestaActulizada.json();
    //edita la fila nueva a la tabla
    (this.getView()?.getModel("publishers")as JSONModel).setData(datosActulizados);
    }


    //BOOKS
    public async onEliminarBook (oEvent: any): Promise<void> {
        const boton = oEvent.getSource() as Button;

        const contexto = boton.getBindingContext("books");

        const id = contexto?.getProperty("ID");
        //llamo al backend para eliminar el libro 
        await fetch(    `http://localhost:3000/books/${id}`, {
            method: "DELETE"
        });
        //actualizo la respuesta de la tabla
        const respuestaActulizada = await fetch("http://localhost:3000/books");
        const datosActulizados = await respuestaActulizada.json();
        //desaparece la fila eliminada
        (this.getView()?.getModel("books") as JSONModel).setData(datosActulizados);
    }

    public async onCrearBook(): Promise<void> {
        const title = prompt("titulo del libro:");
        const rating = prompt("rating del libro:");
        const totalPaginas = prompt("total de paginas del libro:");
        const fechaPublicacion = prompt("fecha de publicacion del libro:");
        const idAutor = prompt("id del autor:");
        const idGenero = prompt("id del genero:");

        const nuevoLibro = {
            title: title,
            rating: Number(rating),
            total_pages: Number(totalPaginas),
            published_date: fechaPublicacion,
            genre_id: Number(idGenero),
            authors_id: Number(idAutor)
        };
        //llamar a fetch con metodo POST
        const respuestqa = await fetch("http://localhost:3000/books", {
            method: "POST",
            headers: { "Content-Type": "application/json" },//mando un json
            body: JSON.stringify(nuevoLibro)// convierto el objeto "nuevoLibro" a texto (formato JSON) para poder enviarlo
        })
        //recargar la tabla
        const respuestaActulizada = await fetch("http://localhost:3000/books");
        const datosActulizados = await respuestaActulizada.json();
        //agrega la fila nueva a la tabla
        (this.getView()?.getModel("books") as JSONModel).setData(datosActulizados);
    }
        public async onEditarBook(oEvent: any): Promise<void> {
    // Paso 1: obtener el botón con oEvent.getSource()
    const boton = oEvent.getSource() as Button;
    // Paso 2: obtener el contexto con getBindingContext("books")
    const contexto = boton.getBindingContext("books");
    // Paso 3: leer ID y campos actuales con getProperty()
    const id = contexto?.getProperty("ID");
    const tituloActual = contexto?.getProperty("TITLE");
    const ratingActual = contexto?.getProperty("RATING");
    const totalPaginasActual = contexto?.getProperty("TOTAL_PAGES");
    const fechaActual = contexto?.getProperty("PUBLISHED_DATE");
    const generoIdActual = contexto?.getProperty("GENRE_ID");
    const autorIdActual = contexto?.getProperty("AUTHORS_ID");
    // Paso 4: pedir los nuevos valores con prompt(), pasando el valor actual
    const nuevoTitulo = prompt("Título del libro:", tituloActual);
    const nuevoRating = prompt("Rating:", ratingActual);
    const nuevoTotalPaginas = prompt("Total de páginas:", totalPaginasActual);
    const nuevaFecha = prompt("Fecha de publicación:", fechaActual);
    const nuevoGeneroId = prompt("ID del género:", generoIdActual);
    const nuevoAutorId = prompt("ID del autor:", autorIdActual);
    // Paso 5: armar el objeto con los nuevos valores
    const libroActualizado = {
        title: nuevoTitulo,
        rating: Number(nuevoRating),
        total_pages: Number(nuevoTotalPaginas),
        published_date: nuevaFecha,
        genre_id: Number(nuevoGeneroId),
        authors_id: Number(nuevoAutorId)
    };
    // Paso 6: fetch con método PUT y el ID en la URL
    await fetch(`http://localhost:3000/books/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(libroActualizado)
    });
    // Paso 7: recargar la tabla con fetch + setData()
    const respuestaActualizada = await fetch("http://localhost:3000/books");
    const datosActualizados = await respuestaActualizada.json();
    (this.getView()?.getModel("books") as JSONModel).setData(datosActualizados);
}
    
}