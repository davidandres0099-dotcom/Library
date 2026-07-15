    import * as booksRepository from '../repositories/books.repository.js';

    export async function findAll() {
        const bookList = await booksRepository.getAll();
        return bookList;//envio esto al cliente
    }
    //esport es para que se puede usar en otro lado y 
    // async para usar awair porque llamo primise tiene que esperar un dato
    export async function findById(id:number) {
        const bookId = await booksRepository.getById(id);
        return bookId;
    }

    export async function createBook(data: { title: string; rating : number; total_pages : number; published_date : string; genre_id: number; authors_id: number}) {
        const bookCreate = await booksRepository.create(data);
        return bookCreate;
    }
    export async function updateBook(id: number, data: { title: string; rating: number; total_pages: number; published_date: string; genre_id: number; authors_id: number }) {
    // TODO: llama a booksRepository.update(id, data) (o el nombre que le hayas puesto en el repository) y devuelve el resultado
        const bookUpdate = await booksRepository.update(id, data);
        return bookUpdate;
    }

    export async function removeBook(id: number){
        const bookdele = await booksRepository.deleteById(id);
        return bookdele;
    }