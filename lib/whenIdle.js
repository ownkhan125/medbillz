/*
  Runs slow preparation work (splitting text, building particle dots) when the
  browser has nothing else to do, one task at a time, so it never blocks a frame.

  Nothing runs until the fonts have loaded and the hero has finished its
  load animation (START_DELAY), so the first second after a (re)load stays smooth.
  A task that is needed sooner (its block scrolls in) should just run itself;
  a task that already ran should do nothing the second time.

  Usage:
    import { whenIdle } from "@/lib/whenIdle";
    const cancel = whenIdle(() => prepare(part));
    // in the cleanup: cancel();
*/

// ms after the fonts load: the hero builds in about 1s.
const START_DELAY = 1200;
// Only start a task when at least this much idle time (ms) is left.
const MIN_IDLE_TIME = 12;
// Run a task anyway after this long (ms), for pages that are never fully idle.
const MAX_WAIT = 1000;

const queue = [];
let started = false;
let scheduled = false;

export function whenIdle(task) {
  queue.push(task);
  schedule();
  return () => {
    const index = queue.indexOf(task);
    if (index !== -1) queue.splice(index, 1);
  };
}

function schedule() {
  if (scheduled || !queue.length) return;
  scheduled = true;

  if (!started) {
    document.fonts.ready.then(() =>
      setTimeout(() => {
        started = true;
        scheduled = false;
        schedule();
      }, START_DELAY),
    );
    return;
  }

  if (window.requestIdleCallback) window.requestIdleCallback(runTasks, { timeout: MAX_WAIT });
  else setTimeout(runTasks, 50);
}

function runTasks(deadline) {
  scheduled = false;
  if (!deadline || deadline.didTimeout) {
    queue.shift()?.();
  } else {
    while (queue.length && deadline.timeRemaining() > MIN_IDLE_TIME) queue.shift()();
  }
  schedule();
}
