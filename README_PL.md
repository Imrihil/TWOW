# Wiedźmin: Stary Świat — talia walki potwora

[English version](README.md)

Mała statyczna apka (`index.html` + `style.css` + `data.js` + skrypty
w `js/`, czysty HTML + CSS + JS, bez builda), która zastępuje
fizyczną talię kart walki potwora. Każdy współgracz otwiera ją na własnym telefonie
i ma własną, pełną, niezależną talię — dzięki temu walki mogą toczyć się równolegle,
zamiast czekać na jedną talię przy stole. (Ta sama karta może więc wystąpić
w równoległych walkach różnych graczy; to świadomy wybór, nie błąd.)

## Publikacja

Wrzuć pliki (wraz z folderem `js/`) do repozytorium i włącz GitHub Pages —
tyle. Działa też lokalnie po otwarciu `index.html` w przeglądarce (pliki
muszą leżeć razem).

## Treść kart

W `data.js` jest lista `BASIC_CARDS` z efektami szarży
i ugryzienia 20 kart podstawowych, przepisanymi z fizycznych kart.
Karty specjalne z Monster Trail nie potrzebują treści — apka pokazuje numer
ataku specjalnego / atak pasywny, a opis czyta się z dużej karty potwora.

## Jak działa

1. Na ekranie głównym ewentualnie włączasz Monster Trail — ustawienie
   pamięta się w przeglądarce.
   Walkę rozpoczynasz jednym kliknięciem przycisku z punktami życia
   potwora, pogrupowanego wg poziomu potwora: I = 10–12, II = 13–15,
   III = 17–19.
   Nie ma wyboru, kto zaczyna:
   pierwszą kartę odkrywasz tak, jak wynika z przebiegu walki.
2. Z talii walki losowana jest pula życia potwora (tyle kart, ile ma HP),
   pozostałe karty czekają w rezerwie.
3. Panel walki:
   - po lewej zakryta pula życia z licznikiem kart,
   - po prawej ostatnia odkryta karta (szarża na górze, ugryzienie na dole).
     Efekt pokazuje głównie ikona w stylu kart (kreski obrażeń, atrybuty,
     płonąca karta), a pod nią mały opis tekstowy. Karty zależne od poziomu
     potwora pokazują tylko wariant dla poziomu tego potwora, z plakietką
     I/II/III.
   - Odkryta karta ma cztery strefy klikania: **lewy górny róg** =
     odrzucenie karty bez obrażeń (gdy efekt eliksiru lub zdolności każe odrzucić kartę z talii walki) — bez ataku pasywnego,
     **lewy dolny róg** = odrzucenie karty za obrażenia,
     **prawy górny róg** = szarża (kontrola gracza) / losowo (aplikacja),
     **prawy dolny róg** = ugryzienie (gracz) / losowo (aplikacja).
   - **👁 w górnej połowie talii** = podejrzenie 1–4 kart z wierzchu
     (eliksiry, szkoła Żmii): kliknięcie zaznacza kartę do odrzucenia
     (maks. 2, bez ataku pasywnego), przeciąganie kart ustawia
     kolejność pozostałych na wierzchu talii.
   - Kolejne kliknięcia w ten sam lewy róg liczą się jako seria — jej
     długość pokazuje kółeczko w rogu karty; kliknięcie gdzie indziej
     kasuje serię, a „Cofnij” przywraca poprzednią. Log pod kartami
     agreguje zdarzenia w naprzemienne tury wiedźmina i potwora, z sumą
     obrażeń i szczegółami, np. „Wiedźmin zadał 6 obrażeń: 2 karty
     odrzucone; 2 obrażenia; 1 karta przywrócona; 2 obrażenia.”
     Tura potwora też podaje obrażenia ataku, np. „Potwór zadał 3 obrażenia:
     szarża.” (gdy zależą od atrybutu gracza albo to atak specjalny,
     log podaje sam efekt).
   - **„+” w dolnej połowie talii** = dodanie karty do puli (losowana
     z rezerwy i wtasowywana w pulę; pomyłkę cofa „Cofnij”).
     Gdy rezerwa jest pusta, „+” jest nieaktywny.
   - **„Przegrana”** w nagłówku pokazuje rozstrzygnięcie walki: przy puli
     życia 1 to odpędzenie potwora, przy 2+ całkowita porażka. Gdy pula jest
     pusta, górna połowa talii dzieli się na **„Pokonanie potwora”** (lewa)
     i **„Odpędzenie potwora”** (prawa). Każde rozstrzygnięcie pokazuje
     instrukcję krok po kroku; kliknięcie w nią wraca na ekran główny,
     a „Cofnij” wraca do walki.
     Po zakończeniu na ekranie głównym jest przycisk **„Wznów walkę”**, który
     wraca do tej samej walki (z historią cofania), dopóki nie rozpoczniesz nowej.
4. Karta specjalna odkryta przy ataku = atak specjalny o danym numerze
   (niezależnie od szarży/ugryzienia); odrzucona za obrażenia = atak pasywny.
   Pasyw Trolla (19 HP): po odrzuceniu karty specjalnej za obrażenia
   aplikacja pyta „Czy walczysz z Trollem bez użycia bomby dwimerytowej?”
   (bomba działa przez całą walkę, więc odpowiedź „Nie” wyłącza pasyw do jej końca). Po „Tak” na wierzch talii wraca
   niespecjalna karta spośród odrzuconych — losowa, gdy potwora kontroluje
   aplikacja (solo, ustawienie na ekranie głównym), albo wybrana przez
   gracza z mini-kart, gdy kontroluje go gracz.

Skład talii przy Monster Trail zależy tylko od puli życia: pula 10–15 kart
losowana jest z talii 12 zwykłych + 4 specjalne = 16, a pula 17–19 kart
z talii 16 zwykłych + 4 specjalne = 20 (jak po dołożeniu odłożonych kart
przy potworze III poziomu). Talia jest składana od nowa przed każdą walką:
karty wchodzące do talii losują się za każdym razem spośród wszystkich
20 kart podstawowych, więc żadne ataki nie wypadają na całą rozgrywkę.
Karty zwykłe spoza talii — także te, które w fizycznej grze odkłada się
do pudełka — trafiają do rezerwy, więc przycisk „+” może dołożyć do puli
każdą kartę.

Język interfejsu i kart przełączasz przyciskami PL/ENG w pasku na górze strony
(wybór pamięta się w przeglądarce; przy pierwszym uruchomieniu język
dobierany jest z języka przeglądarki). Nowy język dodaje się jako kolejny
pakiet w obiekcie `I18N` w `data.js` (te same klucze) wraz
z tłumaczeniami treści kart w liście `BASIC_CARDS` — przełącznik buduje
się sam z pakietów.

Przycisk pełnego ekranu w pasku na górze (obok „Cofnij” i wyboru języka)
włącza pełny ekran: w walce zostaje tylko talia
i odkryta karta, a na ekranie głównym tylko przycisk wznowienia walki
i rzędy przycisków HP — rozciągnięte na całą wysokość ekranu (powrót
przyciskiem ze strzałkami do środka w tym samym pasku).

Dodatki: przycisk „Cofnij” na pomyłki, stan walki zapisywany w przeglądarce
(odświeżenie strony nie kasuje walki), ekran nie gaśnie w trakcie walki
(jeśli przeglądarka na to pozwala).

## Tryb równoległy

Wariant domowy dla dowolnej liczby graczy (także solo), szczególnie
polecany przy 4 i więcej, żeby partia mieściła się w 90–120 minutach:
wszyscy rozgrywają fazy jednocześnie, a walki z potworami toczą w tej
aplikacji. Przycisk „Tryb równoległy” w górnym pasku otwiera instrukcję
trybu; ponowne kliknięcie go na tej stronie uruchamia tryb, a przyciski
I / II / III pokazują wtedy instrukcję każdej fazy. Jednostronicowa ściąga
do wydruku (PDF) jest podlinkowana w stopce, w sekcji „Zasady domowe
(home rule)”.
