-- migrate:up
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table: users
CREATE TABLE "users" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "email" character varying NOT NULL UNIQUE,
  "password" character varying NOT NULL,
  "role" character varying NOT NULL DEFAULT 'member'
);

-- Table: authors
CREATE TABLE "authors" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "name" character varying NOT NULL,
  "bio" character varying
);

-- Table: books
CREATE TABLE "books" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "title" character varying NOT NULL,
  "isbn" character varying NOT NULL UNIQUE,
  "stock" integer NOT NULL DEFAULT 0,
  "isAvailable" boolean NOT NULL DEFAULT TRUE,
  "authorId" uuid,
  CONSTRAINT "FK_books_authorId"
    FOREIGN KEY ("authorId")
    REFERENCES "authors" ("id") ON DELETE SET NULL
);

-- Table: borrowings
CREATE TABLE "borrowings" (
  "id" uuid PRIMARY KEY DEFAULT uuid_generate_v4(),
  "userId" uuid NOT NULL,
  "bookId" uuid NOT NULL,
  "borrowDate" TIMESTAMP NOT NULL DEFAULT now(),
  "returnDate" TIMESTAMP,
  "isReturned" boolean NOT NULL DEFAULT FALSE,
  CONSTRAINT "FK_borrowings_userId"
    FOREIGN KEY ("userId")
    REFERENCES "users" ("id") ON DELETE CASCADE,
  CONSTRAINT "FK_borrowings_bookId"
    FOREIGN KEY ("bookId")
    REFERENCES "books" ("id") ON DELETE RESTRICT
);

-- migrate:down

DROP TABLE IF EXISTS "borrowings";

-- Hapus tabel books (memiliki foreign key ke authors)
DROP TABLE IF EXISTS "books";

-- Hapus tabel users
DROP TABLE IF EXISTS "users";

-- Hapus tabel authors
DROP TABLE IF EXISTS "authors";

