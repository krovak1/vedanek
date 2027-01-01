# Vědánek 1.1.0

[Android APK](https://github.com/krovak1/vedanek/releases/download/v1.1.0/Vedanek-1.1.0.apk) · [Offline HTML](https://github.com/krovak1/vedanek/releases/download/v1.1.0/Vedanek-1.1.0.html) · [Vydání](https://github.com/krovak1/vedanek/releases/tag/v1.1.0)

V každém předmětu tě na mapě provází sova Ota. Splň 12 lekcí v kapitole a otevři truhlu. Ve svém profilu najdeš sbírku 52 odznaků i ukázky zvuků. Nové efekty rozlišují správnou odpověď, chybu, úspěšnou sérii, splnění cíle i vítězství. Při aktualizaci se odznaky dopočítají z uloženého postupu.

Písmo Nunito je součástí aplikace pod licencí SIL Open Font License 1.1 (src/OFL.txt).

Zvuky se generují přímo v zařízení. V části Profil → Zvukové efekty je můžeš vypnout, upravit jejich hlasitost a vyzkoušet obě odpovědi. Toto nastavení se zálohuje v každém profilu samostatně. Předčítání je na efektech nezávislé.

Android ID je `cz.krovak1.vedanek`, versionCode 6. Otisk SHA-256 veřejného certifikátu pro GitHub APK je `45:19:72:FF:57:89:13:AE:C8:AC:50:2E:C0:31:CA:F0:EB:8E:3A:E5:52:09:10:0C:C3:DD:82:92:24:D3:60:0B`.

Český offline trenažér čtyř předmětů. Android 7+ s aktuálním System WebView nebo moderní prohlížeč. V aplikaci není účet, reklama ani oprávnění INTERNET. Předčítání používá syntézu řeči zařízení, pro práci bez připojení si zvol český offline hlas.

## Spuštění a obsah

Otevři src/assets/index.html, případně nainstaluj samostatné APK. Vyber předmět a ročník nebo vyhledej téma v Učebně. V horní kartě pokračuje první nedokončené téma vybrané kapitoly. Učebna obsahuje i slovní úlohy s ukázkou vysvětlení a sebehodnocením. V profilu lze změnit jméno, přidat studenty a nastavit denní cíl.

Každý kurz obsahuje 52 témat po 3 lekcích. Pro postup je třeba 5 správných odpovědí ze 6. Nápověda nepřidává hvězdy. Každé téma má dva pojmy, rozhodovací otázku s alternativou a výpočetní šablonu. Pořadí otázek a možnosti se míchají. Hodnoty ve výpočtech se obměňují v cyklu 500 vstupních dvojic. Některé dvojice vedou ke stejnému výsledku. Srovnávací otázky mění jednu vstupní hodnotu. Nejde o samostatně napsané příklady pro každou kombinaci. V postupu a a b odpovídají prvnímu a druhému proměnlivému číslu v zadání. Znak ^ značí mocninu.

Každá ze 13 kapitol předmětu má 9 tréninkových sad po 20 položkách z daných čtyř témat, kartičky a jednu slovní úlohu. Zkouška má 24 otázek. Diplom za 75 % je herní odměna. Témata i ročníky jsou orientační, rozsah se liší od konkrétních školních programů. Obsah neprošel úplnou oborovou a didaktickou revizí. Modely obvodů a chemických reakcí slouží k teoretickým výpočtům.

Zálohuj před odinstalováním i přechodem na jiný podpis. Záloha JSON obsahuje jména, statistiky, pokrok, opakování a poznámky, vynechává rozehrané sady. Import přidává profily. U souboru HTML závisí trvalost úložiště na prohlížeči a cestě k souboru.

## Sestavení na Linuxu x86_64

Potřeba je Python 3, Java 21 s keytool, Bash, curl, zip, unzip a OpenSSL. Spusť bash src/build.sh. Při prvním spuštění se do build stáhne ECJ, D8, aapt2, apksig a knihovny Androidu. Skript generuje vlastní lokální testovací klíč build/test.p12 a heslo build/test.pass. Neukládej je do veřejného repozitáře. Vygenerovaný klíč nepodepíše kompatibilní aktualizaci dodané APK. Výstup je build/Vedanek-1.1.0.apk. Při vlastním sestavení nepřepisuj vydané APK v release. Pro vlastní distribuci zvol před prvním vydáním trvalý podpis.

Samotná webová verze se sestaví příkazem (cd src && python3 make.py). Upravuj šablonu src/page a datové soubory fyzika, elektronika, elektrotechnika, chemie, pripady, ustni, hloubka a plan. Kapitoly a pokusy upravuj v src/chapters.js. Zachovej pořadí identifikátorů témat. Soubor assets/index.html je generovaný.

Kontrolní scénáře používají Python Playwright, Chromium a příkazy python3 check.py a python3 check_audio.py. Volitelná proměnná CHROME určuje cestu k prohlížeči. Testy rozhraní nenahrazují zkoušku nativních funkcí Androidu ani recenzi učebního obsahu.

## Změny ve verzi 0.2

Fyzika začíná 6. třídou ZŠ, chemie 8. třídou ZŠ a oba elektro obory 1. ročníkem SŠ. Každý kurz končí 4. ročníkem SŠ. Doporučené pořadí vychází z vlastního plánu aplikace. V souboru src/plan čísla 10 až 13 označují čtyři středoškolské ročníky. Zůstala zachována ID všech původních témat a struktura zálohy.

Každá kapitola má úvod a každé téma rozšiřující otázku s podrobným rozborem. Samostatnou sadu těchto čtyř otázek otevři v Tréninku tlačítkem Rozšíření. Některé příklady přesahují zvolenou třídu. Při procházení jednotlivého tématu jsou dobrovolné a neudělují hvězdy. V tréninku se odpovědi započítají do opakování. Maturitní trénink sestaví 24 otázek ze všech čtyř ročníků SŠ, z toho šest rozšiřujících.

Každý předmět má základní a rozšířený pokus. V nabídce Pokusy zvol druhou kartu pro graf rychlosti při rozjezdu, amplitudovou modulaci, odporový dělič se zátěží nebo ředění roztoku.
## Vědánek 1.0.1

Po splnění úkolu tě čekají až tři zlaté hvězdy, skákající sova Ota, konfety a vítězné tadá. Každá hvězda se rozsvítí s vlastním zacinkáním.

- Tři správné odpovědi bez pomoci v řadě spustí bonusový efekt. Nové zvuky provázejí také začátek lekce, nápovědu, přepínání obrazovek a výsledky.
- Nejlepší hodnocení každé postupové lekce najdeš u lekce i v záloze profilu. Předchozí pokrok zůstává zachovaný.
- Z výsledku lze rovnou pokračovat další lekcí. Při neúspěchu můžeš úkol zopakovat.
- V profilu lze přehrát ukázku vítězného zvuku, upravit hlasitost nebo efekty vypnout. Při omezení pohybu v systému se výsledky zobrazí bez animace.

Za splnění máš jednu hvězdu. Za alespoň 80 % bez nápovědy nebo bezchybný výsledek s nápovědou získáš dvě. Vše správně bez pomoci znamená tři. Hvězdy za lekci se počítají odděleně od denních bodů.

APK používá stejný podpis jako 1.0.0. Pro Android stáhni APK, pro počítač HTML.
