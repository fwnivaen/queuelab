# QueueLab

QueueLab puts a linked FIFO queue beside an array-backed binary min-heap. Both structures get the same jobs. You can predict what comes out next, then see the list pointers and heap swaps for each step.

## Run it

Open `index.html` in a browser. There are no dependencies or build steps. Start with **Urgent jobs & a tie**: FIFO takes A, B, then C, but the priority queue takes B, C, then A. B and C share a priority and leave in arrival order. Use the other presets to try all ties or one job followed by an empty queue.

## How it works

- `queue.js` implements the linked queue, stable min-heap, and workloads.
- `app.js` handles stepping, predictions, and rendering the pointers, heap tree and array, and trace.
- Linked FIFO enqueue and dequeue are constant-time; heap insertion and removal normally take logarithmic work, and peek takes constant time. The trace shows structural steps, not elapsed time.
- Run `node --test tests/queue.test.js` to check ordering, ties, empty and singleton behavior, the heap invariant, and deterministic traces.

[Original project plan](docs/PLAN.md)

## Assistance

AI assisted with the original proposal and plan and with implementing, testing, and documenting this demo.
