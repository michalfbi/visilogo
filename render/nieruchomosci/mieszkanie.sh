#!/bin/bash
# Builds the show flat scene (flat.blend) next to the scripts. Needs Blender 5.3 and python3; downloads missing CC0 scans.
set -e; cd "$(dirname "$0")"; BL="${BLENDER:-/Applications/Blender.app/Contents/MacOS/Blender}"; mkdir -p tex ph out-salon
cp mieszkanie/*.jpg mieszkanie/*.png tex/; cp mieszkanie/soft_*.blend .
python3 phget.py get tree_small_02:2k
python3 txget.py concrete_layers_02:4k:d,r concrete_layers_02:2k:h curly_teddy_natural:2k:d,r,h oak_veneer_01:2k:d,r,h rough_linen:2k:d,r,h terrazzo_tiles:2k:d,r,h waffle_pique_cotton:2k:d,r,h walnut_veneer:2k:d,r,h \
  brown_mud_leaves_01:2k:d,r,h hessian_230:2k:d,r,h marble_01:4k:d,r,h oak_wood_planks:4k:d,r,h plastered_wall_04:2k:d,r,h poly_wool_herringbone:2k:d,r,h
SAVE="$PWD/flat.blend" "$BL" -b --python flat.py -- walk 0 1 960 40 300
ls -la flat.blend
# frames: GPU=1 "$BL" -b --python anim.py -- flat.blend out-salon/s- 2880 96 0 299 1
