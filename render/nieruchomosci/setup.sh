#!/bin/bash
# Downloads the CC0 scans the scene uses (polyhaven.com), about 1.5 GB. Needs python3.
set -e; cd "$(dirname "$0")"; mkdir -p tex hdr out
python3 phget.py get island_tree_01:2k island_tree_02:2k tree_small_02:2k pine_tree_01:1k fir_tree_01:1k searsia_lucida:2k searsia_burchellii:2k shrub_04:2k grass_medium_01:2k grass_medium_02:2k grass_bermuda_01:2k pachira_aquatica_01:2k throw_pillows_01:2k mid_century_lounge_chair:2k modern_arm_chair_01:2k \
  jacaranda_tree:2k decorative_book_set_01:1k ceramic_vase_01:2k ceramic_vase_02:2k ceramic_vase_03:2k ceramic_vase_04:2k brass_vase_03:1k wooden_bowl_01:1k wooden_lantern_01:1k
python3 txget.py marble_01:4k:d,r,h plastered_wall_04:2k:d,r,h concrete_layers_02:4k:d,r concrete_layers_02:2k:h oak_wood_planks:4k:d,r,h walnut_veneer:2k:d,r,h curly_teddy_natural:2k:d,r,h rough_linen:2k:d,r,h hessian_230:2k:d,r,h brown_mud_leaves_01:2k:d,r,h long_white_tiles:2k:d,r,h leafy_grass:2k:d,r,h
[ -f hdr/sky.hdr ] || curl -fsS -A scene-assets/1.0 -o hdr/sky.hdr https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/8k/rural_evening_road_8k.hdr
du -sh ph tex hdr
