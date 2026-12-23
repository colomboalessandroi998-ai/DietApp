'use strict';
// Catalogo esteso: nuovi ingredienti (tutti da supermercato) e circa 130 ricette in più.
// Stesso formato di data.js. Se una ricetta usa un ingrediente sconosciuta viene ignorata (vedi parseBase).
`avocado|Avocado|Ortofrutta|160|2|9|15
tortilla|Tortillas di grano|Panetteria|300|8|50|7|G|60
salmoneaf|Salmone affumicato|Salumi e formaggi|180|22|0|10|F
bietole|Bietole|Ortofrutta|20|2|3|0.2|||10 11 12 1 2 3 4 5
carciofi|Carciofi surgelati|Surgelati|40|3|5|0.2
cavolini|Cavolini di Bruxelles|Ortofrutta|43|4|6|0.5|||10 11 12 1 2 3
biscotti|Biscotti secchi|Dispensa|430|7|72|13|GL
panettone|Panettone|Dispensa|360|6|55|13|GLU||11 12 1
ravioli|Ravioli ricotta e spinaci|Frigo|270|11|40|7|GLU
platessa|Filetti di platessa|Surgelati|80|17|0|1|F
macinatotacchino|Macinato di tacchino|Carne e pesce|105|20|0|3|M
bevriso|Bevanda di riso|Dispensa|50|0.1|10|1
gallette|Gallette di riso|Dispensa|380|8|80|3
datteri|Datteri|Dispensa|280|2|75|0.4
cocco|Cocco rapé|Dispensa|650|6|7|64
fondente85|Cioccolato fondente 85%|Dispensa|600|10|20|50|S
pizzasurg|Pizza margherita surgelata|Surgelati|250|10|31|9|GL
basepizza|Base per pizza pronta|Frigo|270|8|54|2|G
tortellini|Tortellini freschi di carne|Frigo|290|13|40|9|GLUM
quinoa|Quinoa|Dispensa|370|14|64|6|
patatedolci|Patate dolci|Ortofrutta|86|1.6|20|0.1|||9 10 11 12 1 2
asparagi|Asparagi|Ortofrutta|20|2.2|4|0.1|||3 4 5 6
vitello|Fettine di vitello|Carne e pesce|110|21|0|2.5|MR
coniglio|Coniglio|Carne e pesce|130|21|0|5|M
alici|Alici|Carne e pesce|96|17|0|3|F
polpo|Polpo|Carne e pesce|82|15|2|1|K
vongole|Vongole|Carne e pesce|72|12|2|1|K
seitan|Seitan|Frigo|130|24|4|2|G
tempeh|Tempeh|Frigo|190|19|9|11|S
gorgonzola|Gorgonzola|Salumi e formaggi|330|19|0|27|L
pecorino|Pecorino|Salumi e formaggi|390|26|0|31|L
mascarpone|Mascarpone|Frigo|430|4|4|44|L
noodles|Noodles di riso|Dispensa|360|6|80|0.6|
edamame|Edamame surgelati|Surgelati|120|11|9|5|S
melone|Melone|Ortofrutta|34|0.8|8|0.2|||6 7 8 9
uva|Uva|Ortofrutta|67|0.6|17|0.4|||8 9 10
cachi|Cachi|Ortofrutta|70|0.6|18|0.2|||10 11 12
prosciuttocrudo|Prosciutto crudo|Salumi e formaggi|250|26|0|16|MP
speck|Speck|Salumi e formaggi|290|28|0|20|MP
farinaceci|Farina di ceci|Dispensa|380|22|50|6|
uvetta|Uvetta|Dispensa|300|3|79|0.5|
sale|Sale|Spezie|0|0|0|0|
pepe|Pepe nero|Spezie|251|10|64|3.3|
peperoncino|Peperoncino in polvere|Spezie|318|12|57|17|
paprika|Paprika|Spezie|282|14|54|13|
curcuma|Curcuma|Spezie|312|10|67|3.3|
cannella|Cannella|Spezie|247|4|81|1.2|
moscata|Noce moscata|Spezie|525|6|49|36|
zenzero|Zenzero|Spezie|80|1.8|18|0.8|
vaniglia|Vaniglia|Spezie|288|0.1|13|0.1|
speziemiste|Spezie miste|Spezie|300|10|50|10|
origano|Origano|Spezie|265|9|69|4.3|
rosmarino|Rosmarino|Spezie|131|3.3|21|5.9|
salvia|Salvia|Spezie|315|11|61|13|
timo|Timo|Spezie|101|5.6|24|1.7|
basilico|Basilico|Spezie|23|3.2|2.7|0.6|
prezzemolo|Prezzemolo|Spezie|36|3|6.3|0.8|
alloro|Alloro|Spezie|313|7.6|75|8.4|
menta|Menta|Spezie|70|3.8|15|0.9|
erbemiste|Erbe aromatiche miste|Spezie|50|3|8|1|
aglio|Aglio (spicchi)|Ortofrutta|149|6.4|33|0.5||5
lime|Lime|Ortofrutta|30|0.7|10|0.2||70
bicarbonato|Bicarbonato|Dispensa|0|0|0|0|
lievito|Lievito per dolci|Dispensa|53|0.2|28|0|
lievitobirra|Lievito di birra|Frigo|105|14|13|1.5|
fecola|Fecola di patate|Dispensa|350|0.3|86|0.1|
farinaint|Farina integrale|Dispensa|340|12|62|2|G
semola|Semola rimacinata|Dispensa|350|12|73|1.5|G
farinamandorle|Farina di mandorle|Dispensa|600|21|9|52|N
farinasg|Farina senza glutine (mix)|Dispensa|350|3|82|1|
zuccherocanna|Zucchero di canna|Dispensa|380|0|98|0|
sciroppoacero|Sciroppo d'acero|Dispensa|260|0|67|0|
dolcificante|Dolcificante (stevia o eritritolo)|Dispensa|0|0|0|0|
aceto|Aceto di vino|Dispensa|19|0|0.6|0|
balsamico|Aceto balsamico|Dispensa|88|0.5|17|0|
senape|Senape|Dispensa|66|4|6|4|
maionese|Maionese|Dispensa|680|1|1|75|U
ketchup|Ketchup|Dispensa|100|1|25|0.1|
concentrato|Concentrato di pomodoro|Dispensa|80|4.5|15|0.5|
pelati|Pomodori pelati|Dispensa|24|1.2|4|0.2|
capperi|Capperi|Dispensa|23|2.4|4|0.9|
acciughe|Acciughe sott'olio|Dispensa|175|25|0|8|F
dado|Dado vegetale|Dispensa|230|5|30|8|
vinobianco|Vino bianco (per sfumare)|Dispensa|70|0|2.5|0|
oliosemi|Olio di semi|Dispensa|900|0|0|100|
burro|Burro|Frigo|740|0.6|0.6|82|L
panna|Panna da cucina|Frigo|290|2.5|3.5|30|L
latteint|Latte intero|Frigo|64|3.2|4.8|3.6|L
lattecocco|Latte di cocco|Dispensa|180|1.5|3|18|
caffe|Caffè|Dispensa|2|0.1|0|0|
collapesce|Colla di pesce (gelatina)|Dispensa|340|85|0|0|M
agar|Agar agar|Dispensa|300|0|80|0|
tahin|Tahin (crema di sesamo)|Dispensa|600|17|21|54|E
pinoli|Pinoli|Dispensa|670|14|13|68|N
pistacchi|Pistacchi|Dispensa|600|20|28|45|N
nocciole|Nocciole|Dispensa|650|15|17|61|N
anacardi|Anacardi|Dispensa|600|18|30|44|N`.split('\n').forEach(l => {
  const [k, n, cat, kcal, p, c, f, flags = '', pz = '', mesi = ''] = l.split('|');
  ING[k] = { n, cat, kcal: +kcal, p: +p, c: +c, f: +f, flags, pz: +pz || 0, mesi: mesi ? mesi.split(' ').map(Number) : null };
});
const EXTRA_PROT = ['salmoneaf', 'platessa', 'macinatotacchino', 'scamorza', 'stracchino', 'skyr', 'budinopro', 'vitello', 'coniglio', 'alici', 'polpo', 'vongole', 'seitan', 'edamame', 'prosciuttocrudo', 'speck'];

const BASE2 = `spaghetti-aglio|Spaghetti aglio, olio e zucchine|p|20|1|pasta:80,olio:12,zucchine:150,parmigiano:8|Lessa gli spaghetti al dente.;Rosola in padella olio e aglio e aggiungi le zucchine a rondelle.;Salta la pasta nel condimento con un mestolo di acqua di cottura.
penne-pesto-pollo|Penne al pesto con pollo e pomodorini|p|25|1|pasta:80,pesto:25,pollo:100,pomodoro:100|Lessa la pasta.;Rosola il pollo a striscioline in padella.;Unisci pasta, pollo e pomodorini tagliati e condisci con il pesto.
pasta-salmone-zucchine|Pasta con salmone affumicato e zucchine|p|25|1|pasta:80,salmoneaf:50,zucchine:150,ricotta:40|Lessa la pasta.;Salta le zucchine a rondelle in padella.;Unisci la ricotta, il salmone a striscioline e la pasta.
pasta-gamberi|Pasta ai gamberi e pomodorini|d|25|2|pasta:80,gamberi:150,pomodoro:120,olio:10|Rosola i gamberi con olio e aglio per 3 minuti.;Aggiungi i pomodorini e cuoci 8 minuti.;Lessa la pasta e saltala nel sugo.
pasta-norma-light|Pasta alla norma leggera|p|35|2|pasta:80,melanzane:200,passata:120,ricotta:30,olio:8|Griglia le melanzane a cubetti.;Cuoci la passata 10 minuti.;Lessa la pasta, condiscila con sugo e melanzane e completa con la ricotta.
pasta-zucca-scamorza|Pasta zucca e scamorza|d|35|1|pasta:80,zucca:200,scamorza:40,cipolla:30,olio:8|Stufa la cipolla e la zucca a cubetti con poca acqua.;Schiaccia la zucca per fare una crema.;Lessa la pasta, condiscila e completa con la scamorza a cubetti.
pasta-funghi-prosciutto|Pasta ai funghi e prosciutto cotto|p|25|1|pasta:80,funghi:150,prosciutto:40,olio:8,parmigiano:8|Trifola i funghi in padella con olio.;Aggiungi il prosciutto a striscioline.;Lessa la pasta e salta tutto insieme.
pasta-limone-ricotta|Pasta limone e ricotta|p|15|1|pasta:80,ricotta:60,limone:30,parmigiano:8|Lessa la pasta.;Lavora la ricotta con succo e scorza di limone e un mestolo di acqua di cottura.;Condisci la pasta e completa con il parmigiano.
pasta-bietole|Pasta alle bietole|p|30|1|pasta:80,bietole:200,ricotta:50,parmigiano:8|Lessa le bietole e tritale.;Lessa la pasta nella stessa acqua.;Condisci con bietole, ricotta e parmigiano.
ravioli-pomodoro|Ravioli ricotta e spinaci al pomodoro|p|15|1|ravioli:150,passata:120,olio:8,parmigiano:8|Scalda la passata con olio per 10 minuti.;Lessa i ravioli come da confezione.;Condisci e completa con il parmigiano.
wrap-pollo-avocado|Wrap di pollo e avocado|p|15|1|tortilla:120,pollo:100,avocado:50,insalata:50,pomodoro:60,yogurt:30|Cuoci il pollo a strisce in padella.;Scalda la tortilla.;Farciscila con pollo, avocado, insalata, pomodoro e yogurt.
wrap-tonno-mais|Wrap tonno, mais e insalata|p|10|1|tortilla:120,tonno:70,mais:40,insalata:50,yogurt:30|Scalda la tortilla.;Farciscila con tonno, mais, insalata e yogurt e arrotolala.
wrap-hummus-verdure|Wrap con hummus e verdure|p|10|1|tortilla:120,hummus:50,carote:60,cetrioli:60,insalata:40,feta:30|Taglia carote e cetrioli a bastoncini.;Spalma l'hummus sulla tortilla, aggiungi verdure e feta e arrotola.
panino-tacchino-zucchine|Panino con tacchino e zucchine grigliate|p|15|1|pane:100,tacchino:80,zucchine:100,stracchino:30|Griglia le zucchine a fette.;Farcisci il pane con tacchino, zucchine e stracchino.
bowl-riso-salmone|Bowl di riso, salmone e avocado|pd|25|1|riso:70,salmone:100,avocado:50,cetrioli:60,salsasoia:10|Cuoci il riso.;Cuoci il salmone in padella 4 minuti per lato.;Componi la ciotola con avocado e cetrioli a fette e condisci con la salsa di soia.
bowl-farro-pollo-ceci|Bowl di farro, pollo e ceci|pd|35|1|farro:60,pollo:100,ceci:80,pomodoro:100,rucola:30,olio:8|Lessa il farro.;Rosola il pollo a cubetti.;Unisci ceci, pomodori e rucola e condisci con olio.
bowl-tofu-broccoli|Bowl di riso integrale, tofu e broccoli|pd|30|1|risoint:70,tofu:120,broccoli:150,carote:50,salsasoia:10,sesamo:5|Cuoci il riso integrale.;Rosola il tofu a cubetti, poi aggiungi broccoli e carote a pezzetti.;Sfuma con salsa di soia e completa col sesamo.
insalata-pollo-mela|Insalata di pollo, mela e noci|p|20|1|pollo:120,insalata:100,mela:80,noci:10,yogurt:40,pane:60|Cuoci il pollo in padella e taglialo a strisce.;Taglia la mela a fettine.;Condisci insalata, pollo, mela e noci con lo yogurt.
insalata-ceci-tonno|Insalata di ceci e tonno|p|10|1|ceci:150,tonno:60,pomodoro:100,cipolla:30,olio:8,pane:60|Scola ceci e tonno.;Unisci pomodori e cipolla a fettine e condisci con olio.
insalata-lenticchie-feta|Insalata tiepida di lenticchie e feta|p|15|1|lenticchie:180,feta:40,carote:50,pomodoro:80,olio:8,pane:50|Scalda le lenticchie.;Taglia carote e pomodori a dadini.;Mescola tutto con la feta e condisci con olio.
insalata-farro-tonno|Insalata di farro, tonno e olive|p|25|1|farro:70,tonno:70,olive:15,pomodoro:100,cetrioli:60,olio:8|Lessa il farro e raffreddalo.;Taglia pomodori e cetrioli a dadini.;Mescola tutto con tonno e olive.
caesar-pollo|Insalata Caesar con pollo|p|20|1|pollo:130,insalata:100,parmigiano:15,pane:40,yogurt:40,limone:15|Cuoci il pollo e taglialo a strisce.;Tosta il pane a dadini.;Condisci insalata e pollo con yogurt e limone e completa con crostini e grana.
insalata-mare|Insalata di mare con gamberi e calamari|d|25|2|gamberi:100,calamari:100,insalata:60,pomodoro:100,limone:20,olio:10,pane:60|Lessa gamberi e calamari per 3 minuti.;Taglia i calamari ad anelli.;Condisci con limone e olio e servi su insalata e pomodori.
polpette-ceci-forno|Polpette di ceci al forno|d|35|1|ceci:180,uova:30,pangrattato:20,parmigiano:10,passata:100,insalata:80|Frulla i ceci con uovo, pangrattato e parmigiano.;Forma le polpette e cuocile in forno a 200 °C per 20 minuti.;Servile con la passata scaldata e l'insalata.
falafel-forno|Falafel al forno con yogurt|d|40|2|ceci:170,cipolla:30,pangrattato:20,yogurt:60,insalata:60,pane:50|Frulla i ceci con la cipolla e il pangrattato.;Forma delle palline e cuocile in forno a 200 °C per 20 minuti.;Servi con yogurt, insalata e pane.
hamburger-tacchino-patate|Hamburger di tacchino con patate al forno|d|35|1|macinatotacchino:150,patate:200,insalata:60,pomodoro:60,olio:8|Taglia le patate a spicchi e cuocile in forno a 200 °C.;Forma gli hamburger e cuocili in padella 5 minuti per lato.;Servi con insalata e pomodoro.
involtini-tacchino|Involtini di tacchino e prosciutto con spinaci|d|35|2|tacchino:130,prosciutto:30,spinaci:200,mozzarella:40,pane:50|Appiattisci le fette di tacchino e farciscile con prosciutto e mozzarella.;Chiudile con uno stecchino e rosolale.;Servi con spinaci saltati in padella.
pollo-pizzaiola|Pollo alla pizzaiola|d|30|1|pollo:150,passata:150,mozzarella:40,olio:8,pane:60,insalata:60|Rosola il pollo in padella.;Aggiungi la passata e cuoci 10 minuti.;Copri con la mozzarella finché si scioglie e servi con insalata.
pollo-yogurt-peperoni|Pollo marinato allo yogurt con peperoni|d|40|1|pollo:150,yogurt:50,peperoni:200,riso:60,olio:6|Marina il pollo nello yogurt per 15 minuti.;Cuoci il pollo e i peperoni a strisce in padella.;Lessa il riso e servi tutto insieme.
spezzatino-patate-piselli|Spezzatino di manzo con patate e piselli|d|75|2|manzo:140,patate:180,piselli:80,carote:50,cipolla:30,passata:80,olio:8|Rosola la carne a pezzi con la cipolla.;Aggiungi passata, carote, patate e piselli e copri d'acqua.;Cuoci piano per 50 minuti.
tacchino-forno-patate|Fesa di tacchino al forno con patate|d|50|1|tacchino:150,patate:200,carote:80,olio:10|Taglia patate e carote e disponile in teglia con olio.;Aggiungi la fesa di tacchino.;Cuoci in forno a 190 °C per 40 minuti.
saltimbocca-pollo|Saltimbocca di pollo con spinaci|d|25|2|pollo:140,prosciutto:30,farina:8,olio:8,spinaci:200,pane:50|Appiattisci il pollo, copri con il prosciutto e infarina.;Rosola in padella con olio.;Servi con gli spinaci saltati.
straccetti-rucola|Straccetti di manzo con rucola e grana|d|20|1|manzo:130,rucola:60,parmigiano:12,pomodoro:100,pane:60,olio:8|Taglia la carne a striscioline.;Rosolala in padella 3 minuti.;Servi su rucola e pomodori con scaglie di grana.
burger-manzo-melanzane|Hamburger di manzo con verdure grigliate|d|30|1|macinato:130,pane:70,melanzane:150,pomodoro:60,insalata:30|Forma l'hamburger e cuocilo in padella 5 minuti per lato.;Griglia le melanzane a fette.;Componi il panino con carne, melanzane, pomodoro e insalata.
maiale-zucca|Lonza di maiale con zucca e cipolla|d|45|2|maiale:150,zucca:200,cipolla:30,olio:8,pane:50|Rosola la lonza a fette.;Aggiungi zucca a cubetti e cipolla e cuoci coperto 25 minuti.
salmone-padella-spinaci|Salmone in padella con spinaci|d|20|1|salmone:140,spinaci:200,limone:20,olio:5,pane:60|Cuoci il salmone in padella 4 minuti per lato.;Salta gli spinaci con un filo d'olio.;Servi con limone e pane.
salmone-yogurt-patate|Salmone con salsa allo yogurt e patate|d|35|1|salmone:140,patate:200,yogurt:40,limone:15,fagiolini:150|Lessa patate e fagiolini.;Cuoci il salmone in padella.;Mescola yogurt e limone per la salsa e servi.
merluzzo-forno-patate|Merluzzo al forno con patate e pomodorini|d|40|1|merluzzo:180,patate:200,pomodoro:100,olive:10,olio:8|Taglia le patate a fette e cuocile in forno 15 minuti.;Aggiungi merluzzo, pomodorini e olive.;Cuoci altri 15 minuti a 190 °C.
platessa-limone-zucchine|Platessa al limone con zucchine|d|20|1|platessa:180,limone:20,olio:8,zucchine:200,pane:70|Cuoci la platessa in padella con olio e limone.;Salta le zucchine a rondelle.;Servi con il pane.
tonno-fagioli-cipolla|Tonno, fagioli e cipolla|p|10|1|tonno:80,fagioli:150,cipolla:30,olio:8,pane:60,pomodoro:80|Scola tonno e fagioli.;Affetta la cipolla e i pomodori.;Mescola tutto e condisci con olio.
gamberi-curry-riso|Gamberi al curry con riso|d|25|2|gamberi:150,riso:70,curry:4,passata:50,cipolla:30,olio:8|Lessa il riso.;Rosola la cipolla con il curry, aggiungi la passata e i gamberi.;Cuoci 5 minuti e servi sul riso.
cozze-gratinate|Cozze gratinate|d|30|2|cozze:200,pangrattato:20,olio:8,pane:50,insalata:80|Disponi le cozze in una teglia.;Copri con pangrattato e olio.;Cuoci in forno a 200 °C per 12 minuti e servi con insalata.
calamari-piselli|Calamari in padella con piselli|d|30|2|calamari:180,piselli:100,passata:60,olio:8,pane:60|Taglia i calamari ad anelli.;Rosolali in padella con olio.;Aggiungi piselli e passata e cuoci 15 minuti.
frittata-patate-cipolle|Frittata di patate e cipolle|d|30|1|uova:110,patate:150,cipolla:40,parmigiano:10,olio:8,insalata:80|Taglia patate e cipolle a fettine e rosolale in padella.;Sbatti le uova con il parmigiano e versale sulle patate.;Cuoci coperto 5 minuti per lato.
frittata-funghi|Frittata ai funghi con insalata|d|25|1|uova:110,funghi:150,parmigiano:10,olio:8,pane:60,insalata:60|Trifola i funghi in padella.;Sbatti le uova con il parmigiano e versale sui funghi.;Cuoci coperto 5 minuti per lato.
uova-forno-spinaci|Uova al forno con spinaci e ricotta|d|30|1|uova:110,spinaci:180,ricotta:40,pane:60,olio:5|Appassisci gli spinaci in padella.;Disponili in una pirofila con la ricotta e rompi sopra le uova.;Cuoci in forno a 180 °C per 12 minuti.
tortino-zucchine-ricotta|Tortino di zucchine e ricotta|d|40|2|zucchine:250,ricotta:100,uova:40,parmigiano:12,pangrattato:15,pane:50|Grattugia le zucchine e strizzale.;Mescola con ricotta, uovo e parmigiano.;Versa in uno stampo, copri con pangrattato e cuoci in forno a 190 °C per 25 minuti.
crespelle-ricotta-spinaci|Crespelle ricotta e spinaci|d|50|3|farina:50,uova:40,latte:100,ricotta:80,spinaci:150,passata:80,parmigiano:10|Sbatti farina, uova e latte e cuoci le crespelle in padella.;Farciscile con ricotta e spinaci saltati.;Disponile in teglia con passata e parmigiano e cuoci a 180 °C per 15 minuti.
polenta-funghi|Polenta e funghi|d|40|1|polenta:70,funghi:200,parmigiano:15,olio:8|Prepara la polenta.;Trifola i funghi in padella con olio.;Servi la polenta con i funghi e il parmigiano.
polenta-stracchino-radicchio|Polenta con stracchino e radicchio|d|35|1|polenta:70,stracchino:50,radicchio:150,olio:5|Prepara la polenta.;Salta il radicchio in padella.;Servi la polenta con radicchio e stracchino.
gnocchi-pomodoro-mozzarella|Gnocchi al pomodoro e mozzarella|p|20|1|gnocchi:200,passata:120,mozzarella:50,olio:8,insalata:60|Scalda la passata con olio.;Lessa gli gnocchi finché salgono a galla.;Condisci e completa con mozzarella a cubetti.
gnocchi-zucca|Gnocchi alla zucca|d|25|1|gnocchi:200,zucca:150,parmigiano:10,olio:8|Stufa la zucca a cubetti e schiacciala per fare una crema.;Lessa gli gnocchi.;Condisci con la crema di zucca e il parmigiano.
orzotto-funghi|Orzotto ai funghi|d|40|2|orzo:80,funghi:180,cipolla:30,brodo:250,parmigiano:15|Soffriggi la cipolla e aggiungi i funghi.;Tosta l'orzo e cuoci con il brodo per 30 minuti.;Manteca con parmigiano.
zuppa-farro-zucca|Zuppa di farro e zucca|d|45|1|farro:70,zucca:200,cipolla:30,brodo:250,parmigiano:10,olio:8|Stufa la cipolla e la zucca a cubetti.;Aggiungi farro e brodo e cuoci 30 minuti.;Completa con olio e parmigiano.
risi-bisi|Risi e bisi|d|35|1|riso:80,piselli:150,cipolla:30,brodo:250,parmigiano:15,olio:8|Soffriggi la cipolla e aggiungi i piselli.;Unisci il riso e cuoci con il brodo fino a cottura.;Manteca con parmigiano.
riso-cantonese|Riso alla cantonese|pd|25|1|riso:80,prosciutto:50,uova:55,piselli:60,carote:40,salsasoia:10|Lessa il riso e raffreddalo.;Prepara una frittatina e tagliala a striscioline.;Salta riso, verdure e prosciutto in padella con la salsa di soia e unisci l'uovo.
couscous-pollo-verdure|Couscous con pollo e verdure|pd|25|1|couscous:70,pollo:120,zucchine:100,carote:50,ceci:60,olio:8|Idrata il couscous con acqua bollente.;Rosola il pollo a cubetti con zucchine e carote.;Unisci ceci e couscous e mescola.
ribollita|Ribollita|d|55|2|fagioli:150,verza:150,carote:50,cipolla:30,pane:60,olio:10|Taglia le verdure a dadini.;Soffriggi cipolla e carote, aggiungi verza e fagioli e copri d'acqua.;Cuoci 30 minuti e unisci il pane a pezzi.
passato-verdure|Passato di verdure con crostini|d|35|1|patate:150,carote:80,zucca:100,porri:50,pane:50,parmigiano:10,olio:8|Taglia le verdure a pezzi e lessale.;Frulla tutto con un po' di acqua di cottura.;Servi con crostini di pane tostato e parmigiano.
crema-piselli-uovo|Crema di piselli con uovo sodo|d|25|1|piselli:200,patate:80,uova:55,pane:50,olio:8|Lessa piselli e patate.;Frulla tutto con un po' di acqua di cottura.;Servi con l'uovo sodo a pezzi e il pane.
minestra-bietole-fagioli|Minestra di bietole e fagioli|d|30|1|bietole:200,fagioli:100,patate:100,olio:8,pane:50|Taglia le patate a cubetti e lessale con le bietole.;Aggiungi i fagioli.;Completa con olio e pane tostato.
piatto-hummus|Piatto di hummus, verdure e piadina|p|10|1|hummus:80,piadina:70,carote:80,cetrioli:80,feta:30|Taglia carote e cetrioli a bastoncini.;Scalda la piadina e tagliala a spicchi.;Componi il piatto con hummus e feta.
piadina-tonno-rucola|Piadina tonno e rucola|p|10|1|piadina:90,tonno:70,stracchino:40,rucola:30,pomodoro:80|Scalda la piadina.;Farciscila con tonno, stracchino, rucola e pomodoro.
piadina-prosciutto-scamorza|Piadina prosciutto e scamorza|p|10|1|piadina:90,prosciutto:50,scamorza:40,insalata:50|Scalda la piadina.;Farciscila con prosciutto, scamorza e insalata e richiudila.
toast-tonno-mozzarella|Toast tonno e mozzarella|p|10|1|pane:100,tonno:60,mozzarella:50,pomodoro:80,insalata:40|Farcisci il pane con tonno, mozzarella e pomodoro.;Scalda in padella o piastra fino a far sciogliere il formaggio.
pizza-padella-yogurt|Pizza veloce in padella|p|25|2|farina:100,yogurt:80,passata:80,mozzarella:70,olive:10|Impasta farina, yogurt e un pizzico di sale.;Stendi l'impasto e cuocilo in padella da un lato.;Girala, condisci con passata e mozzarella e cuoci coperto 6 minuti.
carciofi-uova|Carciofi in padella con uova|d|25|1|carciofi:200,uova:110,parmigiano:10,pane:60,olio:8|Rosola i carciofi in padella con olio.;Aggiungi le uova sbattute con il parmigiano.;Cuoci fino a rassodare e servi con il pane.
cavolini-pollo-forno|Cavolini di Bruxelles e pollo al forno|d|40|1|cavolini:200,pollo:140,patate:150,olio:10|Taglia a metà i cavolini e le patate a cubetti.;Condisci con olio e aggiungi il pollo in teglia.;Cuoci in forno a 200 °C per 30 minuti.
melanzane-ripiene|Melanzane ripiene di tonno e mozzarella|d|50|2|melanzane:300,tonno:70,mozzarella:50,passata:80,pangrattato:10,olio:6|Taglia a metà le melanzane e cuocile in forno 20 minuti.;Scava la polpa e mescolala con tonno, passata e mozzarella.;Riempi le barchette, cospargi di pangrattato e inforna 15 minuti.
peperoni-ripieni|Peperoni ripieni di riso e carne|d|60|3|peperoni:250,riso:50,macinato:80,passata:80,parmigiano:10,olio:6|Lessa il riso a metà cottura.;Mescola riso, carne, passata e parmigiano.;Riempi i peperoni e cuoci in forno a 190 °C per 40 minuti.
zucchine-ripiene|Zucchine ripiene di ricotta e prosciutto|d|45|2|zucchine:300,ricotta:80,prosciutto:30,parmigiano:10,pane:50|Taglia le zucchine a metà e scava la polpa.;Mescola polpa, ricotta, prosciutto e parmigiano.;Riempi le zucchine e cuoci in forno a 190 °C per 25 minuti.
sgombro-pomodorini|Sgombro con pomodorini e olive|p|10|1|sgombro:100,pomodoro:150,olive:15,pane:70,olio:6,insalata:50|Taglia i pomodorini.;Unisci lo sgombro sgocciolato e le olive.;Servi con pane e insalata.
pane-avocado-uovo|Toast con avocado e uovo|c|10|1|pane:60,avocado:50,uova:55|Tosta il pane.;Schiaccia l'avocado e spalmalo sul pane.;Cuoci l'uovo in padella e posalo sopra.
porridge-cacao-banana|Porridge al cacao e banana|c|10|1|avena:50,latte:200,cacao:6,banana:80|Cuoci l'avena nel latte con il cacao per 5 minuti mescolando.;Completa con la banana a rondelle.
yogurt-granola-miele|Yogurt, granola e miele|c|5|1|yogurt:170,avena:35,miele:8,noci:10|Versa lo yogurt in una ciotola.;Completa con avena, miele e noci.
pane-ricotta-cioccolato|Pane, ricotta e cioccolato|c|5|1|pane:60,ricotta:60,cioccolato:10|Tosta il pane.;Spalma la ricotta e completa con il cioccolato a scaglie.
pancake-yogurt|Pancake allo yogurt|c|20|2|farina:50,yogurt:80,uova:55,miele:8|Sbatti uova e yogurt e unisci la farina.;Cuoci piccoli pancake in padella 2 minuti per lato.;Servi con il miele.
crepes-ricotta-marmellata|Crêpes con ricotta e marmellata|c|20|2|farina:40,uova:55,latte:100,ricotta:50,marmellata:20|Sbatti farina, uova e latte.;Cuoci le crêpes in padella antiaderente.;Farciscile con ricotta e marmellata.
omelette-prosciutto|Omelette al prosciutto con pane|c|10|1|uova:110,prosciutto:30,pane:50|Sbatti le uova.;Cuocile in padella e farciscile con il prosciutto.;Servi con il pane tostato.
latte-avena-cacao|Latte con avena, cacao e banana|c|3|1|latte:200,avena:50,cacao:5,banana:80|Scalda il latte.;Unisci avena e cacao e mescola.;Servi con la banana a pezzi.
yogurt-biscotti-kiwi|Yogurt, biscotti e kiwi|c|3|1|yogurt:170,biscotti:30,kiwi:100|Versa lo yogurt in una ciotola.;Aggiungi i biscotti sbriciolati e il kiwi a pezzetti.
skyr-avena-frutti|Skyr, avena e frutti di bosco|c|3|1|skyr:150,avena:30,frutti:80,miele:5|Metti lo skyr in una ciotola.;Aggiungi avena, frutti di bosco e miele.
pane-stracchino-salmone|Pane, stracchino e salmone affumicato|c|5|1|pane:60,stracchino:40,salmoneaf:40|Tosta il pane.;Spalma lo stracchino e aggiungi il salmone.
budino-pro-avena-banana|Budino proteico con avena e banana|c|3|1|budinopro:200,avena:30,banana:80|Versa il budino in una ciotola.;Aggiungi avena e banana a rondelle.
toast-prosciutto-scamorza|Toast prosciutto e scamorza|c|8|1|pane:70,prosciutto:40,scamorza:30,arancia:150|Farcisci il pane con prosciutto e scamorza.;Scalda in padella fino a far sciogliere il formaggio.;Servi con l'arancia.
latte-panettone|Latte e panettone|c|3|1|latte:200,panettone:50|Scalda il latte.;Servi con una fetta di panettone.
yogurt-noci|Yogurt greco e noci|s|2|1|yogurt:150,noci:12|Versa lo yogurt in una coppetta.;Aggiungi le noci spezzate.
pane-prosciutto|Pane e prosciutto cotto|s|3|1|pane:50,prosciutto:40|Farcisci il pane con il prosciutto.
tartine-tonno|Tartine tonno e pomodoro|s|5|1|pane:50,tonno:50,pomodoro:60|Tosta il pane.;Aggiungi tonno e pomodoro a fettine.
ricotta-miele-noci|Ricotta, miele e noci|s|2|1|ricotta:100,miele:8,noci:8|Metti la ricotta in una coppetta.;Completa con miele e noci.
uovo-sodo-pomodorini|Uovo sodo e pomodorini|s|10|1|uova:110,pomodoro:100,pane:30|Rassoda le uova per 9 minuti.;Servi con pomodorini e pane.
mandorle-cioccolato|Mandorle e cioccolato fondente|s|1|1|mandorle:20,cioccolato:12|Servi le mandorle con il cioccolato a quadretti.
fiocchi-carote-cetrioli|Fiocchi di latte con carote e cetrioli|s|5|1|fiocchi:120,carote:80,cetrioli:80|Taglia carote e cetrioli a bastoncini.;Servi con i fiocchi di latte.
pane-hummus-cetrioli|Pane e hummus con cetrioli|s|5|1|pane:40,hummus:40,cetrioli:80|Spalma l'hummus sul pane.;Aggiungi i cetrioli a fette.
pane-avocado|Pane e avocado|s|5|1|pane:50,avocado:50,limone:10|Tosta il pane.;Schiaccia l'avocado con il limone e spalmalo.
yogurt-biscotti-cioccolato|Yogurt greco con biscotti e cioccolato|x|3|1|yogurt:125,biscotti:20,cioccolato:8|Versa lo yogurt in una coppetta.;Aggiungi i biscotti sbriciolati e il cioccolato a scaglie.
cremino-ricotta-cacao|Crema di ricotta, cacao e biscotti|x|8|1|ricotta:100,cacao:4,zucchero:8,biscotti:15|Lavora la ricotta con cacao e zucchero.;Servi con i biscotti sbriciolati.
cheesecake-vasetto|Cheesecake al vasetto|x|10|2|ricotta:80,biscotti:25,marmellata:20|Sbriciola i biscotti sul fondo di un bicchiere.;Aggiungi la ricotta lavorata.;Completa con la marmellata e raffredda.
semifreddo-yogurt|Semifreddo di yogurt e cioccolato|x|10|2|yogurt:150,cioccolato:10,miele:10|Mescola lo yogurt con il miele e il cioccolato a pezzetti.;Versa in una coppetta e lascia in freezer 3 ore.
torta-yogurt|Torta allo yogurt|x|50|3|yogurt:60,farina:35,uova:25,zucchero:15,olio:5|Sbatti uova e zucchero, unisci yogurt, olio e farina con un cucchiaino di lievito.;Versa in uno stampo e cuoci in forno a 180 °C per 35 minuti.
muffin-cacao|Muffin al cacao|x|35|2|farina:30,cacao:6,uova:25,zucchero:15,latte:30,olio:5|Sbatti uova e zucchero e unisci latte e olio.;Aggiungi farina, cacao e un cucchiaino di lievito.;Versa negli stampini e cuoci in forno a 180 °C per 20 minuti.
brownie-light|Brownie light|x|35|2|cioccolato:20,farina:20,uova:25,zucchero:15|Sciogli il cioccolato.;Mescola con uova, zucchero e farina.;Versa nello stampo e cuoci in forno a 180 °C per 15 minuti.
crepes-ricotta-miele|Crêpes con ricotta e miele|x|25|2|farina:30,uova:25,latte:60,ricotta:50,miele:8|Sbatti farina, uova e latte.;Cuoci le crêpes in padella.;Farciscile con ricotta e miele.
biscotti-cacao-avena|Biscotti al cacao e avena|x|25|1|avena:35,cacao:5,miele:10,uova:20|Mescola avena, cacao, miele e uovo.;Forma i biscotti e cuoci in forno a 180 °C per 12 minuti.
panettone-yogurt|Panettone con yogurt|x|2|1|panettone:40,yogurt:100|Taglia il panettone a cubetti.;Servilo con lo yogurt.
cioccolata-calda-biscotti|Cioccolata calda con biscotti|x|10|1|latte:150,cacao:8,zucchero:10,maizena:6,biscotti:15|Mescola cacao, zucchero e maizena con un po' di latte freddo.;Scalda il resto del latte, unisci il composto e cuoci mescolando finché si addensa.;Servi con i biscotti.
latte-biscotti|Latte e biscotti|x|2|1|latte:200,biscotti:30|Scalda il latte.;Servi con i biscotti.
yogurt-granola-cioccolato|Yogurt con granola e cioccolato|x|3|1|yogurt:125,avena:20,cioccolato:8,miele:5|Versa lo yogurt in una coppetta.;Aggiungi avena, cioccolato a scaglie e miele.
tortino-cioccolato-microonde|Tortino al cioccolato al microonde|x|5|2|cioccolato:25,uova:30,zucchero:10,farina:10|Sciogli il cioccolato.;Mescola con uovo, zucchero e farina in una tazza.;Cuoci al microonde per 1 minuto.
tiramisu-skyr|Tiramisù proteico|x|10|2|skyr:150,savoiardi:20,cacao:4|Inzuppa i savoiardi nel caffè.;Alterna savoiardi e skyr.;Completa con il cacao.
cookie-proteico|Cookie proteico al microonde|x|5|1|proteine:20,avena:25,uova:30,cioccolato:10|Mescola proteine, avena, uovo e cioccolato a pezzetti.;Forma un disco e cuoci al microonde per 1 minuto.
budino-pro-biscotti|Budino proteico con biscotti|xs|2|1|budinopro:200,biscotti:15|Servi il budino proteico freddo.;Completa con i biscotti sbriciolati.
skyr-biscotti-cioccolato|Skyr con biscotti e cioccolato|xs|3|1|skyr:150,biscotti:20,cioccolato:8|Metti lo skyr in una coppetta.;Aggiungi biscotti e cioccolato a scaglie.
gelato-pro-cioccolato|Gelato proteico al cioccolato|x|2|1|gelatopro:100,cioccolato:8|Lascia ammorbidire il gelato 5 minuti.;Completa con il cioccolato a scaglie.
cioccolata-calda-soia|Cioccolata calda di soia|x|10|1|bevsoia:200,cacao:8,zucchero:10,maizena:6|Mescola cacao, zucchero e maizena con un po' di bevanda di soia fredda.;Scalda il resto, unisci il composto e cuoci mescolando finché si addensa.
muffin-vegani-cacao|Muffin vegani al cacao|x|35|2|farina:35,cacao:6,zucchero:15,bevsoia:50,olio:5|Mescola farina, cacao, zucchero e un cucchiaino di lievito.;Aggiungi bevanda di soia e olio.;Versa negli stampini e cuoci in forno a 180 °C per 20 minuti.
budino-riso-cacao|Budino di riso al cacao|xs|20|2|riso:30,bevriso:200,cacao:5,zucchero:10|Cuoci il riso nella bevanda di riso per 15 minuti mescolando.;Unisci cacao e zucchero e cuoci altri 3 minuti.;Versa in una coppetta e raffredda.
gallette-fondente|Gallette di riso e cioccolato fondente|xs|3|1|gallette:20,fondente85:15|Sciogli il cioccolato.;Spalmalo sulle gallette e lascia rapprendere.
gallette-marmellata|Gallette di riso con marmellata|xs|2|1|gallette:20,marmellata:25|Spalma la marmellata sulle gallette.
mousse-fondente|Mousse al cioccolato fondente|x|20|2|fondente85:25,uova:50,zucchero:8|Sciogli il cioccolato a bagnomaria.;Monta a neve gli albumi con lo zucchero.;Unisci i tuorli al cioccolato, incorpora gli albumi delicatamente e raffredda 2 ore.
biscotti-mandorle|Biscotti alle mandorle|x|25|2|mandorle:30,uova:25,zucchero:12|Trita le mandorle.;Mescola con albume e zucchero.;Forma i biscotti e cuoci in forno a 170 °C per 15 minuti.
palline-datteri-cacao|Palline di datteri e cacao|xs|10|1|datteri:40,cacao:5,mandorle:10|Frulla datteri, mandorle e cacao.;Forma delle palline e raffreddale in frigo.
brownie-banana-cacao|Brownie di banana e cacao|x|30|2|banana:100,uova:50,cacao:8,fondente85:10|Schiaccia la banana e mescola con uova e cacao.;Aggiungi il cioccolato a pezzetti.;Versa nello stampo e cuoci in forno a 180 °C per 20 minuti.
cioccolata-calda-riso|Cioccolata calda con bevanda di riso|x|10|1|bevriso:200,cacao:8,zucchero:10,maizena:6|Mescola cacao, zucchero e maizena con un po' di bevanda fredda.;Scalda il resto, unisci il composto e cuoci mescolando finché si addensa.
polenta-dolce-cacao|Polenta dolce al cacao|x|20|1|polenta:40,bevriso:150,cacao:5,miele:10|Cuoci la polenta nella bevanda di riso mescolando.;Unisci cacao e miele e servi calda.
pancake-banana-uova|Pancake di banana e uova|cx|15|1|banana:120,uova:55|Schiaccia la banana e mescolala all'uovo.;Cuoci piccoli pancake in padella antiaderente, 2 minuti per lato.
palline-cocco-cioccolato|Palline al cocco e cioccolato|x|10|1|cocco:20,fondente85:10,miele:8|Mescola il cocco con il miele.;Forma delle palline e immergile nel cioccolato sciolto.
yogurtsoia-cocco-miele|Yogurt di soia con cocco e miele|xs|2|1|yogurtsoia:150,cocco:10,miele:8|Versa lo yogurt in una coppetta.;Completa con cocco e miele.
mousse-avocado-cacao|Mousse di avocado e cacao|x|10|1|avocado:100,cacao:8,zucchero:10|Frulla avocado, cacao e zucchero fino a ottenere una crema.;Raffredda in frigo 30 minuti.
datteri-arachidi|Datteri ripieni di burro di arachidi|xs|5|1|datteri:40,burroarachidi:15|Apri i datteri e togli il nocciolo.;Riempili con il burro di arachidi.
datteri-mandorle|Datteri e mandorle|s|2|1|datteri:30,mandorle:15|Servi i datteri con le mandorle.
banana-burro-arachidi|Banana e burro di arachidi|s|3|1|banana:100,burroarachidi:15|Taglia la banana a rondelle.;Servi con il burro di arachidi.
uova-sode-cetrioli|Uova sode e cetrioli|s|10|1|uova:110,cetrioli:100|Rassoda le uova per 9 minuti.;Servi con i cetrioli a fette.
tonno-cetrioli-olive|Tonno, cetrioli e olive|s|3|1|tonno:60,cetrioli:100,olive:10|Taglia i cetrioli a fette.;Servi con tonno e olive.
gallette-hummus|Gallette di riso con hummus|s|3|1|gallette:20,hummus:40|Spalma l'hummus sulle gallette.
riso-latte-vaniglia|Riso al latte alla vaniglia|x|25|1|riso:35,latte:200,zucchero:10|Cuoci il riso nel latte a fuoco basso per 20 minuti mescolando.;Aggiungi lo zucchero e lascia raffreddare.
budino-riso-vaniglia|Budino di riso alla vaniglia|xs|25|1|riso:35,bevriso:200,zucchero:10|Cuoci il riso nella bevanda di riso a fuoco basso per 20 minuti mescolando.;Aggiungi lo zucchero e raffredda in una coppetta.
banana-forno-mandorle|Banana al forno con mandorle e miele|x|20|1|banana:130,mandorle:10,miele:8|Incidi la banana senza togliere la buccia.;Cuocila in forno a 180 °C per 15 minuti.;Aprila e completa con mandorle e miele.
pere-cotte-noci|Pere cotte con miele e noci|x|25|1|pera:170,miele:8,noci:8|Taglia le pere a metà e togli il torsolo.;Cuocile in forno a 180 °C per 20 minuti.;Completa con miele e noci tritate.
yogurtsoia-mandorle-miele|Yogurt di soia con mandorle e miele|xs|2|1|yogurtsoia:150,mandorle:10,miele:8|Versa lo yogurt in una coppetta.;Completa con mandorle e miele.
skyr-miele-mandorle|Skyr con miele e mandorle|xs|2|1|skyr:150,miele:8,mandorle:10|Versa lo skyr in una coppetta.;Completa con miele e mandorle.
biscotti-avena-banana-mandorle|Biscotti avena, banana e mandorle|x|25|1|avena:35,banana:80,mandorle:10|Schiaccia la banana e mescola con avena e mandorle tritate.;Forma i biscotti e cuoci in forno a 180 °C per 15 minuti.
polenta-dolce-miele|Polenta dolce al miele|x|20|1|polenta:40,bevriso:150,miele:12|Cuoci la polenta nella bevanda di riso mescolando.;Completa con il miele e servi calda.
gallette-arachidi-miele|Gallette di riso con burro di arachidi e miele|xs|3|1|gallette:20,burroarachidi:15,miele:5|Spalma il burro di arachidi sulle gallette.;Completa con un filo di miele.
pizza-surgelata|Pizza margherita (surgelata o da asporto) con insalata|d|15|1|pizzasurg:300,insalata:100,olio:5|Cuoci la pizza surgelata in forno come indicato sulla confezione (oppure prendila al forno o in pizzeria).;Servi con una bella insalata mista condita con un filo d'olio.
pizza-base-pronta|Pizza con base pronta, mozzarella e pomodoro|pd|25|1|basepizza:150,passata:80,mozzarella:80,olio:5,rucola:30|Stendi la base pronta su una teglia.;Spalma la passata, aggiungi la mozzarella a pezzetti e un filo d'olio.;Cuoci in forno a 220 °C per 12 minuti e completa con la rucola.
pizza-prosciutto-funghi|Pizza prosciutto cotto e funghi|d|25|1|basepizza:150,passata:70,mozzarella:70,prosciutto:40,funghi:80|Stendi la base pronta su una teglia.;Condisci con passata, mozzarella, prosciutto e funghi a fettine.;Cuoci in forno a 220 °C per 12 minuti.
pizza-tonno-cipolla|Pizza tonno e cipolla|d|25|1|basepizza:150,passata:70,mozzarella:60,tonno:60,cipolla:30|Stendi la base pronta su una teglia.;Condisci con passata, mozzarella, tonno sgocciolato e cipolla a fettine.;Cuoci in forno a 220 °C per 12 minuti.
pizza-bianca-bresaola|Pizza bianca con bresaola e rucola|pd|20|1|basepizza:150,stracchino:50,bresaola:40,rucola:30,olio:5|Stendi la base pronta e spalma lo stracchino.;Cuoci in forno a 220 °C per 10 minuti.;Completa a crudo con bresaola e rucola.
pizza-verdure|Pizza alle verdure grigliate|pd|30|1|basepizza:150,passata:70,mozzarella:60,zucchine:100,peperoni:80|Griglia o rosola zucchine e peperoni a fettine.;Stendi la base, condisci con passata, mozzarella e verdure.;Cuoci in forno a 220 °C per 12 minuti.
pizza-tortilla|Pizza veloce con tortilla|p|15|1|tortilla:120,passata:60,mozzarella:60,prosciutto:30,olive:10|Spalma la passata sulla tortilla e aggiungi mozzarella, prosciutto e olive.;Cuoci in forno a 220 °C per 8 minuti.
calzone-forno|Calzone al forno con prosciutto e mozzarella|d|35|2|basepizza:160,mozzarella:60,prosciutto:40,passata:50|Stendi la base e metti mozzarella, prosciutto e un poco di passata su una metà.;Chiudi a mezzaluna sigillando bene i bordi.;Cuoci in forno a 200 °C per 20 minuti.
amatriciana-light|Pasta all'amatriciana leggera|p|25|1|pasta:80,passata:120,prosciutto:30,cipolla:30,parmigiano:8,olio:5|Rosola la cipolla e il prosciutto a striscioline in poco olio.;Aggiungi la passata e cuoci 10 minuti.;Lessa la pasta, condiscila e completa col parmigiano.
pasta-puttanesca|Pasta alla puttanesca|p|20|1|pasta:80,passata:120,olive:20,tonno:50,olio:8|Scalda la passata con olio e le olive a rondelle.;Aggiungi il tonno sgocciolato.;Lessa la pasta e saltala nel sugo.
cacio-pepe-light|Pasta cacio e pepe leggera|p|15|1|pasta:80,parmigiano:20,ricotta:30,olio:3|Lessa la pasta al dente conservando un mestolo di acqua di cottura.;Crea una crema con parmigiano, ricotta, pepe e un po' di acqua di cottura.;Manteca la pasta con la crema fuori dal fuoco.
pasta-broccoli-feta|Pasta con broccoli e feta|p|25|1|pasta:80,broccoli:200,feta:40,olio:8|Lessa i broccoli e nella stessa acqua la pasta.;Schiaccia i broccoli in padella con olio.;Unisci la pasta e completa con la feta sbriciolata.
pasta-cavolfiore|Pasta e cavolfiore|d|30|1|pasta:60,cavolfiore:250,passata:50,parmigiano:10,olio:8|Lessa il cavolfiore a cimette.;Rosola con olio e passata e schiaccia in parte.;Cuoci la pasta nello stesso brodo e completa col parmigiano.
pasta-forno|Pasta al forno|d|55|2|pasta:80,passata:120,mozzarella:60,prosciutto:30,parmigiano:10,ricotta:40|Prepara un sugo semplice con la passata.;Lessa la pasta a metà cottura e mescolala con sugo, ricotta e prosciutto.;Copri con mozzarella e parmigiano e cuoci in forno a 200 °C per 25 minuti.
tortellini-brodo|Tortellini in brodo|d|20|1|tortellini:150,brodo:300,parmigiano:10|Porta a bollore il brodo.;Cuoci i tortellini per 3-4 minuti, come da confezione.;Servi con il parmigiano.
tortellini-pomodoro|Tortellini al pomodoro e basilico|p|15|1|tortellini:150,passata:120,parmigiano:8,olio:5,insalata:60|Scalda la passata con olio e basilico.;Lessa i tortellini come da confezione.;Condisci e servi con l'insalata.
gnocchi-sorrentina|Gnocchi alla sorrentina|d|35|1|gnocchi:200,passata:120,mozzarella:60,parmigiano:8|Scalda la passata.;Lessa gli gnocchi finché salgono a galla e condiscili con il sugo.;Copri con mozzarella e parmigiano e gratina in forno 10 minuti.
lasagne-ragu|Lasagne al ragù|d|90|3|farina:60,uova:40,macinato:80,passata:150,mozzarella:30,parmigiano:15,latte:80,olio:5|Prepara la sfoglia con farina e uova.;Cuoci un ragù leggero con carne e passata.;Alterna sfoglia, ragù, besciamella leggera di latte e formaggi.;Cuoci in forno a 180 °C per 30 minuti.
risotto-radicchio|Risotto al radicchio|d|35|2|riso:80,radicchio:150,cipolla:30,brodo:250,parmigiano:15,olio:8|Soffriggi la cipolla e il radicchio a striscioline.;Tosta il riso e cuoci con il brodo.;Manteca con parmigiano.
risotto-zucchine-gamberi|Risotto zucchine e gamberi|d|35|2|riso:75,zucchine:150,gamberi:120,brodo:250,cipolla:30,olio:8|Rosola la cipolla e le zucchine a dadini.;Tosta il riso e cuoci con il brodo.;Aggiungi i gamberi negli ultimi 4 minuti.
polpettone-patate|Polpettone di manzo al forno con patate|d|60|2|macinato:140,uova:30,pangrattato:20,parmigiano:10,patate:200,olio:8|Impasta carne, uovo, pangrattato e parmigiano.;Forma il polpettone e mettilo in teglia con le patate a cubetti.;Cuoci in forno a 190 °C per 45 minuti.
kebab-pollo|Kebab di pollo in piadina|p|20|1|piadina:90,pollo:120,yogurt:40,cetrioli:50,pomodoro:60,insalata:30|Marina il pollo a strisce con yogurt e un pizzico di curry.;Cuocilo in padella.;Scalda la piadina e farciscila con pollo, verdure e salsa allo yogurt.
quesadilla-pollo|Quesadilla di pollo e peperoni|p|20|1|tortilla:120,pollo:100,peperoni:80,mozzarella:40|Rosola pollo e peperoni a striscioline.;Farcisci metà tortilla con pollo, peperoni e mozzarella e chiudila.;Scalda in padella 3 minuti per lato.
quesadilla-fagioli|Quesadilla fagioli, mais e scamorza|pd|15|1|tortilla:120,borlotti:100,mais:40,scamorza:40,avocado:40|Schiaccia leggermente i fagioli e mescola con il mais.;Farcisci la tortilla con fagioli e scamorza e chiudila.;Scalda in padella 3 minuti per lato e servi con avocado.
chili-manzo|Chili di manzo e fagioli con riso|d|45|2|macinato:100,borlotti:100,passata:120,mais:30,riso:60,cipolla:30,olio:5|Rosola cipolla e carne.;Aggiungi passata, fagioli e mais e cuoci 25 minuti.;Servi con il riso lessato.
tacos-tacchino|Tacos di tacchino e verdure|d|25|1|tortilla:120,macinatotacchino:120,peperoni:80,insalata:30,yogurt:40,avocado:30|Rosola il macinato con i peperoni a strisce.;Scalda le tortillas.;Farciscile con carne, insalata, avocado e yogurt.
spiedini-pollo-verdure|Spiedini di pollo e verdure|d|30|1|pollo:150,peperoni:100,zucchine:100,cipolla:30,pane:60,olio:8|Taglia pollo e verdure a pezzi e infilzali negli spiedini.;Cuoci in padella o in forno a 200 °C per 20 minuti, girando.;Servi con il pane.
pollo-funghi|Pollo ai funghi|d|30|1|pollo:150,funghi:200,cipolla:30,olio:8,pane:60|Rosola il pollo a bocconi con la cipolla.;Aggiungi i funghi e cuoci 15 minuti.;Servi con il pane.
manzo-brasato-polenta|Manzo brasato con polenta|d|120|3|manzo:140,polenta:60,carote:50,cipolla:30,sedano:30,passata:60,olio:8|Rosola la carne e le verdure tritate.;Aggiungi la passata e acqua e cuoci a fuoco basso per 90 minuti.;Servi con la polenta.
salmone-soia-riso|Salmone alla soia con riso e broccoli|d|25|1|salmone:130,riso:70,broccoli:150,salsasoia:10,sesamo:5|Lessa il riso e i broccoli.;Cuoci il salmone in padella e sfuma con la salsa di soia.;Servi con il sesamo.
gamberi-zucchine|Gamberi e zucchine in padella|d|20|1|gamberi:160,zucchine:200,olio:8,pane:70|Rosola le zucchine a rondelle con olio.;Aggiungi i gamberi e cuoci 4 minuti.;Servi con il pane.
burger-lenticchie|Burger di lenticchie con patate al forno|d|40|2|lenticchie:180,avena:20,carote:40,patate:200,insalata:50,olio:8|Frulla lenticchie, carote e avena.;Forma i burger e cuocili in padella 5 minuti per lato.;Servi con patate al forno e insalata.
dal-lenticchie-spinaci|Dal di lenticchie e spinaci con riso|d|30|1|lenticchie:180,spinaci:150,riso:60,passata:60,curry:4,cipolla:30,olio:8|Soffriggi la cipolla con il curry.;Aggiungi lenticchie, spinaci e passata e cuoci 15 minuti.;Servi con il riso lessato.
tofu-curry-verdure|Tofu al curry con verdure e riso|d|30|1|tofu:140,riso:60,peperoni:100,zucchine:100,curry:4,passata:50,olio:6|Lessa il riso.;Rosola il tofu a cubetti con le verdure.;Aggiungi curry e passata e cuoci 10 minuti.
tofu-strapazzato|Tofu strapazzato con pomodorini e pane|pd|15|1|tofu:150,pomodoro:100,pane:60,curry:2,olio:5|Sbriciola il tofu in padella con olio e curry.;Aggiungi i pomodorini e cuoci 5 minuti.;Servi con il pane tostato.
buddha-bowl|Buddha bowl di ceci, avocado e verdure|pd|25|1|riso:60,ceci:100,avocado:50,carote:60,cappuccio:60,hummus:30|Cuoci il riso.;Taglia carote e cavolo cappuccio a striscioline.;Componi la ciotola con riso, ceci, verdure, avocado e hummus.
vellutata-broccoli-uovo|Vellutata di broccoli e patate con uovo|d|30|1|broccoli:250,patate:100,uova:55,parmigiano:10,pane:50|Lessa broccoli e patate e frulla con un po' di acqua di cottura.;Rassoda l'uovo per 9 minuti.;Servi la vellutata con uovo, parmigiano e pane tostato.
frittata-pasta|Frittata di pasta e zucchine|d|20|1|pasta:60,uova:110,parmigiano:12,zucchine:100,olio:6|Lessa la pasta e rosola le zucchine.;Unisci le uova sbattute con il parmigiano.;Cuoci in padella coperto 5 minuti per lato.
sformato-patate-spinaci|Sformato di patate e spinaci|d|50|2|patate:200,spinaci:150,uova:40,parmigiano:15,prosciutto:30,olio:5|Lessa e schiaccia le patate; appassisci gli spinaci.;Mescola con uovo, parmigiano e prosciutto a dadini.;Versa in teglia e cuoci in forno a 190 °C per 30 minuti.
french-toast|French toast al forno con banana|c|15|1|pane:70,uova:55,latte:60,miele:8,banana:80|Sbatti uovo e latte e immergi il pane.;Cuoci in padella antiaderente 2 minuti per lato.;Servi con banana e miele.
mela-burro-arachidi|Mela e burro di arachidi|s|2|1|mela:150,burroarachidi:15|Taglia la mela a spicchi.;Servi con il burro di arachidi.
yogurt-mela-avena|Yogurt, mela e avena|s|3|1|yogurt:150,mela:120,avena:15|Taglia la mela a cubetti.;Uniscila allo yogurt e completa con l'avena.
gallette-avocado-tonno|Gallette con avocado e tonno|s|5|1|gallette:20,avocado:40,tonno:30|Schiaccia l'avocado e spalmalo sulle gallette.;Completa con il tonno.
crumble-mele|Crumble di mele|x|35|2|mela:150,avena:25,miele:10,noci:8|Taglia le mele a pezzetti e disponile in una pirofila.;Mescola avena, miele e noci tritate e sbriciola sopra.;Cuoci in forno a 180 °C per 25 minuti.
torta-carote-mandorle|Torta di carote e mandorle|x|50|3|carote:60,mandorle:25,uova:25,zucchero:15,farina:15|Frulla le carote con le mandorle.;Sbatti uova e zucchero, unisci il composto e la farina con un cucchiaino di lievito.;Cuoci in forno a 180 °C per 35 minuti.
n-porridge-pera-mandorle|Porridge pera e mandorle|c|10|1|avena:50,latte:200,pera:120,mandorle:10|Cuoci l'avena nel latte per 5 minuti mescolando.;Aggiungi la pera a cubetti e le mandorle.
n-porridge-soia-frutti|Porridge di soia e frutti di bosco|c|10|1|avena:50,bevsoia:200,frutti:80,semi:8|Cuoci l'avena nella bevanda di soia per 5 minuti mescolando.;Completa con i frutti di bosco e i semi.
n-overnight-yogurt-mela|Overnight oats con yogurt e mela|c|5|1|avena:45,yogurt:100,latte:100,mela:100,noci:8|La sera prima mescola avena, yogurt e latte in un barattolo e lascia in frigo.;Al mattino completa con la mela a cubetti e le noci.
n-pane-ricotta-pera|Pane, ricotta e pera|c|5|1|pane:60,ricotta:60,pera:120,miele:8|Tosta il pane e spalma la ricotta.;Completa con la pera a fettine e il miele.
n-toast-avocado-salmone|Toast con avocado e salmone affumicato|c|8|1|pane:60,avocado:50,salmoneaf:40|Tosta il pane.;Schiaccia l'avocado e spalmalo sul pane.;Completa con il salmone.
n-uova-strapazzate-pomodorini|Uova strapazzate con pomodorini e pane|c|10|1|uova:110,pomodoro:80,pane:60,olio:3|Strapazza le uova in padella con poco olio.;Servi con i pomodorini e il pane tostato.
n-yogurt-cachi-noci|Yogurt con cachi e noci|c|3|1|yogurt:170,cachi:120,noci:10|Versa lo yogurt in una ciotola.;Aggiungi il cachi a cucchiaiate e le noci spezzate.
n-fette-ricotta-marmellata|Fette biscottate, ricotta e marmellata|c|5|1|fette:40,ricotta:60,marmellata:20,kiwi:100|Spalma ricotta e marmellata sulle fette biscottate.;Servi con il kiwi.
n-pancake-avena-yogurt|Pancake di avena e yogurt|c|15|1|avena:50,yogurt:80,uova:55,miele:8|Frulla avena, yogurt e uovo.;Cuoci piccoli pancake in padella antiaderente, 2 minuti per lato.;Servi con il miele.
n-smoothie-bowl-banana-spinaci|Smoothie bowl banana e spinaci|c|8|1|banana:100,spinaci:40,yogurt:120,avena:25,semi:8|Frulla banana, spinaci e yogurt.;Versa in una ciotola e completa con avena e semi.
n-latte-fette-banana|Latte, fette biscottate e banana|c|5|1|latte:200,fette:40,banana:100,miele:5|Scalda il latte.;Servi con le fette biscottate, il miele e la banana.
n-skyr-pesca-avena|Skyr, pesca e avena|c|3|1|skyr:150,pesca:120,avena:30,mandorle:8|Metti lo skyr in una ciotola.;Aggiungi la pesca a cubetti, l'avena e le mandorle.
n-bevsoia-avena-cacao|Bevanda di soia, avena e cacao|c|5|1|bevsoia:200,avena:50,cacao:5,banana:80|Scalda la bevanda di soia con il cacao.;Unisci l'avena e servi con la banana.
n-pane-hummus-uovo|Pane, hummus e uovo|c|10|1|pane:60,hummus:30,uova:55,pomodoro:60|Rassoda l'uovo per 9 minuti.;Tosta il pane e spalma l'hummus.;Completa con uovo e pomodoro a fettine.
n-crepes-banana|Crêpes alla banana|c|20|2|farina:40,uova:55,latte:100,banana:100,cioccolato:8|Sbatti farina, uova e latte.;Cuoci le crêpes in padella antiaderente.;Farciscile con la banana e il cioccolato a scaglie.
n-muffin-avena-mela|Muffin avena e mela|c|30|2|avena:40,uova:30,mela:100,yogurt:40,miele:8|Mescola avena, uovo, yogurt e miele con la mela a cubetti.;Versa negli stampini e cuoci in forno a 180 °C per 20 minuti.
n-pane-ricotta-prosciutto|Pane, ricotta e prosciutto cotto|c|5|1|pane:60,ricotta:50,prosciutto:30,pomodoro:60|Tosta il pane e spalma la ricotta.;Completa con prosciutto e pomodoro.
n-yogurtsoia-avena-banana|Yogurt di soia, avena e banana|c|3|1|yogurtsoia:200,avena:35,banana:100,semi:8|Versa lo yogurt in una ciotola.;Aggiungi avena, banana a rondelle e semi.
n-porridge-uvetta-noci|Porridge con uvetta e noci|c|10|1|avena:50,latte:200,uvetta:15,noci:10|Cuoci l'avena nel latte per 5 minuti.;Completa con uvetta e noci.
n-toast-ricotta-marmellata|Toast dolce con ricotta e marmellata|c|5|1|pane:60,ricotta:50,marmellata:20,mela:100|Tosta il pane.;Spalma ricotta e marmellata.;Servi con la mela.
n-pane-arachidi-mela|Pane, burro di arachidi e mela|c|5|1|pane:60,burroarachidi:15,mela:120,latte:150|Tosta il pane e spalma il burro di arachidi.;Servi con la mela a fettine e il latte.
n-frittata-dolce-banana|Frittata dolce alla banana|c|10|1|uova:110,banana:100,avena:20,cacao:3|Schiaccia la banana e mescola con uova, avena e cacao.;Cuoci in padella antiaderente 3 minuti per lato.
n-skyr-bowl-kiwi|Skyr bowl con kiwi e semi|c|3|1|skyr:150,kiwi:100,semi:10,avena:25|Metti lo skyr in una ciotola.;Aggiungi kiwi a pezzetti, avena e semi.
n-pane-fiocchi-pomodoro|Pane, fiocchi di latte e pomodoro|c|5|1|pane:60,fiocchi:100,pomodoro:80,olio:3|Tosta il pane.;Completa con fiocchi di latte, pomodoro a fettine e un filo d'olio.
n-latte-gallette-marmellata|Latte e gallette con marmellata|c|3|1|latte:200,gallette:30,marmellata:20|Scalda il latte.;Spalma la marmellata sulle gallette e servi.
n-melone-crudo|Melone e prosciutto crudo|s|3|1|melone:200,prosciuttocrudo:30|Taglia il melone a spicchi.;Servi con il prosciutto crudo.
n-uva-noci|Uva e noci|s|2|1|uva:120,noci:12|Lava l'uva e servila con le noci.
n-cachi-yogurt|Cachi e yogurt|s|3|1|cachi:150,yogurt:100|Servi il cachi a cucchiaiate con lo yogurt.
n-pera-grana|Pera e scaglie di grana|s|3|1|pera:150,parmigiano:20|Taglia la pera a spicchi.;Servi con le scaglie di parmigiano.
n-carote-salsa-yogurt|Carote con salsa allo yogurt|s|5|1|carote:150,yogurt:60,limone:5|Taglia le carote a bastoncini.;Mescola yogurt e limone per la salsa.
n-sedano-arachidi|Sedano e burro di arachidi|s|3|1|sedano:120,burroarachidi:15|Taglia il sedano a bastoncini.;Servi con il burro di arachidi.
n-pomodorini-mozzarella|Pomodorini e mozzarella|s|3|1|pomodoro:120,mozzarella:50,olio:3|Taglia pomodorini e mozzarella.;Condisci con un filo d'olio.
n-bresaola-fiocchi|Bresaola e fiocchi di latte|s|3|1|bresaola:40,fiocchi:80,cetrioli:80|Servi la bresaola con i fiocchi di latte e i cetrioli a fette.
n-edamame|Edamame al vapore|s|8|1|edamame:120,salsasoia:3|Cuoci gli edamame in acqua bollente per 5 minuti.;Scolali e condisci con la salsa di soia.
n-ceci-croccanti|Ceci croccanti al forno|s|25|1|ceci:120,olio:4|Asciuga bene i ceci e condiscili con olio e spezie.;Cuoci in forno a 200 °C per 20 minuti.
n-gallette-ricotta-miele|Gallette con ricotta e miele|s|3|1|gallette:20,ricotta:60,miele:5|Spalma la ricotta sulle gallette.;Completa con un filo di miele.
n-mela-skyr|Mela e skyr|s|3|1|mela:120,skyr:120|Taglia la mela a cubetti.;Servila con lo skyr.
n-banana-yogurt-semi|Banana, yogurt e semi|s|3|1|banana:100,yogurt:100,semi:8|Taglia la banana a rondelle.;Uniscila allo yogurt e completa con i semi.
n-frutta-secca-uvetta|Mix di frutta secca e uvetta|s|1|1|mandorle:10,noci:10,uvetta:15|Mescola mandorle, noci e uvetta e servi.
n-kiwi-ricotta|Kiwi e ricotta|s|3|1|kiwi:160,ricotta:60|Sbuccia i kiwi e servili con la ricotta.
n-peperoni-hummus|Peperoni crudi e hummus|s|5|1|peperoni:150,hummus:40|Taglia i peperoni a strisce.;Servi con l'hummus.
n-tonno-gallette|Tonno e gallette di riso|s|3|1|tonno:50,gallette:20,cetrioli:60|Servi il tonno sgocciolato sulle gallette con i cetrioli a fette.
n-crostino-ricotta-pomodoro|Crostino ricotta e pomodoro|s|5|1|pane:40,ricotta:50,pomodoro:60|Tosta il pane.;Spalma la ricotta e aggiungi il pomodoro a fettine.
n-finocchi-grana|Finocchi crudi e grana|s|5|1|finocchi:150,parmigiano:15,limone:5|Affetta i finocchi sottili.;Condisci con limone e scaglie di grana.
n-arancia-mandorle|Arancia e mandorle|s|2|1|arancia:200,mandorle:12|Sbuccia l'arancia e servi con le mandorle.
n-budino-pro-kiwi|Budino proteico e kiwi|s|2|1|budinopro:200,kiwi:80|Servi il budino freddo con il kiwi a pezzetti.
n-skyr-uvetta-noci|Skyr, uvetta e noci|s|2|1|skyr:150,uvetta:12,noci:8|Metti lo skyr in una coppetta.;Completa con uvetta e noci.
n-pane-avocado-pomodoro|Pane, avocado e pomodoro|s|5|1|pane:40,avocado:40,pomodoro:60|Tosta il pane.;Schiaccia l'avocado, spalmalo e aggiungi il pomodoro.
n-cetrioli-feta|Cetrioli e feta|s|4|1|cetrioli:150,feta:40,olive:8|Taglia i cetrioli a cubetti.;Aggiungi feta e olive.
n-pesca-ricotta|Pesca e ricotta|s|3|1|pesca:150,ricotta:60|Taglia la pesca a spicchi.;Servi con la ricotta.
n-tiramisu-mascarpone-light|Tiramisù light al mascarpone|x|25|2|savoiardi:25,mascarpone:30,yogurt:60,cacao:4,zucchero:5|Lavora mascarpone, yogurt e zucchero.;Inzuppa i savoiardi nel caffè.;Alterna savoiardi e crema e completa con il cacao.
n-panna-cotta-yogurt|Panna cotta allo yogurt|x|15|2|yogurt:120,latte:60,zucchero:10,frutti:50|Scalda il latte con lo zucchero e un foglio di colla di pesce ammollato.;Unisci lo yogurt e versa negli stampini.;Raffredda 4 ore e servi con i frutti di bosco.
n-crema-pasticcera-frutti|Crema pasticcera leggera con frutti|x|15|2|latte:150,uova:25,zucchero:12,maizena:10,frutti:60|Sbatti uovo, zucchero e maizena.;Unisci il latte caldo e cuoci mescolando finché si addensa.;Servi con i frutti di bosco.
n-clafoutis-pere|Clafoutis alle pere|x|40|2|pera:150,uova:40,latte:60,farina:20,zucchero:12|Sbatti uova, latte, farina e zucchero.;Disponi le pere a fettine in una teglia e versa la pastella.;Cuoci in forno a 180 °C per 30 minuti.
n-torta-banana-avena|Torta banana e avena|x|40|2|banana:120,avena:40,uova:30,miele:10,noci:8|Schiaccia la banana e mescola con uova, avena e miele.;Aggiungi le noci e versa in uno stampo.;Cuoci in forno a 180 °C per 30 minuti.
n-torta-ricotta-cacao|Torta ricotta e cacao|x|50|3|ricotta:100,uova:40,cacao:8,zucchero:15,farina:15|Lavora la ricotta con zucchero, uova e cacao.;Unisci la farina.;Cuoci in forno a 170 °C per 35 minuti.
n-biscotti-yogurt-limone|Biscotti allo yogurt e limone|x|25|2|farina:35,yogurt:30,zucchero:12,limone:10,olio:5|Mescola tutti gli ingredienti con la scorza di limone.;Forma i biscotti e cuoci in forno a 180 °C per 12 minuti.
n-pere-cioccolato|Pere al cioccolato|x|20|1|pera:170,cioccolato:15|Cuoci le pere a pezzi in poca acqua per 10 minuti.;Servi con il cioccolato fuso.
n-mele-ricotta-forno|Mele al forno con ricotta|x|30|1|mela:170,ricotta:50,miele:8,uvetta:10|Svuota le mele e riempile con ricotta, uvetta e miele.;Cuoci in forno a 180 °C per 25 minuti.
n-gelato-yogurt-frutti|Gelato di yogurt e frutti di bosco|x|5|1|yogurt:120,frutti:100,miele:8|Frulla yogurt, frutti di bosco congelati e miele.;Servi subito.
n-sorbetto-fragole|Sorbetto veloce alle fragole|x|5|1|fragole:150,banana:60|Congela fragole e banana.;Frulla fino a ottenere una crema.
n-budino-vaniglia|Budino alla vaniglia|x|15|2|latte:150,maizena:12,zucchero:15,uova:20|Sbatti uovo, zucchero e maizena.;Unisci il latte caldo e cuoci mescolando finché si addensa.;Versa in una coppetta e raffredda.
n-ciambellone|Ciambellone allo yogurt|x|50|3|farina:40,yogurt:50,uova:25,zucchero:15,olio:5|Sbatti uova e zucchero, unisci yogurt, olio e farina con un cucchiaino di lievito.;Cuoci in forno a 180 °C per 35 minuti.
n-biscotti-cocco-miele|Biscotti al cocco e miele|x|20|1|cocco:15,avena:20,miele:10,uova:20|Mescola tutti gli ingredienti.;Forma i biscotti e cuoci in forno a 180 °C per 12 minuti.
n-semifreddo-ricotta-cacao|Semifreddo di ricotta e cacao|x|10|2|ricotta:100,cacao:5,miele:10,fondente85:8|Lavora la ricotta con cacao e miele.;Aggiungi il cioccolato a pezzetti e lascia in freezer 3 ore.
n-macedonia-yogurt|Macedonia con yogurt|x|10|1|mela:80,pera:80,kiwi:60,arancia:80,yogurt:80|Taglia la frutta a pezzetti.;Servi con lo yogurt.
n-mousse-mascarpone-frutti|Mousse di mascarpone e frutti di bosco|x|10|1|mascarpone:40,yogurt:80,frutti:80,miele:6|Lavora mascarpone, yogurt e miele.;Servi con i frutti di bosco.
n-torta-cioccolato-mandorle|Torta al cioccolato e mandorle|x|45|3|fondente85:20,mandorle:25,uova:30,zucchero:15|Sciogli il cioccolato.;Mescola con mandorle tritate, tuorli e zucchero.;Incorpora gli albumi montati e cuoci in forno a 170 °C per 30 minuti.
n-pancake-ricotta-frutti|Pancake di ricotta e frutti di bosco|x|20|2|ricotta:80,uova:55,farina:25,frutti:60|Mescola ricotta, uova e farina.;Cuoci piccoli pancake in padella 2 minuti per lato.;Servi con i frutti di bosco.
n-biscotti-mandorle-croccanti|Biscotti alle mandorle croccanti|x|35|2|farina:25,mandorle:20,uova:20,zucchero:12|Mescola tutti gli ingredienti e forma un filoncino.;Cuoci in forno a 180 °C per 20 minuti, taglia a fette e tosta altri 10 minuti.
n-yogurt-cacao-datteri|Yogurt cacao e datteri|xs|3|1|yogurt:150,cacao:4,datteri:25|Mescola lo yogurt con il cacao.;Completa con i datteri a pezzetti.
n-fragole-limone|Fragole al limone|x|5|1|fragole:200,limone:10,zucchero:5|Taglia le fragole.;Condisci con succo di limone e zucchero e lascia riposare 10 minuti.
n-pesche-forno-mandorle|Pesche al forno con mandorle|x|25|1|pesca:170,mandorle:12,miele:8|Taglia le pesche a metà e togli il nocciolo.;Completa con mandorle e miele.;Cuoci in forno a 180 °C per 20 minuti.
n-mousse-cachi-yogurt|Mousse di cachi e yogurt|x|10|1|cachi:150,yogurt:80,cacao:3|Frulla il cachi con lo yogurt.;Servi con una spolverata di cacao.
n-torta-pera-cioccolato|Torta pera e cioccolato|x|50|3|pera:100,fondente85:15,farina:30,uova:25,zucchero:12|Sbatti uova e zucchero, unisci la farina con un cucchiaino di lievito.;Aggiungi pera a cubetti e cioccolato a pezzetti.;Cuoci in forno a 180 °C per 35 minuti.
n-biscotto-proteico-cacao|Biscotto proteico al cacao|xs|20|1|proteine:15,avena:20,cacao:4,banana:50|Schiaccia la banana e mescola con gli altri ingredienti.;Forma un biscotto e cuoci in forno a 180 °C per 12 minuti.
n-frozen-yogurt-fragole|Frozen yogurt alle fragole|x|5|1|yogurt:150,fragole:100,miele:8|Congela le fragole.;Frulla con yogurt e miele.
n-crema-ricotta-limone|Crema di ricotta al limone|x|8|1|ricotta:100,limone:10,miele:10,biscotti:15|Lavora la ricotta con limone e miele.;Servi con i biscotti sbriciolati.
n-banana-split-light|Banana split light|x|8|1|banana:120,yogurt:60,cioccolato:10,mandorle:6|Taglia la banana per il lungo.;Completa con yogurt, cioccolato fuso e mandorle.
n-budino-pro-cacao-banana|Budino proteico al cacao con banana|xs|3|1|budinopro:200,cacao:3,banana:60|Spolvera il budino con il cacao.;Servi con la banana a rondelle.
n-crumble-pesche|Crumble di pesche|x|30|2|pesca:150,avena:25,miele:10,mandorle:8|Taglia le pesche a pezzetti in una pirofila.;Mescola avena, miele e mandorle e sbriciola sopra.;Cuoci in forno a 180 °C per 20 minuti.
n-insalata-quinoa-ceci|Insalata di quinoa, ceci e verdure|pd|25|1|quinoa:70,ceci:100,pomodoro:100,cetrioli:80,olio:8,feta:30|Lessa la quinoa per 12 minuti e lasciala raffreddare.;Mescola con ceci, pomodori e cetrioli a cubetti.;Completa con feta e olio.
n-bowl-quinoa-salmone-avocado|Bowl di quinoa, salmone e avocado|pd|25|1|quinoa:70,salmone:100,avocado:50,cetrioli:60,limone:10|Lessa la quinoa.;Cuoci il salmone in padella 4 minuti per lato.;Componi la ciotola con avocado, cetrioli e limone.
n-quinoa-pollo-zucchine|Quinoa con pollo e zucchine|pd|25|1|quinoa:70,pollo:110,zucchine:150,olio:8|Lessa la quinoa.;Rosola il pollo a bocconcini con le zucchine a rondelle.;Unisci la quinoa e condisci.
n-insalata-patate-fagiolini-tonno|Insalata di patate, fagiolini e tonno|p|25|1|patate:200,fagiolini:120,tonno:70,olive:10,olio:8|Lessa patate e fagiolini.;Taglia a pezzi e unisci tonno e olive.;Condisci con olio.
n-insalata-orzo-feta|Insalata d'orzo, feta e cetrioli|p|30|1|orzo:70,feta:40,cetrioli:80,pomodoro:100,olive:10,olio:8|Lessa l'orzo e lascialo raffreddare.;Unisci cetrioli, pomodori, feta e olive.;Condisci con olio.
n-insalata-riso-prosciutto-piselli|Insalata di riso con prosciutto e piselli|p|25|1|riso:75,prosciutto:50,piselli:60,carote:40,mais:30,olio:8|Lessa il riso e raffreddalo.;Aggiungi piselli lessati, carote a cubetti, mais e prosciutto.;Condisci con olio.
n-pasta-fredda-pesto-mozzarella|Pasta fredda con pesto, pomodorini e mozzarella|p|20|1|pasta:80,pesto:20,pomodoro:100,mozzarella:50|Lessa la pasta e raffreddala sotto l'acqua.;Condisci con pesto, pomodorini e mozzarella a cubetti.
n-couscous-pollo-peperoni|Couscous freddo con pollo e peperoni|p|20|1|couscous:70,pollo:100,peperoni:100,cetrioli:60,olio:8|Idrata il couscous con acqua calda.;Cuoci il pollo a bocconcini e i peperoni in padella.;Mescola tutto e condisci con olio.
n-insalata-lenticchie-uova|Insalata di lenticchie e uova sode|p|15|1|lenticchie:170,uova:55,carote:50,pomodoro:80,olio:8,pane:50|Rassoda l'uovo per 9 minuti.;Mescola lenticchie, carote e pomodori.;Completa con l'uovo a spicchi e servi col pane.
n-ceci-spinaci-limone|Ceci e spinacini al limone|p|10|1|ceci:150,spinaci:60,pomodoro:80,limone:10,olio:8,pane:60|Scola i ceci e mescolali con gli spinaci crudi e i pomodori.;Condisci con limone e olio e servi con il pane.
n-insalata-polpo-patate|Insalata di polpo e patate|p|45|2|polpo:150,patate:200,sedano:40,olive:10,olio:8,limone:10|Lessa il polpo per 40 minuti e le patate.;Taglia a pezzi e unisci sedano e olive.;Condisci con olio e limone.
n-finocchi-arance-tonno|Insalata di finocchi, arance e tonno|p|10|1|finocchi:150,arancia:120,tonno:70,olive:10,pane:60,olio:6|Affetta finocchi e arance.;Unisci tonno e olive.;Condisci con olio e servi con il pane.
n-radicchio-pere-gorgonzola|Insalata di radicchio, pere e gorgonzola|p|10|1|radicchio:100,pera:100,gorgonzola:30,noci:10,pane:60|Taglia radicchio e pera.;Aggiungi gorgonzola a pezzetti e noci.;Servi con il pane.
n-bresaola-rucola-grana|Bresaola, rucola e grana con pane|p|8|1|bresaola:70,rucola:50,parmigiano:15,pane:70,olio:6,limone:8|Disponi la bresaola su un piatto con la rucola.;Completa con scaglie di grana, limone e olio.;Servi con il pane.
n-insalata-tacchino-avocado|Insalata di tacchino e avocado|p|15|1|tacchino:110,avocado:50,romana:100,pomodoro:80,pane:60|Cuoci il tacchino in padella e tagliala a strisce.;Mescola con romana, avocado e pomodoro.;Servi con il pane.
n-insalata-gamberi-avocado|Insalata di gamberi e avocado|p|15|1|gamberi:120,avocado:50,iceberg:100,cetrioli:60,limone:10,pane:50|Cuoci i gamberi in padella 3 minuti.;Mescola con iceberg, avocado e cetrioli.;Condisci con limone.
n-panino-tacchino-avocado|Panino con tacchino e avocado|p|8|1|pane:100,tacchino:70,avocado:40,pomodoro:60,insalata:20|Taglia il panino.;Farcisci con tacchino, avocado, pomodoro e insalata.
n-panino-tonno-pomodoro-rucola|Panino con tonno, pomodoro e rucola|p|8|1|pane:100,tonno:70,pomodoro:80,rucola:20,olio:4|Taglia il panino.;Farcisci con tonno sgocciolato, pomodoro e rucola.
n-panino-bresaola-ricotta|Panino con bresaola e ricotta|p|8|1|pane:100,bresaola:50,ricotta:40,rucola:20|Spalma la ricotta nel panino.;Aggiungi bresaola e rucola.
n-panino-frittata-spinaci|Panino con frittata e spinaci|p|15|1|pane:100,uova:110,spinaci:60,parmigiano:8|Prepara una frittata sottile con uova, spinaci e parmigiano.;Farcisci il panino con la frittata.
n-panino-salmone-stracchino|Panino con salmone affumicato e stracchino|p|8|1|pane:100,salmoneaf:50,stracchino:30,cetrioli:50|Spalma lo stracchino nel panino.;Aggiungi il salmone e i cetrioli a fette.
n-piadina-pollo-rucola|Piadina con pollo, rucola e stracchino|p|15|1|piadina:90,pollo:100,stracchino:30,rucola:20,pomodoro:60|Cuoci il pollo a fettine in padella.;Scalda la piadina e farciscila con tutti gli ingredienti.
n-piadina-crudo-mozzarella|Piadina con crudo e mozzarella|p|8|1|piadina:90,prosciuttocrudo:40,mozzarella:50,rucola:20|Scalda la piadina.;Farciscila con crudo, mozzarella e rucola.
n-wrap-tacchino-hummus|Wrap di tacchino e hummus|p|10|1|tortilla:120,tacchino:80,hummus:40,carote:50,insalata:30|Spalma l'hummus sulla tortilla.;Aggiungi tacchino, carote a julienne e insalata e arrotola.
n-wrap-uova-avocado|Wrap con uova e avocado|p|12|1|tortilla:120,uova:110,avocado:40,pomodoro:60|Prepara una frittata sottile.;Farcisci la tortilla con frittata, avocado e pomodoro.
n-toast-speck-scamorza|Toast con speck e scamorza|p|10|1|pane:100,speck:40,scamorza:50,insalata:40|Farcisci il pane con speck e scamorza.;Scalda in padella o in piastra finché il formaggio fonde.;Servi con l'insalata.
n-pasta-pesto-patate-fagiolini|Pasta al pesto con patate e fagiolini|p|25|1|pasta:80,pesto:25,patate:80,fagiolini:100|Lessa nella stessa pentola patate a cubetti, fagiolini e pasta.;Scola e condisci con il pesto.
n-pasta-asparagi-ricotta|Pasta asparagi e ricotta|p|25|1|pasta:80,asparagi:200,ricotta:50,parmigiano:8,olio:6|Rosola gli asparagi a rondelle con olio.;Lessa la pasta e uniscila.;Manteca con ricotta e parmigiano.
n-pasta-alici-pangrattato|Pasta con alici e pangrattato|p|25|2|pasta:80,alici:80,pangrattato:15,olio:8,limone:8|Tosta il pangrattato in padella con poco olio.;Sciogli le alici in olio e unisci la pasta lessata.;Completa con il pangrattato e il limone.
n-pasta-zucca-speck|Pasta zucca e speck|p|30|1|pasta:80,zucca:200,speck:30,cipolla:30,olio:6|Cuoci la zucca a cubetti con la cipolla fino a farla cremosa.;Rosola lo speck a striscioline.;Unisci la pasta lessata.
n-pasta-radicchio-speck|Pasta radicchio e speck|p|25|1|pasta:80,radicchio:150,speck:30,parmigiano:8,olio:6|Rosola radicchio e speck in padella.;Unisci la pasta lessata e completa col parmigiano.
n-pasta-peperoni-ricotta|Pasta ai peperoni e ricotta|p|30|1|pasta:80,peperoni:200,cipolla:30,ricotta:30,olio:8|Cuoci peperoni e cipolla a pezzetti fino a renderli morbidi.;Frulla in parte per ottenere una crema.;Condisci la pasta e completa con la ricotta.
n-pasta-carciofi-pecorino|Pasta ai carciofi|p|25|1|pasta:80,carciofi:200,pecorino:15,olio:8|Cuoci i carciofi a fettine in padella con olio.;Unisci la pasta lessata e completa con il pecorino.
n-pasta-spinaci-ricotta|Pasta spinaci e ricotta|p|20|1|pasta:80,spinaci:150,ricotta:60,parmigiano:8|Appassisci gli spinaci in padella.;Unisci la ricotta e la pasta lessata.;Completa col parmigiano.
n-pasta-sgombro-pomodorini|Pasta sgombro e pomodorini|p|20|1|pasta:80,sgombro:70,pomodoro:120,olio:8|Cuoci i pomodorini in padella con olio.;Aggiungi lo sgombro sgocciolato.;Unisci la pasta lessata.
n-pasta-integrale-lenticchie|Pasta integrale e lenticchie|pd|35|1|pastaint:60,lenticchie:150,passata:60,carote:30,cipolla:30,olio:8|Soffriggi carote e cipolla tritate.;Aggiungi passata e lenticchie e cuoci 10 minuti.;Lessa la pasta e mescola.
n-pasta-piselli-prosciutto|Pasta piselli e prosciutto|p|25|1|pasta:80,piselli:100,prosciutto:40,cipolla:30,olio:6|Rosola cipolla e piselli in padella.;Aggiungi il prosciutto a striscioline.;Unisci la pasta lessata.
n-pasta-gorgonzola-noci|Pasta gorgonzola e noci|p|20|1|pasta:80,gorgonzola:40,noci:10,latte:30,rucola:20|Sciogli il gorgonzola con il latte a fuoco basso.;Condisci la pasta lessata e completa con noci e rucola.
n-riso-pilaf-pollo|Riso pilaf con pollo|p|30|1|riso:75,pollo:110,carote:50,piselli:50,cipolla:30,olio:6|Rosola cipolla, carote e pollo a cubetti.;Aggiungi il riso e cuoci con acqua calda per 15 minuti.;Unisci i piselli a metà cottura.
n-riso-integrale-ceci-spinaci|Riso integrale, ceci e spinaci|pd|30|1|risoint:70,ceci:100,spinaci:150,olio:8|Lessa il riso integrale.;Salta ceci e spinaci in padella con olio.;Unisci il riso.
n-risotto-asparagi|Risotto agli asparagi|d|35|2|riso:80,asparagi:200,cipolla:30,brodo:250,parmigiano:15,olio:6|Soffriggi la cipolla e le punte di asparagi.;Tosta il riso e cuoci con il brodo.;Manteca con parmigiano.
n-risotto-pere-gorgonzola|Risotto pere e gorgonzola|d|35|2|riso:80,pera:100,gorgonzola:30,cipolla:30,brodo:250,olio:5|Soffriggi la cipolla.;Tosta il riso e cuoci con il brodo.;Unisci la pera a dadini e il gorgonzola a fine cottura.
n-farro-funghi-spinaci|Farro con funghi e spinaci|pd|35|1|farro:70,funghi:150,spinaci:100,parmigiano:10,olio:8|Lessa il farro.;Salta funghi e spinaci in padella con olio.;Unisci il farro e completa col parmigiano.
n-orzotto-zucca|Orzotto alla zucca|pd|40|1|orzo:75,zucca:200,cipolla:30,brodo:250,parmigiano:10,olio:6|Soffriggi cipolla e zucca a cubetti.;Aggiungi l'orzo e cuoci con il brodo per 25 minuti.;Completa col parmigiano.
n-polenta-ragu-lenticchie|Polenta con ragù di lenticchie|pd|40|1|polenta:70,lenticchie:130,passata:80,carote:30,cipolla:30,olio:6|Prepara il ragù con carote, cipolla, passata e lenticchie.;Cuoci la polenta.;Servi la polenta con il ragù.
n-gnocchi-zucchine-gamberi|Gnocchi zucchine e gamberi|p|20|1|gnocchi:200,zucchine:100,gamberi:100,olio:6|Rosola zucchine e gamberi in padella.;Lessa gli gnocchi e saltali nel condimento.
n-ravioli-zucchine-limone|Ravioli con zucchine e limone|p|15|1|ravioli:150,zucchine:150,limone:8,olio:6,parmigiano:8|Lessa i ravioli.;Salta le zucchine a rondelle in padella.;Condisci con limone e parmigiano.
n-noodles-tofu-verdure|Noodles di riso con tofu e verdure|pd|20|1|noodles:70,tofu:120,carote:60,zucchine:100,salsasoia:10,sesamo:5,olio:5|Idrata i noodles come da confezione.;Salta tofu e verdure in padella.;Unisci i noodles e condisci con salsa di soia e sesamo.
n-noodles-pollo-broccoli|Noodles con pollo e broccoli|pd|25|1|noodles:70,pollo:110,broccoli:150,salsasoia:10,olio:5|Lessa i broccoli e i noodles.;Rosola il pollo a strisce.;Unisci tutto e condisci con salsa di soia.
n-poke-tonno-edamame|Poke di tonno ed edamame|pd|25|1|riso:70,tonno:100,edamame:60,cetrioli:60,avocado:40,salsasoia:10|Lessa il riso e raffreddalo.;Componi la ciotola con tonno, edamame, cetrioli e avocado.;Condisci con salsa di soia.
n-bowl-tempeh-verdure|Bowl di riso, tempeh e verdure|pd|25|1|risoint:70,tempeh:100,broccoli:120,carote:50,salsasoia:10,sesamo:5|Lessa il riso integrale.;Rosola il tempeh a cubetti.;Cuoci al vapore broccoli e carote e componi la ciotola con sesamo.
n-seitan-peperoni-riso|Seitan con peperoni e riso|pd|25|1|seitan:120,riso:70,peperoni:150,olio:6,salsasoia:8|Lessa il riso.;Rosola il seitan con i peperoni a strisce.;Sfuma con la salsa di soia.
n-farinata-ceci-insalata|Farinata di ceci con insalata|p|35|2|farinaceci:80,olio:8,insalata:100,pomodoro:80|Sbatti la farina di ceci con acqua e lascia riposare.;Versa in teglia con olio e cuoci in forno a 220 °C per 20 minuti.;Servi con l'insalata e i pomodori.
n-crema-zucchine-ricotta|Crema di zucchine con ricotta|pd|25|1|zucchine:300,patate:80,ricotta:40,pane:60,olio:6|Lessa zucchine e patate in poca acqua.;Frulla con un po' di acqua di cottura e completa con la ricotta.;Servi con il pane tostato.
n-spaghetti-vongole|Spaghetti alle vongole|d|25|2|pasta:80,vongole:200,olio:10,pomodoro:60|Apri le vongole in padella coperta con olio.;Lessa la pasta al dente e saltala con le vongole e i pomodorini.
n-pollo-peperonata|Pollo e peperonata|d|40|1|pollo:150,peperoni:200,cipolla:30,olio:8,pane:60|Rosola il pollo a pezzi.;Aggiungi cipolla e peperoni a pezzetti e cuoci coperto 25 minuti.;Servi con il pane.
n-pollo-mandorle-riso|Pollo alle mandorle con riso|d|30|1|pollo:130,mandorle:15,riso:60,zucchine:100,salsasoia:8|Lessa il riso.;Rosola il pollo a bocconcini con le zucchine.;Aggiungi mandorle e salsa di soia.
n-petto-pollo-ripieno|Petto di pollo ripieno di spinaci e mozzarella|d|40|2|pollo:150,spinaci:100,mozzarella:40,olio:6,patate:150|Apri il petto a libro e farcisci con spinaci e mozzarella.;Chiudi con uno stecchino.;Cuoci in forno a 190 °C con le patate per 30 minuti.
n-pollo-cacciatora|Pollo alla cacciatora|d|50|2|pollo:160,passata:100,cipolla:30,olive:10,olio:8,polenta:50|Rosola il pollo con la cipolla.;Aggiungi passata e olive e cuoci 35 minuti.;Servi con la polenta.
n-pollo-tikka-riso|Pollo al curry e yogurt con riso|d|35|2|pollo:140,yogurt:60,curry:4,riso:60,spinaci:100|Marina il pollo a cubetti con yogurt e curry.;Cuocilo in padella 12 minuti.;Servi con riso e spinaci saltati.
n-tacchino-limone-fagiolini|Fettine di tacchino al limone con fagiolini|d|20|1|tacchino:140,limone:20,fagiolini:200,farina:8,olio:8,pane:60|Infarina leggermente le fettine.;Rosola in padella e sfuma con il limone.;Servi con i fagiolini lessati.
n-rolle-tacchino-verdure|Rollè di tacchino e verdure|d|50|2|tacchino:150,zucchine:100,prosciutto:30,patate:180,olio:8|Stendi la fetta di tacchino e farciscila con zucchine e prosciutto.;Arrotola e lega.;Cuoci in forno a 190 °C con le patate per 35 minuti.
n-hamburger-pollo-zucchine|Hamburger di pollo e zucchine|d|30|1|pollo:140,zucchine:80,pangrattato:15,uova:20,insalata:60,pane:60|Trita il pollo e mescola con zucchine grattugiate, uovo e pangrattato.;Forma gli hamburger e cuoci in padella 5 minuti per lato.;Servi con insalata e pane.
n-vitello-limone-spinaci|Scaloppine di vitello al limone|d|20|1|vitello:140,limone:20,farina:8,olio:8,spinaci:200,pane:50|Infarina le fettine e rosolale in padella.;Sfuma con il limone.;Servi con gli spinaci saltati.
n-vitello-tonnato-light|Vitello tonnato leggero|d|40|2|vitello:130,tonno:40,yogurt:40,limone:10,patate:150,insalata:50|Lessa il vitello e affettalo sottile.;Frulla tonno, yogurt e limone per la salsa.;Servi con la salsa, le patate e l'insalata.
n-coniglio-forno-patate|Coniglio al forno con patate|d|60|2|coniglio:160,patate:200,carote:50,olio:8|Disponi il coniglio a pezzi in teglia con patate e carote.;Condisci con olio e rosmarino.;Cuoci in forno a 190 °C per 50 minuti.
n-manzo-pizzaiola|Fettine di manzo alla pizzaiola|d|30|1|manzo:140,passata:150,olive:10,olio:8,pane:60|Rosola le fettine in padella.;Aggiungi passata e olive e cuoci 10 minuti.;Servi con il pane.
n-polpette-manzo-sugo|Polpette di manzo al sugo|d|40|2|macinato:140,pangrattato:15,uova:20,parmigiano:10,passata:150,pane:50|Impasta carne, uovo, pangrattato e parmigiano.;Forma le polpette e rosolale.;Cuocile nella passata per 20 minuti.
n-stufato-manzo-carote-piselli|Stufato di manzo con carote e piselli|d|80|2|manzo:140,carote:80,piselli:60,patate:150,passata:60,olio:8|Rosola la carne a pezzi.;Aggiungi carote, passata e acqua e cuoci per 50 minuti.;Unisci piselli e patate negli ultimi 20 minuti.
n-lonza-radicchio-polenta|Lonza al radicchio con polenta|d|40|2|maiale:140,radicchio:150,polenta:50,olio:8|Rosola la lonza a fettine.;Aggiungi il radicchio a strisce e cuoci 10 minuti.;Servi con la polenta.
n-saltimbocca-vitello|Saltimbocca alla romana|d|20|2|vitello:130,prosciuttocrudo:30,farina:8,olio:6,spinaci:200|Copri ogni fettina con il prosciutto e fissa con uno stecchino.;Rosola in padella con poco olio.;Servi con gli spinaci saltati.
n-spiedini-gamberi-zucchine|Spiedini di gamberi e zucchine|d|20|1|gamberi:150,zucchine:150,limone:10,olio:8,pane:60|Infilza gamberi e zucchine a rondelle negli spiedini.;Cuoci in padella o sulla griglia 8 minuti.;Servi con il limone e il pane.
n-fajitas-pollo|Fajitas di pollo e peperoni|d|25|1|tortilla:120,pollo:120,peperoni:120,cipolla:30,yogurt:40,avocado:30|Rosola pollo, peperoni e cipolla a strisce.;Scalda le tortillas.;Farciscile e completa con yogurt e avocado.
n-burrito-fagioli-avocado|Burrito di fagioli, riso e avocado|d|25|1|tortilla:120,borlotti:80,riso:40,avocado:40,mais:30,scamorza:30|Mescola fagioli, riso cotto e mais.;Farcisci la tortilla con il composto, l'avocado e la scamorza.;Arrotola e scalda in padella.
n-salmone-asparagi-patate|Salmone con asparagi e patate|d|25|1|salmone:130,asparagi:200,limone:10,patate:150,olio:5|Lessa le patate a pezzi.;Cuoci il salmone e gli asparagi in padella.;Condisci con limone.
n-salmone-gratinato-zucchine|Salmone gratinato con zucchine|d|25|1|salmone:130,pangrattato:15,zucchine:200,olio:6,pane:50|Copri il salmone con il pangrattato condito.;Cuoci in forno a 200 °C per 12 minuti con le zucchine.
n-merluzzo-gratinato-broccoli|Merluzzo gratinato con broccoli|d|25|1|merluzzo:180,pangrattato:15,broccoli:200,olio:6,patate:100|Cospargi il merluzzo con pangrattato e olio.;Cuoci in forno a 200 °C per 15 minuti.;Servi con broccoli e patate lessati.
n-orata-limone-finocchi|Orata al limone con finocchi|d|40|1|orata:170,limone:15,finocchi:200,patate:150,olio:8|Disponi orata, finocchi e patate in teglia.;Condisci con limone e olio.;Cuoci in forno a 190 °C per 30 minuti.
n-platessa-pomodorini|Platessa ai pomodorini|d|20|1|platessa:180,pomodoro:150,olive:10,olio:8,pane:70|Cuoci i pomodorini in padella con olio e olive.;Aggiungi la platessa e cuoci 6 minuti.;Servi con il pane.
n-alici-gratinate|Alici gratinate con insalata|d|30|1|alici:150,pangrattato:15,olio:6,limone:10,insalata:80,pane:60|Disponi le alici in teglia e copri con pangrattato.;Cuoci in forno a 200 °C per 15 minuti.;Servi con limone e insalata.
n-polpo-umido-pane|Polpo in umido con pane|d|60|2|polpo:180,passata:100,olive:10,olio:8,pane:70|Cuoci il polpo nella passata con le olive per 45 minuti.;Servi con il pane.
n-calamari-griglia-insalata|Calamari alla griglia con insalata|d|20|1|calamari:200,limone:10,olio:8,insalata:100,pane:70|Cuoci i calamari sulla piastra 5 minuti.;Condisci con limone e olio.;Servi con l'insalata e il pane.
n-gamberi-pomodorini-couscous|Gamberi con pomodorini e couscous|d|20|1|gamberi:140,pomodoro:120,couscous:60,olio:8|Idrata il couscous.;Cuoci gamberi e pomodorini in padella.;Unisci il couscous.
n-impepata-cozze|Impepata di cozze|d|20|1|cozze:250,limone:10,olio:8,pane:80|Apri le cozze in padella coperta con olio.;Completa con pepe e limone.;Servi con il pane.
n-zuppa-vongole-fagioli|Zuppa di vongole e fagioli|d|30|2|vongole:200,fagioli:100,passata:60,olio:8,pane:60|Apri le vongole in padella.;Aggiungi fagioli e passata e cuoci 10 minuti.;Servi con il pane.
n-zuppetta-pesce|Zuppetta di pesce|d|40|2|merluzzo:100,cozze:100,gamberi:60,passata:150,olio:8,pane:60|Cuoci la passata con olio.;Aggiungi il pesce e cuoci 10 minuti.;Servi con il pane.
n-uova-in-purgatorio|Uova in purgatorio|d|25|1|uova:110,passata:200,olio:6,pane:70|Scalda la passata con olio.;Rompi le uova nel sugo e cuoci coperto 6 minuti.;Servi con il pane.
n-frittata-asparagi|Frittata agli asparagi|d|25|1|uova:110,asparagi:150,parmigiano:10,pane:60,olio:6|Rosola gli asparagi a rondelle.;Versa le uova sbattute con il parmigiano.;Cuoci coperto 5 minuti per lato.
n-frittata-bietole-ricotta|Frittata di bietole e ricotta|d|25|1|uova:110,bietole:150,ricotta:40,pane:60|Lessa e strizza le bietole.;Mescola con uova e ricotta.;Cuoci in padella 5 minuti per lato.
n-frittata-peperoni|Frittata di peperoni|d|25|1|uova:110,peperoni:150,cipolla:30,pane:60,olio:6|Rosola peperoni e cipolla.;Versa le uova sbattute e cuoci 5 minuti per lato.
n-torta-salata-spinaci-ricotta|Torta salata light di spinaci e ricotta|d|50|2|spinaci:200,ricotta:80,uova:40,parmigiano:12,farina:15,pane:40|Appassisci gli spinaci.;Mescola con ricotta, uova, farina e parmigiano.;Cuoci in forno a 180 °C per 35 minuti.
n-flan-zucchine|Flan di zucchine|d|50|2|zucchine:250,uova:50,latte:50,parmigiano:12,pane:50|Cuoci le zucchine e frullale con uova, latte e parmigiano.;Versa in stampini e cuoci a bagnomaria in forno a 180 °C per 30 minuti.
n-mozzarella-carrozza-forno|Mozzarella in carrozza al forno|d|25|1|pane:80,mozzarella:80,uova:30,pomodoro:100|Farcisci il pane con la mozzarella.;Passa nell'uovo sbattuto.;Cuoci in forno a 200 °C per 12 minuti e servi con i pomodori.
n-scamorza-griglia-verdure|Scamorza alla griglia con verdure|d|20|1|scamorza:100,zucchine:150,peperoni:100,pane:60,olio:6|Griglia le verdure a fette.;Cuoci la scamorza sulla piastra 3 minuti per lato.;Servi con il pane.
n-ricotta-forno-verdure|Ricotta al forno con verdure|d|35|1|ricotta:150,zucchine:150,pomodoro:100,pane:60,olio:6|Condisci la ricotta con olio ed erbe.;Cuoci in forno a 180 °C per 20 minuti con le verdure a fette.;Servi con il pane.
n-polpette-lenticchie-sugo|Polpette di lenticchie al sugo|d|40|2|lenticchie:170,pangrattato:20,uova:20,passata:120,parmigiano:8,pane:50|Schiaccia le lenticchie e mescola con uovo, pangrattato e parmigiano.;Forma le polpette e rosolale.;Cuocile nella passata per 10 minuti.
n-zuppa-ceci-spinaci|Zuppa di ceci e spinaci|d|30|1|ceci:150,spinaci:150,patate:100,cipolla:30,olio:8,pane:50|Soffriggi la cipolla.;Aggiungi patate, ceci e acqua e cuoci 15 minuti.;Unisci gli spinaci per gli ultimi 5 minuti.
n-zuppa-fagioli-cappuccio|Zuppa di fagioli e cappuccio|d|40|1|fagioli:120,cappuccio:150,patate:100,carote:40,olio:8,pane:50|Soffriggi le carote.;Aggiungi cappuccio, patate, fagioli e acqua e cuoci 30 minuti.
n-minestrone-quinoa|Minestrone con quinoa|d|40|1|quinoa:50,zucchine:100,carote:60,patate:100,fagioli:80,olio:8|Taglia le verdure a cubetti.;Cuocile in acqua per 20 minuti.;Aggiungi quinoa e fagioli e cuoci 12 minuti.
n-crema-ceci-crostini|Crema di ceci con crostini|d|25|1|ceci:200,patate:60,pane:60,olio:8|Lessa le patate.;Frulla con i ceci e un po' di acqua.;Servi con crostini di pane e olio.
n-curry-ceci-spinaci|Curry di ceci e spinaci|d|30|1|ceci:150,spinaci:150,passata:80,curry:4,riso:60,olio:6|Soffriggi il curry in olio.;Aggiungi passata, ceci e spinaci e cuoci 12 minuti.;Servi con il riso.
n-curry-patate-dolci-lenticchie|Curry di patate dolci e lenticchie|d|35|1|patatedolci:200,lenticchie:100,passata:60,curry:4,riso:50,olio:6|Rosola le patate dolci a cubetti con il curry.;Aggiungi passata, lenticchie e acqua e cuoci 20 minuti.;Servi con il riso.
n-patate-dolci-ripiene|Patate dolci ripiene di ceci e feta|d|50|1|patatedolci:250,ceci:100,feta:40,yogurt:30|Cuoci le patate dolci intere in forno a 200 °C per 40 minuti.;Aprile e farciscile con ceci, feta e yogurt.
n-melanzane-feta-pomodorini|Melanzane al forno con feta e pomodorini|d|40|1|melanzane:300,feta:50,pomodoro:100,olio:8,pane:60|Taglia le melanzane a metà e disponile in teglia con i pomodorini.;Cuoci in forno a 200 °C per 30 minuti.;Completa con la feta.
n-zucca-forno-feta|Zucca al forno con feta e semi|d|40|1|zucca:300,feta:50,semi:10,olio:6,pane:60|Taglia la zucca a spicchi.;Cuoci in forno a 200 °C per 30 minuti.;Completa con feta e semi.
n-cavolfiore-gratinato|Cavolfiore gratinato|d|40|1|cavolfiore:300,parmigiano:15,pangrattato:10,ricotta:40,pane:60|Lessa il cavolfiore a cimette.;Disponi in teglia con ricotta, parmigiano e pangrattato.;Gratina in forno a 200 °C per 15 minuti.
n-tofu-broccoli-saltati|Tofu e broccoli saltati|d|20|1|tofu:140,broccoli:200,salsasoia:10,sesamo:5,riso:60|Lessa il riso.;Salta tofu e broccoli in padella con la salsa di soia.;Completa con il sesamo.
n-carciofi-gratinati|Carciofi gratinati|d|35|2|carciofi:250,pangrattato:15,parmigiano:10,olio:8,uova:55,pane:50|Pulisci i carciofi e lessali.;Disponili in teglia con pangrattato, parmigiano e olio.;Gratina in forno e servi con l'uovo sodo.
n-peperoni-ripieni-tonno-riso|Peperoni ripieni di tonno e riso|d|50|2|peperoni:250,tonno:70,riso:40,passata:60,olio:6|Svuota i peperoni.;Riempili con riso lessato, tonno e passata.;Cuoci in forno a 190 °C per 35 minuti.
n-fagiolini-patate-uova|Fagiolini, patate e uova|d|25|1|fagiolini:200,patate:200,uova:110,olio:8|Lessa fagiolini e patate.;Rassoda le uova.;Condisci tutto con olio.
n-tempeh-verdure-padella|Tempeh con verdure in padella|d|20|1|tempeh:120,peperoni:100,zucchine:100,riso:60,salsasoia:10,olio:5|Lessa il riso.;Rosola il tempeh a cubetti con le verdure.;Sfuma con la salsa di soia.
n-seitan-pizzaiola-polenta|Seitan alla pizzaiola con polenta|d|25|1|seitan:130,passata:120,olive:10,polenta:50,olio:6|Cuoci la passata con le olive.;Aggiungi il seitan a fettine e cuoci 10 minuti.;Servi con la polenta.
n-lasagne-verdure|Lasagne alle verdure|d|75|3|farina:50,uova:30,zucchine:150,melanzane:100,ricotta:50,passata:100,mozzarella:30|Prepara la sfoglia con farina e uova.;Cuoci le verdure a dadini con la passata.;Alterna sfoglia, verdure, ricotta e mozzarella.;Cuoci in forno a 180 °C per 30 minuti.
n-cannelloni-ricotta-spinaci|Cannelloni ricotta e spinaci|d|60|3|farina:50,uova:30,ricotta:80,spinaci:120,passata:100,parmigiano:10|Prepara la sfoglia con farina e uova e ritaglia dei rettangoli.;Farcisci con ricotta e spinaci e arrotola.;Copri con passata e parmigiano e cuoci in forno a 190 °C per 25 minuti.
n-pasta-fagioli-cozze|Pasta e fagioli con cozze|d|35|2|pasta:50,fagioli:100,cozze:120,passata:60,olio:8|Cuoci i fagioli con la passata.;Aggiungi la pasta e cuoci.;Unisci le cozze aperte in padella.
n-gnocchi-gorgonzola-spinaci|Gnocchi al gorgonzola e spinaci|d|25|1|gnocchi:200,gorgonzola:40,spinaci:100,latte:30|Appassisci gli spinaci.;Sciogli il gorgonzola con il latte.;Lessa gli gnocchi e condiscili.
n-zuppa-cipolle-gratinata|Zuppa di cipolle gratinata|d|45|2|cipolla:250,brodo:300,pane:60,parmigiano:15,olio:5|Stufa le cipolle a fettine in olio.;Aggiungi il brodo e cuoci 25 minuti.;Servi con crostini di pane e parmigiano gratinati.
n-orecchiette-broccoli-alici|Orecchiette broccoli e alici|d|30|2|pasta:80,broccoli:200,alici:50,olio:8,pangrattato:8|Lessa i broccoli con la pasta.;Sciogli le alici in olio.;Salta tutto e completa con pangrattato tostato.
n-spaghetti-gamberi-limone|Spaghetti gamberi e limone|d|20|1|pasta:80,gamberi:120,limone:10,olio:8|Rosola i gamberi in olio.;Lessa gli spaghetti e saltali con i gamberi e il limone.
n-tagliatelle-funghi|Tagliatelle ai funghi|d|30|1|pasta:80,funghi:200,cipolla:20,parmigiano:10,olio:8|Rosola i funghi con la cipolla.;Lessa la pasta e saltala nel condimento.;Completa col parmigiano.
n-paella-light|Paella leggera di pollo e gamberi|d|45|2|riso:75,pollo:80,gamberi:80,piselli:50,peperoni:80,zafferano:0.2,brodo:200,olio:8|Rosola il pollo e i peperoni.;Tosta il riso e aggiungi brodo e zafferano.;Cuoci 15 minuti e unisci gamberi e piselli.
n-couscous-pesce-verdure|Couscous di pesce e verdure|d|40|2|couscous:70,merluzzo:120,zucchine:100,carote:60,ceci:50,olio:6|Cuoci verdure e ceci in poca acqua.;Aggiungi il merluzzo a pezzi e cuoci 8 minuti.;Servi sul couscous idratato.
n-gulasch-manzo-polenta|Gulasch di manzo con polenta|d|90|2|manzo:140,peperoni:100,cipolla:40,passata:60,polenta:50,olio:6|Rosola la carne con cipolla.;Aggiungi peperoni e passata e cuoci a fuoco basso per 70 minuti.;Servi con la polenta.
n-pollo-pesto-pomodorini|Pollo al pesto e pomodorini|d|35|1|pollo:150,pesto:20,pomodoro:150,patate:150|Disponi il pollo con patate e pomodorini in teglia.;Spalma con il pesto.;Cuoci in forno a 200 °C per 25 minuti.
n-merluzzo-curry-riso|Merluzzo al curry con riso|d|25|1|merluzzo:160,curry:3,yogurt:40,riso:60,spinaci:100|Lessa il riso.;Cuoci il merluzzo in padella con curry e yogurt.;Servi con spinaci saltati.
n-bastoncini-merluzzo-forno|Bastoncini di merluzzo al forno|d|30|1|merluzzo:170,pangrattato:25,uova:20,piselli:80,patate:150,olio:6|Taglia il merluzzo a bastoncini e passalo nell'uovo e nel pangrattato.;Cuoci in forno a 200 °C per 15 minuti.;Servi con piselli e patate.
m-porridge-cacao-banana|Porridge al cacao e banana|c|10|1|avena:50,latte:200,cacao:5,banana:100,nocciole:8|Cuoci l'avena nel latte per 5 minuti.;Unisci il cacao.;Completa con banana a rondelle e nocciole.
m-porridge-zucca-cannella|Porridge alla zucca e cannella|c|15|1|avena:50,latte:200,zucca:100,cannella:1,miele:8|Cuoci la zucca a cubetti in poca acqua e schiacciala.;Cuoci l'avena nel latte e unisci la zucca.;Completa con cannella e miele.
m-yogurt-granola-casalinga|Yogurt con granola fatta in casa|c|25|1|yogurt:170,avena:35,miele:8,mandorle:10,uvetta:10|Mescola avena, miele e mandorle e tosta in forno a 170 °C per 15 minuti.;Lascia raffreddare e unisci l'uvetta.;Servi sullo yogurt.
m-pancake-banana-cocco|Pancake alla banana e cocco|c|15|1|banana:100,uova:55,avena:30,cocco:8,yogurt:60|Schiaccia la banana e mescola con uovo, avena e cocco.;Cuoci piccoli pancake in padella antiaderente.;Servi con lo yogurt.
m-toast-ricotta-pera-noci|Toast con ricotta, pera e noci|c|6|1|pane:60,ricotta:60,pera:100,noci:8|Tosta il pane e spalma la ricotta.;Completa con la pera a fettine e le noci.
m-toast-avocado-uovo|Toast con avocado e uovo|c|10|1|pane:60,avocado:50,uova:55,pepe:0.3|Rassoda o cuoci l'uovo in camicia.;Schiaccia l'avocado sul pane tostato.;Completa con l'uovo e una macinata di pepe.
m-omelette-spinaci-feta|Omelette spinaci e feta|c|10|1|uova:110,spinaci:60,feta:30,olio:3,pane:50|Appassisci gli spinaci in padella con olio.;Versa le uova sbattute e aggiungi la feta.;Piega l'omelette e servi con il pane.
m-uova-pomodoro-pane|Uova al pomodoro con pane|c|15|1|uova:110,pelati:100,olio:3,pane:60,basilico:1|Scalda i pelati con olio e basilico.;Rompi le uova nel sugo e cuoci coperto 5 minuti.;Servi con il pane.
m-yogurt-greco-miele-noci|Yogurt greco, miele e noci|c|2|1|yogurt:200,miele:10,noci:15,pera:100|Versa lo yogurt in una coppetta.;Completa con miele, noci e pera a cubetti.
m-bowl-skyr-cocco|Bowl di skyr, cocco e fragole|c|3|1|skyr:150,cocco:8,fragole:100,avena:25|Metti lo skyr in una ciotola.;Aggiungi fragole, avena e cocco.
m-pane-burro-marmellata|Pane, burro e marmellata|c|4|1|pane:60,burro:10,marmellata:25,latte:200|Tosta il pane.;Spalma burro e marmellata.;Servi con il latte caldo.
m-pane-tahin-banana|Pane, tahin e banana|c|5|1|pane:60,tahin:12,banana:100,latte:150|Tosta il pane e spalma il tahin.;Completa con la banana a rondelle.;Servi con il latte.
m-pancake-cacao|Pancake al cacao|c|15|1|farina:40,uova:55,latte:80,cacao:6,zucchero:8,frutti:60|Mescola farina, uova, latte, cacao e zucchero.;Cuoci i pancake in padella antiaderente.;Servi con i frutti di bosco.
m-frullato-banana-spinaci|Frullato banana, spinaci e avena|c|5|1|banana:100,spinaci:50,latte:200,avena:30,burroarachidi:10|Frulla tutti gli ingredienti fino a ottenere una crema liscia.;Servi subito.
m-frullato-proteico-banana|Frullato proteico alla banana|c|5|1|proteine:25,banana:100,latte:200,cacao:4|Frulla banana, latte, proteine e cacao.;Servi subito.
m-piadina-dolce-ricotta|Piadina dolce con ricotta e marmellata|c|6|1|piadina:70,ricotta:50,marmellata:20|Scalda la piadina.;Spalma ricotta e marmellata e piega a metà.
m-muesli-bircher|Muesli Bircher|c|8|1|avena:40,mela:120,yogurt:100,latte:60,mandorle:8,limone:3|La sera prima mescola avena, latte e yogurt.;Al mattino aggiungi la mela grattugiata con il limone e le mandorle.
m-riso-latte|Riso al latte|c|25|1|riso:50,latteint:250,zuccherocanna:8,cannella:0.5|Cuoci il riso nel latte a fuoco basso mescolando per 20 minuti.;Completa con zucchero di canna e cannella.
m-uova-forno-spinaci|Uova al forno con spinaci|c|15|1|uova:110,spinaci:80,panna:15,parmigiano:8,pane:50|Metti gli spinaci appassiti in una pirofila.;Rompi le uova e aggiungi panna e parmigiano.;Cuoci in forno a 180 °C per 10 minuti e servi con il pane.
m-frittatina-erbe-pane|Frittatina alle erbe con pane|c|10|1|uova:110,erbemiste:1,parmigiano:8,olio:3,pane:60|Sbatti le uova con erbe e parmigiano.;Cuoci in padella con olio.;Servi con il pane tostato.
m-hummus-cetrioli|Cetrioli e hummus|s|4|1|cetrioli:150,hummus:40|Taglia i cetrioli a rondelle.;Servi con l'hummus.
m-guacamole-gallette|Guacamole con gallette|s|8|1|avocado:60,lime:10,pomodoro:30,gallette:20,sale:0.5|Schiaccia l'avocado con lime e sale.;Unisci il pomodoro a dadini.;Servi con le gallette.
m-tzatziki-carote|Carote e tzatziki|s|8|1|carote:150,yogurt:70,cetrioli:40,aglio:1,olio:3|Grattugia il cetriolo e mescola con yogurt, aglio e olio.;Servi con le carote a bastoncini.
m-ricotta-noci-miele|Ricotta, noci e miele|s|3|1|ricotta:80,noci:10,miele:6|Servi la ricotta con le noci spezzate e il miele.
m-mela-cannella-forno|Mela al forno alla cannella|s|25|1|mela:180,cannella:0.5,uvetta:8|Taglia la mela a spicchi e disponila in teglia.;Aggiungi cannella e uvetta.;Cuoci in forno a 180 °C per 20 minuti.
m-banana-nocciole|Banana e nocciole|s|2|1|banana:100,nocciole:12|Servi la banana con le nocciole.
m-yogurt-pistacchi|Yogurt e pistacchi|s|2|1|yogurt:150,pistacchi:10,miele:5|Versa lo yogurt in una coppetta.;Completa con pistacchi e miele.
m-crostino-ricotta-miele|Crostino ricotta e miele|s|4|1|pane:40,ricotta:50,miele:6|Tosta il pane.;Spalma la ricotta e completa con il miele.
m-uovo-sodo-pomodorini|Uovo sodo e pomodorini|s|10|1|uova:55,pomodoro:100,olio:2|Rassoda l'uovo per 9 minuti.;Servi con i pomodorini e un filo d'olio.
m-sedano-ricotta|Sedano e ricotta|s|4|1|sedano:120,ricotta:50|Taglia il sedano a bastoncini.;Farcisci con la ricotta.
m-crudo-pera|Prosciutto crudo e pera|s|3|1|prosciuttocrudo:30,pera:150|Taglia la pera a spicchi.;Avvolgi con il prosciutto crudo.
m-crostino-tonno-olive|Crostino al tonno e olive|s|5|1|pane:40,tonno:40,olive:8,rucola:10|Tosta il pane.;Completa con tonno, olive a rondelle e rucola.
m-ceci-paprika|Ceci speziati alla paprika|s|20|1|ceci:120,paprika:1,olio:4,sale:0.3|Asciuga i ceci e condiscili con olio, paprika e sale.;Cuoci in forno a 200 °C per 15 minuti.
m-cetrioli-yogurt-menta|Cetrioli e yogurt alla menta|s|5|1|cetrioli:150,yogurt:100,menta:1|Taglia i cetrioli a cubetti.;Mescola con yogurt e menta tritata.
m-datteri-mandorle|Datteri e mandorle|s|1|1|datteri:30,mandorle:12|Servi i datteri con le mandorle.
m-kiwi-yogurt|Kiwi e yogurt|s|3|1|kiwi:120,yogurt:100|Sbuccia i kiwi e tagliali a pezzi.;Servi con lo yogurt.
m-barretta-avena-datteri|Barretta casalinga avena e datteri|s|25|1|avena:30,datteri:30,mandorle:10,miele:5|Frulla datteri, avena, mandorle e miele.;Stendi l'impasto in una teglia e cuoci in forno a 170 °C per 15 minuti.
m-pomodorini-feta|Pomodorini e feta|s|4|1|pomodoro:120,feta:30,origano:0.5|Taglia i pomodorini e la feta a cubetti.;Condisci con origano.
m-fiocchi-cetrioli|Fiocchi di latte e cetrioli|s|4|1|fiocchi:100,cetrioli:100,erbemiste:0.5|Taglia i cetrioli a cubetti.;Uniscili ai fiocchi di latte e alle erbe.
m-arancia-yogurt|Arancia e yogurt|s|3|1|arancia:150,yogurt:100|Sbuccia l'arancia e tagliala a pezzi.;Servi con lo yogurt.
m-torta-yogurt-limone|Torta allo yogurt e limone|x|50|3|farina:40,yogurt:50,uova:25,zucchero:15,limone:5,lievito:2,olio:5|Sbatti uova e zucchero, unisci yogurt, olio e limone.;Incorpora farina e lievito.;Cuoci in forno a 180 °C per 35 minuti.
m-torta-mele-cannella|Torta di mele e cannella|x|55|3|mela:120,farina:30,uova:25,zucchero:15,cannella:0.5,lievito:2,latte:20|Sbatti uova e zucchero, unisci latte, farina e lievito.;Aggiungi le mele a cubetti e la cannella.;Cuoci in forno a 180 °C per 40 minuti.
m-brownie-fondente|Brownie al cioccolato fondente|x|35|2|fondente85:20,burro:10,uova:30,zucchero:15,farina:10,nocciole:8|Sciogli cioccolato e burro.;Unisci uova, zucchero, farina e nocciole tritate.;Cuoci in forno a 175 °C per 18 minuti.
m-biscotti-frolla|Biscotti di frolla|x|40|2|farina:35,burro:20,zucchero:15,uova:10,vaniglia:0.2|Impasta tutti gli ingredienti e lascia riposare 30 minuti.;Stendi, taglia i biscotti e cuoci in forno a 180 °C per 12 minuti.
m-crostatina-marmellata|Crostatina alla marmellata|x|50|3|farina:45,burro:20,zucchero:12,uova:15,marmellata:30|Impasta farina, burro, zucchero e uovo e lascia riposare.;Stendi in una teglia e riempi di marmellata.;Cuoci in forno a 180 °C per 25 minuti.
m-panna-cotta-vaniglia|Panna cotta alla vaniglia|x|20|2|panna:100,latte:30,zucchero:12,collapesce:1,vaniglia:0.2|Scalda panna, latte, zucchero e vaniglia.;Sciogli la colla di pesce ammollata.;Versa negli stampini e raffredda 4 ore.
m-mousse-cacao-avocado|Mousse al cacao e avocado|x|10|1|avocado:60,cacao:8,sciroppoacero:15,latte:30|Frulla tutti gli ingredienti fino a ottenere una crema.;Lascia riposare in frigo 30 minuti.
m-cheesecake-vasetto|Cheesecake in vasetto|x|15|1|biscotti:30,ricotta:80,yogurt:60,zucchero:10,frutti:50|Sbriciola i biscotti sul fondo del vasetto.;Mescola ricotta, yogurt e zucchero e versa sopra.;Completa con i frutti di bosco.
m-budino-cioccolato|Budino al cioccolato|x|15|2|latte:150,maizena:12,cacao:8,zucchero:15|Mescola maizena, cacao e zucchero con un po' di latte freddo.;Unisci il resto del latte caldo e cuoci mescolando finché si addensa.;Versa in coppette e raffredda.
m-gelato-banana-cacao|Gelato di banana e cacao|x|5|1|banana:150,cacao:5,mandorle:8|Congela la banana a rondelle.;Frulla con cacao fino a ottenere una crema.;Completa con le mandorle.
m-sorbetto-limone|Sorbetto al limone|x|15|2|limone:40,zucchero:25|Sciogli lo zucchero in acqua calda e lascia raffreddare.;Unisci il succo di limone e metti in freezer mescolando ogni 30 minuti.
m-pesche-vino-bianco|Pesche al vino bianco|x|20|1|pesca:170,vinobianco:30,zuccherocanna:10|Taglia le pesche a spicchi.;Cuoci con vino e zucchero per 10 minuti.
m-fragole-balsamico|Fragole all'aceto balsamico|x|5|1|fragole:200,balsamico:5,zucchero:5|Taglia le fragole.;Condisci con balsamico e zucchero e lascia riposare 10 minuti.
m-mele-cotte-cannella|Mele cotte alla cannella|x|20|1|mela:200,cannella:0.5,miele:8|Taglia le mele a pezzi e cuocile in poca acqua per 15 minuti.;Completa con cannella e miele.
m-pere-cotte-vaniglia|Pere cotte alla vaniglia|x|25|1|pera:200,vaniglia:0.2,zuccherocanna:8|Cuoci le pere a metà in poca acqua con vaniglia e zucchero per 20 minuti.
m-torta-cocco|Torta al cocco|x|50|3|cocco:20,uova:30,zucchero:15,farina:25,yogurt:40,lievito:2|Sbatti uova e zucchero, unisci yogurt, farina, cocco e lievito.;Cuoci in forno a 180 °C per 35 minuti.
m-biscotti-mandorle-morbidi|Biscotti morbidi alle mandorle|x|30|2|farinamandorle:30,zucchero:15,uova:20,limone:3|Mescola farina di mandorle, zucchero, albume e scorza di limone.;Forma delle palline e cuoci in forno a 170 °C per 15 minuti.
m-tiramisu-fragole|Tiramisù alle fragole|x|20|2|savoiardi:25,mascarpone:35,fragole:100,zucchero:8|Lavora il mascarpone con lo zucchero.;Alterna savoiardi, crema e fragole a pezzetti.;Raffredda 2 ore.
m-yogurt-crumble|Yogurt con crumble|x|20|1|yogurt:150,avena:25,burro:8,miele:8|Mescola avena, burro e miele e tosta in padella 5 minuti.;Lascia raffreddare e sbriciola sullo yogurt.
m-pancake-americani|Pancake americani|x|20|2|farina:50,latte:80,uova:30,zucchero:10,lievito:3,burro:5,sciroppoacero:15|Mescola farina, zucchero e lievito con latte, uovo e burro fuso.;Cuoci in padella antiaderente.;Servi con lo sciroppo d'acero.
m-crespelle-marmellata|Crespelle dolci con marmellata|x|25|2|farina:40,uova:50,latte:100,marmellata:25|Sbatti farina, uova e latte e lascia riposare 15 minuti.;Cuoci le crespelle in padella.;Farciscile con la marmellata.
m-mousse-yogurt-limone|Mousse allo yogurt e limone|x|10|1|yogurt:120,panna:30,limone:5,zucchero:10|Monta la panna.;Unisci yogurt, limone e zucchero.;Raffredda 1 ora.
m-biscotti-avena-uvetta|Biscotti avena e uvetta|x|25|1|avena:35,uvetta:15,uova:20,miele:10,cannella:0.3|Mescola tutti gli ingredienti.;Forma i biscotti e cuoci in forno a 180 °C per 12 minuti.
m-torta-nocciole|Torta alle nocciole|x|50|3|nocciole:20,farina:20,uova:30,zucchero:15,burro:10,lievito:2|Frulla le nocciole.;Sbatti uova e zucchero e unisci burro fuso, nocciole, farina e lievito.;Cuoci in forno a 180 °C per 35 minuti.
m-granita-caffe|Granita al caffè|x|10|1|caffe:100,zucchero:15,panna:15|Zucchera il caffè freddo e metti in freezer mescolando ogni 30 minuti.;Servi con la panna.
m-pasta-limone-ricotta|Pasta al limone e ricotta|p|15|1|pasta:80,ricotta:60,limone:10,parmigiano:8,pepe:0.3|Lessa la pasta al dente.;Mescola la ricotta con scorza e succo di limone e un po' di acqua di cottura.;Condisci la pasta e completa con parmigiano e pepe.
m-pasta-zucchine-menta|Pasta zucchine e menta|p|20|1|pasta:80,zucchine:180,menta:1,pecorino:10,olio:8|Rosola le zucchine a rondelle con olio.;Lessa la pasta e saltala con le zucchine.;Completa con menta e pecorino.
m-pasta-pomodorini-crudi|Pasta con pomodorini crudi e basilico|p|15|1|pasta:80,pomodoro:150,basilico:2,olio:10,mozzarella:40|Taglia i pomodorini e condiscili con olio e basilico.;Lessa la pasta e mescola con i pomodorini e la mozzarella a cubetti.
m-spaghetti-broccoli-peperoncino|Spaghetti con broccoli, aglio e peperoncino|p|20|1|pasta:80,broccoli:150,aglio:5,peperoncino:0.5,olio:10|Lessa i broccoli e nella stessa acqua gli spaghetti.;Soffriggi aglio e peperoncino in olio.;Salta tutto insieme.
m-penne-arrabbiata|Penne all'arrabbiata|p|20|1|pasta:80,pelati:150,aglio:5,peperoncino:0.5,olio:8,prezzemolo:1|Soffriggi aglio e peperoncino in olio.;Aggiungi i pelati e cuoci 12 minuti.;Condisci le penne e completa con prezzemolo.
m-pasta-tonno-capperi|Pasta tonno, capperi e olive|p|20|1|pasta:80,tonno:60,capperi:5,olive:10,pomodoro:100,olio:6|Cuoci i pomodorini in padella con olio.;Aggiungi tonno, capperi e olive.;Salta la pasta lessata nel condimento.
m-ravioli-burro-salvia|Ravioli burro e salvia|p|15|1|ravioli:150,burro:12,salvia:1,parmigiano:8|Lessa i ravioli.;Sciogli il burro con la salvia.;Condisci e completa con parmigiano.
m-pasta-ricotta-noci|Pasta ricotta e noci|p|15|1|pasta:80,ricotta:60,noci:12,parmigiano:6|Lessa la pasta.;Mescola la ricotta con un po' di acqua di cottura.;Condisci e completa con noci spezzate e parmigiano.
m-pasta-ceci-rosmarino|Pasta e ceci al rosmarino|pd|30|1|pasta:55,ceci:140,rosmarino:1,pelati:50,olio:8,aglio:3|Soffriggi aglio e rosmarino in olio.;Aggiungi pelati e ceci e cuoci 10 minuti.;Cuoci la pasta nella zuppa.
m-pasta-patate-scamorza|Pasta e patate con scamorza|pd|35|1|pasta:55,patate:150,scamorza:30,cipolla:20,olio:6,pelati:40|Soffriggi la cipolla e aggiungi patate a cubetti e pelati.;Cuoci con acqua per 15 minuti.;Unisci la pasta e a fine cottura la scamorza.
m-riso-limone-gamberi|Riso al limone e gamberi|p|25|1|riso:75,gamberi:120,limone:10,prezzemolo:2,olio:8|Lessa il riso.;Salta i gamberi in padella con olio e succo di limone.;Unisci il riso e completa con prezzemolo.
m-riso-curry-pollo|Riso al curry e pollo|p|25|1|riso:70,pollo:110,curry:3,piselli:60,olio:6|Lessa il riso.;Rosola il pollo a bocconcini con curry e piselli.;Unisci il riso.
m-riso-cantonese|Riso alla cantonese|p|25|1|riso:70,uova:55,prosciutto:30,piselli:50,salsasoia:8,olio:5|Lessa il riso e raffreddalo.;Prepara una frittata sottile e tagliala a striscioline.;Salta riso, piselli e prosciutto e unisci la frittata e la salsa di soia.
m-insalata-riso-tonno-mais|Insalata di riso, tonno e mais|p|25|1|riso:75,tonno:60,mais:40,pomodoro:80,olive:10,olio:8|Lessa il riso e raffreddalo.;Unisci tonno, mais, pomodori e olive.;Condisci con olio.
m-risotto-limone|Risotto al limone|p|30|2|riso:80,limone:10,burro:8,parmigiano:15,brodo:250,cipolla:20|Soffriggi la cipolla.;Tosta il riso e cuoci con il brodo.;Manteca con burro, parmigiano e scorza di limone.
m-risotto-spinaci-gorgonzola|Risotto spinaci e gorgonzola|d|35|2|riso:80,spinaci:100,gorgonzola:30,brodo:250,cipolla:20,olio:5|Soffriggi la cipolla e tosta il riso.;Cuoci con il brodo e unisci gli spinaci a metà cottura.;Manteca con il gorgonzola.
m-farro-pomodorini-mozzarella|Insalata di farro, pomodorini e mozzarella|p|30|1|farro:70,pomodoro:100,mozzarella:50,basilico:2,olio:8|Lessa il farro e lascialo raffreddare.;Unisci pomodorini, mozzarella e basilico.;Condisci con olio.
m-farro-zucchine-gamberi|Farro con zucchine e gamberi|pd|30|1|farro:70,zucchine:120,gamberi:100,olio:8|Lessa il farro.;Rosola zucchine e gamberi in padella.;Unisci il farro.
m-couscous-verdure-ceci|Couscous con verdure e ceci|pd|20|1|couscous:70,ceci:100,zucchine:100,carote:50,curcuma:0.5,olio:8|Idrata il couscous con acqua calda e curcuma.;Salta le verdure a cubetti.;Unisci ceci e couscous.
m-orzo-verdure-feta|Orzo con verdure e feta|pd|30|1|orzo:70,zucchine:100,peperoni:80,feta:30,olio:8|Lessa l'orzo.;Cuoci le verdure a cubetti in padella.;Unisci l'orzo e completa con la feta.
m-polenta-funghi|Polenta ai funghi|pd|35|1|polenta:70,funghi:200,aglio:3,prezzemolo:2,olio:8,parmigiano:10|Prepara la polenta.;Trifola i funghi con aglio e olio.;Servi la polenta con i funghi, prezzemolo e parmigiano.
m-gnocchi-burro-salvia|Gnocchi burro e salvia|p|15|1|gnocchi:200,burro:12,salvia:1,parmigiano:10,insalata:60|Lessa gli gnocchi.;Sciogli il burro con la salvia e condisci.;Servi con insalata.
m-gnocchi-zucca|Gnocchi alla zucca|p|30|1|gnocchi:180,zucca:150,cipolla:20,parmigiano:10,olio:6|Cuoci la zucca con la cipolla e frullala.;Lessa gli gnocchi e condiscili con la crema.
m-noodles-uova-verdure|Noodles saltati con uova e verdure|pd|20|1|noodles:70,uova:55,carote:50,cappuccio:80,salsasoia:10,olio:5|Idrata i noodles.;Salta le verdure a striscioline.;Unisci uovo sbattuto e noodles e condisci con la salsa di soia.
m-noodles-gamberi-lime|Noodles di riso con gamberi e lime|pd|20|1|noodles:70,gamberi:110,lime:15,carote:50,salsasoia:8,zenzero:2|Idrata i noodles.;Salta gamberi, carote e zenzero.;Unisci i noodles e condisci con lime e salsa di soia.
m-pad-thai-light|Pad thai leggero|pd|25|2|noodles:70,gamberi:100,uova:50,burroarachidi:10,lime:10,salsasoia:8|Idrata i noodles.;Salta i gamberi e unisci l'uovo.;Aggiungi noodles, burro di arachidi, lime e salsa di soia.
m-panino-hummus-verdure|Panino con hummus e verdure grigliate|p|15|1|pane:100,hummus:40,zucchine:80,melanzane:60,rucola:10|Griglia zucchine e melanzane a fette.;Spalma l'hummus nel pane.;Farcisci con le verdure e la rucola.
m-panino-pollo-yogurt|Panino con pollo e yogurt alle erbe|p|15|1|pane:100,pollo:90,yogurt:30,erbemiste:1,insalata:30|Cuoci il pollo a fettine.;Mescola yogurt ed erbe.;Farcisci il pane con pollo, salsa e insalata.
m-piadina-verdure-scamorza|Piadina con verdure e scamorza|p|15|1|piadina:90,scamorza:50,peperoni:80,zucchine:80,olio:3|Griglia peperoni e zucchine.;Scalda la piadina con la scamorza.;Farcisci con le verdure.
m-piadina-tonno-rucola|Piadina tonno e rucola|p|8|1|piadina:90,tonno:60,pomodoro:60,rucola:15|Scalda la piadina.;Farcisci con tonno, pomodoro e rucola.
m-wrap-ceci-yogurt|Wrap di ceci e yogurt|p|15|1|tortilla:120,ceci:100,yogurt:40,cetrioli:50,aglio:1,paprika:0.5|Schiaccia i ceci con paprika.;Spalma sulla tortilla lo yogurt con aglio.;Aggiungi ceci e cetrioli e arrotola.
m-wrap-pollo-insalata|Wrap pollo e insalata|p|15|1|tortilla:120,pollo:90,romana:50,parmigiano:8,yogurt:30,limone:3|Cuoci il pollo a strisce.;Mescola yogurt e limone.;Farcisci la tortilla con tutto e arrotola.
m-toast-prosciutto-scamorza|Toast prosciutto e scamorza|p|8|1|pane:100,prosciutto:50,scamorza:40,insalata:30|Farcisci il pane con prosciutto e scamorza.;Scalda in piastra finché il formaggio fonde.;Servi con insalata.
m-tramezzino-tonno-uova|Tramezzini tonno e uova|p|10|1|pane:100,tonno:50,uova:55,yogurt:20,insalata:20|Rassoda l'uovo.;Mescola tonno, yogurt e uovo a pezzetti.;Farcisci il pane con il composto e l'insalata.
m-insalata-caesar-light|Insalata Caesar leggera|p|20|1|romana:120,pollo:100,parmigiano:10,pane:30,yogurt:30,limone:5,acciughe:3|Cuoci il pollo e taglialo a strisce.;Prepara la salsa con yogurt, limone e acciughe.;Componi l'insalata con crostini e parmigiano.
m-insalata-greca|Insalata greca|p|10|1|cetrioli:100,pomodoro:120,feta:50,olive:15,cipolla:20,origano:0.5,olio:8,pane:60|Taglia le verdure a pezzi.;Aggiungi feta e olive.;Condisci con olio e origano e servi con il pane.
m-caprese-pane|Caprese con pane|p|8|1|pomodoro:200,mozzarella:100,basilico:2,olio:8,pane:60|Taglia pomodoro e mozzarella a fette.;Condisci con basilico e olio.;Servi con il pane.
m-insalata-nizzarda|Insalata nizzarda|p|20|1|tonno:70,uova:55,fagiolini:100,patate:100,pomodoro:80,olive:10,olio:8|Lessa fagiolini e patate e rassoda l'uovo.;Unisci pomodori, tonno e olive.;Condisci con olio.
m-insalata-cavolo-mela|Insalata di cavolo, carote e mela|p|15|1|cappuccio:100,carote:60,mela:80,yogurt:60,noci:10,pane:60|Affetta sottile cavolo e mela e grattugia le carote.;Condisci con yogurt.;Completa con le noci e servi con il pane.
m-insalata-spinaci-uova|Insalata di spinaci, uova e noci|p|15|1|spinaci:80,uova:110,noci:10,pomodoro:80,pane:60,balsamico:5|Rassoda le uova.;Mescola spinaci crudi, pomodori e noci.;Aggiungi le uova a spicchi e condisci con balsamico.
m-insalata-ceci-tonno|Insalata di ceci e tonno|p|10|1|ceci:130,tonno:60,cipolla:20,pomodoro:80,prezzemolo:2,olio:6,pane:50|Scola ceci e tonno.;Mescola con cipolla, pomodori e prezzemolo.;Condisci con olio e servi con il pane.
m-insalata-quinoa-avocado|Insalata di quinoa e avocado|pd|25|1|quinoa:70,avocado:50,pomodoro:80,mais:30,lime:10,olio:5|Lessa la quinoa e raffreddala.;Unisci avocado, pomodori e mais.;Condisci con lime e olio.
m-insalata-pollo-mela-noci|Insalata di pollo, mela e noci|p|15|1|pollo:110,mela:80,noci:10,romana:80,yogurt:30,pane:50|Cuoci il pollo e taglialo a strisce.;Mescola con romana, mela a cubetti e noci.;Condisci con yogurt.
m-insalata-salmone-finocchi|Insalata di salmone e finocchi|p|15|1|salmoneaf:60,finocchi:150,arancia:80,olive:10,pane:60|Affetta finocchi e arancia.;Aggiungi salmone a striscioline e olive.;Servi con il pane.
m-insalata-mare|Insalata di mare|p|25|2|calamari:100,gamberi:80,cozze:60,sedano:30,limone:10,olio:8,pane:60|Lessa calamari, gamberi e cozze per pochi minuti.;Unisci il sedano a rondelle.;Condisci con olio e limone.
m-zuppa-orzo-verdure|Zuppa d'orzo e verdure|pd|40|1|orzo:50,carote:60,sedano:40,patate:80,fagioli:60,olio:8|Taglia le verdure a dadini e cuocile in acqua 20 minuti.;Aggiungi orzo e fagioli e cuoci 20 minuti.
m-passato-verdure-crostini|Passato di verdure con crostini|pd|35|1|patate:100,carote:60,zucchine:100,sedano:30,pane:50,olio:8,parmigiano:8|Cuoci le verdure in acqua e frullale.;Servi con crostini di pane tostato, olio e parmigiano.
m-crema-piselli-menta|Crema di piselli e menta|pd|20|1|piselli:200,patate:60,menta:1,olio:8,pane:60,yogurt:20|Cuoci piselli e patate in acqua.;Frulla con la menta.;Servi con yogurt e pane tostato.
m-ribollita-light|Ribollita leggera|pd|45|1|fagioli:100,verza:150,carote:40,pane:60,olio:8,pelati:50|Soffriggi le carote e aggiungi verza, pelati e fagioli.;Cuoci 30 minuti.;Versa sul pane raffermo a fette.
m-zuppa-lenticchie-zucca|Zuppa di lenticchie e zucca|pd|35|1|lenticchie:130,zucca:150,carote:30,cipolla:20,curcuma:0.5,olio:8|Soffriggi cipolla e carote.;Aggiungi zucca, lenticchie, curcuma e acqua.;Cuoci 25 minuti.
m-pastina-brodo-uovo|Pastina in brodo con uovo|p|15|1|pasta:50,brodo:300,uova:55,parmigiano:10|Porta a bollore il brodo e cuoci la pastina.;Aggiungi l'uovo sbattuto mescolando.;Completa con parmigiano.
m-vellutata-cavolfiore-curry|Vellutata di cavolfiore e curry|pd|30|1|cavolfiore:250,patate:80,curry:2,olio:8,pane:60,ceci:60|Cuoci cavolfiore e patate in acqua.;Frulla con il curry.;Servi con ceci e pane tostato.
m-frittata-zucchine-pane|Frittata di zucchine con pane|p|20|1|uova:110,zucchine:150,parmigiano:10,pane:60,olio:5|Rosola le zucchine a rondelle.;Versa le uova sbattute con il parmigiano.;Cuoci 5 minuti per lato.
m-tortino-patate-tonno|Tortino di patate e tonno|p|35|2|patate:200,tonno:60,uova:25,pangrattato:10,prezzemolo:2,olio:5|Lessa e schiaccia le patate.;Mescola con tonno, uovo e prezzemolo.;Forma i tortini e cuoci in forno a 200 °C per 20 minuti.
m-hamburger-ceci-pane|Hamburger di ceci con insalata|p|30|1|ceci:150,pangrattato:15,uova:20,paprika:0.5,pane:70,insalata:50,olio:5|Schiaccia i ceci con uovo, pangrattato e paprika.;Forma gli hamburger e cuoci in padella.;Servi nel pane con l'insalata.
m-bruschette-miste|Bruschette miste|p|15|1|pane:100,pomodoro:100,ricotta:50,basilico:2,olio:6,aglio:2|Tosta il pane e strofina con l'aglio.;Condisci metà con pomodoro e basilico e metà con ricotta.
m-tofu-marinato-riso|Tofu marinato con riso e cetrioli|pd|25|1|tofu:130,riso:70,cetrioli:80,salsasoia:10,zenzero:2,sesamo:5|Marina il tofu con salsa di soia e zenzero.;Cuocilo in padella.;Servi con riso, cetrioli e sesamo.
m-pollo-limone-rosmarino|Pollo al limone e rosmarino|d|35|1|pollo:150,limone:15,rosmarino:1,patate:200,olio:8|Disponi il pollo e le patate a cubetti in teglia.;Condisci con limone, rosmarino e olio.;Cuoci in forno a 200 °C per 30 minuti.
m-pollo-paprika-yogurt|Pollo alla paprika e yogurt|d|30|1|pollo:150,yogurt:50,paprika:2,riso:60,zucchine:100|Marina il pollo a cubetti con yogurt e paprika.;Cuocilo in padella con le zucchine.;Servi con il riso lessato.
m-pollo-curry-cocco|Pollo al curry e latte di cocco|d|30|2|pollo:140,lattecocco:50,curry:4,riso:60,spinaci:80|Rosola il pollo a bocconcini.;Aggiungi curry, latte di cocco e spinaci e cuoci 10 minuti.;Servi con il riso.
m-pollo-piselli|Pollo con piselli|d|35|1|pollo:150,piselli:120,cipolla:30,olio:8,pane:60,vinobianco:10|Rosola il pollo con la cipolla e sfuma con il vino.;Aggiungi i piselli e cuoci 20 minuti.;Servi con il pane.
m-pollo-miele-senape|Pollo al forno miele e senape|d|40|1|pollo:150,miele:8,senape:8,patate:200,broccoli:100|Spennella il pollo con miele e senape.;Cuoci in forno con le patate a 200 °C per 30 minuti.;Servi con i broccoli lessati.
m-pollo-zenzero-saltato|Pollo saltato con zenzero e verdure|d|20|1|pollo:140,zenzero:3,peperoni:100,carote:50,salsasoia:10,riso:60|Lessa il riso.;Salta il pollo a strisce con zenzero e verdure.;Sfuma con la salsa di soia.
m-involtini-pollo-prosciutto|Involtini di pollo e prosciutto|d|35|2|pollo:140,prosciutto:30,scamorza:30,olio:6,spinaci:150,patate:100|Appiattisci il pollo e farcisci con prosciutto e scamorza.;Arrotola e fissa con uno stecchino.;Cuoci in padella 15 minuti e servi con spinaci e patate.
m-tacchino-pomodoro-polenta|Bocconcini di tacchino al pomodoro|d|30|1|tacchino:150,pelati:120,cipolla:20,olio:8,polenta:50,origano:0.5|Rosola il tacchino a bocconcini con la cipolla.;Aggiungi pelati e origano e cuoci 15 minuti.;Servi con la polenta.
m-tacchino-funghi|Tacchino ai funghi|d|25|1|tacchino:140,funghi:150,prezzemolo:2,olio:8,pane:60,vinobianco:10|Rosola il tacchino a fettine.;Aggiungi i funghi e il vino e cuoci 10 minuti.;Completa con prezzemolo e servi con il pane.
m-tacchino-peperoni|Tacchino e peperoni in padella|d|25|1|tacchino:140,peperoni:200,cipolla:20,olio:8,pane:60|Rosola cipolla e peperoni a strisce.;Aggiungi il tacchino a bocconcini e cuoci 12 minuti.
m-polpette-tacchino-zucchine|Polpette di tacchino e zucchine|d|35|2|macinatotacchino:130,zucchine:100,pangrattato:15,uova:20,parmigiano:8,pelati:100,pane:40|Impasta carne, zucchine grattugiate, uovo, pangrattato e parmigiano.;Forma le polpette e rosolale.;Cuocile nei pelati per 15 minuti.
m-hamburger-manzo-patate|Hamburger di manzo con patate al forno|d|35|1|macinato:130,uova:15,pangrattato:10,patate:200,insalata:50,olio:6|Impasta carne, uovo e pangrattato e forma gli hamburger.;Cuoci le patate a cubetti in forno a 200 °C per 30 minuti.;Cuoci gli hamburger in padella e servi con insalata.
m-tagliata-rucola-grana|Tagliata di manzo con rucola e grana|d|20|1|manzo:150,rucola:50,parmigiano:15,olio:8,pane:50,balsamico:5|Cuoci la carne sulla piastra bollente.;Taglia a fette.;Servi su rucola con scaglie di grana e balsamico.
m-manzo-saltato-verdure|Manzo saltato alle verdure|d|20|1|manzo:130,peperoni:100,broccoli:100,salsasoia:10,zenzero:2,riso:60|Lessa il riso.;Salta il manzo a strisce con le verdure e lo zenzero.;Sfuma con la salsa di soia.
m-spezzatino-patate|Spezzatino di manzo con patate|d|90|2|manzo:140,patate:200,carote:50,pelati:80,vinobianco:15,rosmarino:1,olio:6|Rosola la carne a cubetti e sfuma con il vino.;Aggiungi pelati, carote, rosmarino e acqua e cuoci 50 minuti.;Unisci le patate e cuoci altri 25 minuti.
m-arista-forno|Arista di maiale al forno|d|60|2|maiale:150,rosmarino:1,aglio:3,patate:200,olio:8,vinobianco:15|Steccala con aglio e rosmarino.;Cuoci in forno a 180 °C con le patate e il vino per 50 minuti.
m-lonza-mele-cipolle|Lonza con mele e cipolle|d|35|1|maiale:140,mela:100,cipolla:40,olio:6,polenta:50|Rosola la lonza a fettine.;Aggiungi cipolla e mela a spicchi e cuoci 15 minuti.;Servi con la polenta.
m-vitello-funghi|Vitello ai funghi|d|25|1|vitello:140,funghi:150,prezzemolo:2,olio:8,patate:150|Rosola il vitello a fettine.;Aggiungi i funghi e cuoci 10 minuti.;Servi con patate lessate.
m-vitello-capperi|Fettine di vitello ai capperi|d|25|1|vitello:140,capperi:5,limone:10,olio:8,farina:6,patate:150|Infarina le fettine e rosolale in padella.;Aggiungi capperi e limone e cuoci 5 minuti.;Servi con patate lessate.
m-coniglio-olive-pomodorini|Coniglio alle olive e pomodorini|d|50|2|coniglio:160,olive:20,pomodoro:100,rosmarino:1,olio:8,polenta:50|Rosola il coniglio a pezzi con rosmarino.;Aggiungi pomodorini e olive e cuoci 35 minuti.;Servi con la polenta.
m-spiedini-tacchino-peperoni|Spiedini di tacchino e peperoni|d|25|1|tacchino:150,peperoni:120,cipolla:30,olio:8,couscous:50|Infilza tacchino, peperoni e cipolla negli spiedini.;Cuoci in padella o in forno.;Servi con il couscous idratato.
m-salmone-yogurt-erbe|Salmone al forno con salsa allo yogurt|d|25|1|salmone:130,yogurt:40,erbemiste:1,limone:5,patate:150,fagiolini:100|Cuoci il salmone in forno a 190 °C per 15 minuti.;Mescola yogurt, erbe e limone.;Servi con patate e fagiolini lessati.
m-salmone-curry-cocco|Salmone al curry e latte di cocco|d|25|2|salmone:130,lattecocco:40,curry:3,riso:60,spinaci:100|Rosola il salmone a pezzi.;Aggiungi curry e latte di cocco e cuoci 8 minuti.;Servi con riso e spinaci.
m-salmone-lenticchie|Salmone con lenticchie|d|25|1|salmone:130,lenticchie:120,rucola:30,olio:5,balsamico:3|Cuoci il salmone in padella 4 minuti per lato.;Scalda le lenticchie con un filo d'olio.;Servi con rucola e balsamico.
m-salmone-cartoccio-zucchine|Salmone in cartoccio con zucchine|d|30|1|salmone:130,zucchine:150,pomodoro:80,olive:10,olio:6,pane:50|Disponi salmone e verdure nella carta forno.;Chiudi e cuoci in forno a 190 °C per 20 minuti.
m-merluzzo-pomodoro-olive|Merluzzo in umido con olive|d|25|1|merluzzo:170,pelati:120,olive:15,capperi:3,olio:8,polenta:50|Cuoci pelati, olive e capperi per 10 minuti.;Aggiungi il merluzzo e cuoci 8 minuti.;Servi con la polenta.
m-merluzzo-patate-forno|Merluzzo e patate al forno|d|40|1|merluzzo:170,patate:200,pomodoro:80,prezzemolo:2,olio:8|Disponi patate a fette e pomodori in teglia.;Cuoci a 200 °C per 20 minuti.;Aggiungi il merluzzo e cuoci altri 12 minuti.
m-merluzzo-zafferano-porri|Merluzzo allo zafferano con porri|d|25|2|merluzzo:170,porri:120,zafferano:0.1,olio:8,riso:50|Stufa i porri a rondelle.;Aggiungi lo zafferano e il merluzzo e cuoci 8 minuti.;Servi con il riso lessato.
m-orata-pomodorini-capperi|Orata ai pomodorini e capperi|d|35|2|orata:170,pomodoro:150,capperi:4,olive:10,olio:8,pane:50|Disponi l'orata in teglia con pomodorini, capperi e olive.;Cuoci in forno a 190 °C per 25 minuti.
m-platessa-limone|Platessa al limone|d|20|1|platessa:180,limone:15,burro:8,prezzemolo:2,patate:150,fagiolini:100|Lessa patate e fagiolini.;Cuoci la platessa in padella con burro e limone.;Completa con prezzemolo.
m-sgombro-patate-tiepida|Insalata tiepida di sgombro e patate|d|20|1|sgombro:80,patate:200,fagiolini:100,cipolla:20,olio:6,aceto:5|Lessa patate e fagiolini.;Unisci sgombro sgocciolato e cipolla.;Condisci con olio e aceto.
m-gamberi-aglio-peperoncino|Gamberi aglio e peperoncino con polenta|d|20|1|gamberi:150,aglio:5,peperoncino:0.3,prezzemolo:2,olio:8,polenta:60|Prepara la polenta.;Salta i gamberi con aglio e peperoncino.;Servi con prezzemolo.
m-gamberi-curry-cocco|Gamberi al curry e latte di cocco|d|20|2|gamberi:150,lattecocco:40,curry:3,riso:60,piselli:60|Lessa il riso.;Cuoci i gamberi con curry e latte di cocco 6 minuti.;Servi con riso e piselli.
m-calamari-ripieni|Calamari ripieni|d|50|3|calamari:200,pangrattato:20,uova:20,prezzemolo:2,pelati:100,olio:8|Farcisci i calamari con pangrattato, uovo e prezzemolo.;Chiudili con uno stecchino.;Cuocili nei pelati per 25 minuti.
m-calamari-piselli|Calamari e piselli in umido|d|35|2|calamari:180,piselli:120,pelati:60,cipolla:20,olio:8,pane:60|Soffriggi la cipolla e aggiungi i calamari a rondelle.;Unisci pelati e piselli e cuoci 25 minuti.
m-cozze-gratinate|Cozze gratinate|d|30|2|cozze:250,pangrattato:20,prezzemolo:2,aglio:3,olio:8,pane:50|Apri le cozze e tieni una valva.;Condisci con pangrattato, prezzemolo, aglio e olio.;Gratina in forno a 200 °C per 8 minuti.
m-polpettine-tonno-patate|Polpettine di tonno e patate|d|35|2|tonno:100,patate:200,uova:20,pangrattato:15,prezzemolo:2,insalata:60|Lessa e schiaccia le patate.;Mescola con tonno, uovo e prezzemolo.;Forma le polpettine e cuoci in forno a 200 °C per 15 minuti.
m-polpette-merluzzo|Polpette di merluzzo|d|35|2|merluzzo:150,patate:120,uova:20,pangrattato:15,limone:5,insalata:80|Lessa merluzzo e patate e schiacciali.;Mescola con uovo, pangrattato e limone.;Forma le polpette e cuocile in forno a 200 °C per 15 minuti.
m-pasta-gamberi-zafferano|Pasta allo zafferano con gamberi|d|25|2|pasta:80,gamberi:120,zafferano:0.1,panna:20,olio:5|Rosola i gamberi in padella.;Scioglilo zafferano con la panna e unisci.;Salta la pasta lessata nel condimento.
m-linguine-scoglio|Linguine allo scoglio|d|35|2|pasta:80,cozze:80,vongole:80,calamari:60,gamberi:50,pelati:80,aglio:3,olio:8|Apri cozze e vongole in padella.;Aggiungi calamari, gamberi e pelati e cuoci 8 minuti.;Salta le linguine lessate nel sugo.
m-omelette-funghi|Omelette ai funghi|d|15|1|uova:110,funghi:150,prezzemolo:2,olio:5,pane:60|Trifola i funghi in padella.;Aggiungi le uova sbattute e piega l'omelette.;Servi con il pane.
m-uova-ripiene-tonno|Uova sode ripiene di tonno|d|25|1|uova:110,tonno:40,yogurt:20,capperi:3,insalata:80,pane:50|Rassoda le uova e dividile a metà.;Mescola i tuorli con tonno, yogurt e capperi.;Riempi le uova e servi con insalata e pane.
m-torta-rustica-zucchine|Torta rustica di zucchine|d|45|2|zucchine:250,uova:50,ricotta:50,parmigiano:12,farina:20|Grattugia le zucchine e strizzale.;Mescola con uova, ricotta, parmigiano e farina.;Cuoci in forno a 180 °C per 30 minuti.
m-parmigiana-light|Parmigiana di melanzane leggera|d|55|2|melanzane:300,passata:120,mozzarella:60,parmigiano:10,basilico:2,olio:8|Griglia le melanzane a fette.;Alterna strati di melanzane, passata e mozzarella.;Cuoci in forno a 200 °C per 25 minuti.
m-involtini-melanzane-ricotta|Involtini di melanzane e ricotta|d|40|2|melanzane:250,ricotta:80,passata:100,parmigiano:10,basilico:2,olio:8|Griglia le melanzane a fette.;Farciscile con ricotta e basilico e arrotola.;Cuoci in forno con la passata a 190 °C per 15 minuti.
m-zucchine-ripiene-ricotta-tonno|Zucchine ripiene di ricotta e tonno|d|40|2|zucchine:300,ricotta:60,tonno:50,pangrattato:10,parmigiano:8,olio:5|Svuota le zucchine.;Riempile con ricotta, tonno e polpa tritata.;Cospargi di pangrattato e cuoci in forno a 190 °C per 25 minuti.
m-peperoni-ripieni-quinoa|Peperoni ripieni di quinoa|d|50|2|peperoni:250,quinoa:50,feta:40,pelati:60,olio:6|Lessa la quinoa e mescola con feta e pelati.;Riempi i peperoni.;Cuoci in forno a 190 °C per 35 minuti.
m-pomodori-ripieni-riso|Pomodori ripieni di riso|d|45|2|pomodoro:300,riso:50,basilico:2,olio:8,patate:100,parmigiano:8|Svuota i pomodori e mescola la polpa con riso crudo, basilico e olio.;Riempili e disponi in teglia con le patate.;Cuoci in forno a 190 °C per 35 minuti.
m-funghi-ripieni|Funghi ripieni|d|35|2|funghi:250,pangrattato:15,parmigiano:10,prezzemolo:2,aglio:3,olio:8,pane:50|Stacca i gambi e tritali con aglio e prezzemolo.;Mescola con pangrattato e parmigiano e riempi i cappelle.;Cuoci in forno a 190 °C per 20 minuti.
m-cavolfiore-speziato-hummus|Cavolfiore speziato al forno con hummus|d|40|1|cavolfiore:300,paprika:1,curcuma:0.5,hummus:50,olio:8,pane:60|Condisci il cavolfiore a cimette con olio e spezie.;Cuoci in forno a 200 °C per 30 minuti.;Servi con hummus e pane.
m-broccoli-uova-pane|Broccoli, uova e pane|d|20|1|broccoli:250,uova:110,aglio:3,olio:8,pane:60|Lessa i broccoli e ripassali con aglio e olio.;Cuoci le uova al tegamino.;Servi con il pane.
m-verza-patate-scamorza|Verza e patate gratinate|d|40|1|verza:200,patate:150,scamorza:50,olio:6|Lessa verza e patate a pezzi.;Disponi in teglia con la scamorza.;Gratina in forno a 200 °C per 15 minuti.
m-fagiolini-pomodoro-uova|Fagiolini al pomodoro con uova|d|25|1|fagiolini:200,pelati:100,uova:110,olio:6,pane:50|Cuoci i fagiolini nei pelati per 15 minuti.;Rompi le uova sopra e cuoci coperto 5 minuti.
m-bietole-ceci|Bietole e ceci in padella|d|25|1|bietole:200,ceci:120,aglio:3,olio:8,pane:60|Soffriggi l'aglio.;Aggiungi bietole e ceci e cuoci 12 minuti.;Servi con il pane.
m-carciofi-patate-forno|Carciofi e patate al forno|d|40|1|carciofi:200,patate:200,prezzemolo:2,aglio:3,olio:8,uova:55|Taglia carciofi e patate e condiscili con olio, aglio e prezzemolo.;Cuoci in forno a 200 °C per 30 minuti.;Servi con l'uovo sodo.
m-zucca-lenticchie-forno|Zucca e lenticchie al forno|d|40|1|zucca:250,lenticchie:120,rosmarino:1,olio:8,feta:30|Cuoci la zucca a cubetti in forno con rosmarino e olio.;Unisci le lenticchie e completa con la feta.
m-melanzane-pomodoro-couscous|Melanzane al pomodoro con couscous|d|35|1|melanzane:200,pelati:100,couscous:60,basilico:2,olio:8,ricotta:30|Cuoci le melanzane a cubetti con i pelati.;Idrata il couscous.;Servi con ricotta e basilico.
m-chili-sin-carne|Chili sin carne|d|40|1|borlotti:120,mais:40,pelati:100,peperoni:80,cipolla:30,paprika:1,riso:50,olio:6|Soffriggi cipolla e peperoni.;Aggiungi pelati, fagioli, mais e paprika e cuoci 25 minuti.;Servi con il riso.
m-falafel-forno-yogurt|Falafel al forno con yogurt|d|45|2|ceci:150,farinaceci:15,aglio:3,prezzemolo:3,curcuma:0.3,yogurt:50,cetrioli:60,pane:60|Frulla ceci, aglio, prezzemolo e curcuma e unisci la farina di ceci.;Forma le polpettine e cuoci in forno a 200 °C per 25 minuti.;Servi con yogurt, cetrioli e pane.
m-piatto-hummus-verdure|Piatto di hummus con verdure e pane|d|15|1|hummus:80,carote:80,cetrioli:80,pomodoro:80,pane:80,feta:30|Taglia le verdure a bastoncini.;Servi con hummus, feta e pane tostato.
m-tofu-curry-cocco|Tofu al curry e latte di cocco|d|25|1|tofu:140,lattecocco:40,curry:3,riso:60,spinaci:100|Rosola il tofu a cubetti.;Aggiungi curry, latte di cocco e spinaci e cuoci 8 minuti.;Servi con il riso.
m-tofu-croccante-verdure|Tofu croccante con verdure|d|25|1|tofu:150,pangrattato:10,broccoli:150,carote:50,salsasoia:10,riso:60|Impana il tofu e cuocilo in padella.;Cuoci al vapore broccoli e carote.;Servi con riso e salsa di soia.
m-tempeh-pomodoro-polenta|Tempeh al pomodoro con polenta|d|25|1|tempeh:120,pelati:120,cipolla:20,polenta:50,olio:6|Rosola il tempeh a cubetti con la cipolla.;Aggiungi i pelati e cuoci 10 minuti.;Servi con la polenta.
m-seitan-funghi|Seitan ai funghi|d|25|1|seitan:130,funghi:150,prezzemolo:2,olio:6,patate:150|Rosola il seitan a fettine.;Aggiungi i funghi e cuoci 10 minuti.;Servi con patate lessate e prezzemolo.
m-lasagne-zucca-ricotta|Lasagne alla zucca e ricotta|d|75|3|farina:50,uova:30,zucca:200,ricotta:60,parmigiano:10,moscata:0.2|Prepara la sfoglia con farina e uova.;Cuoci e frulla la zucca con la noce moscata.;Alterna sfoglia, crema di zucca, ricotta e parmigiano.;Cuoci in forno a 180 °C per 30 minuti.
m-crespelle-spinaci|Crespelle agli spinaci|d|45|2|farina:40,uova:50,latte:100,spinaci:150,ricotta:60,parmigiano:10|Prepara le crespelle con farina, uova e latte.;Farciscile con spinaci e ricotta.;Cospargi di parmigiano e gratina in forno a 190 °C per 10 minuti.
m-polenta-concia|Polenta concia|d|35|1|polenta:70,gorgonzola:30,burro:8,insalata:80|Prepara la polenta.;Mescola con gorgonzola e burro.;Servi con l'insalata.
m-gnocchi-ricotta-spinaci|Gnocchi di ricotta e spinaci|d|45|3|ricotta:100,spinaci:100,farina:40,uova:20,parmigiano:15,burro:10|Mescola ricotta, spinaci tritati, farina, uovo e parmigiano.;Forma gli gnocchi e lessali finché salgono a galla.;Condisci con burro fuso.
m-rigatoni-ragù-bianco|Rigatoni al ragù bianco|d|40|2|pasta:80,macinato:70,vinobianco:15,carote:30,sedano:20,cipolla:20,parmigiano:8,olio:5|Prepara un soffritto e rosola la carne.;Sfuma con il vino e cuoci 20 minuti.;Condisci i rigatoni e completa col parmigiano.
m-carbonara-leggera|Carbonara leggera|d|25|2|pasta:80,uova:55,prosciutto:30,pecorino:12,pepe:0.5|Rosola il prosciutto a striscioline.;Sbatti uovo, pecorino e pepe.;Manteca la pasta lessata con l'uovo fuori dal fuoco.
m-pasta-salmone-panna|Pasta con salmone e panna|d|20|1|pasta:80,salmoneaf:50,panna:20,prezzemolo:2,pepe:0.2|Lessa la pasta.;Scalda salmone a striscioline con la panna.;Condisci la pasta e completa con prezzemolo.
m-minestra-riso-verza|Minestra di riso e verza|d|35|1|riso:50,verza:200,patate:60,parmigiano:10,olio:8|Cuoci verza e patate in acqua per 15 minuti.;Aggiungi il riso e cuoci 15 minuti.;Completa con olio e parmigiano.
m-riso-patate-cozze|Riso, patate e cozze|d|50|2|riso:60,patate:120,cozze:150,pomodoro:60,prezzemolo:2,olio:8|Disponi a strati patate, pomodori, riso e cozze in teglia.;Aggiungi acqua e olio.;Cuoci in forno a 190 °C per 40 minuti.
m-risotto-piselli-menta|Risotto piselli e menta|d|35|2|riso:80,piselli:120,menta:1,brodo:250,parmigiano:15,burro:8|Tosta il riso e cuoci con il brodo.;Unisci i piselli a metà cottura.;Manteca con burro, parmigiano e menta.
m-paella-verdure|Paella di verdure|d|45|2|riso:75,peperoni:100,piselli:60,carciofi:100,zafferano:0.1,brodo:200,olio:8|Rosola peperoni e carciofi.;Tosta il riso e aggiungi brodo e zafferano.;Cuoci 15 minuti e unisci i piselli.
m-couscous-pollo-ceci|Couscous di pollo e ceci|d|35|2|couscous:70,pollo:100,ceci:60,zucchine:80,carote:50,curcuma:0.5,olio:6|Cuoci pollo a bocconcini, verdure e ceci in poca acqua con curcuma.;Servi sul couscous idratato.
m-tajine-pollo-olive-limone|Tajine di pollo, olive e limone|d|50|2|pollo:150,olive:20,limone:10,cipolla:30,curcuma:0.5,couscous:50,olio:6|Rosola il pollo con la cipolla.;Aggiungi olive, limone, curcuma e acqua e cuoci 30 minuti.;Servi con il couscous.
m-pollo-arrosto-verdure|Pollo arrosto con verdure|d|60|2|pollo:160,patate:150,carote:60,cipolla:30,rosmarino:1,olio:8|Disponi pollo e verdure in teglia.;Condisci con olio e rosmarino.;Cuoci in forno a 200 °C per 45 minuti.
m-hamburger-salmone|Hamburger di salmone|d|25|1|salmone:140,pangrattato:15,uova:15,limone:5,insalata:60,pane:60|Trita il salmone e mescola con uovo, pangrattato e limone.;Forma gli hamburger e cuocili in padella 4 minuti per lato.;Servi con insalata e pane.
m-fish-tacos|Tacos di pesce|d|25|1|tortilla:120,merluzzo:130,cappuccio:50,yogurt:30,lime:10,avocado:30|Cuoci il merluzzo in padella e sfaldalo.;Scalda le tortillas.;Farciscile con pesce, cappuccio, avocado e yogurt al lime.
m-riso-tonno-sesamo|Ciotola di riso, tonno e sesamo|d|20|1|riso:70,tonno:80,edamame:50,cetrioli:50,sesamo:5,salsasoia:8|Lessa il riso.;Componi la ciotola con tonno, edamame e cetrioli.;Completa con sesamo e salsa di soia.
m-ramen-light|Ramen leggero con uova e verdure|d|25|2|noodles:70,brodo:300,uova:55,spinaci:60,salsasoia:10,pollo:60|Scalda il brodo con la salsa di soia.;Cuoci i noodles e rassoda l'uovo.;Servi con pollo a fettine, spinaci e uovo.
m-zuppa-thai-gamberi|Zuppa thai di gamberi e latte di cocco|d|25|2|gamberi:120,lattecocco:60,funghi:80,lime:10,zenzero:2,noodles:40,brodo:200|Scalda brodo, latte di cocco e zenzero.;Aggiungi funghi e gamberi e cuoci 5 minuti.;Unisci i noodles e il lime.
m-pollo-teriyaki-riso|Pollo teriyaki con riso|d|25|1|pollo:140,salsasoia:12,miele:8,zenzero:2,riso:70,broccoli:100|Lessa il riso e i broccoli.;Rosola il pollo a pezzi e sfuma con salsa di soia, miele e zenzero.;Servi con riso e broccoli.
n-porridge-fichi-datteri|Porridge datteri e pistacchi|c|8|1|avena:45,latte:200,datteri:20,pistacchi:10|Cuoci l'avena nel latte mescolando.;Completa con datteri a pezzetti e pistacchi.
n-overnight-mango-cocco|Overnight oats cocco e kiwi|c|5|1|avena:45,yogurt:125,latte:80,cocco:10,kiwi:100|Mescola avena, yogurt e latte e lascia in frigo tutta la notte.;Aggiungi kiwi e cocco.
n-skyr-pera-nocciole|Skyr con pera e nocciole|c,s|5|1|skyr:170,pera:130,nocciole:12,miele:8|Taglia la pera.;Unisci allo skyr con nocciole e miele.
n-toast-ricotta-fragole|Toast ricotta e fragole|c|7|1|pane:60,ricotta:70,fragole:100,miele:6|Tosta il pane.;Spalma la ricotta e aggiungi fragole e miele.
n-crepes-skyr-pesca|Crêpes con skyr e pesca|c|20|2|farina:40,uova:55,latte:80,skyr:80,pesca:100|Sbatti farina, uova e latte.;Cuoci le crêpes in padella.;Farcisci con skyr e pesca.
n-yogurt-melone-semi|Yogurt greco con melone e semi|c,s|4|1|yogurt:170,melone:150,semi:10|Taglia il melone a cubetti.;Unisci yogurt e semi.
n-pane-ricotta-fichi|Pane, ricotta e uva|c|5|1|pane:60,ricotta:80,uva:100,noci:10|Spalma la ricotta sul pane.;Completa con uva e noci.
n-gallette-skyr-banana|Gallette con skyr e banana|c,s|5|1|gallette:30,skyr:100,banana:100,cannella:1|Spalma lo skyr sulle gallette.;Aggiungi banana e cannella.
n-pera-pecorino|Pera e pecorino con noci|s|5|1|pera:150,pecorino:20,noci:10|Taglia la pera a fette.;Servi con pecorino e noci.
n-hummus-finocchi|Finocchi e carote con hummus|s|8|1|finocchi:100,carote:80,hummus:60|Taglia le verdure a bastoncini.;Servi con l'hummus.
n-edamame-sesamo|Edamame al sesamo|s|10|1|edamame:100,sesamo:5,salsasoia:5|Lessa gli edamame.;Condisci con salsa di soia e sesamo.
n-melone-fiocchi|Melone e fiocchi di latte|s|4|1|melone:200,fiocchi:100|Taglia il melone.;Servi con i fiocchi di latte.
n-mela-anacardi|Mela e anacardi|s|3|1|mela:150,anacardi:18|Taglia la mela a spicchi.;Accompagna con gli anacardi.
n-crostino-acciughe-pomodoro|Crostino al pomodoro e alici|s|8|1|pane:40,pomodoro:80,alici:30,olio:4,origano:1|Tosta il pane.;Aggiungi pomodoro, alici, olio e origano.
n-pasta-zucchine-pistacchi|Pasta zucchine e pistacchi|p|20|1|pasta:80,zucchine:180,pistacchi:15,parmigiano:8,olio:7|Lessa la pasta.;Salta le zucchine a rondelle in padella con olio.;Unisci la pasta con pistacchi e parmigiano.
n-pasta-cavolini-speck|Pasta con cavolini e speck|p|25|2|pasta:75,cavolini:150,speck:30,olio:5|Lessa pasta e cavolini tagliati.;Rosola lo speck in padella.;Salta tutto insieme con l'olio.
n-pasta-verza-ceci|Pasta integrale con verza e ceci|p|30|1|pastaint:70,verza:150,ceci:100,olio:10,rosmarino:1|Stufa la verza a strisce con olio e rosmarino.;Aggiungi i ceci.;Lessa la pasta e uniscila.
n-pasta-melanzane-tonno|Pasta melanzane e tonno|p|25|1|pasta:80,melanzane:150,tonno:70,pomodoro:100,olio:8|Rosola le melanzane a cubetti.;Aggiungi pomodoro e tonno.;Salta la pasta nel sugo.
n-gnocchi-radicchio-taleggio|Gnocchi radicchio e scamorza|p|20|1|gnocchi:180,radicchio:120,scamorza:40,olio:6|Stufa il radicchio con l'olio.;Lessa gli gnocchi.;Salta con la scamorza a cubetti.
n-orzotto-piselli-zafferano|Orzotto piselli e zafferano|p|35|2|orzo:75,piselli:120,zafferano:0.2,brodo:250,parmigiano:12|Tosta l'orzo e cuocilo con il brodo.;Aggiungi i piselli e lo zafferano.;Manteca con parmigiano.
n-risotto-carciofi|Risotto ai carciofi|p|35|2|riso:80,carciofi:150,brodo:300,parmigiano:15,olio:7|Rosola i carciofi a spicchi con l'olio.;Tosta il riso e cuocilo con il brodo.;Manteca con parmigiano.
n-farro-fagiolini-feta|Farro con fagiolini e feta|p|30|1|farro:70,fagiolini:150,feta:50,pomodoro:100,olio:7|Lessa farro e fagiolini.;Lascia raffreddare.;Condisci con feta, pomodorini e olio.
n-quinoa-gamberi-mais|Quinoa con gamberi, mais e zucchine|p|25|1|quinoa:70,gamberi:130,mais:50,zucchine:120,olio:8,lime:15|Lessa la quinoa.;Salta gamberi e zucchine in padella.;Unisci con mais, olio e lime.
n-riso-venere-salmone|Riso integrale con salmone e cetrioli|p|40|1|risoint:70,salmone:100,cetrioli:100,sesamo:5,salsasoia:8|Lessa il riso.;Cuoci il salmone in padella.;Componi con cetrioli, sesamo e soia.
n-cuscus-merguez-tacchino|Couscous speziato con tacchino e carote|p|25|1|couscous:70,tacchino:120,carote:120,uvetta:12,curcuma:2,olio:8|Idrata il couscous con acqua calda.;Rosola tacchino e carote con curcuma.;Unisci tutto con l'uvetta.
n-piadina-pollo-hummus|Piadina con pollo, hummus e carote|p|15|1|piadina:80,pollo:100,hummus:40,carote:60,insalata:40|Cuoci il pollo a strisce.;Scalda la piadina.;Farcisci con hummus, carote e insalata.
n-panino-uova-asparagi|Panino con frittata di asparagi|p|20|1|pane:90,uova:110,asparagi:100,olio:5|Scotta gli asparagi.;Cuoci la frittata in padella.;Farcisci il pane.
n-zuppa-orzo-borlotti|Zuppa di orzo e borlotti|p,d|40|1|orzo:50,borlotti:130,carote:60,sedano:40,brodo:300,olio:8|Taglia carote e sedano.;Cuoci l'orzo nel brodo con le verdure.;Aggiungi i borlotti e condisci.
n-pollo-arancia|Pollo all'arancia con finocchi|d|25|1|pollo:150,arancia:100,finocchi:200,olio:8,pane:50|Rosola il pollo in padella.;Sfuma con il succo d'arancia.;Servi con finocchi a fette e pane.
n-tacchino-senape|Tacchino alla senape con fagiolini|d|25|1|tacchino:150,senape:10,fagiolini:200,olio:8,pane:60|Lessa i fagiolini.;Rosola il tacchino e aggiungi la senape.;Servi con pane.
n-manzo-peperoni|Straccetti di manzo e peperoni|d|20|1|manzo:130,peperoni:200,olio:10,pane:60|Taglia i peperoni a strisce e saltali.;Aggiungi il manzo e rosola a fiamma alta.;Servi con pane.
n-maiale-mele-verza|Lonza con verza e mele|d|35|2|maiale:130,verza:180,mela:80,olio:8,patate:150|Lessa le patate.;Stufa verza e mela.;Rosola la lonza in padella e unisci.
n-coniglio-peperoni|Coniglio in padella con peperoni|d|50|2|coniglio:150,peperoni:200,olio:10,vinobianco:30,pane:60|Rosola il coniglio.;Sfuma con vino bianco.;Aggiungi i peperoni e cuoci coperto 35 minuti.
n-vitello-asparagi|Scaloppine di vitello con asparagi|d|25|2|vitello:130,asparagi:200,farina:10,olio:10,patate:180|Lessa asparagi e patate.;Infarina le fettine.;Rosola in padella con olio.
n-salmone-cavolfiore|Salmone al forno con cavolfiore|d|35|1|salmone:130,cavolfiore:250,curcuma:2,olio:8,pane:50|Taglia il cavolfiore e condiscilo con curcuma e olio.;Cuoci in forno a 200 °C per 15 minuti.;Aggiungi il salmone e cuoci 15 minuti.
n-orata-patate-olive|Orata con patate e olive|d|45|2|orata:180,patate:200,olive:20,olio:10,rosmarino:1|Taglia le patate sottili in teglia.;Aggiungi orata, olive e rosmarino.;Cuoci in forno a 190 °C per 30 minuti.
n-merluzzo-porri|Merluzzo con porri e patate|d|30|1|merluzzo:180,porri:150,patate:180,olio:10|Stufa i porri con l'olio.;Aggiungi il merluzzo e cuoci coperto.;Servi con patate lessate.
n-platessa-pangrattato|Platessa croccante con carote|d|30|1|platessa:170,pangrattato:20,carote:180,olio:10,prezzemolo:3|Passa la platessa nel pangrattato e prezzemolo.;Cuoci in forno a 200 °C per 15 minuti.;Servi con carote a rondelle stufate.
n-seppie-calamari-zucca|Calamari con zucca e rosmarino|d|30|2|calamari:170,zucca:220,olio:10,pane:60,rosmarino:1|Cuoci la zucca a cubetti in forno.;Scotta i calamari in padella.;Unisci e servi con pane.
n-polpo-fagioli|Polpo e cannellini|d|20|1|polpo:150,fagioli:130,sedano:60,olio:10,prezzemolo:3,pane:40|Scalda il polpo già cotto e taglialo.;Unisci fagioli e sedano.;Condisci con olio e prezzemolo.
n-tofu-funghi-zenzero|Tofu con funghi e zenzero|d|20|1|tofu:150,funghi:200,zenzero:3,salsasoia:10,riso:60,olio:7|Lessa il riso.;Salta i funghi con zenzero.;Aggiungi tofu a cubetti e soia.
n-tempeh-broccoli-sesamo|Tempeh e broccoli al sesamo|d|25|1|tempeh:120,broccoli:200,sesamo:8,salsasoia:10,riso:60|Lessa riso e broccoli.;Rosola il tempeh.;Unisci con soia e sesamo.
n-frittata-porri|Frittata ai porri con insalata|d|25|1|uova:110,porri:120,insalata:80,parmigiano:10,olio:8,pane:60|Stufa i porri.;Versa le uova con parmigiano e cuoci.;Servi con insalata e pane.
n-tortino-cavolfiore-ricotta|Tortino di cavolfiore e ricotta|d|45|2|cavolfiore:220,ricotta:100,uova:55,parmigiano:10,pangrattato:15,pane:40|Lessa e schiaccia il cavolfiore.;Mescola con ricotta, uova e parmigiano.;Cuoci in forno con pangrattato a 190 °C per 25 minuti.
n-clementine-crema|Coppa di yogurt, arancia e pistacchi|x|8|1|yogurt:125,arancia:100,pistacchi:8,miele:8|Pela l'arancia a vivo.;Componi con yogurt, pistacchi e miele.
n-uva-ricotta-dolce|Coppetta di ricotta e uva|x|8|1|ricotta:90,uva:100,cannella:1,miele:6|Mescola ricotta, miele e cannella.;Aggiungi l'uva.
n-pere-zenzero|Pere allo zenzero e nocciole|x|25|1|pera:180,zenzero:2,miele:8,nocciole:10|Taglia le pere a metà.;Cuoci in forno a 180 °C con miele e zenzero.;Completa con nocciole.
n-fragole-cioccolato|Fragole intinte nel cioccolato|x|15|1|fragole:150,fondente85:20|Sciogli il cioccolato.;Intingi le fragole.;Lascia rassodare in frigo.
n-sfogliatine-datteri-noci|Datteri ripieni di ricotta e noci|x,s|10|1|datteri:40,ricotta:40,noci:10|Apri i datteri e togli il nocciolo.;Farcisci con ricotta e noci.
n-cetrioli-ricotta-basilico|Cetrioli con ricotta al basilico|s|5|1|cetrioli:150,ricotta:70,basilico:2|Taglia i cetrioli a rondelle.;Servili con la ricotta mescolata al basilico.`;
