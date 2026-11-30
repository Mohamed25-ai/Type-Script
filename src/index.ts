interface IUser {
    id: number;
    name: string;
    email: string;
    password: string;
    phone: string;
    age: number
}

interface INote {
    id: number,
    title: string,
    content: string,
    userId: User
}

class User {
    private _password: string;
    protected phone: string;
    public noteBooks: NoteBook[] = []
    public age: number;
    constructor(public id: number, public name: string, public email: string, password: string, phone: string, age: number) {
        this._password = password;
        this.phone = phone;
        if (age >= 18 && age <= 60) {
            this.age = age
        } else {
            throw new Error("Age must be between 18 to 60");
        }
    }
    addNotebook(notebook: NoteBook) {
        this.noteBooks.push(notebook)
    }
    displayInfo() {
        return {
            id: this.id,
            name: this.name,
            age: this.age,
            email: this.email,
            phone: this.phone,
        }
    }
}

const user1 = new User(1, "mohamed", "mohamed@123", "123456", "1324658", 22);
console.log(user1.displayInfo())

// 2

class Admin extends User {
    constructor(id: number, name: string, email: string, password: string, phone: string, age: number) {
        super(id, name, email, password, phone, age);
    }
    manageNotes(note: Note) {
        console.log(note.preview());
    }
}

// 3

class Note {
    private _userId: User;
    constructor(public id: number, public title: string, public content: string, author: User) {
        this._userId = author;
    }
    preview() {
        return this.content.substring(0, 25);
    }
    public set userId(id: User) {
        this._userId = id;
    }
}
const note1 = new Note(1, "sfddfssd", "sfsdfsfjgsg", user1);
const admin = new Admin(1, "admin", "efefsd.com", "dsdadssa", "asdsdasd", 33);
admin.manageNotes(note1);

// 4

class NoteBook {
    private notes: Note[] = [];
    addNote(
        id: number,
        title: string,
        content: string,
        userId: User
    ): void {
        const note = new Note(id, title, content, userId);
        this.notes.push(note);
    }
    removeNote(noteId: number): void {
        const noteIdx = this.notes.findIndex(
            note => note.id === noteId
        );
        if (noteIdx === -1) {
            throw new Error("Note not found");
        }
        this.notes.splice(noteIdx, 1);
    }
    displayNotes(): void {
        this.notes.forEach(note => {
            console.log(note.preview());
        });
    }
}

class Storage<T> {
    private items: T[] = []
    addItem(item: T) {
        this.items.push(item);
    }
    removeItem(item: T) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }
    getAllItems(): T[] {
        return this.items;
    }
}

/*
inheritance: Admin class inherit user class it has access for public and protected methods.
composition: A NoteBook contains multiple Note objects and note book can manage note.
aggregation: A User can own multiple notebooks notebook can exist independently of its user.
association: Each Note must have one author (User) One user can create multiple notes.



*/ 