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
uvetta|Uvetta|Dispensa|300|3|79|0.5|`.split('\n').forEach(l => {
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
n-crumble-pesche|Crumble di pesche|x|30|2|pesca:150,avena:25,miele:10,mandorle:8|Taglia le pesche a pezzetti in una pirofila.;Mescola avena, miele e mandorle e sbriciola sopra.;Cuoci in forno a 180 °C per 20 minuti.`;
