# Dom 3D na podstronie /filmy-dla-nieruchomosci

Scena Blender (Cycles) budowana skryptem. Skany i niebo: Poly Haven, licencja CC0.

    ./setup.sh
    Blender -b --python scene.py -- out 0 121 3200 64 121 1 skip   # dom z zewnątrz (pierwszy, tworzy lawn.blend)
    Blender -b --python scene.py -- in 0 71 1920 96 71 1 skip      # przejazd przez salon

Argumenty: kamera, od klatki, do klatki, szerokość, próbki, liczba klatek ujęcia, krok, skip (pomija gotowe).
Zmienne: GPU=1 (Metal), WAVE i FIRE (ruch wody i ognia na klatkę). `post.py` dodaje poświatę, winietę i ziarno.

    Blender -b --python walk.py -- walk 0 241 2880 64 241 1 skip   # spacer z ogrodu do salonu (potrzebuje lawn.blend)
    Blender -b --python walk.py -- in 0 71 1920 96 71 1 skip       # suwak w salonie, ta sama poprawiona scena

`walk.py` to ta sama scena z trzecią kamerą i poprawioną szybą. Od 31.12 ma też las i wzgórza z mgiełką, regał, lampy i nowe poduszki. Jeśli nie ma jeszcze `lawn.blend`, pierwszą klatkę policzyć dwa razy: pierwszy raz tworzy trawnik i inaczej losuje rośliny.
