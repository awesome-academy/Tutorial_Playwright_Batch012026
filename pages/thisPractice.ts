class Counter {
  count: number = 0;

  increment() {
    this.count++;
    console.log(`Count is now: ${this.count}`);
  }

  reset() {
    this.count = 0;
    console.log("Counter reset");
  }
}

// Tạo instance và gọi các method
const counter = new Counter();

counter.increment();
counter.increment();
counter.reset();

console.log(`Final count value: ${counter.count}`);
