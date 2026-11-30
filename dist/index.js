"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class User {
    id;
    name;
    email;
    _password;
    phone;
    noteBooks = [];
    age;
    constructor(id, name, email, password, phone, age) {
        this.id = id;
        this.name = name;
        this.email = email;
        this._password = password;
        this.phone = phone;
        if (age >= 18 && age <= 60) {
            this.age = age;
        }
        else {
            throw new Error("Age must be between 18 to 60");
        }
    }
    addNotebook(notebook) {
        this.noteBooks.push(notebook);
    }
    displayInfo() {
        return {
            id: this.id,
            name: this.name,
            age: this.age,
            email: this.email,
            phone: this.phone,
        };
    }
}
const user1 = new User(1, "mohamed", "mohamed@123", "123456", "1324658", 22);
console.log(user1.displayInfo());
class Admin extends User {
    constructor(id, name, email, password, phone, age) {
        super(id, name, email, password, phone, age);
    }
    manageNotes(note) {
        console.log(note.preview());
    }
}
class Note {
    id;
    title;
    content;
    _userId;
    constructor(id, title, content, author) {
        this.id = id;
        this.title = title;
        this.content = content;
        this._userId = author;
    }
    preview() {
        return this.content.substring(0, 25);
    }
    set userId(id) {
        this._userId = id;
    }
}
const note1 = new Note(1, "sfddfssd", "sfsdfsfjgsg", user1);
const admin = new Admin(1, "admin", "efefsd.com", "dsdadssa", "asdsdasd", 33);
admin.manageNotes(note1);
class NoteBook {
    notes = [];
    addNote(id, title, content, userId) {
        const note = new Note(id, title, content, userId);
        this.notes.push(note);
    }
    removeNote(noteId) {
        const noteIdx = this.notes.findIndex(note => note.id === noteId);
        if (noteIdx === -1) {
            throw new Error("Note not found");
        }
        this.notes.splice(noteIdx, 1);
    }
    displayNotes() {
        this.notes.forEach(note => {
            console.log(note.preview());
        });
    }
}
class Storage {
    items = [];
    addItem(item) {
        this.items.push(item);
    }
    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }
    getAllItems() {
        return this.items;
    }
}
