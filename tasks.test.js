import test from 'node:test';
import assert from 'node:assert';
import { addTask, toggleTask, removeTask, percentDone } from './tasks.js';

test('adds a task and ignores blank text', () => {
  assert.strictEqual(addTask([], 'Read').length, 1);
  assert.strictEqual(addTask([], '   ').length, 0);
});

test('toggles, measures and removes a task', () => {
  let tasks = addTask([], 'Read');
  tasks = toggleTask(tasks, tasks[0].id);
  assert.strictEqual(percentDone(tasks), 100);
  assert.strictEqual(removeTask(tasks, tasks[0].id).length, 0);
});
