const libraries = document.getElementById("library");
const newBookButton = document.getElementById("newBookBtn");
const bookForm = document.getElementById("bookForm");
const overlay = document.getElementById("overlay");

const myLibrary = [];

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
}

const displayBooks = () => {
  libraries.innerHTML = "";
  for (let i = 0; i < myLibrary.length; i++) {
    const addCard = document.createElement('div');
    const book = myLibrary[i];
    addCard.classList.add("book");
    const deleteCard = document.createElement('button');
    deleteCard.innerText = "\u00D7";
    deleteCard.addEventListener('click',() => {
      if (window.confirm("Sure wanna delete this card?")) {
        myLibrary.splice(i, 1);
        displayBooks();
      }
    })

    const h2 = document.createElement('h3');
    h2.innerText = "The Book " + myLibrary[i].id;

    const makeP = (text) => {
    const p = document.createElement('p');
    p.innerText = text;
    return p;
      };

    const readElement = makeP("Status: " + (book.read ? "Read" : "Unread"));
    readElement.addEventListener('click', () => {
      book.read = !book.read;
      displayBooks();
    })
    
    addCard.appendChild(h2);
    addCard.appendChild(makeP("Title: " + book.title));
    addCard.appendChild(makeP("Author: " + book.author));
    addCard.appendChild(makeP("Pages: " + book.pages));
    addCard.appendChild(readElement);
    addCard.appendChild(deleteCard);
    libraries.prepend(addCard);
  }
}

const newButton = () => {
  bookForm.style.display = 'block';
  bookForm.classList.add('active');
  overlay.classList.add('active');
}

const submit = (event) => {
  event.preventDefault();

  const title = document.getElementById('title').value;
  const author = document.getElementById('author').value;
  const pages = document.getElementById('pages').value;
  const read = document.getElementById('read').checked;
  
  addBookToLibrary(title, author, pages, read)
  displayBooks();
  bookForm.reset();
  bookForm.style.display = 'none';
  overlay.classList.remove('active');
}

overlay.addEventListener('click', () => {
  bookForm.classList.remove('active');
  overlay.classList.remove('active');
});

newBookButton.addEventListener('click', newButton);
bookForm.addEventListener('submit', submit);