// The former cave/button hold has been replaced with real moving hull-local
// levels. Run the new actual touch plank/stair/room/reload route.
process.env.PW_URL ||= 'http://localhost:'+(process.env.PORT||8765)+'/';
require('./cutter-interior-live.cjs');
