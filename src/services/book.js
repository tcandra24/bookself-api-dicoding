import books from "../repository/books.js";
import { nanoid } from "nanoid";

export const getAll = (name = null, reading = null, finished = null) => {
  let getBook = books.data;

  if (name) {
    getBook = getBook.filter((book) => book.name.toLowerCase().includes(name.toLowerCase()));
  }

  if (reading !== null) {
    getBook = getBook.filter((book) => book.reading === !!+reading);
  }

  if (finished !== null) {
    getBook = getBook.filter((book) => book.finished === !!+finished);
  }

  return getBook.map((book) => {
    return { id: book.id, name: book.name, publisher: book.publisher };
  });
};

export const add = (data) => {
  const id = nanoid();

  const form = {
    id,
    finished: data.pageCount === data.readPage,
    insertedAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    ...data,
  };

  books.data.push(form);

  return id;
};

export const get = (id) => {
  const book = books.data.find((book) => book.id === id);

  return book || false;
};

export const updateData = (id, data) => {
  const index = books.data.findIndex((book) => book.id === id);
  if (index === -1) return false;

  books.data[index] = {
    ...books.data[index],
    finished: data.pageCount === data.readPage,
    ...data,
    updatedAt: new Date().toISOString(),
  };

  return true;
};

export const deleteData = (id) => {
  const index = books.data.findIndex((book) => book.id === id);
  if (index === -1) return false;

  books.data.splice(index, 1);
  return true;
};
