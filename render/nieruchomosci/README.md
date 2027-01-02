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

## Wersja „jak zdjęcie” (real.py)

- `soft.py a|b|c|d|e` szyje poduszki, siedziska, oparcia i pled symulacją tkaniny i zapisuje `soft_*.blend` (uruchomić raz).
- `real.py` to `walk.py` z prawdziwymi oprawami zamiast niewidocznych paneli, balansem bieli, szwami, falującym szkłem i drobiazgami.
- `SAVE=/tmp/s.blend python real.py walk 0 1 960 40 241` zapisuje scenę z całą trasą kamery, a `F=150 python shoot.py /tmp/s.blend out/x.png 2880 110 "V.exposure+=.42"` liczy z niej jedną klatkę.
- Dodatkowe modele: `python3 phget.py get tea_set_01:2k wicker_basket_01:2k brass_candleholders:2k round_spectacles:1k`.

## Mieszkanie pokazowe w 3D (flat.py)

Salon z `salon-probny.jpg` odtworzony jako scena 3D: aparat i wymiary odczytane z punktu zbiegu, orzech, dywan, splot sofy i widok z balkonu wzięte z naszych wygenerowanych zdjęć (pliki w /mnt/project-files/film-nieruchomosci/mieszkanie-3d/tex).
`soft_flat.py f|g|h|i` szyje sofę i pled, `SAVE=/tmp/flat.blend python flat.py walk 0 1 960 40` składa scenę, `python shoot.py /tmp/flat.blend out/x.png 2880 72` liczy klatkę.

Przejazd kamery (300 klatek, stała prędkość): `./mieszkanie.sh` pobiera brakujące skany i składa `flat.blend`, a `GPU=1 Blender -b --python anim.py -- flat.blend out-salon/s- 2880 96 0 299 1` liczy klatki (pomija gotowe). Widok za oknem robi `view_fix.py`.
`salon_film.py <klatki JPEG> frontend/public/media/nieruchomosci` składa z klatek filmy i zdjęcia na podstronę (30 kl./s, wyrównane światło).

## Przekrój mieszkania na stronie

- `python przekroj.py 2400 72 out/cut-final.png 48,20,59` liczy mieszkanie otwarte od góry (ok. 2,5 min na 4 rdzeniach w chmurze, przezroczyste tło). Na stronie: `przekroj-1200/1600/2400.webp`, z cieniem wygaszonym przy krawędziach obrazu.
- `python pins.py` zapisuje `out/pins.json`: trasę i pole widzenia kamery na przekroju. Wynik jest w `frontend/src/data/showFlat.js`. Po zmianie trasy kamery albo ujęcia przekroju policzyć od nowa.

## Płynny przejazd na stronę (60 klatek na sekundę)

Strona odtwarza gotowe ruchy kamery, zamiast przeskakiwać po klatkach. `plynnie.py` układa je z 300 policzonych klatek (`/tmp/fr/s-0000.jpg`…): otwarcie, trzy ruchy w przód i trzy w tył, każdy z łagodnym startem i zatrzymaniem. Klatki pośrednie powstają z prawdziwej geometrii sceny, nie ze zgadywania ruchu.

1. `python plynnie.py plan` zapisuje listę potrzebnych miejsc kamery.
2. `python geo.py /tmp/z 2880 @/tmp/need0` (i `need1` równolegle) liczy odległości w scenie, ok. 1 s na klatkę.
3. `python plynnie.py frames K 4` dla K = 0…3 równolegle, potem `python plynnie.py encode KATALOG`.

Czasy ruchów są też wpisane w `MOVES` w `PropertyFilmPage.jsx`. Przy zmianie `OPEN`, `MOVE` lub `HOLD` zmienić oba miejsca. Potrzebne: bpy, opencv, OpenEXR, ffmpeg.

Telefon dostaje własny plik `przejazd-telefon.mp4` (pionowy wycinek 1360 × 1620 z klatek 2880 px, od x = 364) i zdjęcie startowe `mieszkanie-tel.jpg` z tego samego wycinka; w CSS odpowiada mu `object-position: 24%`. `kadr-*-tel.jpg` to wycinki 4:5 ze zdjęć mieszkania do galerii na telefonie.
