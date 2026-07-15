import * as genereRepository from '../repositories/genres.repository.js';

export async function findAll(){
    const genereList = await genereRepository.getAll();
    return genereList;
}
export async function findById(id: number) {
    const genreId = await genereRepository.getById(id);
    return genreId;
}
    
export async function createGenere(data : {genre : string} ) {
    const genereCreate = await genereRepository.create(data);
    return genereCreate;
}
export async function updateGenre(id:number, data : {genre: string}) {
    const genereUpdate = await genereRepository.updateById(id, data);
    return genereUpdate;
}

export async function removeGemre(id: number) {
    const deleId = await genereRepository.deleteById(id);
    return deleId;
}