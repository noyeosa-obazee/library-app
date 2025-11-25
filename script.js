const library = [];
const domLibrary = document.querySelector('.books-container');
const form = document.querySelector('form');
const bookTitle = document.querySelector('#title');
const bookAuthor = document.querySelector('#author');
const noOfPages = document.querySelector('#pages');
const bookHasBeenRead = document.querySelector('#yes');
const addBookButton = document.querySelector('.add-book-btn');
const modalBtn = document.querySelector('.show-form-btn')
const closeModalBtn = document.querySelector('.close-modal-btn')
const error = document.querySelector('.error')

class Book {
    #id = crypto.randomUUID();
    constructor(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    this.id = `gene${this.#id}rated`;
    }
    info = function () {
        return `${this.title} by ${this.author}, ${this.pages} pages, ${this.read ? 'Read' : 'Unread'}`;
    }
};

modalBtn.addEventListener('click', function() {
    if (form.classList.contains('hidden')) form.classList.remove('hidden')
    else form.classList.add('hidden')
})

closeModalBtn.addEventListener('click', function () {
    form.classList.add('hidden')
})

function addBookToLibrary(title, author, pages, read) {
    const newBook = new Book(title, author, pages, read)
    library.push(newBook);
    displayLibrary()
};

form.addEventListener('submit', function (e) {
    e.preventDefault()
    if (bookTitle.validity.valid && bookAuthor.validity.valid && noOfPages.validity.valid && !noOfPages.validity.rangeUnderFlow) { 
    addBookToLibrary(bookTitle.value, bookAuthor.value, noOfPages.value, bookHasBeenRead.checked ? true : false)
    form.classList.add('hidden')
    e.target.reset()
    error.textContent = ''
    }

    else {
        if (bookTitle.validity.valueMissing) {
            error.textContent = 'Enter book title'
        }

        else if (bookAuthor.validity.valueMissing) {
            error.textContent = 'Enter name of author'
        }

        else if (noOfPages.validity.valueMissing) {
            error.textContent = 'Enter a valid number of pages'
        }

        else if (noOfPages.value < 1) {
            error.textContent = 'Number of pages cannot be zero'
        }
    }
})


function displayLibrary() {
     for (const book of library) {
    if(document.querySelector(`#${book.id}`) !== null) document.querySelector(`#${book.id}`).remove()
    const bookCard = document.createElement('div')
    const bookCardContent = document.createElement('div')
    bookCardContent.classList.add('book-card-content')
    bookCard.classList.add('book-card')
    bookCard.id = book.id
    bookCardContent.textContent = book.info()
    styleLastWord(bookCardContent, book.read ? 'green' : '#dc2626')
    const deleteButtonContainer = document.createElement('div')
    deleteButtonContainer.classList.add('dl-container')
    const deleteButton = document.createElement('button')
    deleteButton.textContent = 'Delete'
    deleteButton.classList.add('delete-book-btn')
    deleteButton.addEventListener('click', function() {
        library.splice(library.indexOf(library.find(e => e.id === book.id)), 1)
        document.querySelector(`#${book.id}`).remove()
    })
    const changeReadStatusBtn = document.createElement('button')
    changeReadStatusBtn.textContent = 'Read'
    changeReadStatusBtn.classList.add('change-read-button')
    changeReadStatusBtn.addEventListener('click', function() {
        book.read = true
        deleteButtonContainer.removeChild(changeReadStatusBtn)
        bookCardContent.textContent = book.info()
        styleLastWord(bookCardContent, book.read ? 'green' : '#dc2626')
    })
    deleteButtonContainer.appendChild(deleteButton)
    if(!book.read) deleteButtonContainer.appendChild(changeReadStatusBtn)
    bookCard.appendChild(bookCardContent)
    bookCard.appendChild(deleteButtonContainer)
    domLibrary.appendChild(bookCard)
}}

displayLibrary()

function styleLastWord(element, color) {
    const words = element.textContent.split(' ')

    if(words.length > 0) {
        const lastWord = words.pop()
        const restOfText = words.join(' ')

        element.textContent = ''
        const mainText = document.createTextNode(restOfText + ' ')

        const lastWordSpan = document.createElement('span')
        lastWordSpan.textContent = lastWord;
        lastWordSpan.style.color = color
        lastWordSpan.style.textDecoration = 'underline dotted'

        element.appendChild(mainText)
        element.appendChild(lastWordSpan)
    }
}

 
    

