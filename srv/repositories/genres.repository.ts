import { connect } from '../db.config.js';

export async function getAll(){
    const conn = await connect();

    const promesa = new Promise(
        function(exito, fallo){
            conn.exec('SELECT * FROM "biblioteca.db.data::genre"', [], 
                function(error, filas){
                    if(error){
                        fallo(error);
                    }else{
                        exito(filas);
                    }
                });
        });
        return promesa;
}

export async function getById(id:number) {
    const conn = await connect();

    const promesa = new Promise(
        function(exito, fallo){
            conn.exec('SELECT * FROM "biblioteca.db.data::genre" WHERE id = ?', [id], 
                function(error, filas){
                    if(error){
                        fallo(error);
                    }else{
                       exito (filas);
                    }
                });
        });
    return promesa;

}
export async function create(genre: {genre:string}) {
    const conn = await connect();

    const promesa = new Promise( 
        function(exito, fallo){
            conn.exec('INSERT INTO "biblioteca.db.data::genre" (GENRE) VALUES (?)', [genre.genre],
                function(error, filas){
                    if(error){
                        fallo(error);
                    }else{
                        exito(filas);
                    }
                });
        });
        return promesa;         
}
export async function updateById(id: number, genre: {genre:string}) {
    const conn = await connect();
    const promesa = new Promise(
        function(exito, fallo){
            conn.exec('UPDATE "biblioteca.db.data::genre" SET GENRE = ? WHERE id = ?', [genre.genre, id],
                function(error, lista){
                    if(error){
                        fallo(error);
                    }else{
                        exito(lista);
                    }
                });
        });
        return promesa;
}


export async function deleteById(id: number) {
    const conn = await connect();
    const promesa = new Promise(
        function(exito, fallo){
            conn.exec('DELETE FROM "biblioteca.db.data::genre" WHERE id = ?', [id], 
                function(error, filas){
                    if(error){
                        fallo(error)
                    }else{
                        exito(filas);
                    }
                });
        });
        return promesa;
}    

