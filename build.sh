#!/bin/sh
# npm install --no-save esbuild@0.25.12 three@0.170.0
set -e
npx --no-install esbuild scenery.js --bundle --minify --format=iife --outfile=world.js --banner:js="/* Three.js r170, MIT. See THREE-LICENSE.txt */"
