import * as publishersRepository from '../repositories/publishers.repository.js';

export async function findAll() {
  // TODO: llamar a publishersRepository.getAll() y devolver el resultado
  const publisherList = await publishersRepository.getAll();
  return publisherList;

}

export async function findById(id: number) {
  // TODO: llamar a publishersRepository.getById(id) y devolver el resultado
  const publisherId = await publishersRepository.getById(id);
  return publisherId;
}

export async function createPublisher(data: { name: string; booksid: number }) {
  // TODO: llamar a publishersRepository.create(data) y devolver el resultado
  const publisherCreate = await publishersRepository.create(data);
  return publisherCreate;
}
export async function updatePublisher(id: number, data: { name: string; booksid: number }) {
  const publisherUpdate = await publishersRepository.update(id, data);
  return publisherUpdate;
}

export async function removePublisher(id: number) {
  // TODO: llamar a publishersRepository.deleteById(id) y devolver el resultado
  const publisherRemove = await publishersRepository.deleteById(id);
  return publisherRemove;
}
    