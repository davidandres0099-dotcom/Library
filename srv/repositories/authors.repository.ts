import { connect } from '../db.config.js';//me conecto a la bd 

//const TABLE = '"biblioteca.db.data::authors"';

// TODO 1: función getAll() 
// - conectarse con connect()
// - ejecutar: `SELECT * FROM ${TABLE}`
// - devolver las filas (rows)

export async function getAll() {//uso async porque solo puedo usar await dentro de este tipo de funcion 
  const conn = await connect();//el await es para que espere cuand onete y me mande algo
  const promesa = new Promise(function (resolve, reject) {//aqui el promise que me trae estas dos varibles si coencta y no 
   //se usa promise porque no sabemos cuando va a reponder la bd 
    conn.exec('SELECT * FROM "biblioteca.db.data::authors"', [], function (error, filas) {
//ejecuto el query y muestro si la consulta tuvo extio o fallo
      if (error) {//si sale errror mmandame esto 
        reject(error);
      } else {//si no dame las filas
        resolve(filas);
      }
    });
  });
  return promesa;
  //devulevo una promesa porque asi se llama la var y hay donde guardo la promise entonces lo que retorno es esto

}
// TODO 2: función getById(id: number)
// - mismo query pero con WHERE id = ?
// - usar parámetros: conn.exec(sql, [id], callback) — NUNCA concatenes el id directo en el string
export async function getById(id: number) {
      const conn = await connect();

    const promesa = new Promise(function (resolve, reject){
        
        conn.exec('SELECT * FROM "biblioteca.db.data::authors" WHERE id = ?', [id], function (error, filas){
            if (error){
                reject(error);
            }else{
                resolve(filas)
            }

        });
});
    return promesa;
    
}

// TODO 3: función create(author: { name: string; surname: string })
// - INSERT INTO ${TABLE} (name, surname) VALUES (?, ?)
export async function create(author: {name: string; surname: string}) {
    const conn = await connect();

    const promesa = new Promise(function (resolve, reject){
        conn.exec('INSERT INTO "biblioteca.db.data::authors" (name, surname) VALUES (?, ?)', [author.name, author.surname], function (error, filas){
             if(error){
                reject(error);
        }else{
            resolve(filas)
        }
        });

       
    });
    return promesa;
}

// TODO 4: función deleteById(id: number)
// - DELETE FROM ${TABLE} WHERE id = ?

export async function deleteById(id: number) {
    const conn = await connect();
    
    const promesa = new Promise(function (resolve, reject){
        conn.exec('DELETE FROM "biblioteca.db.data::authors" WHERE ID = ?', [id], function (error, filas){
            if(error){
                reject(error);
            }else{
                resolve(filas);
            }
        } );
    });
    return promesa;

}
//actulizar 
export async function updateById(id: number, author: { name: string; surname: string }) {
 
  const conn = await connect();
 
  const promesa = new Promise(function (resolve, reject) {
 
    conn.exec('UPDATE "biblioteca.db.data::authors" SET NAME = ?, SURNAME = ? WHERE ID = ?', [author.name, author.surname, id], function (error, filas) {
 
      if (error) {
        reject(error);
      } else {
        resolve(filas);
      }
 
    });
 
  });
 
  return promesa;
 
}

//export async function getAll() {}
//export async function getById(id: number) {}
//export async function create(author: { name: string; surname: string }) {}
//export async function deleteById(id: number) {}