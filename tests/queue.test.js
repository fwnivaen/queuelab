const { test } = require("node:test");
const { deepEqual, equal, ok } = require("node:assert/strict");
const { FIFO, MinHeap, first, workload } = require("../queue.js");

function checkHeap(heap) {
  heap.items.forEach((job, i) => {
    if (i > 0) ok(!first(job, heap.items[Math.floor((i - 1) / 2)]));
  });
}

test("same input, different removal order and a stable tie", () => {
  const fifo = new FIFO();
  const heap = new MinHeap();
  for (const j of workload("urgent")) {
    fifo.add(j); heap.add(j); checkHeap(heap);
  }
  deepEqual([fifo.take().id, fifo.take().id, fifo.take().id], ["A", "B", "C"]);
  deepEqual([heap.take().job.id, heap.take().job.id, heap.take().job.id], ["B", "C", "A"]);
});

test("empty removal and singleton clear the structure for reuse", () => {
  const fifo = new FIFO();
  const heap = new MinHeap();
  const [job] = workload("singleton");
  equal(fifo.take(), null);
  equal(heap.take().job, null);
  fifo.add(job);
  heap.add(job);
  equal(fifo.front, fifo.rear);
  equal(fifo.take(), job);
  equal(heap.take().job, job);
  equal(fifo.front, null);
  equal(fifo.rear, null);
  equal(heap.items.length, 0);
  fifo.add(job);
  equal(fifo.take(), job);
});

test("all tied jobs stay in arrival order", () => {
  const heap = new MinHeap();
  workload("equal").forEach(job => heap.add(job));
  deepEqual(Array.from({length: 3}, () => heap.take().job.id), ["A", "B", "C"]);
});

test("heap invariant holds after every insert and removal in a larger trace", () => {
  const heap = new MinHeap();
  const input = Array.from({ length: 50 }, (_, arrival) => ({
    id: arrival, priority: (arrival * 7919) % 13, arrival
  }));
  input.forEach(job => { heap.add(job); checkHeap(heap); });
  const actual = input.map(() => { const { job } = heap.take(); checkHeap(heap); return job; });
  deepEqual(actual, [...input].sort((a, b) => a.priority - b.priority || a.arrival - b.arrival));
});

test("resetting a workload gives the same immutable starting jobs and swap trace", () => {
  function trace() {
    const heap = new MinHeap();
    return workload("urgent").map(job => heap.add(job));
  }
  const modified = workload("urgent");
  modified[0].id = "X";
  equal(workload("urgent")[0].id, "A");
  deepEqual(trace(), trace());
  deepEqual(trace()[1], [[1, 0]]);
});
