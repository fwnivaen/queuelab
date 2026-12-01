(function (root) {
  "use strict";

  class FIFO {
    constructor() {
      this.front = null;
      this.rear = null;
    }

    add(job) {
      const node = { job, next: null };
      if (this.rear) this.rear.next = node;
      else this.front = node;
      this.rear = node;
    }

    take() {
      if (!this.front) return null;
      const job = this.front.job;
      this.front = this.front.next;
      if (!this.front) this.rear = null;
      return job;
    }

    jobs() {
      const out = [];
      for (let node = this.front; node; node = node.next) out.push(node.job);
      return out;
    }
  }

  function first(a, b) {
    return a.priority < b.priority ||
      (a.priority === b.priority && a.arrival < b.arrival);
  }

  class MinHeap {
    constructor() {
      this.items = [];
    }

    swap(a, b, swaps) {
      [this.items[a], this.items[b]] = [this.items[b], this.items[a]];
      swaps.push([a, b]);
    }

    add(job) {
      const swaps = [];
      let i = this.items.push(job) - 1;
      while (i > 0) {
        const parent = Math.floor((i - 1) / 2);
        if (!first(this.items[i], this.items[parent])) break;
        this.swap(i, parent, swaps);
        i = parent;
      }
      return swaps;
    }

    take() {
      if (!this.items.length) return { job: null, swaps: [] };
      const job = this.items[0];
      const tail = this.items.pop();
      const swaps = [];
      if (this.items.length) {
        this.items[0] = tail;
        let i = 0;
        while (true) {
          const left = 2 * i + 1;
          const right = left + 1;
          let best = i;
          if (left < this.items.length &&
              first(this.items[left], this.items[best])) best = left;
          if (right < this.items.length &&
              first(this.items[right], this.items[best])) best = right;
          if (best === i) break;
          this.swap(i, best, swaps);
          i = best;
        }
      }
      return { job, swaps };
    }
  }

  const jobs = (...priorities) => priorities.map((priority, arrival) => ({
    id: String.fromCharCode(65 + arrival), priority, arrival
  }));
  const data = { urgent: jobs(3, 1, 1), equal: jobs(2, 2, 2), singleton: jobs(4) };

  function workload(key) {
    return data[key].map(job => ({ ...job }));
  }

  const api = { FIFO, MinHeap, first, workload };
  if (typeof module !== "undefined") module.exports = api;
  else root.QueueLab = api;
})(globalThis);
