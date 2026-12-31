# sh shoot.sh OUT [names,by,comma]
cd "$(dirname "$0")"; N=${NODE:-/tmp/join/next/node_modules}
NODE_PATH=$N $N/.bin/esbuild card.mjs --bundle --minify --outfile=/tmp/card.js --log-level=error && NODE_PATH=$N node shoot.cjs /tmp/card.js "$1" "$2"
