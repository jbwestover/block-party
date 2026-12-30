set -e
cd /home/user/word-obby; E=/tmp/claude-0/s/032108351785/scratchpad/eb/node_modules
NODE_PATH=$E $E/.bin/esbuild engine-src.js --bundle --minify --format=esm --target=safari15 --alias:three=$E/three/build/three.module.js --outfile=engine.js --log-level=warning
(for f in questions questions2 questions3 passages questions4 extras extras2 adventure adventure2 math; do $E/.bin/esbuild $f.js --minify-whitespace --minify-syntax --charset=utf8 --target=safari15; echo ";"; done) > q.js
ls -la engine.js q.js | awk '{print $5,$9}'; gzip -c engine.js | wc -c
