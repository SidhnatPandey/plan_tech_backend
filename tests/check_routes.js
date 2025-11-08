// Tiny route checker: verifies that /signup POST handler is a function on the router
const router = require('../routes/route');

function findRoute(router, path, method) {
  // express Router stores routes in stack; for simple router exported from routes/route.js
  const stack = router.stack || router._router && router._router.stack || [];
  for (const layer of stack) {
    if (!layer.route) continue;
    if (layer.route.path === path) {
      const methods = layer.route.methods || {};
      if (methods[method.toLowerCase()]) {
        // layer.route.stack holds handlers
        const handlers = layer.route.stack.map(s => s.handle);
        return handlers;
      }
    }
  }
  // fallback: some router implementations expose 'stack' directly as array of routes
  if (Array.isArray(router.stack)) {
    for (const r of router.stack) {
      if (r.route && r.route.path === path && r.route.methods && r.route.methods[method.toLowerCase()]) {
        return r.route.stack.map(s => s.handle);
      }
    }
  }
  return null;
}

const handlers = findRoute(router, '/signup', 'post');
if (!handlers) {
  console.error('FAIL: /signup POST route not found on router');
  process.exitCode = 2;
  process.exit(2);
}

if (handlers.some(h => typeof h === 'function')) {
  console.log('PASS: /signup POST handler is a function');
  process.exit(0);
} else {
  console.error('FAIL: /signup POST handler is not a function');
  process.exitCode = 2;
  process.exit(2);
}
