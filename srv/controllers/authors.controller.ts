import type { Request, Response } from 'express';
import * as authorsService from '../services/authors.service.js';

export async function getAll(req: Request, res: Response) {
  const authors = await authorsService.findAll();
  res.json(authors);
}

export async function getById(req: Request, res: Response) {
  // TODO: lee el id desde req.params.id (te llega como texto)
  // TODO: conviértelo a número con Number(...)
  // TODO: llama a authorsService.findById(id) y espera el resultado con await
  // TODO: usa res.json(...) para devolver el resultado
  const id = req.params.id;//traigo el id de la url de una peticion get
  const numId = Number(id);//se convierte a number ya que estaba en string
  const authorsId = await authorsService.findById(numId);
  res.json(authorsId);


}


  export async function create(req: Request, res: Response) {
    
    const datos = req.body;//triago todos los datos del cliente 
    const createCli = await authorsService.createAuthor(datos);
    res.json(createCli);
  }

  export async function remove(req: Request, res: Response) {
    
    const id = req.params.id;
    const numId = Number(id);
    const deleteId = await authorsService.removeAuthor(numId);
    res.json(deleteId);

  }

  export async function update(req: Request, res: Response) {
  
    const idComoTexto = req.params.id;
    const idComoNumero = Number(idComoTexto);
    const datos = req.body;
  
    const resultado = await authorsService.updateAuthor(idComoNumero, datos);
  
    res.json(resultado);
  
  }
 