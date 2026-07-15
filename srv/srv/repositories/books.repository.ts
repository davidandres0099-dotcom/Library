import { connect } from "../db.config.js";

export async function getAll() {
  // mismo patrón que ya conoces: const conn, new Promise, conn.exec, if/else, return promesa
  // SQL: SELECT * FROM "biblioteca.db.data::books"
  const conn = await connect();
  const promesa = new Promise(
    function(exito, fallo){
        conn.exec('SELECT * FROM "biblioteca.db.data::books"', [], 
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
            conn.exec('SELECT * FROM "biblioteca.db.data::books" WHERE id = ?', [id], 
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

export async function create(book: { title: string; rating : number; total_pages : number; published_date : string; genre_id: number; authors_id: number  } ) {
    const conn = await connect();
    const promesa = new Promise(
        function(exito, fallo){
            conn.exec('INSERT INTO "biblioteca.db.data::books" (title,  rating, total_pages, published_date, genre_id, authors_id) VALUES (?, ?, ?, ?, ?, ?)', 
                [book.title, book.rating, book.total_pages ,book.published_date, book.genre_id, book.authors_id],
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
export async function update(id: number, book: { title: string; rating: number; total_pages: number; published_date: string; genre_id: number; authors_id: number }) {
  const conn = await connect();
  const promesa = new Promise(function (resolve, reject) {
    conn.exec('UPDATE "biblioteca.db.data::books" SET TITLE = ?, RATING = ?, TOTAL_PAGES = ?, PUBLISHED_DATE = ?, GENRE_ID = ?, AUTHORS_ID = ? WHERE ID = ?', [book.title, book.rating, book.total_pages, book.published_date, book.genre_id, book.authors_id, id],
      function (error, filas) {
        if (error) {
          reject(error);
        } else {
          resolve(filas);
        }
      });
  });
  return promesa;
}


export async function  deleteById(id:number) {
    const conn = await connect();
    const promesa = new Promise(
        function(exito, fallo){
            conn.exec('DELETE FROM "biblioteca.db.data::books" WHERE id = ?', [id], 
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