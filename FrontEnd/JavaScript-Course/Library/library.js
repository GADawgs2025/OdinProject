//Retrieve Labels from HTMl
const addButton = document.querySelector('.add-btn');

//Dialog Retrieve:
const dialog = document.querySelector('.add-form');
const closeButton = document.getElementById('form-close');
const submitButton = document.getElementById('form-submit');
const form = document.querySelector(".library-form");

//DOM Maninpulation for Library Cards:
const cardContainer = document.querySelector('.card-container');
const cardStatus = document.querySelector('.card-status');

const library=[];




function Book(title,author,pageNumber,read,genre){
    if (!new.target) {
    throw new Error("Book must be called with 'new'");
  }
    this.id = crypto.randomUUID(); // unique, stable identifier
    this.title=title;
    this.author=author;
    this.pageNumber=pageNumber;
    this.read=read; 
    this.genre=genre;
    
}

//Start up data (Populate with data):
function startUpData(){
    addBookToLibrary("Lord of the Rings", "Tolkien", "504", false, "fiction");
    addBookToLibrary("Sermon on the Mount", "Martyn Lloyd Jones", "534", false, "theology");
    addBookToLibrary("Knowing God", "J.I. Packer", "640", false, "theology");
    makeLibraryCard();
}

addButton.addEventListener("click", ()=>{
    //Display Modal with Form
    //Modal Learning: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dialog
    dialog.showModal();
    console.log("Showing Modal...");
});


closeButton.addEventListener("click", ()=>{
    form.reset();
    dialog.requestClose();
});


form.addEventListener("submit", (event)=>{
    // Stop the form from refreshing the page
    event.preventDefault();


    //Grabbing data from the Form...
    const formData = new FormData(form);
    const dataObject = Object.fromEntries(formData.entries());
    console.log("Data Object:", dataObject);

    
    const title = dataObject.title.trim();
    const author = dataObject.author.trim();
    const pageNumber = Number(dataObject.pageNumber);
    const read = Boolean(dataObject.read); // true if checkbox is checked, false otherwise
    const genre = dataObject.genre.trim();
    
    //Method Call:
    addBookToLibrary(title,author,pageNumber,read,genre);

    makeLibraryCard();

    // Reset form and close modal
    form.reset();
    dialog.close();
});

//ADD Button press Method
function addBookToLibrary(title,author,pageNumber,read,genre){
    const book = new Book(title,author,pageNumber,read,genre);
    library.push(book);
    console.log("Library Array:", library);
    return book;
}

function changeReadStatus(library){
    library.map()
}

// Adds the toggleRead function to the Book prototype
Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

Book.prototype.getGenreClass = function () {
    // If genre doesn't exist for some reason, return fallback immediately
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
};
//const cardContainer = document.querySelector('.card-container');
function makeLibraryCard(){
    const cardElements = library.map((book)=>{
        //Layer 1 (Div name + specific id)
        const card = document.createElement('div');
        card.classList.add('card');
        card.dataset.id = book.id;

        // Layer 2 (Left/Right)
        const leftCard = document.createElement('div');
        leftCard.classList.add('left-card');
        
        // Grab class name safely
        const genreClass = book.getGenreClass();
        if (genreClass) {
            leftCard.classList.add(genreClass);
        }

        const rightCard = document.createElement('div');
        rightCard.classList.add('right-card');
        //Right Card Contents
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
        // Dynamically add a clean, custom class string based on the boolean status
        cardStatus.classList.add(book.read ? 'status-read' : 'status-unread');

        const btnContainer = document.createElement('div');
        btnContainer.classList.add('card-btn-container');
        
        //Button Branch
        const removeBtn = document.createElement('button');
        removeBtn.classList.add('remove-btn', 'card-btn', 'btn');
        removeBtn.type='button';
        removeBtn.textContent='Remove';
        // (Add Event for Button) Direct lexical scope access to the exact 'book' object!
        removeBtn.addEventListener('click', () => {
            // 1. Pass 'book' into indexOf to find its position in the array
            const index = library.indexOf(book);   
            // 2. Only splice if the book was actually found (-1 means not found)
            if (index > -1) {
                library.splice(index, 1); // Removes 1 item at that index position
                // 3. Re-render the screen so the card disappears instantly
                makeLibraryCard(); 
            }
        });

        const readBtn = document.createElement('button');
        readBtn.classList.add('read-btn', 'card-btn', 'btn');
        readBtn.type='button';
        readBtn.textContent = book.read ? 'Unread' : 'Read'; //True or False
        readBtn.classList.add(book.read);
        // (Add Event for Button) Direct lexical scope access to toggle this specific 'book'
        readBtn.addEventListener('click', ()=>{
            book.toggleRead();
            makeLibraryCard();
        });
        //Append (First in Last Out)
        btnContainer.append(removeBtn, readBtn);
        rightCard.append(cardTitle,cardAuthor,pageNumber,cardStatus,btnContainer);
        card.append(leftCard,rightCard);
        return card;
    });
    cardContainer.replaceChildren(...cardElements);
}

//Start Up Data:
startUpData();