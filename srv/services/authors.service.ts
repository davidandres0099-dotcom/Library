import * as authorsRepository from '../repositories/authors.repository.js';

export async function findAll() {
  const authors = await authorsRepository.getAll();
  return authors;
}

export async function findById(id: number) {
  // TODO: llamar a authorsRepository.getById(id) y devolver el resultado
  const authorId = await authorsRepository.getById(id);
  return authorId;
}

export async function createAuthor(data: { name: string; surname: string }) {
  // TODO: llamar a authorsRepository.create(data) y devolver el resultado
  const createAuthor = await authorsRepository.create(data);
  return createAuthor;
}

export async function removeAuthor(id: number) {
  // TODO: llamar a authorsRepository.deleteById(id) y devolver el resultado
  const deleteAuthor = await authorsRepository.deleteById(id);
  return deleteAuthor;
}

export async function updateAuthor(id: number, data: { name: string; surname: string }) {
  const resultado = await authorsRepository.updateById(id, data);
  return resultado;
}
 