let username: string = "Pham Thi Hai Linh";
let age: number = 20;
let isActive: boolean = true;
let roles: string[] = ["user", "editor"];

// Khai báo object user
let user: {
  name: string;
  email: string;
  isAdmin: boolean;
} = {
  name: "Pham Thi Hai Linh",
  email: "pham.thi.hai.linh@gmail.com",
  isAdmin: false,
};

// In thông tin user theo format yêu cầu
console.log(
  `User: ${user.name} (email: ${user.email}), Roles: ${roles.join(
    ", "
  )}, Active: ${isActive}`
);

// Nâng cao: function kiểm tra tuổi
function checkAge(age: number): string {
  return age >= 18 ? "Adult" : "Under 18";
}

// Gọi function
console.log(checkAge(age));
