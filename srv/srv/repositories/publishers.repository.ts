import { connect } from '../db.config.js';

export async function getAll() {
  // TODO: SQL: SELECT * FROM "biblioteca.db.data::publisher"
const conn = await connect();
const promesa = new Promise(function (resolve, reject){
    //se usa promise porque no sabemos cuando va a reponder la bd 
  conn.exec('SELECT * FROM "biblioteca.db.data::publisher" ', [], function (error, filas){
    if(error){
        reject(error);
    }else{
        resolve(filas);
    }
  });
});
  return promesa;

}

export async function getById(id: number) {
  // TODO: SQL: SELECT * FROM "biblioteca.db.data::publisher" WHERE ID = ?
  // parámetros: [id]
  const conn = await connect();
  const promesa = new Promise(function (resolve, reject){
    conn.exec('SELECT * FROM "biblioteca.db.data::publisher" WHERE ID = ? ', [id], function (error, filas){
        if(error){
            reject(error);
        }else{
            resolve(filas);
        }
    });
  });
    return promesa;

}

export async function create(publisher: { name: string; booksid: number }) {
  // TODO: SQL: INSERT INTO "biblioteca.db.data::publisher" (NAME, BOOKSID) VALUES (?, ?)
  // parámetros: [publisher.name, publisher.booksid]
  const conn = await connect();
  const promesa = new Promise(function (resolve, reject){
    conn.exec('INSERT INTO "biblioteca.db.data::publisher" (NAME, BOOKSID) VALUES (?, ?)', [publisher.name, publisher.booksid], function (error, filas) {
        if(error){
            reject(error);
        }else{
            resolve(filas)
        }
    });
  });
    return promesa;
}
export async function update(id: number, publisher: {name: string; booksid: number}) {
  // TODO: SQL: INSERT INTO "biblioteca.db.data::publisher" (NAME, BOOKSID) VALUES (?, ?)
  // parámetros: [publisher.name, publisher.booksid]
  const conn = await connect();
  const promesa = new Promise(function (resolve, reject){
    conn.exec('UPDATE "biblioteca.db.data::publisher" SET NAME = ?, BOOKSID = ? WHERE ID = ?', [publisher.name, publisher.booksid, id],
   function (error, filas) {
    if(error){
        reject(error);
    }else{
        resolve(filas)
    }
    });
  });
    return promesa;

}

export async function deleteById(id: number) {
  // TODO: SQL: DELETE FROM "biblioteca.db.data::publisher" WHERE ID = ?
  // parámetros: [id]
    const conn = await connect();
    const promesa = new Promise(function (resolve, reject){
        conn.exec('DELETE FROM "biblioteca.db.data::publisher" WHERE ID= ?', [id],
        function (error, filas){
            if(error){
                reject(error);
            }else{
                resolve(filas);
            }
        });
    });
      return promesa;

}