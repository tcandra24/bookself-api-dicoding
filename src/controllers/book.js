import { getAll, add, get, updateData, deleteData } from "../services/book.js";

export const index = (req, res) => {
  const { name, reading, finished } = req.query;

  const books = getAll(name, reading, finished);

  res.json({
    status: "success",
    data: {
      books,
    },
  });
};

export const store = (req, res) => {
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = req.body;

  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal menambahkan buku. Mohon isi nama buku",
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount",
    });
  }

  const bookId = add({
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  });

  return res.status(201).json({
    status: "success",
    message: "Buku berhasil ditambahkan",
    data: {
      bookId,
    },
  });
};

export const show = (req, res) => {
  const { id } = req.params;
  const book = get(id);

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "Buku tidak ditemukan",
    });
  }

  return res.status(200).json({
    status: "success",
    data: {
      book,
    },
  });
};

export const update = (req, res) => {
  const { id } = req.params;
  const { name, year, author, summary, publisher, pageCount, readPage, reading } = req.body;

  if (!name) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal memperbarui buku. Mohon isi nama buku",
    });
  }

  if (readPage > pageCount) {
    return res.status(400).json({
      status: "fail",
      message: "Gagal memperbarui buku. readPage tidak boleh lebih besar dari pageCount",
    });
  }

  const book = updateData(id, {
    name,
    year,
    author,
    summary,
    publisher,
    pageCount,
    readPage,
    reading,
  });

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "Gagal memperbarui buku. Id tidak ditemukan",
    });
  }

  return res.status(200).json({
    status: "success",
    message: "Buku berhasil diperbarui",
  });
};

export const destroy = (req, res) => {
  const { id } = req.params;

  const book = deleteData(id);

  if (!book) {
    return res.status(404).json({
      status: "fail",
      message: "Buku gagal dihapus. Id tidak ditemukan",
    });
  }

  return res.status(200).json({
    status: "success",
    message: "Buku berhasil dihapus",
  });
};
