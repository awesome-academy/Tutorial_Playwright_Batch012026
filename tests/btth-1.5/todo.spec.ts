import { expect, test } from '@playwright/test';

test('Manage Todo List - Demo Filter, Nth, and First', async ({ page }) => {
  // Đi đến trang TodoMVC
  await page.goto('https://demo.playwright.dev/todomvc');

  // Khai báo locator cho ô input nhập task
  const todoInput = page.locator('.new-todo');

  // 1. THÊM 3 CÔNG VIỆC: Task A, Task B, Task C
  const tasks = ['Task A', 'Task B', 'Task C'];
  for (const task of tasks) {
    await todoInput.fill(task);
    await todoInput.press('Enter');
  }

  // Khai báo locator chung cho danh sách các task
  const todoItems = page.locator('.todo-list li');

  // 2. ĐÁNH DẤU HOÀN THÀNH CÔNG VIỆC THỨ 2 (Dùng .nth(1))
  const secondTask = todoItems.nth(1);
  await secondTask.locator('.toggle').check();

  // Kiểm tra xem task đó đã được gạch ngang (class completed) chưa
  await expect(secondTask).toHaveClass(/completed/);

  // 3. KIỂM TRA CÔNG VIỆC ĐẦU TIÊN LÀ TASK A (Dùng .first())
  const firstTask = todoItems.first();
  await expect(firstTask).toHaveText('Task A');

  // 4. TÌM TASK C, HOVER VÀ XÓA (Dùng .filter())
  const taskC = todoItems.filter({ hasText: 'Task C' });

  // Di chuột vào để hiện nút 'X' (destroy)
  await taskC.hover();

  // Nhấn vào nút xóa (thường là button có class .destroy)
  await taskC.locator('.destroy').click();

  // ASSERT: Kiểm tra chắc chắn Task C đã biến mất khỏi danh sách
  await expect(taskC).not.toBeVisible();

  // Kiểm tra số lượng item còn lại trong danh sách là 2
  await expect(todoItems).toHaveCount(2);
});
