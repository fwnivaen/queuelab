# QueueLab implementation plan

## Learning goal

After using the tool, a learner should be able to predict the next removal from a FIFO queue or priority queue and explain the pointer changes or heap swaps involved.

## Structures and ordering

- FIFO: linked nodes with front and rear references. Enqueue and dequeue are O(1).
- Priority queue: binary min-heap stored in an array. Insert and remove-min are O(log n); peek is O(1).
- Smaller numeric priority runs first. Equal priorities use arrival order.
- Each job has an ID, label, numeric priority, and arrival sequence.

## Interface plan

1. Add the same job to both structures.
2. Predict which job each structure will remove.
3. Step through the operation.
4. Show the list pointers and both heap representations, with a short explanation of each step.
5. Reset or replay an example.

Examples will include equal priorities, a newly arrived urgent job, an empty structure, and a single job. Operation counts should distinguish comparisons, swaps, and pointer updates rather than pretend these are equivalent units of runtime.

## Build sequence

1. Implement and test the data structures independently of the UI.
2. Add deterministic event traces that the UI can replay.
3. Create the diagrams and controls.
4. Add prediction questions and concise explanations.
5. Test keyboard operation, readable labels, reset/replay, and error handling.
6. Publish a static demo only after checking its behavior.

## Tests to implement

- FIFO preserves insertion order.
- Removing from an empty structure is handled explicitly.
- A one-item removal restores the empty state.
- Equal priorities preserve arrival order.
- Heap parent ordering remains valid after every insertion and removal.
- Removing all heap entries matches an independently sorted reference sequence.
- Reset and replay reproduce the same state and event sequence.

## Not implemented yet

All executable functionality, automated tests, diagrams, and deployment are still pending. This document records a plan, not test results.
