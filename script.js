const library = [];
const domLibrary = document.querySelector(".books-container");
const form = document.querySelector("form");
const modalOverlay = document.querySelector(".modal-overlay");

const bookTitle = document.querySelector("#title");
const bookAuthor = document.querySelector("#author");
const noOfPages = document.querySelector("#pages");
const bookHasBeenRead = document.querySelector("#yes");
const modalBtn = document.querySelector(".show-form-btn");
const closeModalBtn = document.querySelector(".close-modal-btn");
const error = document.querySelector(".error");

class Book {
  #id = crypto.randomUUID();
  constructor(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = `gene${this.#id}rated`;
  }
}

function loadLibrary() {
  const storedBooks = localStorage.getItem("myLibrary");
  if (storedBooks) {
    const parsedBooks = JSON.parse(storedBooks);
    parsedBooks.forEach((book) => library.push(book));
  }
  displayLibrary();
}

function saveLibrary() {
  localStorage.setItem("myLibrary", JSON.stringify(library));
}

loadLibrary();

modalBtn.addEventListener("click", function () {
  modalOverlay.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", function () {
  modalOverlay.classList.add("hidden");
});

modalOverlay.addEventListener("click", function (e) {
  if (e.target === modalOverlay) {
    modalOverlay.classList.add("hidden");
  }
});

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  library.push(newBook);

  saveLibrary();
  displayLibrary();
}

form.addEventListener("submit", function (e) {
  e.preventDefault();
  if (
    bookTitle.validity.valid &&
    bookAuthor.validity.valid &&
    noOfPages.validity.valid &&
    !noOfPages.validity.rangeUnderFlow
  ) {
    addBookToLibrary(
      bookTitle.value,
      bookAuthor.value,
      noOfPages.value,
      bookHasBeenRead.checked ? true : false
    );
    modalOverlay.classList.add("hidden");
    e.target.reset();
    error.textContent = "";
  } else {
    if (bookTitle.validity.valueMissing) error.textContent = "Enter book title";
    else if (bookAuthor.validity.valueMissing)
      error.textContent = "Enter name of author";
    else if (noOfPages.validity.valueMissing)
      error.textContent = "Enter a valid number of pages";
    else if (noOfPages.value < 1)
      error.textContent = "Number of pages cannot be zero";
  }
});

function displayLibrary() {
  domLibrary.innerHTML = "";

  if (library.length === 0) {
    const emptyState = document.createElement("div");
    emptyState.classList.add("empty-message");

    const emptyTitle = document.createElement("h2");
    emptyTitle.textContent = "Your library is empty";

    const emptyText = document.createElement("p");
    emptyText.textContent =
      'Click the "Add New Book" button above to get started.';

    emptyState.appendChild(emptyTitle);
    emptyState.appendChild(emptyText);
    domLibrary.appendChild(emptyState);
    return;
  }

  for (const book of library) {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");
    bookCard.id = book.id;

    const titleEl = document.createElement("h3");
    titleEl.textContent = book.title;

    const detailsEl = document.createElement("p");
    detailsEl.innerHTML = `By <strong>${book.author}</strong><br>${book.pages} pages`;

    const statusEl = document.createElement("p");
    statusEl.textContent = book.read ? "• Read" : "• Not Read";
    statusEl.style.color = book.read ? "#16a34a" : "#dc2626";
    statusEl.style.fontWeight = "bold";
    statusEl.style.fontSize = "0.9rem";

    const actionsContainer = document.createElement("div");
    actionsContainer.classList.add("dl-container");
    actionsContainer.style.marginTop = "auto";

    const changeReadStatusBtn = document.createElement("button");
    changeReadStatusBtn.textContent = book.read ? "Mark Unread" : "Mark Read";
    changeReadStatusBtn.classList.add("change-read-button");
    changeReadStatusBtn.addEventListener("click", function () {
      book.read = !book.read;
      saveLibrary();
      displayLibrary();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.classList.add("delete-book-btn");
    deleteButton.addEventListener("click", function () {
      const index = library.findIndex((e) => e.id === book.id);
      library.splice(index, 1);
      saveLibrary();
      displayLibrary();
    });

    actionsContainer.appendChild(changeReadStatusBtn);
    actionsContainer.appendChild(deleteButton);

    bookCard.appendChild(titleEl);
    bookCard.appendChild(detailsEl);
    bookCard.appendChild(statusEl);
    bookCard.appendChild(actionsContainer);

    domLibrary.appendChild(bookCard);
  }
}
