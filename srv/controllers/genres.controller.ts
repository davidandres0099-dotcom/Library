import type { Request, Response } from 'express';
import * as genersService from '../services/genere.service.js';

export async function getAll(req: Request, res: Response) {
  // TODO: llama a genresService.findAll(), espera con await, responde con res.json(...)
  const genersList = await genersService.findAll();
  res.json(genersList);
}

export async function getById(req: Request, res: Response) {
  // TODO: lee req.params.id, conviértelo a número, llama a genresService.findById(id), responde con res.json(...)
  const id = req.params.id;
  const numId = Number(id);
  const genresId = await genersService.findById(numId);
  res.json(genresId);
}

export async function create(req: Request, res: Response) {
  // TODO: lee req.body, llama a genresService.createGenere(datos), responde con res.json(...)
  const create = req.body;
  const genresCreate = await genersService.createGenere(create);
  res.json(genresCreate);
}
export async function update(req: Request, res: Response) {
  const updat = req.body;
  const id = req.params.id;//traigo el id 
  const numId = Number(id);
  const updateId = await genersService.updateGenre(numId, updat);
  res.json(updateId);
  
}

export async function remove(req: Request, res: Response) {
  // TODO: lee req.params.id, conviértelo a número, llama a genresService.removeGenre(id), responde con res.json(...)
  const dele = req.params.id;
  const deleId = Number(dele);
  const genersDele = await genersService.removeGemre(deleId); 
  res.json(genersDele);
}