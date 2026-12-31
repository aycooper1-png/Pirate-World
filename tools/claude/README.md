# Claude's helper scripts
Written for a clone at `/tmp/join`, pictures in `/tmp/rs`, scripts copied to `/tmp`: `cp tools/claude/* /tmp/`. `/tmp/env.sh` is one line: `export CHROME=/usr/bin/google-chrome` (any Chromium). `sh build.sh` needs `npm install` in `next/` first.
- `srv2.sh FOLDER PORT TEST` runs one browser test on its own port (T=seconds). Exit code is the test's own, 97 = no such file.
- `again.sh LIST` runs many, two at a time (D=folder, T=seconds); results in `/tmp/again.log`.
- `vers.py` raises the `?v=` numbers of everything that changed against `origin/main`. Run it, `sh build.sh`, run it again.
- `ship.sh REF` checks (only `next/` changed, no stale versions) and publishes to `main`, then waits for the deploy.
- `join.sh`, `res4.py`: after a merge conflict in `index.html` and `world.js`; then rebuild.
- `mont.py 'glob' out.jpg WIDTH COLUMNS`: one sheet out of many pictures in `/tmp/rs`.
