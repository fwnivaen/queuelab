"use strict";

const { FIFO, MinHeap, workload } = QueueLab;
const get = id => document.getElementById(id);
const example = get("example");
const step = get("step");
const fifoChoice = get("pick-fifo");
const heapChoice = get("pick-heap");
let jobs, cursor, fifo, heap, fifoOut, heapOut, moves;

function list(id, values, label, empty) {
  const container = get(id);
  container.replaceChildren();
  if (!values.length) {
    const item = document.createElement("li");
    item.className = "empty";
    item.textContent = empty;
    container.append(item);
  }
  values.forEach((job, i) => {
    const item = document.createElement("li");
    item.textContent = label(job, i);
    if (id === "jobs" && i < cursor) item.className = "done";
    container.append(item);
  });
}

function predictionOptions(select, values) {
  select.replaceChildren(new Option("Choose a job", ""));
  values.forEach(job => select.add(new Option(job.id, job.id)));
}

function tree() {
  const container = get("tree");
  container.replaceChildren();
  if (!heap.items.length) container.textContent = "Empty";
  heap.items.forEach((job, i) => {
    const node = document.createElement("div");
    node.className = i === 0 ? "tree-node root" : "tree-node";
    node.textContent = `${["Root", "Left child", "Right child"][i]}: ${job.id} (${job.priority})`;
    container.append(node);
  });
}

function render() {
  const waiting = fifo.jobs();
  const isAdding = cursor < jobs.length;
  const empty = !(isAdding || waiting.length);
  list("jobs", jobs, (job, i) => `${job.id} (${job.priority})${i < cursor ? " ✓" : ""}`, "None");
  list("fifo", waiting, job => `${job.id} (${job.priority})`, "Empty");
  list("heap", heap.items, (job, i) => `[${i}] ${job.id} (${job.priority})`, "Empty");
  tree();
  get("front").textContent = `Front: ${fifo.front?.job.id ?? "none"}`;
  get("rear").textContent = `Rear: ${fifo.rear?.job.id ?? "none"}`;
  get("fifo-out").textContent = fifoOut.join(" → ") || "None";
  get("heap-out").textContent = heapOut.join(" → ") || "None";
  get("prediction").hidden = isAdding;
  fifoChoice.disabled = empty;
  heapChoice.disabled = empty;
  predictionOptions(fifoChoice, waiting);
  predictionOptions(heapChoice, waiting);
  step.disabled = empty;
  step.textContent = isAdding ? `Add job ${jobs[cursor].id}` : "Remove next jobs";
  get("status").textContent = isAdding
    ? `Next: add job ${jobs[cursor].id} to both queues. Parentheses show priority.`
    : empty ? "Both queues are empty. Reset or choose another workload."
      : "Next: each queue removes one job. Make a prediction or step without one.";
  get("trace").replaceChildren(...moves.map(message => {
    const item = document.createElement("li");
    item.textContent = message;
    return item;
  }));
}

function swapText(swaps) {
  if (!swaps.length) return "no swaps";
  return swaps.map(([a, b]) => `swapped [${a}] with [${b}]`).join(", ");
}

function reset() {
  jobs = workload(example.value);
  cursor = 0;
  fifo = new FIFO();
  heap = new MinHeap();
  fifoOut = [];
  heapOut = [];
  moves = [];
  get("feedback").textContent = "";
  render();
}

function advance() {
  if (cursor < jobs.length) {
    const job = jobs[cursor++];
    const oldRear = fifo.rear?.job.id;
    fifo.add(job);
    const swaps = heap.add(job);
    const link = oldRear ? `Linked ${oldRear} to ${job.id} and moved rear` : `Set front and rear to ${job.id}`;
    moves.unshift(`Added ${job.id}: FIFO: ${link}. Heap: appended, then ${swapText(swaps)}.`);
  } else if (fifo.front) {
    const guessFIFO = fifoChoice.value;
    const guessHeap = heapChoice.value;
    const f = fifo.take();
    const { job: h, swaps } = heap.take();
    fifoOut.push(f.id);
    heapOut.push(h.id);
    const feedback = [
      guessFIFO && (guessFIFO === f.id ? "FIFO: correct." : `FIFO took ${f.id}, not ${guessFIFO}.`),
      guessHeap && (guessHeap === h.id ? "Priority queue: correct." : `Priority queue took ${h.id}, not ${guessHeap}.`)
    ].filter(Boolean);
    get("feedback").textContent = feedback.join(" ");
    const pointer = fifo.front ? `Front moved to ${fifo.front.job.id}.` : "Front and rear are now empty.";
    const repair = heap.items.length ? `Moved the last item to the root, then ${swapText(swaps)}.` : "The last heap slot is now empty.";
    moves.unshift(`Removed: FIFO took ${f.id}. ${pointer} Heap took ${h.id}. ${repair}`);
  }
  render();
}

example.addEventListener("change", reset);
step.addEventListener("click", advance);
get("reset").addEventListener("click", reset);
reset();
