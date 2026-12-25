#!/bin/sh
# npm install (pinned in package.json), then npm run build
set -e
npx --no-install esbuild scenery.js --bundle --minify --format=iife --outfile=world.js --banner:js="/* Three.js r170, MIT. See THREE-LICENSE.txt */"
# Every island's story, one file each, joined into one.
(echo "/* Built from tales/*.js by build.sh. Don't edit. */"; cat tales/*.js) > tales.js
