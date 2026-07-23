const myLibrary = [];

class Book {
  constructor(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = crypto.randomUUID();
  }
}

// function Book(title, author, pages, read) {
//     if (!new.target) throw Error("Use 'new' operator!");

//     this.title = title;
//     this.author = author;
//     this.pages = pages;
//     this.read = read;
//     this.id = crypto.randomUUID();
// }

function addBookToLibrary(title, author, pages, read) {
  const book = new Book(title, author, pages, read);
  myLibrary.push(book);
  displayBooks();
}

function displayBooks() {
  const libraryContainer = document.querySelector(".library");

  // Clean up
  while (libraryContainer.firstChild) {
    libraryContainer.removeChild(libraryContainer.firstChild);
  }

  // Add all books into display
  for (const book of myLibrary) {
    // book card container
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    // book card content
    const title = document.createElement("h3");
    const author = document.createElement("h4");
    const pageCount = document.createElement("p");
    const readStatus = document.createElement("p");
    const removeButton = document.createElement("button");
    const changeReadButton = document.createElement("button");

    // edit book card content
    title.textContent = book.title;
    author.textContent = `By ${book.author}`;
    pageCount.textContent = `${book.pages} pages`;
    if (book.read) {
      readStatus.textContent = "Read";
      readStatus.classList.add("book-read");
    } else {
      readStatus.textContent = "Not Read";
      readStatus.classList.add("book-not-read");
    }
    removeButton.textContent = "Remove";
    removeButton.classList.add("remove-button");
    changeReadButton.textContent = "Read Status";
    changeReadButton.classList.add("change-read-button");

    removeButton.type = "button";
    changeReadButton.type = "button";
    removeButton.addEventListener("click", () => {
      const index = myLibrary.indexOf(book);
      myLibrary.splice(index, 1);
      bookCard.remove();
    });
    changeReadButton.addEventListener("click", () => {
      book.read = !book.read;
      if (book.read) {
        readStatus.textContent = "Read";
        readStatus.classList.replace("book-not-read", "book-read");
      } else {
        readStatus.textContent = "Not Read";
        readStatus.classList.replace("book-read", "book-not-read");
      }
    });

    bookCard.appendChild(title);
    bookCard.appendChild(author);
    bookCard.appendChild(pageCount);
    bookCard.appendChild(readStatus);
    bookCard.appendChild(removeButton);
    bookCard.appendChild(changeReadButton);
    libraryContainer.appendChild(bookCard);
  }
}

// Form validation
const form = document.querySelector("form");
const dialog = document.querySelector("dialog");
const bookTitle = document.getElementById("bookTitle");
const bookAuthor = document.getElementById("bookAuthor");
const bookPages = document.getElementById("bookPages");
const bookRead = document.getElementById("bookRead");
const titleErrorMessage = document.querySelector(
  "label[for='bookTitle'] .error",
);
const authorErrorMessage = document.querySelector(
  "label[for='bookAuthor'] .error",
);
const pagesErrorMessage = document.querySelector(
  "label[for='bookPages'] .error",
);

bookTitle.addEventListener("input", () => {
  if (bookTitle.validity.valid) {
    titleErrorMessage.textContent = "";
  } else {
    showTitleError();
  }
});

function showTitleError() {
  if (bookTitle.validity.valueMissing) {
    titleErrorMessage.textContent = "Enter a book title.";
  }
}

bookAuthor.addEventListener("input", () => {
  if (bookAuthor.validity.valid) {
    authorErrorMessage.textContent = "";
  } else {
    showAuthorError();
  }
});

function showAuthorError() {
  if (bookAuthor.validity.valueMissing) {
    authorErrorMessage.textContent = "Enter the book author.";
  }
}

bookPages.addEventListener("input", () => {
  if (bookPages.validity.valid) {
    pagesErrorMessage.textContent = "";
  } else {
    showPagesError();
  }
});

function showPagesError() {
  if (bookAuthor.validity.valueMissing) {
    pagesErrorMessage.textContent = "Enter page count.";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (
    !bookTitle.validity.valid ||
    !bookAuthor.validity.valid ||
    !bookPages.validity.valid
  ) {
    showTitleError();
    showAuthorError();
    showPagesError();
    return;
  }

  dialog.close();

  const title = bookTitle.value;
  const author = bookAuthor.value;
  const pages = bookPages.value;
  const read = bookRead.checked;

  addBookToLibrary(title, author, pages, read);

  //   Clean up
  bookTitle.value = "";
  bookAuthor.value = "";
  bookPages.value = "";
  bookRead.checked = "";
  titleErrorMessage.textContent = "Enter a book title.";
  authorErrorMessage.textContent = "Enter the book author.";
  pagesErrorMessage.textContent = "Enter page count.";
});
