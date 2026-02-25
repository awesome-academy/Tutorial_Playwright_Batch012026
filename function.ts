// functions.ts

// Function tính tổng
function sum(a: number, b: number): number {
  return a + b;
}

// Arrow function tính tích
const multiply = (a: number, b: number): number => {
  return a * b;
};

// Function greet với tham số mặc định
function greet(name: string, role: string = "Guest"): void {
  console.log(`Hello ${name}, your role is ${role}`);
}

// Nâng cao: async function delayPrint
async function delayPrint(msg: string, time: number): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, time));
  console.log(msg);
}

/* ===== Test ===== */
console.log(sum(3, 5));          // 8
console.log(multiply(4, 6));     // 24
greet("Hai Linh");                  // Hello Hai Linh, your role is Guest
greet("Hai Linh", "Admin");           // Hello Hai Linh, your role is Admin
delayPrint("Hello after 2 seconds", 2000);
