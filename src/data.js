/* ===== DADOS: ingredientes, refeições, semana ===== */
const AISLES = {
  hort:'Hortifruti', prot:'Peixe, frango e enlatados', lat:'Ovos e laticínios',
  merc:'Mercearia', desp:'Despensa (confira em casa)'
};
// p = g de proteína por unidade, k = kcal por unidade, f = fator receita->compra,
// pack = tamanho da embalagem (unidade de compra), wp = g por unidade de compra
// MEALS: slot = tipo (cafe, ref = almoço ou jantar, lanche, ceia); oc = os ovos da refeição são cozidos no lote.
// junto = ingredientes feitos de uma vez para os dois (uma massa, uma vitamina, uma panela), jn = nome desse preparo.
// O lanche da tarde é a refeição maior (academia à noite). A ceia completa a proteína que faltar no dia (ver ceiaFactor em logic.js).
// outros = prato com ingrediente caro (peixe, atum, sardinha): fica fora do plano da semana, só aparece em Outros nas trocas.
// Toda refeição do mesmo tipo é alternativa das outras na aba Hoje (botão Trocar).
const ING = {
  ovo:      {n:'Ovo', u:'un', p:6.2, k:75, pack:12, pk:['dúzia','dúzias'], wp:60, aisle:'lat'},
  atum:     {n:'Atum em lata (natural)', u:'lata', p:27, k:125, pack:1, pk:['lata','latas'], wp:170, aisle:'prot'},
  sardinha: {n:'Sardinha em lata', u:'lata', p:22, k:190, pack:1, pk:['lata','latas'], wp:125, aisle:'prot'},
  peixe:    {n:'Filé de peixe congelado (tilápia ou merluza)', u:'g', p:.20, k:.98, pack:500, pk:['pacote','pacotes'], size:'500 g', aisle:'prot'},
  frangocg: {n:'Peito de frango congelado (pesado congelado, com gelo)', u:'g', p:.23*.9, k:1.1*.9, pack:1000, pk:['pacote','pacotes'], size:'1 kg', aisle:'prot'},
  coxa:     {n:'Coxa ou sobrecoxa de frango (crua, com osso e pele)', u:'g', p:.125, k:1.55, pack:1000, pk:['bandeja','bandejas'], size:'~1 kg', aisle:'prot'},
  coxinha:  {n:'Coxinha da asa (crua, com osso)', u:'g', p:.115, k:1.35, pack:1000, pk:['bandeja','bandejas'], size:'~1 kg', aisle:'prot'},
  coxacg:   {n:'Coxa ou sobrecoxa congelada (pesada congelada, com gelo)', u:'g', p:.125*.9, k:1.55*.9, pack:1000, pk:['pacote','pacotes'], size:'~1 kg', aisle:'prot'},
  coxinhacg:{n:'Coxinha da asa congelada (pesada congelada, com gelo)', u:'g', p:.115*.9, k:1.35*.9, pack:1000, pk:['pacote','pacotes'], size:'~1 kg', aisle:'prot'},
  frangoas: {n:'Frango assado pronto (carne sem osso)', u:'g', p:.27, k:1.9, pack:1, loose:true, aisle:'prot'},
  frango:   {n:'Peito de frango, filé ou sassami (peso cru)', u:'g', p:.23, k:1.1, pack:500, pk:['bandeja','bandejas'], size:'500 g', aisle:'prot'},
  cottage:  {n:'Queijo cottage', u:'g', p:.11, k:.98, pack:200, pk:['pote','potes'], size:'200 g', aisle:'lat'},
  mussarela:{n:'Mussarela fatiada', u:'g', p:.22, k:2.8, pack:150, pk:['pacote','pacotes'], size:'150 g', aisle:'lat'},
  parmesao: {n:'Parmesão ralado', u:'g', p:.36, k:4, pack:50, pk:['pacote','pacotes'], size:'50 g', aisle:'lat'},
  iogurte:  {n:'Iogurte natural desnatado sem lactose (Pense Zero)', u:'g', p:.036, k:.4, pack:1150, pk:['garrafa','garrafas'], size:'1,15 kg', aisle:'lat'},
  leite:    {n:'Leite sem lactose', u:'ml', p:.032, k:.62, pack:1000, pk:['caixa','caixas'], size:'1 L', wp:1.03, aisle:'lat'},
  whey:     {n:'Whey isolado', u:'dose', p:24, k:115, pack:33, pk:['pote','potes'], size:'1 kg', aisle:'desp', pantry:true},
  azeite:   {n:'Azeite de oliva', u:'cs', p:0, k:120, pack:33, pk:['garrafa','garrafas'], size:'500 ml', aisle:'desp', pantry:true, mlPerUnit:15},
  pao:      {n:'Pão de forma tradicional', u:'fatia', p:2, k:63, pack:20, pk:['pacote','pacotes'], size:'500 g', wp:25, aisle:'merc'},
  arroz:    {n:'Arroz', u:'g cozido', p:.025, k:1.3, f:.34, pack:1000, pk:['pacote','pacotes'], size:'1 kg', aisle:'merc'},
  feijao:   {n:'Feijão', u:'g cozido', p:.05, k:.77, f:.35, pack:500, pk:['pacote','pacotes'], size:'500 g', aisle:'merc'},
  macarrao: {n:'Macarrão de arroz ou milho', u:'g', p:.07, k:3.6, pack:500, pk:['pacote','pacotes'], size:'500 g', aisle:'merc'},
  aveia:    {n:'Aveia em flocos', u:'g', p:.135, k:3.7, pack:500, pk:['pacote','pacotes'], size:'500 g', aisle:'merc'},
  amendoim: {n:'Pasta de amendoim', u:'g', p:.25, k:5.9, pack:450, pk:['pote','potes'], size:'450 g', aisle:'merc'},
  passata:  {n:'Tomate pelado ou passata (sem cebola e alho)', u:'g', p:.012, k:.3, pack:520, pk:['caixa','caixas'], size:'520 g', aisle:'merc'},
  batata:   {n:'Batata inglesa', u:'g', p:.02, k:.77, pack:250, loose:true, aisle:'hort'},
  cenoura:  {n:'Cenoura', u:'g', p:.009, k:.41, pack:250, loose:true, aisle:'hort'},
  abobrinha:{n:'Abobrinha', u:'g', p:.012, k:.17, pack:250, loose:true, aisle:'hort'},
  pepino:   {n:'Pepino', u:'g', p:.007, k:.15, pack:250, loose:true, aisle:'hort'},
  tomate:   {n:'Tomate', u:'g', p:.009, k:.18, pack:250, loose:true, aisle:'hort'},
  espinafre:{n:'Espinafre', u:'g', p:.029, k:.23, pack:150, pk:['maço','maços'], size:'~150 g', aisle:'hort'},
  banana:   {n:'Banana nanica (firme)', u:'un', p:1.2, k:95, pack:6, pk:['penca','pencas'], size:'~6 un', wp:110, aisle:'hort'},
  morango:  {n:'Morango', u:'g', p:.007, k:.32, pack:250, pk:['bandeja','bandejas'], size:'250 g', aisle:'hort'},
  mamao:    {n:'Mamão formosa', u:'g', p:.005, k:.4, pack:700, pk:['pedaço','pedaços'], size:'~700 g (½ mamão)', aisle:'hort'},
  uva:      {n:'Uva sem semente', u:'g', p:.007, k:.69, pack:500, pk:['cacho','cachos'], size:'~500 g', aisle:'hort'},
  limao:    {n:'Limão', u:'un', p:0, k:0, pack:2, loose:true, wp:80, aisle:'hort'},
  abobora:  {n:'Abóbora cabotiá', u:'g', p:.014, k:.48, pack:250, loose:true, aisle:'hort'},
  alface:   {n:'Alface', u:'g', p:.013, k:.14, pack:250, pk:['pé','pés'], size:'~250 g', aisle:'hort'},
  couve:    {n:'Couve-manteiga', u:'g', p:.029, k:.27, pack:200, pk:['maço','maços'], size:'~200 g', aisle:'hort'},
  brocolis: {n:'Brócolis', u:'g', p:.021, k:.25, pack:300, pk:['bandeja','bandejas'], size:'~300 g', aisle:'hort'},
  pimentao: {n:'Pimentão vermelho', u:'g', p:.01, k:.28, pack:150, loose:true, aisle:'hort'},
  berinjela:{n:'Berinjela', u:'g', p:.01, k:.2, pack:250, loose:true, aisle:'hort'},
  vagem:    {n:'Vagem', u:'g', p:.018, k:.3, pack:250, loose:true, aisle:'hort'},
  batatadoce:{n:'Batata-doce', u:'g', p:.006, k:.77, pack:250, loose:true, aisle:'hort'},
  mandioca: {n:'Mandioca (aipim)', u:'g', p:.006, k:1.25, pack:500, loose:true, aisle:'hort'},
  laranja:  {n:'Laranja', u:'un', p:1.3, k:70, pack:1, loose:true, wp:180, aisle:'hort'},
  kiwi:     {n:'Kiwi', u:'un', p:.8, k:42, pack:1, loose:true, wp:75, aisle:'hort'},
  abacaxi:  {n:'Abacaxi', u:'g', p:.009, k:.48, pack:1000, pk:['abacaxi','abacaxis'], size:'~1 kg', aisle:'hort'},
  camarao:  {n:'Camarão congelado (limpo)', u:'g', p:.24, k:1, pack:400, pk:['pacote','pacotes'], size:'400 g', aisle:'prot'},
  grao:     {n:'Grão-de-bico cozido (lata)', u:'g', p:.07, k:1.2, pack:265, pk:['lata','latas'], size:'265 g escorrido', wp:1.5, aisle:'prot'},
  quinoa:   {n:'Quinoa', u:'g cozido', p:.044, k:1.2, f:.36, pack:250, pk:['pacote','pacotes'], size:'250 g', aisle:'merc'},
  pts:      {n:'PTS (proteína texturizada de soja)', u:'g', p:.5, k:3.3, pack:500, pk:['pacote','pacotes'], size:'500 g', aisle:'merc'},
  paofr:    {n:'Pão francês (padaria)', u:'un', p:4.7, k:150, pack:1, loose:true, wp:50, aisle:'merc'},
  ameixa:   {n:'Ameixa fresca', u:'un', p:.5, k:37, pack:1, loose:true, wp:70, aisle:'hort'},
  tapioca:  {n:'Goma de tapioca', u:'g', p:0, k:2.4, pack:500, pk:['pacote','pacotes'], size:'500 g', aisle:'merc'},
  cuscuz:   {n:'Flocão de milho (cuscuz)', u:'g', p:.072, k:3.6, pack:500, pk:['pacote','pacotes'], size:'500 g', aisle:'merc'},
  minas:    {n:'Queijo minas frescal', u:'g', p:.17, k:2.6, pack:400, pk:['peça','peças'], size:'~400 g', aisle:'lat'},
  castanha: {n:'Castanha-do-pará', u:'g', p:.145, k:6.6, pack:100, pk:['pacote','pacotes'], size:'100 g', aisle:'merc'},
  chocolate:{n:'Chocolate 70% cacau', u:'g', p:.08, k:5.8, pack:100, pk:['barra','barras'], size:'100 g', aisle:'merc'},
  mel:      {n:'Mel', u:'g', p:0, k:3.1, pack:300, pk:['pote','potes'], size:'300 g', aisle:'merc'},
  maca:     {n:'Maçã', u:'un', p:.4, k:85, pack:1, loose:true, wp:150, aisle:'hort'},
  maionese: {n:'Maionese light (pote, sem alho e cebola)', u:'g', p:.005, k:2.7, pack:500, pk:['pote','potes'], size:'500 g', aisle:'merc'},
  nescau:   {n:'Nescau (achocolatado em pó)', u:'g', p:.045, k:3.85, pack:370, pk:['pote','potes'], size:'370 g', aisle:'merc'},
  requeijao:{n:'Requeijão cremoso', u:'g', p:.11, k:2.2, pack:200, pk:['copo','copos'], size:'200 g', aisle:'lat'},
  ricota:   {n:'Ricota fresca', u:'g', p:.126, k:1.4, pack:400, pk:['peça','peças'], size:'~400 g', aisle:'lat'},
  leitepo:  {n:'Leite em pó', u:'g', p:.25, k:4.9, pack:380, pk:['lata','latas'], size:'380 g', aisle:'merc'},
  creme:    {n:'Creme de leite sem lactose (caixinha)', u:'g', p:.025, k:1.95, pack:200, pk:['caixinha','caixinhas'], size:'200 g', aisle:'lat'},
  mostarda: {n:'Mostarda amarela (sem alho e cebola)', u:'g', p:.037, k:.6, pack:200, pk:['bisnaga','bisnagas'], size:'200 g', aisle:'merc'},
  granola:  {n:'Granola tradicional (com mel, rótulo de 40 g)', u:'g', p:.10, k:3.63, pack:800, pk:['pacote','pacotes'], size:'800 g', aisle:'merc'},
  pessego:  {n:'Pêssego nacional', u:'un', p:.8, k:36, pack:1, loose:true, wp:120, aisle:'hort'},
  paodoce:  {n:'Pão doce com creme e goiabada (padaria)', u:'un', p:6, k:290, pack:1, loose:true, wp:90, aisle:'merc'},
  farinha:  {n:'Farinha de mandioca', u:'g', p:.012, k:3.65, pack:500, pk:['pacote','pacotes'], size:'500 g', aisle:'merc'}
};
/* Editor de refeição: st = passo do + e −, hu = medida caseira [singular, plural, g ou ml por medida],
   pri = máximo por refeição para a Pri ficar no FODMAP baixo (0 = evitar).
   Regra: sempre medida caseira (colher, concha, copo, xícara, unidade) quando der. Frango, peixe, camarão e macarrão ficam em gramas.
   fp = 1 porção de fruta (para a troca de fruta).
  gw = gramas por unidade (para ver em gramas o que é contado em unidade: ovo, lata, banana...). */
const ADJ = {
  ovo:{st:1, gw:50}, frangocg:{st:20}, coxa:{st:25}, coxinha:{st:25, hu:['coxinha','coxinhas',45]}, coxacg:{st:25}, coxinhacg:{st:25, hu:['coxinha','coxinhas',50]}, frangoas:{st:10}, atum:{st:.5, gw:120}, sardinha:{st:.5, gw:84}, peixe:{st:20}, frango:{st:20}, camarao:{st:20},
  grao:{st:25, hu:['colher de servir','colheres de servir',50], pri:0},
  cottage:{st:20, hu:['colher','colheres',20], pri:40}, mussarela:{st:7.5, hu:['fatia','fatias',15]}, parmesao:{st:5, hu:['colher','colheres',5]},
  iogurte:{st:50, hu:['copo','copos',200]}, leite:{st:50, hu:['copo','copos',200]}, whey:{st:.5, gw:30}, azeite:{st:.25, gw:13}, pao:{st:1, pri:1, gw:25},
  arroz:{st:25, hu:['colher de servir','colheres de servir',50]}, feijao:{st:70, hu:['concha','conchas',140], pri:0},
  quinoa:{st:25, hu:['colher de servir','colheres de servir',50]}, macarrao:{st:10}, pts:{st:10, pri:0}, paofr:{st:.5, pri:.5, gw:50},
  aveia:{st:10, hu:['colher','colheres',10], pri:40}, amendoim:{st:7.5, hu:['colher','colheres',15], pri:30},
  passata:{st:50, hu:['copo','copos',200]},
  batata:{st:75, hu:['batata média','batatas médias',150]}, batatadoce:{st:75, hu:['batata-doce média','batatas-doces médias',150], pri:75},
  mandioca:{st:50, hu:['pedaço','pedaços',100]},
  cenoura:{st:30, hu:['cenoura','cenouras',120]}, abobrinha:{st:25, hu:['xícara','xícaras',100], pri:75},
  abobora:{st:30, hu:['xícara','xícaras',120], pri:75}, brocolis:{st:20, hu:['xícara','xícaras',80], pri:75},
  berinjela:{st:20, hu:['xícara','xícaras',80], pri:75}, vagem:{st:25, hu:['xícara','xícaras',100], pri:75},
  couve:{st:20, hu:['xícara','xícaras',40]}, espinafre:{st:15, hu:['xícara','xícaras',30]}, alface:{st:10, hu:['folha','folhas',10]},
  pimentao:{st:37.5, hu:['pimentão','pimentões',150]}, pepino:{st:50, hu:['pepino','pepinos',200]}, tomate:{st:25, hu:['tomate','tomates',100]},
  banana:{fp:1, st:.5, pri:1, gw:100}, laranja:{fp:1, st:.5, gw:130}, kiwi:{fp:2, st:.5, gw:75},
  morango:{fp:144, st:12, hu:['morango','morangos',12]}, mamao:{fp:150, st:75, hu:['fatia','fatias',150]}, uva:{fp:100, st:25, hu:['punhado','punhados',50], pri:150},
  abacaxi:{fp:120, st:40, hu:['fatia','fatias',80], pri:140}, limao:{st:.5, gw:40}, ameixa:{fp:2, st:.5, pri:0, gw:70},
  maionese:{st:15, hu:['colher de sopa','colheres de sopa',15]}, nescau:{st:5, hu:['colher de sopa','colheres de sopa',10]},
  tapioca:{st:20}, cuscuz:{st:10}, minas:{st:15, hu:['fatia','fatias',30], pri:40}, castanha:{st:4, hu:['castanha','castanhas',4], pri:40},
  chocolate:{st:5, hu:['quadradinho','quadradinhos',5], pri:30}, mel:{st:5, hu:['colher','colheres',10], pri:0},
  paodoce:{st:.5, gw:90, pri:.5}, granola:{st:10, hu:['colher de sopa','colheres de sopa',10], pri:0}, pessego:{fp:1, st:.5, gw:100, pri:0}, requeijao:{st:15, hu:['colher de sopa','colheres de sopa',15], pri:0}, ricota:{st:15, hu:['colher de sopa','colheres de sopa',30], pri:0},
  leitepo:{st:6.5, hu:['colher de sopa','colheres de sopa',13], pri:0}, farinha:{st:7.5, hu:['colher de sopa','colheres de sopa',15]},
  creme:{st:15, hu:['colher de sopa','colheres de sopa',15]}, mostarda:{st:2.5, hu:['colher de chá','colheres de chá',5]}, maca:{fp:1, st:.5, pri:0, gw:150}
};
for (const id in ADJ) Object.assign(ING[id], ADJ[id]);
/* Categoria de cada ingrediente: a troca no editor oferece os da mesma categoria, convertidos pelo que importa nela
   (proteína pela proteína, carboidrato e gordura pelas kcal, fruta pela porção, legume pelo peso). */
const CATS=[['prot','Proteína','p'],['lat','Laticínios e whey','p'],['carbo','Pães, grãos e batatas','k'],['fruta','Frutas','fp'],
  ['leg','Legumes e verduras','g'],['gord','Gorduras e doces','k'],['outro','Outros','k']];
const CAT_OF={prot:'frango ovo atum sardinha peixe camarao pts frangocg coxa coxinha frangoas coxacg coxinhacg',lat:'iogurte leite cottage mussarela parmesao whey minas requeijao ricota leitepo',
  carbo:'pao paofr arroz macarrao aveia batata batatadoce mandioca quinoa tapioca cuscuz farinha paodoce granola',fruta:'banana morango mamao uva laranja kiwi abacaxi ameixa maca pessego',
  leg:'cenoura abobrinha pepino tomate espinafre abobora alface couve brocolis pimentao berinjela vagem',gord:'azeite amendoim maionese castanha chocolate mel nescau creme',outro:'passata feijao grao limao mostarda'};
for (const c in CAT_OF) CAT_OF[c].split(' ').forEach(id=>{ING[id].cat=c;});
/* Substitutos de verdade, do mais parecido ao menos: aparecem primeiro na troca de um item.
   O resto da mesma categoria fica em "Ver mais" (ninguém troca pão de forma por arroz). */
const PAR=[
  'pao paofr tapioca cuscuz','paofr pao tapioca cuscuz','paodoce pao paofr','granola aveia','pessego ameixa maca banana','tapioca pao paofr cuscuz','cuscuz tapioca pao paofr arroz',
  'arroz quinoa macarrao batata mandioca batatadoce cuscuz','macarrao arroz quinoa batata','quinoa arroz cuscuz macarrao','farinha cuscuz mandioca arroz',
  'batata batatadoce mandioca arroz','batatadoce batata mandioca arroz','mandioca batata batatadoce arroz','aveia tapioca pao',
  'frango frangocg sassami frangoas coxa coxinha peixe atum camarao sardinha ovo pts','frangocg frango frangoas coxacg coxinhacg coxa coxinha','coxa coxacg coxinha frango frangocg frangoas','coxinha coxinhacg coxa frango frangocg frangoas','coxacg coxa coxinhacg frangocg frango','coxinhacg coxinha coxacg frangocg frango','frangoas frango frangocg coxa coxinha','peixe frango atum camarao sardinha','camarao peixe frango atum',
  'atum sardinha frango peixe ovo','sardinha atum frango peixe','ovo minas mussarela cottage frango atum iogurte','pts frango atum',
  'iogurte leite cottage','leite iogurte leitepo','leitepo leite iogurte','cottage requeijao ricota minas mussarela iogurte ovo','requeijao cottage ricota minas mussarela','ricota cottage requeijao minas','minas cottage mussarela','mussarela minas cottage parmesao',
  'parmesao mussarela minas','feijao grao',
  'amendoim castanha','castanha amendoim','azeite','maionese azeite','creme maionese azeite','mel chocolate nescau','chocolate mel castanha nescau','nescau chocolate mel',
  'alface couve espinafre pepino tomate','couve espinafre alface brocolis','espinafre couve alface brocolis','tomate pepino cenoura pimentao',
  'pepino tomate cenoura alface','cenoura abobrinha abobora vagem brocolis','abobrinha berinjela abobora cenoura vagem','abobora abobrinha cenoura batatadoce',
  'brocolis vagem couve espinafre abobrinha','vagem brocolis abobrinha cenoura','berinjela abobrinha pimentao','pimentao tomate berinjela'
].reduce((o,l)=>{const [k,...r]=l.split(' ');o[k]=r;return o;},{});
/* Porção típica de quem adiciona um ingrediente no editor (o Lucas; a Pri recebe ~⅔). Sem POR: 1 medida caseira, 1 porção de fruta, 100 g ou 1 unidade. */
const POR={ovo:2,frango:120,frangocg:130,coxa:200,coxinha:200,coxacg:220,coxinhacg:220,frangoas:90,peixe:150,camarao:120,macarrao:80,pts:30,azeite:.5,aveia:30,parmesao:10,cottage:40,mussarela:30,arroz:100,alface:30,passata:150,
  tapioca:60,cuscuz:60,minas:30,castanha:8,chocolate:20,mel:10,tomate:50,nescau:20,requeijao:15,granola:40,ricota:30,leitepo:26,farinha:30,creme:45,mostarda:5};
for (const id in POR) ING[id].por=POR[id];
/* ===== FRANGO: um modelo só para todo corte, estado, pele e osso =====
   Tudo sai da carne crua sem pele e sem osso (FR_CUT), da pele crua e de 3 fatores:
   osso = parte do peso cru que é osso; pronto = a carne e a pele perdem ~25% do peso (o osso não);
   congelado = ~10% do peso é gelo. Pronto e congelado não se combinam (ou se pesa um, ou o outro).
   Os ids antigos (frango, frangocg, coxa, coxacg, coxinha, coxinhacg, frangoas) continuam e viram combinações do modelo;
   as outras combinações (fr_…) ficam escondidas das listas e aparecem só pelo seletor "Como pesou" no painel. */
const FR_CUT={peito:{n:'Peito/sassami',p:.23,k:1.1,pele:.08,osso:.2,por:120},coxa:{n:'Coxa/sobrecoxa',p:.18,k:1.3,pele:.15,osso:.25,por:220},
  coxinha:{n:'Coxinha da asa',p:.2,k:1.3,pele:.25,osso:.35,por:220,pc:45},inteiro:{n:'Frango inteiro',p:.21,k:1.2,pele:.12,osso:.3,por:110}};
const FR_EST={cru:'cru (descongelado)',cg:'congelado (com gelo)',pr:'pronto (assado/cozido)'},FR_PELE={p:.133,k:3.49},FR_COZ=.75,FR_GELO=.9;
const FR_OLD={'peito|cru|0|0':'frango','peito|cg|0|0':'frangocg','coxa|cru|1|1':'coxa','coxa|cg|1|1':'coxacg','coxinha|cru|1|1':'coxinha','coxinha|cg|1|1':'coxinhacg','inteiro|pr|1|0':'frangoas'};
const frId=(c,e,s,o)=>FR_OLD[`${c}|${e}|${s}|${o}`]||`fr_${c}_${e}_${s}${o}`;
function frMake(c,e,s,o){const C=FR_CUT[c],sk=s?C.pele:0,ed={p:C.p*(1-sk)+FR_PELE.p*sk,k:C.k*(1-sk)+FR_PELE.k*sk},b=o?C.osso:0;
  /* por grama como se pesa: cru com osso dilui; pronto concentra só a parte comestível; congelado tira o gelo */
  const f=e==='pr'?(1-b)/((1-b)*FR_COZ+b):(1-b)*(e==='cg'?FR_GELO:1);
  const fem=c==='coxa'||c==='coxinha',est=e==='cru'?(fem?'crua':'cru'):e==='cg'?(fem?'congelada':'congelado'):(fem?'pronta':'pronto');
  const sn=`${C.n.toLowerCase()} ${est} ${s?'com pele':'sem pele'} ${o?'com osso':'sem osso'}`;
  const id=frId(c,e,s,o),old=ING[id]||{};
  ING[id]=Object.assign(old,{n:`${C.n} · ${FR_EST[e]} · ${s?'com pele':'sem pele'} · ${o?'com osso':'sem osso'}`,u:'g',p:+(ed.p*f).toFixed(4),k:+(ed.k*f).toFixed(3),
    pack:old.pack||(e==='pr'?1:1000),loose:e==='pr'?true:old.loose,pk:old.pk||['bandeja','bandejas'],size:old.size||'~1 kg',aisle:'prot',cat:'prot',st:20,
    por:Math.round(C.por/f*(C.p)/C.p/10)*10||C.por,fam:'fr',fr:{c,e,s,o},sn,hid:!FR_OLD[`${c}|${e}|${s}|${o}`]});
  if(C.pc&&o)ING[id].hu=['coxinha','coxinhas',Math.round(C.pc*(e==='cg'?1/FR_GELO:e==='pr'?((1-b)*FR_COZ+b):1))];
  else delete ING[id].hu;
  return id;}
for(const c in FR_CUT)for(const e in FR_EST)for(const s of [0,1])for(const o of [0,1]){const id=frMake(c,e,s,o);
  /* porção típica: a mesma proteína dos 120 g de peito cru */
  ING[id].por=Math.max(20,Math.round(120*.23/ING[id].p/10)*10);
  if(!PAR[id])PAR[id]=(PAR[frId(c,'cru',1,1)]||PAR.frango||[]).filter(x=>x!==id);}
const MEALS = {
 C1:{slot:'cafe', n:'Pão com cottage e ovos mexidos, iogurte e fruta', t:8, junto:['ovo'], jn:'Ovos mexidos',
  L:[['pao',3],['ovo',3],['cottage',60],['iogurte',100],['banana',1]],
  P:[['pao',1],['ovo',2],['cottage',40],['iogurte',100],['banana',.5]]},
 C2:{slot:'cafe', n:'Mingau de aveia com banana e ovos cozidos', t:10, oc:1, junto:['aveia','leite','banana'], jn:'Mingau',
  L:[['aveia',50],['leite',250],['banana',1],['amendoim',15],['ovo',2]],
  P:[['aveia',30],['leite',150],['banana',.5],['amendoim',7.5],['ovo',2]]},
 C3:{slot:'cafe', n:'Panqueca de banana e aveia com iogurte', t:10, junto:['ovo','aveia','banana'], jn:'Massa',
  L:[['ovo',3],['aveia',40],['banana',1],['iogurte',200],['amendoim',15]],
  P:[['ovo',2],['aveia',30],['banana',1],['iogurte',100],['amendoim',7.5]]},
 C4:{slot:'cafe', n:'Queijo quente com ovo e café com leite', t:8,
  L:[['pao',3],['ovo',3],['mussarela',30],['leite',300],['mamao',150]],
  P:[['pao',1],['ovo',2],['mussarela',15],['leite',200],['mamao',150]]},
 C5:{slot:'cafe', n:'Iogurte com aveia, fruta e ovos cozidos', t:3, oc:1,
  L:[['iogurte',250],['aveia',40],['banana',1],['amendoim',15],['ovo',3]],
  P:[['iogurte',150],['aveia',20],['banana',.5],['amendoim',7.5],['ovo',2]]},
 L1:{slot:'lanche', n:'Vitamina de whey com banana e pão com pasta de amendoim', t:5, junto:['leite','whey','banana','aveia'], jn:'Vitamina',
  L:[['leite',300],['whey',1],['banana',1],['aveia',40],['pao',2],['amendoim',30]],
  P:[['leite',200],['whey',1],['banana',.5],['aveia',20],['pao',1],['amendoim',7.5]]},
 L2:{slot:'lanche', n:'Iogurte batido com whey e morango e torrada com cottage', t:5, junto:['iogurte','whey','morango','aveia'], jn:'Batido',
  L:[['iogurte',250],['whey',1],['morango',96],['aveia',40],['pao',2],['cottage',40],['amendoim',15]],
  P:[['iogurte',200],['whey',1],['morango',96],['aveia',30],['pao',1],['cottage',20],['amendoim',7.5]]},
 L3:{slot:'lanche', n:'Sanduíche de atum com mussarela, leite e banana', t:5, outros:1, junto:['atum'], jn:'Atum',
  L:[['pao',3],['atum',.5],['mussarela',30],['tomate',50],['leite',300],['banana',1]],
  P:[['pao',1],['atum',.5],['mussarela',15],['tomate',50],['leite',200],['nescau',20],['banana',.5]]},
 L4:{slot:'lanche', n:'Ovos cozidos, pão com pasta de amendoim, leite e fruta', t:3, oc:1,
  L:[['ovo',3],['leite',300],['banana',1],['pao',2],['amendoim',30]],
  P:[['ovo',2],['leite',250],['nescau',25],['banana',1],['pao',1],['amendoim',15]]},
 E1:{slot:'ceia', n:'Tigela de iogurte com aveia e mamão', t:1,
  L:[['iogurte',250],['aveia',10],['mamao',150]],
  P:[['iogurte',150],['aveia',10],['mamao',150]]},
 E2:{slot:'ceia', n:'Tigela de iogurte com aveia e uva', t:1,
  L:[['iogurte',250],['aveia',10],['uva',125]],
  P:[['iogurte',150],['aveia',10],['uva',100]]},
 E3:{slot:'ceia', n:'Leite quente com whey e aveia', t:3,
  L:[['leite',250],['whey',1],['aveia',20]],
  P:[['leite',200],['whey',.5],['aveia',10]]},
 E4:{slot:'ceia', n:'Ovos mexidos com mussarela', t:5, junto:['ovo','mussarela'], jn:'Ovos mexidos',
  L:[['ovo',2],['mussarela',15],['tomate',50]],
  P:[['ovo',2],['mussarela',15],['tomate',50]]},
 M1:{slot:'ref', lote:1, n:'Macarrão ao molho de tomate com frango', t:20, oc:1, junto:['macarrao','passata','frango','espinafre','azeite','parmesao'], jn:'Macarrão com molho',
  L:[['macarrao',100],['passata',200],['frango',120],['azeite',1],['parmesao',15],['espinafre',45],['ovo',1]],
  P:[['macarrao',55],['passata',150],['frango',60],['azeite',.5],['parmesao',10],['espinafre',45],['ovo',1]]},
 M2:{slot:'ref', n:'Omelete com batata assada e salada', t:20, junto:['batata','tomate','pepino'], jn:'Batata assada e salada',
  L:[['ovo',3],['mussarela',30],['espinafre',30],['frango',60],['batata',225],['arroz',100],['feijao',140],['azeite',.5],['tomate',75],['pepino',50]],
  P:[['ovo',2],['mussarela',15],['espinafre',30],['frango',50],['batata',150],['azeite',.25],['tomate',75],['pepino',50]]},
 M3:{slot:'ref', n:'Peixe na airfryer com batata e legumes', t:25, outros:1, junto:['peixe','batata','cenoura','abobrinha'], jn:'Assadeira',
  L:[['peixe',180],['batata',225],['arroz',100],['cenoura',90],['abobrinha',100],['azeite',1],['limao',.5]],
  P:[['peixe',140],['batata',150],['cenoura',90],['abobrinha',75],['azeite',.25],['limao',.5]]},
 M4:{slot:'ref', n:'Crepe de espinafre recheado', t:20, junto:['ovo','aveia','espinafre','batata'], jn:'Massa e batata',
  L:[['ovo',2],['aveia',30],['espinafre',45],['frango',120],['tomate',50],['mussarela',15],['batata',225],['azeite',.5]],
  P:[['ovo',2],['aveia',30],['espinafre',45],['frango',50],['tomate',50],['mussarela',15],['batata',150],['azeite',.25]]},
 M5:{slot:'ref', lote:1, n:'Frango com purê e legumes', t:25, oc:1, junto:['batata','leite','azeite'], jn:'Purê',
  L:[['frango',100],['ovo',2],['batata',225],['leite',50],['azeite',.5],['cenoura',90],['abobrinha',100],['tomate',50]],
  P:[['frango',100],['ovo',1],['batata',150],['leite',50],['azeite',.25],['cenoura',90],['abobrinha',75],['tomate',50]]},
 M6:{slot:'ref', lote:1, n:'Salada morna de batata com ovo e frango', t:20, oc:1, junto:['batata','tomate','pepino','azeite','frango','ovo'], jn:'Salada',
  L:[['batata',300],['ovo',2],['frango',120],['tomate',75],['pepino',50],['azeite',1],['feijao',140]],
  P:[['batata',225],['ovo',2],['frango',60],['tomate',75],['pepino',50],['azeite',.5]]},
 M7:{slot:'ref', lote:1, n:'Macarrão de arroz com frango, abobrinha e parmesão', t:20, junto:['macarrao','abobrinha','tomate','azeite','parmesao'], jn:'Macarrão com abobrinha',
  L:[['macarrao',100],['frango',120],['abobrinha',125],['tomate',50],['azeite',1],['parmesao',15]],
  P:[['macarrao',55],['frango',100],['abobrinha',75],['tomate',50],['azeite',.5],['parmesao',10]]},
 M8:{slot:'ref', n:'Peixe ao molho de tomate com espinafre', t:25, outros:1, junto:['peixe','passata','espinafre'], jn:'Peixe no molho',
  L:[['peixe',180],['passata',150],['espinafre',45],['azeite',.5],['arroz',150],['feijao',140]],
  P:[['peixe',150],['passata',150],['espinafre',45],['azeite',.25],['batata',225]]},
 M9:{slot:'ref', n:'Sanduíche quente de frango com batata', t:20,
  L:[['pao',2],['ovo',2],['frango',120],['mussarela',30],['tomate',50],['espinafre',30],['batata',225]],
  P:[['pao',1],['ovo',1],['frango',100],['mussarela',15],['tomate',50],['espinafre',30],['batata',150]]},
 M10:{slot:'ref', lote:1, n:'Maionese de batata com frango', t:25, oc:1, junto:['batata','cenoura','ovo','maionese'], jn:'Maionese',
  L:[['batata',300],['cenoura',90],['ovo',2],['maionese',45],['frango',140],['arroz',100]],
  P:[['batata',225],['cenoura',60],['ovo',2],['maionese',30],['frango',80]]},
 /* arroz e feijão do lote no centro do prato; a Pri come o arroz e fica sem o feijão (FODMAP) */
 M11:{slot:'ref', n:'Arroz, feijão, frango grelhado e salada', t:15, junto:['alface','tomate','pepino','azeite'], jn:'Salada',
  L:[['arroz',150],['feijao',140],['frango',140],['alface',30],['tomate',75],['pepino',50],['azeite',.5]],
  P:[['arroz',100],['frango',120],['alface',30],['tomate',75],['pepino',50],['azeite',.25]]},
 M12:{slot:'ref', n:'Arroz, feijão, ovos mexidos com queijo e couve', t:15, junto:['couve','azeite'], jn:'Couve refogada',
  L:[['arroz',150],['feijao',140],['ovo',3],['mussarela',15],['couve',60],['tomate',50],['azeite',.5]],
  P:[['arroz',100],['ovo',3],['mussarela',15],['couve',60],['tomate',50],['azeite',.25]]},
 /* crepe sem verdura na massa: para quando não tem espinafre */
 M13:{slot:'ref', n:'Crepe de frango com queijo e tomate', t:20, junto:['ovo','aveia','batata'], jn:'Massa e batata',
  L:[['ovo',2],['aveia',30],['frango',120],['tomate',50],['mussarela',30],['batata',225],['azeite',.5]],
  P:[['ovo',2],['aveia',30],['frango',50],['tomate',50],['mussarela',15],['batata',150],['azeite',.25]]},
 /* a farofa é uma só, com ovo e banana; a Pri fica com ½ banana firme (FODMAP) e sem o feijão */
 M14:{slot:'ref', n:'Arroz, feijão, frango e farofa de banana e ovo', t:20, junto:['farinha','banana','ovo','azeite'], jn:'Farofa',
  L:[['arroz',100],['feijao',140],['frango',140],['farinha',30],['banana',.5],['ovo',1],['tomate',50],['azeite',.5]],
  P:[['arroz',75],['frango',100],['farinha',22.5],['banana',.5],['ovo',1],['tomate',50],['azeite',.5]]},
 /* como eles fizeram em 26/11: panela com 400 g de frango cru, 100 g no prato de cada um; arroz do lote e legumes ao lado */
 M15:{slot:'ref', lote:1, n:'Strogonoff de frango com arroz e legumes', t:25,
  L:[['frango',100],['creme',45],['passata',50],['mostarda',5],['azeite',.5],['arroz',150],['cenoura',90],['abobrinha',75]],
  P:[['frango',100],['creme',45],['passata',50],['mostarda',5],['azeite',.5],['arroz',100],['cenoura',90],['abobrinha',75]]}
};
/* Preparos que se fazem de uma vez e se pesam PRONTOS no prato (o Lucas cobrou: ninguém mede batata e leite por pessoa).
   n = nome na linha, i = ingredientes da panela, y = quanto cada um pesa pronto (1 = igual ao cru; macarrão incha, frango e legume perdem água),
   un = quando se conta em vez de pesar: [singular, plural, ingrediente-base, quanto dele por unidade] (1 crepe = 1 ovo),
   ml:1 = bebida (mostra em ml), anc = âncora da proporção da panela: [ingrediente, quantidade], hu = colher, para quem não quer balança.
   Só muda como se mostra e se ajusta: o que fica salvo continua por ingrediente (compras, casa e proteína saem dele). */
const PRONTO={
 C2:[{n:'Mingau', i:['aveia','leite','banana'], y:{leite:.9}, anc:['aveia',100], fix:1}],
 C3:[{n:'Panqueca', i:['ovo','aveia','banana'], un:['panqueca','panquecas','ovo',.5], anc:['ovo',6], fix:1}],
 L1:[{n:'Vitamina', i:['leite','whey','banana','aveia'], ml:1, anc:['leite',500]}],
 L2:[{n:'Batido', i:['iogurte','whey','morango','aveia'], ml:1, anc:['iogurte',500]}],
 M1:[{n:'Macarrão cozido', i:['macarrao'], y:{macarrao:2.3}},
     {n:'Molho com frango', i:['passata','frango','espinafre','azeite'], y:{passata:.85,frango:.75,espinafre:.6}, anc:['passata',500], hu:['concha','conchas',100], sem:['frango','Molho com espinafre']}],
 M2:[{n:'Batata assada', i:['batata','azeite'], y:{batata:.75}, rn:s=>cap(s)+' assada'},{n:'Salada', i:['tomate','pepino']}],
 M3:[{n:'Batata e legumes assados', i:['batata','cenoura','abobrinha','azeite','limao'], y:{batata:.75,cenoura:.8,abobrinha:.75,limao:.01}, anc:['batata',500]}],
 M4:[{n:'Crepe', i:['ovo','aveia','espinafre'], un:['crepe','crepes','ovo',1], anc:['ovo',6], fix:1},{n:'Batata assada', i:['batata','azeite'], y:{batata:.75}, rn:s=>cap(s)+' assada'}],
 M5:[{n:'Purê', i:['batata','leite','azeite'], y:{batata:.95}, anc:['batata',1000], hu:['colher de servir','colheres de servir',50], fix:1, rn:s=>'Purê de '+s},
     {n:'Legumes cozidos', i:['cenoura','abobrinha'], y:{cenoura:.95,abobrinha:.9}}],
 M6:[{n:'Salada morna', i:['batata','tomate','pepino','azeite','frango','ovo'], y:{batata:.95,frango:.75}, anc:['batata',1000]}],
 M7:[{n:'Macarrão com abobrinha', i:['macarrao','abobrinha','tomate','azeite'], y:{macarrao:2.3,abobrinha:.75,tomate:.8}, anc:['macarrao',500]}],
 M8:[{n:'Molho com espinafre', i:['passata','espinafre','azeite'], y:{passata:.85,espinafre:.6}, anc:['passata',500], hu:['concha','conchas',100]},{n:'Batata cozida', i:['batata'], y:{batata:.95}, rn:s=>cap(s)+' cozida'}],
 M9:[{n:'Ovos com frango', i:['frango','ovo'], y:{frango:.75,ovo:.9}},{n:'Batata assada', i:['batata'], y:{batata:.75}, rn:s=>cap(s)+' assada'}],
 M10:[{n:'Maionese de batata', i:['batata','cenoura','ovo','maionese'], y:{batata:.95,cenoura:.95}, anc:['batata',1000], hu:['colher de servir','colheres de servir',50], fix:1}],
 M11:[{n:'Salada', i:['alface','tomate','pepino','azeite']}],
 M12:[{n:'Couve refogada', i:['couve','azeite'], y:{couve:.6}}],
 M13:[{n:'Crepe', i:['ovo','aveia'], un:['crepe','crepes','ovo',1], anc:['ovo',6], fix:1},{n:'Batata assada', i:['batata','azeite'], y:{batata:.75}, rn:s=>cap(s)+' assada'}],
 M15:[{n:'Strogonoff', i:['frango','creme','passata','mostarda','azeite'], y:{frango:.75,passata:.85}, anc:['frango',400], hu:['concha','conchas',100], fix:1},
      {n:'Legumes refogados', i:['cenoura','abobrinha'], y:{cenoura:.9,abobrinha:.8}}],
 M14:[{n:'Farofa', i:['farinha','banana','ovo','azeite'], y:{ovo:.9,banana:.85}, anc:['farinha',100], hu:['colher de servir','colheres de servir',40], fix:1}]
};
/* Sobra que se come fria (a maionese) ou que vai fria ou morna (a salada morna) */
const SOBRA_FRIA={M6:'fria ou morna',M10:'gelada'};
/* Pratos de panela (lote:1) seguidos no plano viram uma panela só: cozinha em dobro e a refeição seguinte é sobra (loteOf em logic.js). */
/* Semana de domingo a sábado, calculada pela data de hoje: vira sozinha todo domingo.
   PLANO é o cardápio-modelo, igual toda semana; as trocas da aba Hoje valem por data. Pratos de panela em pares. */
const PLANO = [
 {wd:'Dom', slots:{cafe:'C1', almoco:'M2', lanche:'L1', jantar:'M1', ceia:'E1'}},
 {wd:'Seg', slots:{cafe:'C2', almoco:'M1', lanche:'L1', jantar:'M6', ceia:'E2'}},
 {wd:'Ter', slots:{cafe:'C1', almoco:'M6', lanche:'L1', jantar:'M4', ceia:'E1'}},
 {wd:'Qua', slots:{cafe:'C2', almoco:'M5', lanche:'L1', jantar:'M5', ceia:'E2'}},
 {wd:'Qui', slots:{cafe:'C1', almoco:'M7', lanche:'L1', jantar:'M7', ceia:'E1'}},
 {wd:'Sex', slots:{cafe:'C2', almoco:'M9', lanche:'L1', jantar:'M10', ceia:'E2'}},
 {wd:'Sáb', slots:{cafe:'C1', almoco:'M10', lanche:'L1', jantar:'M2', ceia:'E1'}}
];
const p2=n=>String(n).padStart(2,'0'),isoOf=d=>`${d.getFullYear()}-${p2(d.getMonth()+1)}-${p2(d.getDate())}`;
/* 'cardapio-hoje-test' (só para teste local) finge outra data */
const HOJE=(()=>{let t='';try{t=localStorage.getItem('cardapio-hoje-test')||'';}catch(e){}return /^\d{4}-\d\d-\d\d$/.test(t)?t:isoOf(new Date());})();
const WEEK=(()=>{const d=new Date(HOJE+'T12:00:00');d.setDate(d.getDate()-d.getDay());
  return PLANO.map((p,i)=>{const x=new Date(d);x.setDate(d.getDate()+i);return {d:isoOf(x),wd:p.wd,slots:p.slots};});})();
/* marca a semana nas chaves das compras e do preparo: a semana nova começa sem nada marcado (estoque, já tenho e despensa continuam) */
const WK=WEEK[0].d.replace(/-/g,'');
if (typeof module!=='undefined') module.exports={ING,MEALS,WEEK,AISLES};
