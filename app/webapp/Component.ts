//aqui va la conexxion con mi backend, para cargar los datos de las 4 entidades al iniciar la app

import BaseComponent from "sap/ui/core/UIComponent";//todo sale de aqui 
import { createDeviceModel } from "./model/models";//Crea un modelo con info del dispositivo 
import JSONModel from "sap/ui/model/json/JSONModel";//la clase que representa "un modelo de datos JSON"


/**esto es solo un comentario de prueba
 * @namespace biblioteca
 */
export default class Component extends BaseComponent {

	public static metadata = {//metadata es un objeto que contiene información sobre el componente, como su nombre, versión, etc.
		manifest: "json",
        interfaces: [
            "sap.ui.core.IAsyncContentCreation"
        ]
	};

	public init(): void {
        //el método init() se llama cuando el componente se inicializa, y es donde se puede configurar el componente y cargar los datos necesarios
		super.init();

        this.setModel(createDeviceModel(), "device");

        this.getRouter().initialize();

        // Cargar los datos de las 4 entidades al iniciar la app
        this._cargarAuthors();
        this._cargarGenres();
        this._cargarPublishers();
        this._cargarBooks();
	}

    private async _cargarAuthors(): Promise<void> {
        // Paso 1: llamar al backend
        // const respuesta = await fetch("http://localhost:3000/authors");
        // Paso 2: convertir la respuesta a JSON
        // const datos = await respuesta.json();
        // Paso 3: meter los datos en el modelo "authors"
        // (this.getModel("authors") as JSONModel).setData(datos);

        const respuesta = await fetch("http://localhost:3000/authors");
        const datos = await respuesta.json();
        (this.getModel("authors") as JSONModel).setData(datos);
    }

    private async _cargarGenres(): Promise<void> {
        // Mismo patrón que _cargarAuthors, pero con el endpoint /genres
        const respuesta = await fetch("http://localhost:3000/genres");
        const datos = await respuesta.json();
        (this.getModel("genres") as JSONModel).setData(datos);
    }

    private async _cargarPublishers(): Promise<void> {
        // Mismo patrón que _cargarAuthors, pero con el endpoint /publishers
        const respuesta = await fetch("http://localhost:3000/publishers");
        const datos = await respuesta.json();
        (this.getModel("publishers") as JSONModel).setData(datos);
    }

    private async _cargarBooks(): Promise<void> {
        // Mismo patrón que _cargarAuthors, pero con el endpoint /books
        const respuesta = await fetch("http://localhost:3000/books");
        const datos = await respuesta.json();
        (this.getModel("books")as JSONModel).setData(datos);
    }
}
