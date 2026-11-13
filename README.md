# QueueLab

A planned interactive explanation of FIFO queues and priority queues using the same set of jobs.

## Current status

**Planning stage. No runnable demo yet.** This repository currently contains the project proposal and implementation plan, not a finished application.

What is done:
- Selected the learning objective: compare removal order and the work needed to maintain each structure.
- Defined a linked-list FIFO queue and an array-based binary min-heap as the two structures.
- Planned synchronized heap tree/array views, front/rear pointers, prediction questions, and step-by-step traces.
- Defined the initial scope and test cases in [the project plan](docs/PLAN.md).

What still needs to be built:
- The queue and heap implementations and automated tests.
- The browser interface and diagrams.
- Step controls, explanations, reset/replay, and prediction questions.
- Keyboard accessibility, visual review, and a public demo.

## Why compare them?

FIFO removes jobs in arrival order. A priority queue removes the job with the smallest priority number first. QueueLab will let a learner see why the same input produces different results and what changes inside each data structure.

## Scope

A static HTML/CSS/JavaScript teaching tool. It will model one worker, not a production distributed job system. It will not reuse or present a SQL-backed job queue as an implementation of these data structures.

## Assistance

AI assisted with drafting this proposal and plan. Implementation and validation are still pending. This repository does not claim that planned functionality already exists.
