// classes.ts

// Tạo interface IUser
interface IUser {
  name: string;
  email: string;
  isAdmin: boolean;
}

// Tạo class User implements IUser
class User implements IUser {
  name: string;
  email: string;
  isAdmin: boolean;

  constructor(name: string, email: string, isAdmin: boolean) {
    this.name = name;
    this.email = email;
    this.isAdmin = isAdmin;
  }

  getInfo(): string {
    return `User: ${this.name}, Email: ${this.email}, Admin: ${this.isAdmin}`;
  }
}

// Nâng cao: class AdminUser kế thừa User
class AdminUser extends User {
  constructor(name: string, email: string) {
    super(name, email, true);
  }

  deleteUser(user: User): void {
    console.log(`Admin ${this.name} deleted user ${user.name}`);
  }
}

/* ===== Tạo instance ===== */
const user1 = new User("Linh", "Pham.Thi.Hai.Linh@gmail.com", false);
const admin1 = new AdminUser("Linh1", "pham.thi.hai.linh@gmail.com");

/* ===== Gọi method ===== */
console.log(user1.getInfo());
console.log(admin1.getInfo());

admin1.deleteUser(user1);

/* ===== Mảng users gồm User & AdminUser ===== */
const users: User[] = [
  user1,
  admin1,
  new User("Hai Linh", "hailinh@gmail.com", false),
];

/* ===== Duyệt mảng và in info ===== */
users.forEach((user) => {
  console.log(user.getInfo());
});
