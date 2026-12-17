// Retrieve Labels from HTML
const addButton = document.querySelector('.add-btn');

// Dialog Retrieve
const dialog = document.querySelector('.add-form');
const closeButton = document.getElementById('form-close');
const submitButton = document.getElementById('form-submit');
const form = document.querySelector('.library-form');

// DOM Manipulation for Library Cards
const cardContainer = document.querySelector('.card-container');

// 1. Book Class (replaces constructor function + Book.prototype methods)
class Book {
  constructor(title, author, pageNumber, read, genre) {
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pageNumber = pageNumber;
    this.read = read;
    this.genre = genre;
  }

  toggleRead() {
    this.read = !this.read;
  }

  getGenreClass() {
    if (!this.genre) return 'genre-default';

    switch (this.genre) {
      case 'theology':
        return 'genre-theology';
      case 'fiction':
        return 'genre-fiction';
      case 'nonFiction':
        return 'genre-nonfiction';
      default:
        return 'genre-default';
    }
  }
}

// 2. Library Class (encapsulates book storage and array operations)
class Library {
  #books = [];//Making #books private prevents external code from 
              // accidentally modifying or corrupting the array without going 
              // through your Library class methods

  get books() {
    return [...this.#books];
  }

  addBook(title, author, pageNumber, read, genre) {
    const book = new Book(title, author, pageNumber, read, genre);
    this.#books.push(book);
    console.log('Library Array:', this.#books);
    return book;
  }

  removeBook(bookId) {
    this.#books = this.#books.filter((book) => book.id !== bookId);
  }
}

const myLibrary = new Library();

// Start up data (Populate with data)
function startUpData() {
  myLibrary.addBook('Lord of the Rings', 'Tolkien', 504, false, 'fiction');
  myLibrary.addBook('Sermon on the Mount', 'Martyn Lloyd Jones', 534, false, 'theology');
  myLibrary.addBook('Knowing God', 'J.I. Packer', 640, false, 'theology');
  makeLibraryCard();
}

// Modal Event Listeners
addButton.addEventListener('click', () => {
  dialog.showModal();
  console.log('Showing Modal...');
});

closeButton.addEventListener('click', () => {
  form.reset();
  dialog.requestClose();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const formData = new FormData(form);
  const dataObject = Object.fromEntries(formData.entries());
  console.log('Data Object:', dataObject);

  const title = dataObject.title.trim();
  const author = dataObject.author.trim();
  const pageNumber = Number(dataObject.pageNumber);
  const read = Boolean(dataObject.read);
  const genre = dataObject.genre.trim();

  myLibrary.addBook(title, author, pageNumber, read, genre);
  makeLibraryCard();

  form.reset();
  dialog.close();
});

// UI Rendering
function makeLibraryCard() {
  const cardElements = myLibrary.books.map((book) => {
    // Layer 1 (Div name + specific id)
    const card = document.createElement('div');
    card.classList.add('card');
    card.dataset.id = book.id;

    // Layer 2 (Left/Right)
    const leftCard = document.createElement('div');
    leftCard.classList.add('left-card');

    const genreClass = book.getGenreClass();
    if (genreClass) {
      leftCard.classList.add(genreClass);
    }

    const rightCard = document.createElement('div');
    rightCard.classList.add('right-card');

    // Right Card Contents
    const cardTitle = document.createElement('h2');
    cardTitle.classList.add('card-title');
    cardTitle.textContent = book.title;

    const cardAuthor = document.createElement('p');
    cardAuthor.classList.add('card-author');
    cardAuthor.textContent = `Author: ${book.author}`;

    const pageNumber = document.createElement('p');
    pageNumber.classList.add('card-pageNumber');
    pageNumber.textContent = `Page Numbers: ${book.pageNumber}`;

    const cardStatus = document.createElement('p');
    cardStatus.classList.add('card-status');
    cardStatus.textContent = `Status: ${book.read ? 'Read' : 'Not Read'}`;
    cardStatus.classList.add(book.read ? 'status-read' : 'status-unread');

    const btnContainer = document.createElement('div');
    btnContainer.classList.add('card-btn-container');

    // Remove Button
    const removeBtn = document.createElement('button');
    removeBtn.classList.add('remove-btn', 'card-btn', 'btn');
    removeBtn.type = 'button';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', () => {
      myLibrary.removeBook(book.id);
      makeLibraryCard();
    });

    // Read Toggle Button
    const readBtn = document.createElement('button');
    readBtn.classList.add('read-btn', 'card-btn', 'btn');
    readBtn.type = 'button';
    readBtn.textContent = book.read ? 'Unread' : 'Read';
    readBtn.classList.add(book.read ? 'read' : 'unread');
    readBtn.addEventListener('click', () => {
      book.toggleRead();
      makeLibraryCard();
    });

    btnContainer.append(removeBtn, readBtn);
    rightCard.append(cardTitle, cardAuthor, pageNumber, cardStatus, btnContainer);
    card.append(leftCard, rightCard);
    return card;
  });

  cardContainer.replaceChildren(...cardElements);
}

// Start Up Data
startUpData();
