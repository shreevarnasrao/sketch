// pdf.js's worker, quiet when it is stopped (owner, 30 Nov). A document closed while it still loads (a cover over its
// byte budget, a tab closed early) makes the worker throw "Worker was terminated" from a promise that nobody waits for.
// The worker is going away, so only that message is dropped; every other error still shows.
import "./pdf.worker.min.js";

self.addEventListener("unhandledrejection", (e) => {
  if (String(e.reason?.message ?? e.reason).startsWith("Worker was terminated")) e.preventDefault();
});
