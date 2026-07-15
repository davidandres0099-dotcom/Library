import type { Request, Response } from 'express';
import * as publishersService from '../services/publishers.service.js';

export async function getAll(req: Request, res: Response) {
  // TODO: llama a publishersService.findAll(), espera con await, responde con res.json(...)
  const publisher = await publishersService.findAll();
  res.json(publisher);//envio esto al cliente
}

export async function getById(req: Request, res: Response) {
  // TODO: lee req.params.id, conviértelo a número, llama a publishersService.findById(id), responde con res.json(...)
  const id = req.params.id;//traigo los datos del cliente
  const NumId = Number(id);//porque me lo trqe como string
  const publisherId = await publishersService.findById(NumId);
  res.json(publisherId);
  
}

export async function create(req: Request, res: Response) {
  // TODO: lee req.body, llama a publishersService.createPublisher(datos), responde con res.json(...)
  const data = req.body;
  const publisherCreate = await publishersService.createPublisher(data);
  res.json(publisherCreate);
}

export async function update(req: Request, res: Response) {
  const data = req.body;
  const id = req.params.id;
  const numUpd = Number(id);
  const publisherUpdate = await publishersService.updatePublisher(numUpd, data);  
  res.json(publisherUpdate);
}

export async function remove(req: Request, res: Response) {
  // TODO: lee req.params.id, conviértelo a número, llama a publishersService.removePublisher(id), responde con res.json(...)
    const deleId = req.params.id;
    const numDele = Number(deleId);
    const publisherDelete = await publishersService.removePublisher(numDele);
    res.json(publisherDelete);
}