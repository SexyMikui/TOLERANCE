#!/usr/bin/env bash
# Fabrique « TOLERANCE.exe » : un seul fichier, jeu embarqué.
# Usage : bash desktop/build-windows.sh   (depuis la racine du dépôt ; Node.js requis, à lancer sous Windows)
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$ROOT/desktop/.build"
rm -rf "$WORK" && mkdir -p "$WORK/app/game"
cp "$ROOT/desktop/main.js" "$ROOT/desktop/package.json" "$WORK/app/"
cp -r "$ROOT/index.html" "$ROOT/css" "$ROOT/js" "$WORK/app/game/"
npx --yes electron-builder@25.1.8 --win portable --x64 --projectDir "$WORK/app" --publish never
cp "$WORK/app/dist/TOLERANCE.exe" "$ROOT/desktop/TOLERANCE.exe"
echo "OK : $ROOT/desktop/TOLERANCE.exe"
