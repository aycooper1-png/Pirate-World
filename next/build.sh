#!/bin/sh
# npm install (pinned in package.json), then npm run build
set -e
npx --no-install esbuild scenery.js --bundle --minify --format=iife --outfile=world.js --banner:js="/* Three.js r170, MIT. See THREE-LICENSE.txt */"
npx --no-install esbuild play/spirit-rules.mjs --bundle --minify --format=iife --global-name=pirateSpiritRules --outfile=play/spirit-rules.js
npx --no-install esbuild play/visitor-interiors.mjs --bundle --minify --format=iife --global-name=pirateVisitorInteriors --outfile=play/visitor-interiors.js
# Every island's story, one file each, joined into one.
(echo "/* Built from tales/*.js by build.sh. Don't edit. */"; cat tales/*.js) > tales.js
