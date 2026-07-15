//es una sola conexión (o función que la crea) que todas las tablas 

import hana from '@sap/hana-client';
//trae el driver/herramienta para poder hablar con la bd (conectarte, ejecutar SQL)
import dotenv from 'dotenv';//trae la herramienta para leer el archivo .env.

dotenv.config();//el metodo se llama config y trar los valores del env


const connParams = {
    //process.env. ... me trae el valo especifico que pido del .env
  serverNode: `${process.env.HANA_HOST}:${process.env.HANA_PORT}`,
  uid: process.env.HANA_UID,
  pwd: process.env.HANA_PWD,
  encrypt: true,//obliga a que la conexión vaya cifrada (TLS). HANA Cloud lo exige siempre.
  sslValidateCertificate: false,
  currentSchema: process.env.HANA_SCHEMA,
};

const conn = hana.createConnection();
// creo este objero para conectarme a la base de datos cuando lo llame significa que me quieto conectar



let yaConectado = false;

export function connect(): Promise<hana.Connection> {//me devulve si la conxion a claude fue existosa o no
  return new Promise((resolve, reject) => {

    if (yaConectado) {
      resolve(conn);
      return;
    }

    conn.connect(connParams, (err) => {
      if (err) {
        reject(err);
        return;
      }
      yaConectado = true;
      resolve(conn);
    });

  });
}
/*
export function connect(): Promise<hana.Connection> {//me devulve si la conxion a claude fue existosa o no
  return new Promise((resolve, reject) => {//conecta con la base de datos  si algo sale mal me vota error
    conn.connect(connParams, (err) => {//conecta con la base de datos  si algo sale mal me vota error
      if (err) return reject(err);
      //si la linea de arriba tre un error  lo detectamos con if (err) y lo lanzamos con reject(err)
      resolve(conn);//si existe algo lo agregamos con resolve
    });
  });
}*/