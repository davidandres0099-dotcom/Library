import type { Request, Response } from 'express';
import * as  bookService from '../services/books.service.js'

export async function getAll(req: Request, res: Response ) {
    const book = await bookService.findAll();
    res.json(book);
}
export async function getId(req: Request, res: Response) {
    const id = req.params.id;
    const numId = Number(id);
    const bookId = await bookService.findById(numId);
    res.json(bookId);//envio esto al cliente
}
export async function create(req: Request, res: Response){
    const data = req.body;
    const bookCreate = await bookService.createBook(data);
    res.json(bookCreate);
}
export async function update(req: Request, res: Response) {
    const data = req.body;//traigo  el body del json 
    const id = req.params.id;//traigo el id 
    const updId = Number(id); // lo paso a num
    const bookUpdate = await bookService.updateBook(updId, data);
    res.json(bookUpdate); //envio esto al cliente
}
export async function removeId(req: Request, res: Response) {
    const id = req.params.id;
    const deleId = Number(id);
    const deleteId = await bookService.removeBook(deleId);
    res.json(deleteId);
}