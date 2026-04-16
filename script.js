let books = JSON.parse(localStorage.getItem("books")) || [];

// 🔐 LOGIN
function login() {
    let user = document.getElementById("username").value;
    let pass = document.getElementById("password").value;

    if (user === "diksha" && pass === "1234") {
        document.getElementById("loginPage").style.display = "none";
        document.getElementById("app").style.display = "block";
    } else {
        alert("Invalid login!");
    }
}

// 🔓 LOGOUT
function logout() {
    location.reload();
}

// ➕ ADD BOOK
function addBook() {
    let id = document.getElementById("id").value;
    let name = document.getElementById("name").value;
    let author = document.getElementById("author").value;

    if (!id || !name || !author) {
        alert("Fill all fields");
        return;
    }

    let exists = books.some(book => book.id == id);
    if (exists) {
        alert("Book ID exists!");
        return;
    }

    books.push({ id, name, author, issued: false });
    saveAndDisplay();
}

// 📖 DISPLAY
function displayBooks(list = books) {
    let table = document.getElementById("bookTable");
    table.innerHTML = "";

    list.forEach((book, index) => {
        let row = `
            <tr>
                <td>${book.id}</td>
                <td>${book.name}</td>
                <td>${book.author}</td>
                <td>${book.issued ? "Issued" : "Available"}</td>
                <td>
                    <button class="delete-btn" onclick="deleteBook(${index})">Delete</button>
                </td>
            </tr>
        `;
        table.innerHTML += row;
    });
}

// 🔍 SEARCH
function searchBooks() {
    let query = document.getElementById("searchBar").value.toLowerCase();

    let filtered = books.filter(book =>
        book.name.toLowerCase().includes(query)
    );

    displayBooks(filtered);
}

// 📥 ISSUE
function issueBook() {
    let id = document.getElementById("searchId").value;

    let found = false;

    books.forEach(book => {
        if (book.id == id) {
            book.issued = true;
            found = true;
        }
    });

    if (!found) alert("Book not found");

    saveAndDisplay();
}

// 📤 RETURN
function returnBook() {
    let id = document.getElementById("searchId").value;

    let found = false;

    books.forEach(book => {
        if (book.id == id) {
            book.issued = false;
            found = true;
        }
    });

    if (!found) alert("Book not found");

    saveAndDisplay();
}

// ❌ DELETE
function deleteBook(index) {
    books.splice(index, 1);
    saveAndDisplay();
}

// 💾 SAVE
function saveAndDisplay() {
    localStorage.setItem("books", JSON.stringify(books));
    displayBooks();
}

displayBooks();