'use strict';
// Ingredienti: chiave|nome|reparto|kcal|proteine|carboidrati|grassi (per 100 g)|flag|peso di 1 pezzo|mesi di stagione
// Flag: G glutine, L latte, U uova, N frutta a guscio, A arachidi, S soia, E sesamo, F pesce, K molluschi/crostacei, M carne, R carne rossa, P salumi, H miele
const ING = {};
`pasta|Pasta di semola|Dispensa|353|12|72|1.5|G
pastaint|Pasta integrale|Dispensa|340|13|64|2.5|G
riso|Riso|Dispensa|350|7|79|0.6|
risoint|Riso integrale|Dispensa|340|7.5|72|2.7|
farro|Farro|Dispensa|335|15|67|2.5|G
orzo|Orzo perlato|Dispensa|320|10|70|1.4|G
couscous|Couscous|Dispensa|360|12|73|1.5|G
gnocchi|Gnocchi di patate|Frigo|150|3.5|32|0.5|G
polenta|Farina di mais per polenta|Dispensa|355|8|76|2|
pane|Pane integrale|Panetteria|240|9|45|2|G
piadina|Piadina|Panetteria|310|8|48|9|G
fette|Fette biscottate integrali|Dispensa|380|13|67|6|G
avena|Fiocchi d'avena|Dispensa|370|13|60|7|G
farina|Farina|Dispensa|340|11|72|1|G
patate|Patate|Ortofrutta|77|2|17|0.1|
ceci|Ceci cotti|Dispensa|120|7|16|2.4|
lenticchie|Lenticchie cotte|Dispensa|105|8|16|0.5|
fagioli|Fagioli cannellini cotti|Dispensa|100|7|15|0.6|
borlotti|Fagioli borlotti cotti|Dispensa|100|7|16|0.5|
piselli|Piselli surgelati|Surgelati|75|5.5|10|0.5|
pollo|Petto di pollo|Carne e pesce|110|23|0|1.5|M
tacchino|Fesa di tacchino|Carne e pesce|107|24|0|1|M
manzo|Manzo magro|Carne e pesce|155|21|0|7|MR
macinato|Macinato di manzo magro|Carne e pesce|175|20|0|10|MR
maiale|Lonza di maiale|Carne e pesce|145|21|0|6|MR
bresaola|Bresaola|Salumi e formaggi|150|32|0|2.5|MP
prosciutto|Prosciutto cotto magro|Salumi e formaggi|130|20|1|5|MP
salmone|Salmone|Carne e pesce|200|20|0|13|F
merluzzo|Merluzzo|Carne e pesce|80|18|0|0.7|F
orata|Orata|Carne e pesce|120|20|0|4|F
sgombro|Sgombro al naturale|Dispensa|180|21|0|11|F
tonno|Tonno al naturale|Dispensa|105|25|0|1|F
gamberi|Gamberi|Surgelati|85|18|1|1|K
calamari|Calamari|Carne e pesce|92|15|3|1.4|K
cozze|Cozze sgusciate|Carne e pesce|86|12|4|2.2|K
uova|Uova|Frigo|135|12.5|1|9|U|55
tofu|Tofu|Frigo|120|13|2|7|S
yogurt|Yogurt greco magro|Frigo|60|10|4|0.3|L
yogurtsoia|Yogurt di soia|Frigo|50|4|3|2|S
latte|Latte parzialmente scremato|Frigo|47|3.3|5|1.6|L
bevsoia|Bevanda di soia|Dispensa|40|3.3|1.5|2|S
ricotta|Ricotta|Salumi e formaggi|145|9|4|10|L
mozzarella|Mozzarella|Salumi e formaggi|250|18|1|19|L
feta|Feta|Salumi e formaggi|265|14|4|21|L
parmigiano|Parmigiano Reggiano|Salumi e formaggi|390|33|0|29|L
fiocchi|Fiocchi di latte|Salumi e formaggi|100|12|3|4|L
scamorza|Scamorza|Salumi e formaggi|300|25|1|22|L
stracchino|Stracchino|Salumi e formaggi|300|18|2|25|L
pomodoro|Pomodori|Ortofrutta|19|1|3.5|0.2|||6 7 8 9
passata|Passata di pomodoro|Dispensa|30|1.5|5|0.2|
zucchine|Zucchine|Ortofrutta|17|1.3|2|0.3|||5 6 7 8 9
melanzane|Melanzane|Ortofrutta|20|1|3|0.2|||6 7 8 9
peperoni|Peperoni|Ortofrutta|26|1|5|0.3|||6 7 8 9
spinaci|Spinaci|Ortofrutta|25|3|2|0.5|||1 2 3 4 10 11 12
broccoli|Broccoli|Ortofrutta|34|3|4|0.4|||1 2 3 4 10 11 12
cavolfiore|Cavolfiore|Ortofrutta|28|2|3|0.3|||1 2 3 10 11 12
verza|Verza|Ortofrutta|27|2|4|0.1|||10 11 12 1 2 3
cappuccio|Cavolo cappuccio|Ortofrutta|25|1.3|4|0.1|||10 11 12 1 2 3
sedano|Sedano|Ortofrutta|16|0.7|3|0.2|
zucca|Zucca|Ortofrutta|26|1|5|0.1|||1 2 9 10 11 12
carote|Carote|Ortofrutta|40|1|8|0.2|
finocchi|Finocchi|Ortofrutta|20|1.2|3|0.2|||1 2 3 4 10 11 12
funghi|Funghi champignon|Ortofrutta|22|3|2|0.3|
radicchio|Radicchio|Ortofrutta|23|1.4|4|0.2|||1 2 3 10 11 12
fagiolini|Fagiolini|Ortofrutta|31|2|5|0.2|||6 7 8 9
porri|Porri|Ortofrutta|30|2|5|0.3|||1 2 3 10 11 12
insalata|Insalata mista|Ortofrutta|15|1.3|2|0.2|
iceberg|Insalata iceberg|Ortofrutta|14|0.9|3|0.1|
romana|Lattuga romana|Ortofrutta|17|1.2|3|0.3|
songino|Songino|Ortofrutta|21|2|3.6|0.4|
rucola|Rucola|Ortofrutta|25|2.6|2|0.7|
cetrioli|Cetrioli|Ortofrutta|14|0.7|2|0.1|||5 6 7 8 9
cipolla|Cipolle|Ortofrutta|40|1|9|0.1|
limone|Limoni|Ortofrutta|29|1|3|0.3||100
banana|Banane|Ortofrutta|89|1|23|0.3||120
mela|Mele|Ortofrutta|52|0.3|14|0.2||180|1 2 3 4 9 10 11 12
pera|Pere|Ortofrutta|57|0.4|15|0.1||170|1 2 8 9 10 11 12
arancia|Arance|Ortofrutta|47|0.9|12|0.1||200|1 2 3 4 11 12
kiwi|Kiwi|Ortofrutta|61|1|15|0.5||80|1 2 3 4 11 12
fragole|Fragole|Ortofrutta|32|0.7|8|0.3|||4 5 6
pesca|Pesche|Ortofrutta|39|0.9|10|0.3||150|6 7 8 9
frutti|Frutti di bosco surgelati|Surgelati|45|1|9|0.4|
olio|Olio extravergine d'oliva|Dispensa|900|0|0|100|
olive|Olive|Dispensa|145|1|4|15|
mais|Mais in scatola|Dispensa|82|3|15|1.2|
pangrattato|Pangrattato|Dispensa|390|13|72|6|G
pesto|Pesto alla genovese|Frigo|480|5|6|48|LN
noci|Noci|Dispensa|650|15|7|65|N
mandorle|Mandorle|Dispensa|600|21|9|52|N
burroarachidi|Burro di arachidi|Dispensa|600|25|20|50|A
semi|Semi misti di zucca e girasole|Dispensa|580|25|12|48|
sesamo|Semi di sesamo|Dispensa|570|18|12|50|E
hummus|Hummus|Frigo|250|8|14|17|E
cioccolato|Cioccolato fondente 70%|Dispensa|580|8|35|43|LS
miele|Miele|Dispensa|305|0.3|80|0|H
marmellata|Marmellata|Dispensa|250|0.5|60|0|
cacao|Cacao amaro|Dispensa|230|20|11|14|
zucchero|Zucchero|Dispensa|390|0|100|0|
savoiardi|Savoiardi|Dispensa|390|8|75|6|GU
maizena|Amido di mais (maizena)|Dispensa|355|0.5|88|0.1|
budinopro|Budino proteico (pronto)|Frigo|80|10|8|1|L|200
skyr|Skyr|Frigo|63|11|4|0.2|L|150
barretta|Barretta proteica|Dispensa|370|35|30|12|LS|60
gelatopro|Gelato proteico|Surgelati|125|8|15|3|L
proteine|Proteine in polvere|Dispensa|380|80|6|6|L
brodo|Brodo vegetale|Dispensa|5|0.2|0.5|0.2|
salsasoia|Salsa di soia|Dispensa|60|8|6|0|SG
curry|Curry in polvere|Spezie|325|14|25|14|
zafferano|Zafferano|Spezie|310|11|65|6|`.split('\n').forEach(l => {
  const [k, n, cat, kcal, p, c, f, flags = '', pz = '', mesi = ''] = l.split('|');
  ING[k] = { n, cat, kcal: +kcal, p: +p, c: +c, f: +f, flags, pz: +pz || 0, mesi: mesi ? mesi.split(' ').map(Number) : null };
});

// Ricette: id|nome|pasti (c=colazione s=spuntino p=pranzo d=cena)|minuti|difficoltà 1-3|ingredienti per 1 porzione (g)|passaggi separati da ;
const BASE = `porridge-mela|Porridge mela e noci|c|10|1|avena:50,latte:200,mela:120,noci:10|Cuoci l'avena nel latte per 5 minuti mescolando.;Aggiungi la mela a cubetti e le noci spezzate.
pancake-banana|Pancake di banana e avena|cx|20|2|banana:100,uova:55,avena:40,frutti:80|Frulla banana, uovo e avena.;Cuoci piccoli pancake in padella antiaderente, 2 minuti per lato.;Servi con i frutti di bosco scaldati.
pane-ricotta|Pane, ricotta e miele|c|5|1|pane:60,ricotta:70,miele:10,kiwi:80|Tosta il pane.;Spalma la ricotta, completa con miele e servi con il kiwi.
yogurt-croccante|Yogurt greco con avena e mandorle|c|5|1|yogurt:170,avena:30,mandorle:12,banana:100|Versa lo yogurt in una ciotola.;Aggiungi avena, mandorle e banana a rondelle.
fette-marmellata|Latte, fette biscottate e marmellata|c|5|1|latte:200,fette:40,marmellata:25,arancia:150|Scalda il latte.;Spalma la marmellata sulle fette e servi con l'arancia.
toast-uovo|Toast con uovo strapazzato|c|10|1|pane:60,uova:110,olio:3,pomodoro:80|Strapazza le uova in padella con un filo d'olio.;Servi sul pane tostato con il pomodoro.
overnight-cacao|Overnight oats al cacao|c|5|1|avena:45,bevsoia:180,cacao:6,banana:80,semi:8|La sera prima mescola avena, bevanda e cacao in un barattolo.;Lascia in frigo tutta la notte.;Completa con banana e semi.
smoothie-soia|Smoothie bowl ai frutti di bosco|c|8|1|yogurtsoia:200,frutti:120,banana:80,avena:30,semi:10|Frulla yogurt, frutti di bosco e banana.;Completa con avena e semi.
pane-arachidi|Pane, burro di arachidi e banana|c|5|1|pane:60,burroarachidi:15,banana:100,bevsoia:200|Tosta il pane, spalma il burro di arachidi e aggiungi la banana.;Accompagna con la bevanda di soia.
pane-marmellata|Pane, marmellata e banana|c|5|1|pane:70,marmellata:30,banana:120,semi:10|Tosta il pane e spalma la marmellata.;Servi con banana e semi.
frutta-mandorle|Frutta e mandorle|s|2|1|mela:180,mandorle:15|Lava e taglia la mela, accompagna con le mandorle.
yogurt-frutti|Yogurt e frutti di bosco|s|3|1|yogurt:150,frutti:80|Unisci yogurt e frutti di bosco.
hummus-carote|Carote e hummus|s|8|1|carote:150,hummus:40|Taglia le carote a bastoncini e intingile nell'hummus.
pane-cioccolato|Pane e cioccolato fondente|s|3|1|pane:40,cioccolato:15|Servi il pane con il cioccolato a scaglie.
fiocchi-pera|Fiocchi di latte e pera|s|3|1|fiocchi:120,pera:150|Taglia la pera e uniscila ai fiocchi di latte.
kiwi-noci|Kiwi e noci|s|2|1|kiwi:160,noci:15|Sbuccia i kiwi e servi con le noci.
bresaola-pane|Crostino bresaola e rucola|s|5|1|pane:40,bresaola:30,rucola:15,limone:10|Adagia bresaola e rucola sul pane e condisci con limone.
pasta-pomodoro|Pasta al pomodoro e basilico|p|20|1|pasta:80,passata:150,olio:10,parmigiano:10,insalata:80|Cuoci la passata con olio e basilico per 10 minuti.;Lessa la pasta, condiscila e completa col parmigiano.;Servi con l'insalata.
pasta-ceci|Pasta e ceci|pd|30|1|pasta:60,ceci:150,passata:60,carote:40,cipolla:30,olio:10|Soffriggi cipolla e carota.;Aggiungi ceci, passata e acqua calda; frulla una parte dei ceci.;Cuoci la pasta direttamente nella zuppa.
orecchiette-broccoli|Pasta integrale con broccoli e sgombro|p|30|2|pastaint:80,broccoli:200,sgombro:60,olio:8|Lessa i broccoli, poi nella stessa acqua la pasta.;Ripassa i broccoli con olio e sgombro.;Salta la pasta nel condimento.
risotto-zucca|Risotto alla zucca|pd|40|2|riso:80,zucca:200,cipolla:30,brodo:250,parmigiano:20,olio:8|Stufa cipolla e zucca a cubetti.;Tosta il riso e porta a cottura aggiungendo brodo poco alla volta.;Manteca con parmigiano.
risotto-funghi|Risotto ai funghi|d|35|2|riso:80,funghi:180,cipolla:30,brodo:250,parmigiano:20,olio:8|Trifola i funghi.;Tosta il riso con la cipolla e cuoci con il brodo.;Unisci i funghi e manteca.
risotto-milanese|Risotto allo zafferano con gamberi|d|35|3|riso:75,gamberi:150,zafferano:0.2,cipolla:30,brodo:250,olio:10,finocchi:150|Tosta il riso con la cipolla.;Cuoci con brodo, aggiungendo lo zafferano a metà cottura.;Scotta i gamberi 2 minuti e adagiali sopra.;Servi con finocchi crudi.
carbonara-zucchine|Carbonara di zucchine|p|25|2|pasta:80,zucchine:180,uova:55,parmigiano:20,olio:5|Rosola le zucchine a rondelle.;Sbatti uovo e parmigiano.;Scola la pasta, uniscila alle zucchine e manteca fuori dal fuoco con l'uovo.
spaghetti-cozze|Spaghetti con le cozze|d|30|2|pasta:80,cozze:150,pomodoro:100,olio:10,insalata:80|Scalda le cozze con olio, aglio e pomodorini.;Lessa gli spaghetti al dente e saltali nel sugo.;Servi con insalata.
lasagna-spinaci|Lasagne ricotta e spinaci|pd|75|3|farina:60,uova:40,ricotta:100,spinaci:150,passata:100,parmigiano:15,mozzarella:30|Impasta farina e uova e tira sfoglie sottili.;Saltare gli spinaci e unirli alla ricotta.;Alterna sfoglia, ripieno, passata e mozzarella.;Cuoci a 180 °C per 30 minuti.
gnocchi-pesto|Gnocchi al pesto e fagiolini|p|15|1|gnocchi:200,pesto:25,fagiolini:150|Lessa i fagiolini a pezzetti.;Aggiungi gli gnocchi e scolali quando salgono a galla.;Condisci con il pesto.
gnocchi-fatti|Gnocchi fatti in casa al pomodoro|p|70|3|patate:220,farina:60,passata:150,parmigiano:15,olio:8,rucola:40|Lessa e schiaccia le patate.;Impasta con la farina, forma filoncini e taglia gli gnocchi.;Cuocili e condiscili con il sugo di pomodoro.;Servi con rucola.
minestrone|Minestrone con orzo|d|45|1|orzo:40,borlotti:80,carote:60,zucca:100,porri:50,verza:100,olio:10,parmigiano:10|Taglia le verdure a dadini.;Coprile d'acqua, aggiungi l'orzo e cuoci 30 minuti.;Unisci i fagioli, condisci con olio e parmigiano.
vellutata-zucca|Vellutata di zucca con ceci croccanti|d|35|1|zucca:300,patate:80,porri:40,ceci:120,olio:10,pane:40|Cuoci zucca, patate e porri in acqua e frulla.;Tosta i ceci in forno o padella con spezie.;Servi con ceci, olio e pane.
zuppa-lenticchie|Zuppa di lenticchie al curry|pd|30|1|lenticchie:180,carote:60,cipolla:40,passata:80,curry:3,olio:10,pane:60|Soffriggi cipolla, carota e curry.;Aggiungi lenticchie, passata e acqua; cuoci 20 minuti.;Servi con pane tostato.
pasta-fagioli|Pasta e fagioli|pd|35|1|pasta:55,borlotti:150,passata:80,cipolla:30,carote:30,olio:10|Fai un soffritto, aggiungi fagioli, passata e acqua.;Cuoci la pasta nella zuppa e lascia riposare 5 minuti.
pollo-limone|Scaloppine di pollo al limone|d|20|1|pollo:150,farina:10,limone:40,olio:10,fagiolini:200,pane:60|Infarina il pollo e rosolalo.;Sfuma con succo di limone.;Lessa i fagiolini e servi con il pane.
pollo-curry|Pollo al curry con riso|pd|35|2|pollo:140,riso:70,yogurt:50,curry:4,cipolla:40,piselli:80,olio:8|Rosola cipolla e pollo a bocconi con il curry.;Aggiungi piselli e poca acqua, cuoci 10 minuti.;Manteca con yogurt e servi sul riso.
pollo-forno|Cosce di pollo e patate al forno|d|60|1|pollo:160,patate:220,carote:100,olio:12,insalata:60|Taglia patate e carote, condisci con olio e rosmarino.;Aggiungi il pollo in teglia.;Cuoci a 200 °C per 45 minuti.
polpette-tacchino|Polpette di tacchino al sugo|d|40|2|tacchino:140,uova:20,pane:50,parmigiano:10,passata:150,zucchine:150,olio:8|Impasta tacchino, uovo, parmigiano e parte del pane ammollato.;Forma le polpette e cuocile nella passata 20 minuti.;Servi con zucchine trifolate e pane.
tacchino-funghi|Tacchino ai funghi con polenta|d|45|2|tacchino:140,funghi:200,polenta:60,olio:10|Prepara la polenta.;Rosola il tacchino, aggiungi i funghi e cuoci 15 minuti.
tagliata|Tagliata di manzo, rucola e patate|d|40|2|manzo:140,rucola:50,patate:200,parmigiano:8,olio:10|Cuoci le patate al forno.;Scotta la carne 3 minuti per lato e lascia riposare.;Affetta e servi su rucola con parmigiano.
ragu|Tagliatelle al ragù leggero|p|60|2|pasta:80,macinato:80,passata:150,carote:30,cipolla:30,olio:5,parmigiano:8,insalata:80|Soffriggi le verdure tritate e rosola la carne.;Aggiungi la passata e cuoci piano 40 minuti.;Condisci la pasta.
arrosto-maiale|Arrosto di lonza con mele e finocchi|d|70|3|maiale:150,mela:100,finocchi:200,cipolla:40,pane:60,olio:10|Rosola la lonza su tutti i lati.;Aggiungi mele e cipolla e inforna a 180 °C per 45 minuti.;Affetta e servi con finocchi e pane.
piadina-bresaola|Piadina bresaola, rucola e fiocchi|p|10|1|piadina:90,bresaola:60,fiocchi:60,rucola:30,pomodoro:100|Scalda la piadina.;Farcisci con bresaola, fiocchi di latte e rucola.
insalata-riso|Insalata di riso completa|p|30|1|riso:75,tonno:70,uova:55,piselli:60,carote:50,olive:15,olio:8|Lessa riso, piselli e uovo.;Raffredda e mescola con tonno, carote e olive.
salmone-forno|Salmone al forno con broccoli e patate|d|35|1|salmone:140,broccoli:200,patate:180,olio:5,limone:30|Disponi patate a fette in teglia e cuoci 15 minuti.;Aggiungi salmone e broccoli e cuoci altri 15 minuti a 190 °C.
merluzzo-pomodoro|Merluzzo in umido con olive|d|25|1|merluzzo:180,passata:150,olive:20,olio:10,pane:80,spinaci:150|Scalda passata e olive.;Adagia il merluzzo e cuoci coperto 12 minuti.;Servi con spinaci saltati e pane.
orata-cartoccio|Orata al cartoccio con finocchi|d|40|3|orata:180,finocchi:200,pomodoro:80,olive:15,patate:180,olio:10|Sfiletta o pulisci il pesce.;Chiudilo in carta forno con finocchi, pomodorini e olive.;Cuoci a 200 °C per 25 minuti con le patate a parte.
calamari-ripieni|Calamari ripieni|d|55|3|calamari:180,pane:60,parmigiano:8,passata:120,olio:10,insalata:100|Trita i tentacoli e mescolali con pane ammollato e parmigiano.;Riempi le sacche e chiudile con uno stecchino.;Cuoci in passata 30 minuti.
frittata-spinaci|Frittata al forno di spinaci|d|30|1|uova:110,spinaci:200,parmigiano:12,pane:80,olio:8,carote:100|Appassisci gli spinaci.;Uniscili alle uova sbattute con parmigiano.;Cuoci a 180 °C per 20 minuti.;Servi con carote crude e pane.
shakshuka|Shakshuka|d|30|2|uova:110,passata:200,peperoni:120,cipolla:40,feta:30,pane:80,olio:8|Stufa cipolla e peperoni.;Aggiungi la passata e cuoci 10 minuti.;Crea due fossette, rompi le uova e copri fino a cottura.;Sbriciola la feta.
parmigiana-light|Parmigiana leggera di melanzane|d|60|2|melanzane:300,passata:150,mozzarella:80,parmigiano:12,olio:8,pane:60|Grigliare le melanzane a fette.;Alternale con passata e mozzarella.;Cuoci a 190 °C per 25 minuti.
tofu-saltato|Tofu saltato con verdure e riso|pd|25|1|tofu:150,riso:70,peperoni:100,zucchine:100,salsasoia:12,sesamo:6,olio:6|Lessa il riso.;Rosola il tofu a cubetti, poi le verdure.;Sfuma con salsa di soia e completa col sesamo.
curry-ceci|Ceci e cavolfiore al curry con riso|pd|35|1|ceci:150,cavolfiore:200,riso:60,passata:80,curry:4,cipolla:30,olio:8|Soffriggi la cipolla con il curry.;Aggiungi il cavolfiore a cimette, i ceci e la passata e cuoci 20 minuti.;Lessa il riso e servilo con il curry di ceci.
burger-ceci|Burger di ceci e carote|pd|35|2|ceci:180,carote:60,avena:20,pane:60,insalata:60,pomodoro:80,hummus:25|Frulla ceci, carote e avena.;Forma i burger e cuocili 6 minuti per lato.;Servi nel pane con insalata, pomodoro e hummus.
caprese-farro|Farro alla mediterranea|p|35|1|farro:75,mozzarella:70,pomodoro:150,rucola:30,olio:8|Lessa il farro e raffreddalo.;Unisci mozzarella, pomodori e rucola e condisci.
poke|Poke di salmone|pd|30|2|riso:70,salmone:100,cetrioli:80,carote:60,salsasoia:10,sesamo:5|Cuoci il riso.;Usa salmone abbattuto (già congelato) a cubetti.;Componi la ciotola e condisci.
couscous-verdure|Couscous di verdure e ceci|p|20|1|couscous:70,ceci:130,zucchine:100,peperoni:80,carote:60,olio:10|Idrata il couscous con acqua bollente.;Salta le verdure a dadini e aggiungi i ceci.;Mescola tutto.
pizza|Pizza fatta in casa|d|180|3|farina:110,passata:80,mozzarella:90,funghi:80,olio:6|Impasta farina, acqua, lievito e sale; lascia lievitare almeno 2 ore.;Stendi e condisci.;Cuoci alla massima temperatura del forno per 10-12 minuti.
zuppa-verza|Zuppa di verza e fagioli|d|40|1|verza:200,borlotti:100,patate:100,cipolla:30,olio:10,pane:50|Affetta la verza e taglia le patate a cubetti.;Soffriggi la cipolla, aggiungi verza, patate e fagioli e copri d'acqua.;Cuoci 30 minuti e servi con pane tostato.
pasta-patate|Pasta e patate|pd|35|1|pasta:60,patate:200,cipolla:30,sedano:30,carote:30,parmigiano:10,olio:8|Taglia le patate a cubetti e prepara un soffritto con sedano, carota e cipolla.;Aggiungi le patate e acqua e cuoci 15 minuti.;Unisci la pasta e cuoci fino a cottura; completa con parmigiano.
frittata-zucchine|Frittata di zucchine|d|25|1|uova:110,zucchine:200,parmigiano:12,pane:70,olio:8|Rosola le zucchine a rondelle.;Sbatti le uova con il parmigiano e versale sulle zucchine.;Cuoci coperto 5 minuti per lato e servi con il pane.
pollo-peperoni|Straccetti di pollo con peperoni e riso|d|25|1|pollo:150,peperoni:200,cipolla:40,riso:60,olio:8|Taglia pollo e peperoni a strisce.;Lessa il riso.;Rosola il pollo con olio, aggiungi cipolla e peperoni e cuoci 12 minuti.
insalatona-tonno|Insalatona con tonno, mais e uova|p|15|1|insalata:100,tonno:80,uova:55,mais:50,pomodoro:100,pane:70,olio:8|Rassoda l'uovo per 9 minuti.;Lava l'insalata e taglia i pomodori.;Unisci tutto con tonno e mais e condisci con olio.
pasta-tonno|Pasta tonno e pomodorini|p|20|1|pasta:80,tonno:70,pomodoro:150,olio:8,insalata:60|Salta i pomodorini in padella con olio per 8 minuti.;Lessa la pasta e scolala.;Mescola con tonno e pomodorini.
cotoletta-forno|Cotoletta di pollo al forno con patate|d|35|1|pollo:150,pangrattato:30,uova:30,patate:200,insalata:80,olio:8|Passa il pollo nell'uovo sbattuto e poi nel pangrattato.;Taglia le patate a spicchi e cuocile in forno a 200 °C.;Aggiungi la cotoletta e cuoci altri 20 minuti.;Servi con insalata.
toast-scamorza|Toast con prosciutto e scamorza|p|10|1|pane:100,prosciutto:50,scamorza:50,insalata:80,pomodoro:80|Farcisci il pane con prosciutto e scamorza.;Scalda in padella o piastra fino a far sciogliere il formaggio.;Servi con insalata e pomodori.
pasta-fredda|Pasta fredda con mozzarella e mais|p|20|1|pasta:80,mozzarella:60,mais:50,pomodoro:120,olive:10,olio:8|Lessa la pasta e raffreddala.;Taglia mozzarella e pomodori a cubetti.;Mescola tutto con mais, olive e olio.
yogurt-miele|Yogurt con miele e noci|x|2|1|yogurt:125,miele:8,noci:10|Versa lo yogurt in una coppetta.;Completa con il miele e le noci spezzate.
mela-forno|Mela al forno con miele e noci|x|30|1|mela:180,miele:8,noci:8|Togli il torsolo alle mele e disponile in una teglia.;Condisci con miele e noci tritate.;Cuoci a 180 °C per 25 minuti.
mousse-ricotta|Mousse di ricotta e cacao|x|10|1|ricotta:100,cacao:6,miele:10|Lavora la ricotta con cacao e miele fino a renderla cremosa.;Lascia riposare in frigo 30 minuti.
banana-cioccolato|Banana e cioccolato fondente|x|3|1|banana:100,cioccolato:15|Taglia la banana a rondelle.;Sciogli il cioccolato e versalo sopra.
tiramisu-light|Tiramisù light|x|20|2|savoiardi:25,ricotta:70,cacao:4,zucchero:5|Lavora la ricotta con lo zucchero.;Inzuppa i savoiardi nel caffè.;Alterna savoiardi e crema e completa con il cacao.;Lascia riposare 2 ore in frigo.
budino-cacao|Budino al cacao|x|15|2|latte:150,cacao:8,zucchero:15,maizena:10|Mescola cacao, zucchero e maizena con un po' di latte freddo.;Scalda il resto del latte, unisci il composto e cuoci mescolando finché si addensa.;Versa in una coppetta e raffredda.
torta-mele|Torta di mele veloce|x|50|3|mela:150,farina:35,uova:25,zucchero:15,latte:30|Taglia le mele a fettine.;Sbatti uova e zucchero, unisci farina, latte e un cucchiaino di lievito per dolci.;Versa nello stampo con le mele e cuoci a 180 °C per 35 minuti.
cioccolato-mandorle|Cioccolato fondente e mandorle|x|2|1|cioccolato:20,mandorle:10|Servi il cioccolato a quadretti con le mandorle.
gelato-banana|Gelato di banana al cacao|x|5|1|banana:120,cacao:5,latte:30|Congela la banana a rondelle la sera prima.;Frulla con cacao e latte fino a ottenere una crema.
frutti-ricotta|Frutti di bosco con ricotta|x|3|1|frutti:100,ricotta:70,miele:5|Scongela i frutti di bosco.;Servi sulla ricotta con un filo di miele.
biscotti-avena|Biscotti all'avena e banana|x|25|1|avena:35,banana:80,cioccolato:10|Schiaccia la banana e mescola con avena e cioccolato a pezzetti.;Forma i biscotti e cuoci a 180 °C per 15 minuti.
budino-pro|Budino proteico pronto|xs|1|1|budinopro:200|Prendi un budino proteico già pronto (reparto yogurt e budini, ce ne sono in ogni supermercato).;Servilo freddo.
budino-pro-frutti|Budino proteico con frutti di bosco|xs|3|1|budinopro:200,frutti:60|Metti il budino proteico in una coppetta.;Completa con i frutti di bosco scongelati.
budino-pro-mandorle|Budino proteico con mandorle|xs|2|1|budinopro:200,mandorle:8|Servi il budino proteico freddo.;Completa con le mandorle tritate.
budino-pro-banana|Budino proteico e banana|xs|3|1|budinopro:200,banana:80|Taglia la banana a rondelle.;Mettila sul budino proteico e servi.
skyr-cacao|Skyr con miele e cacao|xs|2|1|skyr:150,miele:8,cacao:3|Versa lo skyr in una coppetta.;Completa con miele e una spolverata di cacao.
skyr-frutti|Skyr con frutti di bosco e avena|xs|3|1|skyr:150,frutti:80,avena:15|Metti lo skyr in una coppetta.;Aggiungi i frutti di bosco e l'avena.
skyr-cioccolato|Skyr e cioccolato fondente|xs|2|1|skyr:150,cioccolato:12|Versa lo skyr in una coppetta.;Completa con il cioccolato a scaglie.
barretta-pro|Barretta proteica|xs|1|1|barretta:60|Scegli al supermercato una barretta proteica (meglio con poco zucchero).;Mangiala come dolce o spuntino.
gelato-pro|Gelato proteico|x|1|1|gelatopro:100|Prendilo già pronto nel reparto surgelati.;Lascialo ammorbidire 5 minuti prima di mangiarlo.
mug-cake-pro|Mug cake proteica al cacao|x|5|1|proteine:20,uova:55,cacao:6,banana:50|Mescola in una tazza proteine, uovo, cacao e banana schiacciata.;Cuoci al microonde per 1 minuto e mezzo.
pancake-pro|Pancake proteici|x|10|1|proteine:20,avena:30,uova:55,banana:50|Frulla tutti gli ingredienti.;Cuoci piccoli pancake in padella antiaderente, 2 minuti per lato.
cheesecake-pro|Cheesecake proteica in barattolo|x|10|2|skyr:150,fette:20,frutti:60,miele:5|Sbriciola le fette biscottate sul fondo di un barattolo.;Aggiungi lo skyr.;Completa con i frutti di bosco e il miele.
mousse-pro|Mousse proteica al cacao|x|5|1|skyr:150,proteine:15,cacao:5|Monta lo skyr con le proteine e il cacao usando una frusta, fino a renderlo soffice.;Servi freddo.
budino-soia|Budino di soia al cacao|x|15|2|bevsoia:200,cacao:8,zucchero:15,maizena:12|Mescola cacao, zucchero e maizena con un po' di bevanda di soia fredda.;Scalda il resto della bevanda, unisci il composto e cuoci mescolando finché si addensa.;Versa in una coppetta e raffredda.
yogurtsoia-cacao|Yogurt di soia cremoso al cacao|xs|2|1|yogurtsoia:200,cacao:5,zucchero:8|Mescola lo yogurt di soia con cacao e zucchero.;Servi freddo.
fette-marmellata-x|Fette biscottate e marmellata|xs|3|1|fette:35,marmellata:30|Spalma la marmellata sulle fette biscottate.;Servile con un tè o un caffè.
biscotti-marmellata|Biscotti all'avena e marmellata|x|25|1|avena:35,banana:80,marmellata:15|Schiaccia la banana e mescola con avena e marmellata.;Forma i biscotti e cuoci a 180 °C per 15 minuti.`;

// Componenti per le combinazioni automatiche: chiave ingrediente, grammi, nome nel titolo
const comp = s => s.split(',').map(x => { const [k, g, ...n] = x.split(' '); return { k, g: +g, n: n.join(' ') }; });
const CEREALI = comp('riso 70 riso,risoint 70 riso integrale,farro 70 farro,orzo 70 orzo,couscous 70 couscous');
const PROTEINE = comp('pollo 130 pollo,tacchino 130 tacchino,tonno 100 tonno,sgombro 90 sgombro,salmone 110 salmone,merluzzo 160 merluzzo,gamberi 150 gamberi,uova 110 uova sode,tofu 140 tofu,ceci 160 ceci,lenticchie 170 lenticchie,fagioli 170 cannellini,feta 60 feta,mozzarella 80 mozzarella,manzo 110 straccetti di manzo');
const VERDURE = comp('zucchine 200 zucchine,melanzane 200 melanzane,peperoni 180 peperoni,pomodoro 200 pomodorini,spinaci 180 spinaci,broccoli 200 broccoli,cavolfiore 200 cavolfiore,zucca 200 zucca,carote 150 carote,finocchi 200 finocchi,funghi 180 funghi,radicchio 150 radicchio,fagiolini 180 fagiolini,porri 150 porri,verza 180 verza,cappuccio 150 cavolo cappuccio');
const BASI = comp('yogurt 170 Yogurt greco,yogurtsoia 200 Yogurt di soia,fiocchi 150 Fiocchi di latte');
const FRUTTA = comp('banana 100 banana,mela 130 mela,pera 130 pera,arancia 150 arancia,kiwi 120 kiwi,fragole 150 fragole,pesca 150 pesca,frutti 120 frutti di bosco');
const TOPPING = comp('noci 12 noci,mandorle 12 mandorle,semi 12 semi,cioccolato 12 cioccolato fondente,burroarachidi 12 burro di arachidi,miele 10 miele');
