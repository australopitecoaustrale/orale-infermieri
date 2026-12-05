/* Illustrazioni originali dell'Atlante (SVG). Campi: id, t (titolo), c (didascalia), svg, enc (voci), gl (termini del glossario), st (regex sui titoli delle schede di studio) */
const FIGURE=[
{id:"conduzione",t:"Sistema di conduzione del cuore",c:"L'impulso nasce nel nodo seno-atriale, attraversa gli atri, rallenta nel nodo atrio-ventricolare e scende lungo il fascio di His e le branche fino alle fibre del Purkinje. Ogni centro ha una propria frequenza di scarica: se quelli superiori si fermano, subentrano quelli inferiori, più lenti.",
 enc:["cuore-fisiologia","ritmi","blocchi-av"],gl:[],st:/torace|cuore|ecg/i,
 svg:`<svg viewBox="0 0 520 300" role="img" aria-label="Schema del sistema di conduzione del cuore">
 <g transform="translate(60 0)">
 <path class="ff fl" d="M200 62C168 22 96 26 86 92C78 150 128 206 200 272C272 206 322 150 314 92C304 26 232 22 200 62Z"/>
 <path class="fa" d="M200 62C168 22 96 26 86 92Q86 112 98 132H302Q314 112 314 92C304 26 232 22 200 62Z" opacity=".55"/>
 <path class="fl dash" d="M98 132H302"/><path class="fl" d="M200 70V258"/>
 <path class="fs thick" d="M128 86Q160 100 186 128"/><path class="fs thick" d="M128 86Q150 70 190 80"/>
 <path class="fs thick" d="M190 130H200V164"/><path class="fs thick" d="M200 164Q186 196 160 236"/><path class="fs thick" d="M200 164Q222 200 252 234"/>
 <path class="fs" d="M160 236Q140 220 132 196M160 236Q176 252 196 258M252 234Q270 214 276 190M252 234Q232 252 206 258"/>
 <circle class="fv" cx="128" cy="86" r="8"/><circle class="fv" cx="190" cy="130" r="7"/>
 <g class="ft fsm" style="fill:var(--ink)" text-anchor="middle"><text x="140" y="118">Atrio dx</text><text x="258" y="112">Atrio sx</text><text x="150" y="170">Ventricolo dx</text><text x="252" y="170">Ventricolo sx</text></g>
 </g>
 <g class="ft"><text x="6" y="40">Nodo seno-atriale</text><text x="6" y="54" class="fsm">60-100/min</text><path class="lead" d="M120 46L182 82"/>
 <text x="380" y="40">Nodo atrio-</text><text x="380" y="54">ventricolare</text><text x="380" y="68" class="fsm">40-60/min</text><path class="lead" d="M378 56L256 128"/>
 <text x="380" y="190">Fascio di His</text><path class="lead" d="M378 186H272L262 160"/>
 <text x="380" y="236">Branca sinistra</text><path class="lead" d="M378 232L314 226"/>
 <text x="6" y="236">Branca destra</text><path class="lead" d="M100 232L216 230"/>
 <text x="170" y="294">Fibre del Purkinje · 20-40/min</text></g></svg>`},
{id:"onde-ecg",t:"Onde e intervalli dell'ECG",c:"P = depolarizzazione degli atri; QRS = depolarizzazione dei ventricoli; T = ripolarizzazione dei ventricoli. Sulla carta a 25 mm/s un quadratino da 1 mm vale 0,04 s e un quadrato grande da 5 mm vale 0,20 s.",
 enc:["ecg-basi","ecg-lettura"],gl:["Elettrocardiografo"],st:/ecg|torace|cuore/i,
 svg:`<svg viewBox="0 0 420 210" role="img" aria-label="Onde P, QRS, T e intervalli PR, QRS, QT">
 <defs><pattern id="fg1" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M8 0V8H0" class="gp1"/></pattern><pattern id="fg5" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="url(#fg1)"/><path d="M40 0V40H0" class="gp5"/></pattern></defs>
 <rect x=".5" y=".5" width="419" height="209" rx="8" class="pap"/><rect x="0" y="0" width="420" height="210" rx="8" fill="url(#fg5)"/>
 <path d="M10 140H64Q80 118 96 140H120L126 150L138 44L150 162L158 140H196Q228 98 262 140H286Q296 130 306 140H410" class="etr" style="stroke-width:2.4"/>
 <g class="fx" style="stroke-width:4.2;stroke-linecap:round;stroke-linejoin:round"><path class="ans" d="M64 140Q80 118 96 140"/><path class="ans s2" d="M120 140L126 150L138 44L150 162L158 140"/><path class="ans s3" d="M196 140Q228 98 262 140"/></g>
 <g class="emt" style="font-family:var(--f-body)" font-size="12" font-weight="600" text-anchor="end"><text class="ans" x="408" y="196">P: si attivano gli atri</text><text class="ans s2" x="408" y="196">QRS: si attivano i ventricoli</text><text class="ans s3" x="408" y="196">T: i ventricoli si ricaricano</text></g>
 <g class="elab" style="font-family:var(--f-mono)" font-size="13" font-weight="600"><text x="74" y="112">P</text><text x="122" y="40">R</text><text x="112" y="164">Q</text><text x="161" y="163">S</text><text x="224" y="94">T</text><text x="292" y="124">U</text></g>
 <g class="emk" stroke-width="1.6"><path d="M64 190V196M120 190V196M64 193H120"/><path d="M120 172V178M158 172V178M120 175H158"/><path d="M120 18V24M262 18V24M120 21H262"/><path d="M158 128H196" stroke-dasharray="3 3"/></g>
 <g class="emt" style="font-family:var(--f-body)" font-size="12" font-weight="600"><text x="70" y="208">PR 0,12-0,20 s</text><text x="164" y="179">QRS &lt; 0,12 s</text><text x="160" y="15">QT</text><text x="160" y="124" font-size="10">ST</text></g></svg>`},
{id:"elettrodi",t:"Posizione degli elettrodi dell'ECG a 12 derivazioni",c:"Precordiali: V1 IV spazio intercostale a destra dello sterno; V2 IV spazio a sinistra dello sterno; V4 V spazio sulla linea emiclaveare; V3 a metà tra V2 e V4; V5 linea ascellare anteriore e V6 linea ascellare media, alla stessa altezza di V4. Arti: rosso braccio destro, giallo braccio sinistro, verde gamba sinistra, nero gamba destra.",
 enc:["ecg-basi"],gl:["Elettrocardiografo"],st:/ecg|torace|cuore/i,
 svg:`<svg viewBox="0 0 460 330" role="img" aria-label="Torace con la posizione degli elettrodi V1-V6 e degli arti">
 <path class="ff fl" d="M150 44Q230 28 310 44L350 74Q366 150 350 236Q320 272 230 276Q140 272 110 236Q94 150 110 74Z"/>
 <path class="fl" d="M150 56Q190 64 224 62M236 62Q270 64 310 56"/><rect class="fa fl" x="220" y="66" width="20" height="118" rx="6"/>
 <path class="fl dash" d="M122 146.6Q230 134 348 148M122 170.6Q230 158 348 172"/><path class="fl dash" d="M288 74V250M326 86V244M350 100V230"/>
 <g class="ft fsm"><text x="6" y="146" style="font-size:9.6px">IV spazio intercostale</text><text x="6" y="176" style="font-size:9.6px">V spazio intercostale</text><path class="lead" d="M124 143H150M124 171H150"/>
 <path class="lead" d="M288 252V282M326 246V290M350 232V310"/>
 <text class="halo" x="262" y="292">emiclaveare</text><text class="halo" x="344" y="306" text-anchor="end">ascellare anteriore</text><text class="halo" x="340" y="320">ascellare media</text></g>
 <g class="fv-dot"><circle cx="210" cy="142" r="10"/><circle cx="250" cy="142" r="10"/><circle cx="269" cy="155" r="10"/><circle cx="288" cy="166" r="10"/><circle cx="326" cy="166" r="10"/><circle cx="350" cy="166" r="10"/></g>
 <g font-family="var(--f-mono)" font-size="9.5" font-weight="600" style="fill:var(--paper)" text-anchor="middle"><text x="210" y="145.5">V1</text><text x="250" y="145.5">V2</text><text x="269" y="158.5">V3</text><text x="288" y="169.5">V4</text><text x="326" y="169.5">V5</text><text x="350" y="169.5">V6</text></g>
 <circle cx="90" cy="54" r="11" fill="#d93a32"/><circle cx="370" cy="54" r="11" fill="#e6b800"/><circle cx="150" cy="300" r="11" fill="#222" stroke="#999" stroke-width="1.5"/><circle cx="210" cy="300" r="11" fill="#2f9e44"/>
 <g class="ft fsm" text-anchor="middle"><text x="90" y="30">braccio destro</text><text x="370" y="30">braccio sinistro</text><text x="150" y="324">gamba dx</text><text x="214" y="324">gamba sx</text></g>
 <text class="ft fsm" x="6" y="12">Destra del paziente a sinistra dell'immagine</text></svg>`},
{id:"vent-pressione",t:"Curva pressione-tempo: picco, plateau, PEEP",c:"Primo sguardo: la pressione. La linea di base è la PEEP. Il picco si legge durante il flusso; il plateau compare solo con una pausa a fine inspirazione, a flusso zero. La distanza picco − plateau dipende dalle resistenze (secrezioni, broncospasmo, tubo); la distanza plateau − PEEP è la driving pressure e dipende da quanto è rigido il polmone.",
 enc:["curve-ventilatore","ventilazione","monitoraggio-avanzato"],gl:["Pressione di plateau","Driving pressure","PEEP"],st:/ventila/i,
 svg:`<svg viewBox="0 0 440 226" role="img" aria-label="Curva pressione-tempo di un atto in ventilazione volumetrica con pausa inspiratoria: pressione di picco, plateau e PEEP">
 <path class="lead" d="M40 20V200H300"/>
 <path class="dash" fill="none" d="M40 170H312M150 45H312M240 100H312"/>
 <path class="fl" stroke-width="2.4" style="stroke-width:2.4" d="M40 170H70L150 45L160 100H240C255 160 268 170 290 170H300"/><circle class="fv anm" r="5"><animateMotion dur="5s" repeatCount="indefinite" path="M40 170H70L150 45L160 100H240C255 160 268 170 290 170H300"/></circle>
 <circle class="fv" cx="150" cy="45" r="4.5"/><circle class="fv" cx="200" cy="100" r="4.5"/>
 <path class="fx" d="M312 45V100M306 45H318M306 100H318"/><path class="fs" d="M312 104V170M306 104H318M306 170H318"/>
 <g class="ft" font-weight="600"><text x="150" y="34" text-anchor="middle">Ppicco</text><text x="200" y="90" text-anchor="middle">Pplateau</text><text x="46" y="186">PEEP</text>
 <text x="324" y="68">picco − plateau</text><text x="324" y="132">plateau − PEEP</text></g>
 <g class="ft fsm"><text x="200" y="120" text-anchor="middle">pausa inspiratoria</text><text x="324" y="83">= resistenze</text><text x="324" y="147">= driving pressure</text><text x="44" y="14">cmH₂O</text><text x="262" y="215">tempo</text></g></svg>`},
{id:"vent-flusso",t:"Curva flusso-tempo: l'espirazione torna a zero?",c:"Secondo sguardo: il flusso. Sopra lo zero l'aria entra, sotto esce. A sinistra l'espirazione si esaurisce e la curva torna a zero prima dell'atto successivo. A destra l'atto successivo parte quando l'aria sta ancora uscendo: resta intrappolata (auto-PEEP). Serve più tempo per espirare.",
 enc:["curve-ventilatore","ventilazione"],gl:["Auto-PEEP"],st:/ventila/i,
 svg:`<svg viewBox="0 0 440 214" role="img" aria-label="Due curve flusso-tempo: a sinistra il flusso espiratorio torna a zero, a destra no (intrappolamento d'aria)">
 <path class="dash" fill="none" d="M20 112H210M232 112H420"/>
 <path class="fl" style="stroke-width:2.4" d="M24 112H38V64H74V170C84 130 100 113 124 112H140V64H176V170C186 130 198 115 208 113"/><circle class="fv anm" r="5"><animateMotion dur="6s" repeatCount="indefinite" path="M24 112H38V64H74V170C84 130 100 113 124 112H140V64H176V170C186 130 198 115 208 113"/></circle>
 <path class="fl" style="stroke-width:2.4" d="M234 112H248V64H284V170C292 152 302 140 318 134V64H354V170C362 152 372 140 388 134V64H414"/><circle class="fv anm" r="5"><animateMotion dur="6s" repeatCount="indefinite" path="M234 112H248V64H284V170C292 152 302 140 318 134V64H354V170C362 152 372 140 388 134V64H414"/></circle>
 <g class="fx"><circle cx="318" cy="134" r="7"/><circle cx="388" cy="134" r="7"/></g>
 <g class="ft" font-weight="600" text-anchor="middle"><text x="115" y="22">Normale</text><text x="326" y="22">Intrappolamento d'aria</text></g>
 <g class="ft fsm" text-anchor="middle"><text x="115" y="37">torna a zero</text><text x="326" y="37">non torna a zero</text><text x="56" y="56">inspirazione</text><text x="104" y="190">espirazione</text><text x="14" y="116">0</text><text x="226" y="116">0</text></g></svg>`},
{id:"vent-volume",t:"Curva volume-tempo: il volume rientra tutto?",c:"Terzo sguardo: il volume. Sale in inspirazione e deve ridiscendere fino alla linea di base. Se la discesa si interrompe prima e la curva viene riportata a zero di scatto, una parte del volume inspirato non è tornata al ventilatore: è una perdita. Si cerca dalla cuffia al circuito e si confrontano volume inspirato ed espirato.",
 enc:["curve-ventilatore","ventilazione"],gl:[],st:/ventila/i,
 svg:`<svg viewBox="0 0 440 214" role="img" aria-label="Due curve volume-tempo: a sinistra il volume torna alla linea di base, a destra la discesa è incompleta (perdita)">
 <path class="lead" d="M20 176H210M232 176H420"/>
 <path class="fl" style="stroke-width:2.4" d="M24 176H40C52 112 64 74 80 72C92 124 104 172 124 176H140C152 112 164 74 180 72C192 124 200 164 208 172"/><circle class="fv anm" r="5"><animateMotion dur="6s" repeatCount="indefinite" path="M24 176H40C52 112 64 74 80 72C92 124 104 172 124 176H140C152 112 164 74 180 72C192 124 200 164 208 172"/></circle>
 <path class="fl" style="stroke-width:2.4" d="M234 176H250C262 112 274 74 290 72C300 114 310 140 326 144M326 176C338 112 350 74 366 72C376 114 386 140 402 144M402 176H416"/><circle class="fv anm" r="5"><animateMotion dur="6s" repeatCount="indefinite" path="M234 176H250C262 112 274 74 290 72C300 114 310 140 326 144M326 176C338 112 350 74 366 72C376 114 386 140 402 144M402 176H416"/></circle>
 <path class="fx" style="stroke-width:3.2" d="M326 144V176M402 144V176"/>
 <g class="ft" font-weight="600" text-anchor="middle"><text x="115" y="22">Normale</text><text x="326" y="22">Perdita</text></g>
 <g class="ft fsm" text-anchor="middle"><text x="115" y="37">torna alla linea di base</text><text x="326" y="37">la discesa è incompleta</text><text x="326" y="196">volume che non rientra</text></g></svg>`},
{id:"ecg-quadri",t:"Quattro quadri ECG che non vanno mancati",c:"De Winter: ST sottoslivellato che risale in un'onda T alta, equivalente di infarto. Wellens: onde T profondamente invertite in V2-V3 a dolore passato, stenosi critica dell'interventricolare anteriore. Onda epsilon: piccole oscillazioni alla fine del QRS, cardiomiopatia aritmogena del ventricolo destro. Alternanza elettrica: QRS alti e bassi a battiti alterni, tamponamento cardiaco.",
 enc:["ecg-quadri-tipici","stemi"],gl:["Pattern di De Winter","Pattern di Wellens","Onda epsilon","Alternanza elettrica"],st:/ecg|cuore|torace/i,
 svg:`<svg viewBox="0 0 440 292" role="img" aria-label="Quattro tracciati ECG schematici: pattern di De Winter, pattern di Wellens, onda epsilon, alternanza elettrica">
 <defs><pattern id="fq1" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0V4H0" class="gp1"/></pattern><pattern id="fq5" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#fq1)"/><path d="M20 0V20H0" class="gp5"/></pattern><clipPath id="fqc"><rect x="8" y="34" width="206" height="96"><animate attributeName="width" values="0;206;206" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></rect><rect x="228" y="34" width="206" height="96"><animate attributeName="width" values="0;206;206" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></rect><rect x="8" y="184" width="206" height="78"><animate attributeName="width" values="0;206;206" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></rect><rect x="228" y="184" width="206" height="78"><animate attributeName="width" values="0;206;206" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></rect></clipPath></defs><rect x="8" y="34" width="206" height="96" rx="6" class="pap"/><rect x="8" y="34" width="206" height="96" rx="6" fill="url(#fq5)"/><rect x="228" y="34" width="206" height="96" rx="6" class="pap"/><rect x="228" y="34" width="206" height="96" rx="6" fill="url(#fq5)"/><rect x="8" y="184" width="206" height="78" rx="6" class="pap"/><rect x="8" y="184" width="206" height="78" rx="6" fill="url(#fq5)"/><rect x="228" y="184" width="206" height="78" rx="6" class="pap"/><rect x="228" y="184" width="206" height="78" rx="6" fill="url(#fq5)"/>
 <g style="opacity:.45"><path class="etr" d="M14 90h6h10q6 -8 12 0h8l3 4l5 -44l5 52q14 -4 22 -52q10 50 26 40h10q6 -8 12 0h8l3 4l5 -44l5 52q14 -4 22 -52q10 50 26 40"/><path class="etr" d="M234 90h4h10q6 -8 12 0h8l3 4l5 -44l5 44l3 -4h10q10 2 16 32q6 -30 16 -32h4h10q6 -8 12 0h8l3 4l5 -44l5 44l3 -4h10q10 2 16 32q6 -30 16 -32h4"/><path class="etr" d="M12 240h4h10q6 -8 12 0h8l3 4l5 -44l5 44l3 -4l2 -6l2 6l2 -5l2 5h12q10 12 20 0h8h10q6 -8 12 0h8l3 4l5 -44l5 44l3 -4l2 -6l2 6l2 -5l2 5h12q10 12 20 0h8"/><path class="etr" d="M236 240h8q5 -7 10 0h6l3 4l4 -54l4 54l3 -4h8q9 -12 18 0h8q5 -7 10 0h6l3 4l4 -28l4 28l3 -4h8q9 -12 18 0h8q5 -7 10 0h6l3 4l4 -54l4 54l3 -4h8q9 -12 18 0"/></g>
 <g clip-path="url(#fqc)"><path class="etr" d="M14 90h6h10q6 -8 12 0h8l3 4l5 -44l5 52q14 -4 22 -52q10 50 26 40h10q6 -8 12 0h8l3 4l5 -44l5 52q14 -4 22 -52q10 50 26 40"/>
 <path class="etr" d="M234 90h4h10q6 -8 12 0h8l3 4l5 -44l5 44l3 -4h10q10 2 16 32q6 -30 16 -32h4h10q6 -8 12 0h8l3 4l5 -44l5 44l3 -4h10q10 2 16 32q6 -30 16 -32h4"/>
 <path class="etr" d="M12 240h4h10q6 -8 12 0h8l3 4l5 -44l5 44l3 -4l2 -6l2 6l2 -5l2 5h12q10 12 20 0h8h10q6 -8 12 0h8l3 4l5 -44l5 44l3 -4l2 -6l2 6l2 -5l2 5h12q10 12 20 0h8"/>
 <path class="etr" d="M236 240h8q5 -7 10 0h6l3 4l4 -54l4 54l3 -4h8q9 -12 18 0h8q5 -7 10 0h6l3 4l4 -28l4 28l3 -4h8q9 -12 18 0h8q5 -7 10 0h6l3 4l4 -54l4 54l3 -4h8q9 -12 18 0"/>
 <g class="fx anp" style="stroke-width:2.8;stroke-linecap:round"><path d="M63 102q14 -4 22 -52M154 102q14 -4 22 -52"/><path d="M294 90q10 2 16 32q6 -30 16 -32M386 90q10 2 16 32q6 -30 16 -32"/><path d="M62 240l2 -6l2 6l2 -5l2 5M156 240l2 -6l2 6l2 -5l2 5"/><path style="stroke-width:1.4;stroke-dasharray:4 3" d="M267 186L331 212L395 186"/></g></g>
 <g class="ft" font-weight="600"><text x="14" y="24">Pattern di De Winter</text><text x="234" y="24">Pattern di Wellens</text><text x="14" y="176">Onda epsilon</text><text x="234" y="176">Alternanza elettrica</text></g>
 <g class="ft fsm"><text x="14" y="146">occlusione coronarica acuta (IVA)</text><text x="234" y="146">stenosi critica dell'IVA prossimale</text><text x="14" y="282">cardiomiopatia aritmogena (ARVC)</text><text x="234" y="282">tamponamento cardiaco</text></g></svg>`},
{id:"ecg-wellens",t:"Sindrome di Wellens: T che rassicurano, arteria che no",c:"Tre passi evidenziati a turno. Tipo B: onda T profondamente invertita e simmetrica in V2-V3. Tipo A: onda T bifasica, prima positiva e poi negativa. Il quadro si vede a dolore passato, con ST quasi piatto, senza onde Q e con troponina normale o poco alta: indica una stenosi critica dell'arteria interventricolare anteriore prossimale. Si tratta come una sindrome coronarica acuta; il test da sforzo è controindicato.",
 enc:["ecg-wellens","ecg-quadri-tipici","stemi"],gl:["Pattern di Wellens"],st:/ecg|wellens|torace|coronar/i,
 svg:`<svg viewBox="0 0 440 330" role="img" aria-label="Sindrome di Wellens: due forme dell'onda T in V2-V3 (bifasica e profondamente invertita), criteri di riconoscimento e comportamento da tenere">
 <defs><pattern id="fw1" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0V4H0" class="gp1"/></pattern><pattern id="fw5" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#fw1)"/><path d="M20 0V20H0" class="gp5"/></pattern></defs>
<rect x="8" y="4" width="424" height="84" rx="2" class="eyrow"/><rect x="8" y="4" width="424" height="84" rx="2" class="fx ans" fill="none" style="stroke-width:2.6"/>
<g class="ft"><text x="20" y="28" font-weight="600" style="font-size:10.5px">1 · Tipo B (circa 75%)</text><text class="fsm" x="20" y="43" style="font-size:9.6px">onda T profondamente</text><text class="fsm" x="20" y="56" style="font-size:9.6px">invertita e simmetrica</text><text class="fsm" x="20" y="72" style="font-size:9.6px;font-weight:600">V2-V3, dolore già passato</text></g>
<rect x="150" y="14" width="274" height="64" rx="6" style="fill:var(--ecg-bg);stroke:var(--ecg-edge)"/><rect x="150" y="14" width="274" height="64" rx="6" fill="url(#fw5)"/>
<path d="M158 42 h4 q3 -5 6 0 h4 l2 2 l3 -9 l4 20 l3 -13 h6 c4 22 12 22 16 0 h12 h4 q3 -5 6 0 h4 l2 2 l3 -9 l4 20 l3 -13 h6 c4 22 12 22 16 0 h12 h4 q3 -5 6 0 h4 l2 2 l3 -9 l4 20 l3 -13 h6 c4 22 12 22 16 0 h12 h4 q3 -5 6 0 h4 l2 2 l3 -9 l4 20 l3 -13 h6 c4 22 12 22 16 0 h12" class="etr" style="stroke-width:1.7"/>
<text class="ft fsm" x="418" y="28" text-anchor="end" style="font-size:9.6px">V2</text>
<rect x="8" y="96" width="424" height="84" rx="2" class="eyrow"/><rect x="8" y="96" width="424" height="84" rx="2" class="fx ans s2" fill="none" style="stroke-width:2.6"/>
<g class="ft"><text x="20" y="120" font-weight="600" style="font-size:10.5px">2 · Tipo A (circa 25%)</text><text class="fsm" x="20" y="135" style="font-size:9.6px">onda T bifasica: prima</text><text class="fsm" x="20" y="148" style="font-size:9.6px">positiva, poi negativa</text><text class="fsm" x="20" y="164" style="font-size:9.6px;font-weight:600">V2-V3, dolore già passato</text></g>
<rect x="150" y="106" width="274" height="64" rx="6" style="fill:var(--ecg-bg);stroke:var(--ecg-edge)"/><rect x="150" y="106" width="274" height="64" rx="6" fill="url(#fw5)"/>
<path d="M158 134 h4 q3 -5 6 0 h4 l2 2 l3 -9 l4 20 l3 -13 h6 q4 -10 8 -4 q6 30 14 4 h10 h4 q3 -5 6 0 h4 l2 2 l3 -9 l4 20 l3 -13 h6 q4 -10 8 -4 q6 30 14 4 h10 h4 q3 -5 6 0 h4 l2 2 l3 -9 l4 20 l3 -13 h6 q4 -10 8 -4 q6 30 14 4 h10 h4 q3 -5 6 0 h4 l2 2 l3 -9 l4 20 l3 -13 h6 q4 -10 8 -4 q6 30 14 4 h10" class="etr" style="stroke-width:1.7"/>
<text class="ft fsm" x="418" y="120" text-anchor="end" style="font-size:9.6px">V2</text>
<rect x="8" y="188" width="424" height="138" rx="2" class="eyrow"/><rect x="8" y="188" width="424" height="138" rx="2" class="fx ans s3" fill="none" style="stroke-width:2.6"/>
<g class="ft"><text x="20" y="210" font-weight="600" style="font-size:10.5px">3 · Criteri (tutti insieme)</text><text x="228" y="210" font-weight="600" style="font-size:10.5px">Che fare</text></g>
<g class="ft fsm" style="font-size:9.6px"><text x="30" y="230">ST piatto o sopra di meno di 1 mm</text><text x="30" y="250">nessuna onda Q, R conservate</text><text x="30" y="270">nessun dolore al momento dell'ECG</text><text x="30" y="290">troponina normale o poco alta</text></g>
<circle cx="23" cy="227" r="2.6" style="fill:var(--muted)"/><circle cx="23" cy="247" r="2.6" style="fill:var(--muted)"/><circle cx="23" cy="267" r="2.6" style="fill:var(--muted)"/><circle cx="23" cy="287" r="2.6" style="fill:var(--muted)"/>
<g class="ft fsm" style="font-size:9.6px"><text x="240" y="230">trattala come sindrome coronarica acuta</text><text x="240" y="250">chiama subito il cardiologo</text><text x="240" y="270">coronarografia precoce</text><text x="240" y="290" style="fill:var(--vital)" font-weight="600">MAI test da sforzo</text></g>
<circle cx="233" cy="227" r="2.6" style="fill:var(--muted)"/><circle cx="233" cy="247" r="2.6" style="fill:var(--muted)"/><circle cx="233" cy="267" r="2.6" style="fill:var(--muted)"/><circle cx="233" cy="287" r="2.6" style="fill:var(--vital)"/>
<text class="ft fsm" x="20" y="314" style="font-size:9.6px">Stenosi critica dell'IVA prossimale: il tracciato rassicura, l'arteria no.</text>
 </svg>`},
{id:"ecg-elettroliti",t:"Potassio, calcio e magnesio sull'ECG",c:"Potassio basso: onda T piatta, ST sottoslivellato, onda U. Potassio alto: onda T alta e appuntita, onda P piatta; se molto alto QRS largo fino al tracciato sinusoidale e all'arresto. Calcio basso: QT lungo per allungamento del tratto ST; calcio alto: QT corto. Magnesio basso: QT lungo e T piatta, con rischio di torsione di punta; magnesio alto: PR lungo e QRS largo, fino al blocco.",
 enc:["elettroliti-ecg","elettroliti"],gl:[],st:/ecg|elettrolit|potass/i,
 svg:`<svg viewBox="0 0 524 300" role="img" aria-label="Otto battiti ECG schematici: normale e alterazioni da potassio, calcio e magnesio">
 <defs><pattern id="fe1" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0V4H0" class="gp1"/></pattern><pattern id="fe5" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#fe1)"/><path d="M20 0V20H0" class="gp5"/></pattern><clipPath id="fec"><rect x="8" y="40" width="120" height="76"><animate attributeName="width" values="0;120;120" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></rect><rect x="136" y="40" width="120" height="76"><animate attributeName="width" values="0;120;120" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></rect><rect x="264" y="40" width="120" height="76"><animate attributeName="width" values="0;120;120" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></rect><rect x="392" y="40" width="120" height="76"><animate attributeName="width" values="0;120;120" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></rect><rect x="8" y="190" width="120" height="76"><animate attributeName="width" values="0;120;120" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></rect><rect x="136" y="190" width="120" height="76"><animate attributeName="width" values="0;120;120" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></rect><rect x="264" y="190" width="120" height="76"><animate attributeName="width" values="0;120;120" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></rect><rect x="392" y="190" width="120" height="76"><animate attributeName="width" values="0;120;120" keyTimes="0;.55;1" dur="5s" repeatCount="indefinite"/></rect></clipPath></defs><rect x="8" y="40" width="120" height="76" rx="6" class="pap"/><rect x="8" y="40" width="120" height="76" rx="6" fill="url(#fe5)"/><rect x="136" y="40" width="120" height="76" rx="6" class="pap"/><rect x="136" y="40" width="120" height="76" rx="6" fill="url(#fe5)"/><rect x="264" y="40" width="120" height="76" rx="6" class="pap"/><rect x="264" y="40" width="120" height="76" rx="6" fill="url(#fe5)"/><rect x="392" y="40" width="120" height="76" rx="6" class="pap"/><rect x="392" y="40" width="120" height="76" rx="6" fill="url(#fe5)"/><rect x="8" y="190" width="120" height="76" rx="6" class="pap"/><rect x="8" y="190" width="120" height="76" rx="6" fill="url(#fe5)"/><rect x="136" y="190" width="120" height="76" rx="6" class="pap"/><rect x="136" y="190" width="120" height="76" rx="6" fill="url(#fe5)"/><rect x="264" y="190" width="120" height="76" rx="6" class="pap"/><rect x="264" y="190" width="120" height="76" rx="6" fill="url(#fe5)"/><rect x="392" y="190" width="120" height="76" rx="6" class="pap"/><rect x="392" y="190" width="120" height="76" rx="6" fill="url(#fe5)"/>
 <g style="opacity:.45"><path class="etr" style="stroke-width:1.7" d="M12 96h10q7 -9 14 0h8l3 4l4 -46l4 50l3 -8h10q12 -18 24 0h20M140 96h10q7 -9 14 0h8l3 4l4 -46l4 50l3 -4q14 1 24 -4q6 -12 12 0h18M268 96h8q7 -3 14 0h12l3 4l4 -46l4 50l3 -8h6q8 -4 11 -44q3 40 11 44h20M396 96h12c8 -64 14 -64 22 0c8 34 14 34 22 0c10 -40 16 -40 28 0h16M12 246h8q7 -9 14 0h8l3 4l4 -46l4 50l3 -8h30q10 -16 20 0h6M140 246h10q7 -9 14 0h8l3 4l4 -46l4 50l3 -8q9 -18 18 0h36M268 246h8q7 -9 14 0h8l3 4l4 -46l4 50l3 -8h20q12 -7 24 0h12M396 246h6q7 -9 14 0h20l5 4l7 -46l7 50l5 -8h5q10 -14 20 0h5"/></g>
 <g clip-path="url(#fec)"><path class="etr" style="stroke-width:1.7" d="M12 96h10q7 -9 14 0h8l3 4l4 -46l4 50l3 -8h10q12 -18 24 0h20M140 96h10q7 -9 14 0h8l3 4l4 -46l4 50l3 -4q14 1 24 -4q6 -12 12 0h18M268 96h8q7 -3 14 0h12l3 4l4 -46l4 50l3 -8h6q8 -4 11 -44q3 40 11 44h20M396 96h12c8 -64 14 -64 22 0c8 34 14 34 22 0c10 -40 16 -40 28 0h16M12 246h8q7 -9 14 0h8l3 4l4 -46l4 50l3 -8h30q10 -16 20 0h6M140 246h10q7 -9 14 0h8l3 4l4 -46l4 50l3 -8q9 -18 18 0h36M268 246h8q7 -9 14 0h8l3 4l4 -46l4 50l3 -8h20q12 -7 24 0h12M396 246h6q7 -9 14 0h20l5 4l7 -46l7 50l5 -8h5q10 -14 20 0h5"/>
 <path class="fx anp" style="stroke-width:2.8;stroke-linecap:round" d="M186.0 100.0q14 1 24 -4q6 -12 12 0M276.0 96q7 -3 14 0M322.0 96.0q8 -4 11 -44q3 40 11 44M408.0 96c8 -64 14 -64 22 0c8 34 14 34 22 0c10 -40 16 -40 28 0M56.0 246.0h30M186.0 246.0q9 -18 18 0M312.0 246.0h20q12 -7 24 0M416.0 246.0h20M436.0 246.0l5 4l7 -46l7 50l5 -8"/></g>
 <g class="ft" font-weight="600"><text x="8" y="32">Normale</text><text x="136" y="32">K⁺ basso</text><text x="264" y="32">K⁺ alto</text><text x="392" y="32">K⁺ molto alto</text><text x="8" y="182">Ca²⁺ basso</text><text x="136" y="182">Ca²⁺ alto</text><text x="264" y="182">Mg²⁺ basso</text><text x="392" y="182">Mg²⁺ alto</text></g>
 <g class="ft fsm"><text x="8" y="132">battito di riferimento</text><text x="136" y="132">T piatta, ST giù, onda U</text><text x="264" y="132">T a tenda, P piatta</text><text x="392" y="132">QRS largo, sinusoide</text><text x="8" y="282">QT lungo (ST lungo)</text><text x="136" y="282">QT corto</text><text x="264" y="282">QT lungo, T piatta</text><text x="392" y="282">PR lungo, QRS largo</text></g></svg>`},
{id:"ecg-sgarbossa",t:"Criteri di Sgarbossa: l'infarto dietro il blocco di branca sinistra",c:"Nel blocco di branca sinistra il tratto ST e l'onda T vanno dalla parte opposta al QRS (discordanza attesa). Fanno sospettare un infarto: ST sopraslivellato nella stessa direzione di un QRS positivo; ST sottoslivellato in V1-V3, dove il QRS è negativo; ST sopraslivellato opposto al QRS ma troppo alto (almeno 5 mm, oppure almeno un quarto della profondità dell'onda S secondo Smith).",
 enc:["ecg-sgarbossa","ecg-blocchi-branca"],gl:["Criteri di Sgarbossa","Discordanza appropriata"],st:/ecg|infarto|blocco/i,
 svg:`<svg viewBox="0 0 442 312" role="img" aria-label="Quattro tracciati schematici con blocco di branca sinistra: discordanza attesa e i tre criteri di Sgarbossa">
 <defs><pattern id="fs1" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0V4H0" class="gp1"/></pattern><pattern id="fs5" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#fs1)"/><path d="M20 0V20H0" class="gp5"/></pattern><clipPath id="fsc"><rect x="8" y="34" width="206" height="96"><animate attributeName="width" values="0;206;206" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></rect><rect x="228" y="34" width="206" height="96"><animate attributeName="width" values="0;206;206" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></rect><rect x="8" y="190" width="206" height="96"><animate attributeName="width" values="0;206;206" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></rect><rect x="228" y="190" width="206" height="96"><animate attributeName="width" values="0;206;206" keyTimes="0;.55;1" dur="6s" repeatCount="indefinite"/></rect></clipPath></defs><rect x="8" y="34" width="206" height="96" rx="6" class="pap"/><rect x="8" y="34" width="206" height="96" rx="6" fill="url(#fs5)"/><rect x="228" y="34" width="206" height="96" rx="6" class="pap"/><rect x="228" y="34" width="206" height="96" rx="6" fill="url(#fs5)"/><rect x="8" y="190" width="206" height="96" rx="6" class="pap"/><rect x="8" y="190" width="206" height="96" rx="6" fill="url(#fs5)"/><rect x="228" y="190" width="206" height="96" rx="6" class="pap"/><rect x="228" y="190" width="206" height="96" rx="6" fill="url(#fs5)"/>
 <g style="opacity:.45"><path class="etr" d="M14 70h14q5 -5 10 0h8l3 -5l9 55l10 -56q14 -16 30 6h12h14q5 -5 10 0h8l3 -5l9 55l10 -56q14 -16 30 6h12M234 104h14q5 -5 10 0h8l6 -40l4 6l4 -6l8 28q14 -14 30 12h12h14q5 -5 10 0h8l6 -40l4 6l4 -6l8 28q14 -14 30 12h12M14 222h14q5 -5 10 0h8l3 -5l9 55l10 -40q14 12 30 -10h12h14q5 -5 10 0h8l3 -5l9 55l10 -40q14 12 30 -10h12M234 244h14q5 -5 10 0h8l3 -5l9 45l10 -66q14 -18 30 26h12h14q5 -5 10 0h8l3 -5l9 45l10 -66q14 -18 30 26h12"/></g>
 <g clip-path="url(#fsc)"><path class="etr" d="M14 70h14q5 -5 10 0h8l3 -5l9 55l10 -56q14 -16 30 6h12h14q5 -5 10 0h8l3 -5l9 55l10 -56q14 -16 30 6h12M234 104h14q5 -5 10 0h8l6 -40l4 6l4 -6l8 28q14 -14 30 12h12h14q5 -5 10 0h8l6 -40l4 6l4 -6l8 28q14 -14 30 12h12M14 222h14q5 -5 10 0h8l3 -5l9 55l10 -40q14 12 30 -10h12h14q5 -5 10 0h8l3 -5l9 55l10 -40q14 12 30 -10h12M234 244h14q5 -5 10 0h8l3 -5l9 45l10 -66q14 -18 30 26h12h14q5 -5 10 0h8l3 -5l9 45l10 -66q14 -18 30 26h12"/>
 <path class="fx anp" style="stroke-width:2.8;stroke-linecap:round" d="M288.0 92.0q14 -14 30 12M384.0 92.0q14 -14 30 12M68.0 232.0q14 12 30 -10M164.0 232.0q14 12 30 -10M288.0 218.0q14 -18 30 26M384.0 218.0q14 -18 30 26"/></g>
 <g class="ft" font-weight="600" font-size="11.5"><text x="8" y="26">Discordanza attesa (normale)</text><text x="228" y="26">ST sopraslivellato concordante</text><text x="8" y="182">ST sottoslivellato concordante</text><text x="228" y="182">Discordanza eccessiva</text></g>
 <g class="emt" style="font-family:var(--f-mono)" font-size="10" font-weight="600"><text x="204" y="48" text-anchor="end">V1</text><text x="424" y="48" text-anchor="end">V6</text><text x="204" y="204" text-anchor="end">V2</text><text x="424" y="204" text-anchor="end">V2</text></g>
 <g class="ft fsm"><text x="8" y="146">ST e T opposti al QRS: normale nel blocco</text><text x="228" y="146">≥ 1 mm con QRS positivo: 5 punti</text><text x="8" y="302">≥ 1 mm in V1, V2 o V3: 3 punti</text><text x="228" y="302">≥ 5 mm (2 punti) o ≥ 25% dell'onda S (Smith)</text></g></svg>`},
{id:"stato-di-male",t:"Stato di male epilettico: i tempi del trattamento",c:"Una crisi che dura più di 5 minuti va trattata. A 5 minuti benzodiazepina (lorazepam endovena, midazolam buccale o intranasale, diazepam rettale); a circa 20 minuti, se continua, levetiracetam, fosfenitoina o valproato endovena; a circa 40 minuti anestesia generale in terapia intensiva.",
 enc:["antiepilettici","epilessia"],gl:["Stato di male epilettico"],st:/epile|convuls|crisi/i,
 svg:`<svg viewBox="0 0 440 156" role="img" aria-label="Linea del tempo dello stato di male epilettico: 5, 20 e 40 minuti">
 <path class="fl" style="stroke-width:2.2" d="M40 58H400"/><path class="fx" style="stroke-width:2.2" d="M394 52l8 6l-8 6"/>
 <circle class="fx anm" r="11" style="stroke-width:2.2"><animateMotion dur="7s" repeatCount="indefinite" calcMode="linear" keyPoints="0;0;.509;.509;1;1" keyTimes="0;.18;.4;.6;.82;1" path="M46 58H388"/></circle><g class="fv"><circle cx="46" cy="58" r="7"/><circle cx="220" cy="58" r="7"/><circle cx="388" cy="58" r="7"/></g>
 <g class="ft" font-weight="600" style="font-size:14px"><text x="38" y="34">5 min</text><text x="220" y="34" text-anchor="middle">circa 20 min</text><text x="400" y="34" text-anchor="end">circa 40 min</text>
 <text x="38" y="92">Benzodiazepina</text><text x="220" y="92" text-anchor="middle">Secondo farmaco</text><text x="400" y="92" text-anchor="end">Anestesia</text></g>
 <g class="ft fsm" style="font-size:11.5px;fill:var(--ink)"><text x="38" y="110">lorazepam, midazolam</text><text x="38" y="125">o diazepam</text><text x="220" y="110" text-anchor="middle">levetiracetam,</text><text x="220" y="125" text-anchor="middle">fosfenitoina o valproato EV</text><text x="400" y="110" text-anchor="end">terapia intensiva</text></g></svg>`},
{id:"paralisi-oculomotori",t:"Paralisi dei nervi III, IV e VI: come si muovono gli occhi",c:"Paziente visto di fronte: il suo occhio destro è alla nostra sinistra. Il punto in alto indica dove guarda. III nervo (oculomotore): occhio giù e in fuori, palpebra abbassata, pupilla dilatata; non riesce a portarsi verso il naso. IV nervo (trocleare): occhio più alto dell'altro, peggio guardando verso il lato opposto; il paziente inclina la testa dalla parte sana. VI nervo (abducente): occhio girato verso il naso, non riesce a guardare in fuori.",
 enc:["paralisi-oculomotori","sistema-nervoso","occhio"],gl:["Diplopia","Ptosi palpebrale","Midriasi"],st:/occhi|nervi cranici|neurolog|pupill/i,
 svg:`<svg viewBox="0 0 440 326" role="img" aria-label="Movimenti degli occhi nello sguardo al centro, a destra e a sinistra: normale e paralisi destra del terzo, quarto e sesto nervo cranico">
 <defs><clipPath id="eyc"><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/></clipPath></defs>
 <path class="dash" fill="none" d="M130 22H310"/><circle class="fv ey egz" cx="220" cy="22" r="6"/>
 <g class="ft fsm"><text x="124" y="26" text-anchor="end">destra del paziente</text><text x="316" y="26">sinistra del paziente</text><text x="160" y="46" text-anchor="middle">occhio destro</text><text x="250" y="46" text-anchor="middle">occhio sinistro</text></g>
 <rect x="4" y="51" width="432" height="62" rx="2" class="eyrow"/><g transform="translate(160 84)"><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z" fill="#fff"/><g clip-path="url(#eyc)"><g class="ey ey0"><circle r="11.5" class="eir"/><circle r="4.6" fill="#0d1517"/><circle cx="-3" cy="-3.5" r="1.8" fill="#fff"/></g></g><path class="fl" style="stroke-width:2" d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/><path class="fl" style="stroke-width:3;stroke-linecap:round" d="M-27 -19Q0 -33 27 -21"/></g><g transform="translate(250 84)"><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z" fill="#fff"/><g clip-path="url(#eyc)"><g class="ey ey0"><circle r="11.5" class="eir"/><circle r="4.6" fill="#0d1517"/><circle cx="-3" cy="-3.5" r="1.8" fill="#fff"/></g></g><path class="fl" style="stroke-width:2" d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/><path class="fl" style="stroke-width:3;stroke-linecap:round" d="M-27 -19Q0 -33 27 -21"/></g><g class="ft"><text x="14" y="88" font-weight="600">Normale</text><text class="fsm" x="298" y="83">gli occhi si muovono</text><text class="fsm" x="298" y="97">insieme in ogni direzione</text></g><rect x="4" y="119" width="432" height="62" rx="2" class="eyrow"/><g transform="translate(160 152)"><ellipse class="fx anp" rx="36" ry="27" style="stroke-width:1.6;stroke-dasharray:4 4"/><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z" fill="#fff"/><g clip-path="url(#eyc)"><g class="ey ey3"><circle r="11.5" class="eir"/><circle r="7.4" fill="#0d1517"/><circle cx="-3" cy="-3.5" r="1.8" fill="#fff"/></g><path d="M-27 0Q0 -21 27 0Q0 -1 -27 0Z" fill="#e2b59a"/><path class="fl" d="M-27 0Q0 -1 27 0"/></g><path class="fl" style="stroke-width:2" d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/><path class="fl" style="stroke-width:3;stroke-linecap:round" d="M-27 -19Q0 -33 27 -21"/></g><g transform="translate(250 152)"><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z" fill="#fff"/><g clip-path="url(#eyc)"><g class="ey ey0"><circle r="11.5" class="eir"/><circle r="4.6" fill="#0d1517"/><circle cx="-3" cy="-3.5" r="1.8" fill="#fff"/></g></g><path class="fl" style="stroke-width:2" d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/><path class="fl" style="stroke-width:3;stroke-linecap:round" d="M-27 -19Q0 -33 27 -21"/></g><g class="ft"><text x="14" y="150" font-weight="600">III nervo destro</text><text class="fsm" x="14" y="165">oculomotore</text><text class="fsm" x="298" y="151">giù e in fuori, ptosi,</text><text class="fsm" x="298" y="165">pupilla dilatata</text></g><rect x="4" y="187" width="432" height="62" rx="2" class="eyrow"/><g transform="translate(160 220)"><ellipse class="fx anp" rx="36" ry="27" style="stroke-width:1.6;stroke-dasharray:4 4"/><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z" fill="#fff"/><g clip-path="url(#eyc)"><g class="ey ey4"><circle r="11.5" class="eir"/><circle r="4.6" fill="#0d1517"/><circle cx="-3" cy="-3.5" r="1.8" fill="#fff"/></g></g><path class="fl" style="stroke-width:2" d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/><path class="fl" style="stroke-width:3;stroke-linecap:round" d="M-27 -19Q0 -33 27 -21"/></g><g transform="translate(250 220)"><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z" fill="#fff"/><g clip-path="url(#eyc)"><g class="ey ey0"><circle r="11.5" class="eir"/><circle r="4.6" fill="#0d1517"/><circle cx="-3" cy="-3.5" r="1.8" fill="#fff"/></g></g><path class="fl" style="stroke-width:2" d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/><path class="fl" style="stroke-width:3;stroke-linecap:round" d="M-27 -19Q0 -33 27 -21"/></g><g class="ft"><text x="14" y="218" font-weight="600">IV nervo destro</text><text class="fsm" x="14" y="233">trocleare</text><text class="fsm" x="298" y="219">occhio più alto, peggio</text><text class="fsm" x="298" y="233">guardando a sinistra</text></g><rect x="4" y="255" width="432" height="62" rx="2" class="eyrow"/><g transform="translate(160 288)"><ellipse class="fx anp" rx="36" ry="27" style="stroke-width:1.6;stroke-dasharray:4 4"/><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z" fill="#fff"/><g clip-path="url(#eyc)"><g class="ey ey6"><circle r="11.5" class="eir"/><circle r="4.6" fill="#0d1517"/><circle cx="-3" cy="-3.5" r="1.8" fill="#fff"/></g></g><path class="fl" style="stroke-width:2" d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/><path class="fl" style="stroke-width:3;stroke-linecap:round" d="M-27 -19Q0 -33 27 -21"/></g><g transform="translate(250 288)"><path d="M-27 0Q0 -21 27 0Q0 21 -27 0Z" fill="#fff"/><g clip-path="url(#eyc)"><g class="ey ey0"><circle r="11.5" class="eir"/><circle r="4.6" fill="#0d1517"/><circle cx="-3" cy="-3.5" r="1.8" fill="#fff"/></g></g><path class="fl" style="stroke-width:2" d="M-27 0Q0 -21 27 0Q0 21 -27 0Z"/><path class="fl" style="stroke-width:3;stroke-linecap:round" d="M-27 -19Q0 -33 27 -21"/></g><g class="ft"><text x="14" y="286" font-weight="600">VI nervo destro</text><text class="fsm" x="14" y="301">abducente</text><text class="fsm" x="298" y="287">occhio girato in dentro,</text><text class="fsm" x="298" y="301">non guarda a destra</text></g></svg>`},
{id:"nervo-facciale",t:"Nervo facciale: decorso in sei tappe",c:"Sei tappe evidenziate a turno. Il facciale nasce dal ponte ed entra con l'VIII nervo nel meato acustico interno; nel canale facciale dà il nervo grande petroso (GP, lacrime), il nervo dello stapedio (St) e la corda del timpano (CT, gusto). Esce dal forame stilomastoideo dando il ramo auricolare posteriore (AP), attraversa la parotide senza innervarla e si divide in cinque rami terminali: temporale, zigomatico, buccale, mandibolare marginale, cervicale. Se la lesione è del nervo (paralisi periferica) è colpita anche la fronte; se è centrale, per esempio un ictus, la fronte è risparmiata.",
 enc:["nervo-facciale","sistema-nervoso","ictus"],gl:["Nervo facciale","Paralisi di Bell","Corda del timpano"],st:/facciale|paralisi|bell|parotide|mimica/i,
 svg:`<svg viewBox="0 0 440 310" role="img" aria-label="Decorso del nervo facciale in sei tappe: ponte e meato acustico interno, canale facciale con tre rami, forame stilomastoideo, parotide, cinque rami terminali e paralisi periferica o centrale">
 <rect x="8" y="8" width="246" height="44" rx="2" class="eyrow"/><rect x="8" y="8" width="246" height="44" rx="2" class="fx vf k1" fill="none" style="stroke-width:2.6"/>
 <circle class="fbx" cx="26" cy="30" r="11"/><text x="26" y="35" text-anchor="middle" class="ft" font-weight="600" style="font-size:12px">1</text>
 <g class="ft"><text x="46" y="23" font-weight="600" style="font-size:11px">Ponte e meato acustico interno</text><text class="fsm" x="46" y="36" style="font-size:9.6px">entra con l'VIII nervo</text><text class="fsm" x="46" y="47" style="font-size:9.6px">nell'osso temporale</text></g>
 <rect x="8" y="57" width="246" height="44" rx="2" class="eyrow"/><rect x="8" y="57" width="246" height="44" rx="2" class="fx vf k2" fill="none" style="stroke-width:2.6"/>
 <circle class="fbx" cx="26" cy="79" r="11"/><text x="26" y="84" text-anchor="middle" class="ft" font-weight="600" style="font-size:12px">2</text>
 <g class="ft"><text x="46" y="72" font-weight="600" style="font-size:11px">Canale facciale: tre rami</text><text class="fsm" x="46" y="85" style="font-size:9.6px">grande petroso (lacrime), stapedio,</text><text class="fsm" x="46" y="96" style="font-size:9.6px">corda del timpano (gusto)</text></g>
 <rect x="8" y="106" width="246" height="44" rx="2" class="eyrow"/><rect x="8" y="106" width="246" height="44" rx="2" class="fx vf k3" fill="none" style="stroke-width:2.6"/>
 <circle class="fbx" cx="26" cy="128" r="11"/><text x="26" y="133" text-anchor="middle" class="ft" font-weight="600" style="font-size:12px">3</text>
 <g class="ft"><text x="46" y="121" font-weight="600" style="font-size:11px">Forame stilomastoideo</text><text class="fsm" x="46" y="134" style="font-size:9.6px">esce dal cranio e dà il ramo</text><text class="fsm" x="46" y="145" style="font-size:9.6px">auricolare posteriore</text></g>
 <rect x="8" y="155" width="246" height="44" rx="2" class="eyrow"/><rect x="8" y="155" width="246" height="44" rx="2" class="fx vf k4" fill="none" style="stroke-width:2.6"/>
 <circle class="fbx" cx="26" cy="177" r="11"/><text x="26" y="182" text-anchor="middle" class="ft" font-weight="600" style="font-size:12px">4</text>
 <g class="ft"><text x="46" y="170" font-weight="600" style="font-size:11px">Parotide</text><text class="fsm" x="46" y="183" style="font-size:9.6px">la attraversa senza innervarla</text><text class="fsm" x="46" y="194" style="font-size:9.6px">(la saliva parotidea è del IX nervo)</text></g>
 <rect x="8" y="204" width="246" height="44" rx="2" class="eyrow"/><rect x="8" y="204" width="246" height="44" rx="2" class="fx vf k5" fill="none" style="stroke-width:2.6"/>
 <circle class="fbx" cx="26" cy="226" r="11"/><text x="26" y="231" text-anchor="middle" class="ft" font-weight="600" style="font-size:12px">5</text>
 <g class="ft"><text x="46" y="219" font-weight="600" style="font-size:11px">Cinque rami terminali</text><text class="fsm" x="46" y="232" style="font-size:9.6px">temporale, zigomatico, buccale,</text><text class="fsm" x="46" y="243" style="font-size:9.6px">mandibolare marginale, cervicale</text></g>
 <rect x="8" y="253" width="246" height="44" rx="2" class="eyrow"/><rect x="8" y="253" width="246" height="44" rx="2" class="fx vf k6" fill="none" style="stroke-width:2.6"/>
 <circle class="fbx" cx="26" cy="275" r="11"/><text x="26" y="280" text-anchor="middle" class="ft" font-weight="600" style="font-size:12px">6</text>
 <g class="ft"><text x="46" y="268" font-weight="600" style="font-size:11px">Clinica: paralisi del volto</text><text class="fsm" x="46" y="281" style="font-size:9.6px">periferica: colpisce anche la fronte</text><text class="fsm" x="46" y="292" style="font-size:9.6px">centrale (ictus): fronte risparmiata</text></g>
 <rect x="262" y="8" width="170" height="294" rx="2" class="eyrow"/><rect x="262" y="8" width="170" height="294" rx="2" class="fx vf k6" fill="none" style="stroke-width:2.6"/>
 <g class="fl" fill="none" style="stroke-width:3"><path d="M290 30 L290 62 L325 100 L325 150 L338 205"/></g>
 <g class="fl" fill="none" style="stroke-width:1.8"><path d="M325 100 L360 84 M325 100 L366 100 M325 100 L362 118 M325 150 L286 160"/><path d="M338 205 L292 262 M338 205 L318 262 M338 205 L344 262 M338 205 L370 262 M338 205 L396 262"/></g>
 <ellipse cx="340" cy="212" rx="48" ry="22" style="fill:var(--paper);stroke:var(--muted);stroke-width:1"/>
 <circle cx="290" cy="30" r="6" class="fh"/><circle cx="290" cy="62" r="6" class="fh"/><circle cx="325" cy="100" r="6" class="fh"/><circle cx="325" cy="150" r="6" class="fh"/>
 <g class="fh"><circle cx="292" cy="262" r="3.5"/><circle cx="318" cy="262" r="3.5"/><circle cx="344" cy="262" r="3.5"/><circle cx="370" cy="262" r="3.5"/><circle cx="396" cy="262" r="3.5"/></g>
 <g class="ft fsm" style="font-size:9.6px"><text x="300" y="33">ponte</text><text x="300" y="65">meato</text><text x="316" y="104" text-anchor="end">genicolato</text><text x="366" y="87">GP</text><text x="372" y="103">St</text><text x="368" y="121">CT</text><text x="337" y="148">forame</text><text x="337" y="159">stilomast.</text><text x="282" y="164" text-anchor="end">AP</text><text x="392" y="200">parotide</text></g>
 <g class="ft" text-anchor="middle" font-weight="600" style="font-size:12px"><text x="292" y="279">T</text><text x="318" y="279">Z</text><text x="344" y="279">B</text><text x="370" y="279">M</text><text x="396" y="279">C</text></g>
 <text class="ft fsm" x="344" y="295" text-anchor="middle" style="font-size:9.6px">rami terminali</text>
 <circle class="fbx" cx="274" cy="30" r="7"/><text class="ft fb" x="274" y="33.5" text-anchor="middle" font-size="10">1</text><circle class="fbx" cx="346" cy="77" r="7"/><text class="ft fb" x="346" y="80.5" text-anchor="middle" font-size="10">2</text><circle class="fbx" cx="300" cy="142" r="7"/><text class="ft fb" x="300" y="145.5" text-anchor="middle" font-size="10">3</text><circle class="fbx" cx="412" cy="218" r="7"/><text class="ft fb" x="412" y="221.5" text-anchor="middle" font-size="10">4</text><circle class="fbx" cx="300" cy="292" r="7"/><text class="ft fb" x="300" y="295.5" text-anchor="middle" font-size="10">5</text>
 <rect x="276" y="16" width="62" height="60" rx="2" class="fx vf k1" fill="none" style="stroke-width:2.6"/>
 <rect x="268" y="76" width="128" height="54" rx="2" class="fx vf k2" fill="none" style="stroke-width:2.6"/>
 <rect x="268" y="138" width="112" height="36" rx="2" class="fx vf k3" fill="none" style="stroke-width:2.6"/>
 <ellipse cx="340" cy="212" rx="54" ry="27" class="fx vf k4" fill="none" style="stroke-width:2.6"/>
 <rect x="278" y="250" width="130" height="36" rx="2" class="fx vf k5" fill="none" style="stroke-width:2.6"/>
 </svg>`},
{id:"campo-visivo",t:"Vie ottiche: dalla sede della lesione al difetto del campo visivo",c:"Le vie ottiche viste dall'alto, con sei lesioni a destra evidenziate a turno. I campi sono disegnati come li vede il paziente (S = occhio sinistro, D = occhio destro); la parte scura è quella persa. Prima del chiasma è colpito un solo occhio; al chiasma si perdono le due metà esterne; dietro il chiasma si perde la metà opposta del campo in entrambi gli occhi, tutta o un quadrante.",
 enc:["campo-visivo-difetti","occhio","ictus"],gl:["Emianopsia","Quadrantopsia"],st:/occhi|vista|campo visivo|neurolog/i,
 svg:`<svg viewBox="0 0 440 396" role="img" aria-label="Vie ottiche viste dall'alto con sei sedi di lesione a destra e i sei difetti del campo visivo corrispondenti">
 <rect x="8" y="4" width="424" height="188" rx="2" class="eyrow"/>
 <g class="fs"><path d="M170 30L220 78L260 112M270 30L220 78L180 112"/><path d="M260 112C258 130 250 150 244 170M260 112C330 104 320 168 250 174"/><path d="M180 112C182 130 190 150 196 170M180 112C110 104 120 168 190 174"/></g>
 <g style="fill:var(--paper);stroke:var(--ink);stroke-width:1.4"><circle cx="170" cy="28" r="13"/><circle cx="270" cy="28" r="13"/><ellipse cx="180" cy="112" rx="8" ry="5"/><ellipse cx="260" cy="112" rx="8" ry="5"/><ellipse cx="196" cy="174" rx="16" ry="7"/><ellipse cx="244" cy="174" rx="16" ry="7"/></g>
 <circle class="fx vf k1" cx="245" cy="53" r="12" style="stroke-width:2.4"/><circle class="fv" cx="245" cy="53" r="7"/><text x="245" y="56.4" text-anchor="middle" font-size="9.5" font-weight="600" style="font-family:var(--f-body);fill:var(--paper)">1</text><circle class="fx vf k2" cx="220" cy="78" r="12" style="stroke-width:2.4"/><circle class="fv" cx="220" cy="78" r="7"/><text x="220" y="81.4" text-anchor="middle" font-size="9.5" font-weight="600" style="font-family:var(--f-body);fill:var(--paper)">2</text><circle class="fx vf k3" cx="240" cy="95" r="12" style="stroke-width:2.4"/><circle class="fv" cx="240" cy="95" r="7"/><text x="240" y="98.4" text-anchor="middle" font-size="9.5" font-weight="600" style="font-family:var(--f-body);fill:var(--paper)">3</text><circle class="fx vf k4" cx="297" cy="140" r="12" style="stroke-width:2.4"/><circle class="fv" cx="297" cy="140" r="7"/><text x="297" y="143.4" text-anchor="middle" font-size="9.5" font-weight="600" style="font-family:var(--f-body);fill:var(--paper)">4</text><circle class="fx vf k5" cx="254" cy="138" r="12" style="stroke-width:2.4"/><circle class="fv" cx="254" cy="138" r="7"/><text x="254" y="141.4" text-anchor="middle" font-size="9.5" font-weight="600" style="font-family:var(--f-body);fill:var(--paper)">5</text><circle class="fx vf k6" cx="244" cy="172" r="12" style="stroke-width:2.4"/><circle class="fv" cx="244" cy="172" r="7"/><text x="244" y="175.4" text-anchor="middle" font-size="9.5" font-weight="600" style="font-family:var(--f-body);fill:var(--paper)">6</text>
 <g class="ft fsm"><text x="16" y="18">visto dall'alto</text><text x="150" y="32" text-anchor="end">occhio sinistro</text><text x="290" y="32">occhio destro</text><text x="180" y="58" text-anchor="end">nervo ottico</text><text x="204" y="82" text-anchor="end">chiasma</text><text x="188" y="99" text-anchor="end">tratto ottico</text><text x="142" y="116" text-anchor="end">corpo genicolato</text><text x="124" y="146" text-anchor="end">ansa di Meyer</text><text x="124" y="159" text-anchor="end">(temporale)</text><text x="316" y="176">radiazione</text><text x="316" y="187">parietale: 5</text><text x="172" y="188" text-anchor="end">corteccia visiva</text></g>
 <rect x="8" y="200" width="136" height="92" rx="2" class="eyrow"/><rect x="8" y="200" width="136" height="92" rx="2" class="fx vf k1" style="stroke-width:2.6"/><circle cx="52" cy="248" r="17" fill="#f2f2f2"/><circle cx="102" cy="248" r="17" fill="#f2f2f2"/><circle cx="102" cy="248" r="17" fill="#22343a"/><g fill="none" style="stroke:var(--muted);stroke-width:1"><circle cx="52" cy="248" r="17"/><circle cx="102" cy="248" r="17"/></g><g class="ft"><text x="16" y="217" font-weight="600" font-size="10.5">1 · Nervo ottico</text><text class="fsm" x="26" y="252" text-anchor="middle">S</text><text class="fsm" x="128" y="252" text-anchor="middle">D</text><text class="fsm" style="font-size:9.6px" x="76" y="284" text-anchor="middle">cecità dell'occhio destro</text></g><rect x="152" y="200" width="136" height="92" rx="2" class="eyrow"/><rect x="152" y="200" width="136" height="92" rx="2" class="fx vf k2" style="stroke-width:2.6"/><circle cx="196" cy="248" r="17" fill="#f2f2f2"/><circle cx="246" cy="248" r="17" fill="#f2f2f2"/><path fill="#22343a" d="M196 231A17 17 0 0 0 196 265Z"/><path fill="#22343a" d="M246 231A17 17 0 0 1 246 265Z"/><g fill="none" style="stroke:var(--muted);stroke-width:1"><circle cx="196" cy="248" r="17"/><circle cx="246" cy="248" r="17"/></g><g class="ft"><text x="160" y="217" font-weight="600" font-size="10.5">2 · Chiasma ottico</text><text class="fsm" x="170" y="252" text-anchor="middle">S</text><text class="fsm" x="272" y="252" text-anchor="middle">D</text><text class="fsm" style="font-size:9.6px" x="220" y="284" text-anchor="middle">emianopsia bitemporale</text></g><rect x="296" y="200" width="136" height="92" rx="2" class="eyrow"/><rect x="296" y="200" width="136" height="92" rx="2" class="fx vf k3" style="stroke-width:2.6"/><circle cx="340" cy="248" r="17" fill="#f2f2f2"/><circle cx="390" cy="248" r="17" fill="#f2f2f2"/><path fill="#22343a" d="M340 231A17 17 0 0 0 340 265Z"/><path fill="#22343a" d="M390 231A17 17 0 0 0 390 265Z"/><g fill="none" style="stroke:var(--muted);stroke-width:1"><circle cx="340" cy="248" r="17"/><circle cx="390" cy="248" r="17"/></g><g class="ft"><text x="304" y="217" font-weight="600" font-size="10.5">3 · Tratto ottico</text><text class="fsm" x="314" y="252" text-anchor="middle">S</text><text class="fsm" x="416" y="252" text-anchor="middle">D</text><text class="fsm" style="font-size:9.6px" x="364" y="284" text-anchor="middle">emianopsia omonima sinistra</text></g><rect x="8" y="300" width="136" height="92" rx="2" class="eyrow"/><rect x="8" y="300" width="136" height="92" rx="2" class="fx vf k4" style="stroke-width:2.6"/><circle cx="52" cy="348" r="17" fill="#f2f2f2"/><circle cx="102" cy="348" r="17" fill="#f2f2f2"/><path fill="#22343a" d="M52 348L52 331A17 17 0 0 0 35 348Z"/><path fill="#22343a" d="M102 348L102 331A17 17 0 0 0 85 348Z"/><g fill="none" style="stroke:var(--muted);stroke-width:1"><circle cx="52" cy="348" r="17"/><circle cx="102" cy="348" r="17"/></g><g class="ft"><text x="16" y="317" font-weight="600" font-size="10.5">4 · Ansa di Meyer</text><text class="fsm" x="26" y="352" text-anchor="middle">S</text><text class="fsm" x="128" y="352" text-anchor="middle">D</text><text class="fsm" style="font-size:9.6px" x="76" y="384" text-anchor="middle">quadrante superiore sinistro</text></g><rect x="152" y="300" width="136" height="92" rx="2" class="eyrow"/><rect x="152" y="300" width="136" height="92" rx="2" class="fx vf k5" style="stroke-width:2.6"/><circle cx="196" cy="348" r="17" fill="#f2f2f2"/><circle cx="246" cy="348" r="17" fill="#f2f2f2"/><path fill="#22343a" d="M196 348L179 348A17 17 0 0 0 196 365Z"/><path fill="#22343a" d="M246 348L229 348A17 17 0 0 0 246 365Z"/><g fill="none" style="stroke:var(--muted);stroke-width:1"><circle cx="196" cy="348" r="17"/><circle cx="246" cy="348" r="17"/></g><g class="ft"><text x="160" y="317" font-weight="600" font-size="10.5">5 · Radiazione parietale</text><text class="fsm" x="170" y="352" text-anchor="middle">S</text><text class="fsm" x="272" y="352" text-anchor="middle">D</text><text class="fsm" style="font-size:9.6px" x="220" y="384" text-anchor="middle">quadrante inferiore sinistro</text></g><rect x="296" y="300" width="136" height="92" rx="2" class="eyrow"/><rect x="296" y="300" width="136" height="92" rx="2" class="fx vf k6" style="stroke-width:2.6"/><circle cx="340" cy="348" r="17" fill="#f2f2f2"/><circle cx="390" cy="348" r="17" fill="#f2f2f2"/><path fill="#22343a" d="M340 331A17 17 0 0 0 340 365Z"/><circle cx="340" cy="348" r="4.5" fill="#f2f2f2"/><path fill="#22343a" d="M390 331A17 17 0 0 0 390 365Z"/><circle cx="390" cy="348" r="4.5" fill="#f2f2f2"/><g fill="none" style="stroke:var(--muted);stroke-width:1"><circle cx="340" cy="348" r="17"/><circle cx="390" cy="348" r="17"/></g><g class="ft"><text x="304" y="317" font-weight="600" font-size="10.5">6 · Corteccia occipitale</text><text class="fsm" x="314" y="352" text-anchor="middle">S</text><text class="fsm" x="416" y="352" text-anchor="middle">D</text><text class="fsm" style="font-size:9.6px" x="364" y="384" text-anchor="middle">emianopsia sin., macula salva</text></g></svg>`},
{id:"nefrone-diuretici",t:"Dove agiscono i diuretici nel nefrone",c:"Tre gruppi, tre sedi. Diuretici dell'ansa (furosemide): ansa di Henle, i più potenti, usati per togliere liquidi nello scompenso. Tiazidici (indapamide, idroclorotiazide): tubulo distale, soprattutto per la pressione. Risparmiatori di potassio (spironolattone, amiloride): tratto finale del nefrone, trattengono il potassio. Ansa e tiazidici abbassano il potassio, i risparmiatori lo alzano.",
 enc:["diuretici","rene-fisiologia","scompenso"],gl:[],st:/diuretic|rene|nefron/i,
 svg:`<svg viewBox="0 0 440 262" role="img" aria-label="Nefrone schematico con le tre sedi d'azione dei diuretici: ansa di Henle, tubulo distale, tratto finale">
 <path class="fl" style="stroke-width:13;stroke-linecap:round" d="M72 52C92 36 100 72 120 58C128 54 132 60 132 70V150C132 176 164 176 164 150V70C164 50 178 46 188 58C198 72 214 44 226 58C232 64 232 74 232 84V196"/><path d="M72 52C92 36 100 72 120 58C128 54 132 60 132 70V150C132 176 164 176 164 150V70C164 50 178 46 188 58C198 72 214 44 226 58C232 64 232 74 232 84V196" fill="none" stroke="#f6e3c5" stroke-width="9" stroke-linecap="round"/>
 <path d="M132 104V150C132 176 164 176 164 150V84" fill="none" stroke-width="7" stroke-linecap="round" opacity=".22" style="stroke:var(--scrub)"/><path class="ans" d="M132 104V150C132 176 164 176 164 150V84" fill="none" stroke-width="9" stroke-linecap="round" style="stroke:var(--scrub)"/><path d="M164 70C164 50 178 46 188 58C198 72 214 44 226 58" fill="none" stroke-width="7" stroke-linecap="round" opacity=".22" style="stroke:var(--scrub)"/><path class="ans s2" d="M164 70C164 50 178 46 188 58C198 72 214 44 226 58" fill="none" stroke-width="9" stroke-linecap="round" style="stroke:var(--scrub)"/><path d="M228 60C232 66 232 76 232 84V196" fill="none" stroke-width="7" stroke-linecap="round" opacity=".22" style="stroke:var(--scrub)"/><path class="ans s3" d="M228 60C232 66 232 76 232 84V196" fill="none" stroke-width="9" stroke-linecap="round" style="stroke:var(--scrub)"/>
 <path d="M40 22L56 42" fill="none" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/><circle cx="62" cy="52" r="14" fill="#e06c5f" stroke="#8f2f27" stroke-width="1.6"/><g fill="#c0392b"><circle cx="57" cy="48" r="4.2"/><circle cx="66" cy="47" r="4.2"/><circle cx="58" cy="57" r="4.2"/><circle cx="67" cy="56" r="4.2"/></g>
 <circle class="fdrop anm" r="2.6" fill="#3b82c4"><animateMotion dur="7s" begin="0s" repeatCount="indefinite" path="M72 52C92 36 100 72 120 58C128 54 132 60 132 70V150C132 176 164 176 164 150V70C164 50 178 46 188 58C198 72 214 44 226 58C232 64 232 74 232 84V196"/></circle><circle class="fdrop anm" r="2.6" fill="#3b82c4"><animateMotion dur="7s" begin="-1.75s" repeatCount="indefinite" path="M72 52C92 36 100 72 120 58C128 54 132 60 132 70V150C132 176 164 176 164 150V70C164 50 178 46 188 58C198 72 214 44 226 58C232 64 232 74 232 84V196"/></circle><circle class="fdrop anm" r="2.6" fill="#3b82c4"><animateMotion dur="7s" begin="-3.5s" repeatCount="indefinite" path="M72 52C92 36 100 72 120 58C128 54 132 60 132 70V150C132 176 164 176 164 150V70C164 50 178 46 188 58C198 72 214 44 226 58C232 64 232 74 232 84V196"/></circle><circle class="fdrop anm" r="2.6" fill="#3b82c4"><animateMotion dur="7s" begin="-5.25s" repeatCount="indefinite" path="M72 52C92 36 100 72 120 58C128 54 132 60 132 70V150C132 176 164 176 164 150V70C164 50 178 46 188 58C198 72 214 44 226 58C232 64 232 74 232 84V196"/></circle>
 <g class="ft fsm"><text x="62" y="84" text-anchor="middle">glomerulo</text><text x="62" y="96" text-anchor="middle">(filtro)</text><text x="148" y="196" text-anchor="middle">ansa di Henle</text><text x="196" y="34" text-anchor="middle">tubulo distale</text><text x="232" y="216" text-anchor="middle">tratto finale</text></g>
 <rect x="262" y="18" width="172" height="54" rx="2" class="eyrow"/><rect class="ans" x="262" y="18" width="172" height="54" rx="2" fill="none" stroke-width="2.6" style="stroke:var(--scrub)"/><g class="ft"><text x="276" y="36" font-weight="600" font-size="11.5">Dell'ansa · furosemide</text><text class="fsm" x="276" y="51">ansa di Henle: i più potenti,</text><text class="fsm" x="276" y="64">tolgono liquidi nello scompenso</text></g><rect x="262" y="80" width="172" height="54" rx="2" class="eyrow"/><rect class="ans s2" x="262" y="80" width="172" height="54" rx="2" fill="none" stroke-width="2.6" style="stroke:var(--scrub)"/><g class="ft"><text x="276" y="98" font-weight="600" font-size="11.5">Tiazidici · indapamide</text><text class="fsm" x="276" y="113">tubulo distale: soprattutto</text><text class="fsm" x="276" y="126">per la pressione alta</text></g><rect x="262" y="142" width="172" height="54" rx="2" class="eyrow"/><rect class="ans s3" x="262" y="142" width="172" height="54" rx="2" fill="none" stroke-width="2.6" style="stroke:var(--scrub)"/><g class="ft"><text x="276" y="160" font-weight="600" font-size="11.5">Risparmiatori di potassio</text><text class="fsm" x="276" y="175">spironolattone, amiloride:</text><text class="fsm" x="276" y="188">tratto finale, trattengono K⁺</text></g>
 <circle class="fbx" cx="114" cy="150" r="7"/><text class="ft fb" x="114" y="153.5" text-anchor="middle" font-size="10">1</text><circle class="fbx" cx="150" cy="30" r="7"/><text class="ft fb" x="150" y="33.5" text-anchor="middle" font-size="10">2</text><circle class="fbx" cx="250" cy="130" r="7"/><text class="ft fb" x="250" y="133.5" text-anchor="middle" font-size="10">3</text><circle class="fbx" cx="422" cy="32" r="7"/><text class="ft fb" x="422" y="35.5" text-anchor="middle" font-size="10">1</text><circle class="fbx" cx="422" cy="94" r="7"/><text class="ft fb" x="422" y="97.5" text-anchor="middle" font-size="10">2</text><circle class="fbx" cx="422" cy="156" r="7"/><text class="ft fb" x="422" y="159.5" text-anchor="middle" font-size="10">3</text>
 <rect x="8" y="226" width="424" height="30" rx="2" class="eyrow"/><g class="ft" style="font-size:11px"><text x="18" y="245"><tspan font-weight="600">Potassio:</tspan> ansa e tiazidici lo abbassano ↓ · spironolattone e amiloride lo alzano ↑</text></g></svg>`},
{id:"asse-cardiaco",t:"Asse elettrico: i quattro quadranti e i due metodi",c:"Le sei derivazioni degli arti formano una raggiera: DI a 0°, aVF a +90°. Con DI e aVF si trova il quadrante: tutte e due positive, asse normale; DI positiva e aVF negativa, si guarda DII (positiva: tra 0° e −30°, ancora normale; negativa: deviazione a sinistra); DI negativa e aVF positiva, deviazione a destra; tutte e due negative, deviazione estrema. Per stimare i gradi si cerca il QRS isodifasico: l'asse è perpendicolare a quella derivazione.",
 enc:["ecg-asse","ecg-lettura","ecg-basi"],gl:["Asse elettrico cardiaco","Sistema esassiale"],st:/ecg|asse|derivazion/i,
 svg:`<svg viewBox="0 0 440 318" role="img" aria-label="Sistema esassiale con i quattro quadranti dell'asse elettrico e i due metodi per calcolarlo: DI più aVF e derivazione isodifasica">
 <rect x="8" y="4" width="232" height="310" rx="2" class="eyrow"/>
 <path d="M124 150L214.0 150.0A90 90 0 0 1 124.0 240.0Z" style="fill:var(--ok)" opacity=".16"/>
 <path d="M124 150L124.0 60.0A90 90 0 0 1 214.0 150.0Z" style="fill:var(--amber)" opacity=".16"/>
 <path d="M124 150L124.0 240.0A90 90 0 0 1 34.0 150.0Z" style="fill:var(--amber)" opacity=".16"/>
 <path d="M124 150L34.0 150.0A90 90 0 0 1 124.0 60.0Z" style="fill:var(--vital)" opacity=".16"/>
 <circle cx="124" cy="150" r="90" class="lead"/>
 <path d="M34.0 150.0L214.0 150.0" class="lead" stroke-dasharray="0"/>
 <path d="M79.0 72.1L169.0 227.9" class="lead" stroke-dasharray="3 3"/>
 <path d="M124.0 60.0L124.0 240.0" class="lead" stroke-dasharray="0"/>
 <path d="M169.0 72.1L79.0 227.9" class="lead" stroke-dasharray="3 3"/>
 <path d="M201.9 195.0L46.1 105.0" class="lead" stroke-dasharray="3 3"/>
 <path d="M46.1 195.0L201.9 105.0" class="lead" stroke-dasharray="3 3"/>
 <g class="ft" font-size="10" font-weight="600" text-anchor="middle">
 <text x="229.0" y="153.5" style="font-size:10px">DI</text>
 <text x="176.5" y="244.4" style="font-size:10px">DII</text>
 <text x="124.0" y="258.5" style="font-size:10px">aVF</text>
 <text x="71.5" y="244.4" style="font-size:10px">DIII</text>
 <text x="33.1" y="101.0" style="font-size:10px">aVR</text>
 <text x="214.9" y="101.0" style="font-size:10px">aVL</text>
 </g>
 <g class="ft fsm" text-anchor="middle">
 <text x="21.0" y="153.5" style="font-size:9px">±180°</text>
 <text x="124.0" y="50.5" style="font-size:9px">−90°</text>
 </g>
 <g class="ft" text-anchor="middle" style="font-size:9.6px" font-weight="600">
 <text x="174.8" y="197.5" style="font-size:9px">NORMALE</text>
 <text x="173" y="107.5" style="font-size:9px">SINISTRA</text>
 <text x="73.2" y="197.5" style="font-size:9px">DESTRA</text>
 <text x="74.5" y="107.5" style="font-size:9px">ESTREMA</text>
 </g>
 <g class="vf k1"><path d="M124 150L214.0 150.0A90 90 0 0 1 124.0 240.0Z" style="fill:var(--ok)" opacity=".42"/><g class=""><path d="M124 150L143.9 224.4" style="stroke:var(--ok)" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M146.3 233.1L151.7 218.6L134.3 223.3Z" style="fill:var(--ok)"/></g></g>
 <g class="vf k2"><path d="M124 150L124.0 60.0A90 90 0 0 1 214.0 150.0Z" style="fill:var(--amber)" opacity=".42"/><g class=""><path d="M124 150L143.9 75.6" style="stroke:var(--amber)" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M146.3 66.9L134.3 76.7L151.7 81.4Z" style="fill:var(--amber)"/></g></g>
 <g class="vf k3"><path d="M124 150L124.0 240.0A90 90 0 0 1 34.0 150.0Z" style="fill:var(--amber)" opacity=".42"/><g class=""><path d="M124 150L104.1 224.4" style="stroke:var(--amber)" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M101.7 233.1L113.7 223.3L96.3 218.6Z" style="fill:var(--amber)"/></g></g>
 <g class="vf k4"><path d="M124 150L34.0 150.0A90 90 0 0 1 124.0 60.0Z" style="fill:var(--vital)" opacity=".42"/><g class=""><path d="M124 150L104.1 75.6" style="stroke:var(--vital)" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M101.7 66.9L96.3 81.4L113.7 76.7Z" style="fill:var(--vital)"/></g></g>
 <g class="vf k5"><path d="M124 150L201.9 105.0A90 90 0 0 1 214.0 150.0Z" style="fill:var(--ok)" opacity=".5"/><path d="M124 150L124.0 60.0A90 90 0 0 1 201.9 105.0Z" style="fill:var(--amber)" opacity=".5"/><path d="M79.0 72.1L169.0 227.9" style="stroke:var(--ok)" stroke-width="2.6" fill="none"/></g>
 <g class="vf k6"><path d="M46.1 195.0L201.9 105.0" style="stroke:var(--amber)" stroke-width="2.8" fill="none"/><path d="M79.0 72.1L124 150" style="stroke:var(--ok)" stroke-width="1.6" stroke-dasharray="4 3" fill="none"/><g class=""><path d="M124 150L162.5 216.7" style="stroke:var(--ok)" stroke-width="3.2" stroke-linecap="round" fill="none"/><path d="M167.0 224.5L168.5 209.1L152.9 218.1Z" style="fill:var(--ok)"/></g><path d="M136.1 143.0L143.1 155.1L131.0 162.1" fill="none" style="stroke:var(--ok)" stroke-width="1.4"/></g>
 <circle cx="124" cy="150" r="3.4" class="fv"/>
 <g class="ft fsm"><text x="16" y="20">piano frontale · gradi positivi in senso orario</text><text x="124" y="290" text-anchor="middle">asse normale: da −30° a +90°</text><text x="124" y="304" text-anchor="middle">oltre −30° sinistra · oltre +90° destra</text></g>
 <rect x="248" y="4.0" width="184" height="48" rx="2" class="eyrow"/><rect x="248" y="4.0" width="184" height="48" rx="2" class="fx vf k1" fill="none" style="stroke:var(--ok);stroke-width:2.6"/>
 <path d="M256 30.0h6l2 2l3 -13l3 14l2 -3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M288 30.0h6l2 2l3 -13l3 14l2 -3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
 <g class="ft"><text class="fsm" x="267" y="16.0" text-anchor="middle" style="font-size:9px">DI</text><text class="fsm" x="299" y="16.0" text-anchor="middle" style="font-size:9px">aVF</text><text x="322" y="25.0" font-weight="600" style="font-size:10.5px">Asse normale</text><text class="fsm" x="322" y="39.0" style="font-size:9.6px">da 0° a +90°</text></g>
 <rect x="248" y="56.4" width="184" height="48" rx="2" class="eyrow"/><rect x="248" y="56.4" width="184" height="48" rx="2" class="fx vf k2" fill="none" style="stroke:var(--amber);stroke-width:2.6"/>
 <path d="M256 82.4h6l2 2l3 -13l3 14l2 -3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M288 82.4h6l2 -2l3 13l3 -14l2 3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
 <g class="ft"><text class="fsm" x="267" y="68.4" text-anchor="middle" style="font-size:9px">DI</text><text class="fsm" x="299" y="68.4" text-anchor="middle" style="font-size:9px">aVF</text><text x="322" y="77.4" font-weight="600" style="font-size:10.5px">Guardare DII</text><text class="fsm" x="322" y="91.4" style="font-size:9.6px">normale o sinistra</text></g>
 <rect x="248" y="108.8" width="184" height="48" rx="2" class="eyrow"/><rect x="248" y="108.8" width="184" height="48" rx="2" class="fx vf k3" fill="none" style="stroke:var(--amber);stroke-width:2.6"/>
 <path d="M256 134.8h6l2 -2l3 13l3 -14l2 3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M288 134.8h6l2 2l3 -13l3 14l2 -3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
 <g class="ft"><text class="fsm" x="267" y="120.8" text-anchor="middle" style="font-size:9px">DI</text><text class="fsm" x="299" y="120.8" text-anchor="middle" style="font-size:9px">aVF</text><text x="322" y="129.8" font-weight="600" style="font-size:10.5px">Deviazione destra</text><text class="fsm" x="322" y="143.8" style="font-size:9.6px">da +90° a 180°</text></g>
 <rect x="248" y="161.2" width="184" height="48" rx="2" class="eyrow"/><rect x="248" y="161.2" width="184" height="48" rx="2" class="fx vf k4" fill="none" style="stroke:var(--vital);stroke-width:2.6"/>
 <path d="M256 187.2h6l2 -2l3 13l3 -14l2 3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M288 187.2h6l2 -2l3 13l3 -14l2 3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
 <g class="ft"><text class="fsm" x="267" y="173.2" text-anchor="middle" style="font-size:9px">DI</text><text class="fsm" x="299" y="173.2" text-anchor="middle" style="font-size:9px">aVF</text><text x="322" y="182.2" font-weight="600" style="font-size:10.5px">Deviazione estrema</text><text class="fsm" x="322" y="196.2" style="font-size:9.6px">da −90° a 180°</text></g>
 <rect x="248" y="213.6" width="184" height="48" rx="2" class="eyrow"/><rect x="248" y="213.6" width="184" height="48" rx="2" class="fx vf k5" fill="none" style="stroke:var(--ok);stroke-width:2.6"/>
 <path d="M256 239.6h6l2 2l3 -13l3 14l2 -3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/><path d="M288 239.6h6l2 -2l3 13l3 -14l2 3h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
 <g class="ft"><text class="fsm" x="267" y="225.6" text-anchor="middle" style="font-size:9px">DII</text><text class="fsm" x="299" y="225.6" text-anchor="middle" style="font-size:9px"></text><text x="322" y="234.6" font-weight="600" style="font-size:9.6px">DII + : 0°/−30°, normale</text><text class="fsm" x="322" y="248.6" style="font-size:9.6px">DII − : deviazione sinistra</text></g>
 <rect x="248" y="266.0" width="184" height="48" rx="2" class="eyrow"/><rect x="248" y="266.0" width="184" height="48" rx="2" class="fx vf k6" fill="none" style="stroke:var(--ok);stroke-width:2.6"/>
 <path d="M256 292.0h6l2 -1l3 -8l4 16l3 -8l2 1h6" fill="none" stroke="var(--ink)" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>
 <g class="ft"><text class="fsm" x="269" y="278.0" text-anchor="middle" style="font-size:9px">aVL</text><text x="290" y="287.0" font-weight="600" style="font-size:10.5px">QRS isodifasico</text><text class="fsm" x="290" y="301.0" style="font-size:9.6px">asse a 90° da lì: qui +60°</text></g>
 </svg>`},
{id:"avrt-circuiti",t:"WPW e AVRT: il circuito decide il QRS",c:"Tre circuiti a confronto, evidenziati a turno. Con ritmo sinusale l'impulso passa insieme dal nodo AV e dal Kent: PR corto, onda delta, QRS largo. Nell'AVRT ortodromica scende dal nodo AV e risale dal Kent: QRS stretto, con la P retrograda nell'ST. Nell'antidromica scende dal Kent: QRS largo, simile a una TV. Trappola: nell'antidromica niente farmaci che bloccano il nodo AV.",
 enc:["ecg-avrt","ecg-preeccitazione"],gl:["AVRT","Intervallo RP"],st:/ecg|tachicardi|wpw|pre-eccit/i,
 svg:`<svg viewBox="0 0 440 326" role="img" aria-label="Tre circuiti tra atri e ventricoli: ritmo sinusale con pre-eccitazione, AVRT ortodromica con QRS stretto, AVRT antidromica con QRS largo">
 <rect x="8" y="4" width="424" height="100" rx="2" class="eyrow"/><rect x="8" y="4" width="424" height="100" rx="2" class="fx ans" fill="none" style="stroke-width:2.6"/>
 <rect x="20" y="18" width="104" height="24" rx="2" class="ff fl" style="stroke-width:1"/><rect x="20" y="66" width="104" height="26" rx="2" class="ff fl" style="stroke-width:1"/>
 <g class="ft fsm" style="font-size:9.6px"><text x="26" y="34">atri</text><text x="26" y="83">ventricoli</text><text x="42" y="57" style="fill:var(--scrub)">Kent</text><text x="104" y="57">AV</text></g>
 <path d="M34 42V66" style="stroke:var(--scrub)" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M96 42V66" stroke="var(--muted)" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="96" cy="51" r="4" class="ff fl" style="stroke-width:1.4"/>
 <path d="M34 62l-4 -7h8z M96 64l-4 -6h8z" class="fh"/>
 <circle class="fv anm" r="4.5"><animateMotion dur="2.4s" repeatCount="indefinite" calcMode="linear" keyTimes="0;.3;1" keyPoints="0;1;1" path="M34 42V66"/></circle><circle class="fv anm" r="4.5"><animateMotion dur="2.4s" repeatCount="indefinite" calcMode="linear" keyTimes="0;.7;1" keyPoints="0;1;1" path="M96 42V66"/></circle>
 <g class="ft"><text x="150" y="21" font-weight="600" style="font-size:10.5px">1 · Ritmo sinusale con pre-eccitazione</text><text class="fsm" x="150" y="35" style="font-size:9.6px">nodo AV e Kent conducono insieme</text></g>
 <rect x="150" y="42" width="274" height="54" rx="6" style="fill:var(--ecg-bg);stroke:var(--ecg-edge)"/>
 <path d="M160 83h8q4 -6 8 0h6l10 -3l10 -10l8 -13l10 +30l10 -4h14q8 -10 16 0h12 M290 83h8q4 -6 8 0h6l10 -3l10 -10l8 -13l10 +30l10 -4h14q8 -10 16 0h12" class="etr" style="stroke-width:1.7"/>
 <text class="ft fsm" x="418" y="52" text-anchor="end" style="font-size:9.6px">PR corto, onda delta, QRS largo</text>
 <rect x="8" y="112" width="424" height="100" rx="2" class="eyrow"/><rect x="8" y="112" width="424" height="100" rx="2" class="fx ans s2" fill="none" style="stroke-width:2.6"/>
 <rect x="20" y="126" width="104" height="24" rx="2" class="ff fl" style="stroke-width:1"/><rect x="20" y="174" width="104" height="26" rx="2" class="ff fl" style="stroke-width:1"/>
 <g class="ft fsm" style="font-size:9.6px"><text x="26" y="142">atri</text><text x="26" y="191">ventricoli</text><text x="42" y="165" style="fill:var(--scrub)">Kent</text><text x="104" y="165">AV</text></g>
 <path d="M34 150V174" style="stroke:var(--scrub)" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M96 150V174" stroke="var(--muted)" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="96" cy="159" r="4" class="ff fl" style="stroke-width:1.4"/>
 <path d="M96 150H34M96 174H34" style="stroke:var(--muted)" stroke-width="2.4" fill="none"/><path d="M34 158l-4 8h8z" class="fh"/><path d="M96 172l-4 -6h8z" class="fh"/>
 <circle class="fv anm" r="4.5"><animateMotion dur="2.4s" repeatCount="indefinite" path="M96 150V174H34V150Z"/></circle>
 <g class="ft"><text x="150" y="129" font-weight="600" style="font-size:10.5px">2 · AVRT ortodromica</text><text class="fsm" x="150" y="143" style="font-size:9.6px">scende dal nodo AV, risale dal Kent</text></g>
 <rect x="150" y="150" width="274" height="54" rx="6" style="fill:var(--ecg-bg);stroke:var(--ecg-edge)"/>
 <path d="M160 191h8l4 3l4 -22l4 +28l4 -9h6q3 -6 6 0h4q6 -7 12 0h6 M222 191h8l4 3l4 -22l4 +28l4 -9h6q3 -6 6 0h4q6 -7 12 0h6 M284 191h8l4 3l4 -22l4 +28l4 -9h6q3 -6 6 0h4q6 -7 12 0h6 M346 191h8l4 3l4 -22l4 +28l4 -9h6q3 -6 6 0h4q6 -7 12 0h6" class="etr" style="stroke-width:1.7"/>
 <text class="ft fsm" x="418" y="160" text-anchor="end" style="font-size:9.6px">QRS stretto, P retrograda nell'ST</text>
 <rect x="8" y="220" width="424" height="100" rx="2" class="eyrow"/><rect x="8" y="220" width="424" height="100" rx="2" class="fx ans s3" fill="none" style="stroke-width:2.6"/>
 <rect x="20" y="234" width="104" height="24" rx="2" class="ff fl" style="stroke-width:1"/><rect x="20" y="282" width="104" height="26" rx="2" class="ff fl" style="stroke-width:1"/>
 <g class="ft fsm" style="font-size:9.6px"><text x="26" y="250">atri</text><text x="26" y="299">ventricoli</text><text x="42" y="273" style="fill:var(--scrub)">Kent</text><text x="104" y="273">AV</text></g>
 <path d="M34 258V282" style="stroke:var(--scrub)" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M96 258V282" stroke="var(--muted)" stroke-width="3" stroke-linecap="round" fill="none"/><circle cx="96" cy="267" r="4" class="ff fl" style="stroke-width:1.4"/>
 <path d="M96 258H34M96 282H34" style="stroke:var(--muted)" stroke-width="2.4" fill="none"/><path d="M34 278l-4 -8h8z" class="fh"/><path d="M96 261l-4 6h8z" class="fh"/>
 <circle class="fv anm" r="4.5"><animateMotion dur="2.4s" repeatCount="indefinite" path="M34 258V282H96V258Z"/></circle>
 <g class="ft"><text x="150" y="237" font-weight="600" style="font-size:10.5px">3 · AVRT antidromica</text><text class="fsm" x="150" y="251" style="font-size:9.6px">scende dal Kent, risale dal nodo AV</text></g>
 <rect x="150" y="258" width="274" height="54" rx="6" style="fill:var(--ecg-bg);stroke:var(--ecg-edge)"/>
 <path d="M160 299h6l12 5l18 -26l16 +34l10 -13h8q10 -9 20 0h8 M290 299h6l12 5l18 -26l16 +34l10 -13h8q10 -9 20 0h8" class="etr" style="stroke-width:1.7"/>
 <text class="ft fsm" x="418" y="268" text-anchor="end" style="font-size:9.6px">QRS largo, simile a una TV</text>
 </svg>`},
{id:"antipertensivi-desinenze",t:"Antipertensivi: la desinenza dice la classe",c:"Sei classi evidenziate a turno. -pril e -sartan agiscono sul sistema renina-angiotensina (enzima e recettore), -olol frena il cuore, -dipina dilata le arterie, -azosina rilassa i vasi, gli agonisti alfa-2 centrali (clonidina, guanfacina) non hanno una desinenza comune. Attenzione: verapamil e diltiazem sono calcio-antagonisti ma non finiscono in -dipina.",
 enc:["antipertensivi-desinenze","ipertensione","diuretici"],gl:["ACE-inibitori","Beta-bloccanti"],st:/ipertension|pressione|antipert|farmac/i,
 svg:`<svg viewBox="0 0 440 326" role="img" aria-label="Sei classi di farmaci antipertensivi con la desinenza del nome, il meccanismo e gli esempi">
 <rect x="8" y="4" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="4" width="424" height="50" rx="2" class="fx vf k1" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="13" width="80" height="32" rx="2"/>
 <text x="56" y="34" text-anchor="middle" class="ft" font-weight="600" style="font-size:14px">-pril</text>
 <g class="ft"><text x="108" y="23" font-weight="600" style="font-size:11px">ACE-inibitori</text><text class="fsm" x="108" y="36" style="font-size:10px">bloccano la produzione di angiotensina II</text><text class="fsm" x="108" y="48" style="font-size:9.6px" font-style="italic">enalapril, ramipril, lisinopril</text></g>
 <rect x="8" y="58" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="58" width="424" height="50" rx="2" class="fx vf k2" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="67" width="80" height="32" rx="2"/>
 <text x="56" y="88" text-anchor="middle" class="ft" font-weight="600" style="font-size:12.5px">-sartan</text>
 <g class="ft"><text x="108" y="77" font-weight="600" style="font-size:11px">Sartani (antagonisti AT1)</text><text class="fsm" x="108" y="90" style="font-size:10px">bloccano il recettore dell'angiotensina II</text><text class="fsm" x="108" y="102" style="font-size:9.6px" font-style="italic">losartan, valsartan, candesartan</text></g>
 <rect x="8" y="112" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="112" width="424" height="50" rx="2" class="fx vf k3" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="121" width="80" height="32" rx="2"/>
 <text x="56" y="142" text-anchor="middle" class="ft" font-weight="600" style="font-size:14px">-olol</text>
 <g class="ft"><text x="108" y="131" font-weight="600" style="font-size:11px">Beta-bloccanti</text><text class="fsm" x="108" y="144" style="font-size:10px">rallentano e riposano il cuore</text><text class="fsm" x="108" y="156" style="font-size:9.6px" font-style="italic">bisoprololo, metoprololo, atenololo</text></g>
 <rect x="8" y="166" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="166" width="424" height="50" rx="2" class="fx vf k4" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="175" width="80" height="32" rx="2"/>
 <text x="56" y="196" text-anchor="middle" class="ft" font-weight="600" style="font-size:12.5px">-dipina</text>
 <g class="ft"><text x="108" y="185" font-weight="600" style="font-size:11px">Calcio-antagonisti diidropiridinici</text><text class="fsm" x="108" y="198" style="font-size:10px">dilatano le arterie</text><text class="fsm" x="108" y="210" style="font-size:9.6px" font-style="italic">amlodipina, nifedipina, felodipina</text></g>
 <rect x="8" y="220" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="220" width="424" height="50" rx="2" class="fx vf k5" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="229" width="80" height="32" rx="2"/>
 <text x="56" y="250" text-anchor="middle" class="ft" font-weight="600" style="font-size:12.5px">-azosina</text>
 <g class="ft"><text x="108" y="239" font-weight="600" style="font-size:11px">Alfa-1 bloccanti</text><text class="fsm" x="108" y="252" style="font-size:10px">rilassano i vasi</text><text class="fsm" x="108" y="264" style="font-size:9.6px" font-style="italic">doxazosina, prazosina, terazosina</text></g>
 <rect x="8" y="274" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="274" width="424" height="50" rx="2" class="fx vf k6" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="283" width="80" height="32" rx="2"/>
 <text x="56" y="304" text-anchor="middle" class="ft" font-weight="600" style="font-size:12.5px">nessuna</text>
 <g class="ft"><text x="108" y="293" font-weight="600" style="font-size:11px">Agonisti alfa-2 centrali</text><text class="fsm" x="108" y="306" style="font-size:10px">riducono il tono simpatico dal cervello</text><text class="fsm" x="108" y="318" style="font-size:9.6px" font-style="italic">clonidina, guanfacina</text></g>
 </svg>`},
{id:"ipp-pompa",t:"IPP: come bloccano la pompa dell'acido",c:"A sinistra la cellula parietale dello stomaco pompa ioni idrogeno nel lume: è così che si forma l'acido. A destra l'IPP si lega alla pompa e la blocca, gli ioni restano nella cellula e il lume diventa meno acido. Sotto, le indicazioni principali. Non tutti gli IPP hanno le stesse indicazioni autorizzate.",
 enc:["ipp","emorragia-digestiva"],gl:["IPP","Pompa protonica"],st:/stomaco|gastr|ulcer|reflusso|ipp|acid/i,
 svg:`<svg viewBox="0 0 440 300" role="img" aria-label="Pompa protonica della cellula parietale: senza IPP gli ioni idrogeno passano nel lume gastrico, con IPP la pompa è bloccata; sotto le indicazioni principali">
 <rect x="8" y="4" width="208" height="214" rx="2" class="eyrow"/>
 <text x="20" y="22" class="ft" font-weight="600" style="font-size:10.5px">Senza IPP: l'acido esce</text>
 <rect x="20" y="30" width="184" height="46" rx="2" style="fill:var(--amber)" opacity="0.2"/>
 <text x="28" y="46" class="ft fsm" style="font-size:9.6px;fill:var(--ink)">lume gastrico</text><text x="196" y="46" text-anchor="end" class="ft fsm" style="font-size:9.6px;fill:var(--ink)">molto acido</text>
 <rect x="20" y="84" width="184" height="124" rx="2" class="ff fl" style="stroke-width:1"/>
 <text x="28" y="200" class="ft fsm" style="font-size:9.6px">cellula parietale</text>
 <rect x="20" y="76" width="184" height="8" fill="var(--muted)" opacity=".45"/>
 <rect x="89" y="64" width="46" height="30" rx="7" style="fill:color-mix(in srgb,var(--ink) 12%,var(--paper));stroke:var(--ink);stroke-width:1.4"/><text x="83" y="94" text-anchor="end" class="ft" font-weight="600" style="font-size:9.6px">pompa</text>
 <path d="M112 150V44" style="stroke:var(--muted)" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M112 38l-5 9h10z" style="fill:var(--muted)"/>
 <circle class="fv anm" r="5"><animateMotion dur="2.4s" begin="0s" repeatCount="indefinite" path="M112 160V34"/></circle>
 <circle class="fv anm" r="5"><animateMotion dur="2.4s" begin="-1.6s" repeatCount="indefinite" path="M112 160V34"/></circle>
 <circle class="fv anm" r="5"><animateMotion dur="2.4s" begin="-0.8s" repeatCount="indefinite" path="M112 160V34"/></circle>
 <text x="28" y="184" class="ft fsm" style="font-size:9.6px">ioni H⁺ verso il lume</text>
 <rect x="224" y="4" width="208" height="214" rx="2" class="eyrow"/>
 <text x="236" y="22" class="ft" font-weight="600" style="font-size:10.5px">Con IPP: la pompa è bloccata</text>
 <rect x="236" y="30" width="184" height="46" rx="2" style="fill:var(--amber)" opacity="0.08"/>
 <text x="244" y="46" class="ft fsm" style="font-size:9.6px;fill:var(--ink)">lume gastrico</text><text x="412" y="46" text-anchor="end" class="ft fsm" style="font-size:9.6px;fill:var(--ink)">meno acido</text>
 <rect x="236" y="84" width="184" height="124" rx="2" class="ff fl" style="stroke-width:1"/>
 <text x="244" y="200" class="ft fsm" style="font-size:9.6px">cellula parietale</text>
 <rect x="236" y="76" width="184" height="8" fill="var(--muted)" opacity=".45"/>
 <rect x="305" y="64" width="46" height="30" rx="7" style="fill:color-mix(in srgb,var(--ink) 12%,var(--paper));stroke:var(--ink);stroke-width:1.4"/><text x="299" y="94" text-anchor="end" class="ft" font-weight="600" style="font-size:9.6px">pompa</text>
 <path d="M313 68L343 90M343 68L313 90" style="stroke:var(--vital)" stroke-width="3.4" stroke-linecap="round"/>
 <circle cx="318" cy="106" r="4.6" class="fv" opacity=".75"/>
 <circle cx="330" cy="112" r="4.6" class="fv" opacity=".75"/>
 <circle cx="342" cy="106" r="4.6" class="fv" opacity=".75"/>
 <circle cx="324" cy="124" r="4.6" class="fv" opacity=".75"/>
 <circle cx="338" cy="122" r="4.6" class="fv" opacity=".75"/>
 <circle cx="328" cy="103" r="4.6" class="fv anp"/>
 <rect x="364" y="126" width="48" height="20" rx="10" style="fill:color-mix(in srgb,var(--scrub) 18%,var(--paper));stroke:var(--scrub);stroke-width:1.4"/><text x="388" y="140" text-anchor="middle" class="ft" font-weight="600" style="font-size:10.5px">IPP</text>
 <path d="M364 132C356 124 350 112 348 96" style="stroke:var(--scrub)" stroke-width="1.4" fill="none" stroke-dasharray="4 3"/>
 <text x="244" y="184" class="ft fsm" style="font-size:9.6px">ioni H⁺ trattenuti nella cellula</text>
 <text x="320" y="246" class="ft" font-weight="600" style="font-size:10.5px">Indicazioni principali</text>
 <rect class="fbx" x="8" y="228" width="127" height="24" rx="2"/><text x="71.5" y="244" text-anchor="middle" class="ft" style="font-size:10px">reflusso ed esofagite</text>
 <rect class="fbx" x="143" y="228" width="159" height="24" rx="2"/><text x="222.5" y="244" text-anchor="middle" class="ft" style="font-size:10px">ulcera gastrica e duodenale</text>
 <rect class="fbx" x="8" y="258" width="138" height="24" rx="2"/><text x="77.0" y="274" text-anchor="middle" class="ft" style="font-size:10px">eradicazione di H. pylori</text>
 <rect class="fbx" x="154" y="258" width="143" height="24" rx="2"/><text x="225.5" y="274" text-anchor="middle" class="ft" style="font-size:10px">gastroprotezione da FANS</text>
 <rect class="fbx" x="305" y="258" width="106" height="24" rx="2"/><text x="358.0" y="274" text-anchor="middle" class="ft" style="font-size:10px">Zollinger-Ellison</text>
 </svg>`},
{id:"vie-metaboliche",t:"Metabolismo: le tappe che si vedono in corsia",c:"Sei tappe evidenziate a turno. La glicolisi trasforma il glucosio in piruvato; con ossigeno il piruvato alimenta Krebs e catena respiratoria (circa 30 ATP per glucosio), senza ossigeno diventa lattato. Il fegato rifà glucosio dal lattato (ciclo di Cori), produce chetoni quando manca l'insulina e trasforma l'ammoniaca in urea. Ogni blocco ha un riscontro clinico: glicemia, lattato, chetoni, ammoniemia.",
 enc:["vie-metaboliche","es-chetoni","es-ammoniemia"],gl:["Gluconeogenesi","Ciclo di Cori"],st:/metabol|glicemi|lattat|chetoni|ammoni|fegato/i,
 svg:`<svg viewBox="0 0 440 326" role="img" aria-label="Sei tappe del metabolismo che si vedono in corsia: glicolisi, ciclo di Krebs, lattato, ciclo di Cori, chetoni e ciclo dell'urea">
 <rect x="8" y="4" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="4" width="424" height="50" rx="2" class="fx vf k1" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="13" width="80" height="32" rx="2"/>
 <text x="56" y="34" text-anchor="middle" class="ft" font-weight="600" style="font-size:13px">Glicolisi</text>
 <g class="ft"><text x="108" y="23" font-weight="600" style="font-size:11px">Glucosio → piruvato</text><text class="fsm" x="108" y="36" style="font-size:10px">citoplasma, senza ossigeno: 2 ATP netti</text><text class="fsm" x="108" y="48" style="font-size:9.6px" font-style="italic">è ciò che misura la glicemia</text></g>
 <rect x="8" y="58" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="58" width="424" height="50" rx="2" class="fx vf k2" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="67" width="80" height="32" rx="2"/>
 <text x="56" y="88" text-anchor="middle" class="ft" font-weight="600" style="font-size:13px">Krebs</text>
 <g class="ft"><text x="108" y="77" font-weight="600" style="font-size:11px">Con ossigeno: la centrale dell'ATP</text><text class="fsm" x="108" y="90" style="font-size:10px">mitocondri: ciclo di Krebs e catena respiratoria</text><text class="fsm" x="108" y="102" style="font-size:9.6px" font-style="italic">circa 30 ATP per glucosio</text></g>
 <rect x="8" y="112" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="112" width="424" height="50" rx="2" class="fx vf k3" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="121" width="80" height="32" rx="2"/>
 <text x="56" y="142" text-anchor="middle" class="ft" font-weight="600" style="font-size:12.5px">Lattato</text>
 <g class="ft"><text x="108" y="131" font-weight="600" style="font-size:11px">Senza ossigeno il piruvato diventa lattato</text><text class="fsm" x="108" y="144" style="font-size:10px">shock, sepsi, ipoperfusione dei tessuti</text><text class="fsm" x="108" y="156" style="font-size:9.6px" font-style="italic">acidosi lattica</text></g>
 <rect x="8" y="166" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="166" width="424" height="50" rx="2" class="fx vf k4" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="175" width="80" height="32" rx="2"/>
 <text x="56" y="196" text-anchor="middle" class="ft" font-weight="600" style="font-size:14px">Cori</text>
 <g class="ft"><text x="108" y="185" font-weight="600" style="font-size:11px">Il fegato rifà glucosio dal lattato</text><text class="fsm" x="108" y="198" style="font-size:10px">gluconeogenesi: anche da aminoacidi e glicerolo</text><text class="fsm" x="108" y="210" style="font-size:9.6px" font-style="italic">digiuno, epatopatia, alcol: ipoglicemia</text></g>
 <rect x="8" y="220" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="220" width="424" height="50" rx="2" class="fx vf k5" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="229" width="80" height="32" rx="2"/>
 <text x="56" y="250" text-anchor="middle" class="ft" font-weight="600" style="font-size:13px">Chetoni</text>
 <g class="ft"><text x="108" y="239" font-weight="600" style="font-size:11px">Poca insulina: acidi grassi → chetoni</text><text class="fsm" x="108" y="252" style="font-size:10px">digiuno prolungato e diabete senza insulina</text><text class="fsm" x="108" y="264" style="font-size:9.6px" font-style="italic">chetoacidosi diabetica</text></g>
 <rect x="8" y="274" width="424" height="50" rx="2" class="eyrow"/><rect x="8" y="274" width="424" height="50" rx="2" class="fx vf k6" fill="none" style="stroke-width:2.6"/>
 <rect class="fbx" x="16" y="283" width="80" height="32" rx="2"/>
 <text x="56" y="304" text-anchor="middle" class="ft" font-weight="600" style="font-size:14px">Urea</text>
 <g class="ft"><text x="108" y="293" font-weight="600" style="font-size:11px">Il fegato trasforma l'ammoniaca in urea</text><text class="fsm" x="108" y="306" style="font-size:10px">l'urea esce con le urine</text><text class="fsm" x="108" y="318" style="font-size:9.6px" font-style="italic">epatopatia: ammoniaca alta, encefalopatia</text></g>
 </svg>`},
{id:"regola9",t:"Regola del 9 di Wallace (adulto)",c:"Stima della superficie corporea ustionata nell'adulto. Davanti: testa 4,5%, ogni arto superiore 4,5%, tronco 18%, ogni arto inferiore 9%, genitali 1%; dietro lo stesso, senza i genitali. Il palmo della mano del paziente vale circa 1%. Nei bambini si usa la tabella di Lund-Browder, perché la testa pesa di più.",
 enc:["ustioni"],gl:["Regola del 9 di Wallace"],st:/ustion|cute/i,
 svg:`<svg viewBox="0 0 420 300" role="img" aria-label="Sagome anteriore e posteriore con le percentuali della regola del 9">
 <g transform="translate(110 0)"><circle class="fa fl" cx="0" cy="36" r="20"/><rect class="fa fl" x="-34" y="60" width="68" height="96" rx="14"/><rect class="fa fl" x="-58" y="62" width="20" height="96" rx="9"/><rect class="fa fl" x="38" y="62" width="20" height="96" rx="9"/><rect class="fa fl" x="-32" y="160" width="28" height="118" rx="11"/><rect class="fa fl" x="4" y="160" width="28" height="118" rx="11"/></g><g transform="translate(310 0)"><circle class="fa fl" cx="0" cy="36" r="20"/><rect class="fa fl" x="-34" y="60" width="68" height="96" rx="14"/><rect class="fa fl" x="-58" y="62" width="20" height="96" rx="9"/><rect class="fa fl" x="38" y="62" width="20" height="96" rx="9"/><rect class="fa fl" x="-32" y="160" width="28" height="118" rx="11"/><rect class="fa fl" x="4" y="160" width="28" height="118" rx="11"/></g>
 <g class="ft" text-anchor="middle" font-weight="600"><text x="110" y="40">4,5</text><text x="110" y="112">18</text><text x="62" y="112" style="font-size:10px">4,5</text><text x="158" y="112" style="font-size:10px">4,5</text><text x="96" y="222">9</text><text x="124" y="222">9</text><path class="lead" d="M110 158L154 184"/><circle cx="110" cy="158" r="2.5" class="fh"/><rect x="152" y="176" width="16" height="12" rx="2" class="fbx"/><text x="160" y="186" font-size="9.5">1</text>
 <text x="310" y="40">4,5</text><text x="310" y="112">18</text><text x="262" y="112" style="font-size:10px">4,5</text><text x="358" y="112" style="font-size:10px">4,5</text><text x="296" y="222">9</text><text x="324" y="222">9</text></g>
 <g class="ft fsm" text-anchor="middle"><text x="110" y="296">Davanti</text><text x="310" y="296">Dietro</text></g></svg>`},
{id:"lpp",t:"Stadi delle lesioni da pressione (NPIAP/EPUAP)",c:"Stadio 1: eritema che non sbianca alla pressione, cute integra. Stadio 2: perdita parziale dello spessore con derma esposto (anche flittena). Stadio 3: perdita a tutto spessore della cute, adipe visibile. Stadio 4: perdita a tutto spessore dei tessuti con muscolo, tendine o osso esposti.",
 enc:["lesioni-pressione","medicazioni-avanzate","cute"],gl:["Scala di Braden","Scala di Norton","Escara","Slough"],st:/cute|lesion|scale/i,
 svg:`<svg viewBox="0 0 520 210" role="img" aria-label="Sezioni della cute nei quattro stadi delle lesioni da pressione">
 <g transform="translate(8 0)"><rect x="0" y="40" width="112" height="8" fill="#e3a98c"/><rect x="0" y="48" width="112" height="34" fill="#f3cdb7"/><rect x="0" y="82" width="112" height="40" fill="#f6e1a0"/><rect x="0" y="122" width="112" height="38" fill="#d77a70"/><path d="M0 160H112V176Q56 168 0 176Z" fill="#ece5d3"/></g><g transform="translate(136 0)"><rect x="0" y="40" width="112" height="8" fill="#e3a98c"/><rect x="0" y="48" width="112" height="34" fill="#f3cdb7"/><rect x="0" y="82" width="112" height="40" fill="#f6e1a0"/><rect x="0" y="122" width="112" height="38" fill="#d77a70"/><path d="M0 160H112V176Q56 168 0 176Z" fill="#ece5d3"/></g><g transform="translate(264 0)"><rect x="0" y="40" width="112" height="8" fill="#e3a98c"/><rect x="0" y="48" width="112" height="34" fill="#f3cdb7"/><rect x="0" y="82" width="112" height="40" fill="#f6e1a0"/><rect x="0" y="122" width="112" height="38" fill="#d77a70"/><path d="M0 160H112V176Q56 168 0 176Z" fill="#ece5d3"/></g><g transform="translate(392 0)"><rect x="0" y="40" width="112" height="8" fill="#e3a98c"/><rect x="0" y="48" width="112" height="34" fill="#f3cdb7"/><rect x="0" y="82" width="112" height="40" fill="#f6e1a0"/><rect x="0" y="122" width="112" height="38" fill="#d77a70"/><path d="M0 160H112V176Q56 168 0 176Z" fill="#ece5d3"/></g>
 <ellipse cx="64" cy="40" rx="30" ry="5" fill="#c0392b" opacity=".75"/>
 <path d="M164 40Q192 66 220 40Z" fill="#fff7f6" stroke="#b5655a"/>
 <path d="M286 40Q320 108 354 40Z" fill="#fff7f6" stroke="#b5655a"/>
 <path d="M412 40Q448 190 484 40Z" fill="#fff7f6" stroke="#b5655a"/>
 <g class="ft" text-anchor="middle" font-weight="600"><text x="64" y="26">Stadio 1</text><text x="192" y="26">Stadio 2</text><text x="320" y="26">Stadio 3</text><text x="448" y="26">Stadio 4</text></g>
 <g class="ft fsm"><text x="8" y="196">epidermide · derma · ipoderma · muscolo · osso (dall'alto in basso)</text></g></svg>`},
{id:"iniezioni",t:"Angoli delle iniezioni",c:"Intradermica 10-15° (appena sotto l'epidermide, es. Mantoux); sottocutanea 45-90° nel tessuto adiposo (eparine, insulina); intramuscolare 90° fino al muscolo (sede preferita nell'adulto: ventrogluteo).",
 enc:["vie-somministrazione"],gl:[],st:/terapia|farmac/i,
 svg:`<svg viewBox="0 0 420 210" role="img" aria-label="Aghi per iniezione intradermica, sottocutanea e intramuscolare">
 <rect x="0" y="60" width="420" height="10" fill="#e3a98c"/><rect x="0" y="70" width="420" height="22" fill="#f3cdb7"/><rect x="0" y="92" width="420" height="46" fill="#f6e1a0"/><rect x="0" y="138" width="420" height="60" fill="#d77a70"/>
 <g class="ft fb halo" style="font-size:11px"><text x="6" y="55">epidermide</text><text x="6" y="86">derma</text><text x="6" y="120">sottocute</text><text x="6" y="176">muscolo</text></g>
 <g stroke-linecap="round"><path d="M70 30L128 74" stroke="#7a8a90" stroke-width="3"/><path d="M200 22L250 112" stroke="#7a8a90" stroke-width="3"/><path d="M340 14V170" stroke="#7a8a90" stroke-width="3"/></g>
 <g fill="var(--scrub)"><rect x="54" y="18" width="24" height="12" rx="3" transform="rotate(37 66 24)"/><rect x="186" y="8" width="24" height="12" rx="3" transform="rotate(60 198 14)"/><rect x="328" y="2" width="24" height="12" rx="3"/></g>
 <g class="ft fb"><text x="96" y="206" text-anchor="middle">ID 10-15°</text><text x="226" y="206" text-anchor="middle">SC 45-90°</text><text x="340" y="206" text-anchor="middle">IM 90°</text></g></svg>`},
{id:"addome",t:"Le nove regioni dell'addome",c:"Due linee orizzontali (sottocostale e bisiliaca) e due verticali (emiclaveari) dividono l'addome in nove regioni, utili per descrivere sede e irradiazione del dolore. Il punto di McBurney (appendicite) si trova a un terzo della linea tra spina iliaca anteriore superiore destra e ombelico.",
 enc:["esame-addome","addome-acuto","apparato-digerente"],gl:[],st:/addome/i,
 svg:`<svg viewBox="0 0 400 300" role="img" aria-label="Addome diviso in nove regioni">
 <path class="ff fl" d="M80 30Q200 10 320 30L330 230Q300 290 200 292Q100 290 70 230Z"/>
 <path class="fl dash" d="M70 104H330M72 190H328M150 26V290M250 26V290"/>
 <g class="ft fsm" text-anchor="middle"><text x="110" y="70">Ipocondrio</text><text x="110" y="84">destro</text><text x="200" y="76">Epigastrio</text><text x="290" y="70">Ipocondrio</text><text x="290" y="84">sinistro</text>
 <text x="110" y="150">Fianco</text><text x="110" y="164">destro</text><text x="200" y="138">Regione</text><text x="200" y="152">ombelicale</text><text x="290" y="150">Fianco</text><text x="290" y="164">sinistro</text>
 <text x="110" y="232">Fossa iliaca</text><text x="110" y="246">destra</text><text x="200" y="240">Ipogastrio</text><text x="290" y="232">Fossa iliaca</text><text x="290" y="246">sinistra</text></g>
 <circle cx="200" cy="168" r="4" class="fl ff"/><circle cx="128" cy="210" r="6" class="fv"/><path class="lead" d="M134 214L170 262"/><text class="ft fsm" x="160" y="276">McBurney</text>
 <text class="ft fsm" x="8" y="296">Destra del paziente a sinistra</text></svg>`},
{id:"maslow",t:"Piramide dei bisogni di Maslow",c:"Si soddisfano prima i bisogni alla base: per questo, nello stabilire le priorità assistenziali, vie aeree, respiro e circolo vengono prima di sicurezza, relazione e autostima.",
 enc:["teorie-infermieristiche","bisogni-henderson","processo-nursing"],gl:["Abraham Maslow"],st:/processo|diagnosi più|definizione/i,
 svg:`<svg viewBox="0 0 420 260" role="img" aria-label="Piramide di Maslow a cinque livelli">
 <path d="M210 14L246 66H174Z" class="mz" style="--o:.35"/><path d="M174 70H246L282 118H138Z" style="fill:var(--ink);fill-opacity:.22"/><path d="M138 122H282L318 170H102Z" style="fill:var(--ink);fill-opacity:.16"/><path d="M102 174H318L354 222H66Z" style="fill:var(--ink);fill-opacity:.11"/><path d="M66 226H354L366 244H54Z" style="fill:var(--ink);fill-opacity:.07"/>
 <g class="ft fb" text-anchor="middle" font-size="12"><text x="210" y="100">Stima</text><text x="210" y="152">Appartenenza e affetto</text><text x="210" y="204">Sicurezza</text><text x="210" y="240" font-size="11">Bisogni fisiologici: respiro, cibo, acqua, sonno, eliminazione</text></g>
 <text class="ft fb" x="262" y="44" font-size="12">Autorealizzazione</text><path class="lead" d="M258 40H222"/></svg>`},
{id:"evidenze",t:"Piramide delle prove scientifiche",c:"Più si sale, più lo studio è solido contro gli errori sistematici. In cima le revisioni sistematiche e le meta-analisi di studi randomizzati; alla base l'opinione degli esperti.",
 enc:["livelli-evidenza","ebn","studi"],gl:["Archibald Cochrane"],st:/evidence|ebn|ricerca/i,
 svg:`<svg viewBox="0 0 620 250" role="img" aria-label="Piramide delle prove">
 <path d="M210 10L238 48H182Z" class="mz" style="--o:.6"/><path d="M182 52H238L266 90H154Z" style="fill:var(--ink);fill-opacity:.26"/><path d="M154 94H266L294 132H126Z" style="fill:var(--ink);fill-opacity:.2"/><path d="M126 136H294L322 174H98Z" style="fill:var(--ink);fill-opacity:.15"/><path d="M98 178H322L350 216H70Z" style="fill:var(--ink);fill-opacity:.1"/><path d="M70 220H350L362 238H58Z" style="fill:var(--ink);fill-opacity:.06"/>
 <g class="ft fb" font-size="12"><text x="250" y="34">Revisioni sistematiche e meta-analisi</text><text x="272" y="76">Studi randomizzati controllati</text><text x="300" y="118">Studi di coorte</text><text x="328" y="160">Studi caso-controllo</text><text x="356" y="200" font-size="11">Serie di casi</text></g>
 <text class="ft fb" x="210" y="234" text-anchor="middle" font-size="11">Opinione di esperti</text></svg>`},
{id:"scala-oms",t:"Scala analgesica dell'OMS",c:"Si sale di gradino se il dolore persiste o aumenta. A ogni gradino si possono associare farmaci adiuvanti; nel dolore cronico i farmaci si danno a orari fissi, con dosi di soccorso per il dolore episodico.",
 enc:["dolore","oppioidi","cure-palliative"],gl:["NRS","VAS"],st:/dolore/i,
 svg:`<svg viewBox="0 0 420 240" role="img" aria-label="Scala a tre gradini dell'OMS">
 <path d="M20 220H150V160H270V100H400V220Z" class="fa fl"/><path d="M150 220V160M270 220V100" class="fl"/>
 <g class="ft fb" text-anchor="middle"><text x="85" y="186">1</text><text x="210" y="134">2</text><text x="335" y="74">3</text></g>
 <g class="ft fsm" text-anchor="middle"><text x="85" y="202">Lieve (NRS 1-3)</text><text x="85" y="150">Non oppioidi</text><text x="85" y="164">± adiuvanti</text>
 <text x="210" y="150">Moderato (4-6)</text><text x="210" y="90">Oppioidi deboli</text><text x="210" y="104">± non oppioidi</text>
 <text x="335" y="92">Grave (7-10)</text><text x="335" y="30">Oppioidi forti</text><text x="335" y="44">± non oppioidi</text></g></svg>`},
{id:"contagio",t:"Catena del contagio",c:"Un'infezione si trasmette solo se tutti gli anelli sono presenti: basta interromperne uno. L'igiene delle mani agisce sulla modalità di trasmissione, i DPI sulle porte di uscita e di ingresso, la vaccinazione sull'ospite suscettibile.",
 enc:["ica","precauzioni","igiene-mani"],gl:[],st:/infezion|igiene|sicurezza/i,
 svg:`<svg viewBox="0 0 420 300" role="img" aria-label="Sei anelli della catena del contagio">
 <circle cx="210" cy="150" r="96" class="fl dash" fill="none"/>
 <circle class="fbx k-info" cx="210" cy="54" r="40"/><g class="fbx"><circle cx="293" cy="102" r="40"/><circle cx="293" cy="198" r="40"/><circle cx="210" cy="246" r="40"/><circle cx="127" cy="198" r="40"/><circle cx="127" cy="102" r="40"/></g>
 <g class="ft fb" text-anchor="middle" font-size="11"><text x="210" y="52">Agente</text><text x="210" y="65">infettivo</text><text x="293" y="106">Serbatoio</text><text x="293" y="196">Porta di</text><text x="293" y="209">uscita</text><text x="210" y="243">Modalità di</text><text x="210" y="256">trasmissione</text><text x="127" y="196">Porta di</text><text x="127" y="209">ingresso</text><text x="127" y="100">Ospite</text><text x="127" y="113">suscettibile</text></g>
 <g class="ft fsm" text-anchor="middle"><text x="210" y="146">Igiene delle mani,</text><text x="210" y="160">DPI, vaccini</text></g></svg>`},
{id:"start",t:"Triage START nella maxiemergenza",c:"Meno di un minuto per vittima. Durante il triage si fanno solo manovre salvavita rapide: apertura delle vie aeree, controllo di un'emorragia massiva, posizione laterale di sicurezza. Il triage si ripete al Posto medico avanzato.",
 enc:["maxiemergenza","triage"],gl:["Triage START","JumpSTART"],st:/abcde|triage/i,
 svg:`<svg viewBox="0 0 440 330" role="img" aria-label="Diagramma di flusso del triage START">
 <g class="fbx"><rect x="150" y="6" width="140" height="30" rx="2"/><rect x="150" y="62" width="140" height="30" rx="2"/><rect x="150" y="128" width="140" height="30" rx="2"/><rect x="150" y="194" width="140" height="30" rx="2"/><rect x="150" y="260" width="140" height="30" rx="2"/></g>
 <g class="ft fb" text-anchor="middle" font-size="11.5"><text x="220" y="25">Cammina?</text><text x="220" y="81">Respira?</text><text x="220" y="147">FR &gt; 30?</text><text x="220" y="213">Polso radiale / refill</text><text x="220" y="279">Esegue ordini semplici?</text></g>
 <g class="fl" fill="none"><path d="M220 36V62M220 92V128M220 158V194M220 224V260"/><path d="M290 21H330M150 77H110M290 143H330M150 209H110M290 275H330M220 290V310"/></g>
 <g class="fb" font-size="11" text-anchor="middle"><rect x="330" y="8" width="94" height="26" rx="2" fill="#2f9e44"/><text x="377" y="25" fill="#0b1a1f">sì → VERDE</text>
 <rect x="10" y="64" width="100" height="26" rx="2" fill="#222"/><text x="60" y="76" fill="#fff" font-size="9.5">no, anche dopo</text><text x="60" y="87" fill="#fff" font-size="9.5">apertura → NERO</text>
 <rect x="330" y="130" width="94" height="26" rx="2" fill="#d93a32"/><text x="377" y="147" fill="#fff">sì → ROSSO</text>
 <rect x="4" y="196" width="106" height="26" rx="2" fill="#d93a32"/><text x="57" y="208" fill="#fff" font-size="9.5">assente o &gt; 2 s</text><text x="57" y="219" fill="#fff" font-size="9.5">→ ROSSO</text>
 <rect x="330" y="262" width="94" height="26" rx="2" fill="#d93a32"/><text x="377" y="279" fill="#fff">no → ROSSO</text>
 <rect x="170" y="306" width="100" height="22" rx="2" fill="#e6b800"/><text x="220" y="321" fill="#222">sì → GIALLO</text></g>
 <g class="ft fsm"><text x="232" y="112">sì</text><text x="232" y="178">no</text><text x="232" y="244">presente, ≤ 2 s</text></g></svg>`},
{id:"posizioni",t:"Posizioni del paziente a letto",c:"Fowler (testata a 45-60°): dispnea, pasti, nutrizione enterale. Semi-Fowler (30°): prevenzione dell'aspirazione e della polmonite da ventilazione, minore scivolamento. Supina: esami e riposo. Laterale e Sims (laterale sinistra semiprona): alternanza dei punti d'appoggio, clisteri. Prona: alcune insufficienze respiratorie gravi. Trendelenburg: oggi poco usata nello shock, dove si preferisce il sollevamento passivo delle gambe.",
 enc:["mobilizzazione","lesioni-pressione"],gl:["Decubito"],st:/cute|lesion/i,
 svg:`<svg viewBox="0 0 480 250" role="img" aria-label="Sei posizioni del paziente a letto">
 <g transform="translate(0 0)"><path class="bed" d="M10 66H70L44 26M70 66H150M14 66V78M146 66V78"/><circle class="pz" style="stroke:var(--ink);stroke-width:1.4" cx="40" cy="18" r="8"/><path class="pzb" style="stroke:color-mix(in srgb,var(--ink) 55%,var(--paper))" d="M44 28L72 58H148"/><text class="ft fb" x="80" y="100" text-anchor="middle">Fowler 45-60°</text></g>
 <g transform="translate(160 0)"><path class="bed" d="M10 66H70L24 44M70 66H150M14 66V78M146 66V78"/><circle class="pz" style="stroke:var(--ink);stroke-width:1.4" cx="20" cy="36" r="8"/><path class="pzb" style="stroke:color-mix(in srgb,var(--ink) 55%,var(--paper))" d="M28 42L72 58H148"/><text class="ft fb" x="80" y="100" text-anchor="middle">Semi-Fowler 30°</text></g>
 <g transform="translate(320 0)"><path class="bed" d="M10 66H150M14 66V78M146 66V78"/><circle class="pz" style="stroke:var(--ink);stroke-width:1.4" cx="22" cy="50" r="8"/><path class="pzb" style="stroke:color-mix(in srgb,var(--ink) 55%,var(--paper))" d="M32 56H146"/><text class="ft fb" x="80" y="100" text-anchor="middle">Supina</text></g>
 <g transform="translate(0 125)"><path class="bed" d="M10 66H150M14 66V78M146 66V78"/><circle class="pz" style="stroke:var(--ink);stroke-width:1.4" cx="22" cy="50" r="8"/><path class="pzb" style="stroke:color-mix(in srgb,var(--ink) 55%,var(--paper))" d="M32 56H96L118 40L140 48M96 56H146"/><text class="ft fb" x="80" y="100" text-anchor="middle">Laterale / Sims</text></g>
 <g transform="translate(160 125)"><path class="bed" d="M10 66H150M14 66V78M146 66V78"/><circle class="pz" style="stroke:var(--ink);stroke-width:1.4" cx="22" cy="52" r="8"/><path class="pzb" style="stroke:color-mix(in srgb,var(--ink) 55%,var(--paper))" d="M32 57H146"/><path class="fl" d="M20 60Q24 64 30 60"/><text class="ft fb" x="80" y="100" text-anchor="middle">Prona</text></g>
 <g transform="translate(320 125)"><path class="bed" d="M10 76L150 40M18 74V86M144 42V86"/><circle class="pz" style="stroke:var(--ink);stroke-width:1.4" cx="24" cy="62" r="8"/><path class="pzb" style="stroke:color-mix(in srgb,var(--ink) 55%,var(--paper))" d="M34 64L148 34"/><text class="ft fb" x="80" y="100" text-anchor="middle">Trendelenburg</text></g></svg>`},
{id:"sedi-im",t:"Sedi delle iniezioni intramuscolari",c:"Ventrogluteo (sede preferita nell'adulto): palmo sul grande trocantere, indice sulla spina iliaca antero-superiore, medio verso la cresta iliaca; si inietta al centro della «V», lontano da nervo sciatico e grandi vasi. Deltoide: 2-3 dita sotto l'acromion, piccoli volumi. Vasto laterale: terzo medio della faccia esterna della coscia, sede di scelta nel lattante.",
 enc:["vie-somministrazione"],gl:[],st:/terapia|farmac/i,
 svg:`<svg viewBox="0 0 480 240" role="img" aria-label="Sedi ventroglutea, deltoidea e vasto laterale">
 <g><path class="ff fl" d="M30 40Q80 20 130 44Q150 90 136 150Q120 200 70 214Q36 190 30 140Z"/><path class="fl dash" d="M40 58Q84 34 126 56"/><circle class="fh" cx="114" cy="62" r="5"/><circle class="fl ff" cx="72" cy="150" r="13"/>
  <path class="fs thick" d="M72 150L112 66M72 150L58 58"/><path class="fl" d="M60 168Q72 186 88 168" /><circle cx="84" cy="88" r="7" class="fx"/>
  <g class="ft fsm"><text x="70" y="12">spina iliaca antero-superiore</text><path class="lead" d="M116 16L114 56"/><text x="2" y="30">cresta iliaca</text><path class="lead" d="M84 162L100 194"/><text x="102" y="204">grande trocantere</text></g>
  <text class="ft fb" x="80" y="232" text-anchor="middle">Ventrogluteo</text></g>
 <g transform="translate(170 0)"><path class="ff fl" d="M40 40Q70 20 104 34Q122 44 120 70L112 200H58L46 80Q36 60 40 40Z"/><circle class="fh" cx="96" cy="38" r="5"/><path class="fl dash" d="M60 62H118M62 92H116"/><path d="M66 70L112 70L90 120Z" class="fa fl"/><circle cx="88" cy="84" r="7" class="fx"/>
  <g class="ft fsm"><text x="100" y="28">acromion</text><text x="126" y="80">2-3 dita sotto</text></g>
  <text class="ft fb" x="85" y="232" text-anchor="middle">Deltoide</text></g>
 <g transform="translate(330 0)"><path class="ff fl" d="M40 24H110Q118 120 104 210H52Q34 120 40 24Z"/><path class="fl dash" d="M38 86H114M40 148H112"/><rect x="82" y="92" width="24" height="50" rx="8" class="fa fl"/><circle cx="94" cy="117" r="7" class="fx"/>
  <g class="ft fsm" text-anchor="end"><text x="32" y="52">terzo</text><text x="32" y="64">superiore</text><text x="32" y="120">terzo medio</text><text x="32" y="176">terzo</text><text x="32" y="188">inferiore</text></g>
  <text class="ft fb" x="76" y="232" text-anchor="middle">Vasto laterale</text></g></svg>`},
{id:"strati-cute",t:"Gli strati della cute",c:"Epidermide (cheratinociti, melanociti; senza vasi), derma (collagene, vasi, nervi, follicoli, ghiandole sebacee e sudoripare) e ipoderma (tessuto adiposo). La profondità di ustioni e lesioni si descrive in base agli strati coinvolti.",
 enc:["cute","ustioni","lesioni-pressione"],gl:[],st:/cute/i,
 svg:`<svg viewBox="0 0 480 250" role="img" aria-label="Sezione della cute con epidermide, derma e ipoderma">
 <path d="M20 48H340V140H20Z" fill="#f3cdb7"/>
 <path d="M20 40Q60 34 100 40T180 40T260 40T340 40V58Q300 52 260 58T180 58T100 58T20 58Z" fill="#e3a98c"/>
 <rect x="20" y="140" width="320" height="90" fill="#f6e1a0"/>
 <g fill="#fbefc6" stroke="#e0c46e" stroke-width="1"><circle cx="50" cy="168" r="16"/><circle cx="86" cy="196" r="18"/><circle cx="130" cy="166" r="15"/><circle cx="176" cy="200" r="17"/><circle cx="222" cy="170" r="16"/><circle cx="268" cy="198" r="18"/><circle cx="310" cy="168" r="15"/></g>
 <path d="M96 20L100 40L106 126Q108 140 98 140Q88 140 92 126L96 40" fill="none" stroke="#5a3a28" stroke-width="2.5"/><ellipse cx="99" cy="132" rx="10" ry="8" fill="#e8b49a" stroke="#b5655a"/>
 <ellipse cx="116" cy="84" rx="9" ry="6" fill="#f7e3a1" stroke="#c9a24a"/>
 <path d="M220 40V100Q220 114 228 120Q240 128 232 136Q220 144 230 150Q242 156 230 160" fill="none" stroke="#5f8fb4" stroke-width="2"/>
 <path d="M20 120Q120 104 200 122T340 116" fill="none" stroke="#c0392b" stroke-width="3"/><path d="M20 128Q120 114 200 130T340 124" fill="none" stroke="#3b5bdb" stroke-width="3"/>
 <g class="ft fb"><text x="350" y="52">Epidermide</text><text x="350" y="100">Derma</text><text x="350" y="190">Ipoderma</text></g>
 <g class="ft fsm"><text x="62" y="16">pelo</text><text x="128" y="80" style="fill:#4a3a2e">gh. sebacea</text><text x="250" y="151" style="fill:#4a3a2e">gh. sudoripara</text><text x="246" y="112" style="fill:#4a3a2e">vasi</text><text x="20" y="246">tessuto adiposo</text></g></svg>`},
{id:"auscultazione",t:"Focolai di auscultazione cardiaca",c:"Aortico: II spazio intercostale a destra dello sterno. Polmonare: II spazio a sinistra dello sterno. Tricuspidale: IV-V spazio a sinistra dello sterno. Mitralico (itta della punta): V spazio sulla linea emiclaveare sinistra. Nei polmoni si ausculta confrontando punti simmetrici, dagli apici alle basi, davanti e dietro.",
 enc:["esame-obiettivo","cuore-fisiologia"],gl:[],st:/torace|cuore/i,
 svg:`<svg viewBox="0 0 420 300" role="img" aria-label="Torace con i focolai di auscultazione aortico, polmonare, tricuspidale e mitralico">
 <path class="ff fl" d="M110 34Q210 16 310 34L350 66Q366 150 350 240Q320 280 210 284Q100 280 70 240Q54 150 70 66Z"/>
 <rect class="fa fl" x="198" y="54" width="24" height="132" rx="7"/>
 <path class="fl dash" d="M88 92Q210 78 332 92M84 124Q210 110 336 124M82 154Q210 140 338 154M82 184Q210 170 338 184"/><path class="fl dash" d="M272 84V250"/><path class="lead" d="M272 254V284"/>
 <g class="ft fsm"><text x="6" y="96">II spazio</text><text x="6" y="128">III spazio</text><text x="6" y="158">IV spazio</text><text x="6" y="188">V spazio</text><text x="278" y="294">emiclaveare sx</text></g>
 <g class="fbx k-info"><circle cx="186" cy="86" r="11"/><circle cx="234" cy="86" r="11"/><circle cx="232" cy="162" r="11"/><circle cx="272" cy="178" r="11"/></g>
 <g class="ft fb" font-size="11" text-anchor="middle"><text x="186" y="90">A</text><text x="234" y="90">P</text><text x="232" y="166">T</text><text x="272" y="182">M</text></g>
 <g class="ft" font-size="11.5"><text x="104" y="74">Aortico</text><path class="lead" d="M150 78L176 84"/><text x="268" y="74">Polmonare</text><path class="lead" d="M266 78L244 84"/><text x="132" y="214">Tricuspidale</text><path class="lead" d="M204 210L226 170"/><text x="300" y="214">Mitralico</text><path class="lead" d="M310 202L280 186"/></g>
 <text class="ft fsm" x="6" y="20">Destra del paziente a sinistra dell'immagine</text></svg>`},
{id:"compartimentale",t:"Sindrome compartimentale della gamba",c:"Dopo una frattura, un trauma da schiacciamento o un gesso stretto, la pressione cresce dentro un compartimento chiuso dalla fascia e comprime vasi e nervi. Il segno precoce è un dolore sproporzionato che aumenta con lo stiramento passivo; polso assente e paralisi sono tardivi. Si allenta subito ogni bendaggio e si avvisa il medico: può servire la fasciotomia.",
 enc:["ortopedia","maxiemergenza"],gl:["Sindrome da schiacciamento"],st:/^$/,
 svg:`<svg viewBox="0 0 480 260" role="img" aria-label="Sezione della gamba con i quattro compartimenti">
 <ellipse class="ff fl" cx="150" cy="128" rx="112" ry="102"/>
 <path d="M126 50Q160 20 206 34Q236 54 246 92L214 112L120 70Z" fill="color-mix(in srgb,var(--vital) 24%,var(--paper))"/>
 <path class="fl" d="M120 70L212 116" stroke-width="2.4"/><path class="fl" d="M126 50Q164 22 206 34M220 106L254 88M222 134L256 156" stroke-width="2"/>
 <path class="fl" d="M98 80Q118 168 214 136" stroke-width="2"/>
 <ellipse cx="106" cy="66" rx="22" ry="17" fill="#ece5d3" stroke="#a89c80"/><ellipse cx="218" cy="120" rx="11" ry="10" fill="#ece5d3" stroke="#a89c80"/>
 <g class="ft fsm" text-anchor="middle"><text x="106" y="70" style="fill:#4a4436">tibia</text></g>
 <path class="lead" d="M228 125L262 132"/><text class="ft fsm" x="266" y="136">perone</text>
 <g class="ft fb" font-size="11" text-anchor="middle"><text x="176" y="64">Anteriore</text><text x="240" y="122" font-size="10">Lat.</text><text x="158" y="122">Posteriore</text><text x="158" y="135">profondo</text><text x="150" y="196">Posteriore</text><text x="150" y="209">superficiale</text></g>
 <g class="fs"><path d="M200 26L214 10M262 96L282 90M250 196L266 212M44 150L24 158"/></g>
 <g class="ft" font-size="12"><text class="fb" x="310" y="60">Le «5 P»</text><text x="310" y="84">Pain · dolore</text><text x="310" y="104">Pallore</text><text x="310" y="124">Parestesie</text><text x="310" y="144">Pulseless · polso assente</text><text x="310" y="164">Paralisi</text></g>
 <text class="ft fsm" x="310" y="190">Primo segno: dolore</text><text class="ft fsm" x="310" y="203">sproporzionato</text><text class="ft fsm" x="310" y="220">Polso e paralisi:</text><text class="ft fsm" x="310" y="233">segni tardivi</text>
 <text class="ft fsm" x="20" y="252">La fascia rigida non si espande: la pressione sale (frecce)</text></svg>`},
/* ---- Area critica ---- */
{id:"abcde",t:"Valutazione ABCDE",c:"Si valuta e si tratta ogni problema prima di passare al successivo. Nel trauma si parte da x: il controllo delle emorragie massive esterne (compressione, tourniquet).",
 enc:["abcde"],gl:[],st:/abcde|valutazione|paziente critico|emergenza/i,
 svg:FT.svg(440,322,"Le cinque lettere dell'ABCDE in sequenza, con che cosa si controlla in ciascuna",
  [["A","Airway · vie aeree",["Parla? Rumori (gorgoglio, stridore)? Aspirazione, cannula","Iperestensione e mento sollevato (trauma: sublussazione)"]],
   ["B","Breathing · respiro",["Frequenza, SpO₂, movimenti del torace, auscultazione","Ossigeno"]],
   ["C","Circulation · circolo",["Polso, pressione, refill (normale < 2 s), cute, diuresi","Accessi venosi e liquidi"]],
   ["D","Disability · coscienza",["AVPU o GCS, pupille","Glicemia"]],
   ["E","Exposure · esposizione",["Esame completo, temperatura, lesioni","Proteggere da ipotermia e privacy"]]
  ].map((r,i)=>{const y=8+i*58;return FT.dot(30,y+25,r[0],{r:18})+FT.box(62,y,370,50,r[1],r[2],"")+(i<4?FT.arrow(30,y+44,30,y+64):"")}).join("")
  +FT.text(8,312,"Nel trauma si parte da x: emorragie massive esterne (compressione, tourniquet).",{sm:true}))},
{id:"rcp-algoritmo",t:"Arresto cardiaco: sequenza BLS e ALS",c:"Dopo l'analisi del ritmo la strada si divide: ritmi defibrillabili (shock subito) e non defibrillabili (adrenalina il prima possibile). In entrambi i casi la RCP riparte per 2 minuti e si cercano le cause reversibili. Linee guida ERC 2025.",
 enc:["bls-acls"],gl:[],st:/rcp|bls|arresto|rianimazione/i,
 svg:FT.svg(440,424,"Algoritmo dell'arresto cardiaco: chiamata, compressioni, analisi del ritmo, ramo defibrillabile e non defibrillabile, cause reversibili",
  FT.box(70,6,300,34,"Non risponde e non respira normalmente","","alarm")+FT.arrow(220,40,220,56)
  +FT.box(60,56,320,46,"Chiama il 112 e chiedi un DAE",["Compressioni 100-120/min, 5-6 cm · adulto 30:2"],"")+FT.arrow(220,102,220,118)
  +FT.box(100,118,240,32,"Collega il DAE e analizza il ritmo","","")
  +FT.elbow([[220,150],[220,162],[111,162],[111,178]])+FT.elbow([[220,150],[220,162],[329,162],[329,178]])
  +FT.box(12,178,198,40,"Defibrillabile","FV · TV senza polso","")+FT.box(230,178,198,40,"Non defibrillabile","Asistolia · PEA","")
  +FT.arrow(111,218,111,234)+FT.arrow(329,218,329,234)
  +FT.box(12,234,198,96,"Shock, poi RCP subito",["per 2 minuti","Adrenalina 1 mg dopo il 3° shock,","poi ogni 3-5 min","Amiodarone 300 mg dopo il 3° shock","(150 mg dopo il 5°)"],"")
  +FT.box(230,234,198,96,"RCP subito per 2 minuti",["Adrenalina 1 mg il prima possibile,","poi ogni 3-5 min","Nessuno shock"],"")
  +FT.box(12,338,416,24,"Ogni 2 minuti: rivaluta il ritmo e ripeti","","info")
  +FT.box(12,370,416,48,"Cerca e tratta le cause reversibili: 4 I e 4 T",["4 I: ipossia, ipovolemia, ipo/iperkaliemia e metaboliche, ipotermia","4 T: trombosi, tamponamento, tossici, pneumotorace iperteso"],""))},
{id:"shock-tipi",t:"I quattro tipi di shock",c:"Lo shock è una perfusione dei tessuti inadeguata: cambia la causa, il trattamento parte da ciò che manca (volume, pompa, tono dei vasi, via libera al flusso).",
 enc:["shock"],gl:[],st:/shock|emorragia|sepsi/i,
 svg:FT.svg(440,340,"Quattro riquadri con i tipi di shock e le cause, poi i segni comuni e l'indice di shock",
  FT.box(8,8,208,96,"Ipovolemico",["manca volume","emorragia · disidratazione","ustioni"],"")
  +FT.box(224,8,208,96,"Cardiogeno",["la pompa non spinge","infarto esteso · aritmie","insufficienza di pompa"],"")
  +FT.box(8,112,208,96,"Distributivo",["vasi dilatati","settico · anafilattico","neurogeno (bradicardia)"],"")
  +FT.box(224,112,208,96,"Ostruttivo",["ostacolo al flusso","embolia polmonare · tamponamento","pneumotorace iperteso"],"")
  +FT.box(8,216,424,62,"Segni comuni",["Tachicardia (tranne nel neurogeno), ipotensione (tardiva),","oliguria, lattati alti, coscienza alterata ·","cute fredda e marezzata (calda all'inizio nel distributivo)"],"warn")
  +FT.box(8,286,424,46,"Indice di shock = FC ÷ PAS: oltre 1 suggerisce shock","può restare basso con beta-bloccanti, bradicardia o shock neurogeno","alarm"))},
{id:"ega-acido-base",t:"Emogasanalisi: leggere l'equilibrio acido-base",c:"Si guarda prima il pH, poi PaCO₂ (componente respiratoria) e HCO₃⁻ (componente metabolica). Il disturbo primario è quello che spiega la direzione del pH: PaCO₂ in senso opposto al pH, HCO₃⁻ nello stesso senso; l'altro valore è il compenso.",
 enc:["emogasanalisi"],gl:[],st:/emogas|acido|ega|respir/i,
 svg:FT.svg(440,274,"Tabella dei quattro disturbi acido-base con pH, PaCO₂ e HCO₃⁻ e i quattro passi di lettura",
  FT.box(112,8,156,34,"Acidosi","pH < 7,35","alarm")+FT.box(276,8,156,34,"Alcalosi","pH > 7,45","warn")
  +FT.box(8,48,96,66,"Respiratoria","PaCO₂","").replace('class="fbx"','class="eyrow"')+FT.box(8,120,96,66,"Metabolica","HCO₃⁻","").replace('class="fbx"','class="eyrow"')
  +FT.box(112,48,156,66,"Acidosi respiratoria",["PaCO₂ alta","BPCO, ipoventilazione"],"")
  +FT.box(276,48,156,66,"Alcalosi respiratoria",["PaCO₂ bassa","iperventilazione"],"")
  +FT.box(112,120,156,66,"Acidosi metabolica",["HCO₃⁻ basso","chetoacidosi, shock,","insufficienza renale"],"")
  +FT.box(276,120,156,66,"Alcalosi metabolica",["HCO₃⁻ alto","vomito, diuretici"],"")
  +FT.box(8,198,100,48,"1 · pH",["< 7,35 acidosi","> 7,45 alcalosi"],"info")+FT.box(116,198,100,48,"2 · PaCO₂",["componente","respiratoria"],"")
  +FT.box(224,198,100,48,"3 · HCO₃⁻",["componente","metabolica"],"")+FT.box(332,198,100,48,"4 · Compenso",["l'altro sistema","tenta di correggere"],"")
  +FT.text(8,264,"Lattati normali < 2 mmol/L · prelievo arterioso radiale dopo il test di Allen",{sm:true}))},
{id:"fig-bpco-livelli",wide:1,t:"BPCO su tre livelli: bronchiolo, alveoli, polmone intero",c:"Nel bronchiolo l'infiammazione ispessisce la parete e il muco riempie un lume già stretto (bronchite cronica). Negli alveoli l'elastasi dei neutrofili rompe l'elastina: i setti si distruggono, gli alveoli confluiscono in spazi grandi, la superficie di scambio e il ritorno elastico calano (enfisema). Senza la trazione dei setti la piccola via aerea si chiude in espirazione e l'aria resta intrappolata: il polmone si iperinfla e il diaframma si appiattisce. In basso gli stadi spirometrici GOLD. Disegno schematico, proporzioni indicative.",
 enc:["bpco"],gl:["BPCO","Iperinflazione dinamica"],st:/bpco|enfisema|bronchite cronica/i,
 svg:(()=>{
  const D="6s",R=" repeatCount=\"indefinite\"",K=380/440,OFF=31.5;
  const r1=v=>Math.round(v*10)/10,P=(x,y)=>r1(x)+" "+r1(y);
  const pol=(cx,cy,r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
  /* testo: TD = in coordinate 380; TB = in coordinate del corpo (440), mappato senza scalare il carattere */
  const sty=t=>t.replace("<text ",'<text style="font-size:11px" ');
  const TD=(x,y,l,op)=>(op&&op.sm?sty(FT.text(x,y,l,Object.assign({lh:13},op))):FT.text(x,y,l,op));
  let txt="";
  const TB=(x,y,l,op)=>{txt+=TD(r1(x*K),r1(OFF+y*K),l,Object.assign({sm:true},op||{}));return ""};
  const INK="color-mix(in srgb,var(--ink) 55%,var(--paper))";
  const FL=(c,p)=>`fill:color-mix(in srgb,var(--${c}) ${p}%,var(--paper))`;
  const ST=(w,c)=>`stroke:${c||INK};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round`;
  const TIS=(c,p,w)=>`${FL(c,p)};${ST(w||1)}`;
  const NEU=`fill:var(--scrub);stroke:var(--paper);stroke-width:.6`;
  const MAC=`${FL("scrub",26)};stroke:var(--scrub);stroke-width:1`;
  const AMB=`${FL("amber",55)};stroke:var(--amber);stroke-width:1`;
  const closed=pts=>{const n=pts.length;let d="M"+P(...pts[0]);for(let i=0;i<n;i++){const p0=pts[(i-1+n)%n],p1=pts[i],p2=pts[(i+1)%n],p3=pts[(i+2)%n];d+="C"+P(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6)+" "+P(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)+" "+P(...p2)}return d+"Z"};
  const rad=(r,amp,n,ph,a)=>r*(1+amp*Math.sin(n*a*Math.PI/180+ph)+amp*.45*Math.sin((n+3)*a*Math.PI/180+ph*2));
  const blob=(cx,cy,r,amp,n,ph)=>closed(Array.from({length:30},(_,i)=>pol(cx,cy,rad(r,amp,n,ph,i*12),i*12)));
  const LD=(x1,y1,x2,y2)=>`<path class="lead" d="M${P(x1,y1)}L${P(x2,y2)}"/><circle cx="${r1(x2)}" cy="${r1(y2)}" r="1.6" style="fill:var(--muted)"/>`;
  const an=(vals,kt)=>`<animate attributeName="d" values="${vals.join(";")}" keyTimes="${kt}" dur="${D}"${R}/>`;
  const dotAppear=(x,y,rr,a,st)=>`<circle cx="${x}" cy="${y}" r="${rr}" class="ff" style="${st}" opacity="0"><animate attributeName="opacity" values="0;0;1;1;0" keyTimes="0;${a};${r1(a+.06)};.93;1" dur="${D}"${R}/></circle>`;
  let o="",hd="",sep="";

  /* ===== intestazione (coordinate 380) ===== */
  hd+=TD(8,14,"cosa vedi: il ciclo del respiro",{sm:true});
  hd+=`<rect class="fbx" x="90" y="20" width="200" height="24" rx="2"/>`;
  hd+=`<rect class="fbx k-info" x="90" y="20" width="100" height="24" rx="2" opacity="1"><animate attributeName="opacity" values="1;0" keyTimes="0;.4" calcMode="discrete" dur="${D}"${R}/></rect>`;
  hd+=`<rect class="fbx k-info" x="190" y="20" width="100" height="24" rx="2" opacity="0"><animate attributeName="opacity" values="0;1" keyTimes="0;.4" calcMode="discrete" dur="${D}"${R}/></rect>`;
  hd+=TD(140,36,"inspirazione",{a:"middle"})+TD(240,36,"espirazione",{a:"middle"});
  hd+=`<rect class="fbx k-ok" x="8" y="52" width="178" height="22" rx="2"/>`+TD(97,67,"Normale",{a:"middle",b:true});
  hd+=`<rect class="fbx k-alarm" x="194" y="52" width="178" height="22" rx="2"/>`+TD(283,67,"BPCO",{a:"middle",b:true});
  const level=(ty,n,title,sub)=>{const Y=r1(OFF+ty*K);
    hd+=`<circle class="fbx k-info" cx="16" cy="${r1(Y-4)}" r="8"/>`+TD(16,r1(Y),String(n),{a:"middle",sm:true,b:true})+TD(31,Y,title,{b:true})+TD(372,Y,sub,{a:"end",sm:true})+`<path class="lead" d="M8 ${r1(Y+7)}H372" style="stroke-opacity:.55"/>`};

  /* ===== 1. Bronchiolo ===== */
  const t1=84,c1=t1+16,H1=128,cy1=c1+64;
  level(t1,1,"Bronchiolo in sezione","bronchite cronica");
  { /* normale */
    const cx=62,cy=cy1;
    o+=`<path d="${blob(cx,cy,35,.025,3,.4)}" style="${TIS("ok",12)}"/>`;
    for(let a=0;a<360;a+=30){const p=pol(cx,cy,31,a+8),q=pol(cx,cy,31,a+26);o+=`<path d="M${P(...p)}A31 31 0 0 1 ${P(...q)}" style="${ST(1.3,"color-mix(in srgb,var(--ok) 70%,var(--paper))")};fill:none"/>`}
    o+=`<circle cx="${cx}" cy="${cy}" r="27" style="${TIS("ok",30)}"/>`;
    for(let a=0;a<360;a+=15){const p=pol(cx,cy,22,a),q=pol(cx,cy,27,a);o+=`<path d="M${P(...p)}L${P(...q)}" style="${ST(.6)};stroke-opacity:.6"/>`}
    for(let a=7;a<360;a+=30){const p=pol(cx,cy,24.7,a);o+=`<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="1.6" ry="1" transform="rotate(${a} ${r1(p[0])} ${r1(p[1])})" style="fill:${INK};stroke:none"/>`}
    o+=`<circle class="ff" cx="${cx}" cy="${cy}" r="22" style="${ST(1)}"/>`;
    for(let a=0;a<360;a+=10){const p=pol(cx,cy,22,a),c=pol(cx,cy,20.5,a-5),q=pol(cx,cy,16,a+7);o+=`<path d="M${P(...p)}Q${P(...c)} ${P(...q)}" style="${ST(.8)};fill:none"/>`}
    o+=TB(112,c1+20,"parete sottile")+LD(109,c1+17,cx+23,cy-23);
    o+=TB(112,cy-1,["epitelio","con ciglia"])+LD(109,cy+3,cx+24.5,cy+3);
    o+=TB(112,c1+110,"lume ampio")+LD(109,c1+107,cx+9,cy+11);
  }
  { /* BPCO */
    const cx=276,cy=cy1;
    o+=`<path d="${blob(cx,cy,44,.035,3,1.2)}" style="${TIS("vital",13)}"/>`;
    o+=`<path d="${blob(cx,cy,36,.04,4,.3)}" style="${TIS("vital",26)}"/>`;
    o+=`<path d="${blob(cx,cy,29,.04,5,2)}" style="${TIS("vital",40)}"/>`;
    const LU=(a)=>rad(16,.24,5,.8,a);
    o+=`<path d="${closed(Array.from({length:30},(_,i)=>pol(cx,cy,LU(i*12),i*12)))}" class="ff" style="${ST(1)}"/>`;
    o+=`<path d="${blob(cx+1,cy+1,11.5,.2,3,2.5)}" style="${AMB}"/><circle cx="${cx-3}" cy="${cy-3}" r="2.2" class="ff" style="${ST(.6,"var(--amber)")}"/><circle cx="${cx+4}" cy="${cy+4}" r="1.5" class="ff" style="${ST(.6,"var(--amber)")}"/>`;
    [5,78,135,195,250,310].forEach(a=>{const p=pol(cx,cy,27.5,a);o+=`<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="2.7" ry="4.6" transform="rotate(${a+90} ${r1(p[0])} ${r1(p[1])})" style="${FL("amber",45)};stroke:var(--amber);stroke-width:.9"/>`});
    [{a:78,b:1},{a:112,b:-1},{a:168,b:1},{a:290,b:-1},{a:340,b:1}].forEach(({a,b})=>{const p=pol(cx,cy,LU(a)-.5,a),c=pol(cx,cy,LU(a)-3,a+6*b),q=pol(cx,cy,LU(a)-5,a+16*b);o+=`<path d="M${P(...p)}Q${P(...c)} ${P(...q)}" style="${ST(.9)};fill:none"/>`});
    [[10,40],[44,38],[86,40],[132,39],[172,41],[214,39],[256,41],[300,40],[336,38],[62,33],[198,33],[322,32]].forEach(([a,rr])=>{const p=pol(cx,cy,rr,a);o+=`<ellipse cx="${r1(p[0])}" cy="${r1(p[1])}" rx="2.6" ry="2.1" transform="rotate(${a} ${r1(p[0])} ${r1(p[1])})" style="${NEU}"/>`});
    [[-24,37],[150,35],[238,36]].forEach(([a,rr])=>{const p=pol(cx,cy,rr,a);o+=`<circle cx="${r1(p[0])}" cy="${r1(p[1])}" r="4.6" style="${MAC}"/><circle cx="${r1(p[0]+1)}" cy="${r1(p[1])}" r="1.8" style="fill:var(--scrub)"/>`});
    const X=334;
    o+=TB(X,c1+16,["parete spessa,","infiammata"])+LD(X-3,c1+13,...pol(cx,cy,40,-52));
    o+=TB(X,c1+48,["neutrofili,","macrofagi"])+LD(X-3,c1+45,...pol(cx,cy,37,-24));
    o+=TB(X,c1+80,"caliciformi ↑")+LD(X-3,c1+77,...pol(cx,cy,27.5,5));
    o+=TB(X,c1+98,"muco nel lume")+LD(X-3,c1+95,cx+10,cy+3);
    o+=TB(X,c1+116,"ciglia rotte")+LD(X-3,c1+113,...pol(cx,cy,LU(78)-4,78));
  }

  /* ===== 2. Alveoli ===== */
  const t2=c1+H1+24,c2=t2+24,H2=178,cy2=c2+54;
  level(t2,2,"Alveoli","enfisema");
  { /* normale */
    o+=`<rect x="16" y="${cy2-37}" width="190" height="74" rx="16" style="${TIS("ok",20)}"/>`;
    const al=[[34,-21],[56,-21],[78,-21],[34,21],[56,21],[78,21]];
    [0,1,2,3,4].forEach(i=>(i%2?[-12,12]:[-24,0,24]).forEach(dy=>al.push([100+21*i,dy])));
    o+=`<path d="M14 ${cy2-6}H92M14 ${cy2+6}H92" style="${ST(1.5)};fill:none"/><rect class="ff" x="14" y="${cy2-5}" width="80" height="10"/>`;
    al.forEach(([x,y])=>{const c=y===0&&x===100;o+=`<circle class="ff" cx="${x}" cy="${cy2+y}" r="${c?11:10.5}" style="${ST(.9)}"><animate attributeName="r" values="${c?"11;11.8;11":"10.5;11.2;10.5"}" keyTimes="0;.4;1" dur="${D}"${R}/></circle>`});
    o+=`<rect class="ff" x="86" y="${cy2-5}" width="8" height="10"/>`;
    /* fibre elastiche: grandi, con alone del colore del foglio */
    const sq=(x,y,ang,L)=>{const u=[Math.cos(ang),Math.sin(ang)],v=[-u[1],u[0]];let d="M"+P(x-u[0]*L/2,y-u[1]*L/2);for(let i=1;i<=7;i++){const k=i/7,s=(i%2?1:-1)*2.6;d+="L"+P(x+u[0]*L*(k-.5)+v[0]*s,y+u[1]*L*(k-.5)+v[1]*s)}return `<path d="${d}" style="fill:none;stroke:var(--paper);stroke-width:4.2;stroke-linejoin:round;stroke-opacity:.9"/><path d="${d}" style="fill:none;stroke:var(--amber);stroke-width:1.7;stroke-linejoin:round;stroke-linecap:round"/>`};
    [[110.5,cy2-18,-.52],[131.5,cy2-6,-.52],[131.5,cy2-18,.52],[152.5,cy2+6,.52],[110.5,cy2+18,.52],[173.5,cy2-6,.52]].forEach(([x,y,a])=>{o+=sq(x,y,a+Math.PI/2,11)});
    o+=TB(112,c2+9,"setti integri")+LD(128,c2+13,121,cy2-17);
    o+=TB(112,c2+110,"fibre elastiche")+LD(130,c2+99,131.5,cy2+4);
    o+=`<circle class="anm" style="fill:var(--scrub);stroke:var(--paper);stroke-width:1" r="3.4"><animateMotion dur="${D}"${R} calcMode="linear" keyPoints="0;1;0" keyTimes="0;.4;1" path="M20 ${cy2}H100"/></circle>`;
    o+=TB(12,c2+138,["i setti tengono aperta","la via: l'aria entra ed esce,","buon ritorno elastico"]);
  }
  { /* BPCO */
    const wall=p=>`M232 ${cy2-7}H250Q270 ${cy2-7+p} 290 ${cy2-7}H310`,wallB=p=>`M232 ${cy2+7}H250Q270 ${cy2+7-p} 290 ${cy2+7}H310`;
    const seq=f=>[0,0,10.5,10.5,0].map(f);
    o+=`<path d="M238 ${cy2-18}a9 9 0 0 1 12 -6M284 ${cy2-22}a9 9 0 0 1 12 6M238 ${cy2+19}a9 9 0 0 0 11 6M286 ${cy2+24}a9 9 0 0 0 11 -7" style="${ST(2.4,"color-mix(in srgb,var(--vital) 45%,var(--paper))")};fill:none"/>`;
    const SP=[[336,cy2+2,28],[368,cy2-12,22],[370,cy2+20,18]],SM=[[409,cy2-28,7],[414,cy2+4,7]];
    const rim="color-mix(in srgb,var(--vital) 50%,var(--paper))";
    SP.concat(SM).forEach(([x,y,rr])=>{o+=`<circle cx="${x}" cy="${y}" r="${rr}" style="fill:none;stroke:${rim};stroke-width:7"/>`});
    SP.concat(SM).forEach(([x,y,rr])=>{o+=`<circle class="ff" cx="${x}" cy="${y}" r="${rr}"/>`});
    const cen=[360,cy2+4];
    [[0,1],[0,2],[1,2]].forEach(([i,j])=>{const [x1,y1,r1_]=SP[i],[x2,y2,r2_]=SP[j],d=Math.hypot(x2-x1,y2-y1),a=(r1_*r1_-r2_*r2_+d*d)/(2*d),h=Math.sqrt(Math.max(0,r1_*r1_-a*a)),mx=x1+a*(x2-x1)/d,my=y1+a*(y2-y1)/d;
      const c=[[mx+h*(y2-y1)/d,my-h*(x2-x1)/d],[mx-h*(y2-y1)/d,my+h*(x2-x1)/d]].sort((p,q)=>Math.hypot(q[0]-cen[0],q[1]-cen[1])-Math.hypot(p[0]-cen[0],p[1]-cen[1]))[0];
      const dx=cen[0]-c[0],dy=cen[1]-c[1],L=Math.hypot(dx,dy);
      o+=`<path d="M${P(c[0],c[1])}L${P(c[0]+8*dx/L,c[1]+8*dy/L)}" style="${ST(3,rim)}"/>`});
    /* elastina spezzata sui moncherini */
    [[318,cy2-24,.9],[392,cy2+6,2.6]].forEach(([x,y,a])=>{o+=`<path d="M${P(x,y)}l${r1(3*Math.cos(a))} ${r1(3*Math.sin(a))}M${P(x+5*Math.cos(a),y+5*Math.sin(a))}l${r1(2*Math.cos(a))} ${r1(2*Math.sin(a))}" style="${ST(1.3,"var(--amber)")};fill:none"/>`});
    /* aria già intrappolata (fissa) e che si accumula (compare e resta) */
    [[334,cy2+8],[374,cy2-16],[372,cy2+22],[352,cy2-6]].forEach(([x,y])=>{o+=`<circle cx="${x}" cy="${y}" r="2.3" class="ff" style="${ST(.9,"var(--scrub)")}"/>`});
    [[346,cy2+14,.12],[360,cy2-2,.2],[352,cy2+26,.28],[382,cy2+4,.36],[378,cy2-26,.44],[324,cy2-8,.5],[394,cy2+14,.56]].forEach(([x,y,a])=>{o+=dotAppear(x,y,2.3,a,ST(.9,"var(--scrub)"))});
    o+=`<rect class="ff" x="232" y="${cy2-6}" width="80" height="12"/>`;
    o+=`<path d="${wall(10.5)}${wallB(10.5)}" class="dash" style="fill:none;stroke-width:1"/>`;
    o+=`<path d="${wall(0)}" style="${ST(1.7,"var(--vital)")};fill:none">${an(seq(wall),"0;.4;.6;.92;1")}</path>`;
    o+=`<path d="${wallB(0)}" style="${ST(1.7,"var(--vital)")};fill:none">${an(seq(wallB),"0;.4;.6;.92;1")}</path>`;
    o+=`<circle class="anm" style="fill:var(--scrub);stroke:var(--paper);stroke-width:1" r="3.4"><animateMotion dur="${D}"${R} calcMode="linear" keyPoints="0;1;1" keyTimes="0;.4;1" path="M234 ${cy2}H312C326 ${cy2} 334 ${cy2+2} 344 ${cy2+2}C352 ${cy2-2} 360 ${cy2-8} 366 ${cy2-12}"/><animate attributeName="opacity" values="1;1;1;0;1" keyTimes="0;.4;.9;.96;1" dur="${D}"${R}/></circle>`;
    o+=`<circle cx="318" cy="${cy2-38}" r="4.8" style="${MAC}"/><circle cx="317" cy="${cy2-39}" r="1.4" style="fill:var(--scrub)"/><circle cx="320" cy="${cy2-38}" r="1.4" style="fill:var(--scrub)"/><circle cx="318.4" cy="${cy2-36}" r="1.4" style="fill:var(--scrub)"/>`;
    o+=FT.arrow(321,cy2-34,324,cy2-26,{h:5});
    o+=TB(232,c2+8,["neutrofilo:","elastasi"]);
    o+=TB(366,c2+9,"alveoli confluiti",{a:"middle"})+LD(368,c2+13,368,cy2-32);
    o+=TB(232,c2+90,["la via si chiude","in espirazione"])+LD(268,c2+80,268,cy2+8);
    o+=TB(232,c2+138,["setti distrutti: meno scambio","e meno ritorno elastico;","l'aria resta intrappolata"]);
  }

  /* ===== 3. Polmone intero ===== */
  const t3=c2+H2+22,c3=t3+16,H3=140;
  level(t3,3,"Polmone intero","iperinflazione");
  /* cupola unica: quadratica dal bordo inferiore del torace; i polmoni poggiano su un suo tratto */
  const dome=(a,b,y0,ctl)=>({y:t=>(1-t)*(1-t)*y0+2*t*(1-t)*ctl+t*t*y0,x:t=>a+(b-a)*t,a,b,y0,ctl,
    sub:(t0,t1)=>{const f=t=>(1-t)*(1-t)*y0+2*t*(1-t)*ctl+t*t*y0;return {y0:f(t0),y1:f(t1),c:(1-t0)*(1-t1)*y0+((1-t0)*t1+t0*(1-t1))*ctl+t0*t1*y0,t0,t1}}});
  const lung=(Dm,mx,lx,ay,n)=>{const s=lx<mx?-1:1,w=Math.abs(lx-mx),tl=(lx-Dm.a)/(Dm.b-Dm.a),tm=(mx-Dm.a)/(Dm.b-Dm.a),sb=Dm.sub(tl,tm),yl=sb.y0,ym=sb.y1,H=yl-ay,Ax=mx+s*.45*w;
    return `M${P(Ax,ay)}C${P(mx+s*1.0*w,ay-.01*H)} ${P(lx,ay+.08*H)} ${P(lx,ay+.4*H)}C${P(lx,ay+.7*H)} ${P(lx,yl-.1*H)} ${P(lx,yl)}Q${P((lx+mx)/2,sb.c)} ${P(mx,ym)}C${P(mx+s*n,ym-.3*H)} ${P(mx+s*n*.5,ay+.5*H)} ${P(mx,ay+.2*H)}C${P(mx,ay+.04*H)} ${P(Ax-s*.3*w,ay)} ${P(Ax,ay)}Z`};
  const fis=(Dm,mx,lx,ay,k)=>{const tl=(lx-Dm.a)/(Dm.b-Dm.a),tm=(mx-Dm.a)/(Dm.b-Dm.a),yl=Dm.y(tl),ym=Dm.y(tm),H=yl-ay;return k?`M${P(lx,ay+.36*H)}Q${P((lx+mx)/2,ay+.34*H)} ${P(mx,ay+.4*H)}`:`M${P(lx,ay+.62*H)}Q${P((lx+mx)/2,ay+.6*H)} ${P(mx,ym-.28*H)}`};
  const thorax=x=>`<rect x="${x}" y="${c3}" width="100" height="${H3-4}" rx="24" class="lead"/>`;
  const tree=(tc,ty,L,Rr)=>{let d=`M${tc} ${ty}V${ty+26}`;
    [[-1,L],[1,Rr]].forEach(([s,[hx,hy,ex,ey]])=>{d+=`M${tc} ${ty+26}L${P(tc+s*10,ty+34)}L${P(hx,hy)}M${P(hx,hy)}Q${P(hx+s*8,hy+8)} ${P(ex,ey)}M${P(hx,hy)}L${P(hx+s*14,hy-10)}M${P(hx+s*6,hy+3)}L${P(hx+s*20,hy+10)}M${P(hx+s*8,hy+14)}L${P(hx+s*22,hy+28)}M${P(hx+s*14,hy-10)}l${s*5} -4M${P(hx+s*14,hy-10)}l${s*3} 5M${P(hx+s*20,hy+10)}l${s*5} -3M${P(hx+s*20,hy+10)}l${s*3} 5M${P(hx+s*22,hy+28)}l${s*5} -2M${P(hx+s*22,hy+28)}l${s*2} 5`});
    return `<path d="${d}" style="${ST(1.1)};fill:none;stroke-opacity:.8"/>`};
  const KT="0;.4;1";
  const lungs=(tx,ax,ay,y0,vals,fill)=>{ /* vals: [[ctl,dx],...] */
    const a=tx+1.5,b=tx+98.5,[lxL,mxL,mxR,lxR]=ax;let s="";
    [[mxL,lxL,0,-1],[mxR,lxR,22,1]].forEach(([mx,lx,n,sg],i)=>{
      const v=(c,dx)=>[dome(a,b,y0,c),mx,lx+sg*dx];
      s+=`<path d="${lung(...v(...vals[0]).slice(0,1),mx,lx+sg*vals[0][1],ay,n)}" style="${fill};${ST(1)}">${an(vals.map(([c,dx])=>lung(dome(a,b,y0,c),mx,lx+sg*dx,ay,n)),KT)}</path>`;
      s+=`<path d="${fis(dome(a,b,y0,vals[0][0]),mx,lx+sg*vals[0][1],ay,0)}" style="${ST(.8)};fill:none;stroke-opacity:.7">${an(vals.map(([c,dx])=>fis(dome(a,b,y0,c),mx,lx+sg*dx,ay,0)),KT)}</path>`;
      if(!i)s+=`<path d="${fis(dome(a,b,y0,vals[0][0]),mx,lx+sg*vals[0][1],ay,1)}" style="${ST(.8)};fill:none;stroke-opacity:.7">${an(vals.map(([c,dx])=>fis(dome(a,b,y0,c),mx,lx+sg*dx,ay,1)),KT)}</path>`});
    return s};
  const diaP=(tx,y0,c)=>`M${P(tx+1.5,y0)}Q${P(tx+50,c)} ${P(tx+98.5,y0)}`;
  { /* normale */
    const tx=16,tc=tx+50,y0=c3+118,vals=[[c3+76,0],[c3+108,3],[c3+76,0]];
    o+=thorax(tx);
    o+=lungs(tx,[tx+10,tc-5,tc+5,tx+90],c3+14,y0,vals,FL("ok",20));
    o+=tree(tc,c3+6,[tx+30,c3+46,tx+18,c3+72],[tx+70,c3+46,tx+82,c3+72]);
    o+=`<path class="fs" d="${diaP(tx,y0,vals[0][0])}">${an(vals.map(v=>diaP(tx,y0,v[0])),KT)}</path>`;
    o+=TB(122,c3+30,["si svuota in","espirazione"])+LD(119,c3+27,tx+88,c3+40);
    o+=TB(122,c3+84,["diaframma","a cupola,","si muove bene"])+LD(119,c3+81,tx+72,c3+(118+76)/2+4);
  }
  { /* BPCO */
    const tx=232,tc=tx+50,y0=c3+120,vals=[[c3+110,0],[c3+118,2],[c3+112,.8]];
    const vals2=[vals[0],vals[1],vals[0]];
    o+=thorax(tx);
    o+=lungs(tx,[tx+4,tc-5,tc+5,tx+96],c3+8,y0,[vals2[0],vals2[1],vals2[2]],`fill:color-mix(in srgb,var(--vital) 26%,color-mix(in srgb,var(--ink) 12%,var(--paper)))`);
    o+=tree(tc,c3+6,[tx+30,c3+46,tx+16,c3+74],[tx+70,c3+46,tx+84,c3+74]);
    [[tx+20,c3+88],[tx+28,c3+96],[tx+36,c3+84],[tx+66,c3+92],[tx+76,c3+86],[tx+84,c3+98],[tx+30,c3+72],[tx+74,c3+70]].forEach(([x,y])=>{o+=`<circle cx="${x}" cy="${y}" r="1.7" style="fill:none;stroke:var(--scrub);stroke-width:.8"/>`});
    [[tx+14,c3+60,.1],[tx+24,c3+76,.18],[tx+40,c3+100,.26],[tx+60,c3+80,.34],[tx+80,c3+76,.42],[tx+70,c3+102,.5],[tx+88,c3+88,.58],[tx+16,c3+98,.64]].forEach(([x,y,a])=>{o+=dotAppear(x,y,1.7,a,"fill:none;stroke:var(--scrub);stroke-width:.8")});
    [[tx+14,c3+34,6.5],[tx+86,c3+30,6],[tx+82,c3+46,3.8]].forEach(([x,y,rr])=>{o+=`<circle class="ff" cx="${x}" cy="${y}" r="${rr}" style="${ST(.9)}"/><path d="M${P(x-rr*.5,y-rr*.35)}a${r1(rr*.6)} ${r1(rr*.6)} 0 0 1 ${r1(rr*.5)} ${r1(-rr*.3)}" style="${ST(.7)};fill:none;stroke-opacity:.6"/>`});
    o+=`<path class="fs" d="${diaP(tx,y0,vals2[0][0])}">${an(vals2.map(v=>diaP(tx,y0,v[0])),KT)}</path>`;
    const X=340;
    o+=TB(X,c3+24,"bolle")+LD(X-3,c3+21,tx+92,c3+29);
    o+=TB(X,c3+56,["aria","intrappolata"])+LD(X-3,c3+53,tx+85,c3+90);
    o+=TB(X,c3+96,["diaframma","piatto,","si muove poco"])+LD(X-3,c3+110,tx+92,c3+116);
  }

  /* ===== stadi GOLD (coordinate 380) ===== */
  const yB=r1(OFF+(c3+H3)*K+22);
  hd+=`<path d="M10 ${yB}v-5M15 ${yB}v-9M20 ${yB}v-13" style="${ST(2.4)};fill:none"/>`;
  hd+=TD(31,yB,"Stadi GOLD",{b:true})+TD(372,yB,"VEMS/CVF < 0,70 dopo broncodilatatore",{a:"end",sm:true})+`<path class="lead" d="M8 ${yB+7}H372" style="stroke-opacity:.55"/>`;
  hd+=TD(8,yB+24,"VEMS in % del teorico",{sm:true});
  const OR="color-mix(in srgb,var(--amber) 50%,var(--vital))";
  [["GOLD 1","≥ 80%","lieve","fbx k-ok",""],["GOLD 2","50-79%","moderata","fbx k-warn",""],["GOLD 3","30-49%","grave","fbx",`fill:color-mix(in srgb,${OR} 22%,var(--paper));stroke:${OR}`],["GOLD 4","< 30%","molto grave","fbx k-alarm",""]].forEach(([g,v,sv,cl,stl],i)=>{
    const x=8+i*92.5;
    hd+=`<rect class="${cl}" x="${x}" y="${yB+32}" width="86.5" height="56" rx="2"${stl?` style="${stl}"`:""}/>`;
    hd+=TD(x+43.25,yB+50,g,{a:"middle",b:true})+TD(x+43.25,yB+66,v,{a:"middle"})+TD(x+43.25,yB+81,sv,{a:"middle",sm:true});
  });
  const H=yB+98;
  sep=`<path class="lead" d="M190 82V${r1(OFF+(c3+H3-4)*K)}" style="stroke-opacity:.45"/>`;
  return FT.svg(380,H,"Confronto tra polmone normale e BPCO su tre livelli. Bronchiolo in sezione: normale con parete sottile, epitelio con ciglia e lume ampio; nella BPCO parete spessa e infiammata con neutrofili e macrofagi, più cellule caliciformi, muco nel lume ristretto e ciglia rade e rotte. Alveoli: normali con setti integri e fibre elastiche che tengono aperta la piccola via aerea; nella BPCO setti distrutti, alveoli confluiti in spazi grandi per l'elastasi dei neutrofili, e la piccola via aerea che si chiude in espirazione intrappolando l'aria. Polmone intero: normale con diaframma a cupola che si muove bene; nella BPCO polmoni iperinflati con bolle, aria intrappolata e diaframma piatto che si muove poco. In basso gli stadi spirometrici GOLD da 1 a 4 in base al VEMS in percentuale del teorico (GOLD 1 almeno 80%, lieve; GOLD 2 50-79%, moderata; GOLD 3 30-49%, grave; GOLD 4 sotto 30%, molto grave), con VEMS/CVF sotto 0,70 dopo broncodilatatore. In alto la fase del respiro, inspirazione ed espirazione, che anima il disegno.",sep+`<g transform="translate(0 ${OFF}) scale(${r1(K*1000)/1000})">${o}</g>`+hd+txt);
 })()},
{id:"ossigeno-dispositivi",t:"Ossigeno: dispositivi, flussi e FiO₂",c:"Ogni dispositivo copre un intervallo diverso di FiO₂: si sceglie in base al bisogno e si titola sul bersaglio di SpO₂. La maschera di Venturi dà una FiO₂ precisa.",
 enc:["ossigenoterapia"],gl:[],st:/ossigen|respir|ipossi/i,
 svg:(()=>{const X=p=>140+(p-20)*3.55,row=(i,n,f,a,b)=>{const y=34+i*50;return FT.text(8,y+11,n,{b:true})+FT.text(8,y+24,f,{sm:true})+`<rect class="fbx k-info" x="${X(a)}" y="${y}" width="${X(b)-X(a)}" height="22" rx="2"/>`+(b>80?FT.text(X(a)-6,y+15,"circa "+a+"-"+b+"%",{a:"end",sm:true,c:"halo"}):FT.text(X(b)+6,y+15,a+"-"+b+"%",{sm:true}))};
  return FT.svg(440,340,"Barre della FiO₂ ottenibile con cannule nasali, maschera semplice, Venturi, reservoir e alti flussi, e il bersaglio di SpO₂",
   [20,40,60,80,100].map(p=>`<path class="dash" d="M${X(p)} 22V228"/>`+FT.text(X(p),16,p+"%",{a:"middle",sm:true})).join("")
   +row(0,"Cannule nasali","1-6 L/min",24,44)+row(1,"Maschera semplice","5-10 L/min",40,60)+row(2,"Maschera di Venturi","FiO₂ precisa",24,60)
   +row(3,"Reservoir","10-15 L/min",60,90)
   +FT.text(8,34+4*50+11,"Alti flussi nasali",{b:true})+FT.text(8,34+4*50+24,"fino a 60 L/min",{sm:true})
   +`<rect class="dashbox" x="${X(21)}" y="${34+4*50}" width="${X(100)-X(21)}" height="22" rx="2"/>`+FT.text((X(21)+X(100))/2,34+4*50+15,"FiO₂ regolabile · umidificati e riscaldati",{a:"middle",sm:true})
   +FT.box(8,290,424,40,"Target SpO₂ 94-98%","88-92% nei pazienti a rischio di ipercapnia","ok"));
  })()},
/* ---- Farmacologia e anestesia ---- */
{id:"pk-curve",t:"Concentrazione nel tempo e stato stazionario",c:"Dopo una dose la concentrazione sale, raggiunge un picco e scende; il farmaco funziona se resta nella finestra tra la soglia efficace e quella tossica. Con dosi ripetute si arriva allo stato stazionario in circa 4-5 emivite.",
 enc:["farmacocinetica"],gl:[],st:/farmac|dose|emivita|terapeutic/i,
 svg:(()=>{const A=(t,c)=>[28+160*t,214-150*c],B=(k)=>268+15+(k-1)*30,fr=[.5,.75,.875,.9375,.969];
  return FT.svg(440,300,"A sinistra la curva concentrazione-tempo di una dose orale ed endovenosa con la finestra terapeutica; a destra l'avvicinarsi allo stato stazionario in 5 emivite",
   FT.text(28,14,"Una dose",{b:true})+FT.text(268,14,"Dosi ripetute",{b:true})
   +`<path class="fs" d="M28 32h16"/>`+FT.text(48,36,"orale",{sm:true})+`<path class="fw" d="M92 32h16"/>`+FT.text(112,36,"endovenosa",{sm:true})
   +FT.axes(28,214,160,150,"tempo","concentrazione")
   +`<rect class="band" x="28" y="91" width="160" height="78"/><path class="dash" d="M28 91H188M28 169H188"/>`
   +FT.text(192,94,"tossica",{sm:true})+FT.text(192,172,"efficace",{sm:true})+FT.text(192,130,["finestra","terapeutica"],{sm:true})
   +FT.curve([[0,0],[.1,.22],[.22,.5],[.35,.6],[.5,.54],[.7,.34],[.85,.22],[1,.14]].map(p=>A(p[0],p[1])),"fs")
   +FT.curve([[0,.74],[.12,.64],[.3,.48],[.5,.34],[.75,.22],[1,.14]].map(p=>A(p[0],p[1])),"fw")
   +FT.axes(268,214,150,150,"","")+`<path class="dash" d="M268 64H418"/>`+FT.text(418,58,"stato stazionario",{a:"end",sm:true})
   +fr.map((f,i)=>{const h=150*f,x=B(i+1)-13;return `<rect class="fbx k-info" x="${x}" y="${214-h}" width="26" height="${h}"/>`+FT.text(x+13,214-h+13,Math.round(f*100)+"%",{a:"middle",sm:true})+FT.text(x+13,228,String(i+1),{a:"middle",sm:true})}).join("")
   +FT.text(418,244,"numero di emivite",{a:"end",sm:true})
   +FT.text(8,264,["Emivita: tempo per dimezzare la concentrazione plasmatica.","Stato stazionario dopo circa 4-5 emivite.","Via endovenosa: biodisponibilità 100%."],{sm:true}))})()},
{id:"insuline-profili",t:"Profili d'azione delle insuline",c:"Le ultrarapide agiscono presto e per poco (si danno ai pasti), la regolare più lentamente, le basali restano quasi costanti per circa un giorno. I profili sono indicativi: dipendono da prodotto, dose, sede e persona.",
 enc:["insuline"],gl:[],st:/insulin|diabet|glicem/i,
 svg:(()=>{const P=(h,v)=>[40+385*h/24,200-150*v];
  return FT.svg(440,296,"Tre curve di attività nelle 24 ore: insulina ultrarapida con picco precoce, regolare con picco più tardivo, basale piatta",
   FT.axes(40,200,385,150,"","attività")+FT.text(425,232,"ore dall'iniezione",{a:"end",sm:true})
   +[0,4,8,12,16,20,24].map(h=>`<path class="fl" d="M${P(h,0)[0]} 200v4"/>`+FT.text(P(h,0)[0],214,String(h),{a:"middle",sm:true})).join("")
   +`<path class="fs" style="stroke:var(--ink)" d="M40 32h16"/>`+FT.text(60,36,"ultrarapida",{sm:true})+`<path class="fw" d="M150 32h16"/>`+FT.text(170,36,"regolare",{sm:true})+`<path class="fs" style="stroke-dasharray:5 3;stroke-linecap:butt" d="M250 32h18"/>`+FT.text(270,36,"basale",{sm:true})
   +FT.curve([[0,0],[.25,.05],[.8,.5],[1.5,.85],[2.5,.6],[3.5,.25],[5,0]].map(p=>P(p[0],p[1])),"fs\" style=\"stroke:var(--ink)")
   +FT.curve([[0,0],[.5,.04],[1.5,.3],[3,.62],[4.5,.45],[6,.18],[8,0]].map(p=>P(p[0],p[1])),"fw")
   +FT.curve([[0,0],[2,.15],[5,.24],[12,.24],[22,.22],[24,.15]].map(p=>P(p[0],p[1])),"fs\" style=\"stroke-dasharray:5 3;stroke-linecap:butt")
   +FT.text(8,246,["Ultrarapide (lispro, aspart, glulisina): inizio in 10-15 min, ai pasti","Regolare: la usuale per infusione endovenosa","Basali (glargine, degludec, detemir): profilo quasi piatto, di solito una volta al giorno","Profili indicativi: variano con prodotto, dose, sede di iniezione e persona"],{sm:true}))})()},
{id:"coagulazione-farmaci",t:"Dove agiscono gli anticoagulanti",c:"Warfarin riduce la sintesi dei fattori vitamina K-dipendenti, l'eparina potenzia l'antitrombina, gli anticoagulanti orali diretti (DOAC) bloccano direttamente il fattore Xa o la trombina. Ognuno ha il suo controllo e il suo antidoto.",
 enc:["anticoagulanti"],gl:[],st:/anticoag|eparina|warfarin|coagul/i,
 svg:(()=>{const G=s=>s.replace('class="fbx"','class="eyrow"');
  return FT.svg(440,392,"Cascata della coagulazione semplificata con i punti d'azione di warfarin, eparina, anticoagulanti orali diretti e la tabella di antidoti e controlli",
  FT.box(96,6,118,34,"Via intrinseca","si controlla con aPTT","")+FT.box(226,6,118,34,"Via estrinseca","si controlla con INR","")
  +FT.arrow(155,40,190,58)+FT.arrow(285,40,250,58)
  +FT.box(145,58,150,34,"Fattore X → Xa","","")+FT.arrow(220,92,220,108)
  +FT.box(145,108,150,34,"Protrombina → trombina","","")+FT.arrow(220,142,220,158)
  +FT.box(145,158,150,34,"Fibrinogeno → fibrina","","")+FT.arrow(220,192,220,208)
  +FT.box(145,208,150,30,"Coagulo stabile","","info")
  +G(FT.box(8,50,104,66,"Warfarin",["riduce i fattori","II, VII, IX, X","(vitamina K)"],""))+FT.arrow(112,76,145,72,{dash:true})
  +G(FT.box(316,42,116,50,"Anti-Xa orali",["rivaroxaban,","apixaban, edoxaban"],""))+FT.elbow([[316,82],[306,82],[306,100],[262,100],[262,108]],{dash:true})
  +G(FT.box(316,100,116,74,["Eparina","non frazionata"],["potenzia","l'antitrombina:","Xa e trombina"],""))+FT.arrow(316,137,295,134,{dash:true})
  +G(FT.box(316,182,116,44,"Dabigatran",["blocca la trombina"],""))+FT.arrow(316,204,295,180,{dash:true})
  +FT.text(8,262,"Antidoto e controllo",{b:true})
  +[["Eparina non frazionata","protamina","aPTT"],["Warfarin","vitamina K + PCC","INR"],["Dabigatran","idarucizumab","senza INR"],["Anti-Xa orali","andexanet alfa (emorragia grave)","senza INR"]].map((r,i)=>{const y=270+i*26;return `<rect class="fbx" x="8" y="${y}" width="424" height="22" rx="2"/>`+FT.text(16,y+15,r[0],{b:true})+FT.text(160,y+15,r[1])+FT.text(424,y+15,r[2],{a:"end",sm:true})}).join("")
  +FT.text(8,384,"PCC: concentrato di complesso protrombinico",{sm:true}))})()},
{id:"giunzione-neuromuscolare",t:"Giunzione neuromuscolare e miorilassanti",c:"L'acetilcolina rilasciata dal nervo attiva i recettori del muscolo e provoca la contrazione. Il blocco si può produrre agendo sul recettore e si inverte aumentando l'acetilcolina (neostigmina) o inattivando il farmaco (sugammadex).",
 enc:["anest-miorilassanti"],gl:[],st:/miorilass|anestes|giunzione|curar/i,
 svg:FT.svg(440,340,"Terminale nervoso che libera acetilcolina sui recettori della fibra muscolare, con i punti d'azione di succinilcolina, miorilassanti non depolarizzanti, neostigmina e sugammadex",
  `<rect class="eyrow" x="20" y="12" width="400" height="64" rx="26"/>`+FT.text(38,32,"Terminale del nervo",{b:true})
  +[80,160,235,345].map(x=>`<circle class="fbx" cx="${x}" cy="56" r="6"/>`).join("")
  +[100,180,235,345].map(x=>FT.arrow(x,68,x,104,{h:6})).join("")
  +[[92,92],[108,96],[172,94],[188,92],[227,96],[243,92],[337,94],[353,96]].map(p=>`<circle class="fh" cx="${p[0]}" cy="${p[1]}" r="2.6"/>`).join("")
  +FT.text(372,100,"acetilcolina",{sm:true})
  +`<rect class="fbx" x="20" y="116" width="400" height="48" rx="2"/>`
  +[60,168].map(x=>`<rect class="fbx k-info" x="${x-11}" y="110" width="22" height="14" rx="2"/>`).join("")
  +`<rect class="eyrow" x="265" y="92" width="22" height="12" rx="2"/>`
  +FT.text(410,144,"Fibra muscolare",{a:"end",b:true})+FT.text(84,148,"recettori",{sm:true})+FT.text(292,101,"enzima",{sm:true})
  +FT.box(8,186,104,84,["Succinilcolina"],["depolarizzante:","lo attiva in modo","prolungato"],"")+FT.arrow(60,186,60,127,{dash:true,h:6})
  +FT.box(116,186,104,84,["Non","depolarizzanti"],["bloccano il","recettore","(rocuronio…)"],"")+FT.arrow(168,186,168,127,{dash:true,h:6})
  +FT.box(224,186,104,84,"Neostigmina",["blocca l'enzima","dell'ACh: inverte i","non depolarizzanti","(con atropina)"],"")+FT.arrow(276,186,276,106,{dash:true,h:6})
  +FT.box(332,186,104,84,"Sugammadex",["avvolge","rocuronio e","vecuronio e li","inattiva"],"")
  +FT.box(8,280,428,50,"Prima dell'estubazione",["TOF ratio di almeno 0,9,","misurato con monitor quantitativo"],"ok"))},
/* ---- Ecografia ---- */
{id:"eco-formazione-immagine",t:"Come nasce un'immagine ecografica",c:"Gli ultrasuoni attraversano i tessuti e si riflettono dove cambia l'impedenza acustica: più forte la riflessione, più chiaro il punto sullo schermo. L'osso riflette quasi tutto e lascia un'ombra dietro di sé; l'aria blocca il fascio, per questo serve il gel.",
 enc:["eco-principi","eco-artefatti"],gl:[],st:/ecograf|ultrasuon|sonda/i,
 svg:FT.svg(440,296,"Sonda con gel che invia ultrasuoni nei tessuti, echi più deboli dalle interfacce e forti dall'osso con ombra posteriore, e la scala delle luminosità: anecogeno, ipoecogeno, isoecogeno, iperecogeno",
  `<rect class="fbx k-info" x="76" y="8" width="64" height="24" rx="2"/>`+FT.text(108,24,"Sonda",{a:"middle",b:true})
  +`<rect class="fa" x="68" y="34" width="80" height="6"/>`+FT.text(154,40,"gel",{sm:true})
  +`<rect class="ff fl" x="20" y="44" width="200" height="176" rx="2"/>`
  +`<rect class="fa" x="21" y="96" width="198" height="54"/><path class="dash" d="M21 96H219"/>`
  +FT.text(26,64,"tessuto molle",{sm:true})+FT.text(26,114,"liquido",{sm:true,c:"halo"})+FT.text(26,128,"(vescica)",{sm:true,c:"halo"})
  +`<rect class="eyrow" x="70" y="150" width="100" height="16" rx="2"/>`+FT.text(120,162,"osso o calcolo",{a:"middle",sm:true})
  +`<rect class="shd" x="70" y="166" width="100" height="52"/>`+FT.text(120,196,"ombra",{a:"middle",sm:true,c:"halo"})
  +FT.arrow(100,42,100,146)+FT.arrow(150,98,150,48,{dash:true,h:6})+FT.arrow(122,148,122,48,{dash:true,h:9})
  +FT.text(158,70,"eco debole",{sm:true})+FT.text(166,128,"eco forte",{sm:true,c:"halo"})+FT.text(8,236,["L'aria riflette quasi tutto il fascio:","il gel elimina l'aria tra sonda e pelle."],{sm:true})
  +FT.text(252,16,"Come appaiono gli echi",{b:true})
  +[["#050607","Anecogeno",["liquidi, sangue,","urina, cisti"]],["#4a5258","Ipoecogeno",["muscolo, linfonodi"]],["#8b959b","Isoecogeno",["stessa luminosità","del tessuto vicino"]],["#f2f5f6","Iperecogeno",["osso, calcoli, aria,","pleura, aghi"]]].map((r,i)=>{const y=28+i*50;return `<rect class="fl" x="252" y="${y}" width="40" height="38" rx="2" style="stroke-width:1;fill:${r[0]}"/>`+FT.text(302,y+14,r[1],{b:true})+FT.text(302,y+28,r[2],{sm:true})}).join("")
  +FT.text(8,272,["Frequenze cliniche: da circa 2 a 15 MHz. Più alta la frequenza,","più nitida e meno profonda è l'immagine."],{sm:true}))},
{id:"eco-sonde",t:"Le tre sonde e che cosa mostrano",c:"La forma dell'immagine dipende dalla sonda: lineare rettangolare, convex a ventaglio, settoriale a cono. Alta frequenza dà più dettaglio ma meno profondità; bassa frequenza scende più in profondità.",
 enc:["eco-sonde"],gl:[],st:/ecograf|sonda|vasi/i,
 svg:FT.svg(440,252,"Tre sonde ecografiche con la forma dell'immagine: lineare rettangolare per vasi e superficie, convex a ventaglio per addome e polmone, settoriale per il cuore",
  `<rect class="fbx" style="fill:color-mix(in srgb,var(--ink) 55%,var(--paper))" x="22" y="12" width="108" height="14" rx="2"/><rect class="eyrow" style="fill:color-mix(in srgb,var(--ink) 14%,var(--paper));stroke:var(--line)" x="22" y="30" width="108" height="84" rx="2"/>`
  +`<rect class="fbx" style="fill:color-mix(in srgb,var(--ink) 55%,var(--paper))" x="190" y="12" width="60" height="14" rx="2"/><path class="eyrow" style="fill:color-mix(in srgb,var(--ink) 14%,var(--paper));stroke:var(--line)" d="M190 30L158 108Q220 126 282 108L250 30Q220 36 190 30Z"/>`
  +`<rect class="fbx" style="fill:color-mix(in srgb,var(--ink) 55%,var(--paper))" x="346" y="12" width="36" height="14" rx="2"/><path class="eyrow" style="fill:color-mix(in srgb,var(--ink) 14%,var(--paper));stroke:var(--line)" d="M364 30L304 108Q364 126 424 108Z"/>`
  +FT.text(76,134,"Lineare",{a:"middle",b:true})+FT.text(220,134,"Convex",{a:"middle",b:true})+FT.text(364,134,"Settoriale",{a:"middle",b:true})
  +FT.text(76,148,["alta frequenza","(7-15 MHz)","vasi, accessi venosi,","pleura, nervi"],{a:"middle",sm:true})
  +FT.text(220,148,["bassa frequenza","addome, vescica, eFAST,","polmone in profondità"],{a:"middle",sm:true})
  +FT.text(364,148,["bassa frequenza,","piccolo appoggio:","cuore tra le coste"],{a:"middle",sm:true})
  +FT.box(8,210,424,32,"Più alta la frequenza: più dettaglio, meno profondità","","info"))},
{id:"eco-vci",t:"Vena cava inferiore: diametro e collasso",c:"Nel respiro spontaneo la cava si restringe in inspirazione (il collasso si valuta con una inspirazione rapida, lo «sniff»): una cava ≤ 2,1 cm che collassa molto indica pressione dell'atrio destro bassa, una cava larga e fissa pressione alta. Da leggere insieme al quadro clinico.",
 enc:["eco-vci"],gl:[],st:/ecograf|cava|volemi|liquidi/i,
 svg:FT.svg(440,346,"Tre righe di cava inferiore in espirazione e inspirazione: piccola e molto collassabile, intermedia, dilatata e fissa, con la pressione stimata dell'atrio destro",
  FT.text(186,18,"espirazione",{a:"middle",sm:true})+FT.text(276,18,"inspirazione",{a:"middle",sm:true})
  +[[62,["Cava ≤ 2,1 cm",["collasso > 50%","con inspirazione","profonda (sniff)"]],[22,8],[["PAD","circa 3 mmHg"],"(0-5)","info"]],
    [166,["Intermedia",["tra i due casi"]],[28,16],[["PAD","circa 8 mmHg"],"(5-10)","warn"]],
    [270,["Cava > 2,1 cm",["collasso < 50%","con inspirazione","profonda (sniff)"]],[36,33],[["PAD","circa 15 mmHg"],"(10-20)","alarm"]]
  ].map(r=>{const cy=r[0];return FT.text(8,cy-8,r[1][0],{b:true})+FT.text(8,cy+7,r[1][1],{sm:true})
    +`<rect class="fbx" x="150" y="${cy-r[2][0]/2}" width="72" height="${r[2][0]}" rx="${r[2][0]/2}"/><rect class="fbx" x="240" y="${cy-r[2][1]/2}" width="72" height="${r[2][1]}" rx="${r[2][1]/2}"/>`
    +FT.box(326,cy-34,106,68,r[3][0],r[3][1],r[3][2])}).join("")
  +FT.text(8,322,["PAD = pressione dell'atrio destro. Misura sottocostale in asse lungo,","1-2 cm prima dell'atrio. Non vale in ventilazione a pressione positiva."],{sm:true}))},
{id:"eco-artefatti-figura",t:"Quattro artefatti utili",c:"Le immagini «sbagliate» aiutano la diagnosi: l'ombra indica un calcolo o un osso, il rinforzo posteriore un liquido, le linee A un polmone aerato (o un pneumotorace: serve lo scivolamento pleurico), le linee B numerose una sindrome interstiziale.",
 enc:["eco-artefatti"],gl:[],st:/ecograf|artefatt|polmone/i,
 svg:FT.svg(440,302,"Quattro schermi ecografici: cono d'ombra dietro un calcolo, rinforzo posteriore dietro una cisti, linee A e linee B nel polmone",
  `<rect class="tis" x="8" y="8" width="208" height="84"/><ellipse class="ec" cx="112" cy="30" rx="24" ry="7"/><path class="scr" d="M90 34H134L150 92H74Z"/>`
  +FT.text(8,108,"Cono d'ombra",{b:true})+FT.text(8,122,["Banda nera dietro calcoli e ossa:","riflettono quasi tutto il fascio"],{sm:true})
  +`<rect class="tis" x="224" y="8" width="208" height="84"/><ellipse class="scr" cx="328" cy="36" rx="26" ry="16"/><path class="ecl" d="M302 36H354L366 92H290Z"/>`
  +FT.text(224,108,"Rinforzo posteriore",{b:true})+FT.text(224,122,["Zona più luminosa dietro un liquido","(vescica, cisti): attenua poco"],{sm:true})
  +`<rect class="scr" x="8" y="150" width="208" height="84"/><rect class="tis" x="8" y="150" width="208" height="26"/><path class="ecs" d="M8 176H216" style="stroke-width:3"/><path class="egr" d="M8 200H216M8 224H216"/>`
  +FT.text(8,250,"Linee A",{b:true})+FT.text(8,264,["Linee orizzontali dietro la pleura:","polmone aerato o pneumotorace;","serve lo scivolamento pleurico"],{sm:true})
  +`<rect class="scr" x="224" y="150" width="208" height="84"/><rect class="tis" x="224" y="150" width="208" height="26"/><path class="ecs" d="M224 176H432" style="stroke-width:3"/><path class="ecs" d="M262 176V234M310 176V234M358 176V234M406 176V234" style="stroke-width:2.2"/>`
  +FT.text(224,250,"Linee B",{b:true})+FT.text(224,264,["Linee verticali dalla pleura:","numerose = sindrome interstiziale"],{sm:true}))},
/* lotto: farmacologia */
{id:"calcolo-infusioni",t:"Dal volume alle gocce: calcolo delle infusioni",c:"Si calcola prima il flusso in ml/h (volume ÷ ore), poi lo si traduce in gocce al minuto in base al set: con il deflussore standard da 20 gtt/ml bastano i ml/h divisi per 3, con il microgocciolatore le gocce al minuto sono uguali ai ml/h. La dose da prelevare e le conversioni vanno controllate con la stessa cura.",
 enc:["calcolo-dosaggi"],gl:["Deflussore"],st:/calcol|dosagg|infusion|gocce|pompa/i,
 svg:FT.svg(440,334,"Schema del calcolo di un'infusione: dal volume e dalle ore ai ml/h, poi alle gocce al minuto con deflussore da 20 gtt/ml o microgocciolatore da 60 gtt/ml; formula della dose da prelevare, conversioni ed errori frequenti",
  FT.box(8,6,424,44,"Prima il flusso: ml/h = volume ÷ ore",["Esempio: 1000 ml in 8 ore = 125 ml/h"],"info")
  +FT.arrow(110,50,110,70)+FT.arrow(330,50,330,70)
  +FT.box(8,70,212,92,["Deflussore standard","20 gtt/ml"],["gtt/min = ml × 20 ÷ minuti","regola pratica: ml/h ÷ 3","125 ÷ 3 ≈ 42 gtt/min"],"")
  +FT.box(224,70,208,92,["Microgocciolatore","60 gtt/ml"],["gtt/min = ml/h","125 ml/h = 125 gtt/min"],"")
  +FT.box(8,172,424,66,"Dose da prelevare",["dose prescritta ÷ concentrazione disponibile × volume","Dose per peso: mg/kg × peso (mcg/kg/min: serve la diluizione)"],"")
  +FT.box(8,248,208,76,"Conversioni",["1 g = 1000 mg","1 mg = 1000 mcg","1 L = 1000 ml"],"")
  +FT.box(224,248,208,76,"Errori frequenti",["confondere mg e mcg","errori di virgola:","0,5 non è 5"],"warn"))},
{id:"digossina-controllo",t:"Digossina: frequenza prima della dose e margine stretto",c:"Prima di ogni somministrazione si conta la frequenza cardiaca. Il margine tra dose efficace e tossica è stretto, e l'ipopotassiemia aumenta il rischio di tossicità. Lo schema del margine è qualitativo, senza valori.",
 enc:["digossina"],gl:[],st:/digossin|glicosid|antidot/i,
 svg:FT.svg(440,350,"Prima della dose si controlla la frequenza cardiaca: sotto 60 battiti al minuto in genere non si somministra senza indicazione medica. Confronto schematico tra un farmaco con margine ampio e la digossina con margine stretto, segni di tossicità, ipopotassiemia e antidoto",
  FT.box(50,6,340,34,"Prima della dose: misura la frequenza cardiaca","","info")
  +FT.elbow([[220,40],[220,54],[111,54],[111,70]])+FT.elbow([[220,40],[220,54],[329,54],[329,70]])
  +FT.box(12,70,198,58,"Sotto 60 battiti/min",["in genere non si somministra","senza indicazione medica"],"alarm")
  +FT.box(230,70,198,58,"60 battiti/min o più",["si procede come prescritto"],"ok")
  +FT.text(8,150,"Indice terapeutico stretto",{b:true})
  +`<rect class="fbx" x="120" y="160" width="312" height="18" rx="2"/><rect class="band" x="150" y="160" width="220" height="18"/>`
  +FT.text(8,173,"Margine ampio",{sm:true})+FT.text(260,173,"efficace",{a:"middle",sm:true})
  +`<rect class="fbx" x="120" y="188" width="312" height="18" rx="2"/><rect class="band" x="260" y="188" width="36" height="18"/>`
  +FT.text(8,201,"Digossina",{sm:true,b:true})+FT.text(304,201,"margine ristretto",{sm:true})
  +FT.text(120,222,"dose bassa",{sm:true})+FT.text(432,222,"tossicità",{a:"end",sm:true})
  +FT.box(8,236,208,106,"Segni di tossicità",["nausea, vomito","bradicardia, aritmie","disturbi visivi","(visione gialla-verde)"],"alarm")
  +FT.box(224,236,208,44,"Ipopotassiemia",["aumenta il rischio di tossicità"],"warn")
  +FT.box(224,286,208,56,"Antidoto",["frammenti anticorpali","anti-digossina"],"ok"))},
{id:"giusti-somministrazione",t:"I controlli prima di somministrare: chi, che cosa, come, dopo",c:"I «giusti» della somministrazione si raggruppano per domanda: a chi, che cosa, come, che cosa fare dopo. Per i farmaci ad alto livello di attenzione serve un doppio controllo indipendente, e chi prepara il farmaco lo somministra e firma.",
 enc:["regole-somministrazione","sicurezza-farmaci"],gl:["LASA"],st:/somministraz|errori di terapia|giusti|alto livello/i,
 svg:FT.svg(440,364,"Quattro gruppi di controlli: giusto paziente, farmaco e dose, via e orario, registrazione e monitoraggio; sotto il doppio controllo per i farmaci ad alto livello di attenzione e la regola che chi prepara somministra e firma",
  [["Chi","Giusto paziente",["almeno due identificatori;","allergie verificate prima della prima dose"],""],
   ["Cosa","Giusto farmaco e giusta dose",["giusta forma farmaceutica,","giusta preparazione"],""],
   ["Come","Giusta via, giusto orario",["via e orario previsti dalla prescrizione"],""],
   ["Dopo","Giusta registrazione, giusto monitoraggio",["e diritto al rifiuto della persona"],""]
  ].map((r,i)=>{const y=6+i*60;return FT.box(8,y,70,50,r[0],"","").replace('class="fbx"','class="eyrow"')+FT.box(86,y,346,50,r[1],r[2],r[3])}).join("")
  +FT.box(8,246,424,52,"Alto livello di attenzione: doppio controllo indipendente",["insulina, eparina, oppioidi, KCl, chemioterapici"],"warn")
  +FT.box(8,306,424,52,"Chi prepara somministra e firma",["non preparare in anticipo farmaci per i turni successivi"],"ok"))},
{id:"interazioni-esempi",t:"Interazioni: chi altera l'effetto di chi",c:"Alcuni farmaci e alimenti cambiano l'effetto di altri: con il warfarin, alcuni antibiotici e amiodarone fanno salire l'INR e i FANS aumentano il rischio di sanguinamento. Più farmaci si assumono, più cresce il rischio, soprattutto negli anziani: per questo si usano criteri di appropriatezza e la riconciliazione.",
 enc:["interazioni","anticoagulanti"],gl:["INR"],st:/interazion|politerapia|warfarin|riconcili/i,
 svg:FT.svg(440,372,"Tre fonti di interazione (FANS, alcuni antibiotici, amiodarone) aumentano il rischio per chi assume warfarin: antibiotici e amiodarone alzano l'INR, i FANS aumentano il sanguinamento; altri esempi: succo di pompelmo e iperico; la polifarmacoterapia aumenta il rischio e si contrasta con criteri di Beers, STOPP/START e riconciliazione",
  FT.text(8,14,"Con il warfarin il rischio aumenta se si associa",{b:true})
  +FT.box(8,24,136,44,"FANS","","")+FT.box(152,24,136,44,"Alcuni antibiotici","","")+FT.box(296,24,136,44,"Amiodarone","","")
  +FT.elbow([[76,68],[76,84],[160,84],[160,98]])+FT.arrow(220,68,220,98)+FT.elbow([[364,68],[364,84],[280,84],[280,98]])
  +FT.box(110,98,220,50,"Warfarin: più rischio",["INR e sanguinamento da controllare"],"alarm")
  +FT.text(8,172,"Altri esempi",{b:true})
  +FT.box(8,180,212,58,"Succo di pompelmo",["inibisce il CYP3A4:","interagisce con alcuni farmaci"],"")
  +FT.box(228,180,204,58,"Iperico",["interagisce con","molti farmaci"],"")
  +FT.box(8,248,424,56,"Polifarmacoterapia: 5 o più farmaci",["più farmaci, più rischio di interazioni, soprattutto negli anziani"],"warn")
  +FT.box(8,312,424,52,"Per ridurre il rischio",["Criteri di Beers e STOPP/START · riconciliazione farmacologica"],"ok"))},
{id:"antidoti-coppie",t:"Tossico e antidoto: le coppie da ricordare",c:"Per ogni sostanza o farmaco il suo antidoto, raggruppati per tipo di problema. Il naloxone ha un effetto più breve di molti oppioidi: si osserva la persona, perché la depressione respiratoria può ripresentarsi.",
 enc:["antidoti","oppioidi","anticoagulanti"],gl:[],st:/antidot|intossicaz|naloxone|protamina/i,
 svg:(()=>{
  const G=[["Sedativi",[["Oppioidi",["naloxone"]],["Benzodiazepine",["flumazenil"]]]],
   ["Anticoagulanti",[["Eparina",["protamina solfato"]],["Warfarin",["vitamina K","complesso protrombinico"]],["Dabigatran",["idarucizumab"]]]],
   ["Cuore",[["Digossina",["frammenti Fab","antidigossina"]]]],
   ["Intossicazioni e metabolismo",[["Paracetamolo",["N-acetilcisteina"]],["Organofosfati",["atropina, pralidossima"]],["Monossido di carbonio",["ossigeno al 100%"],["anche iperbarico"]],["Ipoglicemia da insulina",["glucosio, glucagone"]],["Metanolo, glicole etilenico",["fomepizolo (o etanolo)"]],["Cianuro",["idrossocobalamina"]]]]];
  let y=6,o="";
  G.forEach(g=>{o+=FT.text(8,y+11,g[0],{b:true});y+=18;
   g[1].forEach(r=>{const h=(r[1].length>1||r[2])?38:26;
    o+=FT.box(8,y,200,h,r[0],"","").replace('class="fbx"','class="eyrow"')+FT.arrow(212,y+h/2,244,y+h/2,{h:6})+FT.box(248,y,184,h,r[1],r[2]||"","");y+=h+4});y+=4});
  o+=FT.text(8,y+10,["Naloxone: effetto più breve di molti oppioidi,","possibile ripresa della depressione respiratoria."],{sm:true});
  return FT.svg(440,y+40,"Coppie di tossico o farmaco e relativo antidoto, in quattro gruppi: sedativi, anticoagulanti, cuore, intossicazioni e metabolismo",o)})()},
/* lotto: area-critica */
{id:"glasgow-scala",t:"Glasgow Coma Scale: tre risposte, un totale",c:"Si valutano separatamente occhi (E), parola (V) e movimento (M) e si sommano: da 3 a 15, con 8 o meno che indica coma. Si riportano sempre i tre componenti, non solo il totale.",
 enc:["glasgow"],gl:["Glasgow Coma Scale","GCS"],st:/glasgow|gcs|coscienza|coma|neurolog/i,
 svg:(()=>{
  const X=[36,168,300],W=128,y0=34,rh=30,cols=[["Occhi (E)",{4:"spontanea",3:"alla voce",2:"al dolore",1:"nessuna"}],["Verbale (V)",{5:"orientata",4:"confusa",3:"parole inappropriate",2:"suoni incomprensibili",1:"nessuna"}],["Motoria (M)",{6:"esegue ordini",5:"localizza il dolore",4:"retrae",3:["flessione anomala","(decorticazione)"],2:["estensione","(decerebrazione)"],1:"nessuna"}]];
  let s="";
  cols.forEach((c,i)=>{s+=FT.box(X[i],8,W,24,c[0],null,"").replace('class="fbx"','class="eyrow"')});
  for(let n=6;n>=1;n--){const y=y0+(6-n)*(rh+2);
   s+=FT.text(26,y+rh/2+4,String(n),{a:"end",b:true});
   cols.forEach((c,i)=>{const v=c[1][n];if(v===undefined)return;
    const two=Array.isArray(v),k=(i===2&&(n===3||n===2))?"warn":(n===1?"alarm":"");
    s+=`<rect class="fbx${k?" k-"+k:""}" x="${X[i]}" y="${y}" width="${W}" height="${rh}" rx="2"/>`+FT.text(X[i]+W/2,two?y+rh/2-2:y+rh/2+4,v,{a:"middle",sm:true});
   });
  }
  s+=FT.box(8,236,424,62,"Totale = E + V + M: da 3 a 15, ≤ 8 coma",["Si riportano sempre i tre componenti (es. E3 V4 M6)","Nel paziente intubato la V si annota come T"],"warn");
  return FT.svg(440,306,"Tabella della Glasgow Coma Scale: apertura degli occhi da 4 a 1, risposta verbale da 5 a 1, risposta motoria da 6 a 1, totale da 3 a 15",s);
 })()},
{id:"triage-5-codici",t:"Triage a 5 codici: colore, urgenza e attesa massima",c:"I codici italiani (Accordo Stato-Regioni 2019) vanno da 1, rosso, a 5, bianco: più il numero sale, più l'attesa massima raccomandata si allunga. Il codice non è definitivo e chi attende va rivalutato.",
 enc:["tri-livelli"],gl:["Triage"],st:/triage|codic|pronto soccorso/i,
 svg:(()=>{
  const rows=[["1","#c62828","#fff","Emergenza · accesso immediato","Funzioni vitali compromesse o a rischio immediato"],
   ["2","#e65100","#fff","Urgenza · entro 15 minuti","Rischio di compromissione delle funzioni vitali o dolore severo"],
   ["3","#0277bd","#fff","Urgenza differibile · entro 60 minuti","Stabile ma con sofferenza o rischio evolutivo, più risorse"],
   ["4","#2e7d32","#fff","Urgenza minore · entro 120 minuti","Stabile, senza rischio evolutivo; in genere una sola risorsa"],
   ["5","#ffffff","#222","Non urgenza · entro 240 minuti","Problema non urgente o di minima rilevanza clinica"]];
  let s="";
  rows.forEach((r,i)=>{const y=8+i*48;
   s+=`<rect x="8" y="${y}" width="44" height="44" rx="2" style="fill:${r[1]};stroke:color-mix(in srgb,var(--ink) 30%,var(--paper));stroke-width:1"/><text x="30" y="${y+30}" text-anchor="middle" style="fill:${r[2]};font-size:20px;font-weight:600;font-family:var(--f-body)">${r[0]}</text>`
   +`<rect class="fbx" x="58" y="${y}" width="374" height="44" rx="2"/>`+FT.text(70,y+19,r[3],{b:true})+FT.text(70,y+34,r[4],{sm:true});
  });
  s+=FT.box(8,254,424,50,"Il codice non è definitivo",["I tempi sono massimi di attesa raccomandati, non obiettivi.","Chi attende va rivalutato: il codice cambia se cambiano le condizioni."],"info");
  return FT.svg(440,312,"Cinque riquadri colorati con i codici di triage: 1 rosso accesso immediato, 2 arancione entro 15 minuti, 3 azzurro entro 60, 4 verde entro 120, 5 bianco entro 240",s);
 })()},
{id:"sepsi-percorso",t:"Sepsi: dallo screening al bundle della prima ora",c:"Il qSOFA (2 criteri su 3) segnala un rischio maggiore di esito sfavorevole ma non basta da solo come screening; il bundle raggruppa gli interventi da fare insieme; lo shock settico è definito da vasopressori e lattati nonostante i liquidi. Il NEWS2 è spesso preferito al qSOFA come allerta.",
 enc:["sepsi","bundle"],gl:["qSOFA","Lattati","NEWS2"],st:/sepsi|settic|qsofa|bundle/i,
 svg:(()=>{
  let s=`<rect class="fbx" x="8" y="8" width="424" height="80" rx="2"/>`+FT.text(220,26,"Screening qSOFA: 2 criteri su 3 = rischio elevato",{a:"middle",b:true});
  [["Frequenza","respiratoria ≥ 22"],["Alterazione","mentale"],["Pressione sistolica","≤ 100 mmHg"]].forEach((c,i)=>{s+=FT.box(16+i*138,36,132,44,c,null,"warn")});
  s+=FT.arrow(220,88,220,106);
  s+=`<rect class="fbx" x="8" y="106" width="424" height="166" rx="2"/>`+FT.text(220,124,"Bundle della prima ora",{a:"middle",b:true});
  ["Lattati","Emocolture prima degli antibiotici","Antibiotici ad ampio spettro","30 ml/kg di cristalloidi se ipotensione o lattati ≥ 4","Vasopressori (noradrenalina) se l'ipotensione persiste"].forEach((t,i)=>{
   const y=132+i*27;s+=`<rect class="eyrow" x="16" y="${y}" width="408" height="23" rx="2"/>`+FT.text(28,y+16,t);});
  s+=FT.arrow(220,272,220,290);
  s+=FT.box(8,290,424,58,"Shock settico",["Vasopressori per PAM ≥ 65 mmHg e lattati > 2 mmol/L","nonostante liquidi adeguati"],"alarm");
  s+=FT.text(8,366,"Il NEWS2 è spesso preferito al qSOFA come strumento di allerta.",{sm:true});
  return FT.svg(440,376,"Percorso della sepsi: screening con i tre criteri del qSOFA, bundle della prima ora in cinque punti, shock settico con vasopressori e lattati",s);
 })()},
{id:"anafilassi-algoritmo",t:"Anafilassi: l'adrenalina viene per prima",c:"Dopo i segni si chiama subito aiuto (118/emergenza) e compare l'adrenalina intramuscolo, secondo protocollo o prescrizione; ossigeno, liquidi e posizione la affiancano. Antistaminici e cortisonici sono di seconda linea e il paziente resta in osservazione per la reazione bifasica.",
 enc:["anafilassi"],gl:[],st:/anafilass|allergi|adrenalina/i,
 svg:FT.svg(440,286,"Algoritmo dell'anafilassi: segni, adrenalina intramuscolo ripetibile dopo 5 minuti, ossigeno liquidi e posizione, poi seconda linea e osservazione",
  FT.box(8,8,424,52,"Segni dopo l'esposizione",["Orticaria, angioedema, broncospasmo, stridore, ipotensione,","sintomi gastrointestinali"],"info")
  +FT.arrow(220,60,220,76)
  +FT.box(8,76,250,62,"Adrenalina intramuscolo",["faccia antero-laterale della coscia","0,5 mg nell'adulto (0,5 ml di 1 mg/ml)"],"alarm")
  +FT.arrow(258,107,282,107)
  +FT.box(282,76,150,62,["Ripetibile","dopo 5 minuti"],null,"")
  +FT.arrow(58,138,58,154)+FT.arrow(162,138,162,154)+FT.arrow(240,138,240,154)
  +FT.box(8,154,100,58,"Ossigeno",null,"")+FT.box(112,154,100,58,"Liquidi",null,"")
  +FT.box(216,154,216,58,"Posizione",["supina con gambe sollevate","(seduta se difficoltà respiratoria)"],"")
  +FT.arrow(214,212,214,228)
  +FT.box(8,228,424,50,"Poi: seconda linea e osservazione",["Antistaminici e cortisonici sono di seconda linea;","osservazione per il rischio di reazione bifasica"],""))},
{id:"parametri-news2",t:"Parametri vitali: valori normali e fasce NEWS2",c:"Il NEWS2 combina sette parametri in un punteggio che dice quanto è urgente la risposta. La frequenza respiratoria è tra i segni più sensibili di peggioramento e spesso trascurata.",
 enc:["parametri-vitali"],gl:["NEWS2"],st:/parametri|news2|vitali/i,
 svg:(()=>{
  const R=[["Frequenza cardiaca",["60-100 battiti/min"],26],["Frequenza respiratoria",["12-20 atti/min"],26],["Pressione arteriosa",["ottimale < 120/80 mmHg","ipertensione ≥ 140/90"],40],["SpO₂",["94-98%","88-92% se prescritto (ipercapnia)"],40],["Temperatura",["36-37,5 °C (ascellare)"],26]];
  let s="",y=8;
  R.forEach(r=>{s+=FT.text(8,y+r[2]/2+4,r[0],{b:true})+`<rect class="fbx k-ok" x="190" y="${y}" width="242" height="${r[2]}" rx="2"/>`+FT.text(311,r[1].length>1?y+r[2]/2-2:y+r[2]/2+4,r[1],{a:"middle",sm:true});y+=r[2]+4});
  s+=FT.box(8,192,424,56,"NEWS2 combina sette parametri",["frequenza respiratoria, SpO₂, ossigeno sì/no, pressione","sistolica, frequenza cardiaca, coscienza (ACVPU), temperatura"],"");
  s+=FT.arrow(220,248,220,268);
  s+=FT.box(8,268,136,84,"0-4",["rischio basso","(salvo 3 in un parametro)"],"ok")+FT.box(152,268,136,84,"5-6",["oppure 3 in un","singolo parametro","medio: valutazione","urgente"],"warn")+FT.box(296,268,136,84,"≥ 7",["alto: risposta di","emergenza"],"alarm");
  s+=FT.box(8,360,424,46,"La frequenza respiratoria","è tra i segni più sensibili di peggioramento e spesso trascurata","info");
  return FT.svg(440,414,"Valori normali dei parametri vitali nell'adulto, i sette parametri del NEWS2 e le tre fasce di punteggio: 0-4 basso, 5-6 medio, 7 o più alto",s);
 })()},
/* lotto: anatomia */
{id:"endocrino-assi",t:"Asse ipotalamo-ipofisi-ghiandole e feedback",c:"L'ipotalamo comanda l'ipofisi, e l'ipofisi comanda con i suoi ormoni tiroide e corticale del surrene. L'ormone prodotto dalla ghiandola periferica, quando è in eccesso, frena a monte la propria produzione (feedback negativo). Paratiroidi, midollare del surrene e pancreas completano il quadro.",
 enc:["sistema-endocrino"],gl:[],st:/endocrin|ormon|tiroid|ipofis/i,
 svg:FT.svg(440,392,"Schema dell'asse ipotalamo, ipofisi, tiroide e corticale del surrene con feedback negativo, e delle altre ghiandole: paratiroidi, midollare del surrene, pancreas",
  FT.box(120,8,200,30,"Ipotalamo","","info")
  +FT.arrow(220,38,220,60)
  +FT.box(70,60,300,66,"Ipofisi",["TSH · ACTH · GH · prolattina","ADH · ossitocina (neuroipofisi)"],"info")
  +FT.arrow(110,126,110,168)+FT.text(118,152,"TSH",{sm:true})
  +FT.arrow(330,126,330,168)+FT.text(322,152,"ACTH",{sm:true,a:"end"})
  +FT.box(20,168,180,56,"Tiroide","T3 e T4: metabolismo","")
  +FT.box(240,168,180,56,"Surrene corticale","cortisolo (ACTH), aldosterone","")
  +FT.elbow([[20,196],[10,196],[10,23],[120,23]],{dash:true})
  +FT.elbow([[420,196],[432,196],[432,23],[320,23]],{dash:true})
  +FT.text(20,254,"Altre ghiandole",{b:true})
  +FT.box(20,264,130,70,"Paratiroidi",["paratormone:","regola il calcio"],"")
  +FT.box(155,264,130,70,["Surrene","midollare"],["adrenalina,","noradrenalina"],"")
  +FT.box(290,264,130,70,"Pancreas",["insulina abbassa","glucagone alza","la glicemia"],"")
  +`<path class="fl dash" d="M20 366H44"/>`+FT.text(52,370,"feedback negativo: l'eccesso di ormone inibisce la sua produzione",{sm:true}))},
{id:"glicolisi-passi",t:"Glicolisi: investimento e recupero di ATP",c:"Nel citoplasma il glucosio spende 2 ATP (investimento), si scinde in due molecole a 3 atomi di carbonio e queste rendono 4 ATP e 2 NADH (recupero): netto 2 ATP, 2 NADH, 2 piruvato. Tre passaggi irreversibili e regolati, con la PFK-1 come controllo principale. Il destino del piruvato dipende dall'ossigeno.",
 enc:["bc-glicolisi"],gl:[],st:/glicol|glucosio|metabol|biochim/i,
 svg:FT.svg(440,448,"Passi della glicolisi dal glucosio al piruvato con gli enzimi regolati, la fase di investimento di 2 ATP e di recupero di 4 ATP e 2 NADH, e il destino del piruvato con o senza ossigeno",
  `<rect class="eyrow" x="6" y="6" width="428" height="268" rx="2"/><rect class="eyrow" x="6" y="278" width="428" height="72" rx="2"/>`
  +FT.text(246,24,["Investimento (passi 1-5)","spende 2 ATP"],{b:false,sm:true})
  +FT.box(30,14,200,30,"Glucosio","","")
  +FT.arrow(130,44,130,70)+FT.text(246,56,["esochinasi: −1 ATP"],{sm:true})
  +FT.box(30,70,200,30,"Glucosio-6-fosfato","","")
  +FT.arrow(130,100,130,126)
  +FT.box(30,126,200,30,"Fruttosio-6-fosfato","","")
  +FT.arrow(130,156,130,182)+FT.text(246,168,["PFK-1: −1 ATP","(punto di controllo)"],{sm:true,lh:12.5}).replace('y="168"','y="164"')
  +FT.box(30,182,200,30,"Fruttosio-1,6-bisfosfato","","")
  +FT.arrow(130,212,130,238)+FT.text(246,228,"si scinde in due triosi fosfato",{sm:true})
  +FT.box(30,238,200,30,"2 Gliceraldeide-3-fosfato","","")
  +FT.arrow(130,268,130,312)+FT.text(246,293,["Recupero (passi 6-10)","due molecole: in totale","+4 ATP, +2 NADH","ultimo: piruvato chinasi","Netto: 2 ATP, 2 NADH"],{sm:true})
  +FT.box(30,312,200,30,"2 Piruvato","","info")
  +FT.arrow(120,342,120,368)+FT.elbow([[200,342],[200,356],[322,356],[322,368]])
  +FT.box(20,368,200,44,"Con ossigeno","acetil-CoA nei mitocondri","")
  +FT.box(230,368,190,44,"Senza ossigeno","lattato: riossida il NADH","warn")
  +FT.text(220,432,"Sede: citoplasma · non serve ossigeno",{sm:true,a:"middle"}))},
{id:"krebs-ciclo",t:"Ciclo di Krebs: otto intermedi, tre NADH",c:"L'acetil-CoA (2 C) si lega all'ossalacetato (4 C) e forma citrato (6 C). Girando il ciclo si perdono due CO2 e si raccolgono, per ogni acetil-CoA, 3 NADH, 1 FADH2 e 1 GTP. L'ATP si ricava soprattutto dalla catena respiratoria, che riossida NADH e FADH2: senza ossigeno il ciclo si ferma.",
 enc:["bc-krebs"],gl:[],st:/krebs|ciclo|mitocond|biochim|metabol/i,
 svg:(()=>{
  const N=[["Citrato (6 C)",220,85,100],["Isocitrato",350,123,88],["α-chetoglutarato",370,215,124],["Succinil-CoA",326,307,100],["Succinato",220,345,86],["Fumarato",114,307,86],["Malato",70,215,76],["Ossalacetato (4 C)",90,123,130]];
  const H=13,edge=(a,b)=>{const dx=b[1]-a[1],dy=b[2]-a[2],hw=a[3]/2+4,hh=H+4,t=Math.min(hw/Math.abs(dx||1e-9),hh/Math.abs(dy||1e-9));return [a[1]+dx*t,a[2]+dy*t]};
  let s="";
  N.forEach((n,i)=>{s+=`<rect class="fbx" x="${n[1]-n[3]/2}" y="${n[2]-H}" width="${n[3]}" height="${2*H}" rx="2"/>`+FT.text(n[1],n[2]+4.5,n[0],{a:"middle",b:true})});
  N.forEach((n,i)=>{const m=N[(i+1)%8];const p=edge(n,m),q=edge(m,n);s+=FT.arrow(p[0],p[1],q[0],q[1])});
  s+=FT.box(20,10,110,26,"Acetil-CoA (2 C)","","info")+FT.elbow([[130,23],[220,23],[220,70]])+FT.text(228,48,"citrato sintasi",{sm:true});
  s+=FT.text(362,164,["NADH","+ CO2"],{sm:true})+FT.text(362,262,["NADH","+ CO2"],{sm:true});
  s+=FT.text(282,343,["GTP"],{sm:true});
  s+=FT.text(168,342,["FADH2","(complesso II)"],{sm:true,a:"end"});
  s+=FT.text(58,172,"NADH",{sm:true,a:"end"});
  s+=FT.text(220,198,"Per ogni acetil-CoA",{a:"middle",b:true})+FT.text(220,214,"3 NADH · 1 FADH2",{a:"middle",sm:true})+FT.text(220,227,"1 GTP · 2 CO2",{a:"middle",sm:true})+FT.text(220,240,"circa 10 ATP",{a:"middle",sm:true})+FT.text(220,253,"matrice mitocondriale",{a:"middle",sm:true});
  s+=FT.text(220,404,"Senza ossigeno NADH e FADH2 non si riossidano:",{sm:true,a:"middle"})+FT.text(220,417,"il ciclo si ferma e il lattato sale",{sm:true,a:"middle"});
  return FT.svg(440,428,"Ciclo di Krebs: acetil-CoA entra come citrato e il ciclo attraversa isocitrato, alfa-chetoglutarato, succinil-CoA, succinato, fumarato, malato e ossalacetato, producendo NADH, FADH2, GTP e CO2",s)})()},
{id:"urea-ciclo",t:"Ciclo dell'urea: dove avviene ogni passo",c:"Il fegato trasforma l'ammoniaca in urea: i primi due passi sono nel mitocondrio (CPS I e OTC), gli altri nel citosol. L'aspartato dà il secondo azoto, il fumarato va al ciclo di Krebs e l'ornitina rientra nel mitocondrio. La CPS I è il passo limitante e serve N-acetilglutammato.",
 enc:["bc-ciclo-urea"],gl:["Ciclo dell'urea"],st:/urea|ammoni|encefalopatia|epatic|biochim/i,
 svg:FT.svg(440,456,"Ciclo dell'urea: nel mitocondrio ammoniaca e CO2 formano carbamoil-fosfato e poi citrullina, che passa nel citosol dove, con aspartato, diventa argininosuccinato, arginina e infine urea con rilascio di ornitina che rientra nel mitocondrio",
  `<rect class="eyrow" x="6" y="24" width="220" height="268" rx="2"/>`+FT.text(18,42,"Mitocondrio",{b:true})+FT.text(430,42,"Citosol",{b:true,a:"end"})
  +FT.box(40,54,120,32,"NH3 + CO2","","")
  +FT.arrow(100,86,100,132)+FT.text(112,102,["CPS I: 2 ATP","attivata da","N-acetilglutammato"],{sm:true,lh:12})
  +FT.box(30,132,140,32,"Carbamoil-fosfato","","")
  +FT.arrow(100,164,100,214)+FT.text(112,182,"OTC",{sm:true})
  +FT.box(40,214,120,32,"Citrullina","","")
  +FT.arrow(100,246,100,348)+FT.text(112,314,["argininosuccinato","sintetasi: + aspartato,","1 ATP"],{sm:true,lh:12})
  +FT.box(33,348,134,32,"Argininosuccinato","","")
  +FT.arrow(167,364,280,364)+FT.text(224,398,["liasi: libera fumarato","(va nel ciclo di Krebs)"],{sm:true,a:"middle"})
  +FT.box(280,348,100,32,"Arginina","","")
  +FT.arrow(330,348,330,222)+FT.text(338,284,["arginasi:","arginina →","urea + ornitina"],{sm:true,lh:12})
  +FT.box(265,190,130,32,"Urea + ornitina","","info")
  +FT.arrow(265,206,104,206)+FT.text(170,224,"ornitina",{sm:true})
  +FT.arrow(330,190,330,164)+FT.text(330,148,["urea eliminata","dal rene"],{sm:true,a:"middle",lh:12})
  +FT.text(220,430,"Un'urea contiene due azoti: uno dall'ammoniaca, uno dall'aspartato",{sm:true,a:"middle"})
  +FT.text(220,444,"Costo: 3 ATP (4 legami ad alta energia) per urea",{sm:true,a:"middle"}))},
{id:"chetogenesi-percorso",t:"Chetogenesi: dal fegato ai tessuti che usano i chetoni",c:"Nei mitocondri del fegato l'acetil-CoA in eccesso diventa acetoacetato, poi beta-idrossibutirrato o acetone. Cervello, cuore e muscolo bruciano i chetoni, il fegato no. Glucagone e digiuno la attivano, l'insulina la frena: senza insulina la produzione supera l'uso e si arriva alla chetoacidosi.",
 enc:["bc-chetogenesi"],gl:[],st:/chet|digiuno|diabet|biochim|metabol/i,
 svg:FT.svg(440,458,"Via della chetogenesi nei mitocondri del fegato: acetil-CoA, acetoacetil-CoA, HMG-CoA, acetoacetato, beta-idrossibutirrato e acetone; i chetoni sono usati da cervello, cuore e muscolo ma non dal fegato",
  `<rect class="eyrow" x="6" y="22" width="298" height="322" rx="2"/>`+FT.text(200,42,"Mitocondri epatici",{sm:true})
  +FT.box(20,40,170,30,"Acetil-CoA","","")+FT.arrow(105,70,105,100)
  +FT.box(20,100,170,30,"Acetoacetil-CoA","","")+FT.arrow(105,130,105,160)+FT.text(200,141,["HMG-CoA sintasi","mitocondriale","(+ acetil-CoA)"],{sm:true,lh:12})
  +FT.box(20,160,170,30,"HMG-CoA","","")+FT.arrow(105,190,105,220)+FT.text(200,205,["liberato:","acetil-CoA"],{sm:true,lh:12})
  +FT.box(20,220,170,30,"Acetoacetato","","")
  +FT.arrow(190,235,220,235)+FT.box(220,220,76,30,"Acetone","","")
  +FT.text(258,266,["spontaneo,","eliminato","col respiro"],{sm:true,a:"middle",lh:12})
  +FT.arrow(105,250,105,290)+FT.box(20,290,170,40,"Beta-idrossibutirrato",["il più abbondante nel sangue"],"")
  +FT.arrow(190,310,312,310)
  +FT.box(312,278,122,64,["Cervello,","cuore, muscolo"],"usano i chetoni","info")
  +FT.box(312,40,122,54,"Attivata da",["glucagone,","digiuno"],"")
  +FT.box(312,106,122,54,"Inibita da","insulina","")
  +FT.box(12,360,416,36,"Il fegato non può usare i chetoni","manca la succinil-CoA transferasi","")
  +FT.box(12,404,416,48,"Chetoacidosi",["senza insulina la produzione supera l'uso:","glicemia alta e bicarbonati bassi"],"alarm"))},
/* lotto: eco-esami */
{id:"eco-fast-finestre",t:"eFAST: le cinque finestre in cui appoggiare la sonda",c:"Si cerca liquido libero (striscia anecogena nelle zone declivi) in tre finestre addominali e in quella pericardica, più il torace anteriore per lo scivolamento pleurico. Si parte di solito da Morison o dal pericardio, secondo il protocollo locale. Disegno schematico, non in scala.",
 enc:["eco-fast"],gl:[],st:/efast|fast|ecograf|traum/i,
 svg:FT.svg(440,354,"Sagoma del tronco con i cinque punti di appoggio della sonda numerati: spazio di Morison, spleno-renale, pelvica, sottoxifoidea e torace anteriore, con legenda e nota sul liquido libero",
  (FT.text(8,11,"destra del paziente",{sm:true})+FT.text(200,11,"sinistra",{a:"end",sm:true})
  +`<path class="fbx" d="M42 30Q105 16 168 30L186 68L178 284H32L24 68Z"/>`
  +`<ellipse class="fbx" cx="62" cy="158" rx="36" ry="22"/>`+FT.text(62,162,"fegato",{a:"middle",sm:true})
  +`<ellipse class="fbx" cx="148" cy="150" rx="16" ry="22"/>`+FT.text(148,154,"milza",{a:"middle",sm:true})
  +`<ellipse class="fbx" cx="108" cy="92" rx="22" ry="16"/>`+FT.text(108,96,"cuore",{a:"middle",sm:true})
  +`<ellipse class="fbx" cx="105" cy="254" rx="24" ry="14"/>`+FT.text(105,258,"vescica",{a:"middle",sm:true})
  +FT.dot(50,198,"1",{r:11})+FT.dot(152,194,"2",{r:11})+FT.dot(105,228,"3",{r:11})+FT.dot(108,128,"4",{r:11})+FT.dot(60,60,"5",{r:11})+FT.dot(156,60,"5",{r:11})
  +[["1","Spazio di Morison",["tra fegato e rene destro:","il punto da guardare per primo"]],
    ["2","Finestra spleno-renale",["tra milza e rene sinistro"]],
    ["3","Finestra pelvica",["dietro la vescica (cavo del","Douglas nella donna)"]],
    ["4","Finestra sottoxifoidea",["versamento pericardico"]],
    ["5","Torace anteriore",["scivolamento pleurico:","pneumotorace"]]
  ].map((r,k)=>{const y=22+k*54;return FT.dot(232,y+11,r[0],{r:11})+FT.text(252,y+15,r[1],{b:true})+FT.text(252,y+29,r[2],{sm:true})}).join("")
  +FT.box(8,294,424,52,"Liquido libero: striscia anecogena nelle zone declivi",["Positiva in un paziente instabile: di solito sala operatoria.","Negativa: non esclude lesioni, si ripete."],"info")).replace(/class="fbx k-info" cx=/g,'class="fbx" cx='))},
{id:"eco-polmone-segni",t:"Polmone: il modo M e i segni da riconoscere",c:"In modo M il polmone normale ha l'aspetto della «riva del mare» (righe sopra la pleura, granulare sotto); nel pneumotorace le righe continuano anche sotto la pleura («codice a barre»). Consolidamento e versamento si riconoscono dall'aspetto del polmone e dalla raccolta anecogena sopra il diaframma. La linea chiara è la pleura. Disegni schematici.",
 enc:["eco-polmone"],gl:[],st:/ecograf|polmon|pleur|pneumotorace/i,
 svg:(()=>{
  const mm=(x,y,pn)=>{let s=`<rect class="scr" x="${x}" y="${y}" width="208" height="96"/>`;
   [12,24,36].forEach(d=>{s+=`<path class="egr" d="M${x} ${y+d}H${x+208}"/>`});
   s+=`<path class="ecs" d="M${x} ${y+46}H${x+208}" style="stroke-width:3"/>`;
   [58,67,76,85].forEach((d,i)=>{s+=pn?`<path class="egr" d="M${x} ${y+d}H${x+208}"/>`:`<path class="egr" d="M${x} ${y+d}H${x+208}" style="stroke-dasharray:1.5 2.5;stroke-dashoffset:${i*1.3};stroke-width:2.2"/>`});
   return s};
  return FT.svg(440,382,"Due tracciati in modo M, riva del mare nel polmone normale e codice a barre nel pneumotorace, poi schemi di consolidamento con broncogramma aereo e di versamento sopra il diaframma, e nota sulle linee B",
   mm(8,8,false)+mm(224,8,true)
   +FT.text(8,122,"Normale: «riva del mare»",{b:true})+FT.text(8,136,["righe orizzontali sopra la pleura,","aspetto granulare sotto"],{sm:true})
   +FT.text(224,122,"Pneumotorace: «codice a barre»",{b:true})+FT.text(224,136,["assenza di scivolamento e di","linee B; il «punto polmone»","lo conferma"],{sm:true})
   +`<rect class="tis" x="8" y="176" width="208" height="84"/><path class="ecs" d="M8 196H216" style="stroke-width:3"/><rect class="ecl" x="8" y="200" width="208" height="60"/><path class="ecs" d="M40 208L70 232L110 240M70 232L82 252M130 206L150 230L196 236M150 230L158 254" style="stroke-width:1.6"/>`
   +`<rect class="tis" x="224" y="176" width="208" height="84"/><path class="ecs" d="M224 196H432" style="stroke-width:3"/><rect class="scr" x="224" y="200" width="208" height="42"/><path class="ecl" d="M224 242Q328 222 432 242V260H224Z"/><path class="ecs" d="M224 242Q328 222 432 242" style="stroke-width:3"/>`
   +FT.text(8,278,"Consolidamento",{b:true})+FT.text(8,292,["polmone simile al fegato","(epatizzazione), a volte con","broncogramma aereo"],{sm:true})
   +FT.text(224,278,"Versamento",{b:true})+FT.text(224,292,["raccolta anecogena sopra il","diaframma; la colonna si vede","anche sopra il diaframma"],{sm:true})
   +FT.box(8,332,424,44,"Linee B: 3 o più per scansione = zona positiva","≥ 2 zone per lato, bilaterali: sindrome interstiziale (edema, polmonite, ARDS)","info"));
  })()},
{id:"eco-accessi-assi",t:"Accessi ecoguidati: vena o arteria, asse corto o lungo",c:"Prima di pungere si distingue la vena (ovale, si schiaccia) dall'arteria (rotonda, pulsante, non si schiaccia). Poi si sceglie l'asse: in asse corto il vaso è un cerchio e dell'ago si vede una sezione, in asse lungo si vede tutto l'ago. Schermi schematici.",
 enc:["eco-accessi"],gl:[],st:/accessi|ecograf|vene|vasi|venos/i,
 svg:(()=>{
  const sc=(x,y,w,h)=>`<rect class="tis" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const chev=(cx,y)=>`<path class="ecs" d="M${cx-7} ${y+3}L${cx} ${y+10}L${cx+7} ${y+3}" style="stroke-width:2"/>`;
  const ves=(cx,cy,rx,ry,sw)=>`<ellipse class="scr" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="stroke:#e8eef0;stroke-width:${sw}"/>`;
  return FT.svg(440,442,"Quattro schermi ecografici: vena ovale che si schiaccia con la sonda e arteria rotonda che non si schiaccia; poi schermo in asse corto con vaso circolare e punta dell'ago come punto, e schermo in asse lungo con ago come linea obliqua; riquadri sulla tecnica dinamica della punta e sulla parete posteriore",
   FT.text(112,16,"Vena",{a:"middle",b:true})+FT.text(328,16,"Arteria",{a:"middle",b:true})
   +sc(8,24,100,70)+ves(58,59,24,14,1)+sc(116,24,100,70)+ves(166,59,24,2,1)+chev(166,24)
   +sc(224,24,100,70)+ves(274,59,15,15,3)+sc(332,24,100,70)+ves(382,59,15,15,3)+chev(382,24)
   +[58,166,274,382].map((cx,i)=>FT.text(cx,108,i%2?"premuta":"a riposo",{a:"middle",sm:true})).join("")
   +FT.text(8,128,["ovale, parete sottile, si schiaccia","con lieve pressione, non pulsa"],{sm:true})
   +FT.text(224,128,["rotonda, parete spessa, pulsante,","non si schiaccia"],{sm:true})
   +sc(8,168,208,92)+ves(112,218,18,18,1)+`<circle class="ec" cx="112" cy="186" r="3"/>`
   +sc(224,168,208,92)+`<rect class="scr" x="224" y="206" width="208" height="28" style="stroke:#e8eef0;stroke-width:1"/><path class="ecs" d="M250 176L318 220" style="stroke-width:2.5"/>`
   +FT.text(8,278,"Asse corto (out-of-plane)",{b:true})+FT.text(8,292,["vaso come un cerchio; si vede solo","una sezione dell'ago: si segue la","punta a piccoli passi"],{sm:true})
   +FT.text(224,278,"Asse lungo (in-plane)",{b:true})+FT.text(224,292,["si vede tutto l'ago, ma è più","difficile mantenere il vaso","nel fascio"],{sm:true})
   +FT.box(8,332,424,54,"Posizionamento dinamico della punta",["sposta la sonda in avanti finché la punta scompare,","poi avanza l'ago finché ricompare, e così via"],"ok")
   +FT.box(8,394,424,42,"Punta sotto la vena: parete posteriore passata","ritira lentamente finché torna nel lume","warn"));
  })()},
{id:"eco-tvp-compressione",t:"Compressione: la vena normale si chiude, quella con trombo no",c:"Con una lieve pressione della sonda la vena normale si chiude del tutto; se non si comprime completamente, di solito contiene un trombo. Si comprime su due punti, inguine e cavo popliteo. Schermi schematici, in asse corto, con l'arteria rotonda accanto alla vena.",
 enc:["eco-tvp"],gl:[],st:/trombosi|tvp|trombo|ecograf|compression/i,
 svg:(()=>{
  const sc=(x,y,w,h)=>`<rect class="tis" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
  const chev=(cx,y)=>`<path class="ecs" d="M${cx-7} ${y+10}L${cx} ${y+17}L${cx+7} ${y+10}" style="stroke-width:2"/>`;
  const art=(x,ry)=>`<ellipse class="scr" cx="${x+30}" cy="76" rx="11" ry="${ry}" style="stroke:#e8eef0;stroke-width:3"/>`;
  const vein=(x,ry,th)=>`<ellipse class="${th?"ecl":"scr"}" cx="${x+68}" cy="76" rx="14" ry="${ry}" style="stroke:#e8eef0;stroke-width:1.2"/>`;
  return FT.svg(440,390,"Quattro schermi: vena normale a riposo e chiusa dalla compressione; vena con trombo che resta aperta anche comprimendo. Sotto, la gamba con i due punti di compressione, inguine e cavo popliteo, e tre riquadri su trombo recente, Doppler ed esame negativo",
   FT.text(112,18,"Vena normale",{a:"middle",b:true})+FT.text(328,18,"Vena con trombo",{a:"middle",b:true})
   +sc(8,32,100,84)+art(8,11)+vein(8,11,false)
   +sc(116,32,100,84)+art(116,9)+vein(116,1.5,false)+chev(166,32)
   +sc(224,32,100,84)+art(224,11)+vein(224,11,true)
   +sc(332,32,100,84)+art(332,9)+vein(332,11,true)+chev(382,32)
   +[58,166,274,382].map((cx,i)=>FT.text(cx,132,i%2?"con compressione":"a riposo",{a:"middle",sm:true})).join("")
   +FT.box(8,142,208,44,"Si chiude completamente","sotto una lieve pressione","ok")
   +FT.box(224,142,208,44,"Non si comprime","di solito la vena contiene un trombo","alarm")
   +FT.text(8,216,"Due punti di compressione",{b:true})
   +`<path class="fbx" d="M34 224L102 224Q100 270 94 296Q92 330 86 352H50Q44 330 42 296Q36 270 34 224Z"/>`
   +FT.dot(68,240,"1",{r:11})+FT.dot(68,300,"2",{r:11})
   +FT.text(112,244,"Inguine",{b:true})+FT.text(112,304,"Cavo popliteo",{b:true})
   +FT.box(224,204,208,62,"Trombo recente",["quasi anecogeno: si usa la","compressione, non l'aspetto"],"")
   +FT.box(224,272,208,52,"Al Doppler",["nessun flusso, e non aumenta","comprimendo il polpaccio"],"")
   +FT.box(224,330,208,52,"Esame negativo",["con alto sospetto clinico: si","ripete o si completa"],"warn"));
  })()},
{id:"es-coagulazione-vie",t:"PT e aPTT: quale via guardano e quali valori hanno",c:"Il PT vede la via estrinseca (VII) e la via comune; l'aPTT vede la via intrinseca e la comune. In terapia con warfarin si segue l'INR: bersaglio di solito 2-3, più alto per alcune protesi valvolari meccaniche. Barre indicative.",
 enc:["es-coagulazione"],gl:[],st:/coagul|inr|aptt|warfarin|anticoag/i,
 svg:(()=>{
  const X=v=>20+(v-0.5)*(400/3.5),bar=(y,a,b,k)=>`<rect class="fbx${k?" k-"+k:""}" x="${X(a)}" y="${y}" width="${X(b)-X(a)}" height="18" rx="2"/>`;
  return FT.svg(440,408,"Schema della coagulazione con via intrinseca (XII, XI, IX, VIII), via estrinseca (VII) e via comune (X, V, II, I); riquadri su che cosa vedono PT e aPTT; asse dell'INR con gli intervalli senza terapia, con warfarin e per alcune protesi valvolari meccaniche; aPTT in secondi",
   FT.text(8,20,"Via intrinseca",{b:true})
   +["XII","XI","IX","VIII"].map((n,i)=>FT.box(8+i*56,28,44,26,n,"","",{rx:2})).join("")
   +[0,1,2].map(i=>FT.arrow(52+i*56,41,64+i*56,41,{h:6})).join("")
   +FT.text(8,78,"Via estrinseca",{b:true})+FT.box(8,84,44,26,"VII","","info",{rx:2})
   +FT.text(242,22,"Via comune",{b:true})
   +["X","V","II","I"].map((n,i)=>FT.box(242+i*50,56,40,26,n,"","",{rx:2})).join("")
   +[0,1,2].map(i=>FT.arrow(282+i*50,69,292+i*50,69,{h:6})).join("")
   +FT.elbow([[220,41],[262,41],[262,56]],{h:6})+FT.elbow([[52,97],[262,97],[262,82]],{h:6})
   +FT.text(242,112,"II = protrombina · I = fibrinogeno",{sm:true})
   +FT.box(8,126,208,62,"PT (espresso come INR)",["via estrinseca (VII) e via","comune (X, V, II, I)"],"info")
   +FT.box(224,126,208,62,"aPTT",["via intrinseca (XII, XI, IX,","VIII) e via comune"],"")
   +FT.text(8,214,"INR: intervalli indicativi",{b:true})
   +bar(228,0.8,1.2,"ok")+FT.text(X(1.2)+6,241,"senza terapia (0,8-1,2)",{sm:true})
   +bar(258,2,3,"info")+FT.text(X(2)-6,271,"warfarin (2-3)",{a:"end",sm:true})
   +bar(288,2.5,3.5,"")+FT.text(X(2.5)-6,297,["alcune protesi valvolari","meccaniche (2,5-3,5)"],{a:"end",sm:true,lh:11})
   +`<path class="fl" d="M${X(0.5)} 322H${X(4)}"/>`+[1,2,3,4].map(v=>`<path class="fl" d="M${X(v)} 322v5"/>`+FT.text(X(v),340,String(v),{a:"middle",sm:true})).join("")
   +FT.box(8,350,424,50,"aPTT circa 25-35 secondi (o ratio 0,8-1,2)",["con eparina non frazionata di solito 1,5-2,5 volte","il valore di controllo, secondo protocollo"],""));
  })()},
{id:"es-sodio-potassio-intervalli",t:"Sodio, potassio e cloro: dove cade il valore normale",c:"Ogni riga ha una scala propria: la banda verde è l'intervallo normale, le zone ambra sono i valori bassi e alti. Per il potassio, sotto 2,5-3 o sopra 6 mmol/l serve il monitoraggio ECG continuo. Il sodio si corregge piano.",
 enc:["es-sodio-potassio"],gl:[],st:/sodio|potassio|elettrol|natriemia|kaliemia/i,
 svg:(()=>{
  const row=(y,nome,lo,hi,mn,mx,zl,zh,nl,nh)=>{const X=v=>24+(v-mn)/(mx-mn)*392,a=X(lo),b=X(hi);
   return FT.text(8,y,nome,{b:true})
   +`<rect class="fbx k-warn" x="24" y="${y+8}" width="392" height="22" rx="2"/><rect class="fbx k-ok" x="${a}" y="${y+8}" width="${b-a}" height="22" rx="2"/>`
   +FT.text(24+(a-24)/2,y+23,zl,{a:"middle",sm:true})+FT.text((a+b)/2,y+23,nl+"-"+nh,{a:"middle",sm:true})+FT.text((b+416)/2,y+23,zh,{a:"middle",sm:true})
   +FT.text(a,y+44,nl,{a:"middle",sm:true})+FT.text(b,y+44,nh,{a:"middle",sm:true})};
  const Xk=v=>24+(v-2)/5*392;
  return FT.svg(440,322,"Tre barre con la banda normale di sodio 135-145, potassio 3,5-5,0 e cloro circa 98-107 mmol/l, con le zone sotto e sopra; sul potassio i tratti sotto 2,5-3 e sopra 6 con monitoraggio ECG; riquadri su osmolalità e correzione del sodio",
   row(18,"Sodio (Na+), mmol/l",135,145,120,160,"iponatriemia","ipernatriemia","135","145")
   +row(88,"Potassio (K+), mmol/l",3.5,5,2,7,"ipopotassiemia","iperpotassiemia","3,5","5,0")
   +`<path class="fz" d="M24 156H${Xk(3)}M${Xk(6)} 156H416"/>`+FT.text(220,160,"monitoraggio ECG continuo",{a:"middle",sm:true})
   +FT.text(24+(Xk(3)-24)/2,174,"< 2,5-3",{a:"middle",sm:true})+FT.text((Xk(6)+416)/2,174,"> 6",{a:"middle",sm:true})
   +row(196,"Cloro (Cl-), mmol/l",98,107,90,115,"cloro basso","cloro alto","98","107")
   +FT.box(8,250,208,66,"Osmolalità plasmatica",["circa 275-295 mOsm/kg","(glicemia e BUN in mg/dl)","2 × Na + glicemia/18 + BUN/2,8"],"")
   +FT.box(224,250,208,66,"Correzione del sodio",["iponatriemia cronica: non oltre","8-10 mmol/l nelle 24 ore"],"warn"));
  })()},
/* lotto: senza-figure */
{id:"dir-gerarchia-fonti",t:"La piramide delle fonti del diritto",c:"Una fonte di grado inferiore non può contraddire quella superiore. Salendo verso il vertice la norma prevale; in basso circolari e linee guida danno indicazioni operative ma non sono leggi.",
 enc:["dir-fonti"],gl:[],st:/fonti|gerarchia|diritto|norma/i,
 svg:FT.svg(440,384,"Piramide a cinque livelli: Costituzione, diritto dell'Unione europea, fonti primarie, fonti secondarie, circolari e linee guida; sotto, i criteri per risolvere i conflitti tra norme",
  FT.box(140,8,160,54,"Costituzione",["e leggi costituzionali"],"info")
  +FT.box(115,68,210,54,"Diritto dell'UE",["regolamenti e direttive:","prevalgono nelle materie UE"],"")
  +FT.box(90,128,260,54,"Fonti primarie",["legge, decreto legislativo, decreto-legge,","leggi regionali (materie delle Regioni)"],"")
  +FT.box(65,188,310,54,"Fonti secondarie",["regolamenti: DPR, decreti ministeriali","non possono andare contro una legge"],"")
  +FT.box(40,248,360,54,"Circolari, linee guida, atti aziendali",["indicazioni operative: non sono leggi"],"")
  +FT.arrow(20,20,20,290)
  +FT.box(8,312,424,64,"Conflitto tra norme: tre criteri",["gerarchico: prevale la fonte superiore · cronologico: la più recente","specialità: la norma speciale prevale su quella generale"],""))},
{id:"ml-infortunio-flusso",t:"Infortunio sul lavoro: che cosa si segnala e quando",c:"Il lavoratore avvisa subito; poi la scadenza dipende dalla gravità. Denuncia (prognosi oltre 3 giorni) e semplice comunicazione non sono la stessa cosa. Una puntura accidentale con ago è sempre un infortunio da segnalare.",
 enc:["ml-infortuni","ml-biologico"],gl:[],st:/infortun|inail|lavoro/i,
 svg:FT.svg(440,352,"Flusso dell'infortunio sul lavoro: avviso al datore di lavoro e certificato, poi tre strade con scadenze diverse (comunicazione, denuncia, morte o pericolo di morte), infine l'indennità INAIL",
  FT.box(8,8,424,50,"Infortunio sul lavoro",["causa violenta in occasione di lavoro (es. puntura d'ago)"],"info")
  +FT.arrow(220,58,220,74)
  +FT.box(8,74,424,50,"Il lavoratore avvisa subito il datore di lavoro",["anche se lieve; si fa rilasciare il certificato medico"],"")
  +FT.elbow([[220,124],[220,134],[76,134],[76,146]])
  +FT.arrow(220,124,220,146)
  +FT.elbow([[220,134],[364,134],[364,146]])
  +FT.box(8,146,136,86,["Assenza","1-3 giorni"],["comunicazione","entro 48 ore,","a fini statistici"],"ok")
  +FT.box(152,146,136,86,["Prognosi","oltre 3 giorni"],["denuncia telematica","entro 2 giorni dalla","ricezione del certificato"],"warn")
  +FT.box(296,146,136,86,["Morte o pericolo","di morte"],["entro 24 ore"],"alarm")
  +FT.box(8,244,424,52,"Indennità INAIL dal 4° giorno",["60% della retribuzione fino al 90° giorno, 75% dal 91°"],"")
  +FT.box(8,304,424,40,"Puntura accidentale con ago: sempre da segnalare, anche senza assenza","","warn",{}))},
{id:"consenso-chi-decide",t:"Consenso informato: requisiti e chi decide",c:"Il consenso è valido solo se ha tutti i requisiti ed è revocabile in ogni momento. Chi decide dipende dalla situazione: la persona, i genitori o il tutore, l'amministratore di sostegno; in emergenza si interviene per stato di necessità.",
 enc:["consenso-informato","dat"],gl:[],st:/consenso|etica|deontolog/i,
 svg:FT.svg(440,376,"Il consenso informato: sei requisiti in alto e quattro situazioni in basso (persona capace, minore, persona incapace o con amministratore di sostegno, emergenza)",
  FT.box(8,8,424,62,"Consenso informato (L. 219/2017)",["accettare o rifiutare un trattamento, anche salvavita,","dopo informazioni comprensibili"],"info")
  +FT.text(8,90,"Sei requisiti",{sm:true,b:true})
  +FT.box(8,98,136,30,"Personale","","")+FT.box(152,98,136,30,"Libero","","")+FT.box(296,98,136,30,"Informato","","")
  +FT.box(8,134,136,30,"Consapevole","","")+FT.box(152,134,136,30,"Attuale","","")+FT.box(296,134,136,30,"Revocabile","","")
  +FT.text(8,186,"Chi decide",{sm:true,b:true})
  +FT.box(8,194,208,82,"Persona capace",["decide la persona stessa;","forma scritta o videoregistrata,","o con dispositivi adatti; in cartella"],"")
  +FT.box(224,194,208,82,"Minore",["decidono genitori o tutore,","tenendo conto della volontà","del minore (età e maturità)"],"")
  +FT.box(8,284,208,82,["Incapace o con","amministratore di sostegno"],["decide il tutore o","l'amministratore, secondo","il decreto di nomina"],"")
  +FT.box(224,284,208,82,"Emergenza",["si interviene per lo stato","di necessità, salvo un rifiuto","valido già espresso"],"warn"))},
{id:"referto-denuncia-confronto",t:"Referto e denuncia: chi, quando, entro quando",c:"Due obblighi verso l'autorità giudiziaria che non vanno confusi: il referto riguarda chi presta assistenza e ha un termine e un limite precisi; la denuncia riguarda chi è pubblico ufficiale o incaricato di pubblico servizio.",
 enc:["referto-denuncia","segreto-professionale"],gl:[],st:/referto|denuncia|legale|reato/i,
 svg:FT.svg(440,434,"Confronto tra referto e denuncia di reato: chi è obbligato, quando, termine ed eccezione; sotto esempi di delitti procedibili d'ufficio, la qualifica dell'infermiere del SSN e il falso nelle certificazioni",
  FT.box(8,8,208,46,["Referto","art. 365 c.p."],"","info")
  +FT.box(224,8,208,46,["Denuncia","artt. 361-362 c.p."],"","info")
  +FT.box(8,62,208,66,"Chi",["chi presta assistenza in casi che","possono avere i caratteri di un","delitto procedibile d'ufficio"],"")
  +FT.box(224,62,208,66,"Chi",["pubblico ufficiale o incaricato","di pubblico servizio"],"")
  +FT.box(8,136,208,52,"Termine",["entro 48 ore (art. 334 c.p.p.),","o subito se c'è pericolo"],"warn")
  +FT.box(8,196,208,52,"Eccezione",["non è dovuto se espone la persona","assistita a procedimento penale"],"")
  +FT.box(224,136,208,112,"Quando",["apprende un delitto d'ufficio","nell'esercizio delle funzioni"],"")
  +FT.box(8,258,424,58,"Delitti procedibili d'ufficio: esempi",["lesioni gravi o gravissime, maltrattamenti in famiglia,","violenza sessuale su minori, omicidio"],"")
  +FT.box(8,324,424,46,"L'infermiere del SSN è almeno incaricato di pubblico servizio",["art. 358 c.p."],"")
  +FT.box(8,378,424,46,"Il falso nelle certificazioni è reato",["artt. 476-481 c.p."],"alarm"))},
{id:"tbc-percorso",t:"Tubercolosi: dall'infezione alla malattia, diagnosi e misure",c:"Solo la malattia attiva è contagiosa. Per sospetto o conferma si usano test mirati, isolamento respiratorio con protezioni adeguate e una terapia di almeno 6 mesi con più farmaci.",
 enc:["tbc","precauzioni"],gl:[],st:/tubercol|tbc|infezion|isolamento/i,
 svg:FT.svg(440,354,"Percorso della tubercolosi: infezione latente e malattia attiva, test diagnostici, isolamento respiratorio, terapia di almeno 6 mesi, rifampicina e notifica obbligatoria",
  FT.box(8,8,150,66,"Infezione latente",["non contagiosa,","asintomatica"],"ok")
  +FT.arrow(158,41,186,41)
  +FT.box(186,8,246,66,"Malattia attiva",["tosse da più di 2-3 settimane, febbricola","serale, sudorazioni notturne,","calo di peso, emottisi"],"alarm")
  +FT.arrow(220,74,220,88)
  +FT.box(8,88,136,66,"Mantoux",["lettura dopo 48-72 ore:","si misura l'indurimento,","non l'arrossamento"],"")
  +FT.box(152,88,136,66,"IGRA",["esame del sangue","segnala l'infezione,","non la malattia attiva"],"")
  +FT.box(296,88,136,66,"Espettorato e RX",["esame dell'espettorato","e RX del torace"],"")
  +FT.arrow(220,154,220,168)
  +FT.box(8,168,424,52,"Isolamento respiratorio",["stanza singola a pressione negativa · FFP2/FFP3 per gli operatori","mascherina chirurgica al paziente nei trasferimenti"],"warn")
  +FT.arrow(220,220,220,234)
  +FT.box(8,234,424,52,"Terapia",["almeno 6 mesi, più farmaci: isoniazide, rifampicina,","pirazinamide, etambutolo"],"info")
  +FT.box(8,300,208,46,"Rifampicina",["colora di arancione urine e lacrime"],"")
  +FT.box(224,300,208,46,"Notifica obbligatoria",["malattia a notifica obbligatoria"],""))},
{id:"preeclampsia-schema",t:"Preeclampsia: segni, HELLP e magnesio solfato",c:"Ipertensione dopo 20 settimane con proteinuria o danno d'organo; se compaiono convulsioni è eclampsia. Con il magnesio solfato si controllano riflessi, respiro e diuresi, e si tiene pronto l'antidoto. La cura definitiva è il parto.",
 enc:["preeclampsia","gravidanza"],gl:[],st:/preeclampsia|eclampsia|gravidanza|magnesio/i,
 svg:FT.svg(440,312,"Preeclampsia che può evolvere in eclampsia; segni da riconoscere e sindrome HELLP; magnesio solfato con monitoraggio e antidoto; la cura definitiva è il parto",
  FT.box(8,8,200,66,"Preeclampsia",["ipertensione dopo 20 settimane","con proteinuria o danno d'organo"],"warn")
  +FT.arrow(208,41,236,41)
  +FT.box(236,8,196,66,"Eclampsia",["si aggiungono","le convulsioni"],"alarm")
  +FT.arrow(140,74,140,92)
  +FT.box(8,92,264,70,"Segni da riconoscere",["pressione ≥ 140/90, proteinuria, cefalea,","disturbi visivi, dolore epigastrico,","edemi, iperreflessia"],"")
  +FT.box(280,92,152,70,"Sindrome HELLP",["emolisi, enzimi","epatici elevati,","piastrine basse"],"alarm")
  +FT.arrow(140,162,140,180)
  +FT.arrow(356,162,356,180)
  +FT.box(8,180,424,64,"Magnesio solfato: previene e tratta le convulsioni",["monitorare: riflessi rotulei, frequenza respiratoria, diuresi","antidoto: calcio gluconato"],"ok")
  +FT.arrow(220,244,220,258)
  +FT.box(8,258,424,46,"La cura definitiva è il parto","","info"))},
/* lotto: farmacologia e sicurezza dei farmaci */
{id:"farmacovigilanza-percorso",t:"Dalla reazione avversa alla segnalazione",c:"Una reazione avversa può essere prevedibile (tipo A, legata alla dose) o imprevedibile (tipo B, per esempio un'allergia). In entrambi i casi chi la sospetta, operatore o cittadino, la segnala all'AIFA tramite la Rete nazionale di farmacovigilanza, anche online. Il triangolo nero rovesciato indica un farmaco sotto monitoraggio addizionale.",
 enc:["farmacovigilanza"],gl:[],st:/farmacovigilanza|reazion\w* avvers|segnal/i,
 svg:(()=>{const B=FT.box,A=FT.arrow;
  return FT.svg(440,290,"Tipo A e tipo B convergono nella segnalazione all'AIFA; in basso il simbolo del triangolo nero rovesciato",
   B(8,8,208,50,"Tipo A","prevedibile, dose-dipendente","")+B(224,8,208,50,"Tipo B","imprevedibile (es. allergie)","")
   +A(112,58,112,94)+A(328,58,328,94)
   +B(60,94,320,52,"Segnalazione","operatori sanitari e cittadini, anche online","info")
   +A(220,146,220,176)
   +B(60,178,320,52,"AIFA","Rete nazionale di farmacovigilanza","")
   +`<path class="fh" d="M14 244H46L30 274Z"/>`
   +FT.text(58,254,["Triangolo nero rovesciato: farmaco sottoposto","a monitoraggio addizionale"],{sm:true}))})()},
{id:"stupefacenti-registro",t:"Stupefacenti: registro e giacenza devono coincidere",c:"Il registro di carico e scarico, vidimato dalla direzione sanitaria e conservato dal coordinatore per 2 anni, deve corrispondere alla giacenza reale nell'armadio chiuso a chiave. Ogni somministrazione si registra; residui e rotture si documentano. Il dirigente medico dell'unità operativa risponde della corrispondenza.",
 enc:["stupefacenti"],gl:[],st:/stupefacent|registro di carico/i,
 svg:(()=>{const B=FT.box,A=FT.arrow;
  return FT.svg(440,300,"Il registro di carico e scarico e la giacenza nell'armadio chiuso devono corrispondere; sotto i tre passi di ogni somministrazione",
   B(8,8,170,70,["Registro di","carico e scarico"],["vidimato dalla direzione","sanitaria; 2 anni"],"info")
   +FT.text(220,48,"=",{a:"middle",b:true,c:"fb"})+FT.text(220,66,"deve",{a:"middle",sm:true})
   +B(262,8,170,70,["Giacenza reale","in armadio"],["chiuso a chiave"],"info")
   +FT.text(220,102,"Ne risponde il dirigente medico dell'unità operativa",{a:"middle",sm:true})
   +B(8,124,128,64,"1 Armadio","chiuso a chiave","")+A(136,156,156,156)
   +B(156,124,128,64,"2 Somministra","e registra","")+A(284,156,304,156)
   +B(304,124,128,64,"3 Residui","e rotture","warn")
   +FT.text(220,212,"Residui e rotture vanno documentati.",{a:"middle",sm:true})
   +B(8,230,424,50,"Oppioidi per il dolore","la L. 38/2010 ne ha semplificato la prescrizione",""))})()},
{id:"antibiotici-prima-dose",t:"Antibiotici: i controlli prima e durante la terapia",c:"Prima della prima dose si verifica l'allergia alla penicillina e, quando possibile, si prelevano le emocolture senza ritardare la terapia nella sepsi; poi si rispettano orari e intervalli. Due farmaci hanno un rischio specifico da ricordare: la vancomicina (infusione lenta) e gli aminoglicosidi (reni e orecchio).",
 enc:["antibiotici"],gl:[],st:/antibiotic|vancomicina|aminoglicosid/i,
 svg:(()=>{const B=FT.box,A=FT.arrow;
  return FT.svg(440,310,"Quattro passi in colonna: allergia, emocolture, prima dose, orari rispettati; a destra due rischi specifici",
   B(8,8,230,56,"1 Allergia alla penicillina?","verificarla prima della prima dose","warn")+A(123,64,123,84)
   +B(8,84,230,56,"2 Emocolture","prima della dose, se possibile","")+A(123,140,123,160)
   +B(8,160,230,56,"3 Prima dose","senza ritardare nella sepsi","")+A(123,216,123,236)
   +B(8,236,230,56,"4 Orari e intervalli","rispettati per livelli efficaci","")
   +B(254,8,178,86,"Vancomicina",["infondere lentamente:","sindrome dell'uomo","rosso; livelli monitorati"],"alarm")
   +B(254,110,178,86,"Aminoglicosidi",["nefrotossicità e","ototossicità"],"warn")
   +FT.text(254,226,["Uso corretto = meno","resistenza ai batteri."],{sm:true}))})()},
{id:"riconciliazione-passaggi",t:"Riconciliazione: in tre passaggi di cura, due tempi",c:"A ogni passaggio di cura (ingresso, trasferimento, dimissione) si raccoglie la terapia realmente assunta (ricognizione) e la si confronta con quella prescritta decidendo che cosa continuare, sospendere o modificare (riconciliazione).",
 enc:["riconciliazione"],gl:[],st:/riconcil|ricognizione/i,
 svg:(()=>{const B=FT.box,A=FT.arrow;
  return FT.svg(440,290,"Ingresso, trasferimento e dimissione; per ognuno prima la ricognizione e poi la riconciliazione",
   FT.text(8,14,"A ogni passaggio di cura",{b:true})
   +B(8,24,128,40,"Ingresso","","")+A(136,44,156,44)+B(156,24,128,40,"Trasferimento","","")+A(284,44,304,44)+B(304,24,128,40,"Dimissione","","")
   +A(220,64,220,90)
   +B(8,92,424,70,"1 Ricognizione: che cosa assume davvero",["tutti i farmaci in uso, anche da banco, integratori e fitoterapici;","dosi, orari e allergie"],"info")
   +A(220,162,220,188)
   +B(8,190,424,70,"2 Riconciliazione: che cosa fare",["confronto con la terapia prescritta e decisione:","continuare, sospendere o modificare"],"info")
   +FT.text(8,280,"Raccomandazione ministeriale n. 17 (2014).",{sm:true}))})()},
{id:"last-sintomi-risposta",t:"Tossicità sistemica da anestetico locale (LAST)",c:"Di solito i sintomi neurologici compaiono prima di quelli cardiaci, ma la presentazione può essere atipica o ritardata. Alla comparsa si sospende l'iniezione, si chiama aiuto, si proteggono vie aeree e ossigenazione, si trattano le convulsioni e si prepara l'emulsione lipidica al 20% che l'anestesista somministra secondo protocollo.",
 enc:["anest-locali"],gl:[],st:/LAST|anestetic\w* local|bupivacaina|lipidic/i,
 svg:(()=>{const B=FT.box,A=FT.arrow;
  return FT.svg(440,330,"Prima i sintomi neurologici, poi quelli cardiaci; sotto le cinque azioni da fare",
   FT.text(8,14,"Come si manifesta",{b:true})
   +B(8,22,204,92,"Neurologici (prima)",["formicolio intorno alla bocca,","sapore metallico, ronzio","alle orecchie, agitazione,","convulsioni"],"warn")
   +A(212,68,228,68)
   +B(228,22,204,92,"Cardiaci (poi)",["aritmie,","arresto cardiaco"],"alarm")
   +FT.text(8,142,"Che cosa fare",{b:true})
   +B(8,150,204,40,"Sospendere l'iniezione","e chiamare aiuto","alarm")
   +B(228,150,204,40,"Vie aeree e ossigeno","","")
   +B(8,198,204,40,"Convulsioni","benzodiazepine","")
   +B(228,198,204,40,"Emulsione lipidica 20%","la somministra l'anestesista","info")
   +B(8,252,424,64,"Prevenzione",["iniezione lenta e frazionata con aspirazione periodica;","dose massima calcolata sul peso; monitoraggio durante e dopo"],""))})()},
{id:"ponv-apfel-farmaci",t:"PONV: contare i fattori, combinare farmaci diversi",c:"La scala di Apfel conta quattro fattori di rischio; più sono, più sale il rischio di nausea e vomito post-operatori (da circa il 10% con zero fattori a circa l'80% con quattro). Si previene combinando farmaci che agiscono su recettori diversi. Gli anti-acidi non sono antiemetici.",
 enc:["ponv"],gl:[],st:/PONV|apfel|antiemetic|nausea e vomito/i,
 svg:(()=>{const B=FT.box,A=FT.arrow,x0=24,w=34,g=8;let bars="";
  for(let i=0;i<5;i++){const h=18+i*13,x=x0+i*(w+g);bars+=`<rect class="fbx k-${i<2?"ok":i<4?"warn":"alarm"}" x="${x}" y="${176-h}" width="${w}" height="${h}" rx="2"/>`+FT.text(x+w/2,192,String(i),{a:"middle",sm:true})}
  return FT.svg(440,370,"Quattro fattori di Apfel, istogramma indicativo del rischio da zero a quattro fattori e farmaci da combinare",
   FT.text(8,14,"I 4 fattori di Apfel",{b:true})
   +B(8,22,100,40,"Sesso","femminile","")+B(112,22,100,40,"Non","fumatore","")+B(216,22,108,40,"PONV o","cinetosi","")+B(328,22,104,40,"Oppioidi","post-operatori","")
   +FT.text(8,92,"Rischio indicativo secondo i fattori presenti",{b:true})
   +FT.axes(14,176,220,70,"","")+bars
   +FT.text(24,192+14,"numero di fattori",{sm:true})
   +FT.text(250,164,"circa 10% con 0 fattori",{sm:true})+FT.text(250,118,"circa 80% con 4 fattori",{sm:true})
   +FT.text(8,232,"Farmaci su recettori diversi",{b:true})
   +B(8,240,100,40,"5-HT3","ondansetron","")+B(112,240,100,40,"Steroide","desametasone","")+B(216,240,108,40,"NK1","aprepitant","")+B(328,240,104,40,"Dopamina","droperidolo","")
   +B(8,296,424,56,"NON sono antiemetici",["famotidina e pantoprazolo: riducono l'acido e servono","per la profilassi dell'aspirazione, non per la nausea"],"warn"))})()},
{id:"trasfusione-tempi",t:"Trasfusione: i tempi da rispettare",c:"Prima si controlla tutto al letto con due operatori; i primi 15 minuti la trasfusione va lenta e il paziente è osservato; i globuli rossi vanno completati entro 4 ore dall'uscita dal frigorifero. Alla minima reazione si ferma e si segue la sequenza in basso. Scala non proporzionale.",
 enc:["trasfusione"],gl:[],st:/trasfusion|emocompon/i,
 svg:(()=>{const B=FT.box,A=FT.arrow;
  return FT.svg(440,340,"Linea del tempo non in scala: controllo al letto, primi 15 minuti lenti, fine entro 4 ore; sotto la sequenza in caso di reazione",
   FT.text(8,14,"Linea del tempo (non in scala)",{b:true})
   +`<path class="fl" d="M20 70H420"/>`
   +[[20,"prima"],[120,"inizio"],[230,"15 min"],[400,"4 ore"]].map(p=>`<circle class="fbx" cx="${p[0]}" cy="70" r="6"/>`+FT.text(p[0],92,p[1],{a:p[0]<30?"start":p[0]>390?"end":"middle",sm:true})).join("")
   +B(8,108,138,86,"Prima",["consenso, prove di","compatibilità, controllo","a due: paziente, unità,","gruppo, scadenza"],"")
   +B(151,108,138,86,"Primi 15 min",["velocità lenta,","osservare il paziente;","parametri vitali","prima, a 15 min e alla fine"],"ok")
   +B(294,108,138,86,"Entro 4 ore",["globuli rossi da","completare dall'uscita","dal frigorifero","emoteca"],"")
   +B(8,214,424,112,"Reazione: ferma la trasfusione",["mantieni l'accesso con sola fisiologica,","avvisa il medico e il centro trasfusionale,","conserva la sacca.","Emolitica acuta: febbre, brividi, dolore lombare, ipotensione.","TACO: dispnea, ipertensione, edema polmonare."],"alarm"))})()},
{id:"iniettabili-vie",t:"Dieci iniettabili: per quale via e che cosa ricordare",c:"Matrice delle vie indicate nella voce per ciascun farmaco (EV endovenosa, IM intramuscolare, SC sottocutanea) con il punto di attenzione principale. Le vie valgono per le forme descritte: segui sempre scheda tecnica e prescrizione.",
 enc:["farmaci-iniettabili"],gl:[],st:/iniettabil|adrenalina|ceftriaxone|ondansetron/i,
 svg:(()=>{const R=[["Adrenalina","EV IM SC","anafilassi: IM in coscia"],["Idrocortisone","EV IM","può alzare la glicemia"],["Desametasone","EV IM","più potente, alza la glicemia"],["Diclofenac","IM","FANS: IM profonda"],["Atropina","EV IM","bocca secca, tachicardia"],["Ondansetron","EV IM","QT; EV lenta"],["Pantoprazolo","EV","da solo, niente miscele"],["Ceftriaxone","EV IM","allergie; non mescolare con calcio"],["Vitamina B12","IM","carenza di B12"],["Glucosio 33%","EV","ipoglicemia grave"]];
  const cx={EV:136,IM:166,SC:196};let o=FT.text(8,14,"Farmaco",{b:true,sm:true})+["EV","IM","SC"].map(k=>FT.text(cx[k],14,k,{a:"middle",b:true,sm:true})).join("")+FT.text(226,14,"Attenzione",{b:true,sm:true});
  R.forEach((r,i)=>{const y=24+i*27;o+=`<rect class="fbx" x="4" y="${y}" width="432" height="25" rx="2"/>`+FT.text(10,y+16,r[0],{sm:true})+r[1].split(" ").map(k=>`<circle class="fh" cx="${cx[k]}" cy="${y+12.5}" r="5"/>`).join("")+FT.text(226,y+16,r[2],{sm:true})});
  return FT.svg(440,300,"Tabella di dieci farmaci iniettabili con le vie EV, IM, SC e il punto di attenzione",o)})()},
/* lotto: video insulina */
{id:"insulina-dal-pancreas-al-muscolo",t:"Insulina: dalla cellula beta al muscolo in sei passi",c:"Sequenza: glicemia alta, ATP nella cellula beta, chiusura dei canali KATP, ingresso di calcio e rilascio di insulina, legame al recettore con GLUT4 in membrana, ingresso del glucosio e calo della glicemia.",
 enc:["fisio-insulina"],gl:["Canale KATP","GLUT4","Esocitosi","Depolarizzazione"],st:/insulina|glut4|cellula beta|katp/i,
 svg:(()=>{const S=[["1 Dopo il pasto",["La glicemia sale"],""],["2 Cellula beta",["Entra glucosio,","l'ATP sale"],""],["3 Canali KATP",["Si chiudono: il K⁺","non esce, depolarizza"],"info"],["4 Rilascio",["Entra Ca²⁺,","esce insulina"],""],["5 Muscolo",["Insulina sul recettore:","GLUT4 in membrana"],""],["6 Glucosio dentro",["La glicemia scende;","insulina eliminata in minuti"],""]];
  let o="";S.forEach((s,i)=>{const x=6+(i%3)*146,y=8+Math.floor(i/3)*112;o+=FT.box(x,y,128,92,s[0],s[1],s[2]);
   if(i%3<2)o+=FT.arrow(x+129,y+46,x+145,y+46);});
  o+=FT.elbow([[370,100],[370,110],[70,110],[70,120]],{dash:true});
  o+=FT.text(8,236,"Le sulfoniluree agiscono al passo 3: chiudono il canale KATP.",{sm:true});
  return FT.svg(440,244,"Sei passi: glicemia alta, ATP nella cellula beta, chiusura dei canali KATP, ingresso di calcio e rilascio di insulina, GLUT4 in membrana nel muscolo, glucosio dentro e glicemia che scende",o)})()},
/* lotto: video pattern respiratori */
{id:"pattern-respiratori-tracciati",t:"Sette pattern respiratori a confronto",c:"Tracciati schematici, frequenze non in scala: respiro normale, tachipnea, bradipnea, Kussmaul, Cheyne-Stokes, Biot e apnea. Sono disegni illustrativi, non registrazioni.",
 enc:["pattern-respiratori"],gl:["Respiro di Kussmaul","Respiro di Cheyne-Stokes","Respiro di Biot","Apnea","Tachipnea","Bradipnea"],st:/kussmaul|cheyne|biot|apnea|tachipnea|bradipnea/i,
 svg:(()=>{const W=250,X0=190;
  const wave=(f)=>{const p=[];for(let i=0;i<=240;i++){p.push([X0+i*W/240,f(i/240)])}return p};
  const sin=(n,a,y)=>t=>y-a*Math.sin(2*Math.PI*n*t);
  const R=[["Normale","12-20/min",sin(5,6,0),"ok"],["Tachipnea","> 20/min",sin(10,5,0),"warn"],["Bradipnea","< 12/min",sin(3,6,0),"warn"],["Kussmaul","profondo, regolare",sin(7,14,0),"alarm"],
   ["Cheyne-Stokes","cicli e pausa",t=>{const c=(t*2)%1;if(c>0.75)return 0;const env=Math.sin(Math.PI*c/0.75);return -11*env*Math.sin(2*Math.PI*14*t)},"alarm"],
   ["Biot","gruppi e pause",t=>{const G=[[0.02,0.18],[0.3,0.38],[0.5,0.7],[0.78,0.9]];return G.some(g=>t>=g[0]&&t<g[1])?-9*Math.sin(2*Math.PI*10*t):0},"alarm"],
   ["Apnea","arresto dopo pochi atti",t=>t<0.12?-7*Math.sin(2*Math.PI*8*t):0,"alarm"]];
  let o="";R.forEach((r,i)=>{const y=34+i*40;const pts=wave(t=>y+r[2](t)).map(p=>[p[0],Math.round(p[1]*10)/10]);
   o+=FT.text(6,y-2,r[0],{b:true,sm:true})+FT.text(6,y+11,r[1],{sm:true});
   o+=FT.curve(pts,"fs");});
  o+=FT.text(X0,10,"schema illustrativo, frequenze non in scala",{sm:true});
  return FT.svg(450,310,"Sette tracciati schematici del respiro: normale, tachipnea, bradipnea, Kussmaul, Cheyne-Stokes, Biot, apnea",o)})()},
/* lotto: carosello ECG e diabete */
{id:"ecg-diabete-quattro-reperti",t:"ECG e diabete: quattro reperti da cercare",c:"Schemi illustrativi, non registrazioni: tachicardia sinusale a riposo, ischemia (ST sottoslivellato), ipertrofia ventricolare sinistra (QRS alto con ST-T da sovraccarico), QTc prolungato. Un ECG normale non esclude la cardiopatia.",
 enc:["ecg-diabete"],gl:["Neuropatia autonomica cardiaca","Ischemia silente","QTc"],st:/diabet|ecg.*(tachicardia|ischemia|ipertrofia|qtc)/i,
 svg:(()=>{
  const P=(pts)=>'<path class="fs" d="'+pts.map((p,i)=>(i?"L":"M")+Math.round(p[0]*10)/10+" "+Math.round(p[1]*10)/10).join("")+'"/>';
  /* un battito: elenco di [dx,dy] relativi alla linea di base (su = negativo) */
  const trace=(x0,y0,beat,w,n)=>{let pts=[];for(let k=0;k<n;k++)beat.forEach(b=>pts.push([x0+k*w+b[0],y0+b[1]]));return P(pts)};
  const tachy=[[0,0],[4,0],[6,-4],[8,0],[11,0],[12,3],[14,-22],[16,5],[18,0],[22,0],[25,-6],[28,0],[30,0]];
  const isch=[[0,0],[6,0],[9,-4],[12,0],[17,0],[18,3],[20,-24],[22,6],[25,5],[40,10],[50,0],[54,0],[60,0]];
  const lvh=[[0,0],[6,0],[9,-4],[12,0],[17,0],[18,4],[20,-46],[23,24],[26,4],[30,5],[44,10],[52,2],[56,0],[64,0]];
  const lqt=[[0,0],[8,0],[11,-4],[14,0],[20,0],[21,3],[23,-24],[25,4],[28,0],[62,0],[72,-9],[82,0],[88,0],[96,0]];
  const Q=[[8,28,"Tachicardia sinusale","frequenza alta a riposo","warn"],[226,28,"Ischemia","ST sottoslivellato","alarm"],[8,166,"Ipertrofia ventricolare sin.","QRS alto, ST-T da sovraccarico","info"],[226,166,"QTc prolungato","> 500 ms: rischio di torsione","alarm"]];
  let o="";
  Q.forEach(q=>{o+='<rect class="fbx" x="'+q[0]+'" y="'+(q[1]-20)+'" width="206" height="124" rx="2"/>'+FT.text(q[0]+10,q[1]-4,q[2],{b:true})+FT.text(q[0]+10,q[1]+9,q[3],{sm:true})});
  o+=trace(18,96,tachy,30,6);
  o+=trace(236,96,isch,64,3);
  o+=trace(18,232,lvh,64,3);
  o+=trace(236,232,lqt,96,2);
  /* indicazione QT */
  o+='<path class="fl dash" d="M257 240V246M318 240V246M257 244H318"/>'+FT.text(288,258,"QT",{a:"middle",sm:true});
  o+=FT.text(220,298,"schemi illustrativi, non registrazioni",{a:"middle",sm:true});
  return FT.svg(440,306,"Quattro reperti ECG da cercare nella persona con diabete: tachicardia sinusale, ischemia, ipertrofia ventricolare sinistra, QTc prolungato",o)})()},
/* lotto: due manuali ECG */
{id:"ecg-derivazioni-torace",t:"Derivazioni aggiuntive: destre e posteriori",c:"Davanti le precordiali standard: V1 e V2 nel IV spazio intercostale ai lati dello sterno, V4 nel V spazio sulla emiclaveare sinistra, V3 a metà tra V2 e V4, V5 sull'ascellare anteriore e V6 sull'ascellare media allo stesso livello di V4. Le destre V3R-V6R sono lo specchio delle sinistre: V4R nel V spazio sulla emiclaveare destra. Dietro, sullo stesso piano orizzontale di V6: V7 ascellare posteriore, V8 angolo inferiore della scapola, V9 paravertebrale sinistra.",
 enc:["ecg-derivazioni-aggiuntive","ecg-basi"],gl:["Elettrocardiografo"],st:/derivazion[ei] (destr|posterior|aggiuntiv)|v4r|v7|v8|v9|precordiali destre/i,
 svg:(()=>{
  const C=140,Y4=158,Y5=184,B=362;
  /* cerchio con etichetta: k = s (standard, pieno), r (destre, anello ambra), p (posteriori, anello tratteggiato) */
  const el=(x,y,s,k,r)=>{r=r||10;
   const c=k==="s"?'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--scrub)"/>':'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="var(--paper)" stroke="var(--'+(k==="r"?"muted":"ink")+')" stroke-width="'+(k==="r"?2:1.8)+'"'+(k==="p"?' stroke-dasharray="3 2"':k==="r"?' stroke-dasharray="1.5 1.5"':'')+'/>';
   return c+'<text x="'+x+'" y="'+(y+3.2)+'" text-anchor="middle" font-family="var(--f-mono)" font-size="9" font-weight="600" fill="var('+(k==="s"?"--paper":"--ink")+')">'+s+'</text>'};
  let o="";
  /* legenda */
  o+=el(14,12,"","s",6)+FT.text(24,16,"V1-V6 standard",{sm:true});
  o+=el(122,12,"","r",6)+FT.text(132,16,"V3R-V6R destre",{sm:true});
  o+=el(230,12,"","p",6)+FT.text(240,16,"V7-V9 posteriori",{sm:true});
  /* intestazioni */
  o+=FT.text(C,40,"Davanti",{a:"middle",b:true})+FT.text(10,40,"dx",{sm:true})+FT.text(270,40,"sin",{a:"end",sm:true});
  o+=FT.text(B,40,"Da dietro",{a:"middle",b:true})+FT.text(298,40,"sin",{sm:true})+FT.text(430,40,"dx",{a:"end",sm:true});
  /* torace davanti */
  o+='<path class="ff fl" d="M80 56Q140 44 200 56L256 80Q276 160 260 244Q228 278 140 282Q52 278 20 244Q4 160 24 80Z"/>';
  o+='<path class="fl" d="M80 66Q108 74 132 72M148 72Q172 74 200 66"/><rect class="fa fl" x="132" y="74" width="16" height="118" rx="6"/>';
  o+='<path class="fl dash" d="M14 '+Y4+'H266M10 '+Y5+'H270"/>';
  o+='<path class="fl dash" d="M78 92V262M202 92V262M50 100V258M230 100V258M26 116V244M254 116V244"/>';
  o+=FT.text(274,Y4+4,"IV",{sm:true})+FT.text(274,Y5+4,"V",{sm:true});
  /* etichette delle linee (sotto il torace) */
  o+='<path class="lead" d="M202 264V288M230 260V302M254 246V316M78 264V288"/>';
  o+=FT.text(199,290,"emiclaveare sin.",{a:"end",sm:true})+FT.text(227,304,"ascellare anteriore",{a:"end",sm:true})+FT.text(251,318,"ascellare media",{a:"end",sm:true});
  o+=FT.text(75,290,"emiclav. dx",{a:"end",sm:true});
  /* destre */
  o+=el(100,171,"V3R","r")+el(78,Y5,"V4R","r")+el(50,Y5,"V5R","r")+el(26,Y5,"V6R","r");
  /* standard */
  o+=el(122,Y4,"V1","s")+el(158,Y4,"V2","s")+el(180,171,"V3","s")+el(202,Y5,"V4","s")+el(230,Y5,"V5","s")+el(254,Y5,"V6","s");
  /* schiena */
  o+='<path class="ff fl" d="M332 56Q362 48 392 56L424 78Q434 160 426 244Q406 278 362 282Q318 278 298 244Q290 160 300 78Z"/>';
  o+='<path class="fa fl" d="M314 82L350 78L329 178Z"/><path class="fa fl" d="M410 82L374 78L395 178Z"/>';
  o+='<path class="fl" d="M362 52V280"/><path class="fl dash" d="M296 '+Y5+'H428"/>';
  o+='<path class="fl dash" d="M305 104V256M328 196V256M350 196V256"/>';
  o+=el(305,Y5,"V7","p",9.5)+el(328,Y5,"V8","p",9.5)+el(350,Y5,"V9","p",9.5);
  o+=FT.text(296,290,"V7 ascellare posteriore",{sm:true})+FT.text(296,304,"V8 angolo inf. scapola",{sm:true})+FT.text(296,318,"V9 paravertebrale sin.",{sm:true});
  o+=FT.text(220,340,"IV e V: spazi intercostali; V7-V9 sul piano di V6",{a:"middle",sm:true});
  return FT.svg(440,348,"Torace visto di fronte con le precordiali V1-V6 e le destre V3R-V6R, e schiena con le posteriori V7, V8 e V9 sullo stesso piano di V6",o)})()},
{id:"ecg-flutter-conduzione",t:"Flutter atriale: stesse onde F, conduzione diversa",c:"Le onde F a dente di sega in queste strisce hanno circa 300/min: cambia quante ne passano ai ventricoli. Con conduzione 2:1 la frequenza ventricolare è circa 150/min, con 3:1 circa 100/min, con 4:1 circa 75/min. I tre rapporti si evidenziano a turno con il conteggio delle onde F. Schema illustrativo, non una registrazione.",
 enc:["ecg-flutter","ritmi"],gl:["Flutter atriale"],st:/flutter|onde f\b|dente di sega/i,
 svg:(()=>{
  const R=v=>Math.round(v*10)/10;
  /* una striscia: y = bordo alto della carta, n = rapporto di conduzione */
  const strip=(y,n)=>{
   const b=y+40;let d="M10 "+b+"H20";
   for(let k=0;k<20;k++){const x=20+k*20;
    if(k%n===0)d+="L"+R(x+1.5)+" "+(b+2)+"L"+R(x+3.5)+" "+(b-34)+"L"+R(x+5.5)+" "+(b+7)+"L"+(x+8)+" "+R(b+5.5);
    d+="L"+(x+13)+" "+(b+9)+"L"+(x+17)+" "+(b-3)+"L"+(x+20)+" "+b}
   d+="H430";
   return '<rect class="pap" x="10" y="'+y+'" width="420" height="64"/><rect x="10" y="'+y+'" width="420" height="64" fill="url(#fl5)"/><path class="etr" d="'+d+'"/>'};
  /* conteggio delle onde F (strato animato) */
  const count=(y,n)=>{let t="";for(let k=0;k<20;k++){const x=20+k*20;t+='<text class="ft fsm halo" x="'+(x+10)+'" y="'+(y+60)+'" text-anchor="middle" style="font-size:9px'+(k%n===0?";font-weight:600":"")+'">'+(k%n+1)+'</text>'}return t};
  const S=[[30,2,"150"],[122,3,"100"],[214,4,"75"]];
  let o='<defs><pattern id="fl1" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M4 0V4H0" class="gp1"/></pattern><pattern id="fl5" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="url(#fl1)"/><path d="M20 0V20H0" class="gp5"/></pattern></defs>';
  o+=FT.text(10,14,"Onde F a circa 300/min in tutte e tre le strisce",{sm:true});
  S.forEach(s=>{const y=s[0]+16;
   o+=FT.text(10,s[0]+10,"Conduzione "+s[1]+":1 → circa "+s[2]+"/min",{b:true});
   o+=FT.text(430,s[0]+10,"1 QRS ogni "+s[1]+" onde F",{a:"end",sm:true});
   o+=strip(y,s[1])});
  /* strato animato: cornice e conteggio, un rapporto per volta */
  S.forEach((s,i)=>{const y=s[0]+16;
   o+='<g class="ans'+(i?" s"+(i+1):"")+'"><rect x="8" y="'+(y-2)+'" width="424" height="68" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2"/>'+count(y,s[1])+'</g>'});
  o+=FT.text(220,312,"schema illustrativo · a 25 mm/s un'onda F per quadrato grande",{a:"middle",sm:true});
  return FT.svg(440,320,"Tre strisce ECG schematiche di flutter atriale con onde F a circa 300 al minuto e QRS stretti: conduzione 2 a 1 a circa 150 al minuto, 3 a 1 a circa 100, 4 a 1 a circa 75",o)})()},
{id:"fig-doms",wide:1,t:"DOMS: due vie dal muscolo stirato al nocicettore",c:"Tavola anatomica con ingrandimenti successivi. (a) Il muscolo dopo una contrazione eccentrica in un esercizio insolito: stirato mentre si contrae, con fascicoli, fascia e un capillare. (b) Una fibra muscolare con miofibrille, nuclei periferici e una cellula satellite sotto la lamina basale. (c) Il sarcomero a riposo e allungato sotto carico: filamenti sottili (actina) e spessi (miosina), linee Z, titina; con l'allungamento la banda I si allarga. (d) Fibra e cellule satelliti producono due mediatori lungo due vie: la bradichinina, che agisce sul recettore B2 e porta al fattore di crescita nervoso (NGF), e la COX-2 (ciclo-ossigenasi 2), che porta al fattore neurotrofico di derivazione gliale (GDNF). NGF e GDNF raggiungono le terminazioni nervose del dolore (nocicettori, qui con la guaina di una cellula di Schwann) e portano all'iperalgesia meccanica, cioè dolore alla pressione e al movimento. Il danno della fibra non è necessario (può esserci): NGF e GDNF hanno un ruolo cruciale. In basso l'andamento nel tempo, schematico: il dolore compare dopo 12-48 ore, ha il picco tra 24 e 72 ore (a volte fino a 96) e poi cala in alcuni giorni. Dati soprattutto dal ratto (rassegna di Mizumura e Taguchi, J Physiol Sci 2016); disegno originale.",
 enc:["doms"],gl:[],st:/doms|dolore muscolare tardivo|indolenzimento/i,


 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",V="var(--va)",INK="var(--ink)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?12.5:14.5),fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const nucS=`fill:${mx(V,38,INK)};stroke:var(--paper);stroke-width:.9`;
  const zl=`fill:${mx(V,60,INK)};fill-opacity:.7`,ab=`fill:${INK};fill-opacity:.13`;
  const ld=(d,o="")=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:.75;${o}"/>`;
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.6" style="fill:${INK};fill-opacity:.7"/>`;
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="7.5" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect x="8" y="${y}" width="364" height="${h}" rx="3" style="fill:var(--paper);stroke:${INK};stroke-opacity:.25;stroke-width:1"/>`;
  const an=(attr,a,b)=>`<animate attributeName="${attr}" values="${a};${a};${b};${b};${a}" keyTimes="0;.2;.5;.7;1" dur="6s"${R}/>`;
  const wave=(x1,x2,y,amp,n=6)=>{const g=(x2-x1)/n;let d=`M${x1} ${y}`;for(let i=0;i<n;i++)d+=`Q${(x1+g*i+g/2).toFixed(1)} ${y+(i%2?2*amp:-2*amp)} ${(x1+g*(i+1)).toFixed(1)} ${y}`;return d;};
  let o="";
  /* ---------- definizioni ---------- */
  const lg=(id,h,st)=>`<linearGradient id="${id}" x1="0" x2="${h?1:0}" y1="0" y2="${h?0:1}">${st.map(p=>`<stop offset="${p[0]}" style="stop-color:${mx(V,p[1])}"/>`).join("")}</linearGradient>`;
  const stp=(id,y,w,hh,z,a1,ah)=>`<pattern id="${id}" x="0" y="${y}" width="${w}" height="${hh}" patternUnits="userSpaceOnUse"><rect width="${w}" height="1.9" style="${zl}"/><rect y="${a1}" width="${w}" height="${ah}" style="${ab}"/></pattern>`;
  o+=`<defs>`+lg("dm-gm",0,[[0,46],[.45,12],[1,40]])+lg("dm-gf",0,[[0,44],[.5,9],[1,42]])+lg("dm-gv",1,[[0,48],[.4,12],[1,40]])
   +`<pattern id="dm-pb" x="0" y="0" width="10" height="40" patternUnits="userSpaceOnUse"><rect width="1.9" height="40" style="${zl}"/><rect x="3" width="4.4" height="40" style="${ab}"/></pattern>`
   +`<pattern id="dm-pt" x="0" y="0" width="9" height="30" patternUnits="userSpaceOnUse"><rect width="1.6" height="30" style="${zl}"/><rect x="2.6" width="3.8" height="30" style="${ab}"/></pattern>`
   +`<pattern id="dm-st" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="1" height="4" style="fill:${INK};fill-opacity:.10"/></pattern>`
   +`<pattern id="dm-hatch" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="1" height="4" style="fill:${INK};fill-opacity:.2"/></pattern>`
   +`<pattern id="dm-pv" x="14" y="36" width="46" height="9" patternUnits="userSpaceOnUse"><rect width="46" height="1.9" style="${zl}"/><rect y="2.7" width="46" height="4.3" style="${ab}"/></pattern>`
   +`<clipPath id="dm-cA"><path d="M56 56C92 34 150 32 190 32C230 32 288 34 324 56C288 78 230 80 190 80C150 80 92 78 56 56Z"/></clipPath>`
   +`<clipPath id="dm-cv"><rect x="14" y="36" width="46" height="72" rx="10"/></clipPath>`
   +`<clipPath id="dm-cd"><rect x="9" y="1" width="362" height="158" rx="3"/></clipPath>`
   +`<clipPath id="dm-ca"><rect x="30" y="600" width="153" height="300"/></clipPath><clipPath id="dm-cb"><rect x="183" y="600" width="200" height="300"/></clipPath></defs>`;

  /* ================= (a) il muscolo ================= */
  o+=`<g transform="translate(0,8)">`+frame(0,96);
  o+=badge(20,14,"a")+tx(32,18,"muscolo",{s:1,b:1,st:`fill:${INK}`})+tx(366,14,["contrazione eccentrica:","stirato mentre si contrae"],{s:1,a:"end"});
  /* tendini e frecce di tensione */
  o+=`<path d="M30 52H60V60H30Z" style="fill:${mx(INK,16)};stroke:${INK};stroke-opacity:.6;stroke-width:1.2"/><path d="M350 52H320V60H350Z" style="fill:${mx(INK,16)};stroke:${INK};stroke-opacity:.6;stroke-width:1.2"/>`;
  o+=FT.arrow(30,56,12,56)+FT.arrow(350,56,368,56);
  /* ventre */
  const belly="M56 56C92 34 150 32 190 32C230 32 288 34 324 56C288 78 230 80 190 80C150 80 92 78 56 56Z";
  o+=`<path d="${belly}" style="fill:url(#dm-gm)"/><g clip-path="url(#dm-cA)">`
   +`<rect x="50" y="30" width="280" height="52" fill="url(#dm-st)"/>`
   +[40,46.5,53,59.5,66,72.5].map((y,i)=>`<path d="M50 ${y}Q120 ${y+(i%2?-4:4)} 190 ${y}T330 ${y}" style="fill:none;stroke:${INK};stroke-opacity:.26;stroke-width:${i%2?.8:1.1}"/>`).join("")
   +`<rect x="50" y="68" width="280" height="14" fill="url(#dm-hatch)" style="opacity:.55"/>`
   +`<ellipse cx="190" cy="39" rx="96" ry="4.2" style="fill:var(--paper);fill-opacity:.4"/>`
   +`<path d="M112 80C124 70 148 66 170 58S214 44 240 31" style="fill:none;stroke:${mx("var(--vital)",50)};stroke-width:3.4;stroke-linecap:round"/><path d="M112 80C124 70 148 66 170 58S214 44 240 31" style="fill:none;stroke:var(--paper);stroke-opacity:.55;stroke-width:1.1"/>`
   +`<path d="M170 58C178 68 186 74 196 80" style="fill:none;stroke:${mx("var(--vital)",50)};stroke-width:2.2;stroke-linecap:round"/>`
   +`</g>`;
  o+=`<path d="${belly}" style="fill:none;stroke:${mx(V,70,INK)};stroke-width:2.2"/><path d="M62 56C96 38 150 36.5 190 36.5" style="fill:none;stroke:${mx(V,70,INK)};stroke-opacity:.5;stroke-width:.8"/>`;
  /* richiami */
  o+=ld("M214 70V84")+dot(214,70)+tx(205,95,"fascicoli",{s:1})
   +ld("M262 86L234 38")+dot(234,38)+tx(262,95,"capillare",{s:1})
   +ld("M338 86L318 62")+dot(318,62)+tx(322,95,"fascia",{s:1});
  o+=`<circle cx="120" cy="56" r="8.5" style="fill:none;stroke:${INK};stroke-width:1"/>`;
  o+=`</g>`;
  /* richiami a -> b */
  o+=ld("M113 70L60 110")+ld("M127 70L150 110");

  /* ================= (b) la fibra ================= */
  o+=`<g transform="translate(0,110)">`+frame(0,98);
  o+=badge(20,14,"b")+tx(32,18,"fibra muscolare",{s:1,b:1,st:`fill:${INK}`});
  o+=`<g clip-path="url(#dm-cd)"><rect x="8" y="44" width="364" height="40" fill="url(#dm-gf)"/><rect x="8" y="44" width="364" height="40" fill="url(#dm-pb)"/>`
   +[53,61,69,77].map(y=>`<path d="M8 ${y}H372" style="stroke:${INK};stroke-opacity:.13;stroke-width:.7"/>`).join("")
   +`<rect x="8" y="49" width="364" height="2.6" style="fill:var(--paper);fill-opacity:.4"/><rect x="8" y="77" width="364" height="7" fill="url(#dm-hatch)" style="opacity:.5"/>`
   +[[60,49,11],[300,49,11],[96,79,12],[246,79,11]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="${p[2]}" ry="3.8" style="${nucS}"/>`).join("")
   +`<path d="M8 44H372M8 84H372" style="stroke:${mx(V,70,INK)};stroke-width:1.9"/></g>`;
  /* lamina basale e cellula satellite */
  o+=`<path d="M8 38H178C186 38 188 33 200 33C212 33 214 38 222 38H372" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:1.1;stroke-dasharray:4 2.4"/>`;
  o+=`<ellipse cx="200" cy="40.5" rx="17" ry="5.6" style="fill:${mx(V,62)};stroke:${mx(V,70,INK)};stroke-width:1.5"/><ellipse cx="200" cy="40.5" rx="9.5" ry="3.2" style="${nucS}"/>`;
  o+=ld("M150 30V37")+dot(150,37)+tx(128,27,"lamina basale",{s:1})
   +ld("M232 29L214 37")+dot(214,37)+tx(234,30,"cellula satellite",{s:1})
   +ld("M96 86V90")+dot(96,86)+tx(96,100,"nucleo",{s:1,a:"middle"}).replace('y="100"','y="97"')
   +ld("M170 80V90")+dot(170,80)+tx(170,97,"miofibrille",{s:1,a:"middle"})
   +ld("M250 85V90")+tx(250,97,"sarcolemma",{s:1,a:"middle"});
  o+=`<circle cx="336" cy="64" r="11" style="fill:none;stroke:${INK};stroke-width:1"/>`;
  o+=`</g>`;
  o+=ld("M328 183L300 214")+ld("M345 183L366 214");

  /* ================= (c) il sarcomero ================= */
  o+=`<g transform="translate(0,214)">`+frame(0,156);
  o+=badge(20,14,"c")+tx(32,18,"sarcomero",{s:1,b:1,st:`fill:${INK}`});
  const x0=22,rowH=34;
  const row=(y,W,anim,WN)=>{
    let r="";const L=W,N=WN||W;
    const f=(g)=>anim?an("x",g(L),g(N)):"";
    const ln=(a1,a2,yy,st,gx1,gx2)=>`<line x1="${a1}" x2="${a2}" y1="${yy}" y2="${yy}" style="${st}">${anim&&gx1?an("x1",gx1(L),gx1(N)):""}${anim&&gx2?an("x2",gx2(L),gx2(N)):""}</line>`;
    const c=W/2+x0,tl=c-45,tr=c+45;
    /* banda A */
    r+=`<rect x="${tl}" y="${y}" width="90" height="${rowH}" style="fill:${INK};fill-opacity:.07">${anim?an("x",x0+L/2-45,x0+N/2-45):""}</rect>`;
    const thin=`stroke:${mx(V,85,INK)};stroke-width:1.7;stroke-linecap:round`,thick=`stroke:${mx(INK,68)};stroke-width:4.6;stroke-linecap:round`,heads=`stroke:${mx(INK,68)};stroke-opacity:.35;stroke-width:8.5;stroke-dasharray:1.3 3.2`;
    [6,17,28].forEach(d=>{
      r+=ln(x0,x0+58,y+d,thin);
      r+=ln(x0+W-58,x0+W,y+d,thin,g=>x0+g-58,g=>x0+g);
    });
    [11.5,22.5].forEach(d=>{
      r+=ln(tl,tr,y+d,heads,g=>x0+g/2-45,g=>x0+g/2+45)+ln(tl,tr,y+d,thick,g=>x0+g/2-45,g=>x0+g/2+45);
      const wl=g=>wave(x0,x0+g/2-45,y+d,2),wr=g=>wave(x0+g/2+45,x0+g,y+d,2);
      r+=`<path d="${wl(L)}" style="fill:none;stroke:${S};stroke-width:1.1">${anim?an("d",wl(L),wl(N)):""}</path><path d="${wr(L)}" style="fill:none;stroke:${S};stroke-width:1.1">${anim?an("d",wr(L),wr(N)):""}</path>`;
    });
    r+=`<rect x="${x0-1.8}" y="${y-2}" width="3.6" height="${rowH+4}" style="fill:${mx(INK,80)}"/>`;
    r+=`<rect x="${x0+W-1.8}" y="${y-2}" width="3.6" height="${rowH+4}" style="fill:${mx(INK,80)}">${anim?an("x",x0+L-1.8,x0+N-1.8):""}</rect>`;
    return r;};
  o+=row(46,150)+row(100,200,true,150);
  o+=tx(236,66,"a riposo",{s:1,b:1,st:`fill:${INK}`})+tx(236,112,["sotto carico eccentrico:","la banda I si allarga"],{s:1,b:0});
  /* richiami */
  o+=tx(8,34,"linea Z",{s:1}).replace('x="8"','x="12"').replace(/<tspan x="8"/,'<tspan x="12"')+ld("M22 38V44")+dot(22,44)
   +tx(54,34,"titina",{s:1})+ld("M56 38L38 57")+dot(38,57)
   +tx(92,34,"miosina",{s:1})+ld("M97 38V57")+dot(97,57)
   +tx(142,34,"actina",{s:1})+ld("M150 38V52")+dot(150,52)
   +tx(44,150,"banda I",{s:1,a:"middle"})+ld("M44 145V138")+tx(114,150,"banda A",{s:1,a:"middle"})+ld("M114 145V138");
  o+=`</g>`;

  /* ================= (d) le due vie ================= */
  o+=`<g transform="translate(0,376)">`+frame(0,172);
  o+=badge(20,14,"d")+tx(32,18,"le due vie",{s:1,b:1,st:`fill:${INK}`})+tx(366,14,["terminazioni nervose del dolore","(nocicettori)"],{s:1,a:"end"});
  o+=`<g clip-path="url(#dm-cd)">`;
  /* tessuto: due fibre in cui si inserisce la terminazione */
  [[36,30],[80,30]].forEach(p=>{o+=`<rect x="236" y="${p[0]}" width="140" height="${p[1]}" rx="8" fill="url(#dm-gf)" style="opacity:.55"/><rect x="236" y="${p[0]}" width="140" height="${p[1]}" rx="8" fill="url(#dm-pt)" style="opacity:.55"/><rect x="236" y="${p[0]}" width="140" height="${p[1]}" rx="8" style="fill:none;stroke:${mx(V,70,INK)};stroke-opacity:.6;stroke-width:1.1"/>`;});
  o+=`<ellipse cx="316" cy="40" rx="9" ry="3" style="${nucS};opacity:.7"/><ellipse cx="256" cy="106" rx="9" ry="3" style="${nucS};opacity:.7"/>`;
  /* fibra sorgente + satellite */
  o+=`<rect x="14" y="36" width="46" height="72" rx="10" fill="url(#dm-gv)"/><g clip-path="url(#dm-cv)"><rect x="14" y="36" width="46" height="72" fill="url(#dm-pv)"/><rect x="22" y="36" width="3" height="72" style="fill:var(--paper);fill-opacity:.38"/>`
   +[[20,52],[54,78],[20,98]].map(p=>`<ellipse cx="${p[0]}" cy="${p[1]}" rx="3.4" ry="6.5" style="${nucS}"/>`).join("")+`</g><rect x="14" y="36" width="46" height="72" rx="10" style="fill:none;stroke:${mx(V,75,INK)};stroke-width:1.7"/>`;
  o+=`<ellipse cx="66" cy="88" rx="7.5" ry="12.5" style="fill:${mx(V,62)};stroke:${mx(V,70,INK)};stroke-width:1.4"/><ellipse cx="66.5" cy="88" rx="4" ry="7.4" style="${nucS}"/>`;
  o+=tx(14,124,["fibra e cellula","satellite"],{s:1,h:1});
  /* nervo: guaina di Schwann, assone, ramificazioni, recettori */
  const nv=mx(INK,55);
  o+=`<path d="M372 72H336M336 72C320 72 314 50 296 50H272M336 72C320 72 314 94 296 94H272M336 72H288" style="fill:none;stroke:${nv};stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round"/>`
   +`<rect x="338" y="65.5" width="40" height="13" rx="6.5" style="fill:${mx(INK,10)};stroke:${nv};stroke-width:1.2"/><path d="M338 72H378" style="stroke:${nv};stroke-width:2.8;fill:none"/><ellipse cx="355" cy="72" rx="6" ry="2.6" style="${nucS}"/>`;
  [50,94].forEach(y=>{
    o+=`<circle cx="272" cy="${y}" r="11" style="fill:${A};fill-opacity:.2"><animate attributeName="fill-opacity" values=".42;.12;.12;.42" keyTimes="0;.3;.88;1" dur="1.2s"${R}/><animate attributeName="r" values="13;10;10;13" keyTimes="0;.3;.88;1" dur="1.2s"${R}/></circle>`;
    const dd=y<60?-1:1;
    o+=`<path d="M278 ${y+dd*12}l3 ${dd*5}M266 ${y+dd*12}l-3 ${dd*5}" style="fill:none;stroke:${A};stroke-width:1.5;stroke-linecap:round"/>`;
    o+=`<circle cx="272" cy="${y}" r="4.4" style="fill:${A};stroke:var(--paper);stroke-width:1.2"/>`;
    /* recettore sulla membrana: neutro + acceso */
    const g=`M262 ${y}H257M257 ${y}l-4 -3.2M257 ${y}l-4 3.2`;
    o+=`<path d="${g}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:1.4;stroke-linecap:round"/><path d="${g}" style="fill:none;stroke:${A};stroke-width:1.8;stroke-linecap:round;stroke-opacity:1"><animate attributeName="stroke-opacity" values="1;.1;.1;1" keyTimes="0;.3;.88;1" dur="1.2s"${R}/></path>`;
  });
  o+=`<circle cx="288" cy="72" r="3.6" style="fill:${nv};stroke:var(--paper);stroke-width:1.2"/>`;
  o+=tx(368,128,["cellula di","Schwann"],{s:1,a:"end",h:1})+ld("M360 79V118");
  /* vie */
  const L1="M92 72C102 72 104 50 120 50H248",L2="M92 72C102 72 104 94 120 94H248";
  const lane=d=>`<path d="${d}" style="fill:none;stroke:${S};stroke-width:1.5;stroke-linecap:round"/>`;
  o+=`<path d="M60 72H92M74 86C84 84 90 78 92 72" style="fill:none;stroke:${S};stroke-width:1.5;stroke-linecap:round"/>`;
  o+=lane(L1)+lane(L2);
  const ah=(x,y)=>`<path d="M${x} ${y}l-6.5 -3.4v6.8z" style="fill:${S}"/>`;
  [[152,50],[203,50],[248,50],[170,94],[248,94]].forEach(p=>o+=ah(p[0],p[1]));
  [50,94].forEach(y=>{o+=`<circle cx="216" cy="${y}" r="12" style="fill:${S};fill-opacity:0"><animate attributeName="fill-opacity" values="0;0;.3;0;0" keyTimes="0;.15;.33;.5;1" dur="1.2s"${R}/></circle>`;});
  const nd=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.6" style="fill:${mx(S,18)};stroke:${S};stroke-width:1.5"/>`;
  const big=(x,y)=>`<circle cx="${x}" cy="${y}" r="6.5" style="fill:${S};stroke:var(--paper);stroke-width:1.5"/>`;
  o+=nd(120,50)+nd(120,94)+big(216,50)+big(216,94);
  o+=`<path d="M178 43.5l6.5 6.5l-6.5 6.5l-6.5 -6.5z" style="fill:${mx(S,18)};stroke:${S};stroke-width:1.5;stroke-linejoin:round"/>`;
  o+=tx(120,35,"Bradichinina",{a:"middle",b:1})+tx(178,35,"B2",{a:"middle",b:1})+tx(178,66,"recettore",{a:"middle",s:1})+tx(216,34,"NGF",{a:"middle",b:1})
   +tx(120,113,"COX-2",{a:"middle",b:1})+tx(216,114,"GDNF",{a:"middle",b:1});
  /* particelle lungo le due vie */
  [L1,L2].forEach(d=>{[0,-1.2,-2.4].forEach(b=>{const m=`<animateMotion dur="3.6s" begin="${b}s"${R} calcMode="linear" path="${d}"/>`;
    o+=`<circle class="anm" r="7" style="fill:${S};fill-opacity:.22">${m}</circle><circle class="anm" r="3.4" style="fill:${S};stroke:var(--paper);stroke-width:1">${m}</circle>`;});});
  o+=`</g>`;
  /* iperalgesia */
  o+=FT.arrow(288,110,288,122);
  o+=`<rect class="fbx k-warn" x="126" y="122" width="170" height="44" rx="2"/>`+tx(211,137,"Iperalgesia meccanica",{a:"middle",b:1})+tx(211,152,["dolore alla pressione","e al movimento"],{a:"middle",s:1,lh:12});
  o+=`</g>`;

  /* ================= legenda, messaggio, tempo ================= */
  const ky=558;
  o+=`<path class="lead" d="M8 ${ky}H372" style="stroke-opacity:.6"/>`;
  [["B2","recettore della bradichinina"],["NGF","fattore di crescita nervoso"],["COX-2","ciclo-ossigenasi 2"],["GDNF","fattore neurotrofico di derivazione gliale"]].forEach((r,i)=>{
    const y=ky+i*15;
    o+=tx(8,y+11.5,r[0],{b:1})+tx(56,y+11.5,r[1],{s:1,st:`fill:${INK};fill-opacity:.82`});
    if(i<3)o+=`<path class="lead" d="M8 ${y+15}H372" style="stroke-opacity:.25"/>`;
  });
  const my=630;
  o+=`<rect class="fbx k-info" x="8" y="${my}" width="364" height="66" rx="2" style="stroke-width:1.6;fill:${mx(V,9)}"/>`;
  o+=tx(22,my+22,"Il danno della fibra non è necessario",{b:1,fs:13});
  o+=tx(22,my+39,"può esserci, ma NGF e GDNF hanno un ruolo cruciale",{s:1,st:`fill:${INK}`});
  o+=`<path class="lead" d="M22 ${my+48}H358" style="stroke-opacity:.35"/>`;
  o+=tx(22,my+61,"fonte: dati dal ratto · Mizumura e Taguchi, 2016",{s:1});
  const X=h=>34+h*3.1,B=788,TP=728;
  o+=tx(8,714,"Andamento del dolore nel tempo (schematico)",{s:1,b:1,st:`fill:${INK}`});
  o+=`<rect x="${X(24)}" y="${TP}" width="${X(72)-X(24)}" height="${B-TP}" style="fill:${A};fill-opacity:.11"/>`;
  o+=`<path class="dash" d="M${X(24)} ${B}V${TP}M${X(72)} ${B}V${TP}" style="stroke-opacity:.6"/>`;
  o+=`<path class="fl" d="M34 ${TP-2}V${B}H374" style="stroke-width:1.2"/>`;
  [0,12,24,48,72,96].forEach(h=>{o+=`<path class="lead" d="M${X(h)} ${B}v4"/>`+tx(X(h),B+16,h?h+" h":"0",{a:"middle",s:1});});
  o+=tx(40,TP+10,"dolore",{s:1})+tx(40,B-18,"esercizio",{s:1});
  const all=FT.curve([[34,B-1],[X(12),B-4],[X(24),B-18],[X(48),B-48],[X(72),B-34],[X(96),B-12],[368,B-3]],"fw");
  const dd=all.match(/d="([^"]+)"/)[1];
  o+=`<path d="${dd}L368 ${B}L34 ${B}Z" style="fill:${A};fill-opacity:.1;stroke:none"/>`;
  o+=`<g clip-path="url(#dm-ca)"><path class="fw" d="${dd}"/></g><g clip-path="url(#dm-cb)"><path class="fw dash" d="${dd}" style="stroke:${A}"/></g>`;
  o+=tx(372,TP+16,["poi cala in","alcuni giorni"],{a:"end",s:1});
  const br=(a,b,y,col)=>`<path d="M${X(a)} ${y-4}V${y}H${X(b)}V${y-4}" style="fill:none;stroke:${col};stroke-width:1.3"/>`;
  o+=br(12,48,B+28,"var(--muted)")+tx(X(12),B+45,"comparsa: 12–48 h",{s:1});
  o+=br(24,72,B+54,A)+`<path d="M${X(72)} ${B+54}H${X(96)}" style="fill:none;stroke:${A};stroke-width:1.3;stroke-dasharray:3 3"/><path d="M${X(96)} ${B+50}V${B+54}" style="fill:none;stroke:${A};stroke-width:1.3"/>`
   +tx(X(24),B+71,"picco: 24–72 h, a volte fino a 96 h",{s:1});
  return FT.svg(380,B+80,"Tavola anatomica del dolore muscolare tardivo (DOMS) con ingrandimenti. a: muscolo dopo contrazione eccentrica in un esercizio insolito, cioè stirato mentre si contrae, con fascicoli, fascia e un capillare. b: fibra muscolare con miofibrille, nuclei periferici e una cellula satellite sotto la lamina basale. c: sarcomero a riposo e allungato sotto carico, con filamenti sottili di actina, filamenti spessi di miosina, linee Z e titina; con l'allungamento la banda I si allarga. d: fibra e cellule satelliti producono due mediatori lungo due vie. Prima via: bradichinina, recettore B2, fattore di crescita nervoso NGF. Seconda via: COX-2 (ciclo-ossigenasi 2), fattore neurotrofico di derivazione gliale GDNF. Le particelle raggiungono la terminazione nervosa libera del dolore (nocicettore), con la guaina di una cellula di Schwann e i recettori sulla membrana che si accendono, e portano all'iperalgesia meccanica, cioè dolore alla pressione e al movimento. Messaggio chiave: il danno della fibra non è necessario, può esserci; NGF e GDNF hanno un ruolo cruciale (dati dal ratto, rassegna di Mizumura e Taguchi 2016). In basso la linea temporale schematica: il dolore compare dopo 12-48 ore dall'esercizio, ha il picco tra 24 e 72 ore, a volte fino a 96, poi cala in alcuni giorni.",o);
 })()},
{id:"fig-encefalo-regioni",t:"Encefalo: le grandi regioni e che cosa fanno",c:"Sezione sagittale mediana schematica, fronte a sinistra. I colori raggruppano le regioni per famiglia: verde e azzurro il telencefalo (corteccia con i quattro lobi, nuclei della base, ippocampo), rosso il diencefalo (talamo, ipotalamo con l'ipofisi), viola e arancio il tronco encefalico (mesencefalo, ponte, bulbo), oliva il cervelletto. Il lobo temporale, i nuclei della base e l'ippocampo stanno di lato alla linea mediana: sono accennati. Sotto il bulbo continua il midollo spinale.",
 enc:["encefalo-regioni","sistema-nervoso"],gl:["Talamo","Ipotalamo","Cervelletto","Tronco encefalico"],st:/encefal|talam|cervellet|tronco|ipotalam|regioni cerebr/i,
 svg:(()=>{
  const CER="M44 160C22 128 26 70 78 42C120 18 196 16 240 40C278 62 292 108 280 146C274 160 258 170 240 170C226 170 214 166 206 160L168 156L160 158C150 158 142 160 136 166C132 186 112 198 92 196C70 194 58 182 56 172C50 170 46 166 44 160Z";
  const BG='style="fill:var(--paper)"';
  let o='<g transform="translate(4,16)">';
  /* corteccia */
  o+='<path d="'+CER+'" '+BG+'/><path d="'+CER+'" fill="#3fa35a" fill-opacity=".30" stroke="#3fa35a" stroke-width="1.6"/>';
  /* solchi che separano i lobi */
  o+='<g class="dash" fill="none"><path d="M150 20C148 40 144 60 140 76"/><path d="M246 44C240 62 236 78 234 92"/><path d="M40 154C72 138 108 134 136 138"/></g>';
  /* corpo calloso, senza etichetta */
  o+='<path d="M104 106C118 74 214 70 230 104" fill="none" class="lead" style="stroke-width:5;opacity:.45"/>';
  /* striato (accennato) */
  o+='<ellipse cx="140" cy="116" rx="20" ry="10" fill="#3b82c4" fill-opacity=".45" stroke="#3b82c4" stroke-width="1.4" stroke-dasharray="4 3"/>';
  /* ippocampo (accennato) */
  o+='<ellipse cx="108" cy="178" rx="17" ry="6" transform="rotate(-12 108 178)" fill="#2e7d4f" fill-opacity=".45" stroke="#2e7d4f" stroke-width="1.4" stroke-dasharray="4 3"/>';
  /* diencefalo */
  o+='<ellipse cx="182" cy="124" rx="20" ry="13" fill="#d9534f" fill-opacity=".55" stroke="#b33a36" stroke-width="1.4"/>';
  o+='<ellipse cx="156" cy="146" rx="11" ry="7.5" fill="#e8806f" fill-opacity=".6" stroke="#b33a36" stroke-width="1.2"/>';
  o+='<path d="M153 153L149 168" stroke="#b33a36" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="148" cy="174" rx="7" ry="5.5" fill="#e8806f" fill-opacity=".75" stroke="#b33a36" stroke-width="1.2"/>';
  /* tronco encefalico */
  const MES="M168 140C178 137 196 137 206 140L208 166L170 168Z",PON="M170 168L208 166C214 176 214 196 208 204L176 206C164 198 162 178 170 168Z",BUL="M176 206L208 204C206 218 204 228 202 238L182 238C180 228 178 218 176 206Z",MID="M182 238L202 238L200 272L184 272Z";
  [[MES,"#8a5cd6"],[PON,"#e08a2c"],[BUL,"#e08a2c"]].forEach(r=>{o+='<path d="'+r[0]+'" '+BG+'/><path d="'+r[0]+'" fill="'+r[1]+'" fill-opacity=".5" stroke="'+r[1]+'" stroke-width="1.4"/>'});
  o+='<path d="'+MID+'" fill="#8c8c8c" fill-opacity=".35" stroke="#8c8c8c" stroke-width="1.4"/>';
  /* cervelletto */
  const CB="M214 186C220 168 252 166 272 176C286 186 284 214 266 224C246 232 222 226 214 212C210 202 210 194 214 186Z";
  o+='<path d="'+CB+'" '+BG+'/><path d="'+CB+'" fill="#8a9a2b" fill-opacity=".5" stroke="#7a8a22" stroke-width="1.4"/>';
  o+='<g fill="none" stroke="#5f6b1a" stroke-width="1" opacity=".7"><path d="M222 184C238 176 258 176 272 186"/><path d="M220 198C238 190 262 190 278 200"/><path d="M222 212C240 206 260 206 274 212"/></g>';
  /* nomi dentro le forme */
  o+='<g class="ft" font-weight="600" font-size="11"><text x="54" y="112">Frontale</text><text x="196" y="52" text-anchor="middle">Parietale</text><text x="258" y="112" text-anchor="middle" font-size="10.5">Occipitale</text><text x="66" y="160" font-size="10.5">Temporale</text></g>';
  o+='<g class="ft" font-size="9.5" text-anchor="middle"><text x="189" y="190">ponte</text><text x="192" y="226" font-size="9">bulbo</text></g>';
  /* linee guida */
  o+='<g class="lead"><path d="M79.3 16L128 108"/><path d="M202 124H296"/><path d="M207 152H296"/><path d="M283 198H296"/><path d="M208 227L296 242"/><path d="M56 196L98 182"/><path d="M150 228L148 180"/></g>';
  /* etichette */
  const L=(x,y,a,b,an)=>'<text class="ft" x="'+x+'" y="'+y+'" font-weight="600" font-size="11.5"'+(an?' text-anchor="'+an+'"':'')+'>'+a+'</text>'+(b?'<text class="ft fsm" x="'+x+'" y="'+(y+13)+'"'+(an?' text-anchor="'+an+'"':'')+'>'+b+'</text>':'');
  o+=L(0,-4,"Nuclei della base","striato, in profondità");
  o+=L(300,120,"Talamo","smistamento sensitivo");
  o+=L(300,150,"Mesencefalo","riflesso pupillare");
  o+=L(300,196,"Cervelletto","coordinazione");
  o+=L(300,240,"Ponte e bulbo","respiro e circolo");
  o+='<text class="ft fsm" x="208" y="266">midollo spinale</text>';
  o+=L(0,204,"Ippocampo","memoria");
  o+=L(158,240,"Ipotalamo e ipofisi","temperatura, sete, ADH","end");
  o+='</g>';
  /* legenda delle famiglie */
  const cell=(x,y,c1,c2,n,d)=>'<rect x="'+x+'" y="'+y+'" width="210" height="34" rx="2" class="eyrow"/><rect x="'+(x+8)+'" y="'+(y+10)+'" width="7" height="14" fill="'+c1+'" fill-opacity=".7"/><rect x="'+(x+15)+'" y="'+(y+10)+'" width="7" height="14" fill="'+c2+'" fill-opacity=".7"/><text class="ft" x="'+(x+30)+'" y="'+(y+15)+'" font-weight="600" font-size="11.5">'+n+'</text><text class="ft fsm" x="'+(x+30)+'" y="'+(y+28)+'">'+d+'</text>';
  o+=cell(8,302,"#3fa35a","#3b82c4","Telencefalo","corteccia, nuclei della base");
  o+=cell(222,302,"#d9534f","#e8806f","Diencefalo","talamo, ipotalamo");
  o+=cell(8,340,"#8a5cd6","#e08a2c","Tronco encefalico","mesencefalo, ponte, bulbo");
  o+=cell(222,340,"#8a9a2b","#8a9a2b","Cervelletto","dietro al tronco");
  o+='<text class="ft fsm" x="220" y="392" text-anchor="middle">schema non in scala · grigio: midollo spinale, fuori dall\'encefalo</text>';
  return FT.svg(440,400,"Sezione sagittale schematica dell'encefalo con le regioni colorate per famiglia: corteccia con lobi frontale, parietale, temporale e occipitale, nuclei della base, ippocampo, talamo, ipotalamo con ipofisi, mesencefalo, ponte, bulbo, cervelletto e midollo spinale, ciascuna con la sua funzione principale",o)})()},
{id:"fig-encefalo-onda",t:"Una decisione accende tutto l'encefalo",c:"Idea di uno studio del 2025 su topi che sceglievano da che parte girare una rotella guardando uno stimolo visivo: l'attività parte dalle aree visive della corteccia occipitale, si estende a regioni del mesencefalo e del rombencefalo, che codificano anche la scelta; infine i segnali del movimento imminente compaiono in quasi tutto l'encefalo e quelli della ricompensa sono molto diffusi. La decisione non sta in un solo «centro». Schema su sagoma umana, non in scala.",
 enc:["encefalo-regioni"],gl:["Neuropixels"],st:/decisione|mappa cerebrale|brain-wide|neuropixels/i,
 svg:(()=>{
  const CER="M44 160C22 128 26 70 78 42C120 18 196 16 240 40C278 62 292 108 280 146C274 160 258 170 240 170C226 170 214 166 206 160L168 156L160 158C150 158 142 160 136 166C132 186 112 198 92 196C70 194 58 182 56 172C50 170 46 166 44 160Z";
  const DI="M162 124C162 112 200 110 204 124C206 136 196 146 182 146C168 146 162 136 162 124Z";
  const MES="M168 146C178 143 196 143 206 146L208 166L170 168Z",ROMB="M170 168L208 166C214 176 214 196 208 204C206 218 204 228 202 238L182 238C180 222 176 210 172 204C164 194 163 178 170 168Z",CB="M214 186C220 168 252 166 272 176C286 186 284 214 266 224C246 232 222 226 214 212C210 202 210 194 214 186Z";
  const OCC="M246 30L300 30L300 200L230 200L232 150L234 100Z";
  const BG='style="fill:var(--paper)"';
  const shape=(d,c,op,extra)=>'<path d="'+d+'" fill="'+c+'" fill-opacity="'+op+'" stroke="'+c+'" stroke-width="1.4"'+(extra||'')+'/>';
  let o='<defs><clipPath id="encclip"><path d="'+CER+'"/></clipPath></defs>';
  o+='<g transform="translate(6,22) scale(.82)">';
  /* strato fisso: regioni tenui */
  o+='<path d="'+CER+'" '+BG+'/>'+shape(CER,"#3fa35a",".14");
  o+='<path d="'+OCC+'" clip-path="url(#encclip)" fill="#3fa35a" fill-opacity=".22"/><path d="M246 44C240 62 236 78 234 92" class="dash" fill="none"/>';
  o+=shape(DI,"#d9534f",".22");
  [[MES,"#8a5cd6"],[ROMB,"#e08a2c"],[CB,"#8a9a2b"]].forEach(r=>{o+='<path d="'+r[0]+'" '+BG+'/>'+shape(r[0],r[1],".22")});
  /* occhio e via visiva */
  o+='<circle cx="14" cy="150" r="11" fill="none" class="fl"/><circle cx="10" cy="150" r="4.5" class="fv"/>';
  o+='<path d="M26 150C70 150 130 142 166 132M200 128C222 124 238 120 254 116" class="dash" fill="none"/>';
  /* strato animato */
  o+='<g class="ans"><path d="'+OCC+'" clip-path="url(#encclip)" fill="#3fa35a" fill-opacity=".75"/><path d="M26 150C70 150 130 142 166 132M200 128C222 124 238 120 254 116" fill="none" stroke="#3fa35a" stroke-width="3" stroke-linecap="round"/></g>';
  o+='<g class="ans s2">'+shape(MES,"#8a5cd6",".8")+shape(ROMB,"#e08a2c",".8")+shape(CB,"#8a9a2b",".8")+'</g>';
  o+='<g class="ans s3">'+shape(CER,"#3fa35a",".55")+shape(DI,"#d9534f",".8")+shape(MES,"#8a5cd6",".8")+shape(ROMB,"#e08a2c",".8")+shape(CB,"#8a9a2b",".8")+'</g>';
  /* numeri dei passi, sempre visibili */
  const badge=(x,y,n)=>'<circle cx="'+x+'" cy="'+y+'" r="11" style="fill:var(--paper)" stroke="var(--ink)" stroke-width="1.4"/><text class="ft" x="'+x+'" y="'+(y+4.5)+'" text-anchor="middle" font-weight="600" font-size="13">'+n+'</text>';
  o+=badge(258,90,1)+badge(242,200,2)+badge(110,84,3);
  o+='</g>';
  /* etichette della sagoma */
  o+='<g class="ft fsm"><text x="8" y="178">occhio</text><text x="128" y="244">mesencefalo e</text><text x="128" y="256">rombencefalo</text></g>';
  o+='<path d="M169.7 228L168 204" class="lead"/>';
  /* tabella dei passi */
  const row=(y,n,c,a,b,d,cls)=>'<rect x="252" y="'+y+'" width="182" height="62" rx="2" class="eyrow"/><rect x="252" y="'+y+'" width="4" height="62" fill="'+c+'"/><rect class="'+cls+'" x="252" y="'+y+'" width="182" height="62" rx="2" fill="none" stroke="'+c+'" stroke-width="2"/><text class="ft" x="266" y="'+(y+17)+'" font-weight="600" font-size="11.5">'+n+' · '+a+'</text><text class="ft fsm" x="266" y="'+(y+32)+'">'+b+'</text><text class="ft fsm" x="266" y="'+(y+46)+'">'+d+'</text>';
  o+=row(10,1,"#3fa35a","Stimolo visivo","si accendono prima le aree","visive, nel lobo occipitale","ans");
  o+=row(80,2,"#e08a2c","Scelta","l'attività si estende a","mesencefalo e rombencefalo","ans s2");
  o+=row(150,3,"#d9534f","Movimento e ricompensa","movimento: quasi ovunque;","ricompensa: molto diffusa","ans s3");
  o+='<rect x="8" y="272" width="424" height="28" rx="2" class="eyrow"/><text class="ft" x="220" y="290" text-anchor="middle" font-size="11">dati su topi: 621.733 neuroni, 279 aree</text>';
  return FT.svg(440,306,"Sagoma schematica dell'encefalo in tre passi: lo stimolo visivo accende prima la corteccia occipitale, poi l'attività si estende a mesencefalo e rombencefalo, che codificano anche la scelta, infine il segnale del movimento compare in quasi tutto l'encefalo e quello della ricompensa è molto diffuso. Dati su topi: 621.733 neuroni, 279 aree",o)})()},
{id:"fig-cuore-cervello",t:"Cuore e cervello: tre vie di dialogo",c:"Cuore e cervello si parlano in entrambe le direzioni, per via neurale, biochimica e meccanica. Se il dialogo si altera, la malattia di un organo può danneggiare l'altro: Takotsubo, ictus e cuore, scompenso, demenza, depressione.",
 enc:["cuore-cervello","sistema-nervoso"],gl:["Baroriflesso","Variabilità della frequenza cardiaca"],st:/cuore.cervello|neurocardiolog|baroriflesso|autonom/i,
 svg:(()=>{
    const rows=[
   {n:"1 Neurale",s:"la più rapida",d:["simpatico (ganglio stellato,","noradrenalina) e","parasimpatico (vago)"],u:["barocettori (baroriflesso),","via nucleo del tratto solitario"]},
   {n:"2 Biochimica",s:"via del sangue",d:["catecolamine e cortisolo","(asse ipotalamo-ipofisi-","surrene)"],u:["peptidi natriuretici,","neuropeptide Y,","citochine infiammatorie"]},
   {n:"3 Meccanica",s:"pressione e respiro",d:["il respiro accoppia","cuore e cervello","(in entrambe le direzioni)"],u:["pressione e pulsazione","sentite dai barocettori","(canali PIEZO)"],bi:1}
  ];
  const T=FT.text,A=FT.arrow;
  let o='';
  /* encefalo */
  const BR="M104 62C92 40 104 16 138 10C170 4 214 8 232 26C250 42 244 62 228 68C222 76 206 76 198 70L168 70C160 80 138 84 124 76C114 72 108 68 104 62Z";
  o+='<path d="'+BR+'" fill="#3fa35a" fill-opacity=".26" stroke="#3fa35a" stroke-width="1.6"/>';
  o+='<path class="dash" fill="none" d="M170 70C168 56 176 40 190 32"/>';
  o+=T(112,42,"prefrontale",{sm:1})+T(180,24,"insula",{sm:1})+T(176,59,"amigdala",{sm:1});
  o+=T(256,28,["Rete autonomica","centrale: insula,","amigdala, corteccia","prefrontale"],{sm:1,b:1});
  o+=T(96,40,"Cervello",{a:"end",b:1});
  /* cuore */
  const H="M220 404C196 386 168 368 168 350C168 336 180 330 192 332C204 334 214 342 220 350C226 342 236 334 248 332C260 330 272 336 272 350C272 368 244 386 220 404Z";
  o+='<path d="'+H+'" fill="#d9534f" fill-opacity=".28" stroke="#d9534f" stroke-width="1.8"/>';
  o+=T(160,372,"Cuore",{a:"end",b:1});
  o+=T(284,366,["nodo del seno, vasi","e barocettori"],{sm:1});
  /* frecce cervello-corsie-cuore */
  o+=A(210,82,210,98)+A(230,98,230,82);
  o+=A(188,322,188,333,{h:5})+A(252,333,252,322,{h:5});
  rows.forEach((r,i)=>{
    const y=102+i*74;
    o+='<rect class="eyrow" x="8" y="'+y+'" width="424" height="70" rx="2"/><rect x="8" y="'+y+'" width="4" height="70" style="fill:var(--muted)"/>';
    o+=T(22,y+26,r.n,{b:1})+T(22,y+42,r.s,{sm:1});
    o+=T(128,y+15,"Cervello → cuore",{sm:1,b:1})+T(128,y+28,r.d,{sm:1});
    o+=T(298,y+15,"Cuore → cervello",{sm:1,b:1})+T(298,y+28,r.u,{sm:1});
    o+=A(116,y+12,116,y+58)+A(284,y+58,284,y+12);
    o+='<path class="dash" fill="none" d="M272 '+(y+8)+'V'+(y+62)+'"/>';
    o+='<rect class="ans'+(i?" s"+(i+1):"")+'" x="8" y="'+y+'" width="424" height="70" rx="2" fill="var(--scrub)" fill-opacity=".08" stroke="var(--scrub)" stroke-width="2"/>';
  });
  return FT.svg(440,408,"Il cervello in alto, il cuore in basso e tre corsie con frecce nei due sensi: via neurale (simpatico, vago, barocettori), via biochimica (catecolamine, cortisolo, peptidi natriuretici, citochine) e via meccanica (pressione, canali PIEZO, respiro).",o);
 })()},{id:"fig-takotsubo",t:"Takotsubo: dal cervello al ventricolo",c:"Può imitare un infarto (dolore, ECG e troponina alterati) ma le coronarie non hanno un'ostruzione responsabile; di solito regredisce.",enc:["takotsubo","cuore-cervello"],gl:["Sindrome di Takotsubo","Catecolamine"],st:/takotsubo|cuore spezzato|ballooning/i,
svg:FT.svg(440,490,"Catena della sindrome di Takotsubo in quattro passi: stress emotivo o fisico; rete autonomica centrale con insula, amigdala e corteccia prefrontale; scarica di catecolamine; ventricolo sinistro con apice dilatato e base che si contrae, a confronto con il ventricolo normale.",
 FT.box(36,6,398,40,"Fattori scatenanti","stress emotivo o fisico, anche un evento positivo ('happy heart')","")+
 FT.dot(18,26,"1")+
 FT.arrow(235,46,235,62)+
 FT.box(36,62,398,58,"Rete autonomica centrale",["insula, amigdala più attiva, corteccia prefrontale meno efficace","asse ipotalamo-ipofisi-surrene e sistema simpatico"],"")+
 FT.dot(18,91,"2")+
 FT.arrow(235,120,235,136)+
 FT.box(36,136,398,58,"Scarica di catecolamine",["spasmo coronarico, microvasi meno reattivi,","infiammazione, metabolismo del miocardio alterato"],"warn")+
 FT.dot(18,165,"3")+
 FT.arrow(235,194,235,210)+
 FT.dot(18,234,"4")+
 FT.text(235,222,"Ventricolo sinistro in sistole",{a:"middle",b:true})+
 /* normale */
 FT.text(110,246,"Normale",{a:"middle",sm:true})+
 `<path class="fbx k-ok" d="M78 256C68 292 80 346 110 380C140 346 152 292 142 256Z"/>`+
 `<path class="fl dash" d="M90 262C84 292 92 336 110 366C128 336 136 292 130 262"/>`+
 FT.arrow(70,310,86,310,{h:5})+FT.arrow(150,310,134,310,{h:5})+FT.arrow(110,392,110,376,{h:5})+
 FT.text(110,408,["si contrae","in modo uniforme"],{a:"middle",sm:true})+
 /* takotsubo */
 FT.text(335,246,"Takotsubo",{a:"middle",sm:true})+
 `<path class="fbx" d="M310 256C308 278 302 292 292 312C268 342 288 384 335 384C382 384 402 342 378 312C368 292 362 278 360 256Z"/>`+
 `<path d="M290 316C270 344 290 384 335 384C380 384 400 344 380 316C360 330 310 330 290 316Z" fill="#c0392b" fill-opacity=".35"/>`+
 `<path class="fl dash" d="M318 262C318 280 316 296 308 306M352 262C352 280 354 296 362 306"/>`+
 FT.arrow(300,284,314,284,{h:5})+FT.arrow(370,284,356,284,{h:5})+
 FT.arrow(280,362,266,372,{h:5,dash:true})+FT.arrow(390,362,404,372,{h:5,dash:true})+
 FT.text(335,356,"apice",{a:"middle",sm:true,b:true}).replace('class="ft fsm','style="fill:var(--ink)" class="ft fsm')+
 FT.text(335,368,"dilatato",{a:"middle",sm:true,b:true}).replace('class="ft fsm','style="fill:var(--ink)" class="ft fsm')+
 FT.text(335,408,["base ipercontrattile, apice fermo,","forma di ampolla (takotsubo)"],{a:"middle",sm:true})+
 FT.text(235,436,"Coronarie senza ostruzione responsabile",{a:"middle",sm:true})+
 FT.box(36,446,398,38,["1-4% dei sospetti di sindrome coronarica acuta","circa 90% donne, soprattutto dopo la menopausa"],null,"")+
 `<g class="vf k1"><rect class="fs" x="36" y="6" width="398" height="40" rx="2"/></g>`+
 `<g class="vf k2"><rect class="fs" x="36" y="62" width="398" height="58" rx="2"/></g>`+
 `<g class="vf k3"><rect class="fs" x="36" y="136" width="398" height="58" rx="2"/></g>`+
 `<g class="vf k4"><rect class="fs" x="276" y="248" width="120" height="142" rx="2"/></g>`)},
{id:"fig-creatina-creatinina",t:"Creatina: muscolo, creatinina ed esami del rene",c:"La creatina entra nel muscolo, una piccola parte diventa creatinina e passa nel sangue: la creatininemia sale un poco senza che il rene sia per forza danneggiato.",
 enc:["creatina-adulti","es-creatinina"],gl:["Creatina monoidrato","Creatinina","Cistatina C"],st:/creatina|creatinina|integrator|cistatina/i,
 svg:(()=>{
  const T=FT.text,A=FT.arrow;let o='';
  /* muscolo */
  const M="M14 78C18 52 48 40 76 44C102 48 120 60 122 82C120 104 98 116 70 114C40 116 12 104 14 78Z";
  o+='<path d="'+M+'" fill="#d9534f" fill-opacity=".26" stroke="#d9534f" stroke-width="1.6"/>';
  o+='<path class="dash" fill="none" d="M30 80C52 66 80 66 106 82M30 94C52 84 80 84 104 96"/>';
  o+='<path class="ans" fill="none" stroke="var(--scrub)" stroke-width="2.4" d="'+M+'"/>';
  o+=T(68,30,"Muscolo",{a:"middle",b:1});
  o+=T(68,130,["creatina monoidrato","3-5 g al giorno"],{a:"middle",sm:1});
  o+=T(68,160,"fosfocreatina ↑",{a:"middle",sm:1,b:1});
  /* rene e vaso */
  const K="M216 52C192 52 184 72 186 94C188 116 204 130 220 124C226 120 224 112 218 108C212 104 212 94 218 90C224 86 228 76 226 66C226 58 224 52 216 52Z";
  o+='<g transform="translate(20 0)"><path d="'+K+'" fill="#2f8f8a" fill-opacity=".28" stroke="#2f8f8a" stroke-width="1.6"/></g>';
  o+=T(232,30,"Rene",{a:"middle",b:1});
  o+='<path class="fl" d="M150 150C190 150 216 150 240 130" fill="none"/>';
  o+=T(160,166,"vaso (sangue)",{sm:1});
  o+=A(126,86,198,86,{dash:1})+T(162,78,"creatinina",{a:"middle",sm:1});
  o+='<g class="ans s2"><path fill="none" stroke="var(--scrub)" stroke-width="2.4" d="M126 86H196"/><path transform="translate(20 0)" fill="none" stroke="var(--scrub)" stroke-width="2.4" d="'+K+'"/></g>';
  /* provetta */
  o+='<rect class="fbx" x="296" y="40" width="28" height="82" rx="2"/><rect x="299" y="82" width="22" height="37" rx="10" fill="#d9534f" fill-opacity=".4"/>';
  o+='<rect class="ans s3" x="292" y="36" width="36" height="90" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2"/>';
  o+=T(310,30,"Esame",{a:"middle",b:1});
  o+=T(310,140,"creatininemia ↑",{a:"middle",sm:1,b:1});
  /* bilancia */
  o+='<path class="fl" d="M396 70V124M380 124H412M374 78H418"/><path class="fl" d="M374 78L366 98H382ZM418 78L410 98H426Z"/>';
  o+=T(396,60,"eGFR ↓?",{a:"middle",sm:1});
  o+=T(396,142,["filtrato reale","invariato?"],{a:"middle",sm:1,b:1});
  o+='<rect class="ans s3" x="360" y="52" width="72" height="96" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2"/>';
  /* tabella */
  const R=[
   ["1-2","Integratore e forza: più fosfocreatina (ricicla l'ATP); nel trial","Chun 2026, 12 sett.: massa magra +1,1 / +1,7 kg contro circa 0 col placebo"],
   ["","",""],
   ["3","Ogni giorno una piccola parte della creatina diventa creatinina,","che passa nel sangue"],
   ["4","Creatininemia +0,13 mg/dL circa: l'eGFR può scendere,","non prova danno. Cistatina C se serve; avvisare il medico"]
  ];
  const rows=[R[0],R[2],R[3]],hs=[0,1,2];
  rows.forEach((r,i)=>{
    const y=176+i*40;
    o+='<rect class="eyrow" x="8" y="'+y+'" width="424" height="36" rx="2"/>';
    o+='<rect class="ans'+(i?" s"+(i+1):"")+'" x="8" y="'+y+'" width="424" height="36" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2"/>';
    o+=T(16,y+22,r[0],{b:1});
    o+=T(40,y+15,[r[1],r[2]],{sm:1,lh:12});
  });
  return FT.svg(440,300,"Schema in tre passi: la creatina entra nel muscolo e alza la fosfocreatina; una piccola parte diventa creatinina nel sangue; la creatininemia sale un poco e l'eGFR può scendere senza che il filtrato reale cambi per forza.",o);
 })()},
{id:"fig-creatina-perimenopausa",t:"Trial in perimenopausa: schema e risultati",c:"Tre gruppi, tre tempi, tre misure: il segnale su ossigenazione prefrontale e sonno è esplorativo e viene da sei settimane.",
 enc:["creatina-perimenopausa","creatina-adulti"],gl:["Perimenopausa","NIRS","Test di Stroop"],st:/perimenopaus|menopaus|creatina.*donne|stroop/i,
 svg:(()=>{
  const T=FT.text,B=FT.box,A=FT.arrow;let o='';
  const ring=(c,x,y,w,h)=>'<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2"/>';
  /* gruppi */
  o+=B(8,26,112,116,["51 donne","in perimenopausa"],["46 ± 5 anni"],"");
  [["Creatina (18)","carico 20 g al giorno, poi circa 4,5 g + allenamento","info"],["Placebo (20)","stesso schema, con placebo",""],["Controllo (13)","nessun allenamento",""]].forEach((g,i)=>{
   const y=26+i*41;
   o+=A(124,y+17,134,y+17,{h:6});
   o+=B(134,y,298,35,g[0],g[1],g[2]);
  });
  o+='<path class="fl" d="M120 84H124M124 43V125"/>';
  o+=ring('ans',4,22,432,124);
  /* linea del tempo */
  o+='<path class="fl" d="M56 176H372"/>';
  [[56,"Inizio",[]],[220,"Prima dell'allenamento",["5 giorni di carico:","20 g al giorno","(creatina e placebo)"]],[372,"Dopo 6 settimane",["circa 4,5 g al giorno","+ forza ad alta intensità","2 volte a settimana"]]].forEach(p=>{
   o+='<circle class="fbx" cx="'+p[0]+'" cy="176" r="7"/>';
   o+=T(p[0],162,p[1],{a:"middle",b:1,sm:1});
   if(p[2].length)o+=T(p[0],196,p[2],{a:"middle",sm:1,lh:12});
  });
  o+=ring('ans s2',4,148,432,92);
  /* misure */
  o+=T(8,254,"Misure",{b:1,sm:1});
  [["Cognizione",["Stroop,","memoria di Rey"]],["Ossigenazione",["corteccia prefrontale","(NIRS)"]],["Sonno e sintomi",["braccialetto"]]].forEach((m,i)=>{
   o+=B(8+i*144,260,136,52,m[0],m[1],"");
  });
  /* risultati */
  o+='<rect class="eyrow" x="8" y="324" width="424" height="104" rx="2"/>';
  o+=ring('ans s3',4,320,432,112);
  o+=T(18,342,"Risultati dell'abstract",{b:1});
  o+=T(18,361,["Ossigenazione prefrontale: +0,32% creatina contro −1,62% placebo","Costanza del sonno: +7,4 punti percentuali","Stroop: nessuna differenza tra i gruppi"],{sm:1,lh:15});
  o+=T(18,418,"Esplorativo, 6 settimane, abstract letto",{sm:1,b:1});
  return FT.svg(440,438,"Schema del trial in perimenopausa: 51 donne di 46 ± 5 anni divise in creatina (18), placebo (20) e controllo senza allenamento (13); linea del tempo con inizio, prima dell'allenamento dopo 5 giorni di carico e dopo 6 settimane; misure di cognizione, ossigenazione prefrontale e sonno; risultati esplorativi dell'abstract.",o);
 })()},
{id:"fig-anest-inalatori",t:"Anestetici inalatori: dal vaporizzatore al confronto tra agenti",c:"Gli inalatori entrano ed escono con il respiro, perciò si erogano con vaporizzatore e circuito e i gas di scarto vanno evacuati (scavenging). Ogni agente ha un punto di forza e un rischio da sorvegliare; il protossido si espande negli spazi chiusi e tutti i volatili possono scatenare l'ipertermia maligna.",
 enc:["anest-inalatori"],gl:["Anestetico volatile"],st:/inalator|volatil|sevoflurano|isoflurano|desflurano|protossido|xeno|vaporizzator|scavenging/i,
 svg:(()=>{
  const T=FT.text;let o="";
  /* 1. percorso del gas */
  o+=T(8,14,"1  Il percorso: entra ed esce con il respiro",{sm:true,b:true});
  const fx=[7,117,227,337],fw=96,fy=22,fh=60;
  const fl=[["Vaporizzatore",["dall'apparecchio","di anestesia"]],["Paziente",["inala: mantiene","l'anestesia"]],["Espirazione",["si elimina","con il respiro"]],["Evacuazione",["scavenging: meno","esposizione","del personale"]]];
  fl.forEach((f,i)=>{o+=FT.box(fx[i],fy,fw,fh,f[0],f[1],"");if(i<3)o+=FT.arrow(fx[i]+fw+1,fy+fh/2,fx[i+1]-1,fy+fh/2,{h:6});});
  /* 2. confronto */
  const Y=104;
  o+=T(8,Y,"2  Confronto tra agenti",{sm:true,b:true});
  const X=[8,104,268],W=[92,160,164],G=3;
  let y=Y+8;
  ["Agente","Punto di forza","Attenzione"].forEach((h,i)=>{o+=`<rect class="eyrow" x="${X[i]}" y="${y}" width="${W[i]}" height="22" rx="2"/>`+T(X[i]+W[i]/2,y+15,h,{a:"middle",b:true,sm:true});});
  y+=22+G;
  const rows=[
   [["Sevoflurano"],"volatile",["odore dolce e gradevole:","induzione inalatoria","nei bambini"],"warn",["flussi molto bassi e alcuni","assorbitori di CO2:","composto A, nefrotossico","nel ratto"]],
   [["Isoflurano"],"volatile",["mantiene bene la gittata","cardiaca; mantenimento"],"",["odore pungente"]],
   [["Desflurano"],"volatile",["risveglio molto rapido"],"warn",["vaporizzatore riscaldato","(Tec 6); tachicardia;","irrita le vie aeree"]],
   [["Protossido","d'azoto"],"gas",["analgesia e adiuvante;","inizio e fine rapidi;","effetto del secondo gas"],"alarm",["si espande negli spazi chiusi:","pneumotorace, occlusione","intestinale, orecchio medio;","ipossia da diffusione a fine","anestesia; ↑ nausea e vomito;","inattiva la vitamina B12"]],
   [["Xeno"],"gas",["non pungente, risveglio","rapido, pochi effetti","emodinamici"],"",["costoso: poco usato"]]
  ];
  rows.forEach(r=>{
    const n=Math.max(r[0].length+1,r[2].length,r[4].length),h=n*12.5+12;
    const cell=(i,k)=>`<rect class="fbx${k?" k-"+k:""}" x="${X[i]}" y="${y}" width="${W[i]}" height="${h}" rx="2"/>`;
    const ty=(L)=>Math.round((y+h/2-(L*12.5)/2+9.5)*10)/10;
    o+=cell(0,"")+T(X[0]+8,ty(r[0].length+1),r[0],{sm:true,b:true,lh:12.5})+T(X[0]+8,ty(r[0].length+1)+r[0].length*12.5,r[1],{sm:true});
    o+=cell(1,"")+T(X[1]+8,ty(r[2].length),r[2],{sm:true});
    o+=cell(2,r[3])+T(X[2]+8,ty(r[4].length),r[4],{sm:true});
    y+=h+G;
  });
  y+=6;
  o+=FT.box(8,y,424,40,"Volatili e succinilcolina: possono scatenare l'ipertermia maligna","sorvegliare temperatura ed EtCO2: un rialzo improvviso va riferito subito","alarm");
  y+=44;
  o+=FT.box(8,y,424,40,"Prima di ogni seduta","vaporizzatore (livello e tipo), circuito, assorbitore di CO2, evacuazione","info");
  y+=48;
  return FT.svg(440,y,"Schema degli anestetici inalatori: percorso dal vaporizzatore al paziente, all'espirazione e all'evacuazione dei gas di scarto; tabella di confronto tra sevoflurano, isoflurano, desflurano, protossido d'azoto e xeno con punto di forza e rischio; avviso che tutti i volatili possono scatenare l'ipertermia maligna e controlli prima della seduta.",o);
 })()},
{id:"fig-anest-induzione",t:"Anestetici endovenosi: confronto per pressione e respiro",c:"Per ogni farmaco di induzione o sedazione cambiano i rischi: pressione e respiro. L'etomidato conserva di solito la pressione e la ketamina di solito la alza (ma nel paziente critico può abbassarla); propofol, tiopentale, midazolam e dexmedetomidina possono abbassarla.",
 enc:["anest-induzione"],gl:["Flumazenil"],st:/anestetic|propofol|ketamina|etomidato|induzione|sedazione/i,
 svg:(()=>{
  const T=FT.text;
  const X=[8,102,196,290],W=[90,92,92,142],Y0=36,H=36,G=3;
  const rows=[
   ["Propofol",["warn","↓ pressione"],["warn","respiro depresso"],["emulsione lipidica:","asepsi"]],
   ["Tiopentale",["warn","↓ pressione"],["warn","respiro depresso"],["no in porfiria","acuta"]],
   ["Etomidato",["ok","pressione stabile"],["",["poca depressione","(apnea possibile)"]],["può sopprimere surrene;","mioclonie"]],
   ["Ketamina",["",["pressione ↑","(↓ nel critico)"]],["",["poca depressione","(non protegge)"]],["reazioni al risveglio;","analgesia"]],
   ["Midazolam",["warn",["↓ pressione","(di solito lieve)"]],["warn","respiro depresso"],["flumazenil dura meno:","rischio risedazione"]],
   [["Dexmede-","tomidina"],["warn","↓ pressione"],["ok",["poca depressione","respiratoria"]],["bradicardia",""]]
  ];
  let o="";
  ["Farmaco","1 Pressione","2 Respiro","3 Da ricordare"].forEach((h,i)=>{
    o+=`<rect class="eyrow" x="${X[i]}" y="6" width="${W[i]}" height="26" rx="2"/>`+T(X[i]+W[i]/2,23,h,{a:"middle",b:true,sm:true});
  });
  rows.forEach((r,j)=>{
    const y=Y0+j*(H+G);
    o+=`<rect class="fbx" x="${X[0]}" y="${y}" width="${W[0]}" height="${H}" rx="2"/>`+T(X[0]+W[0]/2,y+(Array.isArray(r[0])?16:22),r[0],{a:"middle",b:true,sm:true,lh:12});
    for(let c=1;c<3;c++){
      const [k,s]=r[c];
      o+=`<rect class="fbx${k?" k-"+k:""}" x="${X[c]}" y="${y}" width="${W[c]}" height="${H}" rx="2"/>`+T(X[c]+W[c]/2,y+(Array.isArray(s)?16:22),s,{a:"middle",sm:true,lh:12});
    }
    const d=r[3];
    o+=`<rect class="fbx" x="${X[3]}" y="${y}" width="${W[3]}" height="${H}" rx="2"/>`+T(X[3]+6,y+(d[1]?15:22),d[1]?d:[d[0]],{sm:true,lh:12});
  });
  const yb=Y0+6*(H+G)+4,hb=H*6+G*5;
  const hl=(c,cl)=>`<rect class="${cl} fs" x="${X[c]-2}" y="3" width="${W[c]+4}" height="${hb+36}" rx="2" fill="none" style="stroke-width:2"/>`;
  o+=hl(1,"ans")+hl(2,"ans s2")+hl(3,"ans s3");
  o+=FT.box(8,yb+2,424,34,"Sempre: ECG, pressione, SpO2, capnografia","vie aeree e ossigeno pronti","info");
  return FT.svg(440,yb+44,"Matrice di confronto dei farmaci per induzione e sedazione (propofol, tiopentale, etomidato, ketamina, midazolam, dexmedetomidina) per effetto su pressione, respiro e punto da ricordare; in basso il monitoraggio sempre necessario.",o);
 })()},
{id:"fig-creatina-cognizione",t:"Creatina e cognizione negli over 55: dalla ricerca ai 6 studi",c:"Da 2897 articoli restano 6 studi: due di intervento, quattro trasversali. Il segnale è debole e non prova una causa.",
 enc:["creatina-cognizione-anziani"],gl:["Creatina monoidrato","Revisione sistematica","Studio trasversale","MMSE"],st:/creatina|cognizion/i,
 svg:(()=>{
  const T=FT.text,B=FT.box,A=FT.arrow;let o='';
  const ring=(c,x,y,w,h)=>'<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2"/>';
  /* imbuto: 5 passi */
  const S=[["2897","trovati in","8 banche dati",""],["−961","doppioni","tolti",""],["−1837","scartati su","titolo/abstract",""],["98","testi completi","letti",""],["6 studi","1542 persone","55,7% donne","info"]];
  S.forEach((s,i)=>{
   const x=8+i*88;
   o+=B(x,22,76,58,s[0],[s[1],s[2]],s[3]);
   if(i)o+=A(x-12,51,x-1,51,{});
  });
  o+=T(220,14,"Revisione sistematica, adulti dai 55 anni in su",{a:"middle",sm:1,b:1});
  o+=ring('ans',4,18,172,66)+ring('ans s2',180,18,260,66);
  o+=ring('ans s2',356,18,80,66);
  /* due blocchi */
  o+=B(8,98,206,84,"2 studi di intervento (doppio cieco)",["Alves 2013: 56 donne, 5 g/die","24 sett.: nessun effetto","McMorris 2007: 32 persone, 20 g/die","1 sett.: effetto su parte delle prove"],"");
  o+=B(222,98,210,84,"4 studi trasversali",["dieta stimata; Machado 2022 e 2023,","Oliveira 2023, Ostojic 2021 (n = 1340):","più creatina si associa a più","attenzione, memoria e velocità"],"");
  /* qualità */
  o+=T(8,200,"Qualità (Downs e Black modificata)",{b:1,sm:1});
  const W=424/6;
  o+=B(8,208,W,30,"1 buona","","ok")+B(8+W,208,2*W,30,"2 discreta","","warn")+B(8+3*W,208,3*W,30,"3 scarsa","","alarm");
  o+=ring('ans s3',4,204,432,38);
  /* messaggio */
  o+=B(8,250,424,46,["Segnale debole: studi pochi, eterogenei,","per lo più trasversali (non provano causa)"],"Il MMSE non cambia in nessuno studio che lo ha usato","warn");
  return FT.svg(440,304,"Schema: da 2897 articoli, tolti 961 doppioni e scartati 1837 su titolo e abstract, 98 testi letti e 6 studi inclusi con 1542 partecipanti; due studi di intervento e quattro trasversali; qualità 1 buona, 2 discreta, 3 scarsa; segnale debole, il MMSE non cambia.",'<g transform="translate(0 4)">'+o+'</g>');
 })()},
{id:"fig-creatina-metabolismo",t:"Da dove viene la creatina e dove va",c:"Due fonti, sintesi nel corpo e dieta, portano la creatina al muscolo; lì rigenera l'ATP e la parte consumata esce come creatinina nelle urine.",
 enc:["creatina-popolazione"],gl:["Creatina monoidrato","Fosfocreatina","Guanidinoacetato","SAM"],st:/creatina|creatinina/i,
 svg:(()=>{
  const T=FT.text,B=FT.box,A=FT.arrow;let o='';
  const ring=(c,x,y,w,h)=>'<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2"/>';
  o+=T(8,16,"Fonte 1: sintesi nel corpo",{sm:1,b:1})+T(312,16,"Fonte 2: dieta",{sm:1,b:1});
  o+=B(8,24,128,62,"1 Rene",["glicina + arginina","→ ornitina + GAA"],"");
  o+=B(160,24,128,62,"2 Fegato",["GAA + SAM","→ creatina + SAH"],"");
  o+=B(312,24,120,62,"3 Dieta",["carne e pesce:","creatina"],"");
  o+=A(136,55,160,55,{})+T(148,44,"GAA",{a:"middle",sm:1});
  o+=ring('ans',4,20,288,70)+ring('ans s2',308,20,128,70);
  o+=A(224,86,224,130,{})+T(230,112,"creatina",{sm:1});
  o+=FT.elbow([[372,86],[372,108],[280,108],[280,130]])+T(326,103,"creatina",{a:"middle",sm:1});
  o+=B(60,130,240,62,"4 Muscolo",["creatina ⇄ fosfocreatina","ADP → ATP (creatinchinasi)"],"info");
  o+=ring('ans s3',56,126,248,70);
  o+=A(300,161,340,161,{});
  o+=B(340,130,92,62,"5 Urina",["creatinina","(dal muscolo)","eliminata dal rene"],"");
  o+=B(8,212,424,34,"Due fonti: sintesi e dieta","","");
  o+=T(220,266,"La fosfocreatina rigenera l'ATP dall'ADP; la creatinina",{a:"middle",sm:1});
  o+=T(220,280,"si forma spontaneamente e si elimina con le urine.",{a:"middle",sm:1});
  o+=T(220,296,"Ostojic, J Funct Foods 2021 (opinione)",{a:"middle",sm:1});
  return FT.svg(440,304,"Schema: nel rene glicina e arginina danno guanidinoacetato, nel fegato con SAM diventa creatina; la dieta (carne, pesce) è la seconda fonte. La creatina va al muscolo, dove con la fosfocreatina rigenera l'ATP dall'ADP; la creatinina si elimina con le urine.",o);
 })()},
{id:"fig-seldinger-passi",t:"Tecnica di Seldinger: i cinque passi",c:"Accesso a un vaso con ago, filo guida e catetere, in sezione laterale (cute e sottocute in alto, parete anteriore, lume e parete posteriore del vaso). 1: l'ago entra nel lume e il sangue ritorna. 2: il filo guida passa attraverso l'ago e va nel lume. 3: si toglie l'ago, il filo resta; si comprime il punto di puntura. 4: il catetere viene infilato sul filo e portato nel lume. 5: si toglie il filo e il catetere resta nel vaso. Il foro basta al filo, perciò il catetere può essere più grosso dell'ago. Disegno originale. Fonti: Seldinger, Acta Radiol 1953; Lockwood, Br J Hosp Med 2019.",
 enc:["tecnica-seldinger"],gl:["Tecnica di Seldinger","Filo guida","Dilatatore"],st:/seldinger|filo guida/i,
 svg:(()=>{
  const W="#d9902f",C="#2f8f8a";
  const needle=`<path class="fl" style="stroke-width:3.4;stroke-linecap:round" d="M24 14L64 73"/><rect x="15" y="5" width="12" height="10" rx="2" transform="rotate(-34 21 10)" class="fbx"/>`;
  const wireIn=`<path d="M6 1L20 11L58 66Q66 76 80 76L126 76" fill="none" stroke="${W}" stroke-width="1.8" stroke-linecap="round"/>`;
  const wireOut=`<path d="M6 1L40 48L58 66Q66 76 80 76L126 76" fill="none" stroke="${W}" stroke-width="1.8" stroke-linecap="round"/>`;
  const cath=(tip,hub)=>`<path d="M${hub?"26 14":"26 14"}L58 61Q66 76 ${tip} 76" fill="none" stroke="${C}" stroke-width="5" stroke-linecap="round"/><rect x="17" y="6" width="13" height="10" rx="2" transform="rotate(-34 23 11)" fill="${C}" opacity=".8"/>`;
  const pane=(i,x,y,title,l2,l3,art,extra)=>{
    const k="k"+i;
    return `<g transform="translate(${x} ${y})"><rect width="136" height="152" rx="2" class="eyrow"/>
 <clipPath id="sc${i}"><rect x="0" y="0" width="136" height="100"/></clipPath>
 <g clip-path="url(#sc${i})"><rect x="0" y="0" width="136" height="24" fill="#e8b896" opacity=".4"/><rect x="0" y="24" width="136" height="32" fill="#f2d27a" opacity=".22"/>
 <rect x="0" y="56" width="136" height="38" fill="#d9a9a0" opacity=".28"/><rect x="0" y="62" width="136" height="26" fill="#c0392b" opacity=".38"/>
 <path class="fl" style="stroke-width:2" d="M0 59H136M0 91H136"/>${art}</g>
 ${extra||""}
 <circle cx="122" cy="12" r="8" class="fbx k-info"/><text class="ft" x="122" y="15.6" text-anchor="middle" font-weight="600" style="font-size:10px">${i}</text>
 <g class="vf ${k}"><rect width="136" height="152" rx="2" style="fill:none;stroke:var(--scrub);stroke-width:2"/><circle cx="122" cy="12" r="8" style="fill:var(--scrub)"/><text x="122" y="15.6" text-anchor="middle" font-weight="600" fill="var(--paper)" style="font-size:10px;font-family:var(--f-body)">${i}</text></g>
 <text class="ft" x="8" y="115" font-weight="600" style="font-size:11px">${title}</text><text class="ft fsm" x="8" y="127" style="font-size:9.6px">${l2}</text><text class="ft fsm" x="8" y="138" style="font-size:9.6px">${l3}</text></g>`;
  };
  const blood=`<g fill="#c0392b"><circle cx="10" cy="22" r="2.2"/><circle cx="6" cy="30" r="1.8"/></g>`;
  const finger=`<ellipse cx="92" cy="12" rx="13" ry="8" fill="#e8b896" stroke="#b07a52" stroke-width="1.2"/><path class="fl" d="M92 22V32"/><path class="fh" d="M92 36L88 29L96 29Z"/>`;
  const legR=[["#e8b896",.5,"cute"],["#f2d27a",.35,"sottocute"],["#d9a9a0",.5,"parete del vaso"],["#c0392b",.5,"lume (sangue)"]];
  const leg=`<g transform="translate(296 168)"><rect width="136" height="152" rx="2" class="eyrow"/><text class="ft" x="8" y="17" font-weight="600" style="font-size:11px">Legenda</text>`+
   legR.map((a,i)=>`<rect x="8" y="${25+i*17}" width="16" height="10" rx="2" fill="${a[0]}" opacity="${a[1]+.2}"/><text class="ft fsm" x="32" y="${34+i*17}" style="font-size:9.6px">${a[2]}</text>`).join("")+
   `<path class="fl" style="stroke-width:3.4;stroke-linecap:round" d="M8 99H24"/><text class="ft fsm" x="32" y="102" style="font-size:9.6px">ago</text>
 <path d="M8 116H24" stroke="${W}" stroke-width="2" stroke-linecap="round"/><text class="ft fsm" x="32" y="119" style="font-size:9.6px">filo guida</text>
 <path d="M8 133H24" stroke="${C}" stroke-width="5" stroke-linecap="round"/><text class="ft fsm" x="32" y="136" style="font-size:9.6px">catetere</text></g>`;
  return FT.svg(440,384,"Tecnica di Seldinger in cinque passi, in sezione laterale: ago nel vaso con ritorno di sangue, filo guida nel lume, ago tolto con compressione del punto, catetere sul filo, filo tolto e catetere nel vaso",
   pane(1,8,8,"Ago nel vaso","il sangue ritorna","dal lume",needle+blood)+
   pane(2,152,8,"Filo guida","passa nell'ago","e va nel lume",wireIn+needle)+
   pane(3,296,8,"Ago fuori","il filo resta; si comprime","il punto di puntura",wireOut,finger)+
   pane(4,8,168,"Catetere sul filo","infilato sul filo e","portato nel lume",`<path d="M6 1L24 14" stroke="${W}" stroke-width="1.8"/><path d="M58 66Q66 76 80 76L126 76" fill="none" stroke="${W}" stroke-width="1.8"/>`+cath(82))+
   pane(5,152,168,"Filo fuori","il catetere resta","nel vaso",cath(108))+
   leg+
   FT.box(8,328,424,48,"Il foro basta al filo","il catetere può essere più grosso dell'ago","info"));
 })()},
{id:"fig-seldinger-varianti",t:"Seldinger: classica, modificata e micropuntura a confronto",c:"Tre accessi vascolari con la stessa logica ago-filo-catetere. Nella classica l'ago con mandrino attraversa entrambe le pareti del vaso e si ritira piano fino al sangue pulsante; nella modificata l'ago a punta smussa, senza mandrino, buca solo la parete anteriore; nella micropuntura un ago sottile e un filo da 0,018 pollici permettono, con un dilatatore coassiale, di passare a un filo da 0,035 pollici.",
 enc:["tecnica-seldinger"],gl:["Tecnica di Seldinger","Filo guida","Dilatatore","Micropuntura","French (Fr)","Gauge (G)"],st:/seldinger|micropuntura|parete/i,
 svg:(()=>{
  const T=FT.text;
  const X=[66,192,318],W=118,H=38,G=3,Y0=150;
  let o="";
  ["1 Classica","2 Modificata","3 Micropuntura"].forEach((h,i)=>{
   o+=`<rect class="eyrow" x="${X[i]}" y="4" width="${W}" height="26" rx="2"/>`+T(X[i]+W/2,21,h,{a:"middle",b:true,sm:true});
  });
  /* sezioni del vaso */
  o+=T(6,66,["parete","anteriore"],{sm:true,lh:11})+T(6,89,"lume",{sm:true})+T(6,106,["parete","posteriore"],{sm:true,lh:11});
  X.forEach((x,i)=>{
   o+=`<rect class="fbx" x="${x}" y="60" width="${W}" height="10" rx="0"/><rect class="fbx k-alarm" x="${x}" y="70" width="${W}" height="30" rx="0"/><rect class="fbx" x="${x}" y="100" width="${W}" height="10" rx="0"/>`;
  });
  /* 1 classica: attraversa le due pareti */
  o+=`<path class="fl" style="stroke-width:3.2" d="M${X[0]+12} 40L${X[0]+68} 116"/>`;
  o+=FT.arrow(X[0]+92,118,X[0]+74,94,{dash:true});
  /* 2 modificata: tip nel lume, filo dentro */
  o+=`<path class="fl" style="stroke-width:3.2" d="M${X[1]+12} 40L${X[1]+46} 84"/>`;
  o+=`<path class="fs" d="M${X[1]+46} 86C${X[1]+64} 90 ${X[1]+86} 82 ${X[1]+112} 88"/>`;
  /* 3 micropuntura: ago sottile, filo sottile, dilatatore */
  o+=`<path class="fl" style="stroke-width:1.4" d="M${X[2]+12} 40L${X[2]+46} 84"/>`;
  o+=`<path class="fs" style="stroke-width:1.2" d="M${X[2]+46} 86C${X[2]+64} 90 ${X[2]+86} 82 ${X[2]+112} 88"/>`;
  o+=`<path class="fl" style="stroke-width:4.5;stroke:var(--amber)" d="M${X[2]+52} 89L${X[2]+82} 87"/>`;
  [["attraversa 2 pareti,","poi si ritira piano"],["punta nel lume:","entra il filo"],["ago 21 G, filo","0,018 pollici"]].forEach((c,i)=>{o+=T(X[i]+W/2,128,c,{a:"middle",sm:true,lh:11.5});});
  /* tabella */
  const rows=[
   ["Ago",[["","con mandrino"],["",["punta smussa,","senza mandrino"]],["","sottile, 21 G"]]],
   [["Pareti","forate"],[["warn",["anteriore e","posteriore"]],["ok",["solo anteriore:","meno ematoma (teorico)"]],["",["ago sottile","(21 G)"]]]],
   ["Filo",[["",["dopo il sangue","pulsante"]],["",["al primo ritorno","di sangue"]],["",["0,018 pollici +","dilatatore 4-5 F","→ 0,035 pollici"]]]]
  ];
  rows.forEach((r,j)=>{
   const y=Y0+j*(H+G);
   o+=`<rect class="eyrow" x="6" y="${y}" width="56" height="${H}" rx="2"/>`+T(34,y+(Array.isArray(r[0])?15:23),r[0],{a:"middle",b:true,sm:true,lh:11.5});
   r[1].forEach((c,i)=>{
    const L=[].concat(c[1]),n=L.length;
    o+=`<rect class="fbx${c[0]?" k-"+c[0]:""}" x="${X[i]}" y="${y}" width="${W}" height="${H}" rx="2"/>`+T(X[i]+W/2,y+(H-(n-1)*11.5)/2+3.5,L,{a:"middle",sm:true,lh:11.5});
   });
  });
  o+=FT.box(6,276,430,34,"Stessa sequenza: ago dentro, filo dentro,","ago fuori, catetere sul filo, filo fuori","info");
  o+=T(220,324,["Con la sigla «Seldinger modificato» i testi di radiologia","indicano a volte anche altre varianti."],{a:"middle",sm:true,lh:11.5});
  o+=T(220,352,"Fonti: Seldinger 1953; Lockwood 2019",{a:"middle",sm:true});
  return FT.svg(442,362,"Confronto di tre accessi vascolari con la stessa logica ago, filo, catetere. Tre sezioni del vaso con parete anteriore, lume e parete posteriore: nella classica l'ago con mandrino attraversa entrambe le pareti; nella modificata l'ago a punta smussa buca solo la parete anteriore e il filo entra al primo ritorno di sangue; nella micropuntura un ago da 21 G e un filo da 0,018 pollici, con dilatatore coassiale da 4-5 F per passare a un filo da 0,035 pollici. Sotto la tabella e la sequenza comune.",o);
 })()},
{id:"fig-riflessi-gradi",t:"Scala dei riflessi osteotendinei: da 0 a 4+",c:"Esempio con il riflesso rotuleo: per ogni grado, a sinistra la gamba a riposo (linea piena) e il calcio dopo il colpo di martelletto (linea tratteggiata), a destra il tracciato schematico dell'oscillazione della gamba. 0 assente: tracciato piatto. 1+ ridotto (ipoattivo): piccola oscillazione. 2+ normale: un solo calcio. 3+ vivace senza clono: oscillazione ampia, un solo calcio. 4+ vivace con clono: oscillazione ampia seguita da oscillazioni ripetute. I tracciati sono schematici, non misure. Clono: contrazioni muscolari involontarie, ritmiche e ripetute. Si graduano ogni lato e si confrontano destra e sinistra. Disegno originale. Scala dei manuali: altre scale (NINDS) definiscono i gradi in modo diverso.",
 enc:["riflessi-osteotendinei"],gl:["Riflesso osteotendineo","Clono","Iperriflessia","Areflessia"],st:/rifless|clono/i,
 svg:(()=>{
  const rows=[
   {g:"0",n:["Assente","(areflessia)"],ang:0},
   {g:"1+",n:["Ridotto","(ipoattivo)"],ang:14},
   {g:"2+",n:["Normale"],ang:28},
   {g:"3+",n:["Vivace","senza clono"],ang:46},
   {g:"4+",n:["Vivace","con clono"],ang:46}];
  const H=62,G=4,X0=190,X1=424;
  /* tracciato: punti [[x,y]] sulla linea di base by */
  const trace=(i,by)=>{
    const A=[0,7,15,25,25][i];
    if(i===0)return [[X0,by],[X1,by]];
    const p=[[X0,by],[X0+8,by]];
    const first=(a,u)=>{ /* un calcio con piccolo rimbalzo */
      p.push([X0+16,by-a*.75],[X0+28,by-a],[X0+42,by-a*.45],[X0+56,by+(u?2:0)]);
      if(u)p.push([X0+70,by-a*.08]);
      p.push([X0+86,by],[X0+92,by]);
    };
    first(A,i>=2);
    if(i===4){
      let x=X0+100;const a=14;
      while(x+22<=X1){p.push([x,by-1],[x+7,by-a],[x+15,by-a*.15]);x+=22;}
      p.push([x,by-1]);
    }else p.push([X1,by]);
    return p;
  };
  let fixed="",anim="";
  rows.forEach((r,i)=>{
    const y=8+i*(H+G),by=y+H-12,kx=140,ky=y+15,L=30;
    const ex=(a)=>[kx+L*Math.sin(a*Math.PI/180),ky+L*Math.cos(a*Math.PI/180)];
    const [rx,ry]=ex(0),[ax,ay]=ex(r.ang);
    fixed+=`<rect x="6" y="${y}" width="428" height="${H}" rx="2" class="eyrow"/>`;
    fixed+=FT.text(14,y+37,r.g,{b:true});
    fixed+=FT.text(42,y+27,r.n,{sm:true,lh:12.5});
    /* gamba: coscia orizzontale, gamba a riposo, calcio tratteggiato */
    fixed+=`<path class="fl" style="stroke-width:5;stroke-linecap:round" d="M112 ${ky}H${kx}"/>`;
    if(r.ang)fixed+=`<path class="fl dash" style="stroke-width:3;stroke-linecap:round" d="M${kx} ${ky}L${ax.toFixed(1)} ${ay.toFixed(1)}"/>`;
    fixed+=`<path class="fl" style="stroke-width:5;stroke-linecap:round" d="M${kx} ${ky}L${rx.toFixed(1)} ${ry.toFixed(1)}"/>`;
    fixed+=`<circle class="fv" cx="${kx}" cy="${ky}" r="2.5"/>`;
    /* tracciato */
    fixed+=`<path class="lead" d="M${X0-6} ${by}H${X1+4}"/><path class="fl" style="stroke-width:1.2" d="M${X0} ${by+5}V${by-30}"/>`;
    fixed+=FT.curve(trace(i,by),"fs");
    if(i===0)fixed+=FT.text(X0+4,y+12,"colpo di martelletto",{sm:true});
    /* strato animato */
    anim+=`<g class="vf k${i+1}"><rect x="6" y="${y}" width="428" height="${H}" rx="2" fill="var(--scrub)" fill-opacity=".08" stroke="var(--scrub)" style="stroke-width:2"/><rect x="10" y="${y+6}" width="26" height="${H-12}" rx="2" fill="var(--scrub)" fill-opacity=".2"/>${FT.text(14,y+37,r.g,{b:true})}<path d="${FT.curve(trace(i,by)).match(/d="([^"]+)"/)[1]}" fill="none" stroke="var(--scrub)" stroke-width="3.2" stroke-linecap="round"/></g>`;
  });
  const yb=8+5*(H+G);
  const bottom=FT.text(14,yb+9,"Clono: contrazioni muscolari involontarie, ritmiche e ripetute",{sm:true})
   +FT.box(6,yb+18,428,30,"Si graduano ogni lato e si confrontano destra e sinistra","","info")
   +FT.text(220,yb+64,"Tracciati schematici, non misure. Scala dei manuali.",{sm:true,a:"middle"});
  return FT.svg(440,yb+74,"Scala dei riflessi osteotendinei da 0 a 4+: per ogni grado la gamba a riposo e dopo il colpo di martelletto e il tracciato schematico dell'oscillazione; 0 piatto, 1+ piccola, 2+ normale, 3+ ampia, 4+ ampia con clono",fixed+anim+bottom);
 })()},
{id:"fig-arco-riflesso",t:"Arco del riflesso rotuleo",c:"Due neuroni e una sola sinapsi: il martelletto stira il tendine, il segnale va al midollo e torna al quadricipite; dall'alto il cervello lo modula.",
 enc:["riflessi-osteotendinei"],gl:["Riflesso osteotendineo","Fuso neuromuscolare"],st:/arco|riflesso rotuleo|fuso/i,
 svg:(()=>{
  const T=FT.text,A=FT.arrow,E=FT.elbow;let o='';
  const ring=(c,x,y,w,h)=>'<rect class="'+c+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2"/>';
  /* muscolo e fuso */
  o+='<rect class="fbx" x="10" y="90" width="110" height="130" rx="2"/>';
  o+=T(65,106,"Quadricipite",{a:"middle",b:1});
  o+='<ellipse class="fbx k-info" cx="58" cy="140" rx="17" ry="7"/>';
  o+=T(65,162,"fuso neuromuscolare",{a:"middle",sm:1});
  /* tendine, martelletto, gamba */
  o+='<path class="fl" style="stroke-width:3" d="M65 220V275M65 275V318"/>';
  o+=T(74,252,"tendine rotuleo",{sm:1});
  o+='<rect class="fbx" x="36" y="256" width="26" height="12" rx="2"/><path class="fl" d="M36 262H8"/>';
  o+=T(8,284,"martelletto",{sm:1});
  o+='<path class="fl" style="stroke-width:3" d="M65 318H96"/>';
  o+='<path class="fs ans s3" style="stroke-width:3.5;stroke-linecap:round" d="M65 318L98 300"/>';
  o+=T(8,340,"gamba: si distende (calcio)",{sm:1,b:1});
  /* midollo */
  o+='<rect class="fbx" x="240" y="104" width="120" height="132" rx="34"/>';
  o+=T(300,120,"corno posteriore",{a:"middle",sm:1});
  o+=T(300,229,"corno anteriore",{a:"middle",sm:1});
  o+=T(300,98,"midollo spinale (livelli lombari)",{a:"middle",sm:1,b:1});
  o+=E([[76,140],[300,140],[300,164]]);
  o+=T(128,124,["neurone sensitivo","(afferente)"],{sm:1,lh:11});
  o+='<circle class="fbx k-info" cx="300" cy="172" r="6"/>'+T(310,176,"sinapsi",{sm:1});
  o+='<circle class="fbx" cx="300" cy="200" r="9"/>';
  o+=A(291,200,121,200);
  o+=T(128,214,["neurone motorio","(efferente)"],{sm:1,lh:11});
  /* controllo dall'alto */
  o+='<rect class="fbx dash" x="326" y="6" width="108" height="66" rx="2"/>';
  o+=T(380,22,"Dal cervello",{a:"middle",b:1});
  o+=T(380,36,["neurone motorio","superiore: modula","il riflesso"],{a:"middle",sm:1,lh:11});
  o+=E([[400,72],[400,200],[311,200]],{dash:1});
  /* anelli dei passi */
  o+=ring("ans",4,228,160,118);
  o+=ring('ans s2',126,92,238,146);
  o+=ring('ans s3',4,84,122,142);
  /* tabella passi */
  const st=[["1","Il colpo stira il tendine,","il quadricipite e il fuso"],["2","Il segnale sale al midollo,","sinapsi e motoneurone rispondono"],["3","Il quadricipite si contrae:","la gamba si distende"]];
  st.forEach((s,i)=>{
   const y=262+i*30;
   o+=FT.dot(190,y+5,s[0],{r:9}).replace(" k-info","");
   o+=T(206,y,[s[1],s[2]],{sm:1,lh:12});
   o+=ring(i?'ans s'+(i+1):'ans',178,y-14,254,29);
  });
  /* riquadro finale */
  o+='<rect class="eyrow" x="8" y="352" width="424" height="76" rx="2"/>';
  o+=T(18,371,"Riflessi ridotti: sospetto di problema periferico",{sm:1,b:1});
  o+=T(18,384,"(nervo, radice, muscolo); vivaci: sospetto di problema centrale.",{sm:1,b:1});
  o+=T(18,400,"Da leggere con forza, tono e altri segni.",{sm:1});
  o+=T(18,416,"Fonte: Marshall e Little, J Spinal Cord Med 2002.",{sm:1});
  return FT.svg(440,436,"Schema dell'arco del riflesso rotuleo: il martelletto colpisce il tendine, il quadricipite e il suo fuso neuromuscolare si stirano, il neurone sensitivo porta il segnale al corno posteriore del midollo, sinapsi con il motoneurone del corno anteriore, il neurone motorio porta la risposta al quadricipite che si contrae e la gamba si distende; tratteggiato il controllo dal neurone motorio superiore del cervello. Riquadro: riflessi ridotti suggeriscono un problema periferico, vivaci un problema centrale.",o);
 })()},
{id:"fig-riflessi-onde",t:"Le onde dei riflessi, dal grado 0 al 4+",c:"Oscillazione schematica della gamba dopo il colpo di martelletto, per i cinque gradi, su un asse del tempo di 3 secondi: la banda grigia è la risposta normale (2+) di confronto.",
 enc:["riflessi-osteotendinei"],gl:["Riflesso osteotendineo","Clono","Iperriflessia","Areflessia"],st:/rifless|clono|onda/i,
 svg:(()=>{
  const T=FT.text;let o='';
  const X0=104,PX=108,H1=0.25,H2=1.75,WIN=1.45; /* px per secondo, istanti dei colpi, durata della risposta */
  const rows=[["0","assente"],["1+","ridotto"],["2+","normale"],["3+","vivace"],["4+","con clono"]];
  const cy=i=>70+i*56;
  const f=[
   t=>0,
   t=>6*Math.exp(-t/.25)*Math.sin(2*Math.PI*t/.6),
   t=>14*Math.exp(-t/.3)*Math.sin(2*Math.PI*t/.75),
   t=>t<.6?25*Math.pow(Math.sin(Math.PI*t/.6),2):2.5*Math.exp(-(t-.6)/.4)*Math.sin(2*Math.PI*(t-.6)/.5),
   t=>26*Math.exp(-t/.2)*Math.sin(2*Math.PI*t/.8)+13*Math.exp(-t/.9)*Math.sin(2*Math.PI*t/.26)
  ];
  const path=(g,c)=>{let d='';for(let x=X0;x<=X0+3*PX;x+=2){const t=(x-X0)/PX;let v=0;
    for(const h of [H1,H2]){const s=t-h;if(s>=0&&s<=WIN)v+=g(s)*Math.min(1,s/.04);}
    d+=(d?'L':'M')+x+' '+(c-v).toFixed(1);}return d;};
  /* colpi e griglia */
  [[H1,"colpo 1"],[H2,"colpo 2"]].forEach(([h,n])=>{const x=X0+h*PX;
    o+='<path class="fl dash" d="M'+x+' 34V322"/>'+T(x,28,n,{a:"middle",sm:1,b:1});});
  /* asse ampiezza e tempo */
  o+='<path class="fl" d="M'+X0+' 40V322H'+(X0+3*PX+6)+'"/>';
  o+=T(X0+4,16,"asse verticale: oscillazione della gamba (su = calcio)",{sm:1});
  for(let s=0;s<=3;s++){const x=X0+s*PX;o+='<path class="fl" d="M'+x+' 322v5"/>'+T(x,340,String(s),{a:"middle",sm:1});}
  o+=T(X0+3*PX+6,354,"tempo (s)",{a:"end",sm:1});
  /* righe: base, banda normale, tracciato fisso */
  rows.forEach((r,i)=>{const c=cy(i);
    o+='<path class="fl" style="opacity:.22" d="M'+X0+' '+c+'H'+(X0+3*PX)+'"/>';
    o+='<path class="fl" style="stroke-width:7;opacity:.14;stroke-linejoin:round" d="'+path(f[2],c)+'"/>';
    o+=T(6,c-2,r[0],{b:1});o+=T(26,c-2,r[1],{sm:1});
  });
  rows.forEach((r,i)=>{o+='<path class="fs" style="stroke-width:2;opacity:.5;stroke-linejoin:round" d="'+path(f[i],cy(i))+'"/>';});
  /* strato animato */
  o+='<defs><clipPath id="rwc"><rect x="'+X0+'" y="36" width="'+(3*PX)+'" height="290"><animate attributeName="width" values="0;'+(3*PX)+';'+(3*PX)+'" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect></clipPath></defs>';
  o+='<g clip-path="url(#rwc)">';
  rows.forEach((r,i)=>{o+='<path class="fs" style="stroke-width:2.6;stroke-linejoin:round" d="'+path(f[i],cy(i))+'"/>';});
  o+='</g>';
  o+=T(6,354,["banda grigia = normale (2+)","tracciati schematici, non misure"],{sm:1,lh:11});
  return FT.svg(440,372,"Cinque tracciati schematici dell'oscillazione della gamba dopo due colpi di martelletto su un asse del tempo di tre secondi: grado 0 linea piatta, 1+ piccola oscillazione, 2+ oscillazione media, 3+ calcio ampio, 4+ calcio ampio seguito da clono con oscillazioni ripetute; sullo sfondo la banda grigia della risposta normale.",o);
 })()},
{id:"fig-t1-sottotipi",t:"Diabete tipo 1 nell'adulto: la soglia decide quando arriva la diagnosi",c:"Schema concettuale, non dati reali (idea da Prystupa 2026). La funzione delle cellule beta cala nel tempo con una curva comune; i sintomi compaiono quando scende sotto la soglia di compenso. Nel sottotipo misto, meno sensibile all'insulina, la soglia è più alta: la diagnosi arriva prima, quando resta più funzione beta, circa 6 anni prima che nel classico (non è l'età: i misti sono in media più anziani). Quel tempo è la finestra per le terapie che cercano di preservare le cellule beta.",
 enc:["diabete-t1-adulto"],gl:[],st:/tipo 1.*adult|sottotip|GADA|C-peptide|LADA/i,
 svg:(()=>{
  const T=FT.text;let o='';
  const X0=54,W=366,Y0=62,H=150,f=x=>Y0+H*Math.pow((x-X0)/W,1.8);
  const pts=[];for(let x=X0;x<=X0+W;x+=12.2)pts.push([x,f(x)]);
  const cv=FT.curve(pts,"fs");const d=cv.match(/d="([^"]+)"/)[1];
  const xM=248,yM=110,xC=374,yC=180;
  /* finestra */
  o+='<rect x="'+xM+'" y="40" width="'+(xC-xM)+'" height="190" fill="var(--ok)" fill-opacity=".09"/>';
  o+='<rect class="fbx k-ok" x="'+(xM+5)+'" y="44" width="'+(xC-xM-10)+'" height="34" rx="2"/>';
  o+=T((xM+xC)/2,58,["finestra per terapie","che preservano le beta"],{a:"middle",sm:1,b:1,lh:12});
  /* assi */
  o+=FT.axes(50,230,382,192,"tempo dall'inizio del processo autoimmune","funzione beta (C-peptide)");
  /* soglie */
  o+='<path d="M50 '+yM+'H432" fill="none" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="6 4"/>';
  o+='<path d="M50 '+yC+'H432" fill="none" stroke="var(--muted)" stroke-width="1.2" stroke-dasharray="6 4"/>';
  o+=T(58,124,"soglia · misto (meno sensibile)",{sm:1});
  o+=T(58,194,"soglia · classico (più sensibile)",{sm:1});
  /* curva comune */
  o+=cv;
  /* cadute verticali e distanza */
  o+='<path class="lead" d="M'+xM+' '+yM+'V230M'+xC+' '+yC+'V230"/>';
  o+=FT.arrow(xM+40,220,xM+2,220,{h:6})+FT.arrow(xC-40,220,xC-2,220,{h:6});
  o+=T((xM+xC)/2,214,"circa 6 anni",{a:"middle",sm:1,b:1});
  o+='<path class="fl" d="M'+(xM+40)+' 220H'+(xC-40)+'"/>';
  /* diagnosi */
  o+='<circle cx="'+xM+'" cy="'+yM+'" r="5.5" fill="var(--ink)" stroke="var(--paper)" stroke-width="1.5"/>';
  o+='<circle cx="'+xC+'" cy="'+yC+'" r="5.5" fill="var(--muted)" stroke="var(--paper)" stroke-width="1.5"/>';
  o+=T(xM+8,103,"diagnosi più precoce",{sm:1,b:1});
  o+=T(xC+8,173,"diagnosi",{sm:1,b:1});
  /* pallino */
  o+='<circle class="fv anm" r="4.5"><animateMotion dur="6s" repeatCount="indefinite" path="'+d+'"/></circle>';
  /* legenda */
  const L=[["Classico",["GADA+, BMI più basso","più sensibile","all'insulina","poca funzione beta"],"var(--muted)"],
           ["Misto",["GADA+, BMI più alto","meno sensibile","all'insulina","più funzione beta"],"var(--ink)"],
           ["GADA-negativo",["GADA negativi; anche","altri autoanticorpi","meno frequenti","declino più lento"],"var(--line)"]];
  L.forEach((l,i)=>{const x=6+i*144;
   o+=FT.box(x,250,140,78,l[0],l[1],"");
   o+='<rect x="'+x+'" y="250" width="4" height="78" fill="'+l[2]+'"/>';});
  o+=T(220,348,"Schema concettuale, non dati reali (Prystupa 2026)",{a:"middle",sm:1});
  return FT.svg(440,356,"Grafico schematico: la funzione delle cellule beta cala nel tempo con una curva comune. Due soglie di compenso tratteggiate: più alta per il sottotipo misto, meno sensibile all'insulina, che quindi viene diagnosticato prima, con più funzione beta residua; più bassa per il classico, diagnosticato circa 6 anni dopo. Tra le due diagnosi la finestra per terapie che preservano le cellule beta. L'asse orizzontale è il tempo dall'inizio del processo autoimmune, non l'età. Legenda dei tre sottotipi: classico, misto, GADA-negativo (GADA negativi, anche gli altri autoanticorpi meno frequenti).",o);
 })()},
{id:"fig-diabete-t1-stadi",t:"Diabete tipo 1: tre stadi, due prima dei sintomi",c:"Il diabete tipo 1 comincia anni prima dei sintomi. Stadio 1: almeno due autoanticorpi, glicemia normale. Stadio 2: almeno due autoanticorpi e disglicemia, ancora senza sintomi. Stadio 3: diabete clinico, di solito con sintomi. Lo screening degli autoanticorpi riconosce gli stadi 1 e 2; lo stadio si definisce poi con gli esami della glicemia; le 4T aiutano a riconoscere lo stadio 3.",
 enc:["diabete-diagnosi-precoce"],gl:[],st:/stadi.*diabete|diabete.*stadi|4T|autoanticorp|screening.*diabete|diabete.*screening/i,
 svg:(()=>{
  const T=FT.text,B=FT.box,A=FT.arrow;let o='';
  const X=[6,156,306],w=128,y=40,h=88;
  const S=[["Stadio 1",["≥2 autoanticorpi","glicemia normale","nessun sintomo"],"info","var(--scrub)"],
           ["Stadio 2",["≥2 autoanticorpi","disglicemia","nessun sintomo"],"warn","var(--amber)"],
           ["Stadio 3",["diagnosi clinica","di solito sintomi"],"alarm","var(--vital)"]];
  /* fasi */
  o+='<path class="lead" d="M8 26V20H282V26M308 26V20H432V26"/>';
  o+=T(145,15,"prima dei sintomi",{a:"middle",sm:1,b:1});
  o+=T(370,15,"con sintomi",{a:"middle",sm:1,b:1});
  S.forEach((s,i)=>{o+=B(X[i],y,w,h,s[0],s[1],s[2]);});
  o+=A(134,84,154,84)+A(284,84,304,84);
  /* sotto */
  o+=A(70,128,70,156)+A(220,128,220,156)+A(370,128,370,156);
  o+=B(6,158,278,78,"Screening autoanticorpi",["riconosce gli stadi 1 e 2,","quando non ci sono ancora sintomi"],"ok");
  o+=B(306,158,128,78,"4T",["sete","bagno (urina spesso)","stanchezza","dimagrimento"],"alarm");
  /* animazione: uno stadio alla volta */
  const cl=["ans","ans s2","ans s3"];
  S.forEach((s,i)=>{o+='<rect class="'+cl[i]+'" x="'+(X[i]-3)+'" y="'+(y-3)+'" width="'+(w+6)+'" height="'+(h+6)+'" rx="2" fill="none" stroke="'+s[3]+'" stroke-width="2"/>';});
  o+='<rect class="ans s3" x="303" y="155" width="134" height="84" rx="2" fill="none" stroke="var(--vital)" stroke-width="2"/>';
  o+='<g class="ans"><rect x="3" y="155" width="284" height="84" rx="2" fill="none" stroke="var(--scrub)" stroke-width="2" stroke-dasharray="7 4"/></g>';
  o+='<g class="ans s2"><rect x="3" y="155" width="284" height="84" rx="2" fill="none" stroke="var(--amber)" stroke-width="2" stroke-dasharray="7 4"/></g>';
  return FT.svg(440,244,"Tre stadi del diabete tipo 1 in fila. Stadio 1: almeno due autoanticorpi, glicemia normale, nessun sintomo. Stadio 2: almeno due autoanticorpi e disglicemia, nessun sintomo. Stadio 3: diagnosi clinica, di solito con sintomi. Sotto gli stadi 1 e 2 lo screening degli autoanticorpi; sotto lo stadio 3 le 4T: sete, bagno, stanchezza, dimagrimento.",o);
 })()},
{id:"fig-obesita-percorso",t:"Obesità: una scala di terapie, cinque competenze, un team",c:"L'obesità è una malattia cronica recidivante: la cura sale e scende lungo una scala di intensità (stile di vita sempre, poi farmaci agonisti del GLP-1 o doppi agonisti GIP/GLP-1, terapie endoscopiche, chirurgia bariatrica) e le terapie si possono intensificare, combinare o mettere in sequenza, sempre con un follow-up a lungo termine. Per IFSO chi prescrive i farmaci deve dimostrare competenza in cinque domini, non basta il titolo di specialità. L'infermiere cura la titolazione e il triage degli effetti avversi e, prima di sedazione o intervento, segnala il farmaco all'anestesista: lo stomaco si svuota lentamente.",
 enc:["farmaci-obesita"],gl:["Agonista del recettore del GLP-1","Doppio agonista incretinico","IFSO"],st:/obesit|GLP-1|tirzepatide|semaglutide|liraglutide|bariatric|IFSO/i,
 svg:(()=>{
  const T=FT.text,B=FT.box,A=FT.arrow;let o='';
  const hl=(x,y,w,h,k)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="2" class="vf '+k+'" style="fill:none;stroke:var(--scrub);stroke-width:2"/>';
  /* scala di intensità */
  o+=T(6,16,"Scala delle terapie: intensità crescente",{b:1});
  const S=[
   [6,78,"Stile di vita",["sempre: sostegno","continuo"],""],
   [114,64,"Farmaci",["agonisti GLP-1","doppi agonisti","GIP/GLP-1"],""],
   [222,50,["Terapie","endoscopiche"],"",""],
   [330,36,["Chirurgia","bariatrica"],["metabolica"],""]
  ];
  S.forEach((s,i)=>{const h=124-s[1];o+=B(s[0],s[1],104,h,s[2],s[3],s[4]);o+=hl(s[0],s[1],104,h,"k"+(i+1));});
  /* freccia doppia: si sale e si scende */
  o+=A(60,138,420,138)+A(380,138,20,138);
  o+=T(220,156,"si può aumentare, combinare o alternare",{a:"middle",sm:1});
  o+='<rect class="eyrow" x="6" y="164" width="428" height="22" rx="2"/>';
  o+=T(220,179,"Follow-up a lungo termine, a ogni gradino",{a:"middle",b:1});
  /* domini IFSO */
  o+=T(6,208,"IFSO: 5 domini per chi prescrive",{b:1});
  const D=[
   ["L'obesità come malattia","cronica, recidivante; oltre il BMI"],
   ["Farmacologia","titolazione, rischi, aspirazione"],
   ["Scelta del trattamento","intensificare, combinare, sequenza"],
   ["Follow-up a lungo termine","risposta, nutrizione, muscolo"],
   ["Cura in team","centrata sulla persona"]
  ];
  D.forEach((d,i)=>{const y=216+i*38;
   o+='<rect class="fbx" x="6" y="'+y+'" width="210" height="34" rx="2"/>';
   o+=FT.dot(24,y+17,String(i+1),{r:10}).replace(" k-info","");
   o+=T(40,y+14,d[0],{b:1});
   o+=T(40,y+27,d[1],{sm:1});
  });
  o+=hl(3,213,216,192,"k5");
  /* team */
  o+=T(224,208,"Il team intorno alla persona",{b:1});
  const M=[
   ["Medico","prescrive con competenza nei 5 domini",""],
   ["Infermiere","titolazione, effetti avversi","info"],
   ["Dietista","proteine, micronutrienti",""],
   ["Salute mentale","comportamento alimentare, aderenza",""],
   ["Esercizio","forza: conservare la massa magra",""]
  ];
  M.forEach((m,i)=>{const y=216+i*38;
   o+='<rect class="fbx'+(m[2]?' k-'+m[2]:'')+'" x="224" y="'+y+'" width="210" height="34" rx="2"/>';
   o+=T(232,y+14,m[0],{b:1});
   o+=T(232,y+27,m[1],{sm:1});
  });
  o+=hl(221,251,216,40,"k6");
  /* avvertenza */
  o+='<rect class="fbx k-warn" x="6" y="410" width="428" height="40" rx="2"/>';
  o+=T(220,426,"Prima di sedazione o intervento: segnalare il farmaco all'anestesista",{a:"middle",b:1}).replace('<text ','<text style="font-size:10.5px" ');
  o+=T(220,441,"nome, dose, data dell'ultima dose; svuotamento gastrico rallentato",{a:"middle",sm:1});
  o+=hl(3,407,434,46,"k6");
  return FT.svg(440,456,"In alto una scala di quattro gradini di intensità crescente: stile di vita, sempre con sostegno continuo; farmaci agonisti del GLP-1 e doppi agonisti GIP/GLP-1; terapie endoscopiche; chirurgia metabolica bariatrica. Una freccia doppia indica che si può aumentare, combinare o alternare, con follow-up a lungo termine a ogni gradino. In basso a sinistra i cinque domini di competenza IFSO per chi prescrive: 1 l'obesità come malattia cronica recidivante, oltre il BMI; 2 farmacologia, con titolazione, rischi e aspirazione; 3 scelta del trattamento; 4 follow-up a lungo termine; 5 cura in team centrata sulla persona. A destra il team: medico che prescrive, infermiere per titolazione ed effetti avversi, dietista, salute mentale, esercizio di forza per conservare la massa magra. In fondo un'avvertenza: prima di sedazione o intervento segnalare il farmaco all'anestesista, con nome, dose e data dell'ultima dose, perché lo svuotamento gastrico è rallentato.",o);
 })()},
{id:"fig-ck-genetica",t:"Perché la CK di base cambia da persona a persona",c:"Il valore di CK a riposo è un equilibrio tra quanta CK esce dalle fibre muscolari ed entra nel sangue e quanta ne viene tolta (secondo gli autori anche da monociti e macrofagi). La alzano più massa e forza muscolare, il sesso maschile, l'ascendenza africana, l'esercizio recente e varianti genetiche comuni in geni del muscolo (TTN, ANO5, CKM); le varianti legate a una PCR più alta si associano a CK più bassa, forse per uno smaltimento maggiore (ipotesi degli autori). Tra le molte varianti comuni a effetto piccolo e le rare mutazioni delle miopatie mendeliane c'è un continuum: statine, sforzo intenso o infezione possono rivelare una fragilità nascosta. Fonte: Chen e coll., eBioMedicine 2026, GWAS multi-ancestrale su 237.255 persone.",
 enc:["es-ck-genetica","es-ck"],gl:["CK","GWAS"],st:/creatin.?chinasi|\bCK\b.*(genet|basale|ascendenza)|GWAS/i,
 svg:(()=>{
  const e=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
  const ACC="var(--scrub)";
  /* testo: dimensione dà la gerarchia, mai grassetto */
  const T=(x,y,s,o={})=>{const L=[].concat(s),lh=o.lh||13,fz=o.fz||10.5,a=o.a||"start";
   const st="font-size:"+fz+"px"+(o.acc?";fill:"+ACC:"")+(o.ink?";fill:var(--ink)":"");
   return '<text class="ft'+(o.ink||o.acc?"":" fsm")+'" style="'+st+'" x="'+x+'" y="'+y+'" text-anchor="'+a+'">'+L.map((t,i)=>'<tspan x="'+x+'" dy="'+(i?lh:0)+'">'+e(t)+'</tspan>').join("")+'</text>';};
  const H=(x,y,s,o={})=>T(x,y,s,Object.assign({fz:12,ink:1},o));
  const line=(x1,y1,x2,y2)=>'<path class="lead" d="M'+x1+' '+y1+'L'+x2+' '+y2+'"/>';
  const dot=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+(r||3)+'" style="fill:var(--ink)"/>';
  /* freccia d'accento sottile, punta piena */
  const arr=(x1,y,x2)=>'<path class="fs" style="stroke-width:1.5;stroke-linecap:butt" d="M'+x1+' '+y+'L'+(x2-6)+' '+y+'"/><path style="fill:'+ACC+'" d="M'+x2+' '+y+'L'+(x2-6)+' '+(y-3.5)+'L'+(x2-6)+' '+(y+3.5)+'Z"/>';
  const hl=(x,y,w,h,k)=>'<rect class="ans'+(k?" "+k:"")+'" x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="0" fill="none" style="stroke:'+ACC+';stroke-width:2"/>';
  let o='';

  /* ===== 1. Percorso della CK: fibra → sangue → macrofagi ===== */
  o+=T(8,16,"Entra nel sangue (rilascio)",{fz:10});
  o+=T(432,16,"Esce dal sangue (smaltimento)",{fz:10,a:"end"});
  o+=line(8,24,432,24);
  /* fibra muscolare */
  o+='<rect class="fl" style="stroke-width:1" x="8" y="40" width="120" height="88" rx="0"/>';
  o+='<rect class="lead" x="12" y="44" width="112" height="80" rx="0"/>';
  for(let x=24;x<=116;x+=8)o+=line(x,48,x,120);
  o+='<ellipse class="lead" cx="40" cy="44" rx="8" ry="2.5" style="fill:var(--paper)"/><ellipse class="lead" cx="92" cy="124" rx="8" ry="2.5" style="fill:var(--paper)"/>';
  o+=dot(36,72)+dot(60,96)+dot(84,64)+dot(104,88);
  /* rilascio attraverso la membrana */
  o+=arr(128,84,168);
  /* vaso sanguigno */
  o+='<path class="fl" style="stroke-width:1" d="M168 48H272M168 120H272"/>';
  o+=T(220,64,"sangue",{fz:9.5,a:"middle"});
  o+=dot(184,80)+dot(204,100)+dot(224,84)+dot(244,104)+dot(256,76);
  /* smaltimento */
  o+=arr(272,84,312);
  /* monocita/macrofago: forma irregolare con nucleo */
  o+='<path class="fl" style="stroke-width:1;fill:var(--paper)" d="M330 60C344 44 364 52 372 44C384 36 404 48 400 64C416 68 428 84 416 100C424 116 404 128 388 120C376 132 352 132 344 120C324 124 312 108 324 96C312 84 318 64 330 60Z"/>';
  o+='<path class="lead" d="M352 76C364 68 384 74 384 86C388 98 372 104 362 100C350 104 342 94 348 86C344 82 346 78 352 76Z"/>';
  o+=dot(400,84,2.6)+dot(336,104,2.6)+dot(392,108,2.6);
  /* pallini animati: escono dalla fibra e arrivano ai macrofagi */
  [0,1.6,3.2].forEach(b=>{o+='<circle class="anm" r="3.4" style="fill:var(--ink)"><animateMotion dur="4.8s" begin="-'+b+'s" repeatCount="indefinite" path="M100 84H168C196 84 200 96 220 92C240 88 250 84 272 84H330"/></circle>';});
  /* passi sotto i tre elementi */
  o+=T(8,144,"1",{fz:12,acc:1})+T(20,144,"Rilascio dalla",{fz:10})+T(20,157,"fibra muscolare",{fz:10});
  o+=T(168,144,"2",{fz:12,acc:1})+T(180,144,"CK circolante",{fz:10})+T(180,157,"(valore misurato)",{fz:10});
  o+=T(312,144,"3",{fz:12,acc:1})+T(324,144,"Monociti e macrofagi",{fz:10})+T(324,157,"la tolgono (ipotesi)",{fz:10});
  o+=hl(4,36,128,128,"")+hl(164,36,112,128,"s2")+hl(308,36,128,128,"s3");

  /* ===== 2. Fattori ===== */
  o+=line(8,176,432,176);
  o+=H(8,196,"Alzano la CK di base");
  const F=["Più massa muscolare e forza","Sesso maschile","Ascendenza africana","Attività fisica, esercizio recente","Varianti comuni in geni del muscolo:"];
  F.forEach((f,i)=>{const y=216+i*20;o+='<rect x="8" y="'+(y-7)+'" width="4" height="8" style="fill:'+ACC+'"/>';o+=T(20,y,f);if(i<F.length-1)o+=line(8,y+6,212,y+6);});
  o+=T(20,309,"TTN, ANO5, CKM",{fz:10.5,ink:1});
  /* smaltimento e infiammazione */
  o+=H(228,196,"Abbassano la CK: smaltimento");
  o+=T(228,216,["Monociti e macrofagi:","smaltimento (ipotesi)"]);
  o+=line(228,236,432,236);
  o+=T(228,256,"PCR ↑ → CK ↓",{fz:12,acc:1});
  o+=T(228,272,["infiammazione: correlazione","genetica negativa con la CK"]);
  o+=line(220,184,220,312);

  /* ===== 3. Continuum ===== */
  o+=line(8,324,432,324);
  o+=H(8,344,"Un continuum, non due mondi");
  /* fattori scatenanti, sopra il centro della barra */
  o+='<rect class="lead" x="120" y="356" width="200" height="36" rx="0" style="fill:var(--paper)"/>';
  o+=T(220,371,"Fattori scatenanti: statine,",{fz:10.5,ink:1,a:"middle"});
  o+=T(220,385,"sforzo intenso, infezione",{fz:10.5,ink:1,a:"middle"});
  o+='<path class="fs" style="stroke-width:1.5;stroke-linecap:butt" d="M220 392V402"/><path style="fill:'+ACC+'" d="M220 408L216.5 402H223.5Z"/>';
  /* barra a campiture semantiche tenui */
  o+='<rect x="8" y="408" width="140" height="16" rx="0" style="fill:#2e9e5b;fill-opacity:.22"/>';
  o+='<rect x="148" y="408" width="144" height="16" rx="0" style="fill:#888;fill-opacity:.14"/>';
  o+='<rect x="292" y="408" width="140" height="16" rx="0" style="fill:#d23c3c;fill-opacity:.24"/>';
  o+='<rect class="fl" style="stroke-width:1" x="8" y="408" width="424" height="16" rx="0" fill="none"/>';
  o+=T(220,420,"possono rivelare una fragilità nascosta",{fz:9.5,a:"middle"});
  o+=T(8,440,"Molte varianti comuni, effetto piccolo",{fz:10,ink:1});
  o+=T(8,453,["CK un po' più alta,","nessuna malattia"],{fz:10});
  o+=T(432,440,"Mutazioni rare, effetto grande",{fz:10,ink:1,a:"end"});
  o+=T(432,453,["miopatie mendeliane","(distrofie)"],{fz:10,a:"end"});

  /* ===== 4. Nota ===== */
  o+=line(8,480,432,480);
  o+=T(8,496,"AST alta con CK alta: spesso origine muscolare, non epatica",{fz:10.5,ink:1});
  o+=T(8,512,"Chen e coll., eBioMedicine 2026: GWAS multi-ancestrale su 237.255 persone",{fz:9.5});
  return FT.svg(440,520,"Schema del perché la CK di base cambia da persona a persona. In alto il percorso della CK: 1, la CK esce dalla fibra muscolare ed entra nel sangue; 2, la CK circolante è il valore misurato; 3, monociti e macrofagi la tolgono dal sangue. Al centro a sinistra i fattori che alzano la CK di base: più massa muscolare e forza, sesso maschile, ascendenza africana, attività fisica ed esercizio recente, varianti comuni in geni del muscolo come TTN, ANO5 e CKM. A destra lo smaltimento: monociti e macrofagi rimuovono la CK; la PCR alta, segno di infiammazione, ha una correlazione genetica negativa con la CK. In basso una barra continua: a sinistra molte varianti comuni a effetto piccolo, CK un po' più alta senza malattia; a destra mutazioni rare a effetto grande, le miopatie mendeliane come le distrofie; al centro i fattori scatenanti, statine, sforzo intenso e infezione, che possono rivelare una fragilità nascosta. Nota: AST alta con CK alta ha spesso origine muscolare, non epatica. Fonte: Chen e coll., eBioMedicine 2026, GWAS multi-ancestrale su 237.255 persone.",o);
 })()},
{id:"fig-radici-cervicali",t:"Radici cervicali: dove si sente, che muscolo, che riflesso",c:"Braccio sinistro abdotto a 90° con il palmo in avanti: il lato del pollice guarda in alto. Le fasce sono i dermatomi, con tinte di intensità diversa: la più tenue è C4, sulla spalla (punto chiave: articolazione acromioclavicolare), la più intensa C7, dito medio; i pallini sono i punti chiave sensitivi degli standard ISNCSCI/ASIA: C5 gomito laterale, C6 pollice, C7 dito medio, C8 mignolo, T1 gomito mediale. La tabella unisce per ogni radice sensibilità, muscolo chiave e riflesso: se un riflesso, un muscolo e una fascia di sensibilità puntano alla stessa radice, il sospetto di radicolopatia cresce. Schema di studio: i dermatomi si sovrappongono e variano da persona a persona. Disegno originale.",
 enc:["radicolopatia-cervicale","riflessi-osteotendinei"],gl:["Radicolopatia","Dermatomo","Miotomo"],st:/radicolopat|dermatom|miotom|radici? (nervos|cervical)/i,
 svg:(()=>{
  /* sagoma: tronco (bordo sinistro = linea mediana, fuori figura), braccio, pollice, dita */
  const top="M42 22Q64 30 88 38Q108 44 118 54Q126 60 150 62L212 66L296 72Q314 74 322 76L364 74";
  const bot="L364 108Q352 111 340 110Q330 108 322 104L296 106L212 112L150 112Q120 112 104 110L100 128";
  const thumb="M328 77Q330 60 346 48Q354 41 359 47Q362 54 352 62Q346 68 344 76Z";
  const fing=[[75,400],[84,410],[93,404],[102,392]];
  const fingR=fing.map(([y,x2])=>`<rect x="358" y="${y}" width="${x2-358}" height="${y===102?7:8}" rx="4"/>`).join("");
  const clip=`<clipPath id="rcArm"><path d="${top}${bot}L12 128L12 0L42 0Z"/><path d="${thumb}"/>${fingR}</clipPath>`;
  /* fasce: [radice, punti del poligono, opacità] */
  const B={
   C4:["12,14 42,14 100,26 128,50 122,64 70,50 12,46",.14],
   C5:["126,26 222,30 222,89 104,88 106,60 122,64",.28],
   C6:["222,30 440,30 440,72 362,72 340,80 322,84 222,89",.44],
   C7:["322,84 340,80 362,72 440,72 440,92.5 340,94 322,92",.62],
   C8:["262,92 322,92 340,94 440,92.5 440,130 262,130",.4],
   T1:["160,88 222,89 262,92 262,130 160,130",.2]};
  const band=(k,o,extra)=>`<polygon points="${B[k][0]}" class="mz" style="--o:${o};stroke:var(--paper);stroke-width:1${extra||""}"/>`;
  let fixed=clip+`<g clip-path="url(#rcArm)">`+Object.keys(B).map(k=>band(k,B[k][1])).join("")+`</g>`;
  /* contorni */
  fixed+=`<path class="fl" style="stroke-width:1.2" d="M42 4V22${top.slice(6)}"/><path class="fl" style="stroke-width:1.2" d="M364 74${bot}"/>`;
  fixed+=`<path class="fl" style="stroke-width:1.2;fill:none" d="${thumb}"/>`;
  fixed+=`<g class="fl" style="stroke-width:1.2;fill:none">${fingR}</g>`;
  fixed+=`<path class="lead" d="M48 34L84 44"/><path class="lead dash" style="stroke-width:1" d="M12 4V128"/>`; /* clavicola */
  fixed+=`<path class="lead dash" style="stroke-width:1" d="M212 70V108"/>`; /* piega del gomito */
  /* punti chiave sensitivi */
  const P={C4:[90,45],C5:[208,72],C6:[352,53],C7:[401,88],C8:[386,105],T1:[208,106]};
  const pdot=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r||3}" class="fh" style="stroke:var(--paper);stroke-width:1.2"/>`;
  fixed+=Object.values(P).map(([x,y])=>pdot(x,y)).join("");
  /* etichette vicino alle fasce, fuori dalla sagoma */
  const L={C4:[60,22,"start"],C5:[150,54,"middle"],C6:[262,60,"middle"],C7:[416,92,"start"],C8:[384,124,"middle"],T1:[210,127,"middle"]};
  fixed+=Object.keys(L).map(k=>FT.text(L[k][0],L[k][1],k,{b:true,a:L[k][2]})).join("");
  /* legenda */
  fixed+=pdot(206,12)+FT.text(214,16,"punto chiave sensitivo (ISNCSCI)",{sm:true});
  fixed+=FT.text(200,32,"braccio sinistro abdotto, palmo in avanti",{sm:true});
  /* tabella */
  const X=[6,58,152,318,434],y0=146;
  const tx=(x,y,lines)=>FT.text(x,y,lines,{c:"",lh:12.5}).replace('class="ft"','class="ft" style="font-size:11px"');
  fixed+=FT.text(26,y0+20,"Radice",{sm:true,b:true});
  fixed+=FT.text(X[1]+6,y0+13,["Sensibilità","(punto chiave)"],{sm:true,b:true});
  fixed+=FT.text(X[2]+6,y0+13,["Muscolo chiave","(ISNCSCI)"],{sm:true,b:true});
  fixed+=FT.text(X[3]+6,y0+20,"Riflesso",{sm:true,b:true});
  const R=[
   ["C5","gomito laterale",["flessori del gomito","(bicipite)"],"bicipitale"],
   ["C6","pollice","estensori del polso",["brachioradiale","(stiloradiale)"]],
   ["C7","dito medio",["estensori del gomito","(tricipite)"],"tricipitale"],
   ["C8","mignolo",["flessore profondo","del dito medio"],["nessun riflesso","tipico"]],
   ["T1","gomito mediale","abduttori del mignolo","nessuno"]];
  const H=32,G=2,yr=y0+30;
  let anim="";
  R.forEach((r,i)=>{
   const y=yr+i*(H+G);
   const cell=(x,v)=>{v=[].concat(v);return tx(x,v.length>1?y+13.5:y+20,v)};
   fixed+=`<rect x="6" y="${y}" width="428" height="${H}" rx="2" class="eyrow"/>`;
   fixed+=`<rect x="11" y="${y+10}" width="11" height="12" rx="2" class="mz" style="--o:${B[r[0]][1]}"/>`;
   fixed+=FT.text(28,y+21,r[0],{b:true});
   fixed+=cell(X[1]+6,r[1])+cell(X[2]+6,r[2])+cell(X[3]+6,r[3]);
   /* strato animato: riga, fascia e punto chiave della stessa radice */
   anim+=`<g class="vf k${i+1}"><rect x="6" y="${y}" width="428" height="${H}" rx="2" fill="var(--scrub)" fill-opacity=".1" stroke="var(--scrub)" style="stroke-width:2"/>`
    +`<g clip-path="url(#rcArm)">${band(r[0],.9,";stroke:var(--scrub);stroke-width:2.5")}</g>`
    +pdot(P[r[0]][0],P[r[0]][1],4.5)+`</g>`;
  });
  const yn=yr+5*(H+G)+14;
  const note=FT.text(220,yn,["Schema di studio: i dermatomi si sovrappongono","e variano da persona a persona"],{sm:true,a:"middle"});
  return FT.svg(440,yn+20,"Arto superiore sinistro abdotto con il palmo in avanti e le fasce dei dermatomi: C4 sulla spalla (articolazione acromioclavicolare), C5 gomito laterale, C6 pollice, C7 dito medio, C8 mignolo, T1 gomito mediale. Sotto, tabella: C5 gomito laterale, flessori del gomito, riflesso bicipitale; C6 pollice, estensori del polso, riflesso brachioradiale; C7 dito medio, estensori del gomito, riflesso tricipitale; C8 mignolo, flessore profondo del dito medio, nessun riflesso tipico; T1 gomito mediale, abduttori del mignolo, nessun riflesso.",fixed+anim+note);
 })()},
{id:"fig-eeg-intercritico",t:"EEG: le anomalie epilettiformi intercritiche, una riga per tipo",c:"Schema indicativo, non in scala di ampiezza. La punta dura da 20 a meno di 70 ms, l'onda aguzza 70-200 ms (le due evidenziate a confronto, con la scala del tempo in basso). Polipunte: 2 o più punte di seguito. Punta-onda generalizzata a 3 Hz: assenze dell'infanzia. Onda aguzza-onda lenta a 2,5 Hz o meno e attività rapida parossistica (≥ 10 Hz) nel sonno: sindrome di Lennox-Gastaut. Polipunta-onda generalizzata: epilessia mioclonica giovanile. Ipsaritmia: onde lente ampie (oltre 300 µV secondo l'IFCN), caotiche, con punte multifocali: spasmi infantili (sindrome di West). I tracciati si scrivono da sinistra a destra, come sulla carta, e le righe si illuminano a gruppi; il reperto va sempre letto insieme alla clinica.",
 enc:["eeg-epilessia"],gl:["Elettroencefalogramma (EEG)","Ipsaritmia","Complesso punta-onda"],st:/eeg|elettroencefal|punta-onda|ipsaritm/i,
 svg:`<svg viewBox="0 0 440 460" role="img" aria-label="Tavola delle anomalie epilettiformi intercritiche all'EEG: punta (da 20 a meno di 70 ms), onda aguzza (70-200 ms), polipunte, punta-onda generalizzata a 3 Hz delle assenze dell'infanzia, onda aguzza-onda lenta a 2,5 Hz o meno e attività rapida parossistica (≥ 10 Hz) nel sonno della sindrome di Lennox-Gastaut, polipunta-onda generalizzata dell'epilessia mioclonica giovanile, ipsaritmia degli spasmi infantili; scala del tempo con tacche da 200 ms e promemoria: l'EEG si legge sempre con la clinica">
<defs><clipPath id="eegc"><rect x="128" y="24" width="164" height="44"><animate attributeName="width" values="0;164;164" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect><rect x="128" y="68" width="164" height="44"><animate attributeName="width" values="0;164;164" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect><rect x="128" y="112" width="164" height="44"><animate attributeName="width" values="0;164;164" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect><rect x="128" y="156" width="164" height="44"><animate attributeName="width" values="0;164;164" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect><rect x="128" y="200" width="164" height="44"><animate attributeName="width" values="0;164;164" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect><rect x="128" y="244" width="164" height="44"><animate attributeName="width" values="0;164;164" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect><rect x="128" y="288" width="164" height="44"><animate attributeName="width" values="0;164;164" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect><rect x="128" y="332" width="164" height="60"><animate attributeName="width" values="0;164;164" keyTimes="0;.6;1" dur="6s" repeatCount="indefinite"/></rect></clipPath></defs>
<text x="10" y="16" class="ft fsm fb">Tipo</text><text x="130" y="16" class="ft fsm fb">Tracciato (schema, 1 s)</text><text x="300" y="16" class="ft fsm fb">Che cosa indica</text>
<rect x="4" y="24" width="432" height="44" rx="2" class="eyrow" style="stroke:none"/>
<text x="10" y="50" class="ft fb">Punta</text>
<text x="300" y="43.5" class="ft fsm">20 a < 70 ms:</text>
<text x="300" y="56.5" class="ft fsm">breve e appuntita</text>
<path d="M130 44.8L130.5 44.6L131 44.4L131.5 44.3L132 44.2L132.5 44.2L133 44.2L133.5 44.2L134 44.2L134.5 44.3L135 44.4L135.5 44.4L136 44.5L136.5 44.7L137 44.8L137.5 44.9L138 45.1L138.5 45.2L139 45.4L139.5 45.5L140 45.7L140.5 45.9L141 46.1L141.5 46.4L142 46.6L142.5 46.8L143 47L143.5 47.2L144 47.3L144.5 47.5L145 47.5L145.5 47.6L146 47.6L146.5 47.5L147 47.4L147.5 47.3L148 47.1L148.5 46.9L149 46.6L149.5 46.4L150 46.1L150.5 45.9L151 45.6L151.5 45.4L152 45.3L152.5 45.2L153 45.2L153.5 45.2L154 45.3L154.5 45.5L155 45.7L155.5 45.9L156 46.2L156.5 46.5L157 46.8L157.5 47.1L158 47.3L158.5 47.6L159 47.7L159.5 47.9L160 47.9L160.5 47.9L161 47.8L161.5 47.6L162 47.4L162.5 47.1L163 46.8L163.5 46.4L164 46L164.5 45.7L165 45.3L165.5 45L166 44.7L166.5 44.4L167 44.2L167.5 44L168 43.9L168.5 43.9L169 43.9L169.5 43.9L170 44L170.5 44.1L171 44.3L171.5 44.5L172 44.6L172.5 44.8L173 45L173.5 45.2L174 45.4L174.5 45.5L175 45.7L175.5 45.8L176 46L176.5 46.1L177 46.2L177.5 46.3L178 46.5L178.5 46.6L179 46.7L179.5 46.8L180 46.9L180.5 47L181 47L181.5 47L182 47L182.5 47L183 47L183.5 46.9L184 46.8L184.5 46.6L185 46.4L185.5 46.3L186 46.1L186.5 45.9L187 45.7L187.5 45.6L188 45.5L188.5 45.4L189 45.4L189.5 45.4L190 45.5L190.5 45.6L191 45.8L191.5 46L192 46.3L192.5 46.6L193 46.9L193.5 47.2L194 47.4L194.5 47.7L195 47.9L195.5 48L196 48.1L196.5 48.1L197 48L197.5 47.9L198 47.7L198.5 45.2L199 42.8L199.5 40.3L200 37.8L200.5 35.2L201 32.7L201.5 30.2L202 27.7L202.5 29.5L203 31.3L203.5 33.2L204 35.2L204.5 37.3L205 39.4L205.5 41.6L206 43.8L206.5 44L207 44.2L207.5 44.4L208 44.7L208.5 44.9L209 45.2L209.5 45.4L210 45.6L210.5 45.8L211 46L211.5 46.1L212 46.2L212.5 46.3L213 46.4L213.5 46.4L214 46.4L214.5 46.5L215 46.5L215.5 46.5L216 46.5L216.5 46.5L217 46.5L217.5 46.5L218 46.4L218.5 46.4L219 46.4L219.5 46.3L220 46.3L220.5 46.2L221 46.2L221.5 46.1L222 46L222.5 45.9L223 45.8L223.5 45.8L224 45.7L224.5 45.7L225 45.7L225.5 45.7L226 45.8L226.5 45.9L227 46.1L227.5 46.3L228 46.5L228.5 46.7L229 47L229.5 47.2L230 47.5L230.5 47.7L231 47.9L231.5 48L232 48.1L232.5 48.2L233 48.1L233.5 48L234 47.8L234.5 47.5L235 47.2L235.5 46.9L236 46.5L236.5 46L237 45.6L237.5 45.2L238 44.8L238.5 44.4L239 44.1L239.5 43.9L240 43.7L240.5 43.6L241 43.6L241.5 43.6L242 43.7L242.5 43.9L243 44.1L243.5 44.4L244 44.7L244.5 45L245 45.3L245.5 45.6L246 45.8L246.5 46L247 46.2L247.5 46.4L248 46.5L248.5 46.5L249 46.6L249.5 46.5L250 46.5L250.5 46.4L251 46.3L251.5 46.2L252 46.1L252.5 46.1L253 46L253.5 45.9L254 45.8L254.5 45.8L255 45.8L255.5 45.8L256 45.7L256.5 45.7L257 45.8L257.5 45.8L258 45.8L258.5 45.8L259 45.8L259.5 45.8L260 45.9L260.5 45.9L261 46L261.5 46.1L262 46.1L262.5 46.3L263 46.4L263.5 46.5L264 46.7L264.5 46.9L265 47.1L265.5 47.3L266 47.5L266.5 47.7L267 47.9L267.5 48L268 48.1L268.5 48.1L269 48.1L269.5 48L270 47.8L270.5 47.6L271 47.3L271.5 47L272 46.6L272.5 46.2L273 45.8L273.5 45.4L274 45L274.5 44.6L275 44.3L275.5 44L276 43.8L276.5 43.7L277 43.6L277.5 43.7L278 43.7L278.5 43.9L279 44.1L279.5 44.4L280 44.7L280.5 45L281 45.3L281.5 45.6L282 45.9L282.5 46.2L283 46.4L283.5 46.6L284 46.7L284.5 46.7L285 46.7L285.5 46.7L286 46.6L286.5 46.4L287 46.3L287.5 46.1L288 45.9L288.5 45.7L289 45.6L289.5 45.4L290 45.3" class="fl" style="stroke-width:1.1" clip-path="url(#eegc)"/>
<path d="M197.2 48L197.7 47.8L198.2 46.7L198.7 44.3L199.2 41.8L199.7 39.3L200.2 36.7L200.7 34.2L201.2 31.7L201.7 29.1L202.2 28.4L202.7 30.2L203.2 32.1L203.7 34L204.2 36L204.7 38.1L205.2 40.3L205.7 42.5L206.2 43.9L206.7 44.1" class="fs" style="stroke-width:2" clip-path="url(#eegc)"/>
<text x="10" y="94" class="ft fb">Onda aguzza</text>
<text x="300" y="87.5" class="ft fsm">70-200 ms:</text>
<text x="300" y="100.5" class="ft fsm">base più larga</text>
<path d="M130 88.8L130.5 88.6L131 88.4L131.5 88.3L132 88.2L132.5 88.2L133 88.2L133.5 88.2L134 88.2L134.5 88.3L135 88.4L135.5 88.4L136 88.5L136.5 88.7L137 88.8L137.5 88.9L138 89.1L138.5 89.2L139 89.4L139.5 89.5L140 89.7L140.5 89.9L141 90.1L141.5 90.4L142 90.6L142.5 90.8L143 91L143.5 91.2L144 91.3L144.5 91.5L145 91.5L145.5 91.6L146 91.6L146.5 91.5L147 91.4L147.5 91.3L148 91.1L148.5 90.9L149 90.6L149.5 90.4L150 90.1L150.5 89.9L151 89.6L151.5 89.4L152 89.3L152.5 89.2L153 89.2L153.5 89.2L154 89.3L154.5 89.5L155 89.7L155.5 89.9L156 90.2L156.5 90.5L157 90.8L157.5 91.1L158 91.3L158.5 91.6L159 91.7L159.5 91.9L160 91.9L160.5 91.9L161 91.8L161.5 91.6L162 91.4L162.5 91.1L163 90.8L163.5 90.4L164 90L164.5 89.7L165 89.3L165.5 89L166 88.7L166.5 88.4L167 88.2L167.5 88L168 87.9L168.5 87.9L169 87.9L169.5 87.9L170 88L170.5 88.1L171 88.3L171.5 88.5L172 88.6L172.5 88.8L173 89L173.5 89.2L174 89.4L174.5 89.5L175 89.7L175.5 89.8L176 90L176.5 90.1L177 90.2L177.5 90.3L178 90.5L178.5 90.6L179 90.7L179.5 90.8L180 90.9L180.5 91L181 91L181.5 91L182 91L182.5 91L183 91L183.5 90.9L184 90.8L184.5 90.6L185 90.4L185.5 90.3L186 90.1L186.5 89.9L187 89.7L187.5 89.6L188 89.5L188.5 89.4L189 89.4L189.5 89.4L190 89.5L190.5 89.6L191 89.8L191.5 90L192 90.3L192.5 90.6L193 90.9L193.5 90.6L194 90L194.5 89.3L195 88.6L195.5 87.8L196 87L196.5 86.1L197 85.1L197.5 84L198 82.9L198.5 81.7L199 80.5L199.5 79.2L200 77.9L200.5 76.6L201 75.2L201.5 73.9L202 72.7L202.5 72.9L203 73.3L203.5 73.6L204 74.1L204.5 74.6L205 75.2L205.5 75.8L206 76.5L206.5 77.3L207 78.1L207.5 78.9L208 79.7L208.5 80.6L209 81.4L209.5 82.2L210 83L210.5 83.8L211 84.6L211.5 85.3L212 86L212.5 86.7L213 87.3L213.5 87.9L214 88.6L214.5 89.2L215 89.8L215.5 90.4L216 90.5L216.5 90.5L217 90.5L217.5 90.5L218 90.4L218.5 90.4L219 90.4L219.5 90.3L220 90.3L220.5 90.2L221 90.2L221.5 90.1L222 90L222.5 89.9L223 89.8L223.5 89.8L224 89.7L224.5 89.7L225 89.7L225.5 89.7L226 89.8L226.5 89.9L227 90.1L227.5 90.3L228 90.5L228.5 90.7L229 91L229.5 91.2L230 91.5L230.5 91.7L231 91.9L231.5 92L232 92.1L232.5 92.2L233 92.1L233.5 92L234 91.8L234.5 91.5L235 91.2L235.5 90.9L236 90.5L236.5 90L237 89.6L237.5 89.2L238 88.8L238.5 88.4L239 88.1L239.5 87.9L240 87.7L240.5 87.6L241 87.6L241.5 87.6L242 87.7L242.5 87.9L243 88.1L243.5 88.4L244 88.7L244.5 89L245 89.3L245.5 89.6L246 89.8L246.5 90L247 90.2L247.5 90.4L248 90.5L248.5 90.5L249 90.6L249.5 90.5L250 90.5L250.5 90.4L251 90.3L251.5 90.2L252 90.1L252.5 90.1L253 90L253.5 89.9L254 89.8L254.5 89.8L255 89.8L255.5 89.8L256 89.7L256.5 89.7L257 89.8L257.5 89.8L258 89.8L258.5 89.8L259 89.8L259.5 89.8L260 89.9L260.5 89.9L261 90L261.5 90.1L262 90.1L262.5 90.3L263 90.4L263.5 90.5L264 90.7L264.5 90.9L265 91.1L265.5 91.3L266 91.5L266.5 91.7L267 91.9L267.5 92L268 92.1L268.5 92.1L269 92.1L269.5 92L270 91.8L270.5 91.6L271 91.3L271.5 91L272 90.6L272.5 90.2L273 89.8L273.5 89.4L274 89L274.5 88.6L275 88.3L275.5 88L276 87.8L276.5 87.7L277 87.6L277.5 87.7L278 87.7L278.5 87.9L279 88.1L279.5 88.4L280 88.7L280.5 89L281 89.3L281.5 89.6L282 89.9L282.5 90.2L283 90.4L283.5 90.6L284 90.7L284.5 90.7L285 90.7L285.5 90.7L286 90.6L286.5 90.4L287 90.3L287.5 90.1L288 89.9L288.5 89.7L289 89.6L289.5 89.4L290 89.3" class="fl" style="stroke-width:1.1" clip-path="url(#eegc)"/>
<path d="M192.4 90.5L192.9 90.8L193.4 90.7L193.9 90.1L194.4 89.5L194.9 88.7L195.4 88L195.9 87.2L196.4 86.3L196.9 85.3L197.4 84.3L197.9 83.2L198.4 82L198.9 80.7L199.4 79.5L199.9 78.2L200.4 76.8L200.9 75.5L201.4 74.2L201.9 72.9L202.4 72.9L202.9 73.2L203.4 73.6L203.9 74L204.4 74.5L204.9 75.1L205.4 75.7L205.9 76.4L206.4 77.1L206.9 77.9L207.4 78.7L207.9 79.6L208.4 80.4L208.9 81.2L209.4 82.1L209.9 82.9L210.4 83.7L210.9 84.4L211.4 85.1L211.9 85.8L212.4 86.5L212.9 87.2L213.4 87.8L213.9 88.4L214.4 89L214.9 89.6L215.4 90.2L215.9 90.5L216.4 90.5" class="fs" style="stroke-width:2" clip-path="url(#eegc)"/>
<rect x="4" y="112" width="432" height="44" rx="2" class="eyrow" style="stroke:none"/>
<text x="10" y="138" class="ft fb">Polipunte</text>
<text x="300" y="131.5" class="ft fsm">2 o più punte</text>
<text x="300" y="144.5" class="ft fsm">di seguito</text>
<path d="M130 132.8L130.5 132.6L131 132.4L131.5 132.3L132 132.2L132.5 132.2L133 132.2L133.5 132.2L134 132.2L134.5 132.3L135 132.4L135.5 132.4L136 132.5L136.5 132.7L137 132.8L137.5 132.9L138 133.1L138.5 133.2L139 133.4L139.5 133.5L140 133.7L140.5 133.9L141 134.1L141.5 134.4L142 134.6L142.5 134.8L143 135L143.5 135.2L144 135.3L144.5 135.5L145 135.5L145.5 135.6L146 135.6L146.5 135.5L147 135.4L147.5 135.3L148 135.1L148.5 134.9L149 134.6L149.5 134.4L150 134.1L150.5 133.9L151 133.6L151.5 133.4L152 133.3L152.5 133.2L153 133.2L153.5 133.2L154 133.3L154.5 133.5L155 133.7L155.5 133.9L156 134.2L156.5 134.5L157 134.8L157.5 135.1L158 135.3L158.5 135.6L159 135.7L159.5 135.9L160 135.9L160.5 135.9L161 135.8L161.5 135.6L162 135.4L162.5 135.1L163 134.8L163.5 134.4L164 134L164.5 133.7L165 133.3L165.5 133L166 132.7L166.5 132.4L167 132.2L167.5 132L168 131.9L168.5 131.9L169 131.9L169.5 131.9L170 132L170.5 132.1L171 132.3L171.5 132.5L172 132.6L172.5 132.8L173 133L173.5 133.2L174 133.4L174.5 133.5L175 133.7L175.5 133.8L176 134L176.5 134.1L177 134.2L177.5 134.3L178 134.5L178.5 134.6L179 134.7L179.5 134.8L180 134.9L180.5 135L181 135L181.5 135L182 135L182.5 135L183 134.3L183.5 134.3L184 134.2L184.5 134.2L185 134.1L185.5 134.1L186 134L186.5 134L187 133.9L187.5 133.9L188 132L188.5 129.6L189 127.3L189.5 124.9L190 122.6L190.5 120.3L191 119.9L191.5 122.3L192 124.7L192.5 127.1L193 129.6L193.5 132L194 134.4L194.5 134.5L195 134.6L195.5 134.6L196 134.6L196.5 134.6L197 134.6L197.5 133.2L198 130.7L198.5 128.3L199 125.9L199.5 123.4L200 121L200.5 119.4L201 121.6L201.5 123.9L202 126.1L202.5 128.3L203 130.6L203.5 132.9L204 133.3L204.5 133.3L205 133.3L205.5 133.3L206 133.4L206.5 133.4L207 132.5L207.5 130.2L208 128L208.5 125.7L209 123.4L209.5 121.2L210 118.9L210.5 121.3L211 123.7L211.5 126.1L212 128.4L212.5 130.8L213 133.2L213.5 134.1L214 134.1L214.5 134.1L215 134.1L215.5 134.1L216 134.1L216.5 133.7L217 131.3L217.5 129L218 126.6L218.5 124.3L219 121.9L219.5 119.6L220 121L220.5 123.3L221 125.6L221.5 127.9L222 130.2L222.5 132.6L223 133.9L223.5 133.9L224 133.9L224.5 133.9L225 133.9L225.5 133.9L226 133.9L226.5 134L227 134L227.5 134.1L228 134.1L228.5 134.2L229 134.3L229.5 135.2L230 135.5L230.5 135.7L231 135.9L231.5 136L232 136.1L232.5 136.2L233 136.1L233.5 136L234 135.8L234.5 135.5L235 135.2L235.5 134.9L236 134.5L236.5 134L237 133.6L237.5 133.2L238 132.8L238.5 132.4L239 132.1L239.5 131.9L240 131.7L240.5 131.6L241 131.6L241.5 131.6L242 131.7L242.5 131.9L243 132.1L243.5 132.4L244 132.7L244.5 133L245 133.3L245.5 133.6L246 133.8L246.5 134L247 134.2L247.5 134.4L248 134.5L248.5 134.5L249 134.6L249.5 134.5L250 134.5L250.5 134.4L251 134.3L251.5 134.2L252 134.1L252.5 134.1L253 134L253.5 133.9L254 133.8L254.5 133.8L255 133.8L255.5 133.8L256 133.7L256.5 133.7L257 133.8L257.5 133.8L258 133.8L258.5 133.8L259 133.8L259.5 133.8L260 133.9L260.5 133.9L261 134L261.5 134.1L262 134.1L262.5 134.3L263 134.4L263.5 134.5L264 134.7L264.5 134.9L265 135.1L265.5 135.3L266 135.5L266.5 135.7L267 135.9L267.5 136L268 136.1L268.5 136.1L269 136.1L269.5 136L270 135.8L270.5 135.6L271 135.3L271.5 135L272 134.6L272.5 134.2L273 133.8L273.5 133.4L274 133L274.5 132.6L275 132.3L275.5 132L276 131.8L276.5 131.7L277 131.6L277.5 131.7L278 131.7L278.5 131.9L279 132.1L279.5 132.4L280 132.7L280.5 133L281 133.3L281.5 133.6L282 133.9L282.5 134.2L283 134.4L283.5 134.6L284 134.7L284.5 134.7L285 134.7L285.5 134.7L286 134.6L286.5 134.4L287 134.3L287.5 134.1L288 133.9L288.5 133.7L289 133.6L289.5 133.4L290 133.3" class="fl" style="stroke-width:1.1" clip-path="url(#eegc)"/>
<text x="10" y="175" class="ft fb">Punta-onda</text><text x="10" y="189" class="ft fsm">generalizzata, 3 Hz</text>
<text x="300" y="175.5" class="ft fsm">Assenze</text>
<text x="300" y="188.5" class="ft fsm">dell'infanzia</text>
<path d="M130 176.8L130.5 176.6L131 176.4L131.5 176.3L132 176.2L132.5 176.2L133 176.2L133.5 176.2L134 176.2L134.5 176.3L135 176.4L135.5 176.4L136 176.5L136.5 176.7L137 176.8L137.5 176.9L138 177.1L138.5 177.2L139 177.4L139.5 177.5L140 177.7L140.5 177.9L141 178.1L141.5 178.4L142 178.6L142.5 178.8L143 178L143.5 178L144 178L144.5 178L145 178L145.5 178L146 178L146.5 178L147 176.6L147.5 173L148 169.5L148.5 166L149 162.4L149.5 163.1L150 166.7L150.5 170.2L151 173.8L151.5 177.3L152 178.8L152.5 179.7L153 180.6L153.5 181.6L154 182.5L154.5 183.4L155 183.6L155.5 182.7L156 181.8L156.5 180.8L157 179.9L157.5 178.9L158 177.9L158.5 177.8L159 177.7L159.5 177.4L160 177.2L160.5 176.9L161 176.5L161.5 176.2L162 175.7L162.5 175.3L163 174.8L163.5 174.3L164 173.8L164.5 173.3L165 172.7L165.5 172.2L166 171.6L166.5 171.1L167 170.6L167.5 170.1L168 169.6L168.5 169.2L169 168.8L169.5 168.4L170 168.1L170.5 167.8L171 167.5L171.5 167.3L172 167.2L172.5 167.1L173 167L173.5 167L174 167.1L174.5 167.2L175 167.3L175.5 167.6L176 167.8L176.5 168.1L177 168.5L177.5 168.8L178 169.3L178.5 169.7L179 170.2L179.5 170.7L180 171.2L180.5 171.7L181 172.3L181.5 172.8L182 173.4L182.5 173.9L183 174.4L183.5 174.9L184 175.4L184.5 175.8L185 176.2L185.5 176.6L186 176.9L186.5 177.2L187 177.5L187.5 177.7L188 177.8L188.5 177.9L189 178L189.5 178L190 178L190.5 178L191 178L191.5 178L192 178L192.5 178L193 178L193.5 178L194 178L194.5 178L195 178L195.5 178L196 178L196.5 178L197 178L197.5 178L198 178L198.5 178L199 178L199.5 178L200 178L200.5 175.4L201 171.9L201.5 168.3L202 164.8L202.5 161.2L203 164.3L203.5 167.8L204 171.4L204.5 174.9L205 178.1L205.5 179.1L206 180L206.5 180.9L207 181.9L207.5 182.8L208 183.8L208.5 183.3L209 182.4L209.5 181.4L210 180.5L210.5 179.6L211 178.6L211.5 177.9L212 177.8L212.5 177.6L213 177.4L213.5 177.1L214 176.8L214.5 176.4L215 176L215.5 175.6L216 175.1L216.5 174.6L217 174.1L217.5 173.6L218 173.1L218.5 172.5L219 172L219.5 171.5L220 170.9L220.5 170.4L221 169.9L221.5 169.5L222 169L222.5 168.6L223 168.3L223.5 167.9L224 167.7L224.5 167.4L225 167.2L225.5 167.1L226 167L226.5 167L227 167L227.5 167.1L228 167.2L228.5 167.4L229 167.6L229.5 167.9L230 168.2L230.5 168.6L231 169L231.5 169.4L232 169.9L232.5 170.4L233 170.9L233.5 171.4L234 171.9L234.5 172.5L235 173L235.5 173.5L236 174.1L236.5 174.6L237 175.1L237.5 175.5L238 176L238.5 176.4L239 176.7L239.5 177.1L240 177.3L240.5 177.6L241 177.8L241.5 177.9L242 178L242.5 178L243 178L243.5 178L244 178L244.5 178L245 178L245.5 178L246 178L246.5 178L247 178L247.5 178L248 178L248.5 178L249 178L249.5 178L250 178L250.5 178L251 178L251.5 178L252 178L252.5 178L253 178L253.5 177.8L254 174.2L254.5 170.7L255 167.1L255.5 163.6L256 161.9L256.5 165.5L257 169L257.5 172.6L258 176.1L258.5 178.4L259 179.4L259.5 180.3L260 181.3L260.5 182.2L261 183.1L261.5 183.9L262 183L262.5 182.1L263 181.1L263.5 180.2L264 179.2L264.5 178.3L265 177.9L265.5 177.7L266 177.5L266.5 177.3L267 177L267.5 176.7L268 176.3L268.5 175.9L269 175.4L269.5 175L270 174.5L270.5 174L271 173.4L271.5 172.9L272 172.4L272.5 171.8L273 171.3L273.5 170.8L274 170.3L274.5 169.8L275 169.3L275.5 168.9L276 168.5L276.5 168.2L277 167.8L277.5 175.7L278 175.7L278.5 175.9L279 176.1L279.5 176.4L280 176.7L280.5 177L281 177.3L281.5 177.6L282 177.9L282.5 178.2L283 178.4L283.5 178.6L284 178.7L284.5 178.7L285 178.7L285.5 178.7L286 178.6L286.5 178.4L287 178.3L287.5 178.1L288 177.9L288.5 177.7L289 177.6L289.5 177.4L290 177.3" class="fl" style="stroke-width:1.1" clip-path="url(#eegc)"/>
<rect x="4" y="200" width="432" height="44" rx="2" class="eyrow" style="stroke:none"/>
<text x="10" y="219" class="ft fb">Onda aguzza-</text><text x="10" y="233" class="ft fsm">onda lenta, ≤ 2,5 Hz</text>
<text x="300" y="226" class="ft fsm">Lennox-Gastaut</text>
<path d="M130 220.8L130.5 220.6L131 220.4L131.5 220.3L132 220.2L132.5 220.2L133 220.2L133.5 220.2L134 220.2L134.5 220.3L135 220.4L135.5 220.4L136 220.5L136.5 220.7L137 220.8L137.5 220.9L138 221.1L138.5 221.2L139 221.4L139.5 221.5L140 222L140.5 222L141 222L141.5 222L142 222L142.5 222L143 221.6L143.5 220.7L144 219.8L144.5 218.8L145 217.9L145.5 216.9L146 216L146.5 215.1L147 214.1L147.5 213.2L148 212.3L148.5 211.3L149 210.4L149.5 209.4L150 208.5L150.5 207.6L151 207.2L151.5 207.8L152 208.4L152.5 209L153 209.6L153.5 210.2L154 210.8L154.5 211.3L155 211.9L155.5 212.5L156 213.1L156.5 213.7L157 214.3L157.5 214.9L158 215.4L158.5 216L159 216.6L159.5 217.2L160 217.8L160.5 218.4L161 219L161.5 219.5L162 220.1L162.5 221.5L163 222.9L163.5 224.2L164 225.1L164.5 225.9L165 226.7L165.5 226.5L166 225.8L166.5 225L167 224.2L167.5 223.4L168 222.5L168.5 221.8L169 221.7L169.5 221.5L170 221.3L170.5 221.1L171 220.9L171.5 220.6L172 220.3L172.5 220L173 219.6L173.5 219.3L174 218.9L174.5 218.5L175 218.1L175.5 217.7L176 217.3L176.5 216.9L177 216.5L177.5 216.1L178 215.7L178.5 215.3L179 214.9L179.5 214.6L180 214.2L180.5 213.9L181 213.6L181.5 213.3L182 213L182.5 212.8L183 212.6L183.5 212.4L184 212.3L184.5 212.1L185 212.1L185.5 212L186 212L186.5 212L187 212.1L187.5 212.1L188 212.3L188.5 212.4L189 212.6L189.5 212.8L190 213L190.5 213.3L191 213.6L191.5 213.9L192 214.2L192.5 214.6L193 214.9L193.5 215.3L194 215.7L194.5 216.1L195 216.5L195.5 216.9L196 217.3L196.5 217.7L197 218.1L197.5 218.5L198 218.9L198.5 219.3L199 219.6L199.5 220L200 220.3L200.5 220.6L201 220.9L201.5 221.1L202 221.3L202.5 221.5L203 221.7L203.5 221.8L204 221.9L204.5 222L205 222L205.5 222L206 222L206.5 222L207 222L207.5 222L208 222L208.5 222L209 222L209.5 222L210 222L210.5 222L211 222L211.5 222L212 222L212.5 222L213 222L213.5 221.4L214 220.5L214.5 219.6L215 218.6L215.5 217.7L216 216.8L216.5 215.8L217 214.9L217.5 213.9L218 213L218.5 212.1L219 211.1L219.5 210.2L220 209.3L220.5 208.3L221 207.4L221.5 207.4L222 207.9L222.5 208.5L223 209.1L223.5 209.7L224 210.3L224.5 210.9L225 211.5L225.5 212L226 212.6L226.5 213.2L227 213.8L227.5 214.4L228 215L228.5 215.6L229 216.1L229.5 216.7L230 217.3L230.5 217.9L231 218.5L231.5 219.1L232 219.7L232.5 220.4L233 221.8L233.5 223.1L234 224.5L234.5 225.3L235 226.1L235.5 226.8L236 226.4L236.5 225.6L237 224.8L237.5 224L238 223.2L238.5 222.4L239 221.8L239.5 221.7L240 221.5L240.5 221.3L241 221.1L241.5 220.8L242 220.5L242.5 220.2L243 219.9L243.5 219.6L244 219.2L244.5 218.8L245 218.5L245.5 218.1L246 217.7L246.5 217.2L247 216.8L247.5 216.4L248 216L248.5 215.6L249 215.2L249.5 214.9L250 214.5L250.5 214.2L251 213.8L251.5 213.5L252 213.2L252.5 213L253 212.8L253.5 212.6L254 212.4L254.5 212.2L255 212.1L255.5 212.1L256 212L256.5 212L257 212L257.5 212.1L258 212.2L258.5 212.3L259 212.4L259.5 212.6L260 212.8L260.5 213.1L261 213.4L261.5 213.6L262 214L262.5 214.3L263 214.6L263.5 215L264 215.4L264.5 215.8L265 216.2L265.5 216.6L266 217L266.5 217.4L267 217.8L267.5 218.2L268 218.6L268.5 219L269 219.4L269.5 219.7L270 220L270.5 220.4L271 220.6L271.5 220.9L272 221.2L272.5 221.4L273 221.6L273.5 221.7L274 221.8L274.5 221.9L275 222L275.5 222L276 222L276.5 222L277 222L277.5 222L278 222L278.5 222L279 222L279.5 222L280 222L280.5 221L281 221.3L281.5 221.6L282 221.9L282.5 222.2L283 222.4L283.5 222.6L284 222.7L284.5 222.7L285 222.7L285.5 222.7L286 222.6L286.5 222.4L287 222.3L287.5 222.1L288 221.9L288.5 221.7L289 221.6L289.5 221.4L290 221.3" class="fl" style="stroke-width:1.1" clip-path="url(#eegc)"/>
<text x="10" y="263" class="ft fb">Polipunta-onda</text><text x="10" y="277" class="ft fsm">generalizzata</text>
<text x="300" y="263.5" class="ft fsm">Epilessia mioclonica</text>
<text x="300" y="276.5" class="ft fsm">giovanile</text>
<path d="M130 264.8L130.5 264.6L131 264.4L131.5 264.3L132 264.2L132.5 264.2L133 264.2L133.5 264.2L134 264.2L134.5 264.3L135 264.4L135.5 264.4L136 264.5L136.5 264.7L137 264.8L137.5 264.9L138 265.1L138.5 265.2L139 265.4L139.5 265.5L140 265.7L140.5 265.9L141 266.1L141.5 266.4L142 266.6L142.5 266.8L143 267L143.5 267.2L144 267.3L144.5 267.5L145 267.5L145.5 267.6L146 266L146.5 266L147 266L147.5 266L148 262.3L148.5 257.6L149 252.9L149.5 253.8L150 258.5L150.5 263.2L151 266L151.5 266L152 262.3L152.5 257.6L153 252.9L153.5 253.8L154 258.5L154.5 263.2L155 266L155.5 266L156 262.3L156.5 257.6L157 252.9L157.5 253.8L158 258.5L158.5 263.2L159 266L159.5 266.8L160 268L160.5 269.3L161 270.5L161.5 270.3L162 269L162.5 267.7L163 266.2L163.5 265.4L164 265L164.5 264.4L165 263.8L165.5 263.1L166 262.3L166.5 261.5L167 260.7L167.5 259.9L168 259.1L168.5 258.4L169 257.7L169.5 257.1L170 256.7L170.5 256.3L171 256.1L171.5 256L172 256L172.5 256.2L173 256.5L173.5 256.9L174 257.5L174.5 258.1L175 258.8L175.5 259.5L176 260.3L176.5 261.2L177 262L177.5 262.8L178 263.5L178.5 264.2L179 264.8L179.5 265.2L180 265.6L180.5 265.9L181 266L181.5 266L182 266L182.5 266L183 266L183.5 266L184 266L184.5 266L185 266L185.5 263.2L186 258.5L186.5 253.8L187 252.9L187.5 257.6L188 262.2L188.5 266L189 266L189.5 263.2L190 258.5L190.5 253.8L191 252.9L191.5 257.6L192 262.3L192.5 266L193 266L193.5 263.2L194 258.5L194.5 253.8L195 252.9L195.5 257.6L196 262.3L196.5 266L197 266.5L197.5 267.8L198 269L198.5 270.3L199 270.5L199.5 269.3L200 268L200.5 266.5L201 265.5L201.5 265.1L202 264.5L202.5 263.9L203 263.2L203.5 262.5L204 261.7L204.5 260.8L205 260L205.5 259.2L206 258.5L206.5 257.8L207 257.2L207.5 256.8L208 256.4L208.5 256.1L209 256L209.5 256L210 256.2L210.5 256.4L211 256.8L211.5 257.4L212 258L212.5 258.6L213 259.4L213.5 260.2L214 261L214.5 261.8L215 262.6L215.5 263.4L216 264L216.5 264.6L217 265.2L217.5 265.6L218 265.8L218.5 266L219 266L219.5 266L220 266L220.5 266L221 266L221.5 266L222 266L222.5 266L223 264.1L223.5 259.4L224 254.7L224.5 251.9L225 256.6L225.5 261.3L226 266L226.5 266L227 264.1L227.5 259.4L228 254.7L228.5 251.9L229 256.6L229.5 261.3L230 266L230.5 266L231 264.1L231.5 259.4L232 254.8L232.5 251.9L233 256.6L233.5 261.3L234 266L234.5 266.3L235 267.5L235.5 268.8L236 270L236.5 270.8L237 269.5L237.5 268.2L238 266.8L238.5 265.6L239 265.2L239.5 264.6L240 264L240.5 263.4L241 262.6L241.5 261.8L242 261L242.5 260.2L243 259.4L243.5 258.6L244 258L244.5 257.4L245 256.8L245.5 256.4L246 256.2L246.5 256L247 256L247.5 256.1L248 256.4L248.5 256.8L249 257.2L249.5 257.8L250 258.5L250.5 259.2L251 260L251.5 260.8L252 261.7L252.5 262.5L253 263.2L253.5 263.9L254 264.5L254.5 265.1L255 265.5L255.5 265.8L256 266L256.5 266L257 266L257.5 266L258 266L258.5 266L259 266L259.5 266L260 266L260.5 265.1L261 260.4L261.5 255.7L262 251L262.5 255.7L263 260.4L263.5 265.1L264 266L264.5 265.1L265 260.4L265.5 255.7L266 251L266.5 255.7L267 260.4L267.5 265.1L268 266L268.5 265.1L269 260.4L269.5 255.7L270 251L270.5 255.7L271 260.4L271.5 265.1L272 266L272.5 267.3L273 268.5L273.5 269.8L274 271L274.5 264.6L275 264.3L275.5 264L276 263.8L276.5 263.7L277 263.6L277.5 263.7L278 263.7L278.5 263.9L279 264.1L279.5 264.4L280 264.7L280.5 265L281 265.3L281.5 265.6L282 265.9L282.5 266.2L283 266.4L283.5 266.6L284 266.7L284.5 266.7L285 266.7L285.5 266.7L286 266.6L286.5 266.4L287 266.3L287.5 266.1L288 265.9L288.5 265.7L289 265.6L289.5 265.4L290 265.3" class="fl" style="stroke-width:1.1" clip-path="url(#eegc)"/>
<rect x="4" y="288" width="432" height="44" rx="2" class="eyrow" style="stroke:none"/>
<text x="10" y="307" class="ft fb">Attività rapida</text><text x="10" y="321" class="ft fsm">parossistica, nel sonno</text>
<text x="300" y="307.5" class="ft fsm">≥ 10 Hz;</text>
<text x="300" y="320.5" class="ft fsm">Lennox-Gastaut</text>
<path d="M130 308.8L130.5 308.6L131 308.4L131.5 308.3L132 308.2L132.5 308.2L133 308.2L133.5 308.2L134 308.2L134.5 308.3L135 308.4L135.5 308.4L136 308.5L136.5 308.7L137 308.8L137.5 308.9L138 309.1L138.5 309.2L139 309.4L139.5 309.5L140 309.7L140.5 309.9L141 310.1L141.5 310.4L142 310.6L142.5 310.8L143 311L143.5 311.2L144 311.3L144.5 311.5L145 311.5L145.5 311.6L146 311.6L146.5 311.5L147 311.4L147.5 311.3L148 311.1L148.5 310.9L149 310.6L149.5 310.4L150 310.1L150.5 309.9L151 309.6L151.5 309.4L152 309.3L152.5 309.2L153 309.2L153.5 309.2L154 309.3L154.5 309.5L155 309.7L155.5 309.9L156 310.2L156.5 310.5L157 310.8L157.5 311.1L158 311.3L158.5 311.6L159 311.7L159.5 311.9L160 311.9L160.5 311.9L161 311.8L161.5 311.6L162 311.4L162.5 311.1L163 310.8L163.5 310.4L164 310L164.5 309.7L165 309.3L165.5 309L166 308.7L166.5 308.4L167 308.2L167.5 308L168 307.9L168.5 307.9L169 307.9L169.5 307.9L170 308L170.5 308.1L171 307.8L171.5 307.6L172 307.6L172.5 307.7L173 308.1L173.5 308.7L174 309.5L174.5 310.4L175 311.3L175.5 311.9L176 312.3L176.5 312.3L177 311.9L177.5 311.2L178 310.3L178.5 309.3L179 308.4L179.5 307.8L180 307.6L180.5 307.8L181 308.4L181.5 309.4L182 310.6L182.5 311.8L183 312.9L183.5 313.6L184 313.8L184.5 313.6L185 312.7L185.5 311.5L186 310L186.5 308.5L187 307.2L187.5 306.3L188 305.9L188.5 306.1L189 306.9L189.5 308.2L190 309.8L190.5 311.4L191 312.8L191.5 313.9L192 314.3L192.5 314.2L193 313.4L193.5 312.1L194 310.6L194.5 309L195 307.6L195.5 306.7L196 306.3L196.5 306.6L197 307.5L197.5 308.9L198 310.6L198.5 312.3L199 313.6L199.5 314.5L200 314.8L200.5 314.3L201 313.1L201.5 311.5L202 309.6L202.5 307.6L203 306L203.5 304.9L204 304.4L204.5 304.8L205 305.8L205.5 307.4L206 309.3L206.5 311.3L207 312.9L207.5 314.1L208 314.5L208.5 314.2L209 313.3L209.5 311.7L210 309.9L210.5 308L211 306.5L211.5 305.4L212 305.1L212.5 305.5L213 306.6L213.5 308.2L214 310.1L214.5 312.1L215 313.7L215.5 314.8L216 315.1L216.5 314.8L217 313.7L217.5 312L218 310.1L218.5 308.2L219 306.6L219.5 305.5L220 305.1L220.5 305.5L221 306.6L221.5 308.1L222 310L222.5 311.8L223 313.4L223.5 314.4L224 314.7L224.5 314.4L225 313.3L225.5 311.7L226 309.9L226.5 308.2L227 306.7L227.5 305.7L228 305.5L228.5 305.9L229 307.1L229.5 308.7L230 310.5L230.5 312.4L231 313.9L231.5 314.9L232 315.3L232.5 314.9L233 313.9L233.5 312.4L234 310.7L234.5 309L235 307.5L235.5 306.4L236 306L236.5 306.2L237 306.9L237.5 308.1L238 309.5L238.5 310.8L239 312L239.5 312.7L240 312.8L240.5 312.4L241 311.5L241.5 310.3L242 308.9L242.5 307.6L243 306.5L243.5 305.9L244 305.9L244.5 306.3L245 307.2L245.5 308.5L246 309.9L246.5 311.2L247 312.3L247.5 313L248 313.2L248.5 313L249 312.3L249.5 311.4L250 310.3L250.5 309.3L251 308.5L251.5 307.9L252 307.8L252.5 308L253 308.5L253.5 309.2L254 309.9L254.5 310.5L255 311L255.5 311.2L256 311.1L256.5 310.9L257 310.5L257.5 310L258 309.8L258.5 309.8L259 309.8L259.5 309.8L260 309.9L260.5 309.9L261 310L261.5 310.1L262 310.1L262.5 310.3L263 310.4L263.5 310.5L264 310.7L264.5 310.9L265 311.1L265.5 311.3L266 311.5L266.5 311.7L267 311.9L267.5 312L268 312.1L268.5 312.1L269 312.1L269.5 312L270 311.8L270.5 311.6L271 311.3L271.5 311L272 310.6L272.5 310.2L273 309.8L273.5 309.4L274 309L274.5 308.6L275 308.3L275.5 308L276 307.8L276.5 307.7L277 307.6L277.5 307.7L278 307.7L278.5 307.9L279 308.1L279.5 308.4L280 308.7L280.5 309L281 309.3L281.5 309.6L282 309.9L282.5 310.2L283 310.4L283.5 310.6L284 310.7L284.5 310.7L285 310.7L285.5 310.7L286 310.6L286.5 310.4L287 310.3L287.5 310.1L288 309.9L288.5 309.7L289 309.6L289.5 309.4L290 309.3" class="fl" style="stroke-width:1.1" clip-path="url(#eegc)"/>
<text x="10" y="366" class="ft fb">Ipsaritmia</text>
<text x="300" y="353" class="ft fsm">Onde lente > 300 µV,</text>
<text x="300" y="366" class="ft fsm">caotiche; punte</text>
<text x="300" y="379" class="ft fsm">multifocali: West</text>
<path d="M130 351L130.5 351.4L131 351.9L131.5 352.4L132 353L132.5 353.6L133 354.3L133.5 355L134 355.7L134.5 356.6L135 357.6L135.5 358.6L136 359.7L136.5 360.8L137 362L137.5 363.2L138 364.3L138.5 365.5L139 366.7L139.5 367.8L140 368.9L140.5 369.9L141 370.9L141.5 371.8L142 372.7L142.5 373.5L143 374.3L143.5 375L144 375.6L144.5 376.2L145 379.2L145.5 382.2L146 385.2L146.5 387.4L147 385.4L147.5 383.2L148 380.9L148.5 378.5L149 376L149.5 375.4L150 374.8L150.5 374L151 373.3L151.5 372.5L152 371.7L152.5 370.8L153 370L153.5 369.2L154 368.3L154.5 367.3L155 366.3L155.5 365.2L156 364.1L156.5 363L157 361.8L157.5 360.7L158 359.5L158.5 358.4L159 357.2L159.5 356.2L160 355.1L160.5 354.1L161 353.1L161.5 352.1L162 351.2L162.5 350.2L163 349.3L163.5 348.4L164 347.5L164.5 346.8L165 346.2L165.5 345.6L166 345.2L166.5 344.9L167 344.7L167.5 344.7L168 344.8L168.5 345L169 345.4L169.5 345.9L170 346.4L170.5 347.1L171 347.9L171.5 348.8L172 349.7L172.5 350.6L173 351.6L173.5 352.6L174 353.6L174.5 354.7L175 355.7L175.5 356.8L176 357.9L176.5 359.2L177 360.4L177.5 361.7L178 362.9L178.5 364.2L179 365.4L179.5 366.6L180 367.7L180.5 368.7L181 369.7L181.5 370.6L182 371.5L182.5 372.4L183 373.2L183.5 374L184 375L184.5 377.9L185 380.7L185.5 383.4L186 382.3L186.5 377.5L187 372.6L187.5 367.7L188 367.8L188.5 368.9L189 371.2L189.5 373.5L190 377.7L190.5 381.1L191 383.8L191.5 386.5L192 384.7L192.5 381.6L193 378.6L193.5 375.4L194 372.3L194.5 370.7L195 369.9L195.5 369.1L196 368.3L196.5 367.4L197 366.6L197.5 365.8L198 366.5L198.5 369.1L199 371.8L199.5 374.5L200 373.5L200.5 370.2L201 366.8L201.5 363.4L202 359.9L202.5 357.6L203 356.5L203.5 355.5L204 354.4L204.5 353.4L205 352.5L205.5 351.6L206 350.8L206.5 350L207 349.5L207.5 349L208 348.7L208.5 348.5L209 348.4L209.5 349.2L210 351.5L210.5 353.9L211 356.5L211.5 357.5L212 356.6L212.5 355.9L213 355.2L213.5 354.5L214 354.5L214.5 355.5L215 356.5L215.5 357.7L216 358.8L216.5 358.9L217 356.7L217.5 354.5L218 352.3L218.5 352.7L219 356L219.5 357.4L220 357.1L220.5 356.8L221 355.6L221.5 356.9L222 360L222.5 363L223 366L223.5 369L224 370.5L224.5 371L225 371.3L225.5 371.7L226 372L226.5 372.3L227 372.5L227.5 372.6L228 372.7L228.5 372.8L229 372.7L229.5 372.6L230 372.5L230.5 372.2L231 371.9L231.5 371.5L232 371.1L232.5 370.6L233 370L233.5 369.3L234 368.6L234.5 367.9L235 367.1L235.5 366.1L236 365L236.5 363.8L237 362.5L237.5 361.1L238 359.6L238.5 358.1L239 356.6L239.5 355.2L240 353.7L240.5 352.4L241 351.2L241.5 350.1L242 349L242.5 348L243 347.1L243.5 346.3L244 345.7L244.5 345.1L245 344.7L245.5 344.4L246 344.3L246.5 344.3L247 344.4L247.5 344.6L248 345L248.5 345.5L249 346.1L249.5 346.9L250 347.7L250.5 348.6L251 349.6L251.5 350.6L252 351.7L252.5 352.8L253 353.9L253.5 355L254 356.1L254.5 357.2L255 358.2L255.5 359L256 359.8L256.5 360.5L257 361.1L257.5 361.6L258 362.1L258.5 362.6L259 363.2L259.5 363.9L260 364.8L260.5 365.8L261 366.9L261.5 368.1L262 369.3L262.5 370.5L263 371.7L263.5 372.8L264 373.9L264.5 374.8L265 375.6L265.5 376.3L266 376.8L266.5 377.1L267 377.4L267.5 379.7L268 381.8L268.5 383.7L269 384.5L269.5 381.8L270 379.1L270.5 376.1L271 373.1L271.5 370.2L272 368.9L272.5 367.5L273 366.2L273.5 365L274 363.9L274.5 362.7L275 361.7L275.5 360.7L276 359.9L276.5 359.1L277 358.5L277.5 357.8L278 357.1L278.5 356.4L279 355.7L279.5 354.9L280 354.2L280.5 353.4L281 352.7L281.5 352L282 351.3L282.5 350.6L283 349.9L283.5 349.3L284 348.7L284.5 348.2L285 347.8L285.5 347.4L286 347.1L286.5 346.8L287 346.7L287.5 346.7L288 346.8L288.5 346.9L289 347.2L289.5 347.6L290 348.1" class="fl" style="stroke-width:1.1" clip-path="url(#eegc)"/>
<path d="M130 24V392" class="fs" style="stroke-width:1.5" opacity="0"><animate attributeName="opacity" values="1;1;0;0" keyTimes="0;.6;.62;1" dur="6s" repeatCount="indefinite"/><animateMotion path="M0 0H160H160" keyPoints="0;1;1" keyTimes="0;.6;1" calcMode="linear" dur="6s" repeatCount="indefinite"/></path>
<path d="M130 406H290" class="fl"/><path d="M130 402V410" class="fl" style="stroke-width:1"/><path d="M162 402V406" class="fl" style="stroke-width:1"/><path d="M194 402V406" class="fl" style="stroke-width:1"/><path d="M226 402V406" class="fl" style="stroke-width:1"/><path d="M258 402V406" class="fl" style="stroke-width:1"/><path d="M290 402V410" class="fl" style="stroke-width:1"/><path d="M130 406H162" class="fs" style="stroke-width:3"/><text x="130" y="422" class="ft fsm">0</text><text x="162" y="422" class="ft fsm" text-anchor="middle">200 ms</text><text x="290" y="422" class="ft fsm" text-anchor="end">1 s</text><text x="10" y="410" class="ft fsm">Scala del tempo</text><text x="300" y="404" class="ft fsm">Punta: meno di ⅓ di tacca;</text><text x="300" y="417" class="ft fsm">onda aguzza: da ⅓ a 1 tacca</text><rect x="4" y="430" width="432" height="24" rx="2" class="fbx"/><text x="220" y="446" class="ft fb" text-anchor="middle">L'EEG si legge sempre con la clinica</text>
<rect x="4.5" y="24.5" width="431" height="43" rx="2" class="fx vf k1" style="stroke-width:1.5"/><rect x="4.5" y="68.5" width="431" height="43" rx="2" class="fx vf k1" style="stroke-width:1.5"/><rect x="4.5" y="112.5" width="431" height="43" rx="2" class="fx vf k1" style="stroke-width:1.5"/><rect x="4.5" y="156.5" width="431" height="43" rx="2" class="fx vf k2" style="stroke-width:1.5"/><rect x="4.5" y="200.5" width="431" height="43" rx="2" class="fx vf k3" style="stroke-width:1.5"/><rect x="4.5" y="288.5" width="431" height="43" rx="2" class="fx vf k3" style="stroke-width:1.5"/><rect x="4.5" y="244.5" width="431" height="43" rx="2" class="fx vf k4" style="stroke-width:1.5"/><rect x="4.5" y="332.5" width="431" height="59" rx="2" class="fx vf k5" style="stroke-width:1.5"/><rect x="4.5" y="394" width="431" height="30" rx="2" class="fx vf k6" style="stroke-width:1.5"/>
</svg>`},
{id:"fig-nutrizione-basi",wide:1,t:"Valutazione nutrizionale: misure, screening, BMI e segnali",c:"Tavola in quattro parti. (a) Le misure al letto: altezza e peso, da cui il BMI (peso / altezza² in kg/m²), e il calo di peso involontario (significativo se > 5% in 3 mesi o > 10% in 6 mesi). (b) Lo schema di screening MUST in tre passi (BMI basso, calo di peso a fasce, malattia acuta): la somma dei punteggi dà il rischio, nel MUST per gli adulti 0 basso, 1 medio, ≥ 2 alto; per i ricoverati NRS-2002 ≥ 3 indica rischio nutrizionale; per gli anziani il MNA (24-30 normale, 17-23,5 rischio, < 17 malnutrizione). (c) La bilancia del BMI con le fasce: < 18,5 sottopeso, 18,5-24,9 normale, 25-29,9 sovrappeso, ≥ 30 obesità. (d) I segnali da osservare (cute, capelli, edemi, massa muscolare ridotta) e il ruolo dell'infermiere; dopo lo screening: fabbisogno e proteine, albumina e prealbumina, criteri GLIM. Segnali e compiti dell'infermiere sono qualitativi (dato mio da verificare); disegno originale.",
 enc:["nutrizione-basi"],gl:["MUST","NRS-2002"],st:/malnutrizione|nutrizional|BMI|MUST|NRS|MNA|screening nutriz/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",V="var(--va)",INK="var(--ink)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?12.5:14.5),fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const ld=(d,o="")=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:.75;${o}"/>`;
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.8" style="fill:${INK};fill-opacity:.7"/>`;
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="7.5" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect x="8" y="${y}" width="364" height="${h}" rx="3" style="fill:var(--paper);stroke:${INK};stroke-opacity:.25;stroke-width:1"/>`;
  const head=(l,t)=>badge(20,14,l)+tx(32,18,t,{s:1,b:1,st:`fill:${INK}`});
  /* riquadro con titolo e righe piccole (11), centrati */
  const bx=(x,y,w,h,k,t,s)=>{t=[].concat(t);s=s?[].concat(s):[];const th=14.5,sh=12.5,tot=t.length*th+(s.length?s.length*sh+3:0);let ty=y+(h-tot)/2+11;
    return `<rect class="fbx${k?" k-"+k:""}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`+tx(x+w/2,ty.toFixed(1),t,{a:"middle",b:1})+(s.length?tx(x+w/2,(ty+t.length*th+3).toFixed(1),s,{a:"middle",s:1}):"");};
  const la=(x1,y1,x2,y2)=>{const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,bx_=x2-ux*7,by=y2-uy*7;
    return `<path class="fs" d="M${x1} ${y1}L${bx_.toFixed(1)} ${by.toFixed(1)}"/><path d="M${x2} ${y2}L${(bx_-uy*3.5).toFixed(1)} ${(by+ux*3.5).toFixed(1)}L${(bx_+uy*3.5).toFixed(1)} ${(by-ux*3.5).toFixed(1)}Z" style="fill:${S}"/>`;};
  let o=`<defs><linearGradient id="nb-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(V,42)}"/><stop offset="1" style="stop-color:${mx(V,12)}"/></linearGradient>`
   +`<linearGradient id="nb-p" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(INK,22)}"/><stop offset="1" style="stop-color:${mx(INK,8)}"/></linearGradient></defs>`;
  const OUT=`stroke:${mx(V,70,INK)};stroke-width:1.2`;

  /* ================= (a) misure ================= */
  o+=`<g>`+frame(0,218)+head("a","le misure al letto");
  /* sagoma precedente (tratteggiata) e sagoma attuale */
  o+=`<path d="M82 64Q104 54 126 64L130 130Q104 138 78 130Z" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-dasharray:3 3;stroke-width:1"/>`;
  o+=`<path d="M82 68L77 118M126 68L131 118" style="fill:none;stroke:${mx(V,45)};stroke-width:8;stroke-linecap:round"/>`;
  o+=`<path d="M96 130L94 190M112 130L114 190" style="fill:none;stroke:${mx(V,45)};stroke-width:10;stroke-linecap:round"/>`;
  o+=`<rect x="99" y="54" width="10" height="9" style="fill:${mx(V,35)}"/>`;
  o+=`<path d="M88 66Q104 59 120 66L117 128Q104 133 91 128Z" style="fill:url(#nb-g);${OUT}"/>`;
  o+=`<circle cx="104" cy="44" r="12" style="fill:url(#nb-g);${OUT}"/>`;
  /* bilancia */
  o+=`<rect x="70" y="194" width="68" height="10" rx="2" style="fill:url(#nb-p);stroke:${INK};stroke-opacity:.55;stroke-width:1"/><rect x="96" y="197" width="16" height="4" rx="1" style="fill:${S};fill-opacity:.55"/>`;
  /* altezza */
  o+=ld("M56 32H94","stroke-dasharray:2 3")+ld("M56 194H70","stroke-dasharray:2 3");
  o+=FT.arrow(56,113,56,32)+FT.arrow(56,113,56,194);
  o+=tx(50,116,"altezza",{s:1,a:"end"});
  o+=`<circle class="anm" r="3.4" style="fill:${S};stroke:var(--paper);stroke-width:1"><animateMotion dur="3.6s" begin="-1s"${R} calcMode="linear" path="M56 36V190"/></circle>`;
  /* riquadri e richiami */
  o+=bx(152,16,214,40,"","Altezza","in metri, misurata o chiesta");
  o+=bx(152,62,214,40,"info","BMI = peso / altezza²","in kg/m²");
  o+=bx(152,108,214,44,"warn","Calo di peso involontario","> 5% in 3 mesi o > 10% in 6 mesi");
  o+=bx(152,158,214,40,"","Peso","sulla bilancia, stesse condizioni");
  o+=ld("M152 36L116 40")+`<circle class="anp" cx="116" cy="40" r="3" style="fill:${S}"/>`;
  o+=ld("M152 130L129 106")+`<circle class="anp" cx="129" cy="106" r="3" style="fill:${S}"/>`;
  o+=ld("M152 178L139 199")+`<circle class="anp" cx="139" cy="199" r="3" style="fill:${S}"/>`;
  o+=tx(104,172,"",{s:1});
  o+=`</g>`;

  /* ================= (b) screening ================= */
  o+=`<g transform="translate(0,226)">`+frame(0,270)+head("b","screening in tre passi (MUST)");
  const xs=[16,138,260];
  o+=bx(xs[0],28,104,60,"","1 · BMI","BMI basso");
  o+=bx(xs[1],28,104,60,"","2 · Calo di peso",["< 5% = 0","5-10% = 1","> 10% = 2"]);
  o+=bx(xs[2],28,104,60,"","3 · Malattia",["nessun apporto","> 5 giorni = 2"]);
  o+=FT.arrow(120,58,136,58,{h:5})+FT.arrow(242,58,258,58,{h:5});
  o+=`<rect class="fbx k-info" x="16" y="106" width="348" height="24" rx="2"/>`+tx(190,123,"Somma dei punteggi",{a:"middle",b:1});
  xs.forEach((x,i)=>{o+=FT.arrow(x+52,88,x+52,106,{h:6});});
  [["ok","Rischio basso","punteggio 0"],["warn","Rischio medio","punteggio 1"],["alarm","Rischio alto","punteggio ≥ 2"]].forEach((r,i)=>{
    o+=FT.arrow(xs[i]+52,130,xs[i]+52,148,{h:6})+bx(xs[i],148,104,46,r[0],r[1],r[2]);});
  /* accensione in sequenza dei tre passi */
  xs.forEach((x,i)=>{const c=i?`ans s${i+1}`:"ans";
    o+=`<g class="${c}"><rect x="${x}" y="28" width="104" height="60" rx="2" style="fill:none;stroke:${S};stroke-width:2.2"/>`+la(x+52,88,x+52,106)+(i<2?la(x+104,58,x+122,58):"")+`</g>`;});
  o+=`<path class="lead" d="M16 206H364" style="stroke-opacity:.35"/>`;
  o+=tx(16,224,"NRS-2002",{b:1,s:1,st:`fill:${INK}`})+tx(88,224,"ricoverati: ≥ 3 rischio nutrizionale",{s:1});
  o+=tx(16,240,"MNA",{b:1,s:1,st:`fill:${INK}`})+tx(88,240,"anziani: 24-30 normale, 17-23,5 rischio,",{s:1})+tx(88,253,"< 17 malnutrizione",{s:1});
  o+=`</g>`;

  /* ================= (c) bilancia del BMI ================= */
  o+=`<g transform="translate(0,504)">`+frame(0,112)+head("c","bilancia del BMI");
  const X=v=>(20+(v-14)*13.08).toFixed(1);
  const seg=[[14,18.5,"warn","< 18,5","sottopeso"],[18.5,25,"ok","18,5-24,9","normale"],[25,30,"warn","25-29,9","sovrappeso"],[30,40,"alarm","≥ 30","obesità"]];
  seg.forEach(s=>{const x=+X(s[0]),w=+X(s[1])-x;
    o+=`<rect class="fbx k-${s[2]}" x="${x}" y="42" width="${w.toFixed(1)}" height="24" rx="0"/>`+tx((x+w/2).toFixed(1),58,s[3],{a:"middle",s:1,b:1,st:`fill:${INK}`})+tx((x+w/2).toFixed(1),83,s[4],{a:"middle",s:1});});
  o+=`<rect x="20" y="42" width="340" height="24" rx="2" style="fill:none;stroke:${INK};stroke-opacity:.5;stroke-width:1"/>`;
  const mv=`values="121;40;195;300;121" keyTimes="0;.25;.5;.75;1" dur="10s"${R}`;
  o+=`<path d="M121 36V42" style="fill:none;stroke:${S};stroke-width:2"><animate attributeName="d" values="M121 36V42;M40 36V42;M195 36V42;M300 36V42;M121 36V42" keyTimes="0;.25;.5;.75;1" dur="10s"${R}/></path>`;
  o+=`<circle cx="121" cy="30" r="5.5" style="fill:${S};stroke:var(--paper);stroke-width:1.5"><animate attributeName="cx" ${mv}/></circle>`;
  o+=tx(20,102,"BMI = peso / altezza² (kg/m²)",{b:1,s:1,st:`fill:${INK}`})+tx(360,102,"da solo non basta: conta il calo di peso",{s:1,a:"end"});
  o+=`</g>`;

  /* ================= (d) segnali e ruolo ================= */
  o+=`<g transform="translate(0,624)">`+frame(0,336)+head("d","segnali di malnutrizione e ruolo dell'infermiere");
  const cards=[["Cute","secca, fragile"],["Capelli","radi, fragili"],["Edemi","alle caviglie"],["Sarcopenia","meno muscolo"]];
  cards.forEach((c,i)=>{const x=16+i*88,cx=x+41;
    o+=`<rect class="fbx" x="${x}" y="28" width="82" height="88" rx="2"/>`+tx(cx,93,c[0],{a:"middle",b:1})+tx(cx,106,c[1],{a:"middle",s:1});
    if(i==0){ /* cute secca */
      o+=`<rect x="${cx-26}" y="36" width="52" height="36" rx="10" style="fill:url(#nb-g);${OUT}"/>`
       +`<path d="M${cx-18} 46l8 6l-4 6l9 5M${cx+4} 42l7 7l-6 4l8 8M${cx-4} 66l5 -3" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:1.1;stroke-linecap:round;stroke-linejoin:round"/>`;
    }
    if(i==1){ /* capelli radi */
      o+=`<circle cx="${cx}" cy="62" r="15" style="fill:url(#nb-g);${OUT}"/>`
       +`<path d="M${cx-8} 48Q${cx-12} 40 ${cx-18} 38M${cx} 47Q${cx} 38 ${cx+2} 34M${cx+9} 49Q${cx+14} 42 ${cx+20} 41" style="fill:none;stroke:${INK};stroke-opacity:.7;stroke-width:1.4;stroke-linecap:round"/>`
       +`<path d="M${cx-4} 47Q${cx-6} 40 ${cx-10} 36M${cx+5} 47Q${cx+8} 40 ${cx+10} 35" class="dash" style="fill:none;stroke-width:1.1;stroke-dasharray:2 3"/>`;
    }
    if(i==2){ /* edema con fovea */
      o+=`<path d="M${cx-12} 34H${cx+10}V58Q${cx+16} 62 ${cx+14} 68L${cx+24} 72Q${cx+32} 76 ${cx+28} 82H${cx-12}Z" style="fill:url(#nb-g);${OUT}"/>`
       +`<circle cx="${cx}" cy="52" r="6" style="fill:none;stroke:${INK};stroke-width:1.1;stroke-dasharray:2 2"/><circle cx="${cx}" cy="52" r="2.2" style="fill:${INK};fill-opacity:.55"/>`;
    }
    if(i==3){ /* sarcopenia */
      o+=`<path d="M${cx-28} 74Q${cx-26} 40 ${cx} 40Q${cx+26} 40 ${cx+28} 74" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:1;stroke-dasharray:3 3"/>`
       +`<path d="M${cx-20} 74Q${cx-16} 54 ${cx} 54Q${cx+16} 54 ${cx+20} 74Z" style="fill:url(#nb-g);${OUT}"/>`
       +`<path d="M${cx-30} 74H${cx+30}" style="fill:none;stroke:${INK};stroke-opacity:.5;stroke-width:1"/>`;
    }
  });
  o+=`<rect class="fbx k-info" x="16" y="124" width="348" height="104" rx="2"/>`+tx(28,142,"Ruolo dell'infermiere",{b:1});
  ["misura peso e altezza e calcola il BMI","chiede il calo di peso e l'appetito","applica lo screening e segnala il rischio","osserva cute, capelli, edemi e massa muscolare"].forEach((t,i)=>{
    const y=160+i*16;o+=`<circle cx="30" cy="${y-4}" r="2.4" style="fill:${S}"/>`+tx(40,y,t,{s:1,st:`fill:${INK}`});});
  o+=`<path class="lead" d="M16 240H364" style="stroke-opacity:.35"/>`;
  o+=tx(16,257,"Dopo lo screening",{b:1,s:1,st:`fill:${INK}`});
  o+=tx(16,272,["Energia circa 25-30 kcal/kg/die; proteine circa","1-1,5 g/kg/die nel malato."],{s:1,lh:13})
   +tx(16,303,["Albumina: risente di infiammazione e idratazione;","la prealbumina è più sensibile alle variazioni recenti."],{s:1,lh:13})
   +tx(16,331,"Diagnosi di malnutrizione: criteri GLIM.",{s:1});
  o+=`</g>`;
  return FT.svg(380,968,"Tavola sulla valutazione nutrizionale. a: sagoma con altezza misurata e peso sulla bilancia, da cui si calcola il BMI = peso / altezza² in kg/m²; il calo di peso involontario è significativo se oltre il 5% in 3 mesi o oltre il 10% in 6 mesi. b: schema di screening MUST in tre passi, BMI basso, calo di peso a fasce in 3-6 mesi (meno del 5% 0 punti, 5-10% 1 punto, più del 10% 2 punti), malattia acuta con nessun apporto per più di 5 giorni (2 punti), che si accendono in sequenza; la somma dei punteggi dà rischio basso (0), medio (1) o alto (2 o più) nel MUST; NRS-2002 da 3 in su indica rischio nutrizionale nei ricoverati; MNA negli anziani: 24-30 normale, 17-23,5 rischio, sotto 17 malnutrizione. c: bilancia del BMI a fasce, sotto 18,5 sottopeso, 18,5-24,9 normale, 25-29,9 sovrappeso, 30 o più obesità, con un indicatore che scorre. d: segnali da osservare, cute secca, capelli radi, edemi, sarcopenia, e ruolo dell'infermiere; dopo lo screening fabbisogno energetico circa 25-30 kcal/kg/die e proteine circa 1-1,5 g/kg/die nel malato, albumina e prealbumina, criteri GLIM.",o);
 })()},
{id:"fig-rialimentazione",wide:1,t:"Sindrome da rialimentazione: che cosa succede e che cosa controllare",c:"Tavola in quattro parti. (a) Dopo un lungo digiuno o una grave malnutrizione, quando si riprende la nutrizione glucosio e insulina rientrano. (b) Gli ioni (fosfato, potassio, magnesio) entrano nelle cellule e il plasma si svuota: segno principale l'ipofosfatemia, anche con ipopotassiemia e ipomagnesiemia. (c) Rischi: aritmie, insufficienza cardiaca e respiratoria, confusione, nei casi gravi morte. (d) Prevenzione nel tempo: tiamina prima di iniziare, rialimentazione graduale, controllo quotidiano degli elettroliti. Il meccanismo (insulina che spinge gli ioni nelle cellule) e la fase di maggiore attenzione sono dati miei da verificare; disegno originale.",
 enc:["sindrome-rialimentazione"],gl:[],st:/rialimentazione|digiuno prolungato|ipofosfatemia/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",V="var(--va)",INK="var(--ink)",VT="var(--vital)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?12.5:14.5),fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const ld=(d,o="")=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:.75;${o}"/>`;
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="7.5" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect x="8" y="${y}" width="364" height="${h}" rx="3" style="fill:var(--paper);stroke:${INK};stroke-opacity:.25;stroke-width:1"/>`;
  const head=(l,t)=>badge(20,14,l)+tx(32,18,t,{s:1,b:1,st:`fill:${INK}`});
  const bx=(x,y,w,h,k,t,s)=>{t=[].concat(t);s=s?[].concat(s):[];const th=14.5,sh=12.5,tot=t.length*th+(s.length?s.length*sh+3:0);let ty=y+(h-tot)/2+11;
    return `<rect class="fbx${k?" k-"+k:""}" x="${x}" y="${y}" width="${w}" height="${h}" rx="2"/>`+tx(x+w/2,ty.toFixed(1),t,{a:"middle",b:1})+(s.length?tx(x+w/2,(ty+t.length*th+3).toFixed(1),s,{a:"middle",s:1}):"");};
  const an=(a,b)=>`values="${a};${a};${b};${b};${a}" keyTimes="0;.2;.5;.8;1" dur="6s"${R}`;
  const OUT=`stroke:${mx(V,70,INK)};stroke-width:1.2`;
  let o=`<defs><linearGradient id="ri-g" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(V,42)}"/><stop offset="1" style="stop-color:${mx(V,12)}"/></linearGradient>`
   +`<linearGradient id="ri-c" x1="0" x2="1" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(V,26)}"/><stop offset="1" style="stop-color:${mx(V,8)}"/></linearGradient>`
   +`<linearGradient id="ri-r" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(VT,55)}"/><stop offset="1" style="stop-color:${mx(VT,22)}"/></linearGradient></defs>`;

  /* ================= (a) digiuno -> rialimentazione ================= */
  o+=`<g>`+frame(0,164)+head("a","dal digiuno alla rialimentazione");
  o+=`<rect class="fbx" x="16" y="28" width="134" height="112" rx="2"/>`+tx(83,45,"Digiuno prolungato",{a:"middle",b:1});
  o+=`<rect class="fbx k-info" x="230" y="28" width="134" height="112" rx="2"/>`+tx(297,45,"Rialimentazione",{a:"middle",b:1});
  o+=`<path d="M26 118H140M240 118H354" style="fill:none;stroke:${INK};stroke-opacity:.5;stroke-width:1"/>`;
  /* barre: a sinistra basse, a destra alte (animate: salgono) */
  [[34,"glucosio",54],[92,"insulina",60]].forEach(b=>{o+=`<rect x="${b[0]}" y="106" width="26" height="12" rx="1" style="fill:${mx(INK,26)}"/>`+tx(b[0]+13,132,b[1],{a:"middle",s:1});});
  [[250,"glucosio",52],[308,"insulina",60]].forEach(b=>{const y=118-b[2];
    o+=`<rect x="${b[0]}" y="${y}" width="26" height="${b[2]}" rx="1" style="fill:${mx(S,62)}"><animate attributeName="y" values="106;106;${y};${y};106" keyTimes="0;.2;.5;.8;1" dur="6s"${R}/><animate attributeName="height" values="12;12;${b[2]};${b[2]};12" keyTimes="0;.2;.5;.8;1" dur="6s"${R}/></rect>`+tx(b[0]+13,132,b[1],{a:"middle",s:1});});
  o+=tx(190,74,["si riprende","la nutrizione"],{a:"middle",s:1})+FT.arrow(160,100,220,100);
  o+=tx(190,155,"glucosio e insulina rientrano: gli ioni vanno nelle cellule",{a:"middle",s:1});
  o+=`</g>`;

  /* ================= (b) cellula e plasma ================= */
  o+=`<g transform="translate(0,172)">`+frame(0,222)+head("b","fosfato, potassio e magnesio entrano nella cellula");
  o+=tx(16,44,"plasma",{b:1,s:1,st:`fill:${INK}`})+tx(280,44,"cellula",{a:"middle",b:1,s:1,st:`fill:${INK}`});
  /* cellula */
  o+=`<rect x="196" y="52" width="168" height="124" rx="34" style="fill:url(#ri-c);stroke:${mx(V,70,INK)};stroke-width:2"/>`;
  o+=`<ellipse cx="318" cy="114" rx="28" ry="24" style="fill:${mx(V,40,INK)};fill-opacity:.55;stroke:var(--paper);stroke-width:1"/><ellipse cx="318" cy="114" rx="9" ry="8" style="fill:${mx(V,60,INK)};fill-opacity:.7"/>`;
  o+=`<ellipse cx="270" cy="156" rx="14" ry="6" style="fill:${mx(A,35)};stroke:${mx(A,70,INK)};stroke-width:.9"/><ellipse cx="344" cy="64" rx="10" ry="5" style="fill:${mx(A,35)};stroke:${mx(A,70,INK)};stroke-width:.9"/>`;
  [["fosfato",80],["potassio",116],["magnesio",152]].forEach((r,i)=>{const cy=r[1];
    o+=tx(16,cy+4,r[0],{s:1})+`<rect class="fbx" x="74" y="${cy-8}" width="78" height="16" rx="2"/>`
     +`<rect x="75" y="${cy-7}" width="76" height="14" rx="1" style="fill:${mx(S,50)}"><animate attributeName="width" values="76;76;26;26;76" keyTimes="0;.2;.5;.8;1" dur="6s"${R}/></rect>`;
    o+=`<rect x="75" y="${cy-7}" width="26" height="14" rx="1" style="fill:none"/>`;
    o+=FT.arrow(158,cy,208,cy,{h:6});
    [0,1,2].forEach(k=>{o+=`<circle cx="${220+k*11}" cy="${cy+(k%2?-5:4)}" r="3.4" style="fill:${mx(S,70)};stroke:var(--paper);stroke-width:.8"/>`;});
    [0,-1.2,-2.4].forEach(b=>{const m=`<animateMotion dur="3.6s" begin="${b}s"${R} calcMode="linear" path="M158 ${cy}H210"/>`;
      o+=`<circle class="anm" r="3.6" style="fill:${S};stroke:var(--paper);stroke-width:1">${m}</circle>`;});
  });
  o+=ld("M110 62V68","stroke-opacity:0");
  o+=tx(190,200,"il plasma si svuota: ipofosfatemia (segno principale),",{a:"middle",s:1})+tx(190,213,"anche con ipopotassiemia e ipomagnesiemia",{a:"middle",s:1});
  o+=`</g>`;

  /* ================= (c) organi bersaglio ================= */
  o+=`<g transform="translate(0,402)">`+frame(0,204)+head("c","dove colpisce");
  const cards=[["Cuore",["aritmie","insufficienza","cardiaca"]],["Respiro",["insufficienza","respiratoria"]],["Sistema nervoso",["confusione"]]];
  cards.forEach((c,i)=>{const x=16+i*118,cx=x+56;
    o+=`<rect class="fbx" x="${x}" y="28" width="112" height="124" rx="2"/>`+tx(cx,100,c[0],{a:"middle",b:1})+tx(cx,114,c[1],{a:"middle",s:1});
    if(i==0){
      o+=`<g class="anp"><path d="M${cx} 80C${cx-30} 60 ${cx-26} 36 ${cx-12} 38C${cx-4} 38 ${cx} 44 ${cx} 48C${cx} 44 ${cx+4} 38 ${cx+12} 38C${cx+26} 36 ${cx+30} 60 ${cx} 80Z" style="fill:url(#ri-r);stroke:${mx(VT,70,INK)};stroke-width:1.2"/></g>`
       +`<path d="M${cx-28} 58H${cx-12}L${cx-7} 48L${cx} 70L${cx+6} 44L${cx+10} 58H${cx+28}" style="fill:none;stroke:${INK};stroke-width:1.4;stroke-linejoin:round"/>`;
    }
    if(i==1){
      o+=`<path d="M${cx-4} 42C${cx-12} 40 ${cx-26} 54 ${cx-28} 70Q${cx-28} 78 ${cx-20} 78Q${cx-8} 78 ${cx-4} 68Z" style="fill:url(#ri-g);${OUT}"/>`
       +`<path d="M${cx+4} 42C${cx+12} 40 ${cx+26} 54 ${cx+28} 70Q${cx+28} 78 ${cx+20} 78Q${cx+8} 78 ${cx+4} 68Z" style="fill:url(#ri-g);${OUT}"/>`
       +`<path d="M${cx} 34V50M${cx} 50L${cx-9} 60M${cx} 50L${cx+9} 60" style="fill:none;stroke:${INK};stroke-width:1.3;stroke-linecap:round"/>`
       +`<path d="M${cx-34} 86Q${cx} 70 ${cx+34} 86" style="fill:none;stroke:${S};stroke-width:2.2;stroke-linecap:round"><animate attributeName="d" values="M${cx-34} 86Q${cx} 70 ${cx+34} 86;M${cx-34} 86Q${cx} 82 ${cx+34} 86;M${cx-34} 86Q${cx} 70 ${cx+34} 86" keyTimes="0;.5;1" dur="3.6s"${R}/></path>`;
    }
    if(i==2){
      o+=`<path d="M${cx-26} 60C${cx-30} 42 ${cx-10} 34 ${cx} 42C${cx+10} 34 ${cx+30} 42 ${cx+26} 60C${cx+26} 72 ${cx+10} 80 ${cx} 74C${cx-10} 80 ${cx-26} 72 ${cx-26} 60Z" style="fill:url(#ri-g);${OUT}"/>`
       +`<path d="M${cx} 42V74M${cx-18} 54Q${cx-8} 60 ${cx-4} 50M${cx+18} 54Q${cx+8} 60 ${cx+4} 50M${cx-16} 66Q${cx-8} 70 ${cx-4} 64M${cx+16} 66Q${cx+8} 70 ${cx+4} 64" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:1;stroke-linecap:round"/>`
       +`<circle class="anp" cx="${cx+30}" cy="40" r="3" style="fill:${A}"/><circle class="anp" cx="${cx-32}" cy="46" r="2.4" style="fill:${A}"/>`;
    }
  });
  o+=`<rect class="fbx k-alarm" x="16" y="162" width="348" height="30" rx="2"/>`+tx(190,181,"Nei casi più gravi: morte",{a:"middle",b:1});
  o+=`</g>`;

  /* ================= (d) linea del tempo ================= */
  o+=`<g transform="translate(0,614)">`+frame(0,188)+head("d","nel tempo: che cosa fare e controllare");
  o+=`<rect x="124" y="28" width="108" height="78" style="fill:${A};fill-opacity:.12"/>`;
  o+=`<path class="lead" d="M124 28V150M232 28V150" style="stroke-opacity:.5;stroke-dasharray:3 3"/>`;
  o+=tx(70,43,"Prima",{a:"middle",b:1})+tx(178,43,"Inizio graduale",{a:"middle",b:1})+tx(298,43,"Poi si sale piano",{a:"middle",b:1});
  o+=tx(178,62,"più attenzione",{a:"middle",s:1});
  o+=bx(24,54,92,48,"ok","Tiamina",["prima di","iniziare"]);
  [[130,10],[166,16],[202,22]].forEach(b=>{o+=`<rect x="${b[0]}" y="${104-b[1]}" width="26" height="${b[1]}" rx="1" style="fill:${mx(S,45)}"/>`;});
  [[240,30],[272,36],[304,42],[336,48]].forEach(b=>{o+=`<rect x="${b[0]}" y="${104-b[1]}" width="24" height="${b[1]}" rx="1" style="fill:${mx(S,62)}"/>`;});
  o+=FT.arrow(16,104,364,104)+tx(364,120,"tempo",{a:"end",s:1})+tx(124,120,"apporto di nutrizione",{s:1});
  /* controllo quotidiano */
  o+=`<path d="M124 138H364" style="fill:none;stroke:${INK};stroke-opacity:.45;stroke-width:1"/>`;
  for(let x=136;x<=352;x+=24)o+=`<circle cx="${x}" cy="138" r="4.4" style="fill:var(--paper);stroke:${S};stroke-width:1.5"/>`;
  o+=`<circle class="anm" r="4.6" style="fill:${S};stroke:var(--paper);stroke-width:1.2"><animateMotion dur="6s" begin="-1s"${R} calcMode="linear" path="M136 138H352"/></circle>`;
  o+=tx(16,142,"ogni giorno",{b:1,s:1,st:`fill:${INK}`});
  o+=tx(244,165,"controllo quotidiano degli elettroliti",{a:"middle",b:1})+tx(244,179,"fosfato, potassio, magnesio",{a:"middle",s:1});
  o+=`</g>`;
  return FT.svg(380,806,"Tavola sulla sindrome da rialimentazione. a: dopo un lungo digiuno, quando si riprende la nutrizione, glucosio e insulina rientrano; le barre salgono. b: gli ioni fosfato, potassio e magnesio entrano nella cellula, con frecce animate, e le barre del plasma calano; segno principale l'ipofosfatemia, anche con ipopotassiemia e ipomagnesiemia. c: organi bersaglio: cuore con aritmie e insufficienza cardiaca, respiro con insufficienza respiratoria, sistema nervoso con confusione; nei casi gravi la morte. d: linea del tempo: tiamina prima di iniziare, inizio graduale della nutrizione con più attenzione, poi si sale piano, con controllo quotidiano degli elettroliti.",o);
 })()},
{id:"fig-nutrizione-enterale",wide:1,t:"Nutrizione enterale: accessi, posizione, pompa e complicanze",c:"Tavola in quattro parti. (a) Sezione schematica di testa e tronco con i tre accessi: sondino naso-gastrico (o naso-digiunale, tratteggio) per la breve durata, meno di 4-6 settimane; PEG e digiunostomia per i tempi lunghi. I pallini mostrano il percorso del nutriente. (b) Scelta dell'accesso in base alla durata. (c) Testata a 30-45° durante e per almeno 30-60 minuti dopo. (d) Sacca, pompa e sonda; ostruzione (lavaggio con circa 30 ml di acqua prima e dopo nutrizione e farmaci, ogni 4-6 ore nella continua), aspirazione, diarrea e buried bumper nella PEG con il ruolo dell'infermiere. Disegno originale.",
 enc:["nutrizione-enterale"],gl:["PEG","Ristagno gastrico"],st:/nutrizione enterale|sondino|PEG|gastrostomia|digiunostomia/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",W="var(--vital)",K="var(--ok)",INK="var(--ink)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||13.5,fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="8" style="fill:var(--paper);stroke:${INK};stroke-width:1.2"/>`+tx(x,y+4,l,{a:"middle",b:1,fs:11});
  const panel=(y,h,l,t)=>`<rect class="fbx" x="8" y="${y}" width="364" height="${h}" rx="2"/>`+badge(24,y+17,l)+tx(38,y+21,t,{b:1});
  const dots=(d,n,dur,r)=>Array.from({length:n},(_,i)=>`<circle class="fdrop anm" r="${r||2.6}" style="fill:${S}"><animateMotion dur="${dur}s" begin="-${(dur/n*i).toFixed(2)}s"${R} path="${d}"/></circle>`).join("");
  const tube=(d,w,col)=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.45;stroke-width:${w+1.6};stroke-linecap:round;stroke-linejoin:round"/><path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const line=(d,o="")=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:1;${o}"/>`;
  const chip=(x,y,w,l,c)=>`<rect class="fbx ${c||""}" x="${x}" y="${y}" width="${w}" height="20" rx="2"/>`+tx(x+w/2,y+14,l,{a:"middle",fs:11});
  let o="";
  o+=`<defs><linearGradient id="ne-sk" x1="0" x2="1"><stop offset="0" style="stop-color:${mx(INK,5)}"/><stop offset="1" style="stop-color:${mx(INK,15)}"/></linearGradient>`
   +`<linearGradient id="ne-or" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(W,34)}"/><stop offset="1" style="stop-color:${mx(W,12)}"/></linearGradient>`
   +`<linearGradient id="ne-bg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(S,8)}"/><stop offset="1" style="stop-color:${mx(S,44)}"/></linearGradient></defs>`;
  /* ---------- a ---------- */
  o+=panel(8,256,"a","Tre accessi, un percorso");
  const body="M40 256L42 118C46 104 76 102 90 100L102 100C116 102 146 104 150 118L152 256";
  o+=`<rect x="88" y="84" width="16" height="20" style="fill:${mx(INK,12)}"/>`;
  o+=`<path d="${body}Z" style="fill:url(#ne-sk);stroke:none"/><path d="${body}" style="fill:none;stroke:${INK};stroke-opacity:.5;stroke-width:1.2"/>`;
  o+=`<ellipse cx="96" cy="62" rx="20" ry="25" style="fill:${mx(INK,9)};stroke:${INK};stroke-opacity:.5;stroke-width:1.2"/>`;
  o+=`<path d="M115 58L123 70L115 72" style="fill:${mx(INK,9)};stroke:${INK};stroke-opacity:.5;stroke-width:1.2;stroke-linejoin:round"/><circle cx="106" cy="54" r="1.6" style="fill:${INK};fill-opacity:.6"/>`;
  o+=tube("M97 96V136",5,mx(W,40));
  o+=`<path d="M94 134C112 128 134 138 130 162C126 184 100 188 94 170C90 160 102 154 100 148C98 142 94 142 94 134Z" style="fill:url(#ne-or);stroke:${INK};stroke-opacity:.5;stroke-width:1.2"/>`;
  const coil="M106 184C98 186 94 190 96 196C100 202 124 200 126 208C128 216 94 214 94 222C94 232 124 228 122 240";
  o+=tube(coil,7,mx(W,26));
  o+=tx(48,166,"stomaco",{s:1,h:1})+tx(46,222,"digiuno",{s:1,h:1});
  /* sondino */
  const ng="M116 71C106 72 98 80 97 96L97 134C98 146 106 154 112 160";
  const nd="M112 160C112 172 106 180 100 188C97 192 96 194 97 197";
  const peg="M160 150L118 157",jej="M160 206L122 208";
  o+=`<path class="fs" d="${nd}" style="stroke-dasharray:3 3"/><path class="fs" d="${ng}"/><path class="fs" d="${peg}"/><path class="fs" d="${jej}"/>`;
  o+=`<rect x="119" y="151" width="4" height="11" rx="1" style="fill:${S}"/><rect x="148" y="144" width="4" height="12" rx="1" style="fill:${S}"/>`;
  o+=`<rect x="121" y="203" width="4" height="10" rx="1" style="fill:${S}"/><rect x="148" y="200" width="4" height="12" rx="1" style="fill:${S}"/>`;
  o+=`<circle cx="161" cy="150" r="2.6" class="fl" style="fill:var(--paper)"/><circle cx="161" cy="206" r="2.6" class="fl" style="fill:var(--paper)"/>`;
  o+=line("M124 68L164 66","stroke-dasharray:3 3");
  o+=badge(173,66,"1")+badge(173,150,"2")+badge(173,206,"3");
  o+=dots(ng+nd.replace("M112 160","L112 160"),3,6)+dots(peg,2,3.2)+dots(jej,2,3.2);
  o+=tx(188,50,"Sondino naso-gastrico",{b:1})+tx(188,64,"o naso-digiunale (tratteggio)")+tx(188,79,["breve durata: meno di","4-6 settimane"],{s:1});
  o+=`<path class="lead" d="M188 104H366"/>`;
  o+=tx(188,128,"PEG",{b:1})+tx(188,142,["gastrostomia endoscopica","percutanea"])+tx(188,170,"tempi lunghi",{s:1});
  o+=`<path class="lead" d="M188 184H366"/>`;
  o+=tx(188,200,"Digiunostomia",{b:1})+tx(188,214,"nel digiuno")+tx(188,229,"tempi lunghi",{s:1});
  o+=`<circle cx="193" cy="249" r="2.6" style="fill:${S}"/>`+tx(202,253,"percorso del nutriente",{s:1});
  /* ---------- b ---------- */
  o+=panel(272,128,"b","Quale accesso, per quanto tempo");
  o+=`<rect class="eyrow" x="20" y="300" width="170" height="66" rx="2"/><rect class="fbx k-info" x="190" y="300" width="170" height="66" rx="2"/>`;
  o+=tx(28,314,"Breve durata",{b:1})+tx(198,314,"Tempi lunghi",{b:1});
  o+=chip(28,319,96,"Naso-gastrico")+chip(28,342,100,"Naso-digiunale")+chip(198,319,48,"PEG")+chip(198,342,100,"Digiunostomia");
  o+=`<path class="fl" d="M20 374H354"/><path class="fl" d="M348 370L355 374L348 378" style="stroke-linecap:round"/><path class="lead" d="M190 368V380"/>`;
  o+=tx(190,394,"4-6 settimane",{a:"middle",s:1})+tx(20,394,"inizio",{s:1})+tx(360,394,"durata",{a:"end",s:1});
  /* ---------- c ---------- */
  o+=panel(408,124,"c","Posizione del paziente");
  const hx=96,hy=506;
  o+=`<path d="M${hx} ${hy}L196 ${hy}" style="fill:none;stroke:${INK};stroke-opacity:.14;stroke-width:15;stroke-linecap:round"/><path d="M${hx} ${hy}L34 458" style="fill:none;stroke:${INK};stroke-opacity:.14;stroke-width:15;stroke-linecap:round"/>`;
  o+=`<path d="M${hx} ${hy}L184 ${hy}" style="fill:none;stroke:${mx(INK,24)};stroke-width:9;stroke-linecap:round"/><path d="M${hx} ${hy}L43 462" style="fill:none;stroke:${mx(INK,24)};stroke-width:9;stroke-linecap:round"/>`;
  o+=`<circle cx="31" cy="450" r="9" style="fill:${mx(INK,12)};stroke:${INK};stroke-opacity:.5;stroke-width:1.2"/>`;
  o+=`<path class="lead" d="M26 520H200M40 520V528M184 520V528"/><circle cx="${hx}" cy="${hy}" r="2.5" style="fill:${INK}"/>`;
  o+=`<path class="dash" d="M24 ${hy}H${hx}" style="stroke-dasharray:3 3;stroke-width:1"/><path d="M62 ${hy}A34 34 0 0 1 70 483" style="fill:none;stroke:${S};stroke-width:1.8"/>`;
  o+=tx(20,498,"30-45°",{b:1,fs:11,h:1});
  o+=tx(214,448,"Testata a 30-45°",{b:1});
  o+=`<rect class="fbx k-info" x="214" y="456" width="68" height="16" rx="2"/><rect class="dashbox" x="282" y="456" width="82" height="16" rx="2"/>`;
  o+=tx(248,468,"durante",{a:"middle",fs:11})+tx(323,468,"dopo",{a:"middle",fs:11});
  o+=tx(248,488,"la nutrizione",{a:"middle",s:1})+tx(323,488,["almeno 30-60","min dopo"],{a:"middle",s:1});
  o+=tx(214,514,["Controlla l'angolo della","testata e la posizione"],{s:1});
  /* ---------- d ---------- */
  o+=panel(540,292,"d","Pompa, sacca e ruolo dell'infermiere");
  o+=`<path class="lead" d="M46 573V578"/><circle cx="46" cy="571" r="2.4" class="fl" style="fill:var(--paper)"/>`;
  o+=`<path d="M30 578H62C66 578 68 582 68 586V622C68 628 64 632 58 632H34C28 632 24 628 24 622V586C24 582 26 578 30 578Z" style="fill:url(#ne-bg);stroke:${INK};stroke-opacity:.55;stroke-width:1.2"/>`;
  o+=`<path d="M26 596H66" style="stroke:${INK};stroke-opacity:.3;stroke-width:1;stroke-dasharray:3 3"/>`;
  o+=tx(74,604,"sacca",{s:1});
  o+=`<path class="lead" d="M46 632V638"/><rect x="40" y="638" width="12" height="18" rx="3" style="fill:var(--paper);stroke:${INK};stroke-opacity:.55"/>`;
  const pl="M46 656V684H76";
  o+=`<path class="fl" d="${pl}" style="stroke-width:1.2"/>`;
  o+=`<rect x="76" y="656" width="96" height="68" rx="4" style="fill:${mx(INK,6)};stroke:${INK};stroke-opacity:.6;stroke-width:1.2"/>`;
  o+=`<rect class="eyrow" x="84" y="664" width="80" height="24" rx="2"/>`+tx(124,681,"ml/h",{a:"middle",b:1,fs:12});
  o+=tx(124,706,"continua / boli",{a:"middle",s:1});
  o+=tx(124,650,"pompa",{a:"middle",s:1,h:1});
  const out="M124 724V756";
  o+=`<path class="fl" d="${out}" style="stroke-width:1.6"/><path class="fl" d="M119 750L124 757L129 750"/>`;
  o+=tx(124,774,"alla sonda",{a:"middle",s:1});
  o+=dots(pl,2,3.6,2.4)+dots(out,2,2.6,2.4);
  const cd=(y,h,cls,t,ls)=>`<rect class="fbx ${cls}" x="184" y="${y}" width="180" height="${h}" rx="2"/>`+tx(192,y+17,t,{b:1})+tx(192,y+32,ls,{fs:11,lh:13});
  o+=cd(572,64,"k-warn","Ostruzione",["lavaggio con acqua (circa","30 ml) prima e dopo nutrizione","e farmaci; ogni 4-6 h se continua"]);
  o+=cd(644,50,"k-alarm","Aspirazione",["testata a 30-45° durante e per","almeno 30-60 min dopo"]);
  o+=cd(702,50,"k-warn","Diarrea",["osservare e segnalare la","comparsa"]);
  o+=cd(760,64,"k-warn","PEG: buried bumper",["ruotare e mobilizzare la sonda","dopo la guarigione dello stoma"]).replace("<rect","<rect");
  o+=`<rect class="eyrow" x="20" y="780" width="150" height="38" rx="2"/>`+tx(28,796,["anche dislocazione,","iperglicemia"],{fs:11,lh:13}).replace("x=\"28\"","x=\"28\"");
  return FT.svg(380,840,"Tavola sulla nutrizione enterale. a: sezione schematica di testa e tronco con i tre accessi: sondino naso-gastrico o naso-digiunale per la breve durata, cioè meno di 4-6 settimane; gastrostomia endoscopica percutanea (PEG) e digiunostomia per i tempi lunghi; i pallini animati mostrano il percorso del nutriente fino allo stomaco o al digiuno. b: scelta dell'accesso in base alla durata. c: paziente con la testata a 30-45 gradi durante la nutrizione e per almeno 30-60 minuti dopo. d: sacca, pompa e sonda; complicanze con la risposta dell'infermiere: ostruzione, lavaggio con circa 30 ml di acqua prima e dopo nutrizione e farmaci e ogni 4-6 ore nella nutrizione continua; aspirazione, testata alzata; diarrea, osservare e segnalare; PEG, rotazione e mobilizzazione della sonda per evitare il buried bumper; anche dislocazione e iperglicemia.",o);
 })()},
{id:"fig-nutrizione-parenterale",wide:1,t:"Nutrizione parenterale: accessi, sacca, complicanze e controlli",c:"Tavola in quattro parti. (a) Accesso periferico (bassa osmolarità, meno di 800-900 mOsm/L) o centrale con CVC o PICC (alta osmolarità), con il percorso della miscela dalla sacca. (b) Sacca a più scomparti: glucosio, aminoacidi, lipidi, con elettroliti e vitamine aggiunti; proporzioni qualitative. (c) Complicanze con il controllo associato: infezione del catetere, iperglicemia, squilibri elettrolitici, danno epatico, ipoglicemia se si interrompe bruscamente. (d) Controlli infermieristici: asepsi, linea dedicata, glicemia ed esami, peso e bilancio. Disegno originale.",
 enc:["nutrizione-parenterale"],gl:[],st:/nutrizione parenterale|parenterale|NPT|catetere venoso centrale/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",W="var(--vital)",K="var(--ok)",INK="var(--ink)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||13.5,fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="8" style="fill:var(--paper);stroke:${INK};stroke-width:1.2"/>`+tx(x,y+4,l,{a:"middle",b:1,fs:11});
  const panel=(y,h,l,t)=>`<rect class="fbx" x="8" y="${y}" width="364" height="${h}" rx="2"/>`+badge(24,y+17,l)+tx(38,y+21,t,{b:1});
  const dots=(d,n,dur,r)=>Array.from({length:n},(_,i)=>`<circle class="fdrop anm" r="${r||2.6}" style="fill:${S}"><animateMotion dur="${dur}s" begin="-${(dur/n*i).toFixed(2)}s"${R} path="${d}"/></circle>`).join("");
  const tube=(d,w,col)=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.45;stroke-width:${w+1.6};stroke-linecap:round;stroke-linejoin:round"/><path d="${d}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const line=(d,o="")=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:1;${o}"/>`;
  const chip=(x,y,w,l,c)=>`<rect class="fbx ${c||""}" x="${x}" y="${y}" width="${w}" height="20" rx="2"/>`+tx(x+w/2,y+14,l,{a:"middle",fs:11});
  let o="";
  o+=`<defs><linearGradient id="np-sk" x1="0" x2="1"><stop offset="0" style="stop-color:${mx(INK,5)}"/><stop offset="1" style="stop-color:${mx(INK,15)}"/></linearGradient>`
   +`<linearGradient id="np-ht" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(W,34)}"/><stop offset="1" style="stop-color:${mx(W,12)}"/></linearGradient>`
   +`<linearGradient id="np-bg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${mx(S,8)}"/><stop offset="1" style="stop-color:${mx(S,44)}"/></linearGradient></defs>`;
  const sk=`fill:url(#np-sk);stroke:${INK};stroke-opacity:.5;stroke-width:1.2`;
  const tile=(x,y,cls,g)=>`<rect class="fbx ${cls}" x="${x}" y="${y}" width="28" height="28" rx="2"/><g style="fill:none;stroke:${INK};stroke-width:1.4;stroke-linecap:round;stroke-linejoin:round" transform="translate(${x+14} ${y+14})">${g}</g>`;
  const drop="M0 -9C5 -2 7 1 7 4C7 8 4 10 0 10C-4 10 -7 8 -7 4C-7 1 -5 -2 0 -9Z";
  const G={
   inf:`<path d="M-8 8L2 -2"/><circle cx="5" cy="-5" r="4"/><path d="M5 -11V-9M11 -5H9M9 -11L8 -9M1 -11L2 -9"/>`,
   hyper:`<path d="${drop}" transform="translate(-2 1) scale(.8)"/><path d="M8 -2V-9M5 -6L8 -9L11 -6"/>`,
   hypo:`<path d="${drop}" transform="translate(-2 -1) scale(.8)"/><path d="M8 -9V-2M5 -5L8 -2L11 -5"/>`,
   ion:`<circle cx="-4" cy="0" r="5"/><circle cx="6" cy="0" r="4"/><path d="M-6 0H-2M-4 -2V2"/><path d="M4 0H8"/>`,
   liv:`<path d="M-10 -3C-6 -8 4 -8 10 -3C10 4 4 8 -2 7C-8 6 -10 2 -10 -3Z"/><path d="M0 -6C1 -2 0 2 -3 4"/>`,
   shield:`<path d="M0 -9L8 -6V1C8 6 4 9 0 10C-4 9 -8 6 -8 1V-6Z"/><path d="M-3 1L-1 3L4 -3"/>`,
   lines:`<path d="M-9 -4H9M-9 4H9"/><path d="M-9 4H9" style="stroke:${S};stroke-width:2.6"/>`,
   sugar:`<path d="${drop}" transform="translate(0 0) scale(.9)"/><path d="M-3 4H3"/>`,
   scale:`<path d="M0 -8V8M-5 8H5M-9 -3H9"/><path d="M-9 -3L-11 3H-7ZM9 -3L7 3H11Z"/>`
  };
  /* ---------- a ---------- */
  o+=panel(8,260,"a","Accessi venosi");o+=`<g transform="translate(0 10)">`;
  o+=`<path d="M56 250L56 96C56 82 74 78 86 78H98C110 78 128 82 128 96L128 250Z" style="${sk};stroke:none"/>`;
  const arm1="M60 92L40 150L34 210",arm2="M124 92L146 150L152 208";
  [arm1,arm2].forEach(a=>{o+=`<path d="${a}" style="fill:none;stroke:${INK};stroke-opacity:.45;stroke-width:16;stroke-linecap:round;stroke-linejoin:round"/><path d="${a}" style="fill:none;stroke:${mx(INK,12)};stroke-width:14;stroke-linecap:round;stroke-linejoin:round"/>`});
  o+=`<path d="M56 250L56 96C56 82 74 78 86 78H98C110 78 128 82 128 96L128 250" style="fill:none;stroke:${INK};stroke-opacity:.5;stroke-width:1.2"/>`;
  o+=`<rect x="85" y="60" width="14" height="20" style="fill:${mx(INK,12)}"/><circle cx="92" cy="44" r="18" style="${sk}"/>`;
  o+=`<path d="M82 112C92 104 106 110 106 122C106 138 96 150 90 158C82 150 76 140 76 128C76 118 78 114 82 112Z" style="fill:url(#np-ht);stroke:${INK};stroke-opacity:.5;stroke-width:1.2"/>`;
  const vein=(d,w)=>`<path d="${d}" style="fill:none;stroke:${mx(S,55)};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  o+=vein("M88 78V114",6)+vein("M32 196L38 148C42 118 54 98 70 92L88 88",3)+vein("M150 150L148 196",3);
  const picc="M34 200L38 148C42 118 54 98 70 92L88 90",cvc="M102 70C94 72 88 84 88 92V116";
  o+=`<path d="${picc}" style="fill:none;stroke:${INK};stroke-width:1.8;stroke-dasharray:5 3;stroke-linecap:round"/><path d="${cvc}" class="fs"/><circle cx="88" cy="116" r="2.6" style="fill:${S}"/>`;
  o+=`<rect x="30" y="196" width="8" height="6" rx="1" style="fill:var(--paper);stroke:${INK};stroke-width:1.2"/>`;
  o+=`<path d="M150 176L156 168" style="stroke:${INK};stroke-width:2;stroke-linecap:round"/><circle cx="156" cy="167" r="2.6" class="fl" style="fill:var(--paper)"/>`;
  o+=badge(138,184,"1")+badge(112,96,"2");
  /* sacca */
  o+=`<path class="lead" d="M196 16V24"/><circle cx="196" cy="14" r="3" class="fl" style="fill:var(--paper)"/>`;
  o+=`<path d="M182 28H210C214 28 216 31 216 35V72C216 78 212 82 206 82H186C180 82 176 78 176 72V35C176 31 178 28 182 28Z" style="fill:url(#np-bg);stroke:${INK};stroke-opacity:.55;stroke-width:1.2"/>`;
  const pc="M176 52C150 52 126 62 102 70",pp="M196 82C196 140 180 168 158 172";
  o+=`<path d="${pc}" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:1.2"/><path d="${pp}" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:1.2"/>`;
  o+=dots(pc,3,4.5)+dots(pp,3,5);
  o+=tx(226,46,["Sacca: la via dipende","dall'osmolarità"],{fs:11});
  o+=`<path class="lead" d="M176 104H366"/>`;
  o+=badge(186,126,"1")+tx(202,122,"Vena periferica",{b:1})+tx(202,136,["bassa osmolarità:","< 800-900 mOsm/L"],{s:1});
  o+=`<path class="lead" d="M176 168H366"/>`;
  o+=badge(186,190,"2")+tx(202,186,"Catetere centrale",{b:1})+tx(202,200,["CVC o PICC, punta in vena","cava; alta osmolarità"],{s:1});
  o+=`<circle cx="186" cy="238" r="2.6" style="fill:${S}"/>`+tx(196,242,"percorso della miscela",{s:1});o+=`</g>`;
  /* ---------- b ---------- */
  o+=panel(276,168,"b","Sacca a più scomparti");
  o+=`<path d="M190 296V306" class="lead"/><circle cx="190" cy="294" r="3" class="fl" style="fill:var(--paper)"/>`;
  o+=`<rect x="24" y="306" width="332" height="74" rx="8" style="fill:${mx(INK,4)};stroke:${INK};stroke-opacity:.55;stroke-width:1.2"/>`;
  [["Glucosio",A,34],["Aminoacidi",S,36],["Lipidi",A,12]].forEach((c,i)=>{const x=32+i*108;o+=`<rect x="${x}" y="314" width="100" height="58" rx="5" style="fill:${mx(c[1],c[2])};stroke:${INK};stroke-opacity:.35"/>`+tx(x+50,347,c[0],{a:"middle",b:1,fs:12});});
  o+=chip(24,388,104,"+ Elettroliti")+chip(134,388,92,"+ Vitamine");
  o+=tx(24,424,["Proporzioni variabili con la prescrizione.","Set cambiato di norma ogni 24 h se c'è lipide."],{s:1});
  /* ---------- c ---------- */
  o+=panel(452,208,"c","Complicanze e controllo associato");
  const rows=[["Infezione del","catetere","tecnica asettica, cambio del","set secondo protocollo","inf","k-warn"],["Iperglicemia","","controllo della glicemia","","hyper","k-warn"],["Squilibri","elettrolitici","controllo degli elettroliti","","ion","k-warn"],["Danno epatico","","funzione epatica","e trigliceridi","liv","k-warn"],["Ipoglicemia","(stop brusco)","non interrompere","bruscamente la nutrizione","hypo","k-alarm"]];
  rows.forEach((r,i)=>{const y=482+i*34;o+=tile(16,y,r[5],G[r[4]])+tx(52,y+(r[1]?12:18),[r[0]].concat(r[1]?[r[1]]:[]),{b:1,fs:11,lh:12})+`<path class="fl" d="M168 ${y+14}H180M176 ${y+10}L180 ${y+14}L176 ${y+18}" style="stroke-width:1.2"/>`+tx(190,y+(r[3]?12:18),[r[2]].concat(r[3]?[r[3]]:[]),{fs:11,lh:12});});
  /* ---------- d ---------- */
  o+=panel(668,176,"d","Controlli dell'infermiere");
  const cr=[["Asepsi","tecnica asettica; set cambiato","a protocollo (24 h con lipidi)","shield"],["Linea dedicata","lume del catetere dedicato","alla nutrizione","lines"],["Glicemia ed esami","glicemia, elettroliti, funzione","epatica, trigliceridi","sugar"],["Peso e bilancio","peso e bilancio idrico","controllati nel tempo","scale"]];
  cr.forEach((r,i)=>{const y=696+i*36;o+=tile(16,y,"eyrow",G[r[3]])+tx(52,y+18,r[0],{b:1,fs:11})+tx(160,y+12,[r[1],r[2]],{fs:11,lh:12});});
  return FT.svg(380,856,"Tavola sulla nutrizione parenterale. a: corpo con accesso venoso periferico nell'avambraccio, per miscele a bassa osmolarità (meno di 800-900 mOsm/L), e catetere venoso centrale, CVC o PICC, con la punta nella vena cava, per miscele ad alta osmolarità; i pallini animati mostrano il percorso della miscela dalla sacca. b: sacca a più scomparti con glucosio, aminoacidi e lipidi, più elettroliti e vitamine aggiunti; set cambiato di norma ogni 24 ore se c'è lipide. c: complicanze con il controllo associato: infezione del catetere, iperglicemia, squilibri elettrolitici, danno epatico, ipoglicemia se si interrompe bruscamente. d: controlli infermieristici: asepsi, linea dedicata, glicemia ed esami, peso e bilancio idrico.",o);
 })()},
{id:"fig-dieta-mediterranea",wide:1,t:"Il piatto mediterraneo e le diete terapeutiche",c:"Tavola in tre parti. (a) Il piatto mediterraneo: verdura, frutta, cereali integrali, legumi, olio extravergine e pesce da privilegiare, disegnati in sei spicchi uguali. (b) Dal molto al poco: gli stessi sei gruppi in verde, poca carne rossa e pochi zuccheri in ambra; l'indicatore scorre sugli otto gruppi, ognuno con lo stesso spazio (schema qualitativo: la voce non indica porzioni né frequenze). (c) Le diete terapeutiche citate nella voce: iposodica (< 5 g di sale al giorno, scompenso e ipertensione), ipoproteica (malattia renale cronica avanzata), senza glutine (celiachia), per il diabete (carboidrati complessi, distribuzione regolare, fibre). L'alimentazione è parte della prevenzione e della cura di molte malattie; riferimento: linee guida CREA. Disegno originale.",
 enc:["dieta-mediterranea"],gl:[],st:/dieta mediterranea|mediterranea|iposodica|celiachia|senza glutine|alimentazione sana/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",INK="var(--ink)",OK="var(--ok)",VT="var(--vital)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?12.5:14.5),fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const ld=(d,o="")=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:.75;${o}"/>`;
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.6" style="fill:${INK};fill-opacity:.7"/>`;
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="7.5" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect x="8" y="${y}" width="364" height="${h}" rx="3" style="fill:var(--paper);stroke:${INK};stroke-opacity:.25;stroke-width:1"/>`;
  const sk=(c,pf,ps)=>`fill:${mx(c,pf)};stroke:${mx(c,ps||80,INK)};stroke-width:.9;stroke-linejoin:round`;
  const mv=(path,dur,b,r,c)=>{const m=`<animateMotion dur="${dur}s" begin="${b}s"${R} calcMode="linear" path="${path}"/>`;
    return `<circle class="anm" r="${r+3.4}" style="fill:${c};fill-opacity:.22">${m}</circle><circle class="anm" r="${r}" style="fill:${c};stroke:var(--paper);stroke-width:1">${m}</circle>`;};
  const GR="#3f8f4a",RD="#c0463c",GO="#c9a227",LG="#7f9a2e",BL="#3b7ea8",BR="#a8453b",PK="#d46a98",OR="#c98d4b",TL="#1f8a85";
  const ic=(n,x,y,s)=>{let g="";
   if(n==="verdura")g=`<rect x="-3" y="3" width="6" height="9" rx="1.5" style="${sk(GR,35)}"/><circle cx="-6.5" cy="-1" r="6" style="${sk(GR,70)}"/><circle cx="6.5" cy="-1" r="6" style="${sk(GR,70)}"/><circle cx="0" cy="-5.5" r="7" style="${sk(GR,78)}"/>`;
   if(n==="frutta")g=`<circle cx="-4" cy="2.5" r="8" style="${sk(RD,75)}"/><circle cx="4" cy="2.5" r="8" style="${sk(RD,75)}"/><path d="M0 -5Q1 -9 3 -11" style="fill:none;stroke:${mx(BR,80,INK)};stroke-width:1.4;stroke-linecap:round"/><ellipse cx="6" cy="-8" rx="4.5" ry="2.2" transform="rotate(-25 6 -8)" style="${sk(GR,80)}"/>`;
   if(n==="cereali")g=`<path d="M0 13V-11" style="fill:none;stroke:${mx(GO,80,INK)};stroke-width:1.3"/>`+[-9,-3,3].map(y=>`<ellipse cx="-4.2" cy="${y+1.5}" rx="2.6" ry="4.6" transform="rotate(28 -4.2 ${y+1.5})" style="${sk(GO,80)}"/><ellipse cx="4.2" cy="${y+1.5}" rx="2.6" ry="4.6" transform="rotate(-28 4.2 ${y+1.5})" style="${sk(GO,80)}"/>`).join("")+`<ellipse cx="0" cy="-12" rx="2.4" ry="4" style="${sk(GO,80)}"/>`;
   if(n==="legumi")g=`<path d="M-12 -3C-7 -13 9 -9 12 4C4 10 -9 7 -12 -3Z" style="${sk(GR,60)}"/>`+[[-5.5,-1],[0,1.5],[5.5,3]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" style="${sk(LG,85)}"/>`).join("");
   if(n==="olio")g=`<path d="M-3 -12h6v5l3.5 4v12.5a2 2 0 0 1 -2 2h-9a2 2 0 0 1 -2 -2v-12.5l3.5 -4z" style="${sk(LG,70)}"/><rect x="-4.5" y="2" width="9" height="6" rx="1" style="fill:var(--paper);fill-opacity:.55"/><rect x="-3.2" y="-14" width="6.4" height="3" rx="1" style="${sk(BR,60)}"/>`;
   if(n==="pesce")g=`<path d="M-12 0C-7 -9 5 -9 9 0C5 9 -7 9 -12 0Z" style="${sk(BL,70)}"/><path d="M8 0L14 -6V6Z" style="${sk(BL,70)}"/><circle cx="-7" cy="-1.6" r="1.3" style="fill:${INK}"/><path d="M-2 -5Q1 0 -2 5" style="fill:none;stroke:${mx(BL,80,INK)};stroke-width:.9"/>`;
   if(n==="carne")g=`<path d="M-12 -2C-13 -10 -3 -12 3 -10C11 -9 14 -2 12 4C10 11 0 13 -6 10C-11 8 -12 3 -12 -2Z" style="${sk(BR,65)}"/><circle cx="3" cy="0" r="3.4" style="fill:var(--paper);stroke:${mx(BR,80,INK)};stroke-width:.9"/><path d="M-8 -3Q-5 -6 -2 -4" style="fill:none;stroke:var(--paper);stroke-opacity:.7;stroke-width:1.2"/>`;
   if(n==="dolci")g=`<path d="M-9 2L9 2L6 12H-6Z" style="${sk(OR,75)}"/><path d="M-10 2C-12 -4 -6 -6 -4 -8C-3 -12 3 -12 4 -8C8 -6 12 -3 10 2Z" style="${sk(PK,75)}"/><circle cx="0" cy="-12" r="2.3" style="${sk(RD,90)}"/>`;
   if(n==="sale")g=`<path d="M-6 -6C-6 -12 6 -12 6 -6V11a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2Z" style="${sk(BL,25)}"/><path d="M-6 -6H6" style="stroke:${mx(INK,50)};stroke-width:.8"/>`+[[-2.5,-9],[0,-9.5],[2.5,-9],[0,-7.5]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r=".8" style="fill:${INK}"/>`).join("");
   if(n==="rene")g=`<path d="M-3 -12C-11 -12 -13 -2 -10 5C-8 11 -2 12 1 8C-2 6 -3 3 -2 0C-3 -3 -1 -5 3 -6C2 -10 0 -12 -3 -12Z" style="${sk(BR,60)}" transform="rotate(20)"/>`;
   if(n==="glutine")g=ic("cereali",0,0,1)+`<path d="M-12 12L12 -12" style="stroke:${VT};stroke-width:2.2;stroke-linecap:round"/>`;
   if(n==="goccia")g=`<path d="M0 -12C5 -4 9 0 9 5A9 9 0 0 1 -9 5C-9 0 -5 -4 0 -12Z" style="${sk(VT,60)}"/><path d="M-4 5Q-3 8 0 8.5" style="fill:none;stroke:var(--paper);stroke-opacity:.8;stroke-width:1.3;stroke-linecap:round"/>`;
   return `<g transform="translate(${x},${y}) scale(${s||1})">${g}</g>`;};
  const IT=[["verdura","Verdura",GR],["frutta","Frutta",RD],["cereali","Cereali integrali",GO],["legumi","Legumi",LG],["olio","Olio extravergine",LG],["pesce","Pesce",BL]];
  let o="";
  /* ---------- a: il piatto ---------- */
  let Y=0;
  o+=frame(Y,232)+badge(20,Y+14,"a")+tx(32,Y+18,"il piatto mediterraneo",{s:1,b:1,st:`fill:${INK}`});
  const cx=106,cy=Y+130,RO=84,RI=72;
  o+=`<circle cx="${cx}" cy="${cy}" r="${RO}" style="fill:${mx(INK,5)};stroke:${INK};stroke-opacity:.45;stroke-width:1.1"/><circle cx="${cx}" cy="${cy}" r="${RI}" style="fill:var(--paper);stroke:${INK};stroke-opacity:.3;stroke-width:.8"/>`;
  const pt=(r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy+r*Math.sin(a*Math.PI/180)];
  IT.forEach((it,i)=>{const a0=-90+60*i,a1=a0+60,p0=pt(RI-2,a0),p1=pt(RI-2,a1);
    o+=`<path d="M${cx} ${cy}L${p0[0].toFixed(1)} ${p0[1].toFixed(1)}A${RI-2} ${RI-2} 0 0 1 ${p1[0].toFixed(1)} ${p1[1].toFixed(1)}Z" style="fill:${mx(it[2],17)};stroke:var(--paper);stroke-width:2.2"/>`;});
  IT.forEach((it,i)=>{const am=-60+60*i,p=pt(40,am),b=pt(65,am);o+=ic(it[0],p[0].toFixed(1),p[1].toFixed(1),1.05);o+=badge(b[0].toFixed(1),b[1].toFixed(1),i+1);});
  o+=tx(204,Y+36,"Da privilegiare",{b:1});
  IT.forEach((it,i)=>{const y=Y+60+i*23;o+=badge(214,y-4,i+1)+tx(228,y,it[1]);});
  o+=`<path class="lead" d="M204 ${Y+44}H366" style="stroke-opacity:.5"/>`;
  o+=tx(204,Y+206,["spicchi uguali: schema,","la voce non dà le porzioni"],{s:1,lh:12.5});
  Y+=240;
  /* ---------- b: poco spazio ---------- */
  const H2=166;
  o+=frame(Y,H2)+badge(20,Y+14,"b")+tx(32,Y+18,"dal molto al poco",{s:1,b:1,st:`fill:${INK}`});
  const bx=20,bw=340,cw=bw/8,by=Y+32,bh=40;
  o+=`<rect x="${bx}" y="${by}" width="${cw*6}" height="${bh}" rx="3" style="fill:${mx(OK,16)};stroke:${OK};stroke-width:1.1"/>`;
  o+=`<rect x="${bx+cw*6}" y="${by}" width="${cw*2}" height="${bh}" rx="3" style="fill:${mx(A,16)};stroke:${A};stroke-width:1.1"/>`;
  [["verdura"],["frutta"],["cereali"],["legumi"],["olio"],["pesce"],["carne"],["dolci"]].forEach((it,i)=>{
    const x=bx+cw*i+cw/2;o+=ic(it[0],x.toFixed(1),by+bh/2,.9);
    if(i>0&&i!=6)o+=`<path d="M${bx+cw*i} ${by+6}V${by+bh-6}" style="stroke:${INK};stroke-opacity:.18;stroke-width:.8"/>`;
    if(i<6)o+=tx(x.toFixed(1),by+bh+14,i+1,{a:"middle",s:1});});
  /* barra animata: l'evidenziazione scorre sugli otto gruppi, ognuno con lo stesso spazio */
  const xs=[...Array(8)].map((_,i)=>bx+cw*i);
  o+=`<rect x="${bx}" y="${by+bh+3}" width="${cw}" height="3" rx="1.5" style="fill:${S}"><animate attributeName="x" values="${xs.map(v=>v.toFixed(1)).join(";")}" calcMode="discrete" dur="9.6s"${R}/></rect>`;
  o+=tx(bx+cw*3,by+bh+30,"da privilegiare",{a:"middle",b:1,s:1,st:`fill:${OK}`});
  o+=tx(bx+cw*7,by+bh+14,["poca carne","rossa, pochi","zuccheri"],{a:"middle",s:1,lh:12.5,st:`fill:${INK}`});
  o+=tx(bx,by+bh+66,["Ogni gruppo ha lo stesso spazio:","schema qualitativo, non una misura."],{s:1});
  Y+=H2+8;
  /* ---------- c: diete terapeutiche ---------- */
  const H3=246;
  o+=frame(Y,H3)+badge(20,Y+14,"c")+tx(32,Y+18,"diete terapeutiche",{s:1,b:1,st:`fill:${INK}`});
  const cards=[["sale","Iposodica",["scompenso e","ipertensione: < 5 g","di sale al giorno"]],["rene","Ipoproteica",["malattia renale","cronica avanzata"]],["glutine","Senza glutine",["celiachia"]],["goccia","Per il diabete",["carboidrati complessi,","distribuzione regolare,","fibre"]]];
  cards.forEach((c,i)=>{const x=16+(i%2)*182,y=Y+32+Math.floor(i/2)*88;
    o+=`<rect class="fbx" x="${x}" y="${y}" width="170" height="80" rx="2"/>`+`<circle cx="${x+24}" cy="${y+40}" r="17" style="fill:${mx(INK,5)};stroke:${INK};stroke-opacity:.2"/>`+ic(c[0],x+24,y+40,.95);
    o+=tx(x+48,y+18,c[1],{b:1,fs:12})+tx(x+48,y+33,c[2],{s:1,lh:12});});
  o+=`<rect class="fbx k-info" x="16" y="${Y+H3-34}" width="346" height="26" rx="2"/>`+tx(189,Y+H3-17,"Linee guida per una sana alimentazione: CREA",{a:"middle",s:1,st:`fill:${INK}`});
  Y+=H3+8;
  /* ---------- messaggio ---------- */
  o+=`<rect class="fbx k-info" x="8" y="${Y}" width="364" height="58" rx="2" style="stroke-width:1.6"/>`;
  o+=tx(22,Y+23,"Mangiare bene è cura e prevenzione",{b:1,fs:13})+tx(22,Y+42,"l'alimentazione fa parte di entrambe, per molte malattie",{s:1,st:`fill:${INK}`});
  Y+=58;
  return FT.svg(380,Y+4,"Tavola dell'alimentazione mediterranea e delle diete terapeutiche. A: un piatto diviso in sei spicchi uguali con verdura, frutta, cereali integrali, legumi, olio extravergine e pesce, da privilegiare. B: una barra con gli stessi sei gruppi e, in ambra, poca carne rossa e pochi zuccheri; un indicatore scorre sugli otto gruppi, ognuno con lo stesso spazio, schema qualitativo senza porzioni. C: quattro diete terapeutiche: iposodica con meno di 5 grammi di sale al giorno per scompenso e ipertensione, ipoproteica nella malattia renale cronica avanzata, senza glutine nella celiachia, per il diabete carboidrati complessi, distribuzione regolare e fibre. In basso: l'alimentazione è parte della prevenzione e della cura di molte malattie.",o);
 })()},
{id:"fig-iodio-tiroide",wide:1,t:"Iodio: dal piatto alla tiroide, dall'asse ormonale al gozzo",c:"Tavola in quattro parti. (a) La tiroide davanti alla trachea, con due lobi uniti da un istmo, e un ingrandimento dei follicoli. (b) La via dello iodio: latte e latticini, pesce e sale iodato portano iodio nel sangue; la tiroide lo usa per fare T4 e T3, che regolano il metabolismo e servono allo sviluppo del sistema nervoso. (c) L'asse: ipotalamo e ipofisi comandano la tiroide con il TSH; l'eccesso di ormone inibisce la sua produzione (feedback negativo). (d) Con la carenza compare il gozzo, tumefazione anteriore del collo (da segnalare se ci sono difficoltà a deglutire o respirare, raucedine); il difetto di ormoni è l'ipotiroidismo. In gravidanza il feto dipende dalla tiroxina materna per tutta la prima metà (circa 20 settimane). Ioduria mediana: sufficienza da 100 µg/L in età scolare e negli adulti non in gravidanza, 150-249 µg/L in gravidanza; vale per la popolazione, non per il singolo. Apporto: gli autori propongono 150 µg/die, l'OMS 250 µg/die in gravidanza e allattamento. Disegno originale.",
 enc:["iodio-carenza"],gl:[],st:/iodio|ioduria|sale iodato|gozzo|tiroxina|tiroide/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",INK="var(--ink)",OK="var(--ok)",VT="var(--vital)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?12.5:14.5),fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const ld=(d,o="")=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:.75;${o}"/>`;
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.6" style="fill:${INK};fill-opacity:.7"/>`;
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="7.5" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect x="8" y="${y}" width="364" height="${h}" rx="3" style="fill:var(--paper);stroke:${INK};stroke-opacity:.25;stroke-width:1"/>`;
  const sk=(c,pf,ps)=>`fill:${mx(c,pf)};stroke:${mx(c,ps||80,INK)};stroke-width:.9;stroke-linejoin:round`;
  const mv=(path,dur,b,r,c)=>{const m=`<animateMotion dur="${dur}s" begin="${b}s"${R} calcMode="linear" path="${path}"/>`;
    return `<circle class="anm" r="${r+3.4}" style="fill:${c};fill-opacity:.22">${m}</circle><circle class="anm" r="${r}" style="fill:${c};stroke:var(--paper);stroke-width:1">${m}</circle>`;};
  const BL="#3b7ea8",GO="#c9a227",GR="#3f8f4a",RD="#c0463c",PK="#d46a98",BR="#a8453b";
  let o="";
  /* tiroide: due lobi e istmo, k = scala */
  const thy=(cx,cy,k,col,anim)=>{const l=(sg)=>`<ellipse cx="${cx+sg*17*k}" cy="${cy}" rx="${10.5*k}" ry="${25*k}" transform="rotate(${-sg*9} ${cx+sg*17*k} ${cy})" style="${sk(col,55)}"/>`;
    return l(-1)+l(1)+`<rect x="${cx-9*k}" y="${cy+3*k}" width="${18*k}" height="${9*k}" rx="${3*k}" style="${sk(col,55)}"/>`+(anim?`<ellipse cx="${cx-17*k}" cy="${cy}" rx="${10.5*k}" ry="${25*k}" transform="rotate(9 ${cx-17*k} ${cy})" class="anp" style="fill:none;stroke:${mx(col,85,INK)};stroke-width:1.6"/><ellipse cx="${cx+17*k}" cy="${cy}" rx="${10.5*k}" ry="${25*k}" transform="rotate(-9 ${cx+17*k} ${cy})" class="anp" style="fill:none;stroke:${mx(col,85,INK)};stroke-width:1.6"/>`:"");};
  const trachea=(cx,y0,y1)=>`<rect x="${cx-7}" y="${y0}" width="14" height="${y1-y0}" rx="3" style="fill:${mx(INK,9)};stroke:${INK};stroke-opacity:.45;stroke-width:.9"/>`+[...Array(Math.floor((y1-y0-8)/8))].map((_,i)=>`<path d="M${cx-7} ${y0+8+i*8}H${cx+7}" style="stroke:${INK};stroke-opacity:.3;stroke-width:.8"/>`).join("");
  /* ---------- a: la tiroide ---------- */
  let Y=0;const HA=178;
  o+=`<defs><clipPath id="io-cz"><circle cx="250" cy="${Y+100}" r="62"/></clipPath></defs>`;
  o+=frame(Y,HA)+badge(20,Y+14,"a")+tx(32,Y+18,"la tiroide e i suoi follicoli",{s:1,b:1,st:`fill:${INK}`});
  const ax=92,ay=Y+100;
  o+=trachea(ax,Y+44,Y+160)+thy(ax,ay,1,VT);
  o+=`<path d="M${ax-4} ${ay-20}Q${ax} ${ay-16} ${ax+4} ${ay-20}" style="fill:none;stroke:${INK};stroke-opacity:.35;stroke-width:.8"/>`;
  o+=tx(52,ay-18,"tiroide",{a:"end",b:1,fs:12})+ld(`M56 ${ay-22}L${ax-26} ${ay-12}`)+dot(ax-26,ay-12);
  o+=tx(76,Y+160,"trachea",{a:"end",s:1})+ld(`M${ax-6} ${Y+156}H78`)+dot(ax-6,Y+156);
  /* ingrandimento */
  const zc=[250,Y+100];
  o+=ld(`M${ax+24} ${ay-26}L${zc[0]-30} ${zc[1]-54}`)+ld(`M${ax+24} ${ay+22}L${zc[0]-30} ${zc[1]+54}`);
  o+=`<circle cx="${zc[0]}" cy="${zc[1]}" r="62" style="fill:${mx(VT,9)};stroke:${INK};stroke-width:1.2"/><g clip-path="url(#io-cz)">`;
  const FO=[[-24,-18,16],[18,-24,14],[-4,16,17],[34,10,13],[-40,22,11]];
  FO.forEach(f=>{const x=zc[0]+f[0],y=zc[1]+f[1],r=f[2];
    o+=`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${mx(GO,38)};stroke:${mx(VT,55,INK)};stroke-width:5;stroke-dasharray:5.6 1.3"/><circle cx="${x}" cy="${y}" r="${r-3.4}" style="fill:${mx(GO,44)};stroke:${mx(GO,60,INK)};stroke-opacity:.5;stroke-width:.7"/><ellipse cx="${x-r*.28}" cy="${y-r*.32}" rx="${r*.28}" ry="${r*.16}" style="fill:var(--paper);fill-opacity:.55"/>`;});
  o+=`<path d="M190 138C214 152 236 146 258 152S294 144 312 130" style="fill:none;stroke:${mx(VT,35)};stroke-width:7;stroke-linecap:round"/><path d="M190 138C214 152 236 146 258 152S294 144 312 130" style="fill:none;stroke:${mx(VT,75)};stroke-width:3.6;stroke-linecap:round"/>`;
  [[210,148],[240,148],[270,150],[298,140]].forEach(p=>o+=`<ellipse cx="${p[0]}" cy="${p[1]}" rx="2.6" ry="1.7" style="fill:var(--paper);fill-opacity:.7"/>`);
  o+=`</g><circle cx="${zc[0]}" cy="${zc[1]}" r="62" style="fill:none;stroke:${INK};stroke-width:1.2"/>`;
  o+=tx(318,Y+58,"follicolo",{s:1})+ld(`M315 ${Y+54}L284 ${Y+68}`)+dot(284,Y+68);
  o+=tx(318,Y+102,"colloide",{s:1})+ld(`M315 ${Y+98}L${zc[0]+36} ${Y+108}`)+dot(zc[0]+36,Y+108);
  o+=tx(318,Y+146,"capillare",{s:1})+ld(`M315 ${Y+142}L306 ${Y+134}`)+dot(306,Y+134);
  Y+=HA+8;
  /* ---------- b: la via dello iodio ---------- */
  const HB=124;
  o+=frame(Y,HB)+badge(20,Y+14,"b")+tx(32,Y+18,"la via dello iodio",{s:1,b:1,st:`fill:${INK}`});
  const ny=Y+32,nh=48,cyb=ny+nh/2;
  const nb=(x,w,k)=>`<rect class="fbx${k?" k-"+k:""}" x="${x}" y="${ny}" width="${w}" height="${nh}" rx="2"/>`;
  o+=nb(14,98)+nb(130,58)+nb(204,78)+nb(298,70,"info");
  /* alimenti: latte, pesce, sale */
  o+=`<g transform="translate(34,${cyb}) scale(.95)"><path d="M-5 -12h10l3 5v17a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2v-17z" style="${sk("#8fb4d6",45)}"/><rect x="-5.5" y="-3" width="11" height="8" rx="1" style="fill:var(--paper);fill-opacity:.65"/></g>`;
  o+=`<g transform="translate(63,${cyb}) scale(.95)"><path d="M-12 0C-7 -9 5 -9 9 0C5 9 -7 9 -12 0Z" style="${sk(BL,70)}"/><path d="M8 0L14 -6V6Z" style="${sk(BL,70)}"/><circle cx="-7" cy="-1.6" r="1.3" style="fill:${INK}"/></g>`;
  o+=`<g transform="translate(92,${cyb}) scale(.95)"><path d="M-6 -6C-6 -12 6 -12 6 -6V11a2 2 0 0 1 -2 2h-8a2 2 0 0 1 -2 -2Z" style="${sk(BL,25)}"/><path d="M-6 -6H6" style="stroke:${mx(INK,50)};stroke-width:.8"/><circle cx="0" cy="-9" r=".9" style="fill:${INK}"/><circle cx="-2.4" cy="-8.6" r=".8" style="fill:${INK}"/><circle cx="2.4" cy="-8.6" r=".8" style="fill:${INK}"/></g>`;
  /* sangue: vaso con globuli e iodio */
  o+=`<path d="M130 ${cyb-12}H188M130 ${cyb+12}H188" style="stroke:${mx(VT,70,INK)};stroke-width:1.3;fill:none"/><rect x="131" y="${cyb-11}" width="56" height="22" style="fill:${mx(VT,13)}"/>`;
  [[142,-4],[158,5],[174,-3]].forEach(p=>o+=`<ellipse cx="${p[0]}" cy="${cyb+p[1]}" rx="5" ry="3.3" style="fill:${mx(VT,60)};stroke:${mx(VT,80,INK)};stroke-width:.7"/>`);
  [[150,-6],[166,4],[181,6]].forEach(p=>o+=`<circle cx="${p[0]}" cy="${cyb+p[1]}" r="2.4" style="fill:${S}"/>`);
  /* tiroide: cellula + colloide */
  o+=`<circle cx="243" cy="${cyb}" r="19" style="fill:${mx(GO,40)};stroke:${mx(VT,55,INK)};stroke-width:6;stroke-dasharray:6.4 1.4"/><circle cx="243" cy="${cyb}" r="15.6" style="fill:${mx(GO,44)};stroke:${mx(GO,60,INK)};stroke-opacity:.5;stroke-width:.7"/>`;
  [[236,-5],[246,2],[240,7]].forEach(p=>o+=`<circle cx="${p[0]}" cy="${cyb+p[1]}" r="2.4" style="fill:${S}"/>`);
  /* T4, T3 */
  [["T4",318,-8],["T3",348,8]].forEach(t=>{o+=`<circle cx="${t[1]}" cy="${cyb+t[2]}" r="12" style="fill:${mx(S,18)};stroke:${S};stroke-width:1.4"/>`+tx(t[1],cyb+t[2]+4,t[0],{a:"middle",b:1,s:1});});
  /* frecce */
  o+=FT.arrow(112,cyb,130,cyb)+FT.arrow(188,cyb,204,cyb)+FT.arrow(282,cyb,298,cyb);
  /* pallini */
  o+=mv(`M60 ${cyb}H340`,6,0,3.4,S)+mv(`M60 ${cyb}H340`,6,-2,3.4,S)+mv(`M60 ${cyb}H340`,6,-4,3.4,S);
  const sy=ny+nh+14;
  o+=tx(63,sy,["latte e latticini,","pesce, sale iodato"],{a:"middle",s:1,lh:12})+tx(159,sy,["lo iodio","circola"],{a:"middle",s:1,lh:12})+tx(243,sy,["capta lo iodio","e fa T4 e T3"],{a:"middle",s:1,lh:12})+tx(333,sy,["metabolismo","e sviluppo","nervoso"],{a:"middle",s:1,lh:12});
  Y+=HB+8;
  /* ---------- c: asse e feedback ---------- */
  const HC=156;
  o+=frame(Y,HC)+badge(20,Y+14,"c")+tx(32,Y+18,"asse ipotalamo-ipofisi-tiroide",{s:1,b:1,st:`fill:${INK}`});
  const by=Y+34;
  o+=FT.box(14,by,96,32,"Ipotalamo","","")+FT.box(142,by,96,32,"Ipofisi","","")+FT.box(270,by,96,32,"Tiroide","","info");
  o+=FT.arrow(110,by+16,142,by+16)+FT.arrow(238,by+16,270,by+16);
  o+=tx(254,by+2,"TSH",{a:"middle",b:1,s:1})+tx(126,by+2,"TRH",{a:"middle",b:1,s:1});
  o+=FT.arrow(318,by+32,318,by+74);
  o+=tx(312,by+46,"T4, T3",{a:"end",s:1});
  o+=FT.elbow([[318,by+54],[190,by+54],[190,by+34]],{dash:1});
  o+=tx(142,by+70,["feedback negativo:","l'eccesso di ormone","inibisce la produzione"],{s:1,lh:12});
  o+=FT.box(276,by+76,90,34,"Tessuti","metabolismo","");
  o+=mv(`M112 ${by+16}H140`,1.8,0,2.8,S)+mv(`M112 ${by+16}H140`,1.8,-.9,2.8,S)+mv(`M240 ${by+16}H268`,1.8,0,2.8,S)+mv(`M240 ${by+16}H268`,1.8,-.9,2.8,S)+mv(`M318 ${by+34}V${by+72}`,2,0,2.8,S)+mv(`M318 ${by+34}V${by+72}`,2,-1,2.8,S);
  o+=mv(`M318 ${by+54}H190V${by+36}`,3.6,0,2.8,A)+mv(`M318 ${by+54}H190V${by+36}`,3.6,-1.8,2.8,A);
  Y+=HC+8;
  /* ---------- d: carenza ---------- */
  const HD=368;
  o+=frame(Y,HD)+badge(20,Y+14,"d")+tx(32,Y+18,"se lo iodio manca",{s:1,b:1,st:`fill:${INK}`});
  const ty=Y+78;
  o+=`<path class="lead" d="M190 ${Y+30}V${Y+120}" style="stroke-opacity:.35"/>`;
  o+=trachea(54,Y+36,Y+110)+thy(54,ty,.8,VT)+tx(54,Y+126,"tiroide normale",{a:"middle",s:1});
  o+=trachea(138,Y+36,Y+110)+thy(138,ty,1.28,A,1)+tx(138,Y+126,"gozzo",{a:"middle",b:1,s:1,st:`fill:${A}`});
  o+=tx(204,Y+40,"gozzo: tumefazione",{s:1,b:1})+tx(204,Y+53,"anteriore del collo",{s:1,b:1});
  o+=tx(204,Y+72,["da segnalare:","difficoltà a deglutire","o respirare, raucedine"],{s:1,lh:12.5});
  o+=`<rect class="fbx k-warn" x="204" y="${Y+104}" width="160" height="34" rx="2"/>`+tx(284,Y+118,"Difetto di ormoni:",{a:"middle",b:1,s:1})+tx(284,Y+131,"ipotiroidismo",{a:"middle",s:1});
  /* gravidanza */
  let gy=Y+152;
  o+=`<path class="lead" d="M16 ${gy}H364" style="stroke-opacity:.35"/>`;
  o+=tx(16,gy+16,"In gravidanza",{b:1,s:1});
  o+=`<rect x="16" y="${gy+24}" width="170" height="16" rx="2" style="fill:${mx(S,28)};stroke:${S};stroke-width:1.1"/><rect x="186" y="${gy+24}" width="170" height="16" rx="2" class="eyrow"/>`;
  o+=tx(101,gy+36,"circa 20 settimane",{a:"middle",s:1,b:1,st:`fill:${INK}`})+tx(271,gy+36,"seconda metà",{a:"middle",s:1});
  o+=tx(16,gy+56,"il feto dipende dalla T4 materna per tutta la prima metà;",{s:1})+tx(16,gy+69,"poi il contributo materno continua",{s:1});
  /* ioduria */
  gy=Y+232;
  o+=`<path class="lead" d="M16 ${gy}H364" style="stroke-opacity:.35"/>`;
  o+=tx(16,gy+16,"Ioduria mediana (µg/L), valore di popolazione",{b:1,s:1});
  const ux=v=>16+v*1.15;
  o+=`<rect x="${ux(100)}" y="${gy+24}" width="${ux(300)-ux(100)}" height="16" rx="2" style="fill:${mx(OK,24)};stroke:${OK};stroke-width:1"/><rect x="${ux(150)}" y="${gy+44}" width="${ux(250)-ux(150)}" height="16" rx="2" style="fill:${mx(OK,40)};stroke:${OK};stroke-width:1"/>`;
  o+=tx(ux(200),gy+36,"≥ 100: sufficienza",{a:"middle",s:1,st:`fill:${INK}`})+tx(ux(200),gy+56,"150-249",{a:"middle",s:1,b:1,st:`fill:${INK}`});
  o+=tx(ux(100)-6,gy+36,"non gravide",{a:"end",s:1})+tx(ux(150)-6,gy+56,"gravidanza",{a:"end",s:1});
  o+=`<path class="fl" d="M16 ${gy+64}H${ux(300)}"/>`+[0,50,100,150,250].map(v=>`<path class="fl" d="M${ux(v)} ${gy+64}v4"/>`+tx(ux(v),gy+80,v,{a:"middle",s:1})).join("");
  /* apporto */
  o+=`<rect class="eyrow" x="16" y="${gy+88}" width="348" height="38" rx="2"/>`+tx(24,gy+103,"Apporto: gli autori propongono 150 µg/die;",{s:1})+tx(24,gy+116,"l'OMS 250 µg/die in gravidanza e allattamento",{s:1});
  Y+=HD+8;
  /* messaggio */
  o+=`<rect class="fbx k-info" x="8" y="${Y}" width="364" height="58" rx="2" style="stroke-width:1.6"/>`+tx(22,Y+23,"Poco sale, ma iodato",{b:1,fs:13})+tx(22,Y+42,"latte, pesce e sale iodato: lo iodio serve per T4 e T3",{s:1,st:`fill:${INK}`});
  Y+=58;
  return FT.svg(380,Y+4,"Tavola sullo iodio e la tiroide. A: la tiroide davanti alla trachea, con due lobi e un ingrandimento dei follicoli con colloide e capillare. B: la via dello iodio da latte e latticini, pesce e sale iodato al sangue, alla tiroide, che produce T4 e T3 per metabolismo e sviluppo del sistema nervoso; pallini animati lungo il percorso. C: asse ipotalamo, ipofisi, tiroide con TSH; il feedback negativo lascia che l'eccesso di ormone inibisca la produzione, con frecce animate. D: tiroide normale e gozzo; segni da segnalare: difficoltà a deglutire o respirare, raucedine; difetto di ormoni è ipotiroidismo; in gravidanza il feto dipende dalla tiroxina materna per circa 20 settimane; ioduria mediana sufficiente da 100 microgrammi per litro, 150-249 in gravidanza; apporto proposto dagli autori 150 microgrammi al giorno, OMS 250 in gravidanza e allattamento.",o);
 })()},
{id:"fig-poaf-monitoraggio",wide:1,t:"Fibrillazione atriale dopo il bypass: monitoraggio, ritmo e marcatori",c:"Tavola in quattro parti dal protocollo di studio. (a) il calendario del monitoraggio. (b) ritmo sinusale contro fibrillazione atriale, con il tracciato che si disegna. (c) i segni che l'infermiere osserva: parte di buona pratica, non dal protocollo. (d) i marcatori dello studio, senza risultati.",enc:["poaf"],gl:["POAF","Holter"],st:/fibrillazione|POAF|holter|aritmia postoperatoria|bypass/i,svg:`<svg viewBox="0 0 380 712" role="img" aria-label="Fibrillazione atriale dopo il bypass. (a) calendario del monitoraggio nel protocollo: base, giorno 0, 24 ore, 72 ore, giorni 4-5, giorno 5. (b) ritmo sinusale con onde P regolari e fibrillazione atriale senza onde P e con QRS irregolari. (c) che cosa osserva l'infermiere. (d) marcatori misurati nello studio, senza risultati."><rect class="fbx" x="4" y="10" width="372" height="262" rx="2"/><circle class="fbx k-info" cx="20" cy="30" r="10"/><text class="ft fb" x="20" y="34" text-anchor="middle">a</text><text class="ft fb" x="40" y="34">Il calendario del monitoraggio nel protocollo</text><line class="fl" x1="44" y1="62" x2="44" y2="230"/><circle class="fbx k-info" cx="44" cy="66" r="5"/><text class="ft fb" x="60" y="70">Base</text><text class="ft" x="60" y="84">Misure, esami del sangue, ecocardiogramma</text><circle class="fbx k-info" cx="44" cy="98" r="5"/><text class="ft fb" x="60" y="102">Giorno 0</text><text class="ft" x="60" y="116">Bypass aortocoronarico</text><circle class="fbx k-info" cx="44" cy="130" r="5"/><text class="ft fb" x="60" y="134">24 ore</text><text class="ft" x="60" y="148">Prelievo di sangue</text><circle class="fbx k-info" cx="44" cy="162" r="5"/><text class="ft fb" x="60" y="166">72 ore</text><text class="ft" x="60" y="180">Fine dell'Holter a 72 ore</text><circle class="fbx k-info" cx="44" cy="194" r="5"/><text class="ft fb" x="60" y="198">Giorni 4-5</text><text class="ft" x="60" y="212">ECG tre volte al giorno</text><circle class="fbx k-info" cx="44" cy="226" r="5"/><text class="ft fb" x="60" y="230">Giorno 5</text><text class="ft" x="60" y="244">Esami finali, ecocardiogramma, fine dello studio</text><circle class="fv anm" r="4" cx="0" cy="0"><animateMotion dur="9s" repeatCount="indefinite" begin="-2s" path="M44 66 L44 226"/></circle><rect class="fbx" x="4" y="282" width="372" height="190" rx="2"/><circle class="fbx k-info" cx="20" cy="302" r="10"/><text class="ft fb" x="20" y="306" text-anchor="middle">b</text><text class="ft fb" x="40" y="306">Il ritmo sul monitor: sinusale contro fibrillazione</text><defs><clipPath id="poaf-clip"><rect x="12" y="312" width="356" height="130"><animate attributeName="width" from="0" to="356" dur="6s" repeatCount="indefinite"/></rect></clipPath></defs><text class="ft fb" x="16" y="324">Ritmo sinusale</text><path class="etr" clip-path="url(#poaf-clip)" d="M16 350 L16 350 L22 350 L26 344 L30 350 L36 350 L39 354 L42 324 L46 357 L49 350 L56 350 L62 350 L66 342 L71 350 L74 350 L74 350 L80 350 L84 344 L88 350 L94 350 L97 354 L100 324 L104 357 L107 350 L114 350 L120 350 L124 342 L129 350 L132 350 L132 350 L138 350 L142 344 L146 350 L152 350 L155 354 L158 324 L162 357 L165 350 L172 350 L178 350 L182 342 L187 350 L190 350 L190 350 L196 350 L200 344 L204 350 L210 350 L213 354 L216 324 L220 357 L223 350 L230 350 L236 350 L240 342 L245 350 L248 350 L248 350 L254 350 L258 344 L262 350 L268 350 L271 354 L274 324 L278 357 L281 350 L288 350 L294 350 L298 342 L303 350 L306 350 L306 350 L312 350 L316 344 L320 350 L326 350 L329 354 L332 324 L336 357 L339 350 L346 350 L352 350 L356 342 L361 350 L364 350" style="stroke-width:2"/><text class="ft" x="16" y="372">Onde P prima di ogni QRS, intervalli regolari</text><text class="ft fb" x="16" y="398">Fibrillazione atriale</text><path class="etr" clip-path="url(#poaf-clip)" d="M20 432 L38 434.5 L42 429.5 L46 434.5 L50 429.5 L54 434.5 L58 429.5 L62 434.5 L66 429.5 L20 432 L23 436 L26 406 L30 440 L33 432 L82 434.5 L86 429.5 L90 434.5 L94 429.5 L98 434.5 L102 429.5 L106 434.5 L110 429.5 L114 434.5 L118 429.5 L122 434.5 L126 429.5 L130 434.5 L134 429.5 L138 434.5 L64 432 L67 436 L70 406 L74 440 L77 432 L153 434.5 L157 429.5 L161 434.5 L165 429.5 L169 434.5 L173 429.5 L135 432 L138 436 L141 406 L145 440 L148 432 L191 434.5 L195 429.5 L199 434.5 L203 429.5 L207 434.5 L211 429.5 L215 434.5 L219 429.5 L223 434.5 L227 429.5 L231 434.5 L235 429.5 L173 432 L176 436 L179 406 L183 440 L186 432 L253 434.5 L257 429.5 L261 434.5 L265 429.5 L269 434.5 L273 429.5 L277 434.5 L281 429.5 L285 434.5 L235 432 L238 436 L241 406 L245 440 L248 432 L302 434.5 L306 429.5 L310 434.5 L314 429.5 L318 434.5 L322 429.5 L326 434.5 L330 429.5 L334 434.5 L338 429.5 L342 434.5 L346 429.5 L350 434.5 L354 429.5 L358 434.5 L362 429.5 L284 432 L287 436 L290 406 L294 440 L297 432" style="stroke-width:2"/><text class="ft" x="16" y="456">Nessuna onda P distinta; QRS a intervalli irregolari</text><rect class="fbx" x="4" y="484" width="372" height="120" rx="2"/><circle class="fbx k-info" cx="20" cy="504" r="10"/><text class="ft fb" x="20" y="508" text-anchor="middle">c</text><text class="ft fb" x="40" y="508">Che cosa osserva l'infermiere</text><text class="ft" x="16" y="530">• Ritmo e frequenza sul monitor, con le onde P</text><text class="ft" x="16" y="548">• Pressione, perfusione, saturazione e respiro</text><text class="ft" x="16" y="566">• Potassio e magnesio: controllo clinico, non misurati nel protocollo</text><text class="ft" x="16" y="584">• Palpitazioni, dolore toracico o sincope: avvisare subito</text><rect class="fbx" x="4" y="616" width="372" height="90" rx="2"/><circle class="fbx k-info" cx="20" cy="636" r="10"/><text class="ft fb" x="20" y="640" text-anchor="middle">d</text><text class="ft fb" x="40" y="640">Che cosa misura lo studio (senza risultati)</text><text class="ft" x="16" y="662">• CK-MB e troponina I: prima, a 24 ore e a 5 giorni</text><text class="ft" x="16" y="680">• Holter e ECG: la fibrillazione atriale; ecocardiogramma a base e giorno 5</text><text class="ft k-warn" x="16" y="698">Non ancora noto se l'acido alfa-lipoico la riduce.</text></svg>`},
{id:"fig-cefalea-freddo",wide:1,t:"Mal di testa dopo il gelato: dal palato freddo alla fronte",c:"Tavola dal video di divulgazione (spunto, non fonte). (a) Sezione della testa: il gelato tocca il palato; vicino passano un'arteria e il nervo che porta il dolore alla fronte. (b) Ingrandimento del palato in sezione: strato freddo, arteria, nervo, osso. (c) Grafico dimostrativo: il cervello resta a 37 °C mentre il palato si raffredda; i valori sono illustrativi dal video, con un minimo assunto a 20 °C e tempo mostrato 3 volte più veloce. (d) Che cosa è dimostrato e che cosa no. Ipotesi del video, non confermata; meccanismo non chiarito; fonti: Chebini 2019 (PMID 31172287), Bonemazzi 2023 (PMID 37109502), Selekler 2004 (PMID 14631122).",enc:["tri-cefalea"],gl:[],st:/gelato|freddo|cefalea da freddo|brain freeze/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",INK="var(--ink)",VT="var(--vital)",CD="#3a93d6";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?12.5:14.5),fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const ld=(d)=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:.8"/>`;
  const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.8" style="fill:${INK};fill-opacity:.75"/>`;
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="8" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect class="fbx" x="8" y="${y}" width="364" height="${h}" rx="3"/>`;
  const head=(y,l,t)=>badge(24,y+17,l)+tx(38,y+21,t,{b:1});
  const an=(attr,v,keys,dur)=>{const a=v.join(";");return `<animate attributeName="${attr}" values="${a}" keyTimes="${keys}" dur="${dur||6}s"${R}/>`;};
  const K1="0;.3;.65;.95;1";
  let o="";
  /* ---------- definizioni ---------- */
  o+=`<defs>`
   +`<radialGradient id="cf-br" cx=".45" cy=".4" r=".7"><stop offset="0" style="stop-color:${mx(VT,16)}"/><stop offset="1" style="stop-color:${mx(VT,34,INK)}"/></radialGradient>`
   +`<linearGradient id="cf-sk" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:${mx(A,20)}"/><stop offset="1" style="stop-color:${mx(A,9)}"/></linearGradient>`
   +`<linearGradient id="cf-cold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${CD};stop-opacity:.75"/><stop offset="1" style="stop-color:${CD};stop-opacity:.08"/></linearGradient>`
   +`<pattern id="cf-bone" x="0" y="0" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="1" height="5" style="fill:${INK};fill-opacity:.16"/></pattern>`
   +`<clipPath id="cf-lens"><circle cx="0" cy="0" r="62"/></clipPath>`
   +`</defs>`;

  /* ================= (a) sezione della testa ================= */
  o+=frame(8,306)+head(8,"a","Sezione della testa: il gelato sul palato");
  /* conversione: coordinate di disegno -> pagina */
  const X=x=>+(0.96*x-45.5).toFixed(1),Y=y=>+(0.96*y).toFixed(1);
  o+=`<g transform="translate(-45.5,0) scale(.96)">`;
  /* profilo (pelle) */
  o+=`<path d="M100 312C98 270 84 246 74 218C62 180 62 130 84 96C108 58 150 38 196 38C252 38 300 64 312 118C316 136 316 156 320 170C322 178 318 186 316 192C322 200 340 212 342 222C342 228 336 230 328 230C332 234 332 238 326 240L318 240L318 254L326 254C330 254 330 260 326 262C322 266 322 272 326 280C324 294 312 304 292 306L268 308C264 310 262 311 262 312Z" style="fill:url(#cf-sk);stroke:${mx(A,70,INK)};stroke-width:1.4;stroke-linejoin:round"/>`;
  /* cranio */
  o+=`<path d="M92 214C74 176 74 130 94 100C116 64 152 48 196 48C246 48 292 70 304 120C308 140 308 158 310 172L306 196C296 214 280 216 262 218L230 214C190 214 130 220 92 214Z" style="fill:${mx(INK,9)};stroke:${INK};stroke-opacity:.5;stroke-width:1.3"/>`;
  /* encefalo */
  o+=`<path d="M88 168C82 104 130 58 195 56C255 54 296 92 294 140C293 170 280 186 260 190C240 196 220 196 200 194C170 198 122 204 102 196C92 190 88 180 88 168Z" style="fill:url(#cf-br);stroke:${mx(VT,45,INK)};stroke-width:1.2"/>`;
  o+=`<g style="fill:none;stroke:${INK};stroke-opacity:.3;stroke-width:1;stroke-linecap:round">`
   +`<path d="M176 58C170 82 182 100 176 120C172 134 178 150 172 168"/>`
   +`<path d="M118 130C130 112 148 116 154 128S178 146 190 130"/>`
   +`<path d="M150 80C160 92 176 86 188 94S210 102 220 88"/>`
   +`<path d="M198 126C210 114 228 118 236 130S254 144 266 128"/>`
   +`<path d="M232 72C244 86 262 82 270 96S284 120 276 132"/>`
   +`<path d="M104 162C122 154 136 164 150 158S176 152 190 162"/>`
   +`<path d="M222 164C238 154 254 162 264 172S282 172 288 158"/>`
   +`<path d="M104 104C114 96 122 100 128 94"/>`
   +`</g>`;
  /* cervelletto e tronco */
  o+=`<path d="M92 190C96 174 128 170 150 180C162 188 158 204 140 206C116 210 92 206 92 190Z" style="fill:${mx(VT,26,INK)};fill-opacity:.55;stroke:${mx(VT,45,INK)};stroke-width:1"/>`
   +`<path d="M104 190C122 184 138 188 150 196M104 198C120 194 134 197 146 203" style="fill:none;stroke:${INK};stroke-opacity:.3;stroke-width:.9"/>`
   +`<path d="M170 192C172 214 176 232 178 250L194 250C194 232 192 212 196 194Z" style="fill:${mx(VT,26,INK)};fill-opacity:.55;stroke:${mx(VT,45,INK)};stroke-width:1"/>`
   +`<path d="M184 250L182 310" style="fill:none;stroke:${mx(INK,40)};stroke-width:7;stroke-linecap:round;stroke-opacity:.5"/>`;
  /* cavita della bocca e gola */
  o+=`<path d="M318 240L304 236C286 232 262 231 246 235C236 238 230 246 232 262L226 270C222 290 222 304 224 312L252 312L254 292C254 282 252 272 256 262L318 254Z" style="fill:${mx(INK,15,"var(--paper)")};stroke:${INK};stroke-opacity:.55;stroke-width:1.1"/>`;
  /* lingua */
  o+=`<path d="M326 254C312 259 292 253 268 257C254 260 250 266 248 274L252 284C276 288 300 282 314 274C322 268 328 260 326 254Z" style="fill:${mx(VT,30)};stroke:${mx(VT,55,INK)};stroke-width:1.1"/>`
   +`<path d="M312 262C296 262 280 264 262 270" style="fill:none;stroke:${INK};stroke-opacity:.25;stroke-width:.9"/>`;
  /* palato osseo e strato freddo */
  o+=`<path d="M310 232C288 228 262 227 244 232" style="fill:none;stroke:${mx(INK,25)};stroke-width:5;stroke-linecap:round;stroke-opacity:.6"/>`;
  o+=`<path d="M308 236C288 232 262 231 246 236" style="fill:none;stroke:${CD};stroke-width:6;stroke-linecap:round;stroke-opacity:.85">${an("stroke-opacity",[".1",".1",".85",".85",".1"],"0;.3;.45;.95;1")}</path>`;
  /* nervo (ambra) fino alla fronte */
  o+=`<path d="M268 230C282 216 296 208 301 190C306 174 308 158 305 140" style="fill:none;stroke:${A};stroke-width:3;stroke-linecap:round"/>`
   +`<path d="M268 230C282 216 296 208 301 190C306 174 308 158 305 140" style="fill:none;stroke:var(--paper);stroke-opacity:.5;stroke-width:.8;stroke-dasharray:3 3"/>`
   +`<path d="M312 126l9-7M315 138l11-2M313 150l10 5" style="fill:none;stroke:${A};stroke-width:2;stroke-linecap:round"/>`;
  /* arteria (rossa): tronco accanto alla gola e ramo verso il palato */
  o+=`<path d="M206 312C206 290 208 268 214 250C220 232 224 214 226 196C228 184 232 170 238 156" style="fill:none;stroke:${VT};stroke-width:4.5;stroke-linecap:round"/>`
   +`<path d="M216 246C232 238 244 232 262 230" style="fill:none;stroke:${VT};stroke-width:7;stroke-linecap:round">${an("stroke-width",["3","3","7","7","3"],"0;.4;.6;.95;1")}</path>`
   +`<path d="M216 246C232 238 244 232 262 230" style="fill:none;stroke:var(--paper);stroke-opacity:.45;stroke-width:1.2"/>`;
  o+=`</g>`;
  /* richiami */
  /* cervello */
  o+=tx(X(190),Y(116),"cervello",{b:1,h:1,a:"middle"})+tx(X(190),Y(116)+14,"37 °C",{s:1,h:1,a:"middle"});
  /* nervo trigemino */
  o+=ld(`M286 120L${X(306)+4} ${Y(160)}`)+dot(X(306)+4,Y(160))+tx(288,Y(118)-14,["nervo trigemino","porta il dolore","alla fronte"],{s:1});
  /* arteria */
  o+=tx(24,Y(268)-4,["arteria vicina","si dilata?"],{s:1,h:1})+ld(`M${24+76} ${Y(268)} L${X(207)} ${Y(268)}`)+dot(X(207),Y(268));
  /* gola */
  o+=tx(214,Y(308)+4,"gola",{s:1})+ld(`M212 ${Y(308)} L${X(240)} ${Y(300)}`)+dot(X(240),Y(300));
  /* palato */
  o+=tx(X(256),Y(213),"palato",{s:1,h:1,a:"middle"})+ld(`M${X(256)} ${Y(216)} L${X(256)} ${Y(230)}`)+dot(X(256),Y(230));
  /* ingrandimento: cerchio tratteggiato */
  o+=`<circle cx="${X(275)}" cy="${Y(233)}" r="17" class="dash" style="fill:none;stroke:${INK};stroke-opacity:.7"/>`+badge(X(275)+2,Y(233)+36,"b");
  /* cucchiaio con il gelato: coordinate animate (fuori, dentro, fermo, fuori) */
  const by=Y(247),SI=212,SO=282;
  const mvA=(a,vi,vo)=>an(a,[vo,vi,vi,vo,vo],K1);
  o+=`<line x1="${SI+9}" y1="${by}" x2="${SI+61}" y2="${by+8}" style="stroke:${INK};stroke-width:2.6;stroke-linecap:round;stroke-opacity:.8">${mvA("x1",SI+9,SO+9)}${mvA("x2",SI+61,SO+61)}</line>`
   +`<ellipse cx="${SI}" cy="${by}" rx="11" ry="3.6" style="fill:var(--paper);stroke:${INK};stroke-width:1.4">${mvA("cx",SI,SO)}</ellipse>`
   +`<circle cx="${SI}" cy="${by-6.5}" r="6.8" style="fill:${mx(CD,22)};stroke:${CD};stroke-width:1.2">${mvA("cx",SI,SO)}</circle>`;
  o+=tx(372,Y(300)+6,["gelato","a −12 °C"],{s:1,a:"end",h:1});

  /* ================= (b) ingrandimento ================= */
  const by0=322;
  o+=frame(by0,196)+head(by0,"b","Ingrandimento del palato in sezione");
  const cx=98,cy=by0+118;
  o+=`<g transform="translate(${cx},${cy})"><g clip-path="url(#cf-lens)">`
   +`<rect x="-64" y="-64" width="128" height="128" style="fill:${mx(INK,5)}"/>`
   +`<rect x="-64" y="-8" width="128" height="40" style="fill:${mx(VT,13)}"/>`
   +`<rect x="-64" y="-30" width="128" height="22" style="fill:${mx(VT,13)}"/>`
   +`<rect x="-64" y="26" width="128" height="40" style="fill:${mx(INK,14)}"/><rect x="-64" y="26" width="128" height="40" style="fill:url(#cf-bone)"/>`
   +`<path d="M-64 26H64" style="stroke:${INK};stroke-opacity:.5;stroke-width:2"/>`
   +`<path d="M-64 -30H64" style="stroke:${mx(VT,55,INK)};stroke-opacity:.7;stroke-width:3"/>`
   +`<rect x="-64" y="-30" width="128" height="24" style="fill:url(#cf-cold)">${an("height",["0","0","24","24","0"],"0;.3;.45;.95;1")}</rect>`
   +`<circle cx="0" cy="-70" r="40" style="fill:${mx(CD,18)};stroke:${CD};stroke-width:1.6"/><path d="M-22 -64C-12 -58 -4 -62 6 -56" style="fill:none;stroke:${CD};stroke-opacity:.5;stroke-width:1.2"/>`
   +`<g style="fill:none;stroke:${INK};stroke-opacity:.18;stroke-width:1"><path d="M-60 -2C-40 -8 -30 4 -8 -2S30 -8 60 0"/><path d="M-60 16C-44 10 -26 20 -4 16S34 10 60 18"/></g>`
   +`<circle cx="-12" cy="6" r="10" class="dash" style="fill:none;stroke:${INK};stroke-opacity:.6"/>`
   +`<circle cx="-12" cy="6" r="17" style="fill:${mx(VT,30)};stroke:${VT};stroke-width:3">${an("r",["10","10","17","17","10"],"0;.4;.6;.95;1")}</circle>`
   +`<circle cx="26" cy="6" r="8" style="fill:${mx(A,25)};stroke:${A};stroke-width:2.4"/>`
   +`<g style="fill:${A};fill-opacity:.8"><circle cx="23" cy="4" r="1.6"/><circle cx="28" cy="4" r="1.6"/><circle cx="25" cy="9" r="1.6"/><circle cx="29" cy="9" r="1.2"/></g>`
   +`</g><circle r="62" style="fill:none;stroke:${INK};stroke-width:1.6"/></g>`;
  /* richiami */
  const lx=184;
  o+=ld(`M${cx+14} ${cy-60}L${lx-4} ${cy-76}`)+dot(cx+14,cy-60)+tx(lx,cy-74,["gelato"],{s:1});
  o+=ld(`M${cx+34} ${cy-22}L${lx-4} ${cy-50}`)+dot(cx+34,cy-22)+tx(lx,cy-52,["strato freddo","compare con il gelato"],{s:1});
  o+=ld(`M${cx-12} ${cy-6}L${lx-4} ${cy-12}`)+dot(cx-12,cy-6)+tx(lx,cy-8,["arteria vicina","si dilata? (ipotesi del video)","tratteggio: prima"],{s:1});
  o+=ld(`M${cx+30} ${cy+10}L${lx-4} ${cy+32}`)+dot(cx+30,cy+10)+tx(lx,cy+36,["nervo trigemino"],{s:1});
  o+=ld(`M${cx+22} ${cy+46}L${lx-4} ${cy+58}`)+dot(cx+22,cy+46)+tx(lx,cy+62,["osso del palato"],{s:1});

  /* ================= (c) grafico ================= */
  const c0=by0+196+8;
  o+=frame(c0,240)+head(c0,"c","Temperatura nel tempo");
  o+=tx(364,c0+21,"valori illustrativi dal video",{s:1,a:"end"});
  const gt=c0+44,SC=5.4,T=t=>+(gt+(41-t)*SC).toFixed(1),x0=56,x1=356;
  /* assi */
  o+=`<path class="fl" d="M${x0} ${gt-4}V${T(17)}H${x1}"/>`
   +tx(x0-6,gt-2,"°C",{s:1,a:"end"})
   +tx(x0-6,T(37)+4,"37",{s:1,a:"end"})+tx(x0-6,T(30)+4,"30",{s:1,a:"end"})+tx(x0-6,T(20)+4,"20",{s:1,a:"end"});
  o+=`<path class="dash" d="M${x0} ${T(20)}H${x1}" style="stroke-opacity:.6"/>`;
  o+=tx(x0+6,T(20)+13,"20 °C assunto",{s:1});
  /* cervello 37 */
  o+=`<path d="M${x0} ${T(37)}H${x1}" style="stroke:${INK};stroke-opacity:.7;stroke-width:2;fill:none"/>`+tx(x1,T(37)-6,"cervello 37 °C",{s:1,a:"end"});
  /* curva palato */
  const cv=`M72 ${T(36)}C100 ${T(36)} 124 ${T(29)} 140 ${T(25)}C156 ${T(22.5)} 172 ${T(21)} 190 ${T(21)}S214 ${T(20)} 232 ${T(20)}C262 ${T(20)} 300 ${T(30)} 344 ${T(36)}`;
  o+=`<path d="${cv}" style="stroke:${S};stroke-width:2.6;fill:none;stroke-linecap:round"/>`
   +tx(316,T(26)+14,"palato",{s:1,a:"middle",st:`fill:${S}`});
  /* segni 1,2,3: differenza fra la riga del cervello e il palato */
  const mk=[[72,36,"1"],[140,25,"2"],[190,21,"3"]];
  mk.forEach(([x,t,l])=>{
    o+=`<path d="M${x} ${T(37)}V${T(t)}" class="lead" style="stroke-dasharray:3 2"/><circle cx="${x}" cy="${T(t)}" r="3.5" style="fill:var(--paper);stroke:${S};stroke-width:2"/>`+badge(x,T(37)-13,l);
  });
  /* passi animati sul grafico */
  mk.forEach(([x,t,l],i)=>{
    o+=`<g class="ans${i?" s"+(i+1):""}"><path d="M${x} ${T(37)}V${T(t)}" style="stroke:${S};stroke-width:3.4;fill:none"/><circle cx="${x}" cy="${T(t)}" r="7" style="fill:none;stroke:${S};stroke-width:2.2"/></g>`;
  });
  /* pallino lungo la curva */
  o+=`<circle class="fv anm" r="5" cx="0" cy="0" style="stroke:var(--paper);stroke-width:1.2"><animateMotion dur="7.5s" repeatCount="indefinite" begin="-1.5s" path="${cv}"/></circle>`;
  /* asse x */
  o+=tx((x0+x1)/2,T(17)+16,"tempo (mostrato 3 volte più veloce, non in scala)",{s:1,a:"middle"});
  /* tre letture */
  const cy2=T(17)+26,rd=[["1","37 − 36 = 1 °C"],["2","37 − 25 = 12 °C"],["3","37 − 21 = 16 °C"]];
  rd.forEach(([l,t],i)=>{
    const x=16+i*118;
    o+=`<rect class="fbx" x="${x}" y="${cy2}" width="114" height="26" rx="2"/>`+badge(x+14,cy2+13,l)+tx(x+28,cy2+17,t,{s:1});
    o+=`<g class="ans${i?" s"+(i+1):""}"><rect class="fbx k-info" x="${x}" y="${cy2}" width="114" height="26" rx="2" style="stroke-width:2"/>`+badge(x+14,cy2+13,l)+tx(x+28,cy2+17,t,{s:1,b:1})+`</g>`;
  });

  /* ================= (d) che cosa e dimostrato ================= */
  const d0=c0+240+8;
  const rows=[
   ["info","Video",["Valori illustrativi dal video: palato a 20 °C","assunto, tempo mostrato 3 volte più veloce,","non in scala."]],
   ["warn","Ipotesi",["Arteria che si dilata: ipotesi del video, non","confermata. Meccanismo non chiarito; esiste","anche l'ipotesi opposta (vasocostrizione)."]],
   ["ok","Noto",["Cefalea da freddo: dura di solito pochi secondi","(meno di 30 s nella maggioranza dei casi),","legata allo stimolo freddo."]],
   ["alarm","Allarme",["Cefalea improvvisa e molto intensa, febbre,","rigidità del collo o deficit neurologici:","valutazione medica."]]
  ];
  const rh=48;
  o+=frame(d0,30+rows.length*rh+6)+head(d0,"d","Che cosa è dimostrato");
  rows.forEach(([k,tag,ls],i)=>{
    const y=d0+32+i*rh;
    o+=`<rect class="fbx k-${k}" x="16" y="${y}" width="68" height="${rh-6}" rx="2"/>`+tx(50,y+(rh-6)/2+4,tag,{b:1,a:"middle",s:1})
     +tx(94,y+13,ls,{s:1});
  });
  const H=d0+30+rows.length*rh+6+8;
  return `<svg viewBox="0 0 380 ${H}" role="img" aria-label="Mal di testa dopo il gelato. (a) Sezione sagittale della testa: il cucchiaio con il gelato a meno 12 gradi tocca il palato; vicino passano un'arteria, che il video ipotizza si dilati, e il nervo trigemino che porta il dolore alla fronte. (b) Ingrandimento del palato in sezione con osso, arteria, nervo e uno strato freddo. (c) Grafico dimostrativo con valori illustrativi dal video: il cervello resta a 37 gradi, il palato scende a un minimo assunto di 20 gradi e poi risale; la differenza è 1, 12 e 16 gradi nei tre momenti. (d) Il grafico è del video, l'arteria è un'ipotesi non confermata, la cefalea da freddo dura di solito pochi secondi; cefalea improvvisa e molto intensa, febbre, rigidità del collo o deficit neurologici richiedono valutazione medica.">${o}</svg>`;
 })()},
{id:"fig-proteine-vegetali-animali",wide:1,t:"Proteine vegetali o animali: che cosa cambia per il muscolo",c:"Tavola illustrata dalla meta-analisi di 12 studi su adulti sani di 18-85 anni (Mendes et al., J Acad Nutr Diet 2026, PMID 42055214; meta-analisi bayesiana, ricerca fino a ottobre 2024). (a) Dal piatto vegetale o animale agli aminoacidi nel sangue, con la leucina evidenziata. (b) La fibra muscolare in sezione, che si accende quando arrivano gli aminoacidi. (c) Grafico a foresta in scala: pallino = stima, barra = intervallo credibile al 95%; un valore positivo indica un lieve vantaggio per le proteine animali. (d) Limiti: evidenza debole.",enc:["sport-proteine-vegetali-animali"],gl:["Sintesi proteica muscolare","Intervallo credibile"],st:/proteine vegetali|proteine animali|sintesi proteica/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const S="var(--scrub)",A="var(--amber)",INK="var(--ink)",VT="var(--vital)",OK="var(--ok)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||14,fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="9" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect class="fbx" x="8" y="${y}" width="364" height="${h}" rx="3"/>`;
  const head=(y,l,t)=>badge(24,y+17,l)+tx(40,y+21,t,{b:1});
  const an=(attr,v,keys,dur,beg)=>`<animate attributeName="${attr}" values="${v.join(";")}" keyTimes="${keys}" dur="${dur||3}s"${beg?` begin="${beg}s"`:""}${R}/>`;
  const ld=(d)=>`<path d="${d}" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:.8"/>`;
  const dt=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.8" style="fill:${INK};fill-opacity:.75"/>`;
  const GR="#6bab4a",AM="#e0a030";
  let o="";
  o+=`<defs>`
   +`<linearGradient id="pv-mu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${mx(VT,30)}"/><stop offset="1" style="stop-color:${mx(VT,48)}"/></linearGradient>`
   +`<linearGradient id="pv-st" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:${mx(VT,22)}"/><stop offset="1" style="stop-color:${mx(VT,38)}"/></linearGradient>`
   +`<radialGradient id="pv-pl" cx=".5" cy=".4" r=".7"><stop offset="0" style="stop-color:var(--paper)"/><stop offset="1" style="stop-color:${mx(INK,14)}"/></radialGradient>`
   +`<pattern id="pv-sa" x="0" y="0" width="14" height="10" patternUnits="userSpaceOnUse"><rect x="0" width="2" height="10" style="fill:${INK};fill-opacity:.4"/><rect x="5" width="5" height="10" style="fill:${INK};fill-opacity:.14"/></pattern>`
   +`</defs>`;

  /* ============ (a) dal piatto al sangue ============ */
  o+=frame(8,400)+head(8,"a","Dal piatto al sangue");
  const plate=(cx)=>`<ellipse cx="${cx}" cy="119" rx="74" ry="15" style="fill:${mx(INK,10)}"/>`
    +`<ellipse cx="${cx}" cy="115" rx="72" ry="15" style="fill:url(#pv-pl);stroke:${INK};stroke-opacity:.5;stroke-width:1.1"/>`
    +`<ellipse cx="${cx}" cy="115" rx="54" ry="9.5" style="fill:none;stroke:${INK};stroke-opacity:.18;stroke-width:1"/>`;
  const steam=(x,beg)=>{const d1=`M${x} 86C${x-5} 80 ${x+5} 74 ${x} 68C${x-4} 62 ${x+4} 58 ${x} 54`,d2=`M${x} 86C${x+5} 80 ${x-5} 74 ${x} 68C${x+4} 62 ${x-4} 58 ${x} 54`;
    return `<path d="${d1}" style="fill:none;stroke:${INK};stroke-width:2;stroke-linecap:round;stroke-opacity:.38">${an("d",[d1,d2,d1],"0;.5;1",3,beg)}${an("stroke-opacity",[".38",".12",".38"],"0;.5;1",3,beg)}</path>`;};
  /* piatto vegetale */
  o+=plate(95)+steam(70,0)+steam(95,-1)+steam(120,-2);
  /* baccello di soia */
  o+=`<path d="M40 108C52 98 70 95 86 99" style="fill:none;stroke:${mx(GR,70,INK)};stroke-width:11;stroke-linecap:round"/>`
   +`<path d="M40 108C52 98 70 95 86 99" style="fill:none;stroke:${GR};stroke-width:8.5;stroke-linecap:round"/>`
   +`<circle cx="54" cy="102.6" r="3.3" style="fill:${mx(GR,40,"#fff")}"/><circle cx="66" cy="99.2" r="3.3" style="fill:${mx(GR,40,"#fff")}"/><circle cx="78" cy="98.6" r="3.3" style="fill:${mx(GR,40,"#fff")}"/>`;
  /* legumi */
  const bean=(x,y,r,c)=>`<ellipse cx="${x}" cy="${y}" rx="6.5" ry="4" transform="rotate(${r} ${x} ${y})" style="fill:${c};stroke:${INK};stroke-opacity:.45;stroke-width:.8"/><path d="M${x-3} ${y+0.5}Q${x} ${y-1.5} ${x+3} ${y+0.5}" transform="rotate(${r} ${x} ${y})" style="fill:none;stroke:${INK};stroke-opacity:.35;stroke-width:.8"/>`;
  o+=bean(96,111,-15,"#b9693a")+bean(108,108,25,"#c9573f")+bean(104,117,5,"#d9b46a")+bean(118,114,-30,"#b9693a")+bean(92,119,10,"#c9573f");
  /* noce */
  o+=`<circle cx="72" cy="113" r="7.5" style="fill:#c79a62;stroke:${INK};stroke-opacity:.5;stroke-width:.9"/><path d="M72 106C70 111 74 115 72 120M66 110C70 112 74 110 78 112" style="fill:none;stroke:${INK};stroke-opacity:.4;stroke-width:.9"/>`;
  /* spiga di cereale */
  o+=`<path d="M124 120C130 110 136 100 146 91" style="fill:none;stroke:#b98a2c;stroke-width:1.5;stroke-linecap:round"/>`;
  [[128,114],[132,108],[137,102],[142,96],[146,91]].forEach(([x,y],i)=>{o+=`<ellipse cx="${x-3}" cy="${y-2}" rx="2.6" ry="5" transform="rotate(-40 ${x-3} ${y-2})" style="fill:#e0b650;stroke:#b98a2c;stroke-width:.6"/><ellipse cx="${x+3}" cy="${y+1}" rx="2.6" ry="5" transform="rotate(-40 ${x+3} ${y+1})" style="fill:#e0b650;stroke:#b98a2c;stroke-width:.6"/>`;});
  /* piatto animale */
  o+=plate(285)+steam(260,-.5)+steam(285,-1.5)+steam(310,-2.5);
  /* bicchiere di latte */
  o+=`<path d="M232 88L251 88L248 117L235 117Z" style="fill:#f6f2e6;stroke:${INK};stroke-opacity:.6;stroke-width:1.1;stroke-linejoin:round"/><path d="M233.4 98L249.6 98" style="stroke:${INK};stroke-opacity:.25;stroke-width:.9"/>`;
  /* uovo all'occhio di bue */
  o+=`<path d="M255 113C252 105 262 100 272 103C282 100 290 108 284 116C278 121 262 121 255 113Z" style="fill:#fbf6e8;stroke:${INK};stroke-opacity:.45;stroke-width:.9"/><circle cx="270" cy="110" r="5.2" style="fill:#f0b02c;stroke:#c68212;stroke-width:.7"/><circle cx="268.5" cy="108.5" r="1.4" style="fill:#fff;fill-opacity:.7"/>`;
  /* bistecca */
  o+=`<path d="M290 112C288 102 298 97 308 99C318 101 322 108 317 115C311 121 294 120 290 112Z" style="fill:#b5503e;stroke:${mx("#b5503e",60,INK)};stroke-width:1"/><path d="M296 106C301 109 306 106 311 110M298 113C303 114 308 113 312 114" style="fill:none;stroke:#f1c9b5;stroke-opacity:.6;stroke-width:1.2;stroke-linecap:round"/><circle cx="304" cy="107" r="2" style="fill:#f4e6d8"/>`;
  /* pesce */
  o+=`<path d="M318 116C324 108 336 106 344 111C348 108 352 107 355 108C353 112 353 114 355 118C352 119 348 118 344 116C336 122 324 122 318 116Z" style="fill:${mx("#6f9cc4",85)};stroke:${mx("#6f9cc4",50,INK)};stroke-width:1"/><circle cx="325" cy="113" r="1.4" style="fill:${INK}"/><path d="M332 111C334 114 334 116 332 119" style="fill:none;stroke:${INK};stroke-opacity:.35;stroke-width:.9"/>`;
  /* etichette dei piatti */
  o+=tx(95,148,"Vegetali",{a:"middle",b:1})+tx(95,162,"legumi, soia, cereali, noci",{a:"middle",s:1});
  o+=tx(285,148,"Animali",{a:"middle",b:1})+tx(285,162,"latte, uova, carne, pesce",{a:"middle",s:1});
  /* percorsi */
  const arrow=(x,y,rot)=>`<path d="M-4.5 -2.5L0 4.5L4.5 -2.5Z" transform="translate(${x} ${y}) rotate(${rot})" class="fh"/>`;
  o+=`<path d="M95 170C95 190 108 196 118 204" style="fill:none;stroke:${GR};stroke-width:2;stroke-dasharray:4 3"/>`+arrow(118.5,203.5,-38)
   +`<path d="M285 170C285 190 200 188 162 204" style="fill:none;stroke:${AM};stroke-width:2;stroke-dasharray:4 3"/>`+arrow(161,204.5,60);
  /* stomaco */
  o+=`<path d="M112 206C112 200 126 200 134 204C150 210 176 214 184 232C190 252 168 262 150 256C128 252 112 246 108 230C106 220 110 212 112 206Z" style="fill:url(#pv-st);stroke:${mx(VT,60,INK)};stroke-width:1.3;stroke-linejoin:round"/>`
   +`<path d="M122 224C134 228 144 226 154 232M120 236C132 240 146 240 158 244M138 214C146 218 156 218 164 224" style="fill:none;stroke:${INK};stroke-opacity:.25;stroke-width:1;stroke-linecap:round"/>`;
  /* intestino */
  const inte="M184 238C196 238 200 222 214 222C228 222 228 246 242 246C256 246 256 222 270 222C284 222 284 246 298 246C312 246 316 232 332 232";
  o+=`<path d="${inte}" style="fill:none;stroke:${mx(A,60,INK)};stroke-width:15;stroke-linecap:round;stroke-opacity:.8"/>`
   +`<path d="${inte}" style="fill:none;stroke:${mx(A,32)};stroke-width:12;stroke-linecap:round"/>`
   +`<path d="${inte}" style="fill:none;stroke:var(--paper);stroke-opacity:.45;stroke-width:1.2;stroke-dasharray:2 4"/>`;
  o+=tx(142,282,"stomaco",{a:"middle",s:1})+tx(256,274,"intestino",{a:"middle",s:1});
  o+=tx(16,306,["le proteine vengono scomposte","in aminoacidi"],{s:1});
  /* assorbimento e vaso */
  o+=`<path d="M298 256L298 306" style="fill:none;stroke:${INK};stroke-width:1.4"/>`+arrow(298,309,0);
  const vas="M282 316H322V474";
  o+=`<path d="${vas}" style="fill:none;stroke:${mx(VT,55,INK)};stroke-width:12;stroke-linecap:round;stroke-linejoin:round"/>`
   +`<path d="${vas}" style="fill:none;stroke:${mx(VT,60)};stroke-width:9;stroke-linecap:round;stroke-linejoin:round"/>`
   +`<path d="${vas}" style="fill:none;stroke:var(--paper);stroke-opacity:.4;stroke-width:1;stroke-linejoin:round" transform="translate(-2 0)"/>`;
  /* aminoacidi fermi nel sangue */
  [[322,346,GR],[322,376,AM],[322,404,GR],[322,434,AM]].forEach(([x,y,c])=>{o+=`<circle cx="${x}" cy="${y}" r="3.6" style="fill:${c};stroke:var(--paper);stroke-width:1"/>`;});
  o+=`<circle cx="322" cy="360" r="8" style="fill:${S};stroke:var(--paper);stroke-width:1.6"/>`+tx(322,364,"L",{a:"middle",b:1,s:1,st:"fill:var(--paper)"});
  o+=tx(272,321,"sangue",{a:"end",b:1,s:1,h:1})+tx(311,353,["leucina"],{a:"end",s:1,h:1,b:1})+tx(311,392,"aminoacidi",{a:"end",s:1,h:1});
  /* legenda */
  o+=`<circle cx="22" cy="352" r="4.5" style="fill:${GR}"/>`+tx(32,356,"aminoacidi dai vegetali",{s:1})
   +`<circle cx="22" cy="372" r="4.5" style="fill:${AM}"/>`+tx(32,376,"aminoacidi dagli animali",{s:1})
   +`<circle cx="22" cy="392" r="6.5" style="fill:${S}"/>`+tx(22,395.5,"L",{a:"middle",b:1,s:1,st:"fill:var(--paper);font-size:10px"})+tx(32,396,"leucina, evidenziata",{s:1});
  /* pallini animati */
  const tail=" L140 232 L184 238 C196 238 200 222 214 222 C228 222 228 246 242 246 C256 246 256 222 270 222 C284 222 284 246 298 246 L298 316 L322 316 L322 506";
  const pV="M95 170C95 190 108 196 118 204"+tail,pA="M285 170C285 190 200 188 162 204"+tail;
  const dotA=(cls,r,path,beg,st)=>`<circle class="fbx ${cls} anm" r="${r}" cx="0" cy="0"${st?` style="${st}"`:""}><animateMotion dur="9s" repeatCount="indefinite" begin="${beg}s" path="${path}"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.04;.95;1" dur="9s" begin="${beg}s"${R}/></circle>`;
  const gv="fill:#6bab4a;stroke:var(--paper);stroke-width:1",ga="fill:#e0a030;stroke:var(--paper);stroke-width:1";
  [0,-3,-6].forEach(b=>{o+=dotA("k-ok",3.6,pV,b,gv);});
  [-1.5,-4.5,-7.5].forEach(b=>{o+=dotA("k-warn",3.6,pA,b,ga);});
  o+=dotA("k-info",5.5,pV,-1,"stroke-width:1.6")+dotA("k-info",5.5,pA,-5,"stroke-width:1.6");

  /* ============ (b) fibra muscolare ============ */
  const by=418;
  o+=frame(by,246)+head(by,"b","La fibra muscolare costruisce proteine");
  const fx=22,fw=330,fy=490,fh=78;
  /* capillare lungo la fibra */
  o+=`<path d="M322 474H84" style="fill:none;stroke:${mx(VT,55,INK)};stroke-width:12;stroke-linecap:round"/><path d="M322 474H84" style="fill:none;stroke:${mx(VT,60)};stroke-width:9;stroke-linecap:round"/>`
   +tx(16,479,"capillare",{s:1,h:1})+ld("M62 478L82 477");
  o+=`<path d="M322 412V474" style="fill:none;stroke:${mx(VT,55,INK)};stroke-width:12;stroke-linecap:round;stroke-linejoin:round"/><path d="M322 412V474" style="fill:none;stroke:${mx(VT,60)};stroke-width:9;stroke-linecap:round;stroke-linejoin:round"/>`;
  [[322,436,AM],[322,458,GR]].forEach(([x,y,c])=>{o+=`<circle cx="${x}" cy="${y}" r="3.6" style="fill:${c};stroke:var(--paper);stroke-width:1"/>`;});
  /* fibra */
  o+=`<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="30" style="fill:url(#pv-mu);stroke:${mx(VT,70,INK)};stroke-width:3.2"/>`
   +`<rect x="${fx+4}" y="${fy+4}" width="${fw-8}" height="${fh-8}" rx="27" style="fill:none;stroke:var(--paper);stroke-opacity:.45;stroke-width:1"/>`;
  /* miofibrille */
  const rows=[502,515,528,541];
  rows.forEach(y=>{o+=`<rect x="42" y="${y}" width="290" height="10" rx="5" style="fill:${mx(VT,52,INK)};fill-opacity:.55"/><rect x="42" y="${y}" width="290" height="10" rx="5" style="fill:url(#pv-sa)"/>`;});
  /* nuclei sotto la membrana */
  const nuc=(x,y)=>`<ellipse cx="${x}" cy="${y}" rx="14" ry="5.2" style="fill:${mx("#7a5fb3",70)};stroke:${mx("#7a5fb3",60,INK)};stroke-width:1"/><ellipse cx="${x-3}" cy="${y}" rx="3" ry="1.5" style="fill:#fff;fill-opacity:.35"/>`;
  o+=nuc(110,495)+nuc(230,495)+nuc(170,562)+nuc(280,562);
  /* si accende: bagliore e miofibrille evidenziate */
  o+=`<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="30" style="fill:${A};fill-opacity:.16">${an("fill-opacity",[".1",".45",".1"],"0;.25;1",1.5)}</rect>`;
  rows.forEach((y,i)=>{o+=`<path d="M46 ${y+5}H328" style="fill:none;stroke:${A};stroke-width:2.6;stroke-linecap:round;stroke-opacity:.8">${an("stroke-opacity",[".25",".95",".25"],"0;.3;1",1.5,-i*.3)}</path>`;});
  /* richiami */
  const ly=592;
  o+=ld("M52 582L52 568")+dt(52,568)+tx(52,ly+8,["membrana","(sarcolemma)"],{a:"middle",s:1});
  o+=ld("M200 582L200 552")+dt(200,552)+tx(200,ly+8,["miofibrille","(proteine)"],{a:"middle",s:1});
  o+=ld("M280 582L280 565")+dt(280,565)+tx(300,ly+8,"nucleo",{a:"middle",s:1});
  o+=tx(16,by+232,"Con gli aminoacidi la fibra costruisce nuove proteine.",{s:1});

  /* ============ (c) grafico a foresta ============ */
  const cy0=by+256;
  o+=frame(cy0,294)+head(cy0,"c","Differenza nella sintesi proteica");
  o+=tx(16,cy0+42,["Pallino: stima. Barra: intervallo credibile 95%."],{s:1});
  const pt=cy0+54,pb=cy0+238;
  o+=`<rect x="120" y="${pt}" width="120" height="${pb-pt}" style="fill:${OK};fill-opacity:.12"/><rect x="240" y="${pt}" width="120" height="${pb-pt}" style="fill:${A};fill-opacity:.14"/>`
   +`<path d="M240 ${pt}V${pb}" class="dash"/>`;
  const X=v=>240+v*4000;
  const bar=(y,lo,est,hi)=>`<path d="M${X(lo)} ${y}H${X(hi)}" style="fill:none;stroke:${S};stroke-width:3.4;stroke-linecap:round"/><path d="M${X(lo)} ${y-6}V${y+6}M${X(hi)} ${y-6}V${y+6}" style="fill:none;stroke:${S};stroke-width:1.8"/><circle cx="${X(est)}" cy="${y}" r="6.5" style="fill:var(--paper);stroke:${S};stroke-width:2.6"/>`;
  const r1=cy0+76,r2=cy0+132,r3=cy0+224;
  o+=tx(16,r1+4,"Tutti gli adulti",{b:1})+bar(r1,-0.002,0.004,0.011)+tx(124,r1+26,"0,004   (IC −0,002 a 0,011)",{s:1,h:1});
  o+=tx(16,r2+4,"Over 65",{b:1})+bar(r2,0,0.013,0.027)+tx(124,r2+26,"0,013   (IC 0,000 a 0,027)",{s:1,h:1})
   +tx(124,r2+41,["vantaggio modesto per le animali,","molto incerto"],{s:1,h:1,b:1,lh:13});
  o+=tx(16,r3+4,"Giovani",{b:1})+tx(124,r3+4,"risposta simile (nessun numero)",{s:1,h:1,b:1});
  const ay=cy0+246;
  o+=`<path d="M120 ${ay}H360M160 ${ay-4}V${ay+4}M240 ${ay-4}V${ay+4}M320 ${ay-4}V${ay+4}" class="fl"/>`
   +tx(160,ay+17,"−0,02",{a:"middle",s:1})+tx(240,ay+17,"0",{a:"middle",s:1,b:1})+tx(320,ay+17,"+0,02",{a:"middle",s:1});
  o+=tx(238,ay+33,"più vegetale ←",{a:"end",b:1,s:1})+tx(242,ay+33,"→ più animale",{a:"start",b:1,s:1});
  o+=tx(120,pt+10,"",{});

  /* ============ (d) attenzione ============ */
  const dy=cy0+306;
  o+=`<rect x="8" y="${dy}" width="364" height="150" rx="3" class="fbx k-warn"/>`+badge(24,dy+17,"d")+tx(40,dy+21,"Attenzione",{b:1});
  o+=tx(20,dy+50,["•  I dati sulle proteine animali vengono in gran","    parte dal latte.","•  Le proteine vegetali sono molto diverse tra loro.","•  La sintesi dopo il pasto non è massa muscolare","    a lungo termine.","•  12 studi, evidenza debole."],{lh:19});
  const H=dy+162;
  return `<svg viewBox="0 0 380 ${H}" role="img" aria-label="Proteine vegetali o animali e sintesi proteica muscolare. (a) Piatto vegetale con legumi, soia, cereali e noci, piatto animale con latte, uova, carne e pesce: le proteine passano per stomaco e intestino, vengono scomposte in aminoacidi e arrivano nel sangue, con la leucina evidenziata. (b) La fibra muscolare, con membrana, miofibrille e nuclei, si accende quando arrivano gli aminoacidi. (c) Grafico a foresta: tutti gli adulti 0,004 con intervallo credibile 95% da meno 0,002 a 0,011; over 65 0,013 da 0,000 a 0,027, vantaggio modesto per le animali ma molto incerto; giovani risposta simile. (d) Attenzione: dati animali in gran parte dal latte, proteine vegetali molto diverse, la sintesi dopo il pasto non è massa muscolare a lungo termine, 12 studi, evidenza debole.">${o}</svg>`;
 })()},
{id:"fig-timing-nutrienti",wide:1,t:"Timing dei nutrienti: prima, durante e dopo l'allenamento",c:"Tavola illustrata dalla revisione narrativa di Arent et al., Nutrients 2020, PMID 32629950. (a) Linea del tempo con le quantità indicative di carboidrati e proteine prima, durante e dopo l'allenamento; sotto, la sintesi proteica muscolare resta alta per 24-48 h: la «finestra» non si chiude dopo 45 minuti. (b) Gerarchia delle priorità: il timing rifinisce, non sostituisce. Le quantità sono indicative, non prescrizioni individuali.",enc:["sport-timing-nutrienti"],gl:["Timing dei nutrienti","Finestra anabolica"],st:/timing dei nutrienti|finestra anabolica|nutrizione peri-?allenamento/i,
svg:FT.svg(440,492,"Timing dei nutrienti. In alto la linea del tempo con prima, durante e dopo l'allenamento e le quantità indicative; sotto, la sintesi proteica muscolare alta per 24-48 ore. In basso la piramide delle priorità: energia e carboidrati totali, poi qualità dell'allenamento e proteine totali, in cima il timing.",
 FT.text(8,14,"(a) Linea del tempo, quantità indicative",{b:true})
+FT.arrow(8,46,430,46)
+`<circle class="fbx k-warn" cx="220" cy="46" r="6"/>`
+FT.text(220,33,"allenamento",{a:"middle",sm:true})
+FT.text(8,33,"prima",{sm:true})+FT.text(432,33,"dopo",{a:"end",sm:true})
+FT.box(8,60,138,158,"","","info")
+FT.box(151,60,138,158,"","","warn")
+FT.box(294,60,138,158,"","","ok")
+FT.text(77,78,"PRIMA",{a:"middle",b:true})
+FT.text(77,92,["da <1 h a 4 h prima"],{a:"middle",sm:true})
+FT.text(77,116,["Carboidrati","0,5–2,2 g/kg"],{a:"middle",sm:true,c:"fb"})
+FT.text(77,152,["Proteine","0,3–0,35 g/kg"],{a:"middle",sm:true,c:"fb"})
+FT.text(220,78,"DURANTE",{a:"middle",b:true})
+FT.text(220,92,["oltre 60 min intensi"],{a:"middle",sm:true})
+FT.text(220,114,["Carboidrati 30–60 g/h","(soluzione 6–8%)"],{a:"middle",sm:true,c:"fb"})
+FT.text(220,152,["oltre 2,5 h:","fino a 90 g/h","oltre: da verificare"],{a:"middle",sm:true,c:"fb"})
+FT.text(363,78,"DOPO",{a:"middle",b:true})
+FT.text(363,92,["inizio entro 2 h, per 4–6 h"],{a:"middle",sm:true})
+FT.text(363,114,["Carboidrati","1,0–1,5 g/kg/h"],{a:"middle",sm:true,c:"fb"})
+FT.text(363,146,["se i carboidrati sono","sotto 1,0–1,2 g/kg/h:","proteine 0,4 g/kg/h"],{a:"middle",sm:true})
+FT.text(363,190,["dopo forza: proteine","20 g, anche ≥40 g"],{a:"middle",sm:true,c:"fb"})
+`<rect class="fbx k-ok" x="220" y="232" width="212" height="9" rx="2"/>`
+FT.text(8,238,["Sintesi proteica","muscolare alta"],{sm:true})
+FT.text(326,257,"24–48 h dopo l'allenamento",{a:"middle",sm:true})
+FT.text(8,274,"La «finestra» non si chiude dopo 45 minuti.",{sm:true})
+FT.text(8,304,"(b) Priorità, dalla base alla cima",{b:true})
+FT.box(85,316,270,56,"3  Timing intorno all'allenamento",["conta di più con più sedute al giorno","o con glicogeno basso"],"warn")
+FT.box(45,378,350,50,"2  Qualità dell'allenamento e proteine totali",["circa 30 g a pasto, ben distribuiti"],"info")
+FT.box(8,434,424,34,"1  Energia totale del giorno (carboidrati e proteine)","","ok")
+FT.text(220,482,"Il timing rifinisce, non sostituisce.",{a:"middle",sm:true,b:true})
)},
{id:"fig-recupero-post-allenamento",wide:1,t:"Recupero tra due sedute: tempo disponibile e livello di prova",c:"Tavola ricavata dalla revisione narrativa di Naderi et al., Sports Medicine 2025, PMID 40221559. (a) Che cosa fare dopo lo sforzo, secondo il tempo che passa prima della seduta successiva. (b) Livelli di prova indicati dagli autori con una loro scala (non GRADE). Quantità indicative per sportivi sani; i liquidi sono riportati in modo discordante nella revisione (da verificare).",enc:["sport-recupero-post-allenamento"],gl:["Indice di idratazione delle bevande","Danno muscolare da esercizio","Glicogeno"],st:/recupero (tra|dopo)|post-?allenamento|post-?esercizio/i,
svg:FT.svg(440,430,"Recupero tra due sedute. Tabella con cinque righe, carboidrati, proteine, liquidi, caffeina e bicarbonato, e due colonne, meno di 4 ore e da 4 a 24 ore tra le sedute. Sotto, tre riquadri con il livello di prova: forte per carboidrati, proteine e liquidi; moderato per caffeina, creatina e bicarbonato; limitato per grassi e micronutrienti.",
 FT.text(8,14,"(a) Dopo lo sforzo, secondo il tempo disponibile",{b:true})
+FT.box(100,22,166,24,"Meno di 4 h","","info")
+FT.box(270,22,160,24,"Da 4 a 24 h","","info")
+FT.box(8,50,88,48,"Carboidrati","","ok")+FT.box(100,50,166,48,"1-1,2 g/kg/h",["dosi piccole e frequenti"],"")+FT.box(270,50,160,48,"1-1,2 g/kg/h per 4 h",["poi su misura"],"")
+FT.box(8,102,88,48,"Proteine","","ok")+FT.box(100,102,166,48,"20-40 g",["se c'è tempo di digerire"],"")+FT.box(270,102,160,48,"20-40 g subito",["poi il totale del giorno"],"")
+FT.box(8,154,88,48,"Liquidi","","ok")+FT.box(100,154,166,48,"125-150% del peso perso",["con sali se non si mangia"],"warn")+FT.box(270,154,160,48,"125-150% del peso perso",["cifra da verificare"],"warn")
+FT.box(8,206,88,48,"Caffeina","","warn")+FT.box(100,206,166,48,"3-8 mg/kg",["con i carboidrati","dose alta: da verificare"],"")+FT.box(270,206,160,48,"3-6 mg/kg",["circa 1 h prima","della seduta"],"")
+FT.box(8,258,88,48,"Bicarbonato","","warn")+FT.box(100,258,166,48,"0,3-0,4 g/kg",["dopo la prima seduta"],"")+FT.box(270,258,160,48,"0,3-0,4 g/kg",["dopo e/o 2 h prima"],"")
+FT.text(8,330,"(b) Livello di prova, scala degli autori",{b:true})
+FT.box(8,340,138,62,"Forte",["carboidrati, proteine,","liquidi"],"ok")
+FT.box(150,340,138,62,"Moderato",["caffeina, creatina,","bicarbonato"],"warn")
+FT.box(292,340,138,62,"Limitato",["grassi, vitamine,","antiossidanti"],"info")
+FT.text(8,420,"Quantità indicative per sportivi sani: non sono prescrizioni.",{sm:true}))},
{id:"fig-studi-scala-priorita",wide:1,t:"Nutrizione sportiva: la scala delle priorità nei cinque studi",c:"Sintesi dei cinque studi della sezione (Arent 2020, Naderi 2025, Puente-Fernández 2025, Wang 2026, Mănescu 2025). Si costruisce dal basso: allenamento e dieta prima, poi tempi dei nutrienti, poi gli aiuti con prove (creatina, omega-3, caffeina), in cima il pre-workout multi-ingrediente, senza vantaggio dimostrato in uno studio. L'ordine è una sintesi didattica mia, non una classifica degli autori; i dati vengono da atleti giovani e adulti sani.",enc:["sport-studi-nutrizione-sportiva"],gl:["Integratore pre-allenamento","Network meta-analisi"],st:/studi di nutrizione sportiva|scala delle priorit/i,
svg:(()=>{const rows=[
 {y:28,w:112,x:92,t:["Pre-workout"],s:["nessun vantaggio","dimostrato"],k:"warn",c:["Puente-Fernández 2025","studio randomizzato"]},
 {y:86,w:154,x:71,t:["Creatina, omega-3,","caffeina"],s:["prove moderate"],k:"",c:["Wang 2026","Mănescu 2025","Naderi 2025"]},
 {y:144,w:196,x:50,t:["Carboidrati e tempi","di recupero"],s:["dopo lo sforzo, tra due sedute"],k:"",c:["Arent 2020","Naderi 2025"]},
 {y:202,w:238,x:29,t:["Energia e proteine del giorno"],s:["distribuite nei pasti"],k:"ok",c:["Mănescu 2025","Naderi 2025"]},
 {y:260,w:280,x:8,t:["Allenamento progressivo e dieta intera"],s:["la base di tutto"],k:"ok",c:["Mănescu 2025","Puente-Fernández 2025"]}];
 let o=FT.text(8,14,"Si costruisce dal basso",{b:true});
 rows.forEach((r,i)=>{o+=FT.box(r.x,r.y,r.w,54,r.t,r.s,r.k)+`<path class="lead dash" d="M${r.x+r.w} ${r.y+27}H298"/>`+FT.box(298,r.y,134,54,[],r.c,"");});
 /* freccia di salita a sinistra della piramide */
 o+=FT.text(8,336,"Più in alto, meno prove di un vantaggio in più",{sm:true});
 [4,3,2,1,0].forEach((ri,i)=>{const r=rows[ri];o+=`<g class="vf k${i+1}"><rect class="fs" x="${r.x-3}" y="${r.y-3}" width="${r.w+6}" height="60" rx="3"/><rect class="fs" x="295" y="${r.y-3}" width="140" height="60" rx="3"/></g>`;});
 return FT.svg(440,350,"Scala delle priorità nella nutrizione sportiva. Dal basso: allenamento progressivo e dieta intera; energia e proteine del giorno; carboidrati e tempi di recupero; creatina, omega-3 e caffeina con prove moderate; in cima il pre-workout multi-ingrediente senza vantaggio dimostrato. A destra gli studi che sostengono ogni livello.",o);})()},
{id:"fig-preworkout-confronto",wide:1,t:"Pre-workout o solo carboidrati: stesso risultato dopo 6 settimane",c:"Dati dello studio randomizzato di Puente-Fernández et al. 2025 (PMID 40512050), 41 adulti di 45 anni e oltre. (a) Composizione delle due bevande, entrambe 60 kcal. (b) Variazione media dopo 6 settimane di allenamento: in ogni confronto i due gruppi migliorano allo stesso modo (p di confronto fra i gruppi a destra). Solo la circonferenza vita calò in modo significativo, rispetto al valore di partenza, nel gruppo pre-workout. Massa grassa dalla tabella dell'articolo (l'abstract riporta cifre diverse: da verificare).",enc:["sport-preworkout-multi-ingredienti"],gl:["Integratore pre-allenamento"],st:/pre-?workout|multi-?ingredient/i,
svg:(()=>{const rows=[["▼ Massa grassa (kg)",1.15,0.88,"−1,15","−0,88","0,30",""],["▲ Massa magra (kg)",0.91,0.76,"+0,91","+0,76","0,67",""],["▲ Spessore del vasto laterale (cm)",0.16,0.13,"+0,16","+0,13","0,75",""],["▲ Salto con contromovimento (cm)",1.33,0.98,"+1,33","+0,98","0,29",""],["▲ Ripetizioni alla panca in 30 s",4.6,4.1,"+4,6","+4,1","0,98",""],["▼ Circonferenza vita (cm)",1.8,1.16,"−1,8","−1,16","0,10","solo qui: significativo vs partenza"]];
 const P="fill:var(--amber)",C="fill:color-mix(in srgb,var(--ink) 38%,var(--paper))";
 let o=FT.text(8,14,"(a) Le due bevande, 30 g in circa 400 mL d'acqua",{b:true});
 o+=FT.box(8,24,210,80,"Pre-workout",["caffeina 406 mg (circa 4,9 mg/kg)","proteine e amminoacidi 9 g","citrullina, betaina, taurina","carboidrati 5 g · 60 kcal"],"warn");
 o+=FT.box(222,24,210,80,"Solo carboidrati",["maltodestrina 15 g","nessuna caffeina né proteine","60 kcal: stessa energia"],"info");
 o+=FT.text(8,128,"(b) Variazione dopo 6 settimane di allenamento",{b:true});
 o+=FT.text(8,142,"Ogni coppia di barre ha la sua scala · ▲ aumento · ▼ calo",{sm:true});o+=`<rect x="276" y="118" width="9" height="9" style="${P}"/>`+FT.text(289,127,"Pre-workout",{sm:true})+`<rect x="356" y="118" width="9" height="9" style="${C}"/>`+FT.text(369,127,"Carboidrati",{sm:true});
 rows.forEach((r,i)=>{const y=156+i*42,mx=Math.max(r[1],r[2]),L=190;
  o+=FT.text(8,y+10,r[0],{sm:true});
  if(r[6])o+=FT.text(432,y+10,r[6],{sm:true,a:"end",c:"fb"});
  const a=r[1]/mx*L,b=r[2]/mx*L;
  o+=`<rect x="8" y="${y+15}" width="${a.toFixed(1)}" height="10" rx="2" style="${P}"/>`+FT.text(8+a+6,y+24,r[3],{sm:true});
  o+=`<rect x="8" y="${y+28}" width="${b.toFixed(1)}" height="10" rx="2" style="${C}"/>`+FT.text(8+b+6,y+37,r[4],{sm:true});
  o+=FT.text(432,y+30,"fra i gruppi p = "+r[5],{sm:true,a:"end"});
 });
 o+=FT.text(8,426,"Nessuna differenza dimostrata fra i gruppi.",{sm:true})+FT.text(8,439,"Studio piccolo (41 persone): rileva solo differenze grandi.",{sm:true});
 return FT.svg(440,452,"Confronto fra pre-workout e solo carboidrati dopo 6 settimane. Sopra la composizione delle due bevande. Sotto sei coppie di barre con la variazione di massa grassa, massa magra, spessore del vasto laterale, salto, ripetizioni alla panca e circonferenza vita: in tutte i due gruppi migliorano allo stesso modo, senza differenza fra i gruppi.",o);})()},
{id:"fig-nma-forest-proteine-creatina-omega3",wide:1,t:"Proteine, creatina, omega-3: effetto rispetto al placebo per obiettivo",c:"Network meta-analisi di Wang et al. 2026 (PMID 41901084), 35 studi randomizzati su 1211 atleti allenati. Ogni punto è la differenza media standardizzata (SMD) rispetto al placebo, con l'intervallo di confidenza al 95%; il punto pieno indica un effetto significativo, il vuoto no. Il primo di ogni classifica (SUCRA) è evidenziato. I confronti fra le sostanze sono tutti indiretti e di certezza molto bassa (GRADE): il primo in classifica non è dimostrato migliore degli altri.",enc:["sport-proteine-creatina-omega3-nma"],gl:["Network meta-analisi","SUCRA","Differenza media standardizzata (SMD)","Omega-3 (EPA e DHA)"],st:/proteine, creatina e omega-3|network meta/i,
svg:(()=>{const X=v=>130+(v+0.4)*241.67,P="fill:var(--scrub)";
 const pan=[["Forza muscolare · 28 studi",[["Creatina",.46,.29,.63,"1° · SUCRA 82,4%"],["Proteine",.33,.17,.49,""],["Omega-3",.16,-.06,.38,""]]],
  ["Resistenza (endurance) · 15 studi",[["Proteine",.28,.08,.48,"1° · SUCRA 85,2%"],["Omega-3",.18,-.08,.44,""],["Creatina",.05,-.26,.36,""]]],
  ["Recupero muscolare · 18 studi",[["Omega-3",.40,.18,.62,"1° · SUCRA 88,7%"],["Creatina",.22,.01,.43,""],["Proteine",.17,-.04,.38,""]]]];
 let o=FT.text(8,14,"SMD rispetto al placebo (intervallo di confidenza 95%)",{b:true});
 pan.forEach((p,pi)=>{const y0=28+pi*124;
  o+=FT.text(8,y0+11,p[0],{b:true});
  o+=`<path class="lead dash" d="M${X(0).toFixed(1)} ${y0+18}V${y0+116}"/>`;
  p[1].forEach((r,ri)=>{const y=y0+20+ri*32,cy=y+15,sig=r[2]>0||r[3]<0;
   if(ri===0)o+=`<rect class="fbx k-ok" x="6" y="${y}" width="428" height="30" rx="4"/>`;
   o+=FT.text(14,y+19,r[0],{b:true})+(r[4]?FT.text(80,y+19,r[4],{sm:true}):"");
   o+=`<path class="fl" d="M${X(r[2]).toFixed(1)} ${cy}H${X(r[3]).toFixed(1)}M${X(r[2]).toFixed(1)} ${cy-4}V${cy+4}M${X(r[3]).toFixed(1)} ${cy-4}V${cy+4}"/>`;
   o+=sig?`<circle cx="${X(r[1]).toFixed(1)}" cy="${cy}" r="6" style="${P}"/>`:`<circle class="fbx" cx="${X(r[1]).toFixed(1)}" cy="${cy}" r="6" style="stroke-width:2"/>`;
   o+=FT.text(396,cy+4,r[1].toFixed(2).replace(".",","),{b:true,sm:true});});});
 const ya=404;
 o+=`<path class="fl" d="M${X(-.4).toFixed(1)} ${ya}H${X(.8).toFixed(1)}"/>`;
 [-.4,-.2,0,.2,.4,.6,.8].forEach(v=>{o+=`<path class="fl" d="M${X(v).toFixed(1)} ${ya}v4"/>`+FT.text(X(v),ya+15,String(v).replace(".",",").replace("-","−"),{sm:true,a:"middle"});});
 o+=FT.text(X(0)-8,ya+34,"← placebo meglio",{sm:true,a:"end"})+FT.text(X(0)+8,ya+34,"integratore meglio →",{sm:true});
 o+=FT.text(8,462,"Punto pieno = effetto significativo · vuoto = non significativo.",{sm:true});
 o+=FT.text(8,475,"Confronto soprattutto col placebo.",{sm:true})+FT.text(8,488,"Certezza dei confronti indiretti: molto bassa.",{sm:true});
 return FT.svg(440,500,"Forest plot della network meta-analisi: per forza muscolare è prima la creatina, per resistenza le proteine, per recupero gli omega-3; ogni sostanza è confrontata con il placebo con intervallo di confidenza; solo alcuni intervalli non toccano lo zero.",o);})()},
{id:"fig-ipertrofia-livelli-integratori",wide:1,t:"Integratori e ipertrofia: il modello a livelli",c:"Modello concettuale di Mănescu et al. 2025 (PMID 41305653), da 46 studi con ecografia o risonanza. Si sale dall'allenamento progressivo alle aggiunte facoltative: lo spessore del bordo a sinistra e il tratto rendono, in modo semplificato, la forza delle prove descritta nella revisione (pieno = solide, tratteggiato = condizionali, puntinato = concettuali o deboli): la scala grafica è una scelta dell'Atlante. È un modello degli autori, non validato; le dosi sono quelle riportate nella revisione.",enc:["sport-integratori-ipertrofia"],gl:["Ipertrofia muscolare","HMB (beta-idrossi-beta-metilbutirrato)","Omega-3 (EPA e DHA)"],st:/ipertrofia|integratori per l'ipertrofia/i,
svg:(()=>{const T=[
 {y:26,n:"4",t:"Aggiunte facilitatrici",s:["omega-3 1-2 g (1-3 nel testo) · citrullina 6-8 g","collagene 10-15 g con vitamina C · prove deboli"],tag:"FACILITATORI",k:"info",d:"2 3",sw:2},
 {y:88,n:"3",t:"HMB",s:["3 g al giorno · prove deboli, spesso con finanziamento industriale","carichi alti o deficit calorico; se ben nutriti: per lo più nullo"],tag:"CONDIZIONALE",k:"warn",d:"6 3",sw:3},
 {y:150,n:"2",t:"Creatina monoidrato",s:["3-5 g al giorno, con o senza carico","effetti sul muscolo dopo almeno 8-12 settimane"],tag:"AMPLIFICATORE",k:"ok",d:"",sw:6},
 {y:212,n:"1",t:"Proteine e amminoacidi essenziali",s:["circa 0,3 g/kg a pasto · 2-3 g di leucina · 3-5 pasti","effetto che si appiattisce oltre 1,6-2,0 g/kg al giorno"],tag:"FONDAMENTO",k:"ok",d:"",sw:8},
 {y:274,n:"0",t:"Allenamento progressivo",s:["volume, intensità e progressione ben registrati","nessun integratore lo sostituisce"],tag:"BASE",k:"ok",d:"",sw:8}];
 let o=FT.text(8,14,"Si sale dal basso: ogni livello poggia sul precedente",{b:true});
 T.forEach((r,i)=>{
  o+=`<rect class="fbx k-${r.k}" x="36" y="${r.y}" width="396" height="56" rx="3"${r.d?` style="stroke-dasharray:${r.d}"`:""}/>`;
  o+=`<rect x="36" y="${r.y}" width="${r.sw}" height="56" rx="2" style="fill:var(--scrub)"${r.d?` opacity=".55"`:""}/>`;
  o+=`<circle class="fbx k-info" cx="18" cy="${r.y+28}" r="11"/>`+FT.text(18,r.y+33,r.n,{a:"middle",b:true});
  o+=FT.text(r.sw+44,r.y+17,r.t,{b:true})+FT.text(424,r.y+17,r.tag,{sm:true,a:"end",c:"fb"});
  o+=FT.text(r.sw+44,r.y+32,r.s,{sm:true,lh:12.5});
  o+=`<g class="vf k${5-i}"><rect class="fs" x="33" y="${r.y-3}" width="402" height="62" rx="4"/></g>`;});
 o+=FT.text(8,350,"Bordo pieno = prove solide · tratteggio = condizionali · punti = deboli",{sm:true});o+=FT.text(8,376,"Modello degli autori, non validato.",{sm:true});
 o+=FT.text(8,363,"Tipico vs controlli: proteine 3-5%, creatina 5-7% (programmi lunghi).",{sm:true});
 return FT.svg(440,390,"Modello a livelli degli integratori per l'ipertrofia. Dal basso: livello 0 allenamento progressivo, livello 1 proteine e amminoacidi essenziali, livello 2 creatina, livello 3 HMB condizionale, livello 4 omega-3, citrullina e collagene come facilitatori.",o);})()},
{id:"fig-proteine-vegane-anziani",wide:1,t:"Anziani a dieta vegana: meno proteine e meno muscolo",c:"Tavola illustrata dalla sperimentazione randomizzata su 72 anziani di 65 anni o più, 12 settimane (Domić et al., Am J Clin Nutr 2026, PMID 42680254): dieta vegana scelta in autonomia (VEG), onnivora abituale (OMNI), vegana con allenamento di forza (VEG-RE). (a) I tre gruppi, con il loro piatto. (b) Sezione trasversale della coscia: schema, non in scala; il tratteggio mostra il muscolo in meno rispetto all'inizio, con i valori veri sotto. (c) Massa magra appendicolare, proteine assunte e sintesi proteica muscolare nei primi 10 giorni. (d) Limiti: lo studio non separa le cause; la dieta vegana era scelta in autonomia e non vale per diete vegetali ben pianificate.",enc:["sport-proteine-vegetali-animali"],gl:[],st:/vegana|vegetale|anziani/i,
 svg:(()=>{
  const R=" repeatCount=\"indefinite\"",E=FT.e;
  const A="var(--amber)",INK="var(--ink)",VT="var(--vital)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?12.5:14.5),fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="9" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect class="fbx" x="8" y="${y}" width="364" height="${h}" rx="3"/>`;
  const head=(y,l,t)=>badge(24,y+17,l)+tx(38,y+21,t,{b:1});
  const SK="#e3b48a",HAIR="#c4c4c4",PANT=mx(INK,48);
  const GR="#5aa85a",OR="#e08a3c",RD="#d95d4d",BR="#a8693f",BN="#8a5a3a",YL="#f2c230";
  const CX=[67,190,313],K=["warn","info","ok"],NAME=["VEG","OMNI","VEG-RE"];
  let o="",y=8;
  /* ---------- definizioni ---------- */
  o+=`<defs><pattern id="pv-lost" x="0" y="0" width="4.5" height="4.5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.6" height="4.5" style="fill:${VT};fill-opacity:.8"/></pattern>`
   +`<linearGradient id="pv-fat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:${mx(A,42)}"/><stop offset="1" style="stop-color:${mx(A,26)}"/></linearGradient>`
   +`<radialGradient id="pv-q" cx=".5" cy=".3" r=".8"><stop offset="0" style="stop-color:#e58f86"/><stop offset="1" style="stop-color:#cf6a62"/></radialGradient>`
   +`<radialGradient id="pv-h" cx=".5" cy=".7" r=".8"><stop offset="0" style="stop-color:#a84a48"/><stop offset="1" style="stop-color:#8a3636"/></radialGradient>`;
  const MR=[33,37.8,35.5];
  CX.forEach((c,i)=>{o+=`<clipPath id="pv-c${i}"><circle cx="${c}" cy="0" r="${MR[i]}">`
    +(i!==1?`<animate attributeName="r" values="38;${MR[i]};${MR[i]};38" keyTimes="0;.35;.9;1" dur="7s"${R}/>`:"")+`</circle></clipPath>`});
  o+=`</defs>`;

  /* ================= (a) i tre gruppi ================= */
  const ya=y;
  o+=frame(ya,212)+head(ya,"a","72 anziani, tre diete, 12 settimane");
  o+=tx(16,ya+44,"Età 65 anni o più · sperimentazione randomizzata",{s:1});
  const person=(px,sh,re)=>{
    let p=`<g transform="translate(${px},${ya+22})">`;
    /* gambe, scarpe */
    p+=`<path d="M-10 92H-1V122H-10ZM1 92H10V122H1Z" style="fill:${PANT}"/><path d="M-11 122H0V126H-14ZM0 122H11V126H14Z" style="fill:${mx(INK,70)}"/>`;
    /* braccio sinistro (a destra del lettore: lungo il fianco) */
    p+=`<path d="M-11 64L-15 90" style="fill:none;stroke:${sh};stroke-width:6.5;stroke-linecap:round"/><circle cx="-15.4" cy="92" r="3.4" style="fill:${SK}"/>`;
    /* torso */
    p+=`<path d="M-12 63Q-12 58 -7 58H7Q12 58 12 63V94H-12Z" style="fill:${sh}"/><path d="M-3 58Q0 63 3 58" style="fill:none;stroke:${SK};stroke-width:2"/>`;
    /* testa */
    p+=`<circle cx="0" cy="46" r="9" style="fill:${SK}"/><path d="M-9.4 44Q-9 35 0 35Q9 35 9.4 44Q6 39 0 39Q-6 39 -9.4 44Z" style="fill:${HAIR}"/><circle cx="-3.2" cy="47" r="1" style="fill:${INK}"/><circle cx="3.2" cy="47" r="1" style="fill:${INK}"/><path d="M-3 51Q0 53 3 51" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:.9"/>`;
    p+=`<path d="M-7 47H-1M1 47H7" style="fill:none;stroke:${INK};stroke-opacity:.45;stroke-width:.8"/>`;
    if(re){
      const an=(at,v)=>`<animate attributeName="${at}" values="${v}" keyTimes="0;.5;1" dur="3.5s"${R}/>`;
      p+=`<path d="M11 64L22 78L25 60" style="fill:none;stroke:${sh};stroke-width:6.5;stroke-linecap:round;stroke-linejoin:round"><animate attributeName="d" values="M11 64L22 78L25 60;M11 64L22 78L28 69;M11 64L22 78L25 60" keyTimes="0;.5;1" dur="3.5s"${R}/></path>`
       +`<circle cx="25" cy="58" r="3.4" style="fill:${SK}">${an("cy","58;67;58")}${an("cx","25;28;25")}</circle>`
       +`<rect x="17" y="56.6" width="16" height="2.8" style="fill:${mx(INK,65)}">${an("y","56.6;65.6;56.6")}${an("x","17;20;17")}</rect>`
       +`<rect x="15" y="52.5" width="4" height="11" rx="1" style="fill:${mx(INK,80)}">${an("y","52.5;61.5;52.5")}${an("x","15;18;15")}</rect>`
       +`<rect x="31" y="52.5" width="4" height="11" rx="1" style="fill:${mx(INK,80)}">${an("y","52.5;61.5;52.5")}${an("x","31;34;31")}</rect>`
       +`<path d="M-15 92C-18 106 -14 116 -6 122" style="fill:none;stroke:${OR};stroke-width:2.2;stroke-linecap:round"/>`;
    }else{
      p+=`<path d="M11 64L15 90" style="fill:none;stroke:${sh};stroke-width:6.5;stroke-linecap:round"/><circle cx="15.4" cy="92" r="3.4" style="fill:${SK}"/>`;
    }
    return p+`</g>`;
  };
  const plate=(cx,cy,kind)=>{
    let p=`<circle cx="${cx}" cy="${cy}" r="21" style="fill:var(--paper);stroke:${INK};stroke-opacity:.6;stroke-width:1.2"/><circle cx="${cx}" cy="${cy}" r="15.5" style="fill:none;stroke:${INK};stroke-opacity:.22;stroke-width:.9"/>`;
    const leaf=(dx,dy,rot)=>`<ellipse cx="${cx+dx}" cy="${cy+dy}" rx="8" ry="3.8" transform="rotate(${rot} ${cx+dx} ${cy+dy})" style="fill:${GR};stroke:${INK};stroke-opacity:.3;stroke-width:.6"/>`;
    const bean=(dx,dy)=>`<ellipse cx="${cx+dx}" cy="${cy+dy}" rx="2.6" ry="1.7" transform="rotate(30 ${cx+dx} ${cy+dy})" style="fill:${BN}"/>`;
    if(kind===1){
      /* onnivora: fetta di carne, uovo, verdura */
      p+=`<path d="M${cx-14} ${cy-6}C${cx-12} ${cy-13} ${cx-1} ${cy-13} ${cx+2} ${cy-8}C${cx+5} ${cy-2} ${cx-4} ${cy+3} ${cx-10} ${cy+1}C${cx-14} ${cy} ${cx-15} ${cy-3} ${cx-14} ${cy-6}Z" style="fill:${BR};stroke:${INK};stroke-opacity:.35;stroke-width:.7"/>`
       +`<path d="M${cx-10} ${cy-6}L${cx-3} ${cy-3}M${cx-9} ${cy-2}L${cx-2} ${cy}" style="fill:none;stroke:${INK};stroke-opacity:.4;stroke-width:.8"/>`
       +`<ellipse cx="${cx+8}" cy="${cy+6}" rx="7.5" ry="6" style="fill:#fff;stroke:${INK};stroke-opacity:.3;stroke-width:.6"/><circle cx="${cx+8}" cy="${cy+6}" r="3" style="fill:${YL}"/>`
       +leaf(-6,9,-20)+`<circle cx="${cx+10}" cy="${cy-9}" r="3.2" style="fill:${RD}"/>`;
    }else{
      p+=leaf(-6,-7,-25)+leaf(-4,-2,15)
       +`<circle cx="${cx+8}" cy="${cy-7}" r="3.6" style="fill:${RD}"/><rect x="${cx+2}" y="${cy+2}" width="11" height="4" rx="2" transform="rotate(-20 ${cx+7} ${cy+4})" style="fill:${OR}"/>`
       +bean(-10,7)+bean(-6,10)+bean(-12,3)+bean(-2,8);
      if(kind===2)p+=`<rect x="${cx+4}" y="${cy+8}" width="6" height="5" rx="1" style="fill:#e8d9a8;stroke:${INK};stroke-opacity:.3;stroke-width:.6"/><rect x="${cx+10}" y="${cy+5}" width="5" height="5" rx="1" style="fill:#e8d9a8;stroke:${INK};stroke-opacity:.3;stroke-width:.6"/>`;
    }
    return p;
  };
  const SH=[mx("#3a93d6",65),mx("#8a6bc0",60),mx("#d6794a",70)];
  CX.forEach((c,i)=>{o+=person(c-28,SH[i],i===2)+plate(c+27,ya+22+101,i)});
  o+=`<path class="fl" d="M${14} ${ya+148}H366" style="stroke-opacity:.35"/>`;
  const GL=[["vegana, scelta","in autonomia"],["onnivora","abituale"],["vegana + forza","(manubrio, elastico)"]];
  CX.forEach((c,i)=>{o+=FT.box(c-56,ya+156,112,50,NAME[i],GL[i],K[i])});
  y+=212+10;

  /* ================= (b) sezione della coscia ================= */
  const yb=y;
  o+=frame(yb,268)+head(yb,"b","Sezione della coscia: il muscolo");
  const cy=yb+86,VOL=["−0,61 L","−0,01 L","−0,35 L"];
  CX.forEach((c,i)=>{
    const m=MR[i];
    o+=`<g transform="translate(0,${cy})">`;
    o+=`<circle cx="${c}" cy="0" r="46" style="fill:${mx(A,45)};stroke:${mx(A,75,INK)};stroke-width:1.4"/>`
     +`<circle cx="${c}" cy="0" r="43" style="fill:url(#pv-fat);stroke:${mx(A,45,INK)};stroke-opacity:.5;stroke-width:.8"/>`
     +`<circle cx="${c}" cy="0" r="38" style="fill:url(#pv-lost);stroke:${VT};stroke-opacity:.6;stroke-width:.9;stroke-dasharray:3 2"/>`;
    o+=`<g clip-path="url(#pv-c${i})">`
     +`<rect x="${c-40}" y="-40" width="80" height="45" style="fill:url(#pv-q)"/><rect x="${c-40}" y="5" width="80" height="36" style="fill:url(#pv-h)"/>`
     +`<path d="M${c-40} 5C${c-20} 1 ${c+20} 9 ${c+40} 5" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:1.2"/>`
     +`<path d="M${c-14} -38L${c-9} -9M${c+14} -38L${c+9} -9M${c-34} -14L${c-14} -4M${c+34} -14L${c+14} -4" style="fill:none;stroke:${INK};stroke-opacity:.32;stroke-width:.9"/>`
     +`<path d="M${c-4} 22L${c-4} 38M${c+9} 20L${c+9} 36M${c-20} 18L${c-22} 32M${c+22} 17L${c+24} 30" style="fill:none;stroke:${INK};stroke-opacity:.3;stroke-width:.9"/>`
     +`</g>`;
    o+=`<circle cx="${c}" cy="0" r="${m}" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:1.1">`+(i!==1?`<animate attributeName="r" values="38;${m};${m};38" keyTimes="0;.35;.9;1" dur="7s"${R}/>`:"")+`</circle>`;
    /* femore */
    o+=`<circle cx="${c}" cy="2" r="10" style="fill:var(--paper);stroke:${INK};stroke-width:1.4"/><circle cx="${c}" cy="2" r="5" style="fill:${mx(A,60)};stroke:${INK};stroke-opacity:.5;stroke-width:.8"/>`;
    o+=`</g>`;
    o+=tx(c,cy+66,NAME[i],{a:"middle",b:1});
    o+=tx(c,cy+84,VOL[i],{a:"middle",b:1,fs:15});
    o+=tx(c,cy+98,"volume muscolare",{a:"middle",s:1});
  });
  /* legenda */
  const ly=cy+118,sw=(x,yy,f,s)=>`<rect x="${x}" y="${yy-9}" width="11" height="11" rx="2" style="fill:${f};stroke:${INK};stroke-opacity:.5;stroke-width:.8"/>`;
  const LG=[["cute",mx(A,45)],["grasso sottocutaneo",mx(A,34)],["femore","var(--paper)"],["quadricipite","url(#pv-q)"],["ischiocrurali","url(#pv-h)"],["tratteggio: muscolo in meno","url(#pv-lost)"]];
  const lx=[[14,0],[78,0],[205,0],[14,1],[110,1],[205,1]];
  LG.forEach((g,k)=>{const[x,r]=lx[k];o+=sw(x,ly+r*16,g[1])+tx(x+16,ly+r*16,g[0],{s:1})});
  o+=tx(190,ly+44,"Schema, non in scala (alto: davanti; basso: dietro)",{a:"middle",s:1,b:1});
  y+=268+10;

  /* ================= (c) misure ================= */
  const yc=y;
  o+=frame(yc,384)+head(yc,"c","Che cosa è cambiato");
  const bars=(y0,title,rows,zero,sc,dir,lab)=>{
    let p=tx(16,y0,title,{b:1});
    p+=`<path class="fl" d="M${zero} ${y0+8}V${y0+8+rows.length*24}"/>`;
    rows.forEach((r,k)=>{
      const yy=y0+16+k*24,w=Math.max(r.v*sc,0);
      p+=tx(14,yy+14,r.n,{s:1,b:r.n.startsWith("OMNI")||r.n.startsWith("VEG")});
      if(w>0){
        const x=dir<0?zero-w:zero,x0=dir<0?zero:zero;
        p+=`<rect class="fbx k-${r.k}" x="${x}" y="${yy}" width="${w}" height="18" rx="1"><animate attributeName="width" values="0;${w};${w};0" keyTimes="0;.35;.9;1" dur="7s"${R}/>`
         +(dir<0?`<animate attributeName="x" values="${zero};${x};${x};${zero}" keyTimes="0;.35;.9;1" dur="7s"${R}/>`:"")+`</rect>`;
      }
      p+=tx(dir<0?zero+8:zero+w+7,yy+14,r.l,{b:1});
    });
    return p;
  };
  let y0=yc+48;
  o+=bars(y0,"Massa magra appendicolare, variazione",[
    {n:"VEG",v:1.15,k:"warn",l:"−1,15 kg"},{n:"OMNI",v:0.05,k:"info",l:"+0,05 kg"},{n:"VEG-RE",v:0.62,k:"ok",l:"−0,62 kg"}],175,75,-1);
  /* OMNI è positiva: barra a destra */
  o=o.replace(/<rect class="fbx k-info" x="\d+(\.\d+)?" y="(\d+)" width="3\.75"[\s\S]*?<\/rect>/,(m,a,yy)=>`<rect x="175" y="${yy}" width="4" height="18" style="fill:var(--ink);fill-opacity:.55"/>`);
  y0+=3*24+36;
  o+=bars(y0,"Proteine assunte, variazione (g/die)",[
    {n:"VEG sett. 1",v:27.7,k:"warn",l:"−27,7"},{n:"VEG sett. 12",v:19.3,k:"warn",l:"−19,3"},{n:"OMNI",v:0,k:"info",l:"invariate"}],175,80/27.7,-1);
  y0+=3*24+36;
  o+=bars(y0,"Sintesi proteica muscolare, primi 10 giorni",[
    {n:"VEG",v:1.09,k:"warn",l:"1,09 %/die"},{n:"OMNI",v:1.27,k:"info",l:"1,27 %/die"},{n:"VEG-RE",v:1.24,k:"ok",l:"1,24 %/die"}],92,150,1);
  o+=tx(190,yc+374,"Barre dallo zero; il segno meno indica la perdita.",{a:"middle",s:1});
  y+=384+10;

  /* ================= (d) limiti ================= */
  const yd=y;
  o+=frame(yd,150)+head(yd,"d","Come leggere i risultati");
  o+=FT.box(18,yd+34,344,58,["Perdita di muscolo e calo di proteine vanno insieme","(lo studio non separa le cause)"],"L'allenamento riduce la perdita, non la elimina","info");
  o+=FT.box(18,yd+98,344,44,["Dieta vegana scelta in autonomia:"],"non vale per diete vegetali ben pianificate","warn");
  const H=yd+150+8;
  const label="Tavola su 72 anziani, 12 settimane: tre gruppi, VEG dieta vegana scelta in autonomia, OMNI onnivora abituale, VEG-RE vegana con allenamento di forza. Sezione della coscia, schema non in scala: volume muscolare VEG meno 0,61 litri, OMNI meno 0,01, VEG-RE meno 0,35. Massa magra appendicolare VEG meno 1,15 kg, OMNI più 0,05, VEG-RE meno 0,62. Proteine assunte VEG meno 27,7 g al giorno alla prima settimana e meno 19,3 alla dodicesima, OMNI invariate. Sintesi proteica muscolare nei primi 10 giorni: VEG 1,09 percento al giorno, OMNI 1,27, VEG-RE 1,24. Perdita di muscolo e calo di proteine vanno insieme, lo studio non separa le cause; l'allenamento riduce la perdita ma non la elimina.";
  return `<svg viewBox="0 0 380 ${H}" role="img" aria-label="${E(label)}">${o}</svg>`;
 })()},
{id:"fig-marcatori-tumorali",wide:1,t:"Marcatori tumorali: quale sostanza, per quale tumore",c:"Tavola illustrata sui marcatori tumorali (disegno originale; il video è solo spunto, non fonte). (a) Un busto con gli organi: a turno si accende l'organo con il suo marcatore. PSA prostata; CA-125 ovaio; CA 19-9 pancreas (adenocarcinoma); CA 15-3 mammella; CEA colon-retto, ma anche polmone, mammella, stomaco, pancreas; AFP carcinoma epatocellulare e tumori germinali; β-hCG mola idatiforme, coriocarcinoma, tumori germinali; calcitonina carcinoma midollare della tiroide; S-100 melanoma (nel sangue) e, sul tessuto, schwannoma e istiocitosi a cellule di Langerhans; ALP ossa e malattia di Paget (non specifico); VMA e HVA nelle urine neuroblastoma (bambini); LDH non specifico. Prostata, utero e ovaie, tiroide e osso sono ingranditi nei cerchi. (b) Da soli non fanno diagnosi: la curva è solo un andamento indicativo, senza valori. (c) Per l'infermiere: prelievo con la richiesta giusta, stesso laboratorio nei controlli, spiegare che un valore alto non vuol dire tumore.",enc:["marcatori-tumorali"],gl:["Marcatore tumorale"],st:/marcator[ei] tumoral|PSA|CA 19-9|CA-125|CEA|AFP/i,svg:(()=>{
  const E=FT.e,R=" repeatCount=\"indefinite\"";
  const S="var(--scrub)",A="var(--amber)",V="var(--vital)",INK="var(--ink)",CD="#3a93d6",GR="var(--ok)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const RB=`color-mix(in srgb,${V} 62%,${A})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?13:15),fs=o.fs||(o.s?11:12.5);
    return `<text class="ft${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.s?";fill:color-mix(in srgb,var(--muted) 70%,var(--ink))":""}${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const mir=s=>`<g transform="translate(380,0) scale(-1,1)">${s}</g>`;
  const N=11,DUR=20;
  const an=i=>{const s=i/N,e=(i+1)/N,f=n=>n.toFixed(4);return `<animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${f(s)};${f(s+.012)};${f(e-.012)};${f(e)};1" dur="${DUR}s"${R}/>`;};
  const HL=`fill:${S};fill-opacity:.3;stroke:${S};stroke-width:2.2;stroke-linejoin:round;stroke-linecap:round`;
  const HLL=`fill:none;stroke:${S};stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round`;
  const ST=(c,p=70,w=1)=>`fill:none;stroke:${mx(c,p,INK)};stroke-width:${w};stroke-linejoin:round`;
  let o="";
  /* ---------- definizioni ---------- */
  const lg=(id,x2,y2,stops)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map((s,i)=>`<stop offset="${s[0]}" style="stop-color:${s[1]}"/>`).join("")}</linearGradient>`;
  const rg=(id,stops,cx=".4",cy=".35",r=".75")=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(s=>`<stop offset="${s[0]}" style="stop-color:${s[1]}"/>`).join("")}</radialGradient>`;
  o+=`<defs>`
   +`<filter id="mt-sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="2.2" stdDeviation="2.6" flood-color="#000" flood-opacity=".17"/></filter>`
   +`<filter id="mt-sh3" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="1.4" stdDeviation="1.3" flood-color="#000" flood-opacity=".24"/></filter><filter id="mt-sh2" x="-30%" y="-30%" width="160%" height="170%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.3" flood-color="#000" flood-opacity=".22"/></filter>`
   +rg("mt-bg",[[0,mx(S,3)],[1,mx(S,11)]],".5",".35",".85")
   +lg("mt-skin",1,0,[[0,mx(A,26)],[.28,mx(A,13)],[.5,mx(A,8)],[.72,mx(A,13)],[1,mx(A,26)]])
   +`<linearGradient id="mt-rib" gradientUnits="userSpaceOnUse" x1="108" y1="0" x2="272" y2="0"><stop offset="0" style="stop-color:${INK};stop-opacity:0"/><stop offset=".25" style="stop-color:${INK};stop-opacity:.26"/><stop offset=".5" style="stop-color:${INK};stop-opacity:.3"/><stop offset=".75" style="stop-color:${INK};stop-opacity:.26"/><stop offset="1" style="stop-color:${INK};stop-opacity:0"/></linearGradient>`
   +`<linearGradient id="mt-fg" x1="0" y1="0" x2="0" y2="1"><stop offset=".03" stop-color="#000"/><stop offset=".13" stop-color="#fff"/><stop offset=".82" stop-color="#fff"/><stop offset=".95" stop-color="#000"/></linearGradient>`
   +`<mask id="mt-mk" maskUnits="userSpaceOnUse" x="0" y="30" width="380" height="450"><rect x="0" y="30" width="380" height="440" fill="url(#mt-fg)"/></mask>`
   +rg("mt-lung",[[0,mx(CD,12)],[.6,mx(V,16)],[1,mx(V,32)]],".35",".3",".8")
   +lg("mt-liver",1,1,[[0,mx(RB,50)],[1,mx(RB,76,INK)]])
   +lg("mt-stom",1,1,[[0,mx(V,34)],[1,mx(V,56,INK)]])
   +lg("mt-panc",0,1,[[0,mx(A,58)],[1,mx(A,40)]])
   +lg("mt-kid",1,0,[[0,mx(V,68,INK)],[1,mx(V,44)]])
   +lg("mt-adr",1,1,[[0,mx(A,80)],[1,mx(A,56)]])
   +lg("mt-thy",0,1,[[0,mx(V,60)],[1,mx(V,78,INK)]])
   +lg("mt-blad",0,1,[[0,mx(CD,28)],[1,mx(CD,48)]])
   +lg("mt-prost",0,1,[[0,mx(A,60)],[1,mx(RB,52)]])
   +lg("mt-utr",0,1,[[0,mx(V,40)],[1,mx(V,62,INK)]])
   +rg("mt-brs",[[0,mx(A,6)],[1,mx(A,30)]],".45",".35",".75")
   +rg("mt-ins",[[0,mx(S,2)],[1,mx(S,13)]],".5",".4",".8")
   +`<pattern id="mt-trab" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><path d="M0 0L7 7M7 0L0 7" style="stroke:${INK};stroke-opacity:.32;stroke-width:.9"/></pattern>`
   +`<clipPath id="mt-cl1"><circle cx="0" cy="0" r="42"/></clipPath>`
   +`<clipPath id="mt-cl2"><circle cx="0" cy="0" r="60"/></clipPath>`
   +`<clipPath id="mt-cv" clipPathUnits="userSpaceOnUse"><rect x="40" y="0" width="330" height="3000"><animate attributeName="width" values="0;0;330;330" keyTimes="0;.05;.45;1" dur="12s"${R}/></rect></clipPath>`
   +`</defs>`;
  /* ====================== (a) ====================== */
  const PH=730;
  o+=`<rect x="4" y="6" width="372" height="${PH}" rx="18" style="fill:url(#mt-bg);stroke:${mx(INK,16)};stroke-width:1"/>`;
  o+=`<circle cx="24" cy="26" r="10" style="fill:${mx(S,14)};stroke:${S};stroke-width:1.2"/>`+tx(24,30.5,"a",{a:"middle",b:1,s:1,st:"fill:var(--ink)"})+tx(40,30.5,"Quale sostanza, per quale organo",{b:1});
  /* ---- busto ---- */
  const segs=[[[21,52],[22,64],[24,76]],[[34,84],[58,86],[80,92]],[[88,94],[94,102],[95,114]],[[96,128],[90,138],[86,150]],[[82,162],[81,178],[80,196]],[[80,216],[78,238],[77,258]],[[76,278],[74,296],[75,320]],[[76,344],[82,362],[84,384]],[[86,404],[84,430],[82,450]],[[82,458],[82,462],[82,466]]];
  const P0=[21,40],X=190,f1=n=>+n.toFixed(1);
  let tp=`M${X+P0[0]} ${P0[1]}`;const nodes=[P0];
  segs.forEach(s=>{tp+=`C${X+s[0][0]} ${s[0][1]} ${X+s[1][0]} ${s[1][1]} ${X+s[2][0]} ${s[2][1]}`;nodes.push(s[2]);});
  tp+=`L${X-82} 466`;
  for(let i=segs.length-1;i>=0;i--){const s=segs[i],t=nodes[i];tp+=`C${X-s[1][0]} ${s[1][1]} ${X-s[0][0]} ${s[0][1]} ${X-t[0]} ${t[1]}`;}
  tp+="Z";
  /* pelvi, ossa (dietro) */
  const pelv=`<path d="M257 352C268 378 264 410 244 430C230 442 214 448 198 451" style="fill:none;stroke:${INK};stroke-opacity:.12;stroke-width:9;stroke-linecap:round"/>`;
  let g=pelv+mir(pelv),gW;
  g+=`<path d="${tp}" style="fill:url(#mt-skin);stroke:${mx(A,66,INK)};stroke-opacity:.8;stroke-width:1.3;stroke-linejoin:round"/>`;
  /* muscoli del collo e trapezio */
  const neckm=`<path d="M174 46C176 66 184 84 190 98" style="${ST(INK,100,1)};stroke-opacity:.28;stroke-linecap:round"/><path d="M168 82C150 86 128 90 100 100" style="${ST(INK,100,1)};stroke-opacity:.18;stroke-linecap:round"/>`;
  g+=neckm+mir(neckm);
  gW=g;g="";
  /* trachea e bronchi */
  gW+=`<rect x="184" y="46" width="12" height="62" rx="3" style="fill:${mx(CD,16)};stroke:${mx(CD,60,INK)};stroke-opacity:.8;stroke-width:1"/>`;
  gW+=`<path d="${[52,58,64,70,76,82,88,94,100].map(y=>`M184 ${y}H196`).join("")}" style="stroke:${INK};stroke-opacity:.22;stroke-width:.8"/>`;
  const bron=`<path d="M190 108C182 116 172 122 160 134M180 116C174 126 170 140 168 156M170 128C158 130 146 140 140 156M162 150C152 156 144 170 140 190" style="fill:none;stroke:${mx(CD,50,INK)};stroke-opacity:.5;stroke-width:1.6;stroke-linecap:round"/>`;
  /* polmoni */
  const lungR=`<path d="M180 112C170 104 148 104 136 124C126 144 121 180 125 208C127 226 142 237 162 237C174 237 181 233 181 227L181 150C181 134 184 122 180 112Z" style="fill:url(#mt-lung);fill-opacity:.9;stroke:${mx(V,50,INK)};stroke-opacity:.7;stroke-width:1.1;stroke-linejoin:round"/>`
   +`<path d="M124 161C146 165 164 161 181 154M127 207C148 200 168 186 181 169" style="fill:none;stroke:${mx(V,55,INK)};stroke-opacity:.55;stroke-width:1.1;stroke-linecap:round"/>`;
  const lungL=`<path d="M200 112C210 104 232 104 244 124C254 146 259 182 255 208C253 226 238 237 218 237C206 237 199 233 199 227C201 214 214 206 211 194C205 178 203 164 203 150C203 134 199 124 200 112Z" style="fill:url(#mt-lung);fill-opacity:.9;stroke:${mx(V,50,INK)};stroke-opacity:.7;stroke-width:1.1;stroke-linejoin:round"/>`
   +`<path d="M256 198C238 194 218 180 206 162" style="fill:none;stroke:${mx(V,55,INK)};stroke-opacity:.55;stroke-width:1.1;stroke-linecap:round"/>`;
  g+=lungR+lungL+bron+mir(bron);
  /* scheletro del torace */
  const rib=(y,ex,ey)=>`<path d="M196 ${y}C${190+ex*.5} ${y-7} ${190+ex*.9} ${y-3} ${190+ex} ${y+ey}" style="fill:none;stroke:url(#mt-rib);stroke-width:2.6;stroke-linecap:round"/>`;
  const rd=[[112,50,14],[126,62,17],[140,70,20],[154,74,22],[168,72,24],[182,66,24],[196,56,22]];
  const ribs=rd.map(r=>rib(...r)).join("");
  const ribsL=rd.map(r=>`<path d="M184 ${r[0]}C${190-r[1]*.5} ${r[0]-7} ${190-r[1]*.9} ${r[0]-3} ${190-r[1]} ${r[0]+r[2]}" style="fill:none;stroke:url(#mt-rib);stroke-width:2.6;stroke-linecap:round"/>`).join("");
  g+=ribs+ribsL;
  const clav=`<path d="M186 104C172 107 156 96 134 98C122 99 112 102 106 107" style="fill:none;stroke:${INK};stroke-opacity:.3;stroke-width:6.2;stroke-linecap:round"/><path d="M186 104C172 107 156 96 134 98C122 99 112 102 106 107" style="fill:none;stroke:${mx(A,26)};stroke-width:4;stroke-linecap:round"/>`;
  g+=clav+mir(clav);
  g+=`<rect x="185" y="104" width="10" height="84" rx="5" style="fill:${mx(A,24)};stroke:${INK};stroke-opacity:.32;stroke-width:1"/><path d="M186 124H194M186 146H194M186 168H194" style="stroke:${INK};stroke-opacity:.2;stroke-width:1"/>`;
  /* mammelle */
  const brs=(s)=>`<ellipse cx="144" cy="210" rx="19" ry="16" ${s}/>`;
  const brsAll=s=>brs(s)+`<ellipse cx="236" cy="210" rx="19" ry="16" ${s}/>`;
  const brsDet=`<path d="M126 214C130 226 158 228 162 214" style="${ST(A,60,1)};stroke-opacity:.6"/><circle cx="144" cy="214" r="2" style="fill:${mx(V,40,INK)};fill-opacity:.7"/>`;
  g+=brsAll(`style="fill:url(#mt-brs);fill-opacity:.8;stroke:${mx(A,60,INK)};stroke-opacity:.5;stroke-width:1"`)+brsDet+mir(brsDet);
  /* reni, pancreas, fegato, stomaco, surreni */
  const kidL=(s)=>`<path d="M156 292C145 292 140 308 142 324C144 340 153 349 160 343C165 339 158 330 160 318C162 306 167 294 156 292Z" ${s}/>`;
  g+=kidL(`style="fill:url(#mt-kid);stroke:${mx(V,60,INK)};stroke-width:1"`)+mir(kidL(`style="fill:url(#mt-kid);stroke:${mx(V,60,INK)};stroke-width:1"`));
  g+=`<path d="M146 308C151 306 156 310 158 316M146 326C151 324 154 328 156 333" style="fill:none;stroke:#fff;stroke-opacity:.25;stroke-width:1.2;stroke-linecap:round"/>`+mir(`<path d="M147 300C152 298 158 302 160 308M147 318C152 316 156 320 158 324" style="fill:none;stroke:#fff;stroke-opacity:.25;stroke-width:1.2;stroke-linecap:round"/>`);
  const panc=(s)=>`<path d="M168 302C172 296 184 300 188 306C200 312 214 310 228 298C238 290 248 280 256 274C262 272 264 278 258 286C250 298 238 312 220 318C204 322 190 320 182 316C172 314 164 308 168 302Z" ${s}/>`;
  g+=panc(`style="fill:url(#mt-panc);stroke:${mx(A,56,INK)};stroke-width:1;stroke-linejoin:round"`);
  g+=`<path d="M180 310C198 316 216 312 234 300" style="fill:none;stroke:${mx(A,70,INK)};stroke-opacity:.5;stroke-width:1.1;stroke-dasharray:1.5 2.5"/>`;
  const liver=(s)=>`<path d="M122 238C124 228 150 223 176 225C192 226 202 229 204 237C205 247 194 254 184 258C176 262 172 272 160 276C146 280 130 272 124 258C121 250 121 244 122 238Z" ${s}/>`;
  g+=liver(`style="fill:url(#mt-liver);stroke:${mx(RB,60,INK)};stroke-width:1.1;stroke-linejoin:round"`);
  g+=`<path d="M177 226C180 238 182 250 184 258M140 232C134 244 134 258 140 270M158 230C154 244 156 258 160 274" style="fill:none;stroke:${mx(RB,70,INK)};stroke-opacity:.5;stroke-width:1.1;stroke-linecap:round"/>`;
  g+=`<path d="M168 262C172 262 176 268 174 276C172 280 166 278 166 272Z" style="fill:${mx(GR,26)};stroke:${mx(GR,50,INK)};stroke-width:.9"/>`;
  const stom=(s)=>`<path d="M198 236C200 226 226 224 238 236C252 250 260 270 250 286C242 298 222 302 208 296C198 292 190 296 182 292L182 284C192 284 198 278 199 268C200 256 196 246 198 236Z" ${s}/>`;
  g+=stom(`style="fill:url(#mt-stom);stroke:${mx(V,60,INK)};stroke-width:1.1;stroke-linejoin:round"`);
  g+=`<path d="M208 244C218 238 234 242 242 254M210 262C220 258 236 262 244 272" style="fill:none;stroke:#fff;stroke-opacity:.25;stroke-width:1.2;stroke-linecap:round"/>`;
  const adr=(s)=>`<path d="M154 292L162 283L168 292L160 297Z" ${s}/>`;
  const adrBase=`style="fill:url(#mt-adr);stroke:${mx(A,70,INK)};stroke-width:.9;stroke-linejoin:round"`;
  g+=adr(adrBase)+mir(adr(adrBase));
  /* intestino tenue (appena accennato) */
  const si=(y,p)=>`M154 ${y}C162 ${y-8} 170 ${y+8} 178 ${y}S194 ${y-8+p} 202 ${y}S218 ${y+8-p} 226 ${y}`;
  g+=`<g style="fill:none;stroke:${mx(V,40,INK)};stroke-opacity:.2;stroke-width:5;stroke-linecap:round"><path d="${si(374,0)}"/><path d="${si(385,2)}"/><path d="${si(396,-2)}"/></g>`;
  /* colon a cornice */
  const colD="M128 412L128 352C128 338 142 334 152 342C168 356 212 356 228 342C238 334 252 338 252 352L252 394C252 406 238 412 230 405C220 396 206 400 202 410L194 421";
  const colW=(w,st)=>`<path d="${colD}" style="fill:none;${st};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  g+=colW(15.6,`stroke:${mx(V,56,INK)};stroke-opacity:.85`)+colW(13,`stroke:${mx(V,34)}`);
  g+=`<path d="${colD}" style="fill:none;stroke:${mx(V,62,INK)};stroke-opacity:.5;stroke-width:13;stroke-dasharray:1.3 7.2"/>`;
  g+=`<path d="M127 408L127 354" style="fill:none;stroke:#fff;stroke-opacity:.35;stroke-width:2.4;stroke-linecap:round"/>`;
  g+=`<path d="M130 412C132 424 140 424 142 418" style="fill:none;stroke:${mx(V,56,INK)};stroke-width:3.2;stroke-linecap:round"/>`;
  /* vescica */
  const blad=(s)=>`<path d="M176 428C176 418 204 418 204 428C206 440 199 448 190 448C181 448 174 440 176 428Z" ${s}/>`;
  g+=blad(`style="fill:url(#mt-blad);stroke:${mx(CD,70,INK)};stroke-width:1"`);
  /* tiroide */
  const thy=(s)=>`<path d="M187 87C182 80 171 82 169 90C167 98 173 105 181 103C185 101 187 95 187 87Z" ${s}/><path d="M193 87C198 80 209 82 211 90C213 98 207 105 199 103C195 101 193 95 193 87Z" ${s}/><rect x="186" y="93" width="8" height="5" rx="2" ${s}/>`;
  g+=thy(`style="fill:url(#mt-thy);stroke:${mx(V,60,INK)};stroke-width:.9"`);
  /* neo (melanoma) */
  g+=`<circle cx="260" cy="182" r="5.2" style="fill:${mx(A,40)};stroke:${mx(A,60,INK)};stroke-opacity:.5;stroke-width:.8"/><circle cx="260" cy="182" r="2.8" style="fill:${mx(INK,70)}"/>`;
  o+=`<g mask="url(#mt-mk)">${gW}</g><g filter="url(#mt-sh3)">${g}</g>`;

  /* ---- ingrandimenti ---- */
  const inset=(cx,cy,r,clipId,content)=>
    `<circle cx="${cx}" cy="${cy}" r="${r+3}" style="fill:var(--paper)" filter="url(#mt-sh)"/>`
    +`<g transform="translate(${cx},${cy})"><circle r="${r}" style="fill:url(#mt-ins)"/><g clip-path="url(#${clipId})">${content}</g></g>`
    +`<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:none;stroke:${mx(INK,38)};stroke-width:1.2"/>`;
  /* tiroide */
  const thyIn=(s,s2)=>`<path d="M-6 6C-9 -8 -20 -26 -29 -14C-35 0 -28 24 -15 29C-8 30 -6 22 -6 6Z" ${s}/><path d="M6 6C9 -8 20 -26 29 -14C35 0 28 24 15 29C8 30 6 22 6 6Z" ${s}/><path d="M-7 4C-3 10 3 10 7 4L7 13C3 18 -3 18 -7 13Z" ${s}/>`;
  const thyBase=`style="fill:url(#mt-thy);stroke:${mx(V,62,INK)};stroke-width:1.2;stroke-linejoin:round"`;
  const thyInC=`<rect x="-9" y="-44" width="18" height="88" rx="4" style="fill:${mx(CD,16)};stroke:${mx(CD,60,INK)};stroke-opacity:.8;stroke-width:1"/>`
   +`<path d="${[-36,-27,-18,-9,0,9,18,27,36].map(y=>`M-9 ${y}H9`).join("")}" style="stroke:${INK};stroke-opacity:.24;stroke-width:.9"/>`
   +thyIn(thyBase)+`<path d="M-20 -12C-24 -2 -22 12 -18 20M20 -12C24 -2 22 12 18 20" style="fill:none;stroke:#fff;stroke-opacity:.3;stroke-width:1.6;stroke-linecap:round"/>`;
  o+=inset(328,76,42,"mt-cl1",thyInC+tx(0,3,"tiroide",{a:"middle",s:1,h:1,b:1,st:"fill:var(--ink)"})+tx(0,-28,"trachea",{a:"middle",s:1,h:1,st:"fill:var(--ink)"}));
  /* osso */
  const boneC=`<g transform="rotate(-34)"><rect x="-62" y="-19" width="124" height="38" rx="15" style="fill:${mx(A,24)};stroke:${mx(INK,55)};stroke-width:1.2"/><rect x="-58" y="-12" width="116" height="24" rx="10" style="fill:${mx(V,14)};stroke:${mx(INK,30)};stroke-width:.8"/><rect x="-58" y="-12" width="116" height="24" rx="10" style="fill:url(#mt-trab)"/><path d="M-50 -16H50" style="stroke:#fff;stroke-opacity:.45;stroke-width:1.6;stroke-linecap:round"/></g>`;
  o+=inset(52,76,42,"mt-cl1",boneC+tx(0,33,"osso",{a:"middle",s:1,h:1,st:"fill:var(--ink)"}));
  /* prostata */
  const prC=`<path d="M-31 -62L-31 -34C-31 -22 -17 -18 -6 -18H6C17 -18 31 -22 31 -34L31 -62Z" style="fill:url(#mt-blad);stroke:${mx(CD,70,INK)};stroke-width:1.1"/>`
   +`<path d="M-46 -26C-36 -10 -22 -10 -8 -14M46 -26C36 -10 22 -10 8 -14" style="fill:none;stroke:${mx(A,55,INK)};stroke-opacity:.8;stroke-width:3.4;stroke-linecap:round"/>`
   +`<path d="M-27 -15C-31 6 -21 28 0 30C21 28 31 6 27 -15C14 -22 -14 -22 -27 -15Z" style="fill:url(#mt-prost);stroke:${mx(RB,60,INK)};stroke-width:1.2;stroke-linejoin:round"/>`
   +`<path d="M-16 -4C-10 4 -8 14 -10 22M16 -4C10 4 8 14 10 22" style="fill:none;stroke:#fff;stroke-opacity:.28;stroke-width:1.2;stroke-linecap:round"/>`
   +`<path d="M0 -20V64" style="fill:none;stroke:${mx(CD,60,INK)};stroke-width:7;stroke-linecap:round"/><path d="M0 -18V62" style="fill:none;stroke:${mx(CD,18)};stroke-width:3.4;stroke-linecap:round"/>`;
  const prLab=tx(0,-42,"vescica",{a:"middle",s:1,h:1,st:"fill:var(--ink)"})+tx(0,8,"prostata",{a:"middle",s:1,h:1,b:1,st:"fill:var(--ink)"})+tx(9,38,"uretra",{s:1,h:1,st:"fill:var(--ink)"});
  o+=inset(94,566,60,"mt-cl2",prC+prLab);
  /* utero */
  const utC=(()=>{
    const side=`<path d="M-17 -26C-28 -36 -38 -34 -46 -24" style="fill:none;stroke:${mx(V,62,INK)};stroke-width:5.2;stroke-linecap:round"/><path d="M-17 -26C-28 -36 -38 -34 -46 -24" style="fill:none;stroke:${mx(V,28)};stroke-width:2.6;stroke-linecap:round"/>`
      +`<path d="M-48 -26C-53 -24 -54 -18 -52 -15M-48 -26C-51 -30 -55 -29 -56 -25" style="fill:none;stroke:${mx(V,62,INK)};stroke-width:1.6;stroke-linecap:round"/>`
      +`<ellipse cx="-42" cy="-4" rx="10" ry="7.5" transform="rotate(-24 -42 -4)" style="fill:${mx(A,46)};stroke:${mx(A,70,INK)};stroke-width:1.1"/><circle cx="-45" cy="-5" r="2" style="fill:#fff;fill-opacity:.7"/><circle cx="-38" cy="-1" r="1.6" style="fill:#fff;fill-opacity:.6"/>`
      +`<path d="M-14 -18C-24 -8 -34 -6 -34 -6" style="fill:none;stroke:${mx(INK,50)};stroke-opacity:.5;stroke-width:1;stroke-dasharray:2 2"/>`;
    return side+mir2(side)
      +`<rect x="-8" y="30" width="16" height="36" style="fill:${mx(V,22)};stroke:${mx(V,60,INK)};stroke-width:1"/>`
      +`<path d="M0 -36C-17 -36 -24 -26 -22 -10C-20 6 -14 18 -11 28L-9 38L9 38L11 28C14 18 20 6 22 -10C24 -26 17 -36 0 -36Z" style="fill:url(#mt-utr);stroke:${mx(V,62,INK)};stroke-width:1.2;stroke-linejoin:round"/>`
      +`<path d="M-11 -22L11 -22L0 14Z" style="fill:${mx(V,12)};stroke:${mx(V,60,INK)};stroke-opacity:.6;stroke-width:.9;stroke-linejoin:round"/>`
      +`<path d="M-17 -26C-14 -16 -12 0 -8 22" style="fill:none;stroke:#fff;stroke-opacity:.28;stroke-width:1.4;stroke-linecap:round"/>`;
    function mir2(s){return `<g transform="scale(-1,1)">${s}</g>`}
  })();
  const utLab=tx(0,2,"utero",{a:"middle",s:1,h:1,b:1,st:"fill:var(--ink)"})+tx(-42,17,"ovaio",{a:"middle",s:1,h:1,st:"fill:var(--ink)"})+tx(42,17,"ovaio",{a:"middle",s:1,h:1,st:"fill:var(--ink)"});
  o+=inset(280,566,60,"mt-cl2",utC+utLab);
  /* collegamento bacino -> ingrandimenti */
  o+=`<ellipse cx="190" cy="438" rx="26" ry="15" style="fill:none;stroke:${mx(INK,55)};stroke-width:1.1;stroke-dasharray:3 3"/>`;
  const ldP=(d,x,y)=>`<path d="${d}" style="fill:none;stroke:${mx(INK,50)};stroke-width:1"/><circle cx="${x}" cy="${y}" r="2" style="fill:${mx(INK,70)}"/>`;
  o+=ldP("M166 445C140 466 118 478 108 507",166,445)+ldP("M214 445C238 466 256 478 266 507",214,445);
  /* tag */
  /* ---- pillole ---- */
  const PW=86,PHt=32;
  const pill=(x,y,name,sub,k)=>`<rect x="${x}" y="${y}" width="${PW}" height="${PHt}" rx="16" style="fill:var(--paper);stroke:${mx(INK,26)};stroke-width:1" filter="url(#mt-sh2)"/>`
    +tx(x+PW/2,y+14.5,name,{a:"middle",b:1,fs:12.5})+tx(x+PW/2,y+27,sub,{a:"middle",s:1});
  const pillHL=(x,y)=>`<rect x="${x}" y="${y}" width="${PW}" height="${PHt}" rx="16" style="fill:${mx(S,16)};stroke:${S};stroke-width:2"/>`;
  const lead=(d,x,y)=>`<path d="${d}" style="fill:none;stroke:${mx(INK,50)};stroke-width:1"/><circle cx="${x}" cy="${y}" r="2.1" style="fill:${mx(INK,72)}"/>`;
  const leadHL=d=>`<path d="${d}" style="${HLL};stroke-width:1.8"/>`;
  /* definizione dei marcatori */
  const M=[
   {n:"Calcitonina",s:"tiroide",x:290,y:122,d:"M286 82C262 86 240 90 214 91",ex:214,ey:91,hl:()=>thy(`style="${HL}"`)+`<circle cx="328" cy="76" r="45" style="${HLL};stroke-width:3"/>`},
   {n:"ALP",s:"ossa",x:8,y:122,d:"M93 88C106 92 120 96 133 99",ex:133,ey:99,hl:()=>`<g style="fill:none;stroke:${S};stroke-width:3;stroke-linecap:round"><path d="M186 104C172 107 156 96 134 98C122 99 112 102 106 107"/>${mir(`<path d="M186 104C172 107 156 96 134 98C122 99 112 102 106 107"/>`)}</g><rect x="185" y="104" width="10" height="84" rx="5" style="${HL};stroke-width:1.6"/><g style="fill:none;stroke:${S};stroke-opacity:.55;stroke-width:1.6;stroke-linecap:round">${rd.map(r=>`<path d="M196 ${r[0]}C${190+r[1]*.5} ${r[0]-7} ${190+r[1]*.9} ${r[0]-3} ${190+r[1]} ${r[0]+r[2]}"/><path d="M184 ${r[0]}C${190-r[1]*.5} ${r[0]-7} ${190-r[1]*.9} ${r[0]-3} ${190-r[1]} ${r[0]+r[2]}"/>`).join("")}</g><circle cx="52" cy="76" r="45" style="${HLL};stroke-width:3"/>`},
   {n:"S-100",s:"pelle",x:290,y:166,d:"M290 182H267",ex:265,ey:182,hl:()=>`<circle cx="260" cy="182" r="10" style="${HL}"/>`},
   {n:"CA 15-3",s:"mammella",x:4,y:194,d:"M90 210H124",ex:125,ey:210,hl:()=>brsAll(`style="${HL}"`)},
   {n:"AFP",s:"fegato",x:4,y:240,d:"M90 256H121",ex:122,ey:256,hl:()=>liver(`style="${HL}"`)},
   {n:"CA 19-9",s:"pancreas",x:290,y:236,d:"M290 252L263 276",ex:261,ey:276,hl:()=>panc(`style="${HL}"`)},
   {n:"VMA · HVA",s:"surrene",x:4,y:286,d:"M90 302L156 291",ex:157,ey:291,hl:()=>`<circle cx="161" cy="289" r="9" style="${HL}"/><circle cx="219" cy="289" r="9" style="${HL}"/>`},
   {n:"CEA",s:"colon-retto",x:290,y:340,d:"M290 356H260",ex:259,ey:356,hl:()=>colW(17.5,`stroke:${S};stroke-opacity:.55`)},
   {n:"PSA",s:"prostata",x:50,y:634,d:null,hl:()=>`<circle cx="94" cy="566" r="63" style="${HLL};stroke-width:3.2"/>`},
   {n:"CA-125",s:"ovaio",x:190,y:634,d:null,hl:()=>`<circle cx="280" cy="566" r="63" style="${HLL};stroke-width:3.2"/><ellipse cx="236" cy="562" rx="14" ry="11" transform="rotate(-24 236 562)" style="${HL}"/><ellipse cx="324" cy="562" rx="14" ry="11" transform="rotate(24 324 562)" style="${HL}"/>`},
   {n:"β-hCG",s:"utero",x:282,y:634,d:null,hl:()=>`<circle cx="280" cy="566" r="63" style="${HLL};stroke-width:3.2"/><path d="M280 530C263 530 256 540 258 556C260 572 266 584 269 594L271 604L289 604L291 594C294 584 300 572 302 556C304 540 297 530 280 530Z" style="${HL}"/>`}
  ];
  /* strato fisso: tutte le pillole e le linee */
  M.forEach(m=>{if(m.d)o+=lead(m.d,m.ex,m.ey);});
  M.forEach(m=>{o+=pill(m.x,m.y,m.n,m.s);});
  /* strato animato: evidenza a turno */
  M.forEach((m,i)=>{o+=`<g opacity="0">${an(i)}${m.hl()}${m.d?leadHL(m.d):""}${pillHL(m.x,m.y)}${tx(m.x+PW/2,m.y+14.5,m.n,{a:"middle",b:1,fs:12.5})}${tx(m.x+PW/2,m.y+27,m.s,{a:"middle",s:1})}</g>`;});
  /* didascalie degli ingrandimenti */
  o+=tx(94,688,["Ingrandimento: prostata","e uretra sotto la vescica"],{a:"middle",s:1});
  o+=tx(280,688,["Ingrandimento: utero,","tube e ovaie"],{a:"middle",s:1});
  o+=tx(190,716,"Disegno schematico: forme e posizioni semplificate",{a:"middle",s:1,st:"font-style:italic"});

  /* ====================== oltre l'organo ====================== */
  let Y=PH+20;
  const card=(y,h,k)=>`<rect x="4" y="${y}" width="372" height="${h}" rx="16" style="fill:${k==="warn"?mx(A,9):"var(--paper)"};stroke:${k==="warn"?mx(A,46):mx(INK,18)};stroke-width:1${k==="dash"?";stroke-dasharray:5 4":""}" filter="url(#mt-sh2)"/>`;
  const badge=(y,l,t)=>`<circle cx="24" cy="${y+20}" r="10" style="fill:${mx(S,14)};stroke:${S};stroke-width:1.2"/>`+tx(24,y+24.5,l,{a:"middle",b:1,s:1,st:"fill:var(--ink)"})+tx(40,y+24.5,t,{b:1});
  const rows=[["CEA",["colon-retto; anche polmone, mammella,","stomaco, pancreas"]],["AFP",["carcinoma epatocellulare e tumori germinali"]],["β-hCG",["mola idatiforme, coriocarcinoma,","tumori germinali"]],["Calcitonina",["carcinoma midollare della tiroide"]],["CA 19-9",["adenocarcinoma del pancreas"]],["S-100",["melanoma (nel sangue); sul tessuto","schwannoma, istiocitosi a cellule di Langerhans"]],["ALP",["ossa, malattia di Paget; non specifico"]],["VMA · HVA",["nelle urine: neuroblastoma (bambini)"]]];
  const h1=44+rows.reduce((a,r)=>a+r[1].length*13+9,0)+4;
  o+=card(Y,h1);o+=badge(Y,"+","Oltre l'organo: per quali tumori");
  let ry=Y+50;
  rows.forEach(r=>{o+=tx(18,ry,r[0],{b:1,fs:12});o+=tx(98,ry,r[1],{s:1,lh:13});ry+=r[1].length*13+9;});
  Y+=h1+14;
  /* LDH a parte */
  o+=card(Y,52,"dash");
  o+=tx(18,Y+22,"LDH",{b:1,fs:13})+tx(62,Y+22,"non specifico",{b:1,fs:12});
  o+=tx(18,Y+40,"non indica un organo: va sempre letto con il quadro clinico",{s:1});
  Y+=52+16;

  /* ====================== (b) come si usano ====================== */
  const bh=236;
  o+=card(Y,bh);o+=badge(Y,"b","Come si usano");
  o+=`<rect x="16" y="${Y+40}" width="348" height="38" rx="10" style="fill:${mx(A,16)};stroke:${A};stroke-width:1.2"/>`;
  o+=`<path d="M34 ${Y+52}L42 ${Y+66}H26Z" style="fill:${A};stroke:${A};stroke-width:2;stroke-linejoin:round"/><path d="M34 ${Y+55}V${Y+60}" style="stroke:var(--paper);stroke-width:1.6;stroke-linecap:round"/>`;
  o+=tx(54,Y+55,"Da soli non fanno diagnosi",{b:1,fs:13})+tx(54,Y+70,"servono per seguire la malattia nel tempo",{s:1});
  const cy0=Y+96,base=cy0+108;
  /* assi */
  o+=`<path d="M44 ${cy0}V${base}H356" style="fill:none;stroke:${mx(INK,50)};stroke-width:1.3;stroke-linecap:round"/>`;
  o+=`<path d="M40 ${cy0+5}L44 ${cy0-1}L48 ${cy0+5}M350 ${base-4}L356 ${base}L350 ${base+4}" style="fill:none;stroke:${mx(INK,50)};stroke-width:1.3;stroke-linecap:round;stroke-linejoin:round"/>`;
  o+=tx(52,cy0+4,"livello del marcatore (indicativo)",{s:1});
  o+=tx(354,base-8,"tempo",{a:"end",s:1});
  /* fasce */
  o+=`<rect x="114" y="${cy0+14}" width="44" height="${base-cy0-14}" style="fill:${mx(S,12)}"/>`;
  o+=`<path d="M114 ${cy0+14}V${base}M158 ${cy0+14}V${base}M278 ${cy0+14}V${base}" style="stroke:${mx(INK,40)};stroke-width:1;stroke-dasharray:4 4"/>`;
  const cv=`M48 ${cy0+40}C66 ${cy0+34} 94 ${cy0+30} 112 ${cy0+34}C128 ${cy0+38} 136 ${cy0+86} 168 ${cy0+88}C204 ${cy0+90} 244 ${cy0+90} 268 ${cy0+86}C292 ${cy0+80} 310 ${cy0+50} 346 ${cy0+34}`;
  o+=`<path d="${cv}" style="fill:none;stroke:${mx(INK,12)};stroke-width:3.2;stroke-linecap:round"/>`;
  o+=`<g clip-path="url(#mt-cv)"><path d="${cv}" style="fill:none;stroke:${S};stroke-width:3.4;stroke-linecap:round"/></g>`;
  o+=`<circle cx="76" cy="${cy0+33}" r="4.5" style="fill:${A};stroke:var(--paper);stroke-width:1.5"/><circle cx="200" cy="${cy0+89}" r="4.5" style="fill:${GR};stroke:var(--paper);stroke-width:1.5"/><circle cx="342" cy="${cy0+36}" r="4.5" style="fill:${V};stroke:var(--paper);stroke-width:1.5"/>`;
  o+=tx(76,base+16,"diagnosi",{a:"middle",s:1})+tx(136,base+16,"terapia",{a:"middle",s:1})+tx(218,base+16,"controlli",{a:"middle",s:1})+tx(318,base+16,"recidiva",{a:"middle",s:1});
  Y+=bh+14;

  /* ====================== (c) per l'infermiere ====================== */
  const ch=178;
  o+=card(Y,ch);o+=badge(Y,"c","Per l'infermiere");
  const row=(y,icon,t1,t2)=>`<circle cx="42" cy="${y}" r="20" style="fill:${mx(S,12)};stroke:${mx(S,50)};stroke-width:1"/>${icon(42,y)}${tx(74,y-3,t1,{b:1,fs:12.5})}${tx(74,y+12,t2,{s:1})}`;
  const icTube=(x,y)=>`<path d="M${x-5} ${y-12}H${x+5}V${y+6}C${x+5} ${y+13} ${x-5} ${y+13} ${x-5} ${y+6}Z" style="fill:var(--paper);stroke:${mx(INK,70)};stroke-width:1.4;stroke-linejoin:round"/><path d="M${x-4.2} ${y-1}H${x+4.2}V${y+6}C${x+4.2} ${y+12} ${x-4.2} ${y+12} ${x-4.2} ${y+6}Z" style="fill:${V};fill-opacity:.75"/><path d="M${x-7} ${y-12}H${x+7}" style="stroke:${mx(INK,70)};stroke-width:2;stroke-linecap:round"/>`;
  const icLab=(x,y)=>`<path d="M${x-4} ${y-12}H${x+4}M${x-3} ${y-12}V${y-2}L${x-10} ${y+9}C${x-11} ${y+12} ${x-9} ${y+13} ${x-7} ${y+13}H${x+7}C${x+9} ${y+13} ${x+11} ${y+12} ${x+10} ${y+9}L${x+3} ${y-2}V${y-12}" style="fill:var(--paper);stroke:${mx(INK,70)};stroke-width:1.4;stroke-linejoin:round"/><path d="M${x-7} ${y+6}H${x+7}L${x+9} ${y+10}H${x-9}Z" style="fill:${S};fill-opacity:.55"/>`;
  const icTalk=(x,y)=>`<path d="M${x-11} ${y-9}H${x+11}V${y+5}H${x-1}L${x-6} ${y+11}V${y+5}H${x-11}Z" style="fill:var(--paper);stroke:${mx(INK,70)};stroke-width:1.4;stroke-linejoin:round"/><path d="M${x-6} ${y-2}H${x+6}M${x-6} ${y+2}H${x+2}" style="stroke:${mx(INK,70)};stroke-width:1.2;stroke-linecap:round"/>`;
  o+=row(Y+56,icTube,"Prelievo con la richiesta giusta","l'esame richiesto, nella provetta prevista");
  o+=row(Y+102,icLab,"Stesso laboratorio nei controlli","i valori si confrontano solo se il metodo è lo stesso");
  o+=row(Y+148,icTalk,"Spiegare: valore alto non vuol dire tumore","da soli non fanno diagnosi");
  Y+=ch+8;
  const VH=Y;
  return `<svg viewBox="0 0 380 ${VH}" role="img" aria-label="Marcatori tumorali: quale sostanza per quale tumore. (a) Un busto umano con gli organi: calcitonina alla tiroide, ALP alle ossa, S-100 alla pelle, CA 15-3 alla mammella, AFP al fegato, CA 19-9 al pancreas, VMA e HVA al surrene, CEA al colon-retto; due ingrandimenti separati mostrano la prostata (PSA) e utero, tube e ovaie (CA-125 e beta-hCG). A turno si evidenzia ogni organo con la sua etichetta. Sotto, i tumori oltre l'organo e il LDH, che non è specifico. (b) Come si usano: da soli non fanno diagnosi, servono per seguire la malattia; curva indicativa senza valori che scende dopo la terapia e risale alla recidiva. (c) Per l'infermiere: prelievo con la richiesta giusta, stesso laboratorio nei controlli, spiegare che un valore alto non vuol dire tumore.">${o}</svg>`;
})()},
{id:"fig-rt-tre-modi",wide:1,t:"Radioterapia: i tre modi di darla",c:"Tavola illustrata originale sui tre modi di dare la radioterapia. (1) Fasci esterni: un acceleratore lineare ruota attorno al lettino e i fasci, a turno, convergono sul tumore con dose ridotta al tessuto sano; dopo la seduta il paziente non è radioattivo. (2) Brachiterapia: una sorgente sigillata, portata da un applicatore o da semi, sta dentro o accanto al tumore e irradia solo da vicino. (3) Radiofarmaci: un farmaco radioattivo non sigillato, per bocca o in vena, si concentra nel tumore (per esempio tiroide o metastasi ossee). Per brachiterapia e radiofarmaci vale la radioprotezione: tempo, distanza, schermo.",enc:["radioterapia"],gl:["Brachiterapia","IMRT","Gray (Gy)"],st:/radioterap|brachiterap|radiofarmac/i,svg:(()=>{
  const E=FT.e;
  const S="var(--scrub)",A="var(--amber)",V="var(--vital)",INK="var(--ink)",GR="var(--ok)",CD="#3a93d6";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=13,fs=o.fs||11.5;
    return `<text class="ft${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const pill=(x,y,lines,a)=>{lines=[].concat(lines);const w=Math.max(...lines.map(s=>s.length))*5.9+14,h=lines.length*13+7,x0=a==="end"?x-w:a==="middle"?x-w/2:x;
    return `<rect x="${x0.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="9" style="fill:var(--paper);stroke:${mx(INK,35)};stroke-width:1"/>`+tx((x0+w/2).toFixed(1),y+14,lines,{a:"middle"});};
  const ld=(d)=>`<path d="${d}" style="fill:none;stroke:${mx(INK,45)};stroke-width:1;stroke-linecap:round"/>`;
  const panel=(y,h,n,title)=>`<rect x="4" y="${y}" width="372" height="${h}" rx="16" style="fill:${mx(S,5)};stroke:${mx(INK,18)};stroke-width:1"/><circle cx="24" cy="${y+22}" r="10" style="fill:${mx(S,16)};stroke:${S};stroke-width:1.2"/>`+tx(24,y+26.5,n,{a:"middle",b:1})+tx(40,y+27,title,{b:1,fs:13});
  let o="";
  /* ================= 1. fasci esterni ================= */
  const C=[150,150],R=74;
  o+=panel(6,292,"1","Fasci esterni: acceleratore lineare");
  o+=`<line x1="24" y1="224" x2="236" y2="224" style="stroke:${mx(INK,30)};stroke-width:1.4;stroke-linecap:round"/>`;
  o+=`<circle cx="150" cy="150" r="${R}" style="fill:${mx(S,14)};stroke:${mx(INK,55)};stroke-width:1.5"/><circle cx="150" cy="150" r="62" style="fill:var(--paper);stroke:${mx(INK,40)};stroke-width:1.2"/>`;
  /* lettino */
  o+=`<rect x="140" y="190" width="20" height="28" style="fill:${mx(INK,22)};stroke:${mx(INK,50)};stroke-width:1"/><rect x="122" y="218" width="56" height="6" rx="3" style="fill:${mx(INK,30)}"/>`;
  o+=`<rect x="88" y="182" width="124" height="9" rx="4.5" style="fill:${mx(INK,20)};stroke:${mx(INK,55)};stroke-width:1.2"/>`;
  /* paziente, sezione */
  o+=`<ellipse cx="106" cy="158" rx="9" ry="13" style="fill:${mx(A,22)};stroke:${mx(A,60,INK)};stroke-width:1"/><ellipse cx="194" cy="158" rx="9" ry="13" style="fill:${mx(A,22)};stroke:${mx(A,60,INK)};stroke-width:1"/>`;
  o+=`<ellipse cx="150" cy="154" rx="43" ry="29" style="fill:${mx(A,22)};stroke:${mx(A,60,INK)};stroke-width:1.2"/>`;
  o+=`<ellipse cx="127" cy="150" rx="14" ry="17" style="fill:${mx(GR,24)};stroke:${mx(GR,70,INK)};stroke-width:1"/><ellipse cx="173" cy="150" rx="14" ry="17" style="fill:${mx(GR,24)};stroke:${mx(GR,70,INK)};stroke-width:1"/>`;
  o+=`<circle cx="150" cy="174" r="4.5" style="fill:${mx(INK,25)};stroke:${mx(INK,50)};stroke-width:1"/>`;
  /* fasci */
  const T=[150,148];
  const beam=(th)=>{const r=Math.PI*th/180,sx=C[0]+52*Math.sin(r),sy=C[1]-52*Math.cos(r)+(-2),dx=T[0]-sx,dy=T[1]-sy,L=Math.hypot(dx,dy),px=-dy/L,py=dx/L;
    const f=n=>n.toFixed(1);return `${f(sx+px*6)},${f(sy+py*6)} ${f(T[0]+px*4)},${f(T[1]+py*4)} ${f(T[0]-px*4)},${f(T[1]-py*4)} ${f(sx-px*6)},${f(sy-py*6)}`;};
  const head=(th)=>{const r=Math.PI*th/180,x=C[0]+60*Math.sin(r),y=C[1]-60*Math.cos(r);return `<rect x="${(x-10).toFixed(1)}" y="${(y-6).toFixed(1)}" width="20" height="12" rx="3" transform="rotate(${th} ${x.toFixed(1)} ${y.toFixed(1)})" style="fill:${mx(INK,35)};stroke:${mx(INK,70)};stroke-width:1.1"/>`;};
  const ths=[-60,0,60];
  ths.forEach(t=>{o+=`<polygon points="${beam(t)}" style="fill:${A};fill-opacity:.09;stroke:${A};stroke-opacity:.45;stroke-width:1;stroke-dasharray:4 3"/>`;});
  ths.forEach(t=>{o+=head(t);});
  ths.forEach((t,i)=>{o+=`<g class="ans${i?" s"+(i+1):""}"><polygon points="${beam(t)}" style="fill:${A};fill-opacity:.55;stroke:${A};stroke-width:1.4;stroke-linejoin:round"/></g>`;});
  /* tumore */
  o+=`<circle cx="150" cy="148" r="15" style="fill:none;stroke:${V};stroke-width:1.2;stroke-dasharray:3 3;stroke-opacity:.8"/><circle cx="150" cy="148" r="8" style="fill:${V};fill-opacity:.8;stroke:${mx(V,70,INK)};stroke-width:1.2"/>`;
  /* freccia rotazione */
  const pt=(th,r)=>{const a=Math.PI*th/180;return [150+r*Math.sin(a),150-r*Math.cos(a)];};
  const a0=pt(-120,87),a1=pt(-72,87),tg=[Math.cos(Math.PI*-72/180),Math.sin(Math.PI*-72/180)],nm=[-tg[1],tg[0]];
  const tip=[a1[0]+tg[0]*7,a1[1]+tg[1]*7];
  o+=`<path d="M${a0[0].toFixed(1)} ${a0[1].toFixed(1)}A87 87 0 0 1 ${a1[0].toFixed(1)} ${a1[1].toFixed(1)}" style="fill:none;stroke:${S};stroke-width:2.2;stroke-linecap:round"/><polygon points="${tip[0].toFixed(1)},${tip[1].toFixed(1)} ${(a1[0]+nm[0]*4.5).toFixed(1)},${(a1[1]+nm[1]*4.5).toFixed(1)} ${(a1[0]-nm[0]*4.5).toFixed(1)},${(a1[1]-nm[1]*4.5).toFixed(1)}" style="fill:${S}"/>`;
  o+=tx(60,150,"ruota",{a:"end",h:1});
  /* etichette */
  o+=ld("M204 118L240 62")+pill(240,44,["Acceleratore","lineare"]);
  o+=ld("M224 150H240")+pill(240,128,["Gantry: il braccio","ruota attorno","al paziente"]);
  o+=ld("M212 188H226V192H240")+pill(240,184,"Lettino");
  /* legenda */
  o+=`<circle cx="22" cy="244" r="5" style="fill:${V};fill-opacity:.8"/>`+tx(32,248,"Tumore: dose alta");
  o+=`<circle cx="160" cy="244" r="5" style="fill:${mx(GR,40)};stroke:${mx(GR,70,INK)}"/>`+tx(170,248,"Tessuto sano: dose ridotta");
  o+=`<rect x="20" y="258" width="340" height="28" rx="14" style="fill:${mx(A,14)};stroke:${A};stroke-width:1.2"/>`+tx(190,276,"Dopo la seduta il paziente non è radioattivo",{a:"middle",b:1});

  /* ================= 2. brachiterapia ================= */
  const Y2=304;
  o+=panel(Y2,206,"2","Brachiterapia: sorgente sigillata");
  const TC=[150,408];
  o+=`<ellipse cx="124" cy="408" rx="86" ry="54" style="fill:${mx(V,12)};stroke:${mx(V,50,INK)};stroke-width:1.5"/>`;
  o+=`<path d="M60 392C80 380 100 384 112 378" style="fill:none;stroke:${mx(V,45,INK)};stroke-opacity:.4;stroke-width:1;stroke-linecap:round"/>`;
  o+=`<g class="anp">`+[48,34,20].map((r,i)=>`<circle cx="${TC[0]}" cy="${TC[1]}" r="${r}" style="fill:${A};fill-opacity:${.05+i*.05};stroke:${A};stroke-opacity:.6;stroke-width:1.2;stroke-dasharray:${i<2?"4 3":"none"}"/>`).join("")+`</g>`;
  o+=`<path d="M30 354C26 366 22 374 18 392" style="fill:none"/>`;
  o+=`<ellipse cx="150" cy="408" rx="15" ry="13" style="fill:${V};fill-opacity:.55;stroke:${mx(V,75,INK)};stroke-width:1.2"/>`;
  o+=`<rect x="10" y="402" width="130" height="6" rx="3" style="fill:${mx(INK,26)};stroke:${mx(INK,65)};stroke-width:1"/><rect x="6" y="397" width="10" height="16" rx="3" style="fill:${mx(INK,40)};stroke:${mx(INK,70)};stroke-width:1"/>`;
  const cap=(x,y,rot)=>`<rect x="${x-5}" y="${y-2.6}" width="10" height="5.2" rx="2.6" transform="rotate(${rot} ${x} ${y})" style="fill:${A};stroke:${mx(A,70,INK)};stroke-width:1"/>`;
  o+=cap(137,405,0)+cap(149,405,0)+cap(161,405,0)+cap(146,413,40)+cap(158,414,-30)+cap(153,398,25);
  o+=ld("M164 404L236 366")+pill(236,346,["Sorgente","sigillata"]);
  o+=ld("M164 412L200 404H236")+pill(236,390,"Tumore");
  o+=ld("M186 436L236 436")+pill(236,424,["Raggio corto:","la dose cala","subito"]);
  o+=ld("M12 414V456")+pill(8,458,"Applicatore");
  o+=`<rect x="20" y="480" width="340" height="20" rx="10" style="fill:${mx(A,14)};stroke:${A};stroke-width:1.2"/>`+tx(190,494,"Irradia solo da vicino: il resto è risparmiato",{a:"middle",b:1,fs:11});

  /* ================= 3. radiofarmaci ================= */
  const Y3=516;
  o+=panel(Y3,186,"3","Radiofarmaci: sorgente non sigillata");
  /* flacone */
  o+=`<rect x="46" y="580" width="16" height="10" style="fill:${mx(INK,12)};stroke:${mx(INK,60)};stroke-width:1.2"/><rect x="42" y="574" width="24" height="7" rx="2" style="fill:${mx(INK,40)};stroke:${mx(INK,70)};stroke-width:1"/>`;
  o+=`<rect x="36" y="590" width="36" height="50" rx="8" style="fill:${mx(CD,10)};stroke:${mx(INK,60)};stroke-width:1.3"/><path d="M37.5 612H70.5V632a7 7 0 0 1-7 7H44.5a7 7 0 0 1-7-7Z" style="fill:${A};fill-opacity:.55"/>`;
  o+=[[46,622],[56,628],[62,619],[50,632]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="2" style="fill:${mx(A,90,INK)}"/>`).join("");
  o+=tx(54,656,["Radiofarmaco:","sorgente non","sigillata"],{a:"middle"});
  /* freccia */
  o+=tx(130,598,["per bocca","o in vena"],{a:"middle"});
  o+=`<path d="M84 620H182" style="fill:none;stroke:${S};stroke-width:2.4;stroke-linecap:round"/><polygon points="192,620 181,614 181,626" style="fill:${S}"/>`;
  /* corpo */
  o+=`<path d="M196 690V644C196 618 214 608 236 608C258 608 276 618 276 644V690Z" style="fill:${mx(A,16)};stroke:${mx(A,60,INK)};stroke-width:1.2"/><rect x="229" y="592" width="14" height="16" style="fill:${mx(A,16)};stroke:${mx(A,60,INK)};stroke-width:1.2"/><circle cx="236" cy="580" r="15" style="fill:${mx(A,16)};stroke:${mx(A,60,INK)};stroke-width:1.2"/>`;
  o+=`<path d="M196 628C216 628 230 622 236 604" id="rt-v" style="fill:none;stroke:${V};stroke-opacity:.55;stroke-width:2.2;stroke-linecap:round"/>`;
  o+=`<g class="anp"><ellipse cx="229" cy="602" rx="6" ry="5" style="fill:${A};fill-opacity:.8"/><ellipse cx="243" cy="602" rx="6" ry="5" style="fill:${A};fill-opacity:.8"/><rect x="229" y="600" width="14" height="4" style="fill:${A};fill-opacity:.8"/></g>`;
  o+=`<circle class="fv anm" r="3.2"><animateMotion dur="4s" repeatCount="indefinite" path="M196 628C216 628 230 622 236 604"/></circle>`;
  o+=`<circle class="fv anm" r="3.2"><animateMotion dur="4s" begin="2s" repeatCount="indefinite" path="M196 628C216 628 230 622 236 604"/></circle>`;
  /* ingrandimento */
  const MC=[326,598];
  o+=ld("M244 598L296 598");
  o+=`<circle cx="${MC[0]}" cy="${MC[1]}" r="32" style="fill:var(--paper);stroke:${S};stroke-width:1.6"/>`;
  o+=`<ellipse cx="314" cy="598" rx="11" ry="17" style="fill:${A};fill-opacity:.5;stroke:${mx(A,70,INK)};stroke-width:1.1"/><ellipse cx="338" cy="598" rx="11" ry="17" style="fill:${A};fill-opacity:.5;stroke:${mx(A,70,INK)};stroke-width:1.1"/><rect x="314" y="595" width="24" height="7" style="fill:${A};fill-opacity:.5"/>`;
  o+=`<circle cx="338" cy="592" r="7" style="fill:${V};fill-opacity:.8;stroke:${mx(V,70,INK)};stroke-width:1"/>`+[[334,589],[341,594],[337,596]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="1.5" style="fill:${mx(A,90,INK)}"/>`).join("");
  o+=tx(326,650,["Si concentra","nel tumore:","es. tiroide, ossa"],{a:"middle"});

  /* ================= radioprotezione ================= */
  const Y4=710;
  o+=`<rect x="4" y="${Y4}" width="372" height="112" rx="16" style="fill:${mx(A,10)};stroke:${A};stroke-width:1.3"/>`;
  o+=tx(190,Y4+22,"Radioprotezione: tempo – distanza – schermo",{a:"middle",b:1,fs:12.5});
  o+=tx(190,Y4+38,"Per brachiterapia e radiofarmaci, secondo protocollo",{a:"middle",fs:11});
  const ic=INK,sw=`style="fill:none;stroke:${mx(ic,80)};stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"`;
  const iy=Y4+64;
  /* tempo: orologio */
  o+=`<circle cx="66" cy="${iy}" r="14" style="fill:var(--paper);stroke:${mx(ic,80)};stroke-width:1.6"/><path d="M66 ${iy-9}V${iy}L${72} ${iy+4}" ${sw}/><path d="M66 ${iy-14}V${iy-12}M66 ${iy+12}V${iy+14}M52 ${iy}H54M78 ${iy}H80" ${sw}/>`;
  /* distanza: sorgente, doppia freccia, persona */
  o+=`<circle cx="156" cy="${iy-2}" r="6" style="fill:${A};fill-opacity:.8;stroke:${mx(A,70,INK)};stroke-width:1.2"/><path d="M168 ${iy-2}H212M168 ${iy-2}l5 -4M168 ${iy-2}l5 4M212 ${iy-2}l-5 -4M212 ${iy-2}l-5 4" ${sw}/><circle cx="224" cy="${iy-9}" r="4.5" style="fill:var(--paper);stroke:${mx(ic,80)};stroke-width:1.5"/><path d="M224 ${iy-4}V${iy+8}M217 ${iy}H231M224 ${iy+8}L219 ${iy+15}M224 ${iy+8}L229 ${iy+15}" ${sw}/>`;
  /* schermo: lastra di piombo */
  o+=`<circle cx="288" cy="${iy-2}" r="6" style="fill:${A};fill-opacity:.8;stroke:${mx(A,70,INK)};stroke-width:1.2"/><rect x="304" y="${iy-17}" width="12" height="34" rx="2" style="fill:${mx(ic,38)};stroke:${mx(ic,80)};stroke-width:1.4"/><path d="M296 ${iy-2}H302" ${sw}/><circle cx="336" cy="${iy-9}" r="4.5" style="fill:var(--paper);stroke:${mx(ic,80)};stroke-width:1.5"/><path d="M336 ${iy-4}V${iy+8}M329 ${iy}H343M336 ${iy+8}L331 ${iy+15}M336 ${iy+8}L341 ${iy+15}" ${sw}/>`;
  o+=tx(66,Y4+98,["Tempo"],{a:"middle",b:1})+tx(190,Y4+98,"Distanza",{a:"middle",b:1})+tx(312,Y4+98,"Schermo",{a:"middle",b:1});
  const VH=Y4+112+8;
  return `<svg viewBox="0 0 380 ${VH}" role="img" aria-label="Radioterapia: i tre modi di darla. 1 Fasci esterni: un acceleratore lineare con braccio rotante attorno al lettino, i fasci convergono a turno sul tumore e risparmiano il tessuto sano; dopo la seduta il paziente non è radioattivo. 2 Brachiterapia: una sorgente sigillata portata da un applicatore sta dentro o accanto al tumore e irradia solo da vicino. 3 Radiofarmaci: un flacone di farmaco radioattivo, per bocca o in vena, arriva al tumore, per esempio tiroide o osso. Radioprotezione per brachiterapia e radiofarmaci: tempo, distanza, schermo di piombo.">${o}</svg>`;
})()},
{id:"fig-rt-frazionamento",wide:1,t:"Perché la radioterapia si dà a frazioni: il DNA sano si ripara, quello tumorale meno",c:"Tavola illustrata e schematica (non in scala). (a) La radiazione rompe il DNA di una cellula sana e di una tumorale; nelle ore dopo la seduta la cellula sana ripara meglio, nella tumorale la rottura resta più spesso. (b) Il ciclo settimanale: una frazione al giorno da lunedì a venerdì, pausa il fine settimana; a ogni seduta il tumore si riduce un po' (andamento indicativo). (c) Le quattro R della radiobiologia: riparazione, riossigenazione, ridistribuzione nel ciclo cellulare, ripopolamento. Dati dalla voce Radioterapia: 1 Gy = 1 joule per kg; dose totale divisa in frazioni.",enc:["radioterapia"],gl:["Frazionamento","Gray (Gy)","Ipofrazionamento"],st:/frazion|radioterap/i,svg:(()=>{
  const E=FT.e;
  const S="var(--scrub)",A="var(--amber)",INK="var(--ink)",VT="var(--vital)",OK="var(--ok)",CD="#3a93d6";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||14,fs=o.fs||12;
    return `<text class="ft${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="9" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,fs:11});
  const frame=(y,h)=>`<rect class="fbx" x="8" y="${y}" width="364" height="${h}" rx="3"/>`;
  const head=(y,l,t)=>badge(24,y+17,l)+tx(40,y+21,t,{b:1});
  const f1=n=>+n.toFixed(1);
  const R=" repeatCount=\"indefinite\"";
  /* elica del DNA verticale; gap=[a,b] interrompe i filamenti */
  const helix=(cx,y0,y1,o={})=>{const amp=o.amp||9,per=o.per||20,gap=o.gap,c1=o.c1||S,c2=o.c2||CD,sw=o.sw||2.2;
    const inG=y=>gap&&y>gap[0]&&y<gap[1];
    const strand=(ph,c)=>{let d="",pen=false;for(let y=y0;y<=y1;y+=1.5){if(inG(y)){pen=false;continue}const x=cx+amp*Math.sin(2*Math.PI*(y-y0)/per+ph);d+=(pen?"L":"M")+f1(x)+" "+f1(y);pen=true}
      return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:${sw};stroke-linecap:round;stroke-linejoin:round"/>`;};
    let r="";for(let y=y0+per/8;y<=y1;y+=per/4){if(inG(y))continue;const x1=cx+amp*Math.sin(2*Math.PI*(y-y0)/per),x2=cx-x1+cx;r+=`M${f1(x1)} ${f1(y)}L${f1(x2)} ${f1(y)}`}
    return strand(0,c1)+strand(Math.PI,c2)+`<path d="${r}" style="fill:none;stroke:${INK};stroke-opacity:.35;stroke-width:1"/>`;};
  /* raggio ondulato con punta */
  const ray=(x,y0,y1,c)=>{let d="";for(let y=y0;y<=y1-7;y+=1.5){d+=(d?"L":"M")+f1(x+3.4*Math.sin((y-y0)/3.2))+" "+f1(y)}
    return `<path d="${d}" style="fill:none;stroke:${c};stroke-width:2.2;stroke-linecap:round"/><path d="M${x-5} ${y1-8}L${x} ${y1}L${x+5} ${y1-8}Z" style="fill:${c}"/>`;};
  /* cellula sana e tumorale */
  const healthy=(cx,cy)=>`<circle cx="${cx}" cy="${cy}" r="38" style="fill:${mx(OK,20)};stroke:${mx(OK,70,INK)};stroke-width:1.4"/><circle cx="${cx}" cy="${cy}" r="28" style="fill:var(--paper);fill-opacity:.85;stroke:${mx(OK,60,INK)};stroke-opacity:.6;stroke-width:1"/>`;
  const blob=(cx,cy,r,k)=>{let d="";for(let i=0;i<=40;i++){const a=i/40*2*Math.PI,rr=r*(1+.09*Math.sin(5*a+k)+.06*Math.sin(3*a+2*k));d+=(i?"L":"M")+f1(cx+rr*Math.cos(a))+" "+f1(cy+rr*Math.sin(a))}return d+"Z"};
  const tumor=(cx,cy)=>`<path d="${blob(cx,cy,38,1)}" style="fill:${mx(VT,24)};stroke:${mx(VT,70,INK)};stroke-width:1.4;stroke-linejoin:round"/><path d="${blob(cx,cy,29,2)}" style="fill:var(--paper);fill-opacity:.85;stroke:${mx(VT,60,INK)};stroke-opacity:.6;stroke-width:1;stroke-linejoin:round"/>`;
  /* scintilla di rottura */
  const spark=(x,y,c)=>`<path d="M${x-9} ${y-1}L${x-3} ${y-4}L${x-1} ${y+2}L${x+4} ${y-3}L${x+9} ${y+1}" style="fill:none;stroke:${c};stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`;
  const stitches=(x,y)=>[-5,0,5].map(k=>`<path d="M${x-4} ${y+k-1.5}L${x+4} ${y+k+1.5}M${x+4} ${y+k-1.5}L${x-4} ${y+k+1.5}" style="fill:none;stroke:${OK};stroke-width:1.8;stroke-linecap:round"/>`).join("");
  const check=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" style="fill:${OK};stroke:var(--paper);stroke-width:1.5"/><path d="M${x-5} ${y}L${x-1.5} ${y+4}L${x+5} ${y-4}" style="fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/>`;
  const cross=(x,y)=>`<circle cx="${x}" cy="${y}" r="11" style="fill:${VT};stroke:var(--paper);stroke-width:1.5"/><path d="M${x-4} ${y-4}L${x+4} ${y+4}M${x+4} ${y-4}L${x-4} ${y+4}" style="fill:none;stroke:#fff;stroke-width:2.4;stroke-linecap:round"/>`;
  let o="";
  o+=`<defs><filter id="rt-sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="1.2" stdDeviation="1.2" flood-color="#000" flood-opacity=".2"/></filter></defs>`;

  /* ===== (a) ===== */
  o+=frame(8,322)+head(8,"a","La radiazione rompe il DNA");
  const HX=95,TX=285,C1=134,C2=244;
  o+=tx(HX,52,"Cellula sana",{a:"middle",b:1})+tx(TX,52,"Cellula tumorale",{a:"middle",b:1});
  [HX,TX].forEach(cx=>{o+=`<g class="anp">${[-18,0,18].map(d=>ray(cx+d,60,96,A)).join("")}</g>`});
  o+=`<g filter="url(#rt-sh)">${healthy(HX,C1)}${tumor(TX,C1)}</g>`;
  o+=helix(HX,C1-23,C1+23,{gap:[C1-4,C1+5]})+spark(HX,C1,VT);
  o+=helix(TX,C1-23,C1+23,{gap:[C1-4,C1+5]})+spark(TX,C1,VT);
  /* dopo la seduta */
  [HX,TX].forEach(cx=>{o+=`<path d="M${cx} 176L${cx} 196" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:1.6"/><path d="M${cx-5} 190L${cx} 198L${cx+5} 190Z" style="fill:${INK};fill-opacity:.6"/>`});
  o+=tx(190,190,"Nelle ore dopo",{a:"middle",b:1,fs:11,h:1});
  o+=`<g filter="url(#rt-sh)">${healthy(HX,C2)}${tumor(TX,C2)}</g>`;
  o+=helix(HX,C2-23,C2+23)+stitches(HX,C2);
  o+=helix(TX,C2-23,C2+23,{gap:[C2-4,C2+5]})+spark(TX,C2,VT);
  o+=check(HX+36,C2-34)+cross(TX+36,C2-34);
  o+=tx(HX,C2+58,["Ripara bene:","DNA ricucito"],{a:"middle",b:1,fs:11,st:`fill:${mx(OK,80,INK)}`});
  o+=tx(TX,C2+58,["Ripara meno:","la rottura resta"],{a:"middle",b:1,fs:11,st:`fill:${mx(VT,80,INK)}`});

  /* ===== (b) ===== */
  const BY=340;
  o+=frame(BY,254)+head(BY,"b","Una frazione al giorno, dal lunedì al venerdì");
  const days=["Lun","Mar","Mer","Gio","Ven","Sab","Dom"],cxs=days.map((d,i)=>41+50*i);
  const rad=[15.5,14,12.5,11,9.5,9.5,9.5],R0=18;
  /* fascia pausa */
  o+=`<rect x="268" y="${BY+30}" width="96" height="116" rx="6" style="fill:${mx(INK,6)};stroke:${INK};stroke-opacity:.35;stroke-width:1;stroke-dasharray:4 3"/>`;
  days.forEach((d,i)=>{const cx=cxs[i],work=i<5;
    o+=tx(cx,BY+50,d,{a:"middle",b:work,fs:11,st:work?"":`fill:${mx(INK,65)}`});
    if(work){
      o+=`<rect x="${cx-11}" y="${BY+58}" width="22" height="9" rx="2.5" style="fill:${mx(INK,35)};stroke:${INK};stroke-opacity:.6;stroke-width:1"/>`
        +`<path d="M${cx-8} ${BY+68}L${cx+8} ${BY+68}L${cx+3} ${BY+84}L${cx-3} ${BY+84}Z" style="fill:${A};fill-opacity:.4"/>`
        +`<path d="M${cx-3} ${BY+70}L${cx-3} ${BY+84}M${cx+3} ${BY+70}L${cx+3} ${BY+84}" style="fill:none;stroke:${A};stroke-width:1.4;stroke-opacity:.7"/>`;
    }else{
      o+=`<rect x="${cx-7}" y="${BY+62}" width="5" height="18" rx="1.5" style="fill:${mx(INK,40)}"/><rect x="${cx+2}" y="${BY+62}" width="5" height="18" rx="1.5" style="fill:${mx(INK,40)}"/>`;
    }
    const cy=BY+114;
    o+=`<circle cx="${cx}" cy="${cy}" r="${R0}" style="fill:none;stroke:${INK};stroke-opacity:.45;stroke-width:1;stroke-dasharray:3 2.5"/>`
      +`<circle cx="${cx}" cy="${cy}" r="${rad[i]}" style="fill:${mx(VT,work?42:30)};stroke:${mx(VT,70,INK)};stroke-width:1.2;stroke-opacity:${work?1:.5}"/>`;
    if(work)o+=tx(cx,BY+148,`${i+1}ª`,{a:"middle",b:1,fs:11});
  });
  /* strato animato: evidenza della seduta corrente (tre passi) */
  const ov=(i)=>{const cx=cxs[i],cy=BY+114;
    return `<path d="M${cx-8} ${BY+68}L${cx+8} ${BY+68}L${cx+3} ${BY+84}L${cx-3} ${BY+84}Z" style="fill:${A};fill-opacity:.95"/>`
     +`<circle cx="${cx}" cy="${cy}" r="${rad[i]}" style="fill:${mx(VT,75)}"/><circle cx="${cx}" cy="${cy}" r="${rad[i]+3.5}" style="fill:none;stroke:${S};stroke-width:2.2"/>`;};
  o+=`<g class="ans">${ov(0)}${ov(1)}</g><g class="ans s2">${ov(2)}</g><g class="ans s3">${ov(3)}${ov(4)}</g>`;
  /* parentesi sotto i giorni */
  o+=`<path d="M18 ${BY+156}L18 ${BY+160}L264 ${BY+160}L264 ${BY+156}" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:1.2"/>`
    +tx(141,BY+176,"5 sedute, una al giorno",{a:"middle",b:1,fs:11})
    +tx(316,BY+176,"pausa",{a:"middle",b:1,fs:11});
  /* dato */
  o+=`<rect x="18" y="${BY+184}" width="344" height="60" rx="6" style="fill:${mx(S,10)};stroke:${S};stroke-width:1.2"/>`
    +tx(190,BY+203,"1 Gy = 1 joule per kg",{a:"middle",b:1})+tx(190,BY+222,["Dose totale divisa in frazioni: di solito 1 al","giorno, 5 giorni a settimana"],{a:"middle",fs:11,lh:13});
  /* ===== (c) ===== */
  const CY=606;
  o+=frame(CY,296)+head(CY,"c","Le «4 R» della radiobiologia");
  const cards=[[10,CY+30],[192,CY+30],[10,CY+160],[192,CY+160]],CW=178,CH=126;
  const names=["Riparazione","Riossigenazione","Ridistribuzione","Ripopolamento"];
  const caps=[["Il DNA sano si ricuce","tra una seduta e l'altra"],["Il tumore riceve più O₂:","le radiazioni agiscono meglio"],["Le cellule cambiano fase","del ciclo: nuove da colpire"],["Tra le sedute le cellule","tumorali ricrescono"]];
  cards.forEach(([x,y],i)=>{const cx=x+CW/2;
    o+=`<rect x="${x}" y="${y}" width="${CW}" height="${CH}" rx="8" style="fill:${mx(INK,4)};stroke:${INK};stroke-opacity:.25;stroke-width:1"/>`;
    o+=badge(x+14,y+16,String(i+1))+tx(x+30,y+20,names[i],{b:1});
    o+=tx(cx,y+CH-27,caps[i],{a:"middle",fs:11,lh:13});
  });
  /* 1 riparazione: elica che si ricuce */
  {const cx=cards[0][0]+CW/2,cy=cards[0][1]+58;
   o+=helix(cx,cy-24,cy+24,{gap:[cy-6,cy+6]})+stitches(cx,cy)
     +`<path d="M${cx+22} ${cy+14}C${cx+40} ${cy+8} ${cx+40} ${cy-8} ${cx+24} ${cy-14}" style="fill:none;stroke:${OK};stroke-width:2;stroke-linecap:round"/><path d="M${cx+22} ${cy-20}L${cx+25} ${cy-12}L${cx+17} ${cy-11}Z" style="fill:${OK}"/>`;}
  /* 2 riossigenazione: vaso, gocce O2, tumore */
  {const cx=cards[1][0]+CW/2,cy=cards[1][1]+58;
   o+=`<path d="M${cx-78} ${cy-9}L${cx-30} ${cy-9}M${cx-78} ${cy+9}L${cx-30} ${cy+9}" style="fill:none;stroke:${mx(VT,70,INK)};stroke-width:1.6;stroke-linecap:round"/><rect x="${cx-78}" y="${cy-8}" width="48" height="16" style="fill:${mx(VT,28)}"/>`
    +`<path d="M${cx+8} ${cy}m-26 0" style="fill:none"/>`
    +`<path d="M${blob(cx+40,cy,25,3)}" style="fill:${mx(VT,26)};stroke:${mx(VT,70,INK)};stroke-width:1.3"/>`
    +`<circle cx="${cx+40}" cy="${cy}" r="11" style="fill:${mx(CD,30)};stroke:${CD};stroke-width:1;stroke-dasharray:2.5 2"/>`;
   [[-62,0],[-42,0]].forEach(([dx],k)=>{const gx=cx+dx;o+=`<g class="anp"><path d="M${gx} ${cy-7}C${gx+6} ${cy-1} ${gx+5} ${cy+7} ${gx} ${cy+7}C${gx-5} ${cy+7} ${gx-6} ${cy-1} ${gx} ${cy-7}Z" style="fill:${CD};stroke:var(--paper);stroke-width:.8"/></g>`});
   o+=`<path d="M${cx-26} ${cy}L${cx+4} ${cy}" style="fill:none;stroke:${CD};stroke-width:2;stroke-dasharray:4 3;stroke-linecap:round"/><path d="M${cx+3} ${cy-5}L${cx+11} ${cy}L${cx+3} ${cy+5}Z" style="fill:${CD}"/>`
    +tx(cx+40,cy+4,"O₂",{a:"middle",b:1,fs:11,st:"fill:var(--ink)",h:1});}
  /* 3 ridistribuzione: anello del ciclo */
  {const cx=cards[2][0]+CW/2,cy=cards[2][1]+58,r=24;
   const arc=(a0,a1,c,w)=>{const p=a=>[f1(cx+r*Math.cos(a*Math.PI/180)),f1(cy+r*Math.sin(a*Math.PI/180))];const s=p(a0),e=p(a1);return `<path d="M${s[0]} ${s[1]}A${r} ${r} 0 0 1 ${e[0]} ${e[1]}" style="fill:none;stroke:${c};stroke-width:${w||9};stroke-linecap:butt"/>`;};
   o+=arc(-88,-8,mx(S,45))+arc(-2,78,mx(CD,55))+arc(84,164,mx(INK,35))+arc(170,268,A);
   o+=`<path d="M${cx-7} ${cy-r-9}L${cx+3} ${cy-r}L${cx-7} ${cy-r+9}Z" style="fill:${A}" transform="rotate(0)"/>`;
   o+=tx(cx,cy+4,"ciclo",{a:"middle",fs:11,st:`fill:${mx(INK,75)}`});
   o+=`<circle r="4.5" style="fill:${VT};stroke:var(--paper);stroke-width:1" class="anm"><animateMotion dur="6s"${R} path="M${cx} ${cy-r}A${r} ${r} 0 1 1 ${cx-.01} ${cy-r}"/></circle>`
    +`<path d="M${cx+34} ${cy+8}L${cx+50} ${cy+8}" style="fill:none;stroke:${INK};stroke-opacity:.0"/>`;}
  /* 4 ripopolamento */
  {const cx=cards[3][0]+CW/2,cy=cards[3][1]+58;
   const cell=(x,y,r)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${mx(VT,32)};stroke:${mx(VT,70,INK)};stroke-width:1.2"/><circle cx="${x}" cy="${y}" r="${r*.42}" style="fill:var(--paper);fill-opacity:.8"/>`;
   const ar=(x)=>`<path d="M${x} ${cy}L${x+14} ${cy}" style="fill:none;stroke:${INK};stroke-opacity:.65;stroke-width:1.8"/><path d="M${x+12} ${cy-5}L${x+19} ${cy}L${x+12} ${cy+5}Z" style="fill:${INK};fill-opacity:.65"/>`;
   o+=cell(cx-62,cy,9)+ar(cx-48)+cell(cx-16,cy-8,8)+cell(cx-16,cy+9,8)+ar(cx-1)
    +cell(cx+34,cy-9,7.5)+cell(cx+50,cy-9,7.5)+cell(cx+34,cy+8,7.5)+cell(cx+50,cy+8,7.5)+cell(cx+66,cy,7.5);}
  const H=CY+296+8;
  const label="Perché si frazionano le dosi di radioterapia. (a) Una cellula sana e una tumorale: la radiazione rompe il DNA; dopo la seduta la cellula sana ripara, nella tumorale la rottura resta più spesso. (b) Una frazione al giorno da lunedì a venerdì, pausa nel fine settimana, il tumore si riduce un po' a ogni seduta; 1 Gy è 1 joule per chilogrammo. (c) Le quattro R: riparazione, riossigenazione, ridistribuzione nel ciclo cellulare, ripopolamento.";
  return `<svg viewBox="0 0 380 ${H}" role="img" aria-label="${E(label)}">${o}</svg>`;
})()},
{id:"fig-rt-effetti-cute",wide:1,t:"Radioterapia: gli effetti acuti compaiono dove arriva il fascio",c:"Tavola illustrata originale, senza numeri. (a) Un busto con testa e collo, torace, addome e pelvi: a turno si accende la sede irradiata e, solo lì, compare l'effetto acuto. Cute: radiodermite; bocca e gola: mucosite; esofago: disfagia; intestino: diarrea; vescica: cistite. L'astenia è generale e non dipende dalla sede. (b) La cute irradiata in sezione, in tre fasi: eritema (arrossamento), desquamazione secca, desquamazione umida (grave, da segnalare). (c) Che cosa fare: lavare con acqua, con o senza sapone neutro, è permesso; non togliere i segni di centratura; niente sole, profumi, talco sulla zona; segnalare desquamazione umida e dolore.",enc:["radioterapia","mucosite"],gl:["Radiodermite"],st:/radiodermit|radioterap/i,svg:(()=>{
  const E=FT.e;
  const S="var(--scrub)",A="var(--amber)",V="var(--vital)",INK="var(--ink)",OK="var(--ok)",CD="#3a93d6";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||(o.s?12.5:15),fs=o.fs||(o.s?11:12.5);
    return `<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.s?";fill:color-mix(in srgb,var(--muted) 70%,var(--ink))":""}${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  /* curva liscia (Catmull-Rom) */
  const cr=(p,close)=>{let d=`M${p[0][0]} ${p[0][1]}`;for(let i=0;i<p.length-1;i++){const a=p[i-1]||p[i],b=p[i],c=p[i+1],e=p[i+2]||c;d+=`C${(b[0]+(c[0]-a[0])/6).toFixed(1)} ${(b[1]+(c[1]-a[1])/6).toFixed(1)} ${(c[0]-(e[0]-b[0])/6).toFixed(1)} ${(c[1]-(e[1]-b[1])/6).toFixed(1)} ${c[0]} ${c[1]}`}return d};
  let o="";
  o+=`<defs>`
   +`<radialGradient id="rt-bg" cx=".5" cy=".3" r=".9"><stop offset="0" style="stop-color:${mx(S,3)}"/><stop offset="1" style="stop-color:${mx(S,11)}"/></radialGradient>`
   +`<linearGradient id="rt-skin" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:${mx(A,26)}"/><stop offset=".5" style="stop-color:${mx(A,9)}"/><stop offset="1" style="stop-color:${mx(A,26)}"/></linearGradient>`
   +`<linearGradient id="rt-fg" x1="0" y1="0" x2="0" y2="1"><stop offset=".8" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>`
   +`<mask id="rt-mk" maskUnits="userSpaceOnUse" x="0" y="30" width="380" height="390"><rect x="0" y="30" width="380" height="390" fill="url(#rt-fg)"/></mask>`
   +`<linearGradient id="rt-sev" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:${mx(A,70)}"/><stop offset=".55" style="stop-color:${mx(A,45,V)}"/><stop offset="1" style="stop-color:${V}"/></linearGradient>`
   +`</defs>`;
  const panel=(y,h)=>`<rect x="4" y="${y}" width="372" height="${h}" rx="18" style="fill:url(#rt-bg);stroke:${mx(INK,16)};stroke-width:1"/>`;
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="10" style="fill:${mx(S,14)};stroke:${S};stroke-width:1.2"/>`+tx(x,y+4.5,l,{a:"middle",b:1,s:1,st:"fill:var(--ink)"});
  /* ============ (a) ============ */
  o+=panel(4,418);
  o+=badge(24,22,"a")+tx(40,20,["Si irradia una sede:","effetti solo lì"],{b:1,fs:12,lh:14});
  const X=190;
  const half=[[11,96],[13,108],[44,114],[68,124],[71,140],[66,176],[58,214],[52,250],[56,296],[63,340],[60,380],[52,412]];
  const R=half.map(p=>[X+p[0],p[1]]),L=half.slice().reverse().map(p=>[X-p[0],p[1]]);
  const body=cr(R.concat(L))+"Z";
  const bodyG=`<g mask="url(#rt-mk)">`
   +`<path d="${body}" style="fill:none;stroke:${S};stroke-opacity:.55;stroke-width:6;stroke-dasharray:1.5 5;stroke-linecap:round"/>`
   +`<path d="${body}" style="fill:url(#rt-skin);stroke:${mx(A,66,INK)};stroke-opacity:.8;stroke-width:1.3;stroke-linejoin:round"/>`
   /* clavicole, sterno, costole, ombelico, bacino */
   +`<path d="M186 108C168 110 150 104 128 110M194 108C212 110 230 104 252 110" style="fill:none;stroke:${INK};stroke-opacity:.28;stroke-width:3.4;stroke-linecap:round"/>`
   +`<rect x="186" y="112" width="8" height="64" rx="4" style="fill:${mx(A,22)};stroke:${INK};stroke-opacity:.3;stroke-width:1"/>`
   +[124,140,156,172,188].map((y,i)=>`<path d="M184 ${y}C170 ${y-6} 152 ${y-3} ${142-i*2} ${y+10}M196 ${y}C210 ${y-6} 228 ${y-3} ${238+i*2} ${y+10}" style="fill:none;stroke:${INK};stroke-opacity:.16;stroke-width:2;stroke-linecap:round"/>`).join("")
   +`<path d="M150 392C146 376 150 362 162 356M230 392C234 376 230 362 218 356" style="fill:none;stroke:${INK};stroke-opacity:.16;stroke-width:6;stroke-linecap:round"/>`
   +`<circle cx="190" cy="318" r="2" style="fill:${INK};fill-opacity:.35"/>`
   +`</g>`;
  /* testa e collo */
  o+=`<rect x="179" y="84" width="22" height="26" style="fill:url(#rt-skin);stroke:${mx(A,66,INK)};stroke-opacity:.8;stroke-width:1.2"/>`;
  o+=bodyG;
  o+=`<ellipse cx="190" cy="66" rx="25" ry="30" style="fill:url(#rt-skin);stroke:${mx(A,66,INK)};stroke-opacity:.8;stroke-width:1.3"/>`;
  o+=`<path d="M165 62C164 44 176 36 190 36C204 36 216 44 215 62C211 52 202 47 190 47C178 47 169 52 165 62Z" style="fill:${INK};fill-opacity:.14"/>`;
  o+=`<circle cx="180" cy="62" r="2" style="fill:${INK};fill-opacity:.55"/><circle cx="200" cy="62" r="2" style="fill:${INK};fill-opacity:.55"/><path d="M190 64V72" style="stroke:${INK};stroke-opacity:.25;stroke-width:1.2;stroke-linecap:round"/>`;
  /* organi (strato fisso, tenue) */
  const lung=(s)=>`<path d="M${X+s*6} 120C${X+s*22} 112 ${X+s*48} 116 ${X+s*56} 138C${X+s*62} 164 ${X+s*58} 200 ${X+s*46} 216C${X+s*34} 228 ${X+s*10} 222 ${X+s*8} 210C${X+s*10} 180 ${X+s*8} 150 ${X+s*6} 120Z" style="fill:${mx(CD,14)};fill-opacity:.8;stroke:${mx(CD,50,INK)};stroke-opacity:.55;stroke-width:1"/>`;
  o+=lung(1)+lung(-1);
  o+=`<path d="M184 232C192 236 200 238 208 244C214 252 206 262 196 260" style="fill:none;stroke:${mx(V,40,INK)};stroke-opacity:.5;stroke-width:1.2"/>`;
  const esoP="M190 96C190 120 186 150 190 180C194 206 190 224 198 240";
  o+=`<path d="${esoP}" style="fill:none;stroke:${mx(V,50,INK)};stroke-opacity:.55;stroke-width:9;stroke-linecap:round"/><path d="${esoP}" style="fill:none;stroke:${mx(V,28)};stroke-width:6;stroke-linecap:round"/>`;
  /* intestino: colon + anse */
  const col="M152 322V268C152 262 156 260 160 260H220C224 260 228 262 228 268V322";
  const sb="M164 276C176 270 184 284 196 278C208 272 216 286 214 296C212 306 198 300 190 306C180 312 170 306 166 298C160 290 172 288 180 290";
  o+=`<path d="${col}" style="fill:none;stroke:${mx(A,60,INK)};stroke-opacity:.55;stroke-width:11;stroke-linecap:round;stroke-linejoin:round"/><path d="${col}" style="fill:none;stroke:${mx(A,45)};stroke-width:8;stroke-linecap:round;stroke-linejoin:round"/>`;
  o+=`<path d="${sb}" style="fill:none;stroke:${mx(V,45,INK)};stroke-opacity:.5;stroke-width:7;stroke-linecap:round"/><path d="${sb}" style="fill:none;stroke:${mx(V,26)};stroke-width:4.5;stroke-linecap:round"/>`;
  /* vescica */
  const bl=`<ellipse cx="190" cy="362" rx="17" ry="14" `;
  o+=bl+`style="fill:${mx(CD,30)};stroke:${mx(CD,60,INK)};stroke-opacity:.7;stroke-width:1.1"/>`;
  /* area cutanea (patch) sul torace */
  o+=`<rect x="212" y="128" width="38" height="34" rx="5" style="fill:${mx(A,20)};stroke:${mx(A,60,INK)};stroke-opacity:.6;stroke-width:1;stroke-dasharray:3 3"/>`;
  /* pillole */
  const pill=(x,y,t,s,k)=>`<rect class="fbx" x="${x}" y="${y}" width="104" height="36" rx="18" style="stroke:${mx(INK,35)}"/>`+tx(x+52,y+15,t,{a:"middle",b:1,fs:12.5})+tx(x+52,y+29,s,{a:"middle",s:1});
  const ring=(x,y)=>`<rect x="${x}" y="${y}" width="104" height="36" rx="18" style="fill:${mx(V,16)};stroke:${V};stroke-width:2.4"/>`;
  const sites=[
   {n:"Radiodermite",s:"cute",x:268,y:122,ax:250,ay:145,fx:250,field:`<rect x="206" y="122" width="50" height="46" rx="8" style="fill:${S};fill-opacity:.16;stroke:${S};stroke-width:2;stroke-dasharray:5 4"/>`,org:`<rect x="212" y="128" width="38" height="34" rx="5" style="fill:${V};fill-opacity:.38;stroke:${V};stroke-width:2"/>`},
   {n:"Mucosite",s:"bocca e gola",x:6,y:52,ax:184,ay:78,fx:110,field:`<ellipse cx="190" cy="84" rx="34" ry="30" style="fill:${S};fill-opacity:.16;stroke:${S};stroke-width:2;stroke-dasharray:5 4"/>`,org:`<path d="M181 76C186 82 194 82 199 76" style="fill:none;stroke:${V};stroke-width:3.2;stroke-linecap:round"/><rect x="181" y="86" width="18" height="20" rx="4" style="fill:${V};fill-opacity:.38;stroke:${V};stroke-width:2"/>`},
   {n:"Disfagia",s:"esofago",x:6,y:140,ax:186,ay:150,fx:110,field:`<rect x="172" y="104" width="36" height="140" rx="16" style="fill:${S};fill-opacity:.16;stroke:${S};stroke-width:2;stroke-dasharray:5 4"/>`,org:`<path d="${esoP}" style="fill:none;stroke:${V};stroke-width:7;stroke-linecap:round;stroke-opacity:.85"/>`},
   {n:"Diarrea",s:"intestino",x:270,y:278,ax:226,ay:290,fx:270,field:`<rect x="140" y="250" width="100" height="84" rx="22" style="fill:${S};fill-opacity:.16;stroke:${S};stroke-width:2;stroke-dasharray:5 4"/>`,org:`<path d="${col}" style="fill:none;stroke:${V};stroke-width:8;stroke-linecap:round;stroke-linejoin:round;stroke-opacity:.8"/><path d="${sb}" style="fill:none;stroke:${V};stroke-width:4.5;stroke-linecap:round;stroke-opacity:.8"/>`},
   {n:"Cistite",s:"vescica",x:6,y:344,ax:175,ay:362,fx:110,field:`<ellipse cx="190" cy="362" rx="32" ry="26" style="fill:${S};fill-opacity:.16;stroke:${S};stroke-width:2;stroke-dasharray:5 4"/>`,org:bl+`style="fill:${V};fill-opacity:.4;stroke:${V};stroke-width:2.4"/>`}
  ];
  /* strato fisso: linee e pillole */
  sites.forEach(s=>{const cy=s.y+18;o+=`<path class="lead" d="M${s.fx} ${cy}L${s.ax} ${s.ay}"/><circle cx="${s.ax}" cy="${s.ay}" r="2.6" style="fill:${INK};fill-opacity:.6"/>`;});
  sites.forEach(s=>o+=pill(s.x,s.y,s.n,s.s));
  /* astenia */
  o+=`<path d="M256 34L234 116" style="fill:none;stroke:${S};stroke-width:1.2;stroke-dasharray:2 4;stroke-linecap:round"/>`;
  o+=`<rect x="206" y="8" width="164" height="26" rx="13" style="fill:${mx(A,14)};stroke:${A};stroke-width:1.3"/>`+tx(288,25,"Astenia (generale)",{a:"middle",b:1,fs:12.5});
  /* strato animato */
  sites.forEach((s,i)=>{const cy=s.y+18;o+=`<g class="vf k${i+1}">${s.field}${s.org}<path d="M${s.fx} ${cy}L${s.ax} ${s.ay}" style="fill:none;stroke:${V};stroke-width:2.4;stroke-linecap:round"/>${ring(s.x,s.y)}${tx(s.x+52,s.y+15,s.n,{a:"middle",b:1,fs:12.5})}${tx(s.x+52,s.y+29,s.s,{a:"middle",s:1})}</g>`;});
  /* ============ (b) ============ */
  o+=panel(428,222);
  o+=badge(24,446,"b")+tx(40,450,"Cute irradiata: tre fasi",{b:1});
  const sec=(x,ph)=>{
    const w=108,y=462;let g="";
    const epi=ph===1?mx(A,38,V):ph===2?mx(A,30):mx(A,34);
    /* sottocute */
    g+=`<rect x="${x}" y="${y+46}" width="${w}" height="26" rx="4" style="fill:${mx(A,12)};stroke:${mx(INK,22)};stroke-width:1"/>`;
    g+=[[14,60],[34,64],[56,58],[78,63],[96,60]].map(p=>`<circle cx="${x+p[0]}" cy="${y+p[1]}" r="5" style="fill:${mx(A,26)};stroke:${mx(A,60,INK)};stroke-opacity:.5;stroke-width:.8"/>`).join("");
    /* derma */
    const dc=ph===1?mx(V,16):ph===2?mx(V,12):mx(V,26);
    g+=`<rect x="${x}" y="${y+10}" width="${w}" height="36" style="fill:${dc};stroke:${mx(INK,22)};stroke-width:1"/>`;
    /* vasi */
    const vr=ph===1?4.8:ph===2?3.6:4.2,vc=[[16,28],[40,34],[64,28],[88,34]];
    g+=vc.map(p=>`<circle cx="${x+p[0]}" cy="${y+p[1]}" r="${vr}" style="fill:${mx(V,ph===3?70:58)};stroke:${V};stroke-opacity:.7;stroke-width:1"/>`).join("");
    /* epidermide */
    if(ph===1){
      g+=`<rect x="${x}" y="${y}" width="${w}" height="10" rx="3" style="fill:${epi};stroke:${mx(V,50,INK)};stroke-opacity:.55;stroke-width:1"/>`;
      g+=`<path d="M${x+6} ${y-3}h96" style="stroke:${V};stroke-opacity:.45;stroke-width:3;stroke-linecap:round"/>`;
    }else if(ph===2){
      g+=`<rect x="${x}" y="${y+2}" width="${w}" height="8" rx="2" style="fill:${epi};stroke:${mx(A,60,INK)};stroke-opacity:.6;stroke-width:1"/>`;
      g+=[[10,22],[34,12],[58,24],[80,14]].map(p=>`<path d="M${x+p[0]} ${y+2}l${p[1]/2} -9l${p[1]/2+3} 7z" style="fill:${mx(A,12)};stroke:${mx(A,70,INK)};stroke-opacity:.75;stroke-width:1;stroke-linejoin:round"/>`).join("");
      g+=`<path d="M${x+22} ${y+3}l3 7M${x+50} ${y+3}l-3 7M${x+88} ${y+3}l3 7" style="stroke:${INK};stroke-opacity:.35;stroke-width:1"/>`;
    }else{
      g+=`<rect x="${x}" y="${y+2}" width="30" height="8" rx="2" style="fill:${epi};stroke:${mx(V,50,INK)};stroke-opacity:.55;stroke-width:1"/><rect x="${x+78}" y="${y+2}" width="30" height="8" rx="2" style="fill:${epi};stroke:${mx(V,50,INK)};stroke-opacity:.55;stroke-width:1"/>`;
      g+=`<path d="M${x+30} ${y+10}V${y+7}C${x+42} ${y+12} ${x+66} ${y+12} ${x+78} ${y+7}V${y+10}Z" style="fill:${mx(V,48)};stroke:${V};stroke-width:1.3;stroke-linejoin:round"/>`;
      g+=[[44,-2,3.6],[56,-9,3],[66,-3,3.8],[52,2,2.4]].map(p=>`<path d="M${x+p[0]} ${y+p[1]-4}C${x+p[0]+3} ${y+p[1]} ${x+p[0]+3.4} ${y+p[1]+3} ${x+p[0]} ${y+p[1]+3.4}C${x+p[0]-3.4} ${y+p[1]+3} ${x+p[0]-3} ${y+p[1]} ${x+p[0]} ${y+p[1]-4}Z" style="fill:${mx(A,62)};stroke:${mx(A,70,INK)};stroke-opacity:.6;stroke-width:.8;transform-origin:center"/>`).join("");
    }
    return g;
  };
  const cardY=458;
  const cards=[
   {x:8,k:"",t:["Eritema","(arrossamento)"],s:["pelle rossa,","ancora integra"],ph:1},
   {x:136,k:"warn",t:["Desquamazione","secca"],s:["pelle secca che","si squama"],ph:2},
   {x:264,k:"alarm",t:["Desquamazione","umida"],s:["pelle lesa che","trasuda"],ph:3}
  ];
  cards.forEach(c=>{
    o+=`<rect class="fbx${c.k?" k-"+c.k:""}" x="${c.x-4}" y="${cardY-2}" width="116" height="150" rx="10"/>`;
    o+=sec(c.x,c.ph);
    o+=tx(c.x+54,c.ph===0?0:554,c.t,{a:"middle",b:1,fs:12,lh:14});
    o+=tx(c.x+54,586,c.s,{a:"middle",s:1});
  });
    o+=`<path d="M117 508h12" style="stroke:${INK};stroke-opacity:.55;stroke-width:1.6;stroke-linecap:round"/><path d="M127 504l4 4l-4 4" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"/>`;
  o+=`<path d="M245 508h12" style="stroke:${INK};stroke-opacity:.55;stroke-width:1.6;stroke-linecap:round"/><path d="M255 504l4 4l-4 4" style="fill:none;stroke:${INK};stroke-opacity:.55;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round"/>`;
  /* scala gravita e badge */
  o+=`<rect x="12" y="618" width="356" height="8" rx="4" style="fill:url(#rt-sev)"/>`;
  o+=tx(14,639,"più lieve: da controllare",{s:1})+tx(366,639,"più grave: da segnalare",{s:1,a:"end"});
  /* ============ (c) ============ */
  o+=panel(656,226);
  o+=badge(24,674,"c")+tx(40,678,"Che cosa fare",{b:1});
  const rows=[
   {k:"ok",ic:`<path d="M0 -12C-7 -3 -9 1 -9 5a9 9 0 0 0 18 0c0-4-2-8-9-17Z" style="fill:${mx(CD,35)};stroke:${CD};stroke-width:1.6;stroke-linejoin:round"/><path d="M-5 5l4 4l8 -8" style="fill:none;stroke:${OK};stroke-width:2.4;stroke-linecap:round;stroke-linejoin:round"/>`,t:["Lavare con acqua, anche con sapone neutro:","è permesso"]},
   {k:"info",ic:`<circle r="9" style="fill:none;stroke:${INK};stroke-width:1.8"/><path d="M0 -14V14M-14 0H14" style="stroke:${INK};stroke-width:1.8;stroke-linecap:round"/><circle r="2.4" style="fill:${INK}"/>`,t:["Non togliere i segni di centratura","(i puntini sulla pelle)"]},
   {k:"warn",ic:`<circle r="5.5" style="fill:${A}"/><path d="M0 -9V-12M0 9V12M-9 0H-12M9 0H12M-6.5 -6.5l-2 -2M6.5 6.5l2 2M6.5 -6.5l2 -2M-6.5 6.5l-2 2" style="stroke:${A};stroke-width:2;stroke-linecap:round"/><circle r="15" style="fill:none;stroke:${V};stroke-width:2.4"/><path d="M-11 11L11 -11" style="stroke:${V};stroke-width:2.4;stroke-linecap:round"/>`,t:["Niente sole, profumi e talco","sulla zona irradiata"]},
   {k:"alarm",ic:`<path d="M0 -14L15 12H-15Z" style="fill:${mx(V,22)};stroke:${V};stroke-width:1.8;stroke-linejoin:round"/><path d="M0 -5V3" style="stroke:${V};stroke-width:2.4;stroke-linecap:round"/><circle cy="8" r="1.6" style="fill:${V}"/>`,t:["Segnalare desquamazione","umida e dolore"]}
  ];
  rows.forEach((r,i)=>{
    const top=688+i*46,cy=top+20;
    o+=`<rect class="fbx k-${r.k}" x="12" y="${top}" width="356" height="40" rx="10"/>`;
    o+=`<g transform="translate(34 ${cy})">${r.ic}</g>`;
    o+=tx(60,cy-(r.t.length>1?4:-4),r.t,{b:i===3,fs:12,lh:14});
  });
  return FT.svg(380,888,"Busto con le sedi irradiate e i relativi effetti acuti, tre fasi della radiodermite in sezione di pelle e consigli per la cute",o);
})()},
{id:"fig-rt-studi-schedule",wide:1,t:"Meno sedute, stessi risultati? Tre studi di radioterapia",c:"Tavola illustrata con tre studi: seno (FAST-Forward: 5 sedute da 26 Gy in una settimana contro 15 sedute da 40 Gy in tre settimane), prostata (CHHiP: tre schemi di frazionamento e la quota di pazienti senza fallimento a 5 anni, barre in scala da 0 a 100%) e radioterapia stereotassica delle metastasi (SABR-COMET, fase 2: sopravvivenza a 8 anni). I numeri sono di singoli studi, non regole per il singolo paziente.",enc:["radioterapia"],gl:["Ipofrazionamento","SBRT / SABR"],st:/ipofraz|sabr|sbrt|radioterap/i,
 svg:(()=>{
  const E=FT.e;
  const S="var(--scrub)",A="var(--amber)",INK="var(--ink)",OK="var(--ok)",AL="var(--alarm,#c0392b)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||14,fs=o.fs||(o.s?11:12);
    return `<text class="ft${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px${o.st?";"+o.st:""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const badge=(x,y,l)=>`<circle cx="${x}" cy="${y}" r="9" style="fill:var(--paper);stroke:${INK};stroke-width:1"/>`+tx(x,y+4,l,{a:"middle",b:1,s:1});
  const frame=(y,h)=>`<rect class="fbx" x="8" y="${y}" width="364" height="${h}" rx="3"/>`;
  const head=(y,l,t)=>badge(24,y+17,l)+tx(40,y+21,t,{b:1});
  const sq=(x,y,w,c)=>`<rect x="${x}" y="${y}" width="${w}" height="${w}" rx="${w>10?2.5:1.5}" style="fill:${mx(c,55)};stroke:${mx(c,80,INK)};stroke-width:.9"/>`;
  const grid=(x,y,n,cols,w,g,c)=>{let s="";for(let i=0;i<n;i++)s+=sq(x+(i%cols)*(w+g),y+Math.floor(i/cols)*(w+g),w,c);return s;};
  const beam=(x1,y1,x2,y2,c)=>`<path d="M${x1} ${y1}L${x2} ${y2}" style="fill:none;stroke:${c||A};stroke-width:1.6;stroke-linecap:round"/>`;
  const head2=(x,y,a)=>`<path d="M-4 -3L0 4L4 -3Z" transform="translate(${x} ${y}) rotate(${a})" style="fill:${A}"/>`;
  let o="";
  o+=`<defs><linearGradient id="rt-sk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:${mx(A,18)}"/><stop offset="1" style="stop-color:${mx(A,34)}"/></linearGradient></defs>`;

  /* ===== (1) seno ===== */
  const y1=8;
  o+=frame(y1,200)+head(y1,"1","Seno, FAST-Forward");
  o+=tx(16,y1+50,"40 Gy",{b:1})+tx(16,y1+64,"15 sedute",{s:1});
  o+=grid(16,y1+72,15,5,17,3,S);
  o+=tx(16,y1+143,"3 settimane",{s:1,b:1});
  o+=tx(140,y1+50,"26 Gy",{b:1})+tx(140,y1+64,"5 sedute",{s:1});
  o+=grid(140,y1+72,5,5,17,3,OK);
  o+=tx(140,y1+143,"1 settimana",{s:1,b:1});
  o+=`<path d="M135 ${y1+44}V${y1+135}" class="dash"/>`;
  /* icona seno */
  const bx=262;
  o+=`<path d="M${bx+22} ${y1+36}V${y1+110}" style="fill:none;stroke:${INK};stroke-opacity:.6;stroke-width:2.4;stroke-linecap:round"/>`;
  o+=`<path d="M${bx+22} ${y1+44}C${bx+60} ${y1+40} ${bx+84} ${y1+66} ${bx+66} ${y1+90}C${bx+56} ${y1+102} ${bx+38} ${y1+104} ${bx+22} ${y1+102}Z" style="fill:url(#rt-sk);stroke:${mx(A,60,INK)};stroke-width:1.4;stroke-linejoin:round"/>`;
  o+=`<path d="M${bx+76} ${y1+72}C${bx+81} ${y1+72} ${bx+81} ${y1+80} ${bx+76} ${y1+80}" style="fill:none;stroke:${mx(A,60,INK)};stroke-width:1.4"/>`;
  o+=`<rect x="${bx+30}" y="${y1+48}" width="44" height="50" rx="4" style="fill:${A};fill-opacity:.2;stroke:${A};stroke-width:1.3;stroke-dasharray:4 3"/>`;
  [58,73,88].forEach(dy=>{o+=beam(bx+98,y1+dy,bx+80,y1+dy)+head2(bx+78,y1+dy,90);});
  o+=tx(bx+54,y1+126,"campo irradiato",{s:1,a:"middle"});
  o+=tx(16,y1+165,"Recidiva locale a 5 anni dopo 40 Gy: 2,1%",{b:1});
  o+=tx(16,y1+182,"26 Gy: non inferiore",{});
  /* ===== (2) prostata ===== */
  const y2=y1+208;
  o+=frame(y2,262)+head(y2,"2","Prostata, CHHiP");
  o+=tx(126,y2+44,"senza fallimento a 5 anni",{s:1,b:1});
  const rows=[["74 Gy in 37 frazioni",37,88.3],["60 Gy in 20 frazioni",20,90.6],["57 Gy in 19 frazioni",19,85.9]];
  const bx0=126,sc=1.9;
  rows.forEach(([l,n,v],i)=>{
    const ya=y2+54+i*58;
    o+=tx(16,ya+10,l,{s:1,b:1});
    o+=grid(16,ya+16,n,10,7,2,S);
    o+=`<rect x="${bx0}" y="${ya+20}" width="${100*sc}" height="16" rx="3" style="fill:${INK};fill-opacity:.08"/>`;
    o+=`<rect x="${bx0}" y="${ya+20}" width="${v*sc}" height="16" rx="3" style="fill:${i==2?A:S};fill-opacity:${i==2?.75:.85}"/>`;
    o+=tx(bx0+v*sc+6,ya+33,String(v).replace(".",",")+"%",{b:1});
  });
  const y3r=y2+54+2*58;
  o+=tx(bx0,y3r+54,"57 Gy: non dimostrato non inferiore",{s:1,b:1});
  o+=tx(bx0,y3r+70,"0%",{s:1})+tx(bx0+100*sc,y3r+70,"100%",{s:1,a:"end"});
  /* icona prostata */
  const px=338,py=y2+30;
  o+=`<ellipse cx="${px}" cy="${py-14}" rx="14" ry="8" style="fill:${mx("#6f9cc4",35)};stroke:${mx("#6f9cc4",60,INK)};stroke-width:1.1"/>`;
  o+=`<path d="M${px-13} ${py-8}C${px-16} ${py+10} ${px+16} ${py+10} ${px+13} ${py-8}C${px+6} ${py-4} ${px-6} ${py-4} ${px-13} ${py-8}Z" style="fill:url(#rt-sk);stroke:${mx(A,60,INK)};stroke-width:1.3"/>`;
  o+=`<circle cx="${px}" cy="${py+1}" r="3" style="fill:var(--paper);stroke:${INK};stroke-opacity:.6;stroke-width:1"/>`;
  o+=`<circle cx="${px}" cy="${py+2}" r="19" style="fill:${A};fill-opacity:.12;stroke:${A};stroke-width:1.3;stroke-dasharray:4 3"/>`;
  o+=tx(px,y2+62,"prostata",{s:1,a:"middle"});
  /* ===== (3) SBRT ===== */
  const y4=y2+270;
  o+=frame(y4,214)+head(y4,"3","SBRT / SABR-COMET");
  o+=tx(16,y4+44,["Fase 2, 99 pazienti,","1-5 metastasi"],{s:1,lh:13});
  o+=tx(16,y4+80,"Sopravvivenza a 8 anni (barre in scala 0-30%)",{b:1});
  const b3=[["SABR + cura standard",27.2,S],["Cura standard",13.6,A]];
  b3.forEach(([l,v,c],i)=>{
    const yb=y4+98+i*50;
    o+=tx(16,yb+4,l,{s:1});
    o+=`<rect x="16" y="${yb+10}" width="${30*6}" height="18" rx="3" style="fill:${INK};fill-opacity:.08"/>`;
    o+=`<rect x="16" y="${yb+10}" width="${v*6}" height="18" rx="3" style="fill:${c};fill-opacity:.85"/>`;
    o+=tx(16+v*6+6,yb+24,String(v).replace(".",",")+"%",{b:1});
  });
  o+=tx(16,y4+198,"Tossicità di grado ≥2: 30,3% SABR, 9,1% controllo",{b:1,fs:12});
  /* icona metastasi */
  const mx0=315,my=y4+98;
  o+=`<ellipse cx="${mx0}" cy="${my+8}" rx="42" ry="38" style="fill:url(#rt-sk);stroke:${mx(A,60,INK)};stroke-width:1.3"/>`;
  const mets=[[303,my-4],[326,my+6],[312,my+24]];
  const ang=[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1.4]];
  mets.forEach(([x,y])=>{ang.slice(0,3).forEach(([dx,dy],k)=>{const L=dx==0?0:1;o+=`<path d="M${x+dx*22*(k==2?-1:1)} ${y+dy*22*(k==2?-1:1)}L${x} ${y}" style="fill:none;stroke:${A};stroke-width:1;stroke-dasharray:3 2;stroke-opacity:.9"/>`;});});
  mets.forEach(([x,y])=>{o+=`<circle cx="${x}" cy="${y}" r="5" style="fill:${AL};stroke:var(--paper);stroke-width:1.2"/>`;});
  o+=tx(mx0,my+62,"fasci mirati",{s:1,a:"middle"});
  /* ===== didascalia ===== */
  const y5=y4+222;
  o+=`<rect x="8" y="${y5}" width="364" height="72" rx="3" class="fbx k-warn"/>`+badge(24,y5+17,"!")+tx(40,y5+21,"Attenzione",{b:1});
  o+=tx(16,y5+42,["Numeri di singoli studi: non sono regole","per il singolo paziente."],{lh:15});
  const H=y5+80;
  return `<svg viewBox="0 0 380 ${H}" role="img" aria-label="Radioterapia: tre studi. 1, seno, FAST-Forward: 15 sedute da 40 Gy in tre settimane contro 5 sedute da 26 Gy in una settimana; recidiva locale a 5 anni dopo 40 Gy 2,1 per cento, 26 Gy non inferiore. 2, prostata, CHHiP: 74 Gy in 37 frazioni 88,3 per cento, 60 Gy in 20 frazioni 90,6 per cento, 57 Gy in 19 frazioni 85,9 per cento senza fallimento a 5 anni, 57 Gy non dimostrato non inferiore. 3, SABR-COMET, fase 2, 99 pazienti con 1-5 metastasi: sopravvivenza a 8 anni 27,2 per cento con SABR più cura standard contro 13,6 per cento con la sola cura standard; tossicità di grado 2 o più 30,3 per cento con SABR contro 9,1 per cento con la sola cura standard. I numeri sono di singoli studi, non regole per il singolo paziente.">${o}</svg>`;
 })()},
{id:"fig-radiofarmaci-infermiere",wide:1,t:"Radiofarmaci: il percorso dell'infermiere con il paziente in isolamento",c:"Tavola illustrata originale e schematica (non in scala), in tre scene dall'alto in basso. (1) Somministrazione: la dose arriva dal flacone schermato di piombo con una siringa, per bocca o per vena. (2) Isolamento: la stanza ha la porta chiusa e il cartello di zona controllata; chi entra indossa camice, guanti e dosimetro sul petto; le urine si raccolgono in un contenitore dedicato, con guanti. (3) Tre principi: tempo (poche visite brevi), distanza (allontanarsi dalla sorgente), schermo (grembiule di tungsteno). Insegna che l'infermiere riduce la propria dose con tre gesti: tempo, distanza, schermo. Numeri dalla voce: oltre 1000 MBq di 131I, ricovero con isolamento; in uno studio giapponese 0,12 mSv per sessione; in uno studio statunitense 0,44 mSv per trattamento; il grembiule di tungsteno attenua circa il 42% in meno di radiazione gamma misurata a 50 cm da 131I.",enc:["terapia-radiofarmaci","radioprotezione"],gl:["Radiofarmaco","ALARA"],st:/radiofarm|radioprotez|isolament/i,svg:(()=>{
  const E=FT.e;
  const S="var(--scrub)",A="var(--amber)",INK="var(--ink)",GR="var(--ok)",PAP="var(--paper)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=13,fs=o.fs||11.5;
    return `<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const pill=(x,y,lines,a)=>{lines=[].concat(lines);const w=Math.max(...lines.map(s=>s.length))*5.9+14,h=lines.length*13+7,x0=a==="end"?x-w:a==="middle"?x-w/2:x;
    return `<rect x="${x0.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="${h/2}" style="fill:${PAP};stroke:${mx(INK,40)};stroke-width:1"/>`+tx((x0+w/2).toFixed(1),y+14,lines,{a:"middle"});};
  const panel=(y,h,n,title)=>`<rect x="4" y="${y}" width="372" height="${h}" rx="20" filter="url(#fsh)" style="fill:${mx(A,5)};stroke:${mx(INK,14)};stroke-width:1"/><circle cx="24" cy="${y+22}" r="10" style="fill:${mx(S,16)};stroke:${S};stroke-width:1.2"/>`+tx(24,y+26.5,n,{a:"middle",b:1})+tx(40,y+27,title,{b:1,fs:13});
  const bn=(y,lines,o={})=>{lines=[].concat(lines);const h=13*lines.length+16;
    return `<rect x="12" y="${y}" width="356" height="${h}" rx="${Math.min(h/2,18)}" style="fill:${mx(A,12)};stroke:${mx(A,70)};stroke-width:1"/>`+tx(190,y+17,lines,{a:"middle",b:o.b,fs:11});};
  const R=(x,y,w,h,f,s,extra="",sw=1)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" ${extra} style="fill:${f};stroke:${s||"none"};stroke-width:${sw}"/>`;
  const P=(d,f,s,sw=1,extra="")=>`<path d="${d}" ${extra} style="fill:${f};stroke:${s||"none"};stroke-width:${sw};stroke-linejoin:round;stroke-linecap:round"/>`;
  const C=(x,y,r,f,s,sw=1)=>`<circle cx="${x}" cy="${y}" r="${r}" style="fill:${f};stroke:${s||"none"};stroke-width:${sw}"/>`;
  const EL=(x,y,rx,ry,f,s,sw=1)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" style="fill:${f};stroke:${s||"none"};stroke-width:${sw}"/>`;
  const L=(d,w=1.4,c=mx(INK,80))=>`<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
  const OL=mx(INK,62),OL2=mx(INK,45);
  const G=(id,st,v)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${v?0:1}" y2="${v?1:0}">${st.map(([o,c])=>`<stop offset="${o}" style="stop-color:${c}"/>`).join("")}</linearGradient>`;
  const defs=`<defs><filter id="fsh" x="-8%" y="-8%" width="116%" height="124%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#6b4a1e" flood-opacity=".14"/></filter>`+
    G("gw",[[0,mx(A,9)],[1,mx(A,3)]],1)+G("gw2",[[0,mx(A,12)],[1,mx(A,5)]],1)+
    G("gfl",[[0,mx(INK,14)],[1,mx(INK,6)]],1)+
    G("glead",[[0,mx(INK,78)],[.28,mx(INK,50)],[.7,mx(INK,62)],[1,mx(INK,82)]])+
    G("gleadv",[[0,mx(INK,58)],[1,mx(INK,78)]],1)+
    G("gmat",[[0,PAP],[1,mx(INK,14)]],1)+
    G("gbl",[[0,mx(S,34)],[1,mx(S,52)]],1)+
    G("gsk",[[0,mx(A,22)],[1,mx(A,42)]],1)+
    G("gcoat",[[0,PAP],[1,mx(INK,11)]])+
    G("gslv",[[0,mx(INK,12)],[.5,PAP],[1,mx(INK,13)]])+
    G("gdoor",[[0,mx(INK,34)],[1,mx(INK,22)]],1)+
    G("gglass",[[0,mx(S,30)],[1,mx(S,8)]],1)+
    G("gam",[[0,mx(A,55)],[1,A]],1)+
    G("gtun",[[0,mx(INK,34)],[.5,mx(INK,58)],[1,mx(INK,40)]])+
    G("gwood",[[0,mx(A,22,INK)],[1,mx(A,34,INK)]],1)+
    `<radialGradient id="gsh"><stop offset="0" style="stop-color:${INK};stop-opacity:.34"/><stop offset="1" style="stop-color:${INK};stop-opacity:0"/></radialGradient>`+
    `<radialGradient id="ghalo"><stop offset="0" style="stop-color:${A};stop-opacity:.24"/><stop offset="1" style="stop-color:${A};stop-opacity:0"/></radialGradient><radialGradient id="grad"><stop offset="0" style="stop-color:${A};stop-opacity:.55"/><stop offset="1" style="stop-color:${A};stop-opacity:0"/></radialGradient>`+
    `<radialGradient id="gcl" cx=".4" cy=".35"><stop offset="0" style="stop-color:${PAP}"/><stop offset="1" style="stop-color:${mx(INK,16)}"/></radialGradient>`+
    `</defs>`;
  const shadow=(x,y,rx,ry)=>EL(x,y,rx,ry,"url(#gsh)");
  const trefoil=(cx,cy,r,f)=>{let s="";for(let i=0;i<3;i++){const a0=(-90+i*120-30)*Math.PI/180,a1=a0+Math.PI/3;
      s+=`<path d="M${cx} ${cy}L${(cx+r*Math.cos(a0)).toFixed(1)} ${(cy+r*Math.sin(a0)).toFixed(1)}A${r} ${r} 0 0 1 ${(cx+r*Math.cos(a1)).toFixed(1)} ${(cy+r*Math.sin(a1)).toFixed(1)}Z" style="fill:${f||INK};stroke:none"/>`;}
    return s+C(cx,cy,r*.2,PAP,f||INK,.8);};
  /* letto con paziente: origine a terra, a sinistra; sc = scala */
  const bed=(x,y,sc)=>{let b="";
    b+=shadow(72,3,78,5);
    b+=R(0,-62,7,62,"url(#gwood)",OL,'rx="3"')+R(1,-66,5,6,mx(INK,50),OL,'rx="2"');
    b+=R(4,-27,136,8,mx(INK,30),OL,'rx="2"');
    b+=R(10,-19,4,15,mx(INK,40),OL2)+R(128,-19,4,15,mx(INK,40),OL2);
    b+=C(12,-3.5,3.5,mx(INK,55),OL)+C(130,-3.5,3.5,mx(INK,55),OL);
    b+=R(6,-42,132,16,"url(#gmat)",OL,'rx="6"');
    b+=EL(28,-48,19,7.5,"url(#gcl)",OL2);
    b+=P("M34 -56L50 -56L52 -42L34 -42Z",mx(S,26),OL2,.8);
    b+=C(27,-58,10,"url(#gsk)",OL,1);
    b+=P("M16.5 -57A10.5 10.5 0 0 1 37.5 -58Q31 -66 23 -64Q18 -62 16.5 -57Z",mx(INK,68),OL,.8);
    b+=P("M20 -58Q22 -60 24 -58M30 -58Q32 -60 34 -58",null,mx(INK,75),1)+P("M28 -56L27 -53L29 -53",null,mx(INK,45),.8)+P("M24 -51Q27 -49.5 30 -51",null,mx(A,70,INK),.9);
    b+=C(21,-52,2.4,mx(A,50),null)+C(34,-52,2.4,mx(A,50),null);
    b+=P("M44 -42Q44 -57 62 -57L124 -55Q142 -54 141 -42L141 -22L44 -22Z","url(#gbl)",OL,1.1);
    b+=R(44,-31,97,7,mx(PAP,70,S),OL2,'rx="2"',.8);
    b+=P("M70 -56Q74 -48 70 -34M96 -56Q100 -46 97 -34",null,mx(INK,35),1);
    b+=P("M112 -53Q116 -44 114 -33",null,mx(INK,30),.9);
    return `<g transform="translate(${x} ${y}) scale(${sc})">${b}</g>`;};
  /* contenitore di piombo (pig): base a terra, centro x */
  const pig=(x,y)=>{let b="";
    b+=shadow(0,1,40,5);
    b+=R(-28,-40,56,40,"url(#glead)",OL,'rx="7"',1.3);
    b+=R(-31,-48,62,10,"url(#gleadv)",OL,'rx="4"',1.3);
    b+=R(-7,-55,14,8,mx(INK,60),OL,'rx="3"');
    b+=R(-18,-33,36,26,mx(INK,22),OL,'rx="4"',1);
    b+=R(-18,-33,36,5,mx(INK,35),null,'rx="2"');
    b+=R(-11,-30,22,23,mx(INK,50),OL2,'rx="3"');
    b+=R(-5.5,-26,11,19,mx(PAP,60,"var(--paper)"),OL,'rx="3"',.9);
    b+=R(-4.5,-15,9,7,"url(#gam)",null,'rx="2"');
    b+=R(-6,-29,12,4,mx(INK,70),OL,'rx="1.5"',.8);
    b+=R(-25,-38,3.5,34,PAP,null,'rx="1.5" fill-opacity=".28"');
    b+=P("M-28 -22H-18M18 -22H28",null,mx(PAP,45),.8);
    return `<g transform="translate(${x} ${y})">${b}</g>`;};
  /* testa dell'infermiere con cuffia e mascherina */
  const nurse=(cx,fy)=>{let b="";const hy=fy-114;
    b+=shadow(cx,fy,30,5);
    /* gambe */
    b+=R(cx-14,fy-40,12,36,mx(S,34,INK),OL,'rx="3"')+R(cx+2,fy-40,12,36,mx(S,34,INK),OL,'rx="3"');
    b+=EL(cx-9,fy-2,9,4,mx(INK,70),OL)+EL(cx+9,fy-2,9,4,mx(INK,70),OL);
    /* braccia */
    b+=P(`M${cx-21} ${hy+27}L${cx-32} ${hy+72}L${cx-23} ${hy+75}L${cx-14} ${hy+32}Z`,"url(#gslv)",OL,1.1);
    b+=P(`M${cx+21} ${hy+27}L${cx+32} ${hy+72}L${cx+23} ${hy+75}L${cx+14} ${hy+32}Z`,"url(#gslv)",OL,1.1);
    b+=EL(cx-28.5,hy+80,5.2,7,mx(GR,60),mx(GR,75,INK),1)+EL(cx+28.5,hy+80,5.2,7,mx(GR,60),mx(GR,75,INK),1);
    b+=P(`M${cx-33} ${hy+73}L${cx-23.5} ${hy+76}`,null,mx(GR,80,INK),1.4)+P(`M${cx+33} ${hy+73}L${cx+23.5} ${hy+76}`,null,mx(GR,80,INK),1.4);
    /* camice */
    b+=P(`M${cx-22} ${hy+30}Q${cx-22} ${hy+22} ${cx-12} ${hy+21}L${cx+12} ${hy+21}Q${cx+22} ${hy+22} ${cx+22} ${hy+30}L${cx+25} ${hy+76}Q${cx} ${hy+80} ${cx-25} ${hy+76}Z`,"url(#gcoat)",OL,1.3);
    b+=P(`M${cx-8} ${hy+21}L${cx} ${hy+36}L${cx+8} ${hy+21}Z`,mx(S,45),OL2,.9);
    b+=P(`M${cx-24} ${hy+54}Q${cx} ${hy+59} ${cx+24} ${hy+54}`,null,mx(INK,35),1)+P(`M${cx} ${hy+37}V${hy+78}`,null,mx(INK,30),.9);
    /* dosimetro sul petto */
    b+=R(cx-17,hy+38,10,12,"url(#gam)",mx(A,75,INK),'rx="2"',1)+R(cx-15,hy+40,6,4,PAP,null,'rx="1" fill-opacity=".85"')+P(`M${cx-12} ${hy+38}V${hy+34}`,null,mx(INK,60),1);
    /* collo, testa */
    b+=R(cx-4,hy+12,8,10,mx(A,32),OL2,'rx="2"',.8);
    b+=C(cx,hy,11,"url(#gsk)",OL,1.1);
    b+=P(`M${cx-11.5} ${hy-1}A11.5 11.5 0 0 1 ${cx+11.5} ${hy-1}Q${cx} ${hy-6} ${cx-11.5} ${hy-1}Z`,"url(#gbl)",OL,1);
    b+=P(`M${cx-12} ${hy-1}Q${cx} ${hy-5} ${cx+12} ${hy-1}`,null,OL,1.2);
    b+=P(`M${cx-6} ${hy-0.5}L${cx-3} ${hy-3}M${cx+6} ${hy-0.5}L${cx+3} ${hy-3}`,null,mx(INK,60),.9);
    b+=C(cx-4.2,hy+2.4,1.3,INK)+C(cx+4.2,hy+2.4,1.3,INK);
    b+=P(`M${cx-6} ${hy+1}L${cx-2.4} ${hy+.7}M${cx+6} ${hy+1}L${cx+2.4} ${hy+.7}`,null,mx(INK,70),.8);
    b+=P(`M${cx-10} ${hy+5}Q${cx} ${hy+3} ${cx+10} ${hy+5}L${cx+8} ${hy+11}Q${cx} ${hy+15} ${cx-8} ${hy+11}Z`,PAP,OL,1);
    b+=P(`M${cx-8} ${hy+7}H${cx+8}M${cx-7.5} ${hy+9.5}H${cx+7.5}`,null,mx(INK,25),.7);
    b+=P(`M${cx-10} ${hy+5}L${cx-11.5} ${hy+1}M${cx+10} ${hy+5}L${cx+11.5} ${hy+1}`,null,OL2,.8);
    return b;};
  let o=defs;

  /* ============ 1. somministrazione ============ */
  o+=panel(6,252,"1","Somministrazione");
  o+=R(12,36,356,164,"url(#gw)",mx(INK,20),'rx="14"');
  o+=P("M12 164H368V192Q368 200 360 200H20Q12 200 12 192Z","url(#gfl)",mx(INK,20),1);
  o+=L("M12 164H368",1.2,mx(INK,30));
  o+=R(12,158,356,6,mx(INK,10),null);
  /* monitor a parete e lampada */
  o+=L("M52 74V84M36 84H68",1.6,mx(INK,50));
  o+=R(28,44,48,30,mx(INK,70),OL,'rx="4"',1.2)+R(32,48,40,22,mx(S,14,INK),null,'rx="2"');
  o+=P("M34 62L42 62L45 53L49 66L53 58L58 62L70 62",null,GR,1.4);
  o+=P("M124 40V48M120 48H146L150 62H116Z",mx(A,50),OL,1.1)+EL(133,66,14,4,"url(#grad)");
  /* tavolino con contenitore e siringa */
  o+=R(222,138,148,6,"url(#gwood)",OL,'rx="2"',1.1);
  o+=R(230,144,5,36,mx(INK,40),OL2)+R(358,144,5,36,mx(INK,40),OL2);
  o+=R(235,164,123,3,mx(INK,30),OL2);
  o+=EL(262,139,36,4,"url(#gsh)");
  o+=EL(262,116,56,44,"url(#ghalo)")+pig(262,138);
  /* siringa */
  o+=L("M293 131H304",1.3,OL);
  o+=R(304,128,4,6,mx(INK,50),OL,"",.9);
  o+=R(308,123,40,14,"url(#gcl)",OL,'rx="3"',1.1);
  o+=R(311,126,26,8,"url(#gam)",null,'rx="1.5"');
  o+=L("M319 123V126M327 123V126M335 123V126M343 123V126",.9,mx(INK,55));
  o+=R(348,119,3.5,22,mx(INK,50),OL,'rx="1.5"',.9)+R(351,129,14,4,mx(INK,45),OL,"",.9)+R(365,124,3,14,mx(INK,55),OL,'rx="1.5"',.9);
  o+=EL(328,139,24,3,"url(#gsh)");
  o+=pill(262,54,"Flacone di piombo","middle")+L("M262 74V84",1.2,OL2);
  o+=pill(330,90,"Siringa","middle")+L("M330 110V122",1.2,OL2);
  /* via della dose */
  o+=FT.arrow(228,114,160,106,{dash:1});
  o+=tx(172,88,"per bocca o per vena",{a:"middle"});
  /* paziente */
  o+=bed(16,180,1.2);
  o+=tx(100,196,"Paziente in letto",{a:"middle"});
  o+=bn(208,["Oltre 1000 MBq di 131I: ricovero con isolamento,","soglia da verificare nel protocollo"],{b:1});

  /* ============ 2. isolamento ============ */
  o+=panel(266,292,"2","Isolamento in stanza");
  o+=R(12,300,356,200,"url(#gw2)",mx(INK,20),'rx="14"');
  o+=R(12,300,198,200,"url(#gw)",null,'rx="14"');
  o+=P("M12 474H368V492Q368 500 360 500H20Q12 500 12 492Z","url(#gfl)",mx(INK,20),1);
  o+=L("M12 474H368",1.2,mx(INK,30));
  o+=R(12,466,356,8,mx(INK,10),null);
  o+=L("M210 300V474",2,mx(INK,35));
  /* finestra con tenda */
  o+=R(24,316,48,60,mx(S,16),OL,'rx="3"',1.4)+R(27,319,42,54,"url(#gglass)",null,'rx="2"');
  o+=L("M48 319V373M27 346H69",1.2,mx(INK,40))+P("M27 319L69 373",null,PAP,1,'stroke-opacity=".5"');
  o+=P("M20 312H76V318H20Z",mx(INK,45),OL,1)+P("M20 316Q26 340 22 372L33 372Q38 340 30 316Z",mx(S,24),OL2,.8);
  /* letto + paziente */
  o+=bed(18,490,1);
  /* comodino con contenitore urine e guanti */
  o+=shadow(182,491,28,4);
  o+=R(162,452,42,5,"url(#gwood)",OL,'rx="2"',1)+R(164,457,38,33,mx(A,16,INK),OL,'rx="2"',1.1)+R(168,462,30,9,mx(INK,18),OL2,'rx="2"',.9)+R(180,465,6,2.5,mx(INK,60),null,'rx="1"');
  o+=R(166,478,3,12,mx(INK,50),null)+R(197,478,3,12,mx(INK,50),null);
  o+=R(169,430,19,22,"url(#gcl)",OL,'rx="3"',1.2);
  o+=R(171,442,15,9,mx(A,55),null,'rx="2"');
  o+=R(167,425,23,6,mx(INK,55),OL,'rx="2"',1);
  o+=R(172,434,13,6,PAP,mx(A,60,INK),"",.7)+trefoil(178.5,437,2.6,mx(A,85,INK));
  o+=R(191,438,13,14,mx(GR,26),mx(GR,75,INK),'rx="2"',1.1);
  o+=P("M194 438Q194 430 196 427Q198 433 198 438M198 438Q199 430 202 428Q202 434 201 438",mx(GR,60),mx(GR,80,INK),.9);
  o+=pill(143,312,["Urine: contenitore","dedicato"],"middle");
  o+=L("M178 345V424",1.2,OL2)+C(178,424,2,INK);
  /* porta chiusa */
  o+=R(210,314,62,176,mx(INK,48),OL,'rx="2"',1.4);
  o+=R(214,318,54,172,"url(#gdoor)",OL2,"",1);
  o+=R(220,324,42,92,mx(INK,10),OL2,'rx="2"',.9);
  o+=R(226,332,30,36,"url(#gglass)",OL,'rx="3"',1.1)+L("M226 350H256M241 332V368",.8,mx(INK,35));
  o+=C(241,394,13,A,mx(A,80,INK),1.1)+trefoil(241,394,9,INK);
  o+=R(220,424,42,60,mx(INK,8),OL2,'rx="2"',.9);
  o+=R(256,442,10,3.5,mx(INK,70),OL,'rx="1.7"',.9)+C(257,444,3,mx(INK,70),OL,.9);
  o+=R(212,332,4,10,mx(INK,60),null)+R(212,440,4,10,mx(INK,60),null);
  o+=EL(241,490,32,3,"url(#gsh)");
  /* cartello */
  o+=L("M292 300V310M348 300V310",1.1,OL2);
  o+=R(264,308,112,44,"url(#gam)",OL,'rx="5"',1.4)+R(268,312,104,36,"none",INK,'rx="3"',.9)+C(273,312,1.2,INK)+C(367,312,1.2,INK);
  o+=tx(320,327,["ZONA","CONTROLLATA"],{a:"middle",b:1,fs:11}).replace('class="ft fb"','class="ft fb" style="fill:var(--ink)"');
  o+=EL(322,430,52,70,"url(#ghalo)")+nurse(322,490);
  o+=bn(508,["Chi entra: camice, guanti e dosimetro sul petto","Urine: contenitore dedicato, raccolto con guanti"]);

  /* ============ 3. tre principi ============ */
  o+=panel(566,268,"3","Tre principi: tempo, distanza, schermo");
  const CT=600,CH=164,CW=112,XS=[14,134,254];
  XS.forEach(x=>{o+=R(x,CT,CW,CH,mx(INK,4),mx(INK,16),'rx="18" filter="url(#fsh)"');});
  ["ans","ans s2","ans s3"].forEach((c,i)=>{const x=XS[i];o+=`<rect class="${c}" x="${x-3}" y="${CT-3}" width="${CW+6}" height="${CH+6}" rx="12" style="fill:none;stroke:${A};stroke-width:2.6"/>`;});
  /* tempo: cronometro */
  const c1=70;
  o+=EL(c1,668,46,40,"url(#ghalo)")+shadow(c1,700,26,4);
  o+=R(c1-4,634,8,7,mx(INK,55),OL,'rx="2"',1)+L(`M${c1+17} 646L${c1+21} 642`,2.2,mx(INK,60));
  o+=C(c1,668,27,mx(INK,45),OL,1.4)+C(c1,668,24,"url(#gcl)",OL2,1.1);
  for(let i=0;i<12;i++){const a=i*Math.PI/6,r1=i%3?19:17,r2=22;o+=L(`M${(c1+r1*Math.sin(a)).toFixed(1)} ${(668-r1*Math.cos(a)).toFixed(1)}L${(c1+r2*Math.sin(a)).toFixed(1)} ${(668-r2*Math.cos(a)).toFixed(1)}`,i%3?1:1.6,mx(INK,70));}
  o+=P(`M${c1} 668V653`,null,INK,2)+P(`M${c1} 668L${c1+10} 674`,null,INK,2)+P(`M${c1} 668L${c1-6} 649`,null,A,1.3)+C(c1,668,2.4,INK);
  o+=P(`M${c1-16} 655Q${c1-8} 649 ${c1} 647`,null,PAP,1.2,'stroke-opacity=".7"');
  o+=tx(c1,622,"Tempo",{a:"middle",b:1,fs:12.5});
  o+=tx(c1,718,["Poche visite","brevi, senza","restare vicini"],{a:"middle"});
  /* distanza */
  const c2=190;
  o+=R(142,684,96,0.1,"none",null);
  o+=L("M142 678H238",1.2,mx(INK,30));
  o+=shadow(154,678,14,3)+shadow(226,678,12,3);
  o+=C(154,648,20,"url(#grad)");
  o+=P("M166 640A18 18 0 0 1 166 656M172 635A25 25 0 0 1 172 661",null,mx(A,70),1.2);
  o+=R(148,664,12,14,mx(INK,50),OL,'rx="2"',1)+C(154,654,9,"url(#gam)",mx(A,75,INK),1.2)+trefoil(154,654,6,mx(INK,85));
  /* persona */
  o+=P("M217 662Q217 655 226 655Q235 655 235 662L236 678H216Z","url(#gcoat)",OL,1.1);
  o+=P("M222 655L226 662L230 655",mx(S,45),OL2,.8);
  o+=C(226,644,7.5,"url(#gsk)",OL,1)+P("M218.5 643A7.5 7.5 0 0 1 233.5 643Q226 639 218.5 643Z",mx(INK,68),OL,.8);
  o+=C(223.5,645,.9,INK)+C(228.5,645,.9,INK);
  o+=FT.arrow(190,666,170,666)+FT.arrow(190,666,212,666);
  o+=tx(c2,692,["allontanarsi","dalla sorgente"],{a:"middle",b:1,fs:11});
  o+=tx(c2,622,"Distanza",{a:"middle",b:1,fs:12.5});
  o+=tx(c2,718,["La dose cala molto","con la distanza"],{a:"middle"});
  /* schermo */
  const c3=310;
  o+=L("M262 678H358",1.2,mx(INK,30));
  o+=shadow(325,678,22,3);
  o+=P("M338 646H358V690H338Z","url(#gsh)",null,1,'fill-opacity=".3"');
  o+=C(268,664,10,"url(#grad)")+C(268,664,5.5,"url(#gam)",mx(A,75,INK),1);
  o+=FT.arrow(278,656,294,656,{dash:1})+FT.arrow(278,672,294,672,{dash:1});
  o+=`<g transform="translate(318 678) scale(1.25) translate(-318 -678)">`+P("M306 650H330V672Q330 678 324 678H312Q306 678 306 672Z","url(#gtun)",mx(INK,82),1)+P("M310 650Q318 636 326 650",null,mx(INK,80),1)+L("M306 662H330",.7,mx(INK,35))+L("M308 653V668",1.4,PAP)+R(309,664,10,7,mx(INK,25),mx(INK,45),'rx="1.5"',.6)+`</g>`;
  o+=tx(c3,622,"Schermo",{a:"middle",b:1,fs:12.5});
  o+=tx(c3,718,["Grembiule di","tungsteno: circa","il 42% in meno di","radiazione gamma"],{a:"middle"});
  o+=bn(772,["Infermiere: in uno studio giapponese","0,12 mSv per sessione; in uno studio statunitense","0,44 mSv per trattamento"],{b:1});

  return `<svg viewBox="0 0 380 842" role="img" aria-label="Radiofarmaci, percorso dell'infermiere con 131I. 1 Somministrazione: il radiofarmaco esce dal flacone schermato di piombo con una siringa e arriva al paziente in letto, per bocca o per vena; oltre 1000 MBq di 131I richiedono il ricovero con isolamento. 2 Isolamento: la stanza ha la porta chiusa e il cartello di zona controllata; l'infermiere entra con camice, guanti e dosimetro sul petto; le urine vanno in un contenitore dedicato, raccolto con guanti. 3 Tre principi: tempo, con poche visite brevi; distanza, allontanarsi dalla sorgente; schermo, il grembiule di tungsteno attenua circa il 42% in meno di radiazione gamma misurata a 50 cm da 131I. Per l'infermiere la dose è in uno studio giapponese 0,12 mSv per sessione; in uno studio statunitense 0,44 mSv per trattamento.">${o}</svg>`;
})()},
{id:"fig-pet-percorso",wide:1,t:"PET-FDG: dal ciclotrone allo scanner",c:"Tavola illustrata originale sul percorso del radiofarmaco PET-FDG in quattro scene, dall'alto in basso: il 18F si produce nel ciclotrone, viaggia in un contenitore schermato, entra nella vena del paziente e l'annichilazione del positrone produce due fotoni che lo scanner rileva. Il riquadro in basso confronta l'emivita fisica dei quattro isotopi.",enc:["medicina-nucleare"],gl:["PET","Emivita fisica","Radiofarmaco"],st:/pet|medicina nucleare|radiofarm|emivita/i,svg:(()=>{
  const E=FT.e;
  const S="var(--ok)",A="var(--amber)",V="var(--vital)",INK="var(--ink)",CD="#3a93d6";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=13,fs=o.fs||11.5;
    return `<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const pill=(x,y,lines,a)=>{lines=[].concat(lines);const w=Math.max(...lines.map(s=>s.length))*6.2+14,h=lines.length*13+7,x0=a==="middle"?x-w/2:x;
    return `<rect x="${x0.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="${(h/2).toFixed(1)}" style="fill:var(--paper);stroke:${mx(INK,28)};stroke-width:1"/>`+tx((x0+w/2).toFixed(1),y+14,lines,{a:"middle"});};
  const ld=(d)=>`<path d="${d}" style="fill:none;stroke:${mx(INK,45)};stroke-width:1;stroke-linecap:round"/>`;
  const G=(py,inner)=>`<g transform="translate(0 ${py})">${inner}</g>`;
  const f=(c)=>`fill:${c}`;
  const st=(c,w)=>`stroke:${c};stroke-width:${w}`;
  const OL=mx(INK,60);                       /* contorno scuro */
  const P1=(d,fill,sw,o)=>`<path d="${d}" style="fill:${fill};stroke:${o||OL};stroke-width:${sw||1.2};stroke-linejoin:round;stroke-linecap:round"/>`;
  const sh=(cx,cy,rx,ry,op)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="fill:${INK};fill-opacity:${op||.16};filter:url(#blur)"/>`;
  /* sfumature */
  const gr=(id,x2,y2,stops)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(p=>`<stop offset="${p[0]}" style="stop-color:${p[1]}"/>`).join("")}</linearGradient>`;
  const defs=`<defs><filter id="blur" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="2.2"/></filter>`
   +gr("gMet",1,0,[[0,mx(INK,34)],[.35,mx(INK,10)],[.7,mx(INK,22)],[1,mx(INK,42)]])
   +gr("gMetV",0,1,[[0,mx(INK,8)],[.5,mx(INK,22)],[1,mx(INK,40)]])
   +gr("gPb",1,0,[[0,mx(INK,58)],[.3,mx(INK,34)],[.55,mx(INK,22)],[1,mx(INK,62)]])
   +gr("gAm",0,1,[[0,mx(A,70)],[1,mx(A,28)]])
   +gr("gGl",0,1,[[0,mx(CD,55)],[1,mx(CD,16)]])
   +gr("gWall",0,1,[[0,mx(INK,26)],[1,mx(INK,12)]])
   +gr("gBag",1,0,[[0,mx(CD,38)],[.45,mx(CD,12)],[1,mx(CD,34)]])
   +gr("gSkin",0,1,[[0,mx(A,52)],[1,mx(A,36)]])
   +gr("gBlk",0,1,[[0,mx(S,52)],[1,mx(S,22)]])
   +gr("gVan",0,1,[[0,mx(INK,4)],[1,mx(INK,18)]])
   +gr("gGan",1,1,[[0,mx(INK,5)],[1,mx(INK,22)]])
   +`<radialGradient id="gGlow"><stop offset="0" style="stop-color:${A};stop-opacity:.75"/><stop offset="1" style="stop-color:${A};stop-opacity:0"/></radialGradient>`
   +`<pattern id="hat" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V6" style="stroke:${mx(INK,35)};stroke-width:1.4"/></pattern>`
   +`<radialGradient id="gHalo"><stop offset="0" style="stop-color:${A};stop-opacity:.2"/><stop offset="1" style="stop-color:${A};stop-opacity:0"/></radialGradient></defs>`;
  const panel=(n,title)=>`<rect x="40" y="0" width="336" height="144" rx="20" style="fill:${mx(A,6)};stroke:${mx(INK,14)};stroke-width:1"/><circle cx="22" cy="22" r="10" style="fill:var(--paper);stroke:${S};stroke-width:1.2"/>`+tx(22,26.5,n,{a:"middle",b:1})+tx(44,22,title,{b:1,fs:13});
  const P=[6,162,318,474];
  let o=defs;
  o+=`<path d="M22 28V496" style="fill:none;stroke:${mx(S,55)};stroke-width:2;stroke-dasharray:2 4;stroke-linecap:round"/>`;
  o+=`<circle class="anm" r="4" style="fill:${S}"><animateMotion dur="12s" repeatCount="indefinite" calcMode="linear" keyTimes="0;.1;.3;.4;.6;.7;.9;1" keyPoints="0;0;.3333;.3333;.6667;.6667;1;1" path="M22 28V496"/><animate attributeName="opacity" dur="12s" repeatCount="indefinite" values="0;1;1;0" keyTimes="0;.04;.9;1"/></circle>`;

  /* ================= 1. ciclotrone in sala schermata ================= */
  let s1=panel("1","Ciclotrone: il 18F nasce qui");
  const cx=100,cy=82;
  /* sala: pavimento, pareti di cemento a sezione (campitura a tratti) */
  s1+=`<rect x="46" y="32" width="138" height="98" rx="5" style="fill:${mx(INK,5)};stroke:${OL};stroke-width:1.4"/>`;
  s1+=`<path d="M46 32H184V38H52V124H184V130H46Z" style="fill:url(#gWall)"/><path d="M46 32H184V38H52V124H184V130H46Z" style="fill:url(#hat);opacity:.6"/>`;
  s1+=`<rect x="52" y="38" width="132" height="86" style="fill:${mx(S,6)}"/><path d="M52 118H184" style="${st(mx(INK,30),1)}"/>`;
  s1+=`<circle cx="${cx}" cy="${cy}" r="56" style="fill:url(#gHalo)"/>`;
  s1+=sh(cx,121,38,3.5,.25);
  /* giogo del magnete: anello spesso con sfumatura */
  s1+=`<circle cx="${cx}" cy="${cy}" r="36" style="fill:url(#gMet);stroke:${OL};stroke-width:1.6"/>`;
  s1+=`<circle cx="${cx}" cy="${cy}" r="31" style="fill:none;stroke:${mx(INK,35)};stroke-width:.8"/>`;
  [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(b=>{s1+=`<circle cx="${cx+b[0]*27}" cy="${cy+b[1]*27}" r="2" style="fill:${mx(INK,55)}"/>`});
  /* camera di vuoto e due elettrodi a D */
  s1+=`<circle cx="${cx}" cy="${cy}" r="27" style="fill:${mx(CD,12)};stroke:${mx(INK,50)};stroke-width:1.2"/>`;
  s1+=`<path d="M${cx-2} ${cy-23}A23 23 0 0 0 ${cx-2} ${cy+23}Z" style="fill:url(#gBlk);stroke:${OL};stroke-width:1.1;stroke-linejoin:round"/>`;
  s1+=`<path d="M${cx+2} ${cy-23}A23 23 0 0 1 ${cx+2} ${cy+23}Z" style="fill:url(#gBlk);stroke:${OL};stroke-width:1.1;stroke-linejoin:round"/>`;
  s1+=`<path d="M${cx-16} ${cy-12}A18 18 0 0 0 ${cx-16} ${cy+12}M${cx+16} ${cy-12}A18 18 0 0 1 ${cx+16} ${cy+12}" style="fill:none;stroke:${mx(INK,22)};stroke-width:1;stroke-linecap:round"/>`;
  /* fascio a spirale e uscita verso il bersaglio */
  const sp=[`M${cx} ${cy}A4 4 0 0 1 ${cx+8} ${cy}A8 8 0 0 1 ${cx-8} ${cy}`,`M${cx-8} ${cy}A12 12 0 0 1 ${cx+16} ${cy}A16 16 0 0 1 ${cx-16} ${cy}`,`M${cx-16} ${cy}A20 20 0 0 1 ${cx+24} ${cy}H152`];
  s1+=`<path d="M${cx} ${cy}A4 4 0 0 1 ${cx+8} ${cy}A8 8 0 0 1 ${cx-8} ${cy}A12 12 0 0 1 ${cx+16} ${cy}A16 16 0 0 1 ${cx-16} ${cy}A20 20 0 0 1 ${cx+24} ${cy}H150" style="fill:none;stroke:${mx(A,55)};stroke-width:1.6;stroke-linecap:round"/>`;
  s1+=`<path class="ans" d="${sp[0]}" style="fill:none;stroke:${A};stroke-width:3;stroke-linecap:round"/><path class="ans s2" d="${sp[1]}" style="fill:none;stroke:${A};stroke-width:3;stroke-linecap:round"/><path class="ans s3" d="${sp[2]}" style="fill:none;stroke:${A};stroke-width:3;stroke-linecap:round"/>`;
  s1+=`<circle cx="${cx}" cy="${cy}" r="3.2" style="fill:var(--paper);stroke:${OL};stroke-width:1"/>`;
  /* bersaglio in torretta di piombo */
  s1+=`<rect x="150" y="${cy-13}" width="26" height="26" rx="4" style="fill:url(#gPb);stroke:${OL};stroke-width:1.3"/>`;
  s1+=`<circle cx="165" cy="${cy}" r="9" style="fill:url(#gGlow)"/><circle cx="165" cy="${cy}" r="5" style="fill:url(#gAm);stroke:${mx(A,70,INK)};stroke-width:1"/>`;
  s1+=`<path d="M153 ${cy-10}V${cy+10}" style="${st("var(--paper)",1)};opacity:.45;stroke-linecap:round"/>`;
  s1+=`<path d="M150 ${cy+13}V${cy+22}H176V${cy+13}" style="fill:${mx(INK,35)};stroke:${OL};stroke-width:1.1"/>`;
  s1+=ld(`M180 ${cy-8}L184 74H190`)+pill(190,64,"18F prodotto qui","start");
  s1+=tx(190,102,"in un ciclotrone vicino",{fs:11});
  o+=G(P[0],s1);

  /* ================= 2. trasporto ================= */
  let s2=panel("2","Trasporto: contenitore schermato");
  s2+=`<ellipse cx="136" cy="107" rx="76" ry="4" style="fill:${INK};fill-opacity:.2;filter:url(#blur)"/><path d="M54 106H228" style="${st(mx(INK,30),1)};stroke-linecap:round"/>`;
  /* furgone */
  s2+=P1("M70 96V46Q70 42 74 42H150V96Z","url(#gVan)",1.4);
  s2+=P1("M150 52H174Q180 52 184 58L198 76Q202 82 202 88V96H150Z","url(#gVan)",1.4);
  s2+=P1("M156 58H172Q176 58 179 62L188 76H156Z","url(#gGl)",1,mx(INK,50));
  s2+=`<path d="M159 61H170L158 74H156V61Z" style="fill:var(--paper);fill-opacity:.35"/>`;
  s2+=`<path d="M70 82H202" style="fill:none;stroke:${mx(INK,35)};stroke-width:.9"/><path d="M70 88H202" style="fill:none;stroke:${S};stroke-width:2.4;stroke-opacity:.7"/>`;
  s2+=`<path d="M74 46H146" style="fill:none;stroke:var(--paper);stroke-opacity:.55;stroke-width:1.4;stroke-linecap:round"/>`;
  s2+=`<rect x="198" y="82" width="6" height="7" rx="1.5" style="fill:${A}"/><rect x="146" y="68" width="8" height="3" rx="1.5" style="fill:${mx(INK,55)}"/>`;
  /* targa con simbolo: triangolo di allerta stilizzato sulla portiera posteriore */
  s2+=`<path d="M92 76L102 58L112 76Z" style="fill:${mx(A,60)};stroke:${OL};stroke-width:1;stroke-linejoin:round"/><circle cx="102" cy="69" r="2.2" style="fill:${INK}"/><path d="M102 69V63M102 69L97.5 72.5M102 69L106.5 72.5" style="fill:none;stroke:${INK};stroke-width:1.6;stroke-linecap:round"/>`;
  /* ruote */
  [[96,98],[176,98]].forEach(w=>{s2+=`<circle cx="${w[0]}" cy="${w[1]}" r="10" style="fill:${mx(INK,78)};stroke:${OL};stroke-width:1.2"/><circle cx="${w[0]}" cy="${w[1]}" r="5.5" style="fill:url(#gMet);stroke:${mx(INK,55)};stroke-width:1"/><circle cx="${w[0]}" cy="${w[1]}" r="1.6" style="fill:${mx(INK,60)}"/>`});
  /* linee di velocita */
  s2+=`<path class="ans" d="M48 52H64" style="fill:none;stroke:${S};stroke-width:2.2;stroke-linecap:round"/><path class="ans s2" d="M50 66H66" style="fill:none;stroke:${S};stroke-width:2.2;stroke-linecap:round"/><path class="ans s3" d="M48 80H64" style="fill:none;stroke:${S};stroke-width:2.2;stroke-linecap:round"/>`;
  /* contenitore di piombo (pig) in sezione: spessore, cavita, flaconcino, riflessi */
  s2+=`<g transform="translate(-30 0)">`;
  s2+=`<circle cx="290" cy="82" r="50" style="fill:url(#gHalo)"/>`;
  s2+=sh(290,107,40,3.5,.28);
  s2+=`<path d="M262 56H320V100Q320 106 314 106H268Q262 106 262 100Z" style="fill:url(#gPb);stroke:${OL};stroke-width:1.6;stroke-linejoin:round"/>`;
  s2+=`<ellipse cx="291" cy="56" rx="29" ry="6" style="fill:${mx(INK,38)};stroke:${OL};stroke-width:1.4"/><ellipse cx="291" cy="54.5" rx="22" ry="3.6" style="fill:${mx(INK,16)}"/>`;
  s2+=`<rect x="276" y="62" width="30" height="38" rx="4" style="fill:var(--paper);fill-opacity:.9;stroke:${mx(INK,45)};stroke-width:1"/>`;
  s2+=`<rect x="285" y="66" width="12" height="30" rx="3" style="fill:url(#gGl);stroke:${mx(INK,50)};stroke-width:1"/><rect x="286.5" y="80" width="9" height="14" rx="2" style="fill:url(#gAm)"/><rect x="284" y="63" width="14" height="4" rx="1.5" style="fill:${mx(INK,60)}"/>`;
  s2+=`<path d="M266 62V98" style="fill:none;stroke:var(--paper);stroke-opacity:.55;stroke-width:1.6;stroke-linecap:round"/><path d="M270 64V80" style="fill:none;stroke:var(--paper);stroke-opacity:.3;stroke-width:1.2;stroke-linecap:round"/>`;
  s2+=`<path d="M273 100H309" style="fill:none;stroke:${mx(INK,50)};stroke-width:.8;stroke-dasharray:2 2"/>`;
  s2+=`</g>`;
  s2+=ld("M292 66H300")+tx(304,64,["contenitore","schermato"],{fs:11});
  s2+=pill(190,114,"trasporto rapido: emivita 110 minuti","middle");
  o+=G(P[1],s2);

  /* ================= 3. somministrazione ================= */
  let s3=panel("3","Flebo in vena e attesa in poltrona");
  s3+=`<circle cx="128" cy="74" r="64" style="fill:url(#gHalo)"/>`;
  s3+=sh(120,106,66,3.5,.25);
  /* poltrona reclinabile */
  s3+=`<path d="M70 104V94M158 104V94" style="${st(mx(INK,55),2.5)};stroke-linecap:round"/><path d="M64 106H168" style="${st(mx(INK,45),2)};stroke-linecap:round"/><path d="M114 94V104" style="${st(mx(INK,55),4)};stroke-linecap:round"/>`;
  s3+=P1("M58 50Q58 44 64 44L82 48L118 86L116 98H64Q58 98 58 92Z","url(#gMetV)",1.4);
  s3+=P1("M108 90H160Q166 90 166 95V98H108Z","url(#gMetV)",1.3);
  s3+=P1("M158 86L192 76Q198 74 199 80Q200 86 194 88L160 98Z","url(#gMetV)",1.3);
  /* paziente: testa col volto */
  s3+=`<path d="M74 66L88 60L98 78L84 86Z" style="fill:${mx(S,45)};stroke:${OL};stroke-width:1.1;stroke-linejoin:round"/>`;
  s3+=`<ellipse cx="78" cy="48" rx="9.5" ry="10.5" style="fill:url(#gSkin);stroke:${mx(A,60,INK)};stroke-width:1.1"/>`;
  s3+=`<path d="M69 45Q70 36 78 36Q87 36 87 44Q80 41 69 45Z" style="fill:${mx(INK,55)}"/>`;
  s3+=`<path d="M78 46Q80.5 47 82.5 46M82 50.5q2 1 3 0M77 56q3 1.6 6 0M85 48q.6 2-.6 3" style="fill:none;stroke:${mx(A,70,INK)};stroke-width:1;stroke-linecap:round"/>`;
  /* coperta */
  s3+=P1("M84 62L100 60L126 82L162 84L196 74L198 88L160 98L120 96L96 80Z","url(#gBag)",1.3);
  s3+=`<path d="M104 70L120 84M114 66L132 82M124 86L152 90M164 88L190 80" style="fill:none;stroke:${mx(INK,35)};stroke-width:1;stroke-linecap:round"/>`;
  s3+=`<path d="M92 64L106 62" style="${st("var(--paper)",1.4)};stroke-opacity:.5;stroke-linecap:round"/>`;
  /* braccio sulla coperta: avambraccio con cannula e cerotto */
  s3+=P1("M96 64L112 74L150 76L180 72","none",9,mx(A,55,INK)).replace('stroke-linejoin:round;stroke-linecap:round','stroke-linejoin:round;stroke-linecap:round');
  s3+=`<path d="M98 65L112 73.6L150 75.6L178 71.6" style="fill:none;stroke:url(#gSkin);stroke-width:6.6;stroke-linejoin:round;stroke-linecap:round"/>`;
  s3+=`<ellipse cx="184" cy="71" rx="6" ry="4.6" style="fill:url(#gSkin);stroke:${mx(A,60,INK)};stroke-width:1"/>`;
  s3+=`<path d="M154 69L162 79" style="${st("var(--paper)",4)};stroke-opacity:.9;stroke-linecap:round"/><path d="M154 69L162 79" style="${st(CD,1.6)};stroke-linecap:round"/>`;
  s3+=`<circle cx="152" cy="68" r="2.4" style="fill:${CD};stroke:${OL};stroke-width:.8"/>`;
  /* asta, sacca, camera di gocciolamento, deflussore */
  s3+=sh(268,107,18,3,.25);
  s3+=`<path d="M268 30V104M254 106L268 102L282 106" style="fill:none;stroke:${mx(INK,65)};stroke-width:2;stroke-linecap:round;stroke-linejoin:round"/>`;
  s3+=`<circle cx="254" cy="107" r="2.4" style="fill:${mx(INK,60)}"/><circle cx="282" cy="107" r="2.4" style="fill:${mx(INK,60)}"/>`;
  s3+=`<path d="M258 32H278" style="${st(mx(INK,65),2.4)};stroke-linecap:round"/>`;
  s3+=`<path d="M259 36H277Q281 36 281 40V62Q281 68 275 68H261Q255 68 255 62V40Q255 36 259 36Z" style="fill:url(#gBag);stroke:${OL};stroke-width:1.3"/>`;
  s3+=`<path d="M258 54H278V62Q278 65 275 65H261Q258 65 258 62Z" style="fill:${CD};fill-opacity:.42"/><path d="M258 54H278" style="${st("var(--paper)",.8)};stroke-opacity:.7"/>`;
  s3+=`<path d="M262 42V52" style="${st("var(--paper)",1.6)};stroke-opacity:.6;stroke-linecap:round"/><path d="M276 44H279M276 50H279M276 56H279" style="${st(mx(INK,55),.8)}"/>`;
  s3+=`<path d="M265 68H271L270 72H266Z" style="fill:${mx(INK,35)};stroke:${OL};stroke-width:.8"/><rect x="264" y="72" width="8" height="12" rx="2.5" style="fill:var(--paper);fill-opacity:.55;stroke:${OL};stroke-width:1"/>`;
  s3+=`<circle class="ans" cx="268" cy="75" r="1.6" style="fill:${CD}"/><circle class="ans s2" cx="268" cy="78.5" r="1.6" style="fill:${CD}"/><circle class="ans s3" cx="268" cy="82" r="1.6" style="fill:${CD}"/>`;
  s3+=`<path d="M268 84V90Q268 94 258 94Q214 100 190 86Q172 84 163 80" style="fill:none;stroke:${mx(INK,70)};stroke-width:1.5;stroke-linecap:round"/>`;
  s3+=`<circle class="ans" cx="250" cy="95.5" r="2.4" style="fill:${CD}"/><circle class="ans s2" cx="214" cy="95.5" r="2.4" style="fill:${CD}"/><circle class="ans s3" cx="180" cy="84" r="2.4" style="fill:${CD}"/>`;
  s3+=tx(296,70,["flebo","in vena"],{fs:11});
  s3+=pill(208,108,["il paziente va tenuto calmo","e al caldo secondo protocollo"],"middle");
  o+=G(P[2],s3);

  /* ================= 4. tomografo PET/TC ================= */
  let s4=panel("4","Scanner PET: due fotoni opposti");
  const gx=116,gy=74,rr=26,sx=119,sy=82;
  s4+=`<g transform="translate(52 32) scale(1.2) translate(-58 -32)">`;
  s4+=`<circle cx="${gx}" cy="${gy}" r="62" style="fill:url(#gHalo)"/>`;
  s4+=sh(gx,116,56,4,.28);
  /* basamento e involucro del gantry */
  s4+=P1("M64 108H168L172 116H60Z","url(#gMetV)",1.2);
  s4+=`<rect x="58" y="32" width="116" height="80" rx="16" style="fill:url(#gGan);stroke:${OL};stroke-width:1.5"/>`;
  s4+=`<path d="M64 40Q64 36 70 36H162" style="fill:none;stroke:var(--paper);stroke-opacity:.6;stroke-width:1.6;stroke-linecap:round"/>`;
  s4+=`<circle cx="68" cy="102" r="2" style="fill:${mx(S,70)}"/><circle cx="75" cy="102" r="2" style="fill:${A}"/>`;
  /* apertura e anello di rivelatori a cristalli */
  s4+=`<circle cx="${gx}" cy="${gy}" r="35" style="fill:${mx(INK,26)};stroke:${OL};stroke-width:1.4"/>`;
  s4+=`<circle cx="${gx}" cy="${gy}" r="31" style="fill:${mx(INK,62)}"/>`;
  s4+=`<circle cx="${gx}" cy="${gy}" r="${rr+1}" style="fill:none;stroke:url(#gBlk);stroke-width:6;stroke-dasharray:3.4 1.4"/>`;
  s4+=`<circle cx="${gx}" cy="${gy}" r="${rr-5}" style="fill:var(--paper);stroke:${mx(INK,40)};stroke-width:1"/>`;
  /* lettino con paziente sdraiato (visto dal fondo) */
  s4+=P1(`M${gx-22} 94H${gx+22}Q${gx+25} 94 ${gx+25} 97H${gx-25}Q${gx-25} 94 ${gx-22} 94Z`,"url(#gMet)",1.1);
  s4+=`<path d="M${gx-30} 99H${gx+30}" style="${st(mx(INK,45),1.4)};stroke-linecap:round"/>`;
  s4+=P1(`M${gx-16} 94Q${gx-17} 79 ${gx-6} 77H${gx+10}Q${gx+19} 79 ${gx+17} 94Z`,"url(#gBag)",1.1);
  s4+=`<circle cx="${gx}" cy="75" r="7.6" style="fill:url(#gSkin);stroke:${mx(A,60,INK)};stroke-width:1"/><path d="M${gx-4} 74q1.2 1 2.6 0M${gx+1.5} 74q1.2 1 2.6 0" style="fill:none;stroke:${mx(A,70,INK)};stroke-width:.8;stroke-linecap:round"/>`;
  /* fotoni: due rivelatori opposti sulla stessa retta per il punto di annichilazione */
  const dx=Math.cos(-0.5),dy=Math.sin(-0.5),RR=rr+1;
  const b=(sx-gx)*dx+(sy-gy)*dy,c=(sx-gx)**2+(sy-gy)**2-RR*RR,dsc=Math.sqrt(b*b-c);
  const t1=-b+dsc,t2=-b-dsc,p1=[sx+t1*dx,sy+t1*dy],p2=[sx+t2*dx,sy+t2*dy];
  const ang=p=>Math.atan2(p[1]-gy,p[0]-gx)*180/Math.PI;
  const det=(p,cls)=>`<g${cls?` class="${cls}"`:""}><rect x="-3.4" y="-5.5" width="6.8" height="11" rx="1.5" transform="translate(${p[0].toFixed(1)} ${p[1].toFixed(1)}) rotate(${(ang(p)).toFixed(1)})" style="fill:${cls?A:mx(A,35)};stroke:${mx(A,70,INK)};stroke-width:1.1"/></g>`;
  s4+=`<path d="M${p1[0].toFixed(1)} ${p1[1].toFixed(1)}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" style="fill:none;stroke:${mx(A,60)};stroke-width:1.2;stroke-dasharray:3 3"/>`;
  s4+=det(p1)+det(p2);
  s4+=`<path class="ans" d="M${sx} ${sy}L${p1[0].toFixed(1)} ${p1[1].toFixed(1)}" style="fill:none;stroke:${A};stroke-width:2.8;stroke-linecap:round"/>`+det(p1,"ans");
  s4+=`<path class="ans s2" d="M${sx} ${sy}L${p2[0].toFixed(1)} ${p2[1].toFixed(1)}" style="fill:none;stroke:${A};stroke-width:2.8;stroke-linecap:round"/>`+det(p2,"ans s2");
  s4+=`<circle cx="${sx}" cy="${sy}" r="7" style="fill:url(#gGlow)"/><circle cx="${sx}" cy="${sy}" r="3.2" style="fill:${A};stroke:${mx(A,70,INK)};stroke-width:1"/>`;
  s4+=`</g>`;
  s4+=pill(204,52,["Un positrone si annienta","con un elettrone:","due fotoni opposti"],"start");
  o+=G(P[3],s4);

  /* ================= emivita fisica ================= */
  let sv=`<rect x="40" y="0" width="336" height="196" rx="20" style="fill:${mx(A,6)};stroke:${mx(INK,14)};stroke-width:1"/>`;
  sv+=tx(44,22,"Emivita fisica",{b:1,fs:13});
  sv+=tx(44,40,"Scala lineare: la barra intera vale 110 minuti",{fs:11});
  const R=[["15O",2,"2 min"],["13N",10,"10 min"],["11C",20.4,"20,4 min"],["18F-FDG",110,"110 min"]];
  R.forEach((r,i)=>{const yc=62+i*24,w=r[1]*200/110;
    sv+=`<rect x="112" y="${yc-6}" width="200" height="12" rx="3" style="fill:${mx(INK,8)}"/>`;
    sv+=`<rect x="112" y="${yc-6}" width="${w.toFixed(1)}" height="12" rx="3" style="fill:${i===3?S:mx(INK,40)}"/>`;
    sv+=tx(44,yc+4,r[0],{b:1,fs:11.5});
    sv+=tx((112+w+8).toFixed(1),yc+4,r[2],{fs:11});
  });
  sv+=tx(44,160,["solo il 18F-FDG si trasporta da un ciclotrone","esterno; gli altri devono essere prodotti nello","stesso centro"],{fs:11});
  o+=G(630,sv);

  return `<svg viewBox="0 0 380 834" role="img" aria-label="Percorso del radiofarmaco PET-FDG in quattro scene: ciclotrone che produce il 18F, trasporto in contenitore schermato, flebo in vena con paziente in poltrona, scanner PET che rileva due fotoni opposti. In basso, l'emivita fisica di 15O, 13N, 11C e 18F su scala lineare.">${o}</svg>`;
})()},
{id:"fig-brachiterapia-tipi",wide:1,t:"Brachiterapia: LDR, HDR e PDR a confronto",c:"Tre modi di dare la brachiterapia. (1) LDR: semi permanenti restano nella prostata e perdono attività nel tempo; per questo dopo l'impianto servono istruzioni scritte. (2) HDR: una sorgente di iridio-192 esce dall'apparecchio lungo un applicatore, si ferma nelle posizioni programmate e rientra; in reparto il paziente non ha sorgenti radioattive. (3) PDR: la stessa scena, ma la sorgente esce a impulsi. Nella parte bassa, le istruzioni dopo un impianto permanente.",enc:["brachiterapia","radioterapia"],gl:["Brachiterapia HDR","Brachiterapia","Emivita fisica"],st:/braquiter|brachi|HDR|LDR|PDR|sorgent/i,svg:(()=>{
  const E=FT.e;
  const S="var(--scrub)",A="var(--amber)",V="var(--vital)",INK="var(--ink)",GR="var(--ok)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=o.lh||14;
    return `<text class="ft${o.b?" fb":""}${o.h?" halo":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${o.fs||12}px">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const pill=(cx,y,lines,o={})=>{lines=[].concat(lines);const w=o.w||Math.max(...lines.map(s=>s.length))*6.1+18,h=lines.length*14+8,x0=cx-w/2;
    return `<rect x="${x0.toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="${h}" rx="${Math.min(h/2,12)}" style="fill:var(--paper);stroke:${mx(INK,30)};stroke-width:1"/>`+tx(cx.toFixed(1),y+15,lines,{a:"middle",b:o.b})};
  const ld=(d)=>`<path d="${d}" style="fill:none;stroke:${mx(INK,50)};stroke-width:1;stroke-linecap:round"/>`;
  const panel=(y,h,n,title)=>`<rect x="4" y="${y}" width="372" height="${h}" rx="20" filter="url(#bt-sh)" style="fill:${mx(S,5)};stroke:${mx(INK,18)};stroke-width:1"/><circle cx="24" cy="${y+22}" r="10" style="fill:${mx(S,16)};stroke:${S};stroke-width:1.2"/>`+tx(24,y+26.5,n,{a:"middle",b:1,fs:12})+tx(40,y+27,title,{b:1,fs:13});
  const lg=(id,a,b)=>`<linearGradient id="${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" style="stop-color:${a}"/><stop offset="1" style="stop-color:${b}"/></linearGradient>`;
  const defs=`<defs>${lg("bt-tis",mx(V,9),mx(V,19))}${lg("bt-bla",mx(S,42),mx(S,16))}${lg("bt-pro",mx(V,48),mx(V,24))}${lg("bt-ret",mx(GR,30),mx(GR,12))}${lg("bt-bon",mx(INK,6),mx(INK,20))}${lg("bt-tum",mx(V,62),mx(V,30))}${lg("bt-dev",mx(INK,22),mx(INK,9))}${lg("bt-met",mx(INK,18),mx(INK,60))}${lg("bt-ute",mx(V,22),mx(V,10))}`
   +`<radialGradient id="bt-dose"><stop offset="0" style="stop-color:${A};stop-opacity:.5"/><stop offset="1" style="stop-color:${A};stop-opacity:0"/></radialGradient>`
   +`<radialGradient id="bt-cloud"><stop offset="0" style="stop-color:${A};stop-opacity:.34"/><stop offset=".7" style="stop-color:${A};stop-opacity:.16"/><stop offset="1" style="stop-color:${A};stop-opacity:.02"/></radialGradient>`
   +`<filter id="bt-sh" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="1.8" stdDeviation="3" flood-color="#5a4020" flood-opacity=".13"/></filter>`
   +`<filter id="bt-sh2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="1.6" stdDeviation="3" flood-color="#5a4020" flood-opacity=".16"/></filter>`
   +`<clipPath id="bt-c1"><rect x="22" y="40" width="200" height="148" rx="14"/></clipPath></defs>`;
  let o=defs;

  /* ===== 1. LDR: sezione sagittale della pelvi maschile ===== */
  const y1=6;
  o+=panel(y1,226,"1","LDR: a basso rateo di dose, impianto permanente");
  o+=`<rect x="22" y="40" width="200" height="148" rx="14" filter="url(#bt-sh2)" style="fill:url(#bt-tis);stroke:${mx(INK,40)};stroke-width:1.4"/>`;
  o+=`<g clip-path="url(#bt-c1)">`;
  o+=`<path d="M30 70C60 78 70 96 90 90M30 98C46 100 50 118 44 140M210 120C222 140 222 160 216 190" style="fill:none;stroke:${mx(V,26)};stroke-width:1;stroke-linecap:round"/>`;
  /* osso pubico */
  o+=`<path d="M44 98C62 90 82 102 80 126C78 150 72 170 58 184C44 178 50 158 52 140C54 122 38 112 44 98Z" style="fill:url(#bt-bon);stroke:${mx(INK,58)};stroke-width:1.8;stroke-linejoin:round"/>`;
  o+=`<path d="M52 108C62 106 68 116 66 130M56 150C60 142 64 138 68 136" style="fill:none;stroke:${mx(INK,26)};stroke-width:1;stroke-linecap:round"/>`;
  /* retto */
  o+=`<path d="M184 52C182 110 188 152 208 196" style="fill:none;stroke:${mx(INK,48)};stroke-width:25;stroke-linecap:round"/><path d="M184 52C182 110 188 152 208 196" style="fill:none;stroke:${mx(GR,24)};stroke-width:22;stroke-linecap:round"/><path d="M184 52C182 110 188 152 208 196" style="fill:none;stroke:${mx(GR,44)};stroke-width:7;stroke-linecap:round;stroke-dasharray:2 5"/>`;
  /* vescica */
  o+=`<path d="M82 70C82 52 104 44 124 44C146 44 168 52 168 72C168 92 150 102 124 102C98 102 82 90 82 70Z" style="fill:url(#bt-bla);stroke:${mx(S,70,INK)};stroke-width:1.8"/><path d="M96 62C102 54 114 52 124 52" style="fill:none;stroke:${mx(S,20,"#fff")};stroke-width:2;stroke-linecap:round;opacity:.7"/>`;
  /* prostata */
  o+=`<path d="M90 124C90 106 108 100 124 102C140 100 158 106 158 124C158 150 140 168 124 168C108 168 90 150 90 124Z" style="fill:url(#bt-pro);stroke:${mx(V,70,INK)};stroke-width:1.8"/>`;
  /* uretra */
  o+=`<path d="M124 94C124 130 123 160 117 196" style="fill:none;stroke:${mx(INK,55)};stroke-width:6.5;stroke-linecap:round"/><path d="M124 94C124 130 123 160 117 196" style="fill:none;stroke:${mx(S,30)};stroke-width:3.6;stroke-linecap:round"/>`;
  /* nuvola di dose e semi in file regolari */
  const sd=[];[101,113,135,147].forEach(x=>[114,126,138,150,160].forEach(y=>{if(((x-124)/34)**2+((y-134)/34)**2<0.62)sd.push([x,y])}));
  sd.forEach(([x,y])=>{o+=`<circle cx="${x}" cy="${y}" r="15" style="fill:url(#bt-dose)"/>`;});
  o+=`<ellipse cx="124" cy="134" rx="42" ry="41" style="fill:url(#bt-cloud);stroke:${A};stroke-width:1.2;stroke-dasharray:4 3"/>`;
  sd.forEach(([x,y])=>{o+=`<rect x="${x-1.8}" y="${y-4.2}" width="3.6" height="8.4" rx="1.8" style="fill:${A};stroke:${mx(A,55,INK)};stroke-width:.7"/><rect x="${x-.9}" y="${y-3}" width="1" height="3" rx=".5" style="fill:#fff;opacity:.55"/>`;});
  o+=`</g>`;
  o+=`<rect x="22" y="40" width="200" height="148" rx="14" style="fill:none;stroke:${mx(INK,40)};stroke-width:1.4"/>`;
  /* guida verso il riquadro */
  const sx=sd[sd.length-1];
  o+=`<circle cx="147" cy="126" r="6.5" style="fill:none;stroke:${mx(INK,60)};stroke-width:1.2"/>`+ld("M153 122L227 66");
  o+=pill(297,40,["impianto permanente:","semi di 125I o 103Pd,","restano nel corpo"],{w:140});
  o+=tx(297,140,"sezione di prostata",{a:"middle",fs:12});
  o+=pill(190,196,"125I: emivita circa 60 giorni",{b:1});

  /* ===== 2 e 3. HDR e PDR: stessa scena ===== */
  const SX=96,TX=290,XS=[210,226,242,258,274,290];
  const scene=(y0,pdr)=>{
    const Yc=y0+100;let s="";
    /* finestra di tessuto con cavità e tumore */
    s+=`<clipPath id="bt-w${y0}"><rect x="176" y="${y0+50}" width="192" height="100" rx="14"/></clipPath>`;
    s+=`<rect x="176" y="${y0+50}" width="192" height="100" rx="14" filter="url(#bt-sh2)" style="fill:url(#bt-tis);stroke:${mx(INK,40)};stroke-width:1.4"/><g clip-path="url(#bt-w${y0})">`;
    s+=`<path d="M184 ${Yc-8}C204 ${Yc-8} 214 ${Yc-30} 244 ${Yc-33}C296 ${Yc-38} 346 ${Yc-24} 346 ${Yc}C346 ${Yc+24} 296 ${Yc+38} 244 ${Yc+33}C214 ${Yc+30} 204 ${Yc+8} 184 ${Yc+8}Z" style="fill:url(#bt-ute);stroke:${mx(V,62,INK)};stroke-width:1.4;stroke-linejoin:round"/>`;
    s+=`<path d="M188 ${Yc-4}C206 ${Yc-4} 218 ${Yc-24} 244 ${Yc-27}C288 ${Yc-31} 338 ${Yc-20} 338 ${Yc}C338 ${Yc+20} 288 ${Yc+31} 244 ${Yc+27}C218 ${Yc+24} 206 ${Yc+4} 188 ${Yc+4}Z" style="fill:var(--paper);fill-opacity:.55;stroke:${mx(V,30)};stroke-width:.8"/>`;
    s+=`<path d="M226 ${Yc-6}C228 ${Yc-22} 250 ${Yc-26} 270 ${Yc-23}C296 ${Yc-26} 314 ${Yc-10} 312 ${Yc+4}C314 ${Yc+20} 292 ${Yc+26} 266 ${Yc+24}C242 ${Yc+27} 224 ${Yc+14} 226 ${Yc-6}Z" style="fill:url(#bt-tum);stroke:${mx(V,75,INK)};stroke-width:1.6"/>`;
    s+=`<path d="M236 ${Yc-14}C250 ${Yc-20} 268 ${Yc-19} 282 ${Yc-18}" style="fill:none;stroke:#fff;stroke-width:1.6;stroke-linecap:round;opacity:.35"/>`;
    /* nuvola di isodose tratteggiata attorno alle soste */
    s+=`<ellipse cx="252" cy="${Yc}" rx="64" ry="32" style="fill:url(#bt-cloud);stroke:${A};stroke-width:1.3;stroke-dasharray:4 3"/>`;
    s+=`</g>`;
    /* cavo, connettore, applicatore */
    s+=`<path d="M${SX} ${Yc}H164" style="fill:none;stroke:${mx(INK,58)};stroke-width:5.4;stroke-linecap:round"/><path d="M${SX} ${Yc}H164" style="fill:none;stroke:${mx(INK,12)};stroke-width:2.2"/>`;
    s+=`<rect x="148" y="${Yc-6}" width="14" height="12" rx="2.5" style="fill:url(#bt-met);stroke:${mx(INK,65)};stroke-width:1"/>`;
    s+=`<path d="M162 ${Yc}H${TX+6}" style="fill:none;stroke:${mx(INK,62)};stroke-width:5;stroke-linecap:round"/><path d="M162 ${Yc}H${TX+6}" style="fill:none;stroke:${mx(INK,14)};stroke-width:2.4;stroke-linecap:round"/>`;
    s+=XS.map(x=>`<circle cx="${x}" cy="${Yc}" r="3.6" style="fill:var(--paper);stroke:${mx(INK,65)};stroke-width:1.1"/>`).join("");
    /* apparecchio: cassa con display, tasti, prese */
    s+=`<rect x="40" y="${y0+55}" width="32" height="8" rx="3" style="fill:${mx(INK,35)};stroke:${mx(INK,60)};stroke-width:1"/>`;
    s+=`<rect x="14" y="${y0+62}" width="82" height="80" rx="9" filter="url(#bt-sh2)" style="fill:url(#bt-dev);stroke:${mx(INK,62)};stroke-width:1.6"/>`;
    s+=`<rect x="22" y="${y0+70}" width="40" height="22" rx="4" style="fill:${mx(S,55,INK)};stroke:${mx(INK,70)};stroke-width:1"/>`;
    s+=pdr?`<path d="M26 ${y0+86}H33L35 ${y0+76}L37 ${y0+86}H46L48 ${y0+76}L50 ${y0+86}H54" style="fill:none;stroke:${mx(A,90,"#fff")};stroke-width:1.2;stroke-linejoin:round"/>`:`<path d="M26 ${y0+84}H34L38 ${y0+76}L42 ${y0+86}L46 ${y0+80}H58" style="fill:none;stroke:${mx(A,90,"#fff")};stroke-width:1.2;stroke-linejoin:round"/>`;
    s+=`<circle cx="74" cy="${y0+76}" r="4.4" style="fill:${mx(S,40)};stroke:${mx(INK,55)};stroke-width:1"/><circle cx="74" cy="${y0+88}" r="2.6" style="fill:${mx(GR,70)}"/>`;
    s+=[26,38,50].map(x=>`<rect x="${x}" y="${y0+99}" width="9" height="6" rx="2" style="fill:${mx(INK,28)};stroke:${mx(INK,45)};stroke-width:.8"/>`).join("");
    s+=`<path d="M24 ${y0+114}H58M24 ${y0+120}H58M24 ${y0+126}H58" style="fill:none;stroke:${mx(INK,35)};stroke-width:1.4;stroke-linecap:round"/>`;
    s+=[Yc-12,Yc,Yc+12].map((y,i)=>i===1?`<circle cx="96" cy="${y}" r="4.6" style="fill:${mx(INK,22)};stroke:${mx(INK,70)};stroke-width:1.4"/>`:`<circle cx="95" cy="${y}" r="3" style="fill:${mx(INK,50)};stroke:${mx(INK,65)};stroke-width:.8"/>`).join("");
    s+=`<rect x="22" y="${y0+142}" width="10" height="4" rx="2" style="fill:${mx(INK,60)}"/><rect x="78" y="${y0+142}" width="10" height="4" rx="2" style="fill:${mx(INK,60)}"/>`;
    return s;
  };
  const glow=(Yc)=>XS.map((x,i)=>`<g class="vf k${i+1}"><circle cx="${x}" cy="${Yc}" r="15" style="fill:url(#bt-dose)"/><circle cx="${x}" cy="${Yc}" r="7" style="fill:${mx(A,35)};stroke:${A};stroke-width:1.6"/></g>`).join("");
  const pLen=2*(TX-SX);
  const hdrT=[0,0.5,2.0,3.0,4.5,5.5,7.0,8.0,9.5,10.5,12.0,13.0,14.0,14.9,15];
  const hdrP=[0,XS[0],XS[0],XS[1],XS[1],XS[2],XS[2],XS[3],XS[3],XS[4],XS[4],XS[5],XS[5],SX,SX].map((x,i)=>i===0||i>=13?0:(x-SX)/pLen);
  const hdrTimes=hdrT.map(t=>(t/15).toFixed(4)).join(";"),hdrPts=hdrP.map(p=>(+p).toFixed(4)).join(";");
  const motionPath=(Yc)=>`M${SX} ${Yc}H${TX}H${SX}`;
  const pdrT=[],pdrP=[];[0,2.5,5].forEach(s=>{pdrT.push(s,s+0.5,s+1.6,s+2.1);pdrP.push(0,0.5,0.5,0);});pdrT.push(7.5);pdrP.push(0);
  const pdrTimes=pdrT.map(t=>(t/7.5).toFixed(4)).join(";"),pdrPts=pdrP.join(";");
  const dot=(Yc,dur,times,pts)=>`<circle class="anm" r="9" style="fill:${A};fill-opacity:.3"><animateMotion dur="${dur}" repeatCount="indefinite" calcMode="linear" keyTimes="${times}" keyPoints="${pts}" path="${motionPath(Yc)}"/></circle><circle class="anm" r="5" style="fill:${A};stroke:${mx(A,60,INK)};stroke-width:1.2"><animateMotion dur="${dur}" repeatCount="indefinite" calcMode="linear" keyTimes="${times}" keyPoints="${pts}" path="${motionPath(Yc)}"/></circle>`;
  const labels=(y0,Yc)=>tx(55,y0+158,"apparecchio",{a:"middle",fs:12})
    +tx(200,y0+166,"applicatore",{a:"middle",fs:12})+ld(`M200 ${y0+152}L208 ${Yc+5}`)
    +tx(300,y0+166,"tumore",{a:"middle",fs:12})+ld(`M300 ${y0+152}L296 ${Yc+17}`)
    +ld(`M128 ${y0+78}V${Yc-4}`)+pill(128,y0+42,["sorgente","192Ir"],{w:62});

  /* --- pannello 2: HDR --- */
  const y2=240,Y2=y2+100;
  o+=panel(y2,224,"2","HDR: ad alto rateo di dose, la sorgente si muove");
  o+=scene(y2,0)+glow(Y2)+dot(Y2,"15s",hdrTimes,hdrPts)+labels(y2,Y2);
  o+=pill(110,y2+178,["il paziente in reparto","non ha sorgenti radioattive"],{b:1});
  o+=pill(292,y2+178,["192Ir: emivita","circa 74 giorni"],{});

  /* --- pannello 3: PDR --- */
  const y3=472,Y3=y3+100;
  o+=panel(y3,212,"3","PDR: a impulsi, come l'HDR");
  o+=scene(y3,1);
  o+=["","s2","s3"].map(k=>`<ellipse class="ans ${k}" cx="252" cy="${Y3}" rx="70" ry="38" style="fill:${A};fill-opacity:.1;stroke:${A};stroke-width:2.2;stroke-dasharray:4 3"/>`).join("");
  o+=dot(Y3,"7.5s",pdrTimes,pdrPts)+labels(y3,Y3);
  o+=pill(190,y3+178,"sorgente circa dieci volte meno attiva dell'HDR",{b:1});

  /* ===== istruzioni dopo impianto permanente ===== */
  const yf=692;
  o+=`<rect x="4" y="${yf}" width="372" height="156" rx="20" filter="url(#bt-sh)" style="fill:${mx(S,5)};stroke:${mx(INK,18)};stroke-width:1"/>`;
  o+=tx(20,yf+24,"Istruzioni dopo impianto permanente",{b:1,fs:13});
  const tile=(i)=>{const x0=12+120*i;return `<rect x="${x0}" y="${yf+36}" width="112" height="112" rx="16" style="fill:var(--paper);stroke:${mx(INK,16)};stroke-width:1"/>`};
  const ty=yf+40,body=mx(INK,64);
  /* icona 1: pinze che reggono un seme */
  const c1=68;o+=tile(0);
  o+=`<circle cx="${c1}" cy="${ty+46}" r="16" style="fill:url(#bt-dose)"/>`;
  o+=`<path d="M${c1} ${ty+6}C${c1-4} ${ty+20} ${c1-9} ${ty+30} ${c1-3} ${ty+44}M${c1} ${ty+6}C${c1+4} ${ty+20} ${c1+9} ${ty+30} ${c1+3} ${ty+44}" style="fill:none;stroke:${mx(INK,80)};stroke-width:3.4;stroke-linecap:round"/><path d="M${c1} ${ty+8}C${c1-3} ${ty+20} ${c1-7} ${ty+30} ${c1-2.4} ${ty+42}" style="fill:none;stroke:${mx(INK,20,"#fff")};stroke-width:1;stroke-linecap:round"/>`;
  o+=`<rect x="${c1-5}" y="${ty-1}" width="10" height="9" rx="3" style="fill:url(#bt-met);stroke:${mx(INK,70)};stroke-width:1"/>`;
  o+=`<rect x="${c1-7}" y="${ty+44}" width="14" height="5" rx="2.5" style="fill:${A};stroke:${mx(A,55,INK)};stroke-width:.8"/>`;
  o+=tx(c1,yf+104,["pinze:","non toccare i semi"],{a:"middle",fs:11.5,lh:13});
  /* icona 2: persona, un metro, calendario */
  const c2=188;o+=tile(1);
  o+=`<circle cx="${c2-35}" cy="${ty+9}" r="6" style="fill:${body}"/><rect x="${c2-43}" y="${ty+17}" width="16" height="21" rx="6" style="fill:${body}"/><rect x="${c2-42}" y="${ty+35}" width="6.5" height="16" rx="3" style="fill:${body}"/><rect x="${c2-33.5}" y="${ty+35}" width="6.5" height="16" rx="3" style="fill:${body}"/>`;
  o+=`<path d="M${c2-22} ${ty+32}H${c2+14}" style="fill:none;stroke:${mx(INK,75)};stroke-width:1.5"/><path class="fh" d="M${c2-22} ${ty+32}L${c2-16} ${ty+28}V${ty+36}Z"/><path class="fh" d="M${c2+14} ${ty+32}L${c2+8} ${ty+28}V${ty+36}Z"/>`;
  o+=tx(c2-4,ty+24,"1 m",{a:"middle",b:1,fs:11.5});
  o+=`<rect x="${c2+19}" y="${ty+12}" width="28" height="34" rx="4" filter="url(#bt-sh2)" style="fill:var(--paper);stroke:${mx(INK,65)};stroke-width:1.3"/><path d="M${c2+19} ${ty+22}V${ty+16}Q${c2+19} ${ty+12} ${c2+23} ${ty+12}H${c2+43}Q${c2+47} ${ty+12} ${c2+47} ${ty+16}V${ty+22}Z" style="fill:${mx(V,60)}"/><rect x="${c2+25}" y="${ty+8}" width="3" height="8" rx="1.5" style="fill:${mx(INK,70)}"/><rect x="${c2+38}" y="${ty+8}" width="3" height="8" rx="1.5" style="fill:${mx(INK,70)}"/>`;
  [0,1,2].forEach(r=>[0,1,2].forEach(k=>{o+=`<rect x="${c2+24+k*7.5}" y="${ty+26+r*6.4}" width="4.6" height="4" rx="1" style="fill:${k===2&&r===2?A:mx(INK,40)}"/>`;}));
  o+=tx(c2,yf+104,["1 metro di distanza","per circa 60 giorni"],{a:"middle",fs:11.5,lh:13});
  /* icona 3: bambino sulle ginocchia, tempo limitato (clessidra) */
  const c3=308;o+=tile(2);
  o+=`<circle cx="${c3-18}" cy="${ty+7}" r="5.8" style="fill:${body}"/><rect x="${c3-25}" y="${ty+14}" width="11" height="23" rx="4.5" style="fill:${body}"/><rect x="${c3-25}" y="${ty+33}" width="31" height="7" rx="3.5" style="fill:${body}"/><rect x="${c3-1}" y="${ty+37}" width="6.5" height="15" rx="3" style="fill:${body}"/>`;
  o+=`<circle cx="${c3-3}" cy="${ty+17}" r="4.6" style="fill:${mx(GR,70)}"/><rect x="${c3-8}" y="${ty+22}" width="10" height="11" rx="3.5" style="fill:${mx(GR,70)}"/>`;
  o+=`<path d="M${c3+24} ${ty+6}H${c3+40}M${c3+24} ${ty+36}H${c3+40}" style="fill:none;stroke:${mx(INK,75)};stroke-width:2.2;stroke-linecap:round"/><path d="M${c3+26} ${ty+6}H${c3+38}L${c3+32} ${ty+21}Z" style="fill:${mx(A,25)};stroke:${mx(INK,70)};stroke-width:1.3;stroke-linejoin:round"/><path d="M${c3+32} ${ty+21}L${c3+38} ${ty+36}H${c3+26}Z" style="fill:${mx(A,70)};stroke:${mx(INK,70)};stroke-width:1.3;stroke-linejoin:round"/>`;
  o+=tx(c3,yf+104,["bambini: non","seduti a lungo","sulle ginocchia"],{a:"middle",fs:11.5,lh:13});
  return `<svg viewBox="0 0 380 854" role="img" aria-label="Tre modi di brachiterapia. LDR: semi permanenti distribuiti nella prostata. HDR: una sorgente esce da un apparecchio lungo un applicatore, si ferma in sei posizioni e rientra. PDR: la stessa scena a impulsi. In basso le istruzioni dopo impianto permanente: pinze, un metro di distanza per circa 60 giorni, niente bambini seduti a lungo sulle ginocchia.">${o}</svg>`;
})()},
{id:"fig-radioprotezione-principi",wide:1,t:"Radioprotezione: i tre principi e ALARA",c:"Tavola originale con quattro pannelli. Tempo: meno tempo vicino alla sorgente. Distanza: allontanarsi riduce molto la dose, che cala con l'inverso del quadrato della distanza. Schermo: piombo e cemento fermano i raggi; il grembiule li attenua. ALARA: dose tanto bassa quanto ragionevolmente ottenibile; limite di legge per il pubblico: 1 mSv all'anno.",enc:["radioprotezione"],gl:["ALARA","Dosimetro personale"],st:/radioprot|alara|dose|schermo|distanza/i,svg:(()=>{
  const E=FT.e;
  const S="var(--scrub)",A="var(--amber)",V="var(--vital)",INK="var(--ink)",GR="var(--ok)",P="var(--paper)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||P})`;
  const f1=n=>(Math.round(n*10)/10);
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=14;
    return `<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const ln=(d,st)=>`<path class="fl" d="${d}"${st?` style="${st}"`:""}/>`;
  const panel=(y,h,n,title)=>`<rect x="4" y="${y}" width="372" height="${h}" rx="20" style="fill:url(#gPan);stroke:${mx(INK,14)};stroke-width:.8" filter="url(#fSh)"/><circle cx="24" cy="${y+22}" r="10" style="fill:${mx(S,16)};stroke:${S};stroke-width:1.2"/>`+tx(24,y+26.5,n,{a:"middle",b:1})+tx(40,y+27,title);
  const hi=(y,h,cls)=>`<g class="ans${cls?" "+cls:""}"><rect x="4" y="${y}" width="372" height="${h}" rx="20" style="fill:none;stroke:${S};stroke-width:2"/></g>`;
  const box=(x,y,w,lines,k,o={})=>{lines=[].concat(lines);const h=lines.length*14+12;
    return `<rect class="fbx${k?" k-"+k:""}" x="${x}" y="${y}" width="${w}" height="${h}" rx="${Math.min(16,h/2)}"/>`+
      lines.map((t,i)=>`<text class="ft${(o.b&&i===0)?" fb":""}" x="${x+w/2}" y="${y+17+i*14}" text-anchor="middle">${E(t)}</text>`).join("");};
  const lg=(id,x2,y2,st)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(p=>`<stop offset="${p[0]}" style="stop-color:${p[1]}"/>`).join("")}</linearGradient>`;
  const SKIN=mx(A,34),COAT=mx(S,62),LEAD=mx(INK,38,"#7f95a6");
  const defs=`<defs><filter id="fSh" x="-5%" y="-5%" width="110%" height="115%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#7a5a2c" flood-opacity=".15"/></filter>`+
    lg("gPan",0,1,[[0,mx(S,9)],[1,mx(S,3)]])+
    lg("gSk",1,1,[[0,mx(A,22)],[1,mx(A,46)]])+
    lg("gCoat",1,0,[[0,mx(S,48)],[.5,mx(S,70)],[1,mx(S,44)]])+
    lg("gLead",1,0,[[0,mx(INK,26,"#8aa0b0")],[.45,mx(INK,12,"#b4c4cf")],[1,mx(INK,34,"#6f8494")]])+
    lg("gLeadV",0,1,[[0,mx(INK,14,"#b4c4cf")],[1,mx(INK,34,"#6f8494")]])+
    lg("gBrick",0,1,[[0,mx(A,22,mx(INK,26))],[1,mx(A,12,mx(INK,36))]])+
    lg("gGlass",1,1,[[0,mx(S,38)],[.5,mx(S,16)],[1,mx(S,32)]])+
    lg("gFlr",0,1,[[0,mx(INK,16)],[1,mx(INK,3)]])+
    lg("gCone",1,0,[[0,mx(A,70)],[.5,mx(A,34)],[1,mx(A,6)]])+
    lg("gDev",1,0,[[0,mx(INK,50,"#9fb0bd")],[.5,mx(INK,22,"#c4d0d9")],[1,mx(INK,46,"#7b8f9e")]])+
    lg("gClk",1,1,[[0,mx(INK,6)],[1,mx(INK,22)]])+
    lg("gRim",1,1,[[0,mx(INK,50)],[1,mx(INK,78)]])+
    `<radialGradient id="gGlow"><stop offset="0" style="stop-color:${A};stop-opacity:.85"/><stop offset=".45" style="stop-color:${A};stop-opacity:.35"/><stop offset="1" style="stop-color:${A};stop-opacity:0"/></radialGradient>`+
    `<pattern id="pBr" width="12" height="8" patternUnits="userSpaceOnUse"><rect width="12" height="8" style="fill:none"/><path d="M0 .5H12M0 4.5H12M3 .5V4.5M9 4.5V8.5" style="stroke:${mx(INK,40)};stroke-width:.8;fill:none"/></pattern>`+
    `</defs>`;
  const ST=`stroke:${mx(INK,55)};stroke-width:1`;
  /* simbolo di radiazione: tre spicchi */
  const tre=(x,y,r,k)=>{let d="";[90,210,330].forEach(a=>{const a0=(a-30)*Math.PI/180,a1=(a+30)*Math.PI/180;d+=`M${x} ${y}L${f1(x+r*Math.cos(a0))} ${f1(y-r*Math.sin(a0))}A${r} ${r} 0 0 0 ${f1(x+r*Math.cos(a1))} ${f1(y-r*Math.sin(a1))}Z`;});
    return `<path d="${d}" style="fill:${k||INK}"/><circle cx="${x}" cy="${y}" r="${f1(r*.22)}" style="fill:${k||INK}"/>`;};
  /* operatore: piedi in (cx,fy), altezza h; o.apron grembiule piombato, o.collar collare tiroideo, o.badge dosimetro, o.gl occhiali */
  const op=(cx,fy,h,o={})=>{const s=h/64;let g=`<g transform="translate(${cx} ${fy}) scale(${f1(s*100)/100})">`;
    g+=`<ellipse cx="0" cy="0" rx="15" ry="3" style="fill:${mx(INK,22)}"/>`;
    g+=`<path d="M-7 -24L-7.5 -2H-1.5L0 -17L1.5 -2H7.5L7 -24Z" style="fill:${mx(INK,52)};${ST}"/><path d="M-9.5 -2.2H-1l-.3 2.4H-10ZM1 -2.2h8.5l.5 2.4H1.3Z" style="fill:${mx(INK,72)}"/>`;
    g+=`<path d="M-11 -34L-14 -49 -6.5 -52 6.5 -52 14 -49 11 -34Z" style="fill:url(#gCoat);${ST}"/>`;
    g+=`<path d="M-11 -34L-14 -49" style="stroke:url(#gCoat);fill:none"/>`;
    if(o.apron)g+=`<path d="M-8.5 -50L8.5 -50L11.5 -22Q0 -18 -11.5 -22Z" style="fill:url(#gLead);stroke:${mx(INK,62)};stroke-width:1"/><path d="M-5 -50L-2 -46L2 -46L5 -50" style="fill:none;stroke:${mx(INK,62)};stroke-width:.9"/><path d="M-8 -34Q0 -31 8 -34" style="fill:none;stroke:${mx(INK,40)};stroke-width:.8"/>`;
    else g+=`<path d="M-11 -34L-11.5 -17Q0 -14 11.5 -17L11 -34Z" style="fill:url(#gCoat);${ST}"/><path d="M0 -50V-17" style="stroke:${mx(INK,40)};stroke-width:.8;fill:none"/>`;
    g+=`<path d="M-12.5 -48L-16 -30" style="stroke:${mx(S,58)};stroke-width:5.4;stroke-linecap:round;fill:none"/><path d="M12.5 -48L16 -30" style="stroke:${mx(S,58)};stroke-width:5.4;stroke-linecap:round;fill:none"/>`;
    g+=`<circle cx="-16.3" cy="-27" r="2.9" style="fill:url(#gSk);${ST}"/><circle cx="16.3" cy="-27" r="2.9" style="fill:url(#gSk);${ST}"/>`;
    g+=`<rect x="-3" y="-54" width="6" height="5" rx="1.5" style="fill:url(#gSk)"/>`;
    if(o.collar)g+=`<path d="M-6.8 -52Q0 -47 6.8 -52L7.8 -47.5Q0 -43 -7.8 -47.5Z" style="fill:url(#gLead);stroke:${mx(INK,62)};stroke-width:.9"/>`;
    g+=`<circle cx="0" cy="-58" r="7.4" style="fill:url(#gSk);${ST}"/>`;
    g+=`<path d="M-7.6 -59Q-8 -67 0 -66.6 8 -67 7.6 -59Q3.5 -63 -3 -62 -5 -61.5 -7.6 -59Z" style="fill:${mx(INK,62)};stroke:${mx(INK,80)};stroke-width:.7"/>`;
    g+=`<circle cx="-2.7" cy="-57.8" r="1" style="fill:${INK}"/><circle cx="2.7" cy="-57.8" r="1" style="fill:${INK}"/><path d="M-2.6 -54.3Q0 -52.4 2.6 -54.3" style="fill:none;stroke:${INK};stroke-width:.9;stroke-linecap:round"/>`;
    if(o.gl)g+=`<circle cx="-2.9" cy="-57.8" r="2.5" style="fill:${mx(S,14)};stroke:${mx(INK,65)};stroke-width:.7"/><circle cx="2.9" cy="-57.8" r="2.5" style="fill:${mx(S,14)};stroke:${mx(INK,65)};stroke-width:.7"/><path d="M-0.4 -57.8H.4" style="stroke:${mx(INK,65)};stroke-width:.7"/>`;
    if(o.badge)g+=`<rect x="4.4" y="-45" width="5" height="6.2" rx="1" style="fill:${A};stroke:${mx(A,70,INK)};stroke-width:.8"/>`;
    return g+`</g>`;};
  const floor=(x1,x2,y)=>`<rect x="${x1}" y="${y}" width="${x2-x1}" height="7" rx="2" style="fill:url(#gFlr)"/><path d="M${x1} ${y}H${x2}" style="stroke:${mx(INK,38)};stroke-width:1.2;fill:none"/>`;
  /* sorgente: involucro su piedistallo con simbolo */
  const src=(x,fy,hh)=>`<ellipse cx="${x}" cy="${fy}" rx="20" ry="3" style="fill:${mx(INK,22)}"/><rect x="${x-5}" y="${fy-hh*.4}" width="10" height="${hh*.4}" style="fill:url(#gDev);${ST}"/><rect x="${x-14}" y="${fy-hh}" width="28" height="${hh*.62}" rx="6" style="fill:url(#gDev);${ST}"/><circle cx="${x}" cy="${f1(fy-hh*.69)}" r="8.6" style="fill:${mx(A,22)};stroke:${mx(A,70,INK)};stroke-width:1"/>`+tre(x,f1(fy-hh*.69),7,mx(A,90,INK));

  let o="";
  /* ================= 1. TEMPO ================= */
  const Y1=6,H1=176,F1=Y1+112;
  o+=panel(Y1,H1,"1","Tempo");
  const cx=62,cy=Y1+76,R=29;
  o+=`<ellipse cx="${cx}" cy="${cy+R+7}" rx="26" ry="3.5" style="fill:${mx(INK,20)}"/>`;
  o+=`<path d="M${cx-18} ${cy+R-1}L${cx-24} ${cy+R+6}M${cx+18} ${cy+R-1}L${cx+24} ${cy+R+6}" style="stroke:${mx(INK,60)};stroke-width:3;stroke-linecap:round;fill:none"/>`;
  o+=`<circle cx="${cx-19}" cy="${cy-R+2}" r="7" style="fill:url(#gRim);${ST}"/><circle cx="${cx+19}" cy="${cy-R+2}" r="7" style="fill:url(#gRim);${ST}"/>`;
  o+=`<circle cx="${cx}" cy="${cy}" r="${R}" style="fill:url(#gRim);stroke:${mx(INK,80)};stroke-width:1.4"/><circle cx="${cx}" cy="${cy}" r="${R-4.5}" style="fill:${mx(P,88,INK)};stroke:${mx(INK,35)};stroke-width:1"/>`;
  /* tempo trascorso: spicchio */
  const pt=(deg,L)=>{const a=deg*Math.PI/180;return `${f1(cx+L*Math.sin(a))} ${f1(cy-L*Math.cos(a))}`;};
  o+=`<path d="M${cx} ${cy}L${pt(0,R-6)}A${R-6} ${R-6} 0 0 1 ${pt(120,R-6)}Z" style="fill:${A};fill-opacity:.32;stroke:none"/>`;
  for(let k=0;k<12;k++){const a=k*30;o+=ln(`M${pt(a,R-8.5)}L${pt(a,k%3?R-6.5:R-11)}`,`stroke-width:${k%3?1:1.8}`);}
  o+=ln(`M${cx} ${cy}L${pt(120,R-9)}`,"stroke-width:1.5")+ln(`M${cx} ${cy}L${pt(0,R-7)}`,"stroke-width:2.2");
  o+=`<circle cx="${cx}" cy="${cy}" r="2.8" style="fill:${INK}"/><circle cx="${cx}" cy="${cy}" r="1" style="fill:${A}"/>`;
  o+=floor(150,368,F1);
  /* sorgente con alone e raggi */
  const sx=246,sy=F1-38;
  o+=`<circle cx="${sx}" cy="${sy}" r="30" style="fill:url(#gGlow)"/>`;
  [[-14,.5],[0,.55],[14,.5]].forEach(([d,op_])=>{o+=`<path d="M${sx-14} ${sy+d*.4}L${208} ${sy+d*1.1+4}" style="stroke:${A};stroke-width:1.2;stroke-opacity:${op_};stroke-linecap:round;fill:none"/>`;});
  o+=`<path d="M${sx+14} ${sy}L286 ${sy+4}" style="stroke:${A};stroke-width:1;stroke-opacity:.35;stroke-dasharray:3 3;fill:none"/>`;
  o+=src(sx,F1,50);
  o+=`<g class="anp"><circle cx="${sx}" cy="${sy}" r="3.2" style="fill:${A};stroke:none"/></g>`;
  o+=op(188,F1,74,{badge:1});
  o+=op(322,F1,54,{});
  o+=tx(188,F1+16,"vicina",{a:"middle"})+tx(322,F1+16,"lontana",{a:"middle"})+tx(sx,F1+16,"sorgente",{a:"middle"});
  o+=box(30,Y1+136,320,"meno tempo vicino alla sorgente","warn",{b:1});
  o+=hi(Y1,H1);

  /* ================= 2. DISTANZA ================= */
  const Y2=Y1+H1+8,H2=192,F2=Y2+104,Q=F2-30,sxx=44;
  o+=panel(Y2,H2,"2","Distanza");
  o+=floor(100,368,F2);
  /* cerchi che si allargano */
  o+=`<circle cx="${sxx}" cy="${Q}" r="34" style="fill:url(#gGlow)"/>`;
  [11,20,29].forEach(r=>{o+=`<circle cx="${sxx}" cy="${Q}" r="${r}" style="fill:none;stroke:${mx(A,38)};stroke-width:1;stroke-dasharray:3 3"/>`;});
  [0,1,2].forEach(i=>{o+=`<circle cx="${sxx}" cy="${Q}" r="5" style="fill:none;stroke:${A};stroke-width:1.6"><animate attributeName="r" values="5;32" dur="3s" begin="${-i}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="3s" begin="${-i}s" repeatCount="indefinite"/></circle>`;});
  /* cono di dose: si assottiglia con la distanza */
  const hh=d=>26/(1+Math.pow(d/62,2))+1;
  let up="",dn="";for(let x=58;x<=346;x+=12){up+=`${x} ${f1(Q-hh(x-sxx))} `;}for(let x=346;x>=58;x-=12){dn+=`${x} ${f1(Q+hh(x-sxx))} `;}
  o+=`<polygon points="${up}${dn}" style="fill:url(#gCone);stroke:${mx(A,55)};stroke-width:.8"/>`;
  o+=`<path d="M${sxx+10} ${Q}H346" style="stroke:${mx(A,80)};stroke-width:1;stroke-dasharray:2 3;fill:none"/><path class="fh" d="M352 ${Q}L344 ${Q-3.5}L344 ${Q+3.5}Z"/>`;
  [[132,"1 m",58],[192,"2 m",46],[312,"4 m",34]].forEach(([x,t,h])=>{o+=ln(`M${x} ${F2+1}V${F2+6}`)+tx(x,F2+20,t,{a:"middle"});});
  o+=`<g class="anp"><circle cx="${sxx}" cy="${Q}" r="8" style="fill:${mx(A,25)};stroke:${mx(A,70,INK)};stroke-width:1"/></g>`+tre(sxx,Q,6,mx(A,90,INK));
  o+=op(132,F2,72,{badge:1,gl:1})+op(192,F2,56,{})+op(312,F2,40,{});
  o+=tx(sxx,F2+20,"sorgente",{a:"middle"});
  o+=box(20,Y2+130,340,["allontanarsi riduce molto la dose:","per una sorgente puntiforme la dose cala circa con","l'inverso del quadrato della distanza"],"info",{b:1});
  o+=hi(Y2,H2,"s2");

  /* ================= 3. SCHERMO ================= */
  const Y3=Y2+H2+8,H3=210,F3=Y3+146,sy3=F3-40;
  o+=panel(Y3,H3,"3","Schermo");
  o+=floor(14,368,F3);
  /* raggi: i bassi si fermano sul piombo, gli alti sul muro */
  const stop=(x,y)=>`<path d="M${x} ${y-3}V${y+3}" style="stroke:${A};stroke-width:2;stroke-linecap:round"/>`;
  const rays=[[148,F3-12],[148,F3-30],[200,F3-62],[200,F3-78],[200,F3-100]];
  o+=`<circle cx="46" cy="${sy3}" r="26" style="fill:url(#gGlow)"/>`;
  rays.forEach(([x,y])=>{o+=`<path d="M58 ${sy3}L${x-2} ${y}" style="stroke:${A};stroke-width:1.3;stroke-linecap:round;fill:none"/>`+stop(x,y);});
  /* sorgente su tubo */
  o+=src(46,F3,58);
  o+=`<g class="anp"><circle cx="46" cy="${sy3}" r="3.2" style="fill:${A}"/></g>`;
  /* paravento di piombo */
  o+=`<ellipse cx="158" cy="${F3}" rx="14" ry="2.6" style="fill:${mx(INK,24)}"/><rect x="150" y="${F3-50}" width="9" height="50" rx="1.5" style="fill:url(#gLead);stroke:${mx(INK,62)};stroke-width:1"/><path d="M152.5 ${F3-47}V${F3-3}" style="stroke:${mx(P,60)};stroke-width:1;fill:none;stroke-opacity:.55"/><path d="M146 ${F3}H163" style="stroke:${mx(INK,62)};stroke-width:2.4;stroke-linecap:round"/>`;
  /* muro di cemento con vetro piombato */
  const WX=202,WW=34,WT=F3-108;
  o+=`<rect x="${WX}" y="${WT}" width="${WW}" height="${F3-WT}" style="fill:url(#gBrick);${ST}"/><rect x="${WX}" y="${WT}" width="${WW}" height="${F3-WT}" style="fill:url(#pBr)"/>`;
  o+=`<rect x="${WX-3}" y="${F3-90}" width="${WW+6}" height="38" rx="2" style="fill:${mx(INK,50)};stroke:${mx(INK,75)};stroke-width:1"/><rect x="${WX+1}" y="${F3-86}" width="${WW-2}" height="30" style="fill:url(#gGlass);stroke:${mx(S,60)};stroke-width:.8"/><path d="M${WX+6} ${F3-58}L${WX+14} ${F3-84}M${WX+14} ${F3-58}L${WX+22} ${F3-84}" style="stroke:${mx(P,55)};stroke-width:1.6;fill:none;stroke-opacity:.5"/>`;
  /* operatore dietro il muro */
  o+=op(312,F3,72,{apron:1,collar:1,badge:1,gl:1});
  o+=tx(154,F3+16,"piombo",{a:"middle"})+tx(219,F3+16,"cemento",{a:"middle"})+tx(312,F3+16,"grembiule",{a:"middle"});
  o+=box(20,Y3+172,340,"piombo e cemento fermano i raggi; il grembiule li attenua","info",{b:1});
  o+=hi(Y3,H3,"s3");

  /* ================= 4. ALARA ================= */
  const Y4=Y3+H3+8,H4=200;
  o+=panel(Y4,H4,"4","ALARA");
  o+=tx(190,Y4+46,"dose tanto bassa quanto ragionevolmente ottenibile",{a:"middle",b:1});
  const gx=190,gy=Y4+140,GR_=58;
  const ap=(t,r)=>`${f1(gx-r*Math.cos(t*Math.PI))} ${f1(gy-r*Math.sin(t*Math.PI))}`;
  const arc=(t0,t1,r,col,w)=>`<path d="M${ap(t0,r)}A${r} ${r} 0 0 1 ${ap(t1,r)}" style="fill:none;stroke:${col};stroke-width:${w};stroke-linecap:butt"/>`;
  o+=`<path d="M${ap(0,GR_+13)}A${GR_+13} ${GR_+13} 0 0 1 ${ap(1,GR_+13)}L${ap(1,GR_-13)}A${GR_-13} ${GR_-13} 0 0 0 ${ap(0,GR_-13)}Z" style="fill:${mx(INK,10)};stroke:${mx(INK,40)};stroke-width:1.2"/>`;
  o+=arc(0,.6,GR_,mx(GR,55,A),16)+arc(.6,.8,GR_,mx(A,66),16)+arc(.8,1,GR_,mx("color-mix(in srgb,var(--vital) 65%,var(--amber))",62),16);
  o+=arc(0,1,GR_+5,mx(P,70),1.4).replace('stroke-width:1.4','stroke-width:1.4;stroke-opacity:.35');
  for(let k=0;k<=10;k++){const t=k/10;o+=`<path d="M${ap(t,GR_-12)}L${ap(t,GR_-17)}" style="stroke:${mx(INK,55)};stroke-width:${k%5?.8:1.4};fill:none"/>`;}
  o+=`<path d="M${ap(.8,GR_-17)}L${ap(.8,GR_+17)}" class="dash" style="fill:none;stroke-width:2"/>`;
  const lx=gx-(GR_+22)*Math.cos(.8*Math.PI),ly=gy-(GR_+22)*Math.sin(.8*Math.PI);
  o+=tx(f1(lx-4),f1(ly-2),"limite",{a:"start"});
  const nt=.32,na=nt*Math.PI,nx=gx-(GR_-6)*Math.cos(na),ny=gy-(GR_-6)*Math.sin(na);
  o+=`<path d="M${gx+1.5} ${gy+2}L${f1(nx+1.5)} ${f1(ny+2)}" style="stroke:${mx(INK,25)};stroke-width:3;stroke-linecap:round;fill:none"/>`;
  o+=`<path d="M${gx} ${gy}L${f1(nx)} ${f1(ny)}" style="stroke:${INK};stroke-width:2.6;stroke-linecap:round;fill:none"/><circle cx="${gx}" cy="${gy}" r="6" style="fill:url(#gRim);stroke:${mx(INK,80)};stroke-width:1.2"/><circle cx="${gx}" cy="${gy}" r="2" style="fill:${A}"/>`;
  o+=tx(gx-GR_-20,gy-4,"dose ALARA",{a:"end"});
  o+=box(30,Y4+H4-46,320,"limite di legge per il pubblico: 1 mSv all'anno","warn");

  const VH=Y4+H4+6;
  return `<svg viewBox="0 0 380 ${VH}" role="img" aria-label="Radioprotezione: i tre principi e ALARA, in quattro pannelli. 1 Tempo: un orologio e due persone, una lontana e una vicina a una sorgente; meno tempo vicino alla sorgente. 2 Distanza: una sorgente con cerchi che si allargano; una scala con 1 metro, 2 metri e 4 metri e la dose come un cono che si assottiglia; allontanarsi riduce molto la dose, che cala con l'inverso del quadrato della distanza. 3 Schermo: piombo e cemento fermano i raggi; una persona dietro la barriera indossa un grembiule. 4 ALARA: una scala con il marcatore sotto il limite, dose tanto bassa quanto ragionevolmente ottenibile; limite di legge per il pubblico: 1 mSv all'anno.">${defs}${o}</svg>`;
 })()},
{id:"fig-radiodiagnostica-dosi",wide:1,t:"Dose efficace di alcuni esami: quanto pesa ciascuno",c:"Dosi tipiche; la dose dipende dal protocollo: una TC del torace può essere molto più bassa. Barre in scala lineare (ogni tacca 5 mSv): le radiografie del torace e del cranio sono troppo piccole per essere disegnate. Per le TC, la serie di fette è la ragione della dose più alta. I tempi di radiazione naturale di fondo (3 giorni, 11 giorni, 7 mesi) sono nella tabella del Volume 2, p. 334.",enc:["dosi-radiodiagnostica"],gl:["Dose efficace"],st:/radiodiagn|dose|TC|raggi|mSv/i,svg:(()=>{
  const INK="var(--ink)",SC="var(--scrub)",AM="var(--amber)",V="var(--vital)",OK="var(--ok)",PA="var(--paper)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||PA})`;
  const E=s=>String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const tx=(x,y,s,o={})=>`<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}"${o.s?` style="font-size:11px${o.i?";font-style:italic":""};fill:${mx("var(--muted)",75,INK)}"`:""}>${E(s)}</text>`;
  const BN="#f1ebdf",DK="#0b0907",AMB="#f2b24a";
  const bone=(o,s,w)=>`fill:${BN};fill-opacity:${o}${s?`;stroke:${BN};stroke-opacity:${s};stroke-width:${w||1}`:""}`;
  const line=(o,w)=>`fill:none;stroke:${BN};stroke-opacity:${o};stroke-width:${w||1};stroke-linecap:round;stroke-linejoin:round`;
  const dark=o=>`fill:${DK};fill-opacity:${o}`;
  const mir=s=>`<g transform="translate(60 0) scale(-1 1)">${s}</g>`;
  /* ---- lastre 60x58 ---- */
  const torace=
    `<path d="M5 58V25Q6 13 19 10L24 5H36L41 10Q54 13 55 25V58Z" style="${bone(.1,.25)}"/>`
    +mir(`<path d="M8 19Q6 34 10 46Q18 51 27 46L27.5 21Q18 11 8 19Z" style="${dark(.6)}"/>`)
    +`<path d="M8 19Q6 34 10 46Q18 51 27 46L27.5 21Q18 11 8 19Z" style="${dark(.6)}"/>`
    +`<path d="M29 11Q18 8 7 14M31 11Q42 8 53 14" style="${line(.85,1.7)}"/>`
    +[0,1,2,3,4,5].map(i=>{const y=16+i*5.6;return `<path d="M28 ${y}Q18 ${y-2} ${9-i*.2} ${y+8+i*.3}" style="${line(.5,1)}"/>`+mir(`<path d="M28 ${y}Q18 ${y-2} ${9-i*.2} ${y+8+i*.3}" style="${line(.5,1)}"/>`)}).join("")
    +`<path d="M30 6V57" style="${line(.4,3)}"/>`
    +`<path d="M29 24Q36 22 40 32Q42 44 34 47Q28 46 28 38Z" style="${bone(.28,.5,.8)}"/>`
    +`<path d="M12 50Q20 47 28 49M48 50Q40 47 32 49" style="${line(.3,1)}"/>`;
  const cranio=
    `<ellipse cx="30" cy="22" rx="19.5" ry="20" style="${bone(.14,.9,1.4)}"/>`
    +`<ellipse cx="30" cy="22" rx="16.5" ry="17" style="${line(.28,.8)}"/>`
    +`<path d="M30 4V16" style="${line(.35,.8)}"/>`
    +[[22.5],[37.5]].map(a=>`<circle cx="${a[0]}" cy="26" r="5.2" style="${dark(.85)};stroke:${BN};stroke-opacity:.85;stroke-width:1.2"/>`).join("")
    +`<path d="M30 29L26.5 38H33.5Z" style="${dark(.8)};stroke:${BN};stroke-opacity:.5;stroke-width:.8;stroke-linejoin:round"/>`
    +`<path d="M13.5 29Q13.5 38 19 42M46.5 29Q46.5 38 41 42" style="${line(.7,1.2)}"/>`
    +`<ellipse cx="19" cy="36" rx="3.4" ry="3" style="${dark(.4)}"/><ellipse cx="41" cy="36" rx="3.4" ry="3" style="${dark(.4)}"/>`
    +`<path d="M17 42Q17 55 30 56Q43 55 43 42" style="${bone(.1,.85,1.2)}"/>`
    +`<path d="M22 43.5H38" style="${line(.8,2.6)};stroke-dasharray:1.6 .9"/>`;
  let colonna=`<path d="M16 0H22L26 58H14Z" style="${bone(.07)}"/><path d="M44 0H38L34 58H46Z" style="${bone(.07)}"/>`;
  for(let i=0;i<5;i++){const y=2+i*10.8,w=12+i*1.5,x=30-w/2;
    colonna+=`<path d="M${x-6} ${y+1.5}H${x}M${x+w} ${y+1.5}H${x+w+6}" style="${line(.7,1.8)}"/><rect x="${x}" y="${y}" width="${w}" height="8" rx="2" style="${bone(.34,.85,1)}"/><ellipse cx="${27.2}" cy="${y+4}" rx="1" ry="1.4" style="${dark(.8)}"/><ellipse cx="${32.8}" cy="${y+4}" rx="1" ry="1.4" style="${dark(.8)}"/><path d="M30 ${y+1}V${y+7}" style="${line(.7,.9)}"/>`}
  const wing=`<path d="M2 7Q8 0 19 5Q25 9 26 22L24 33Q14 34 9 27Q2 19 2 7Z" style="${bone(.18,.8,1)}"/><path d="M8 9Q14 7 19 12" style="${line(.35,.8)}"/><ellipse cx="15" cy="44" rx="4.3" ry="5.6" style="${dark(.8)};stroke:${BN};stroke-opacity:.6;stroke-width:1"/><path d="M22 34Q23 43 29 46" style="${line(.7,1.3)}"/><path d="M10 34Q7 44 13 51Q19 53 22 49" style="${line(.55,1.2)}"/><circle cx="13" cy="31" r="6" style="${bone(.32,.9,1.1)}"/><path d="M9 36L3 45" style="${line(.6,4)}"/><path d="M2 44Q1 47 4 48" style="${line(.8,2.4)}"/>`;
  const pelvi=wing+mir(wing)+`<path d="M25 5H35L33 27Q30 34 27 27Z" style="${bone(.3,.8,1)}"/><path d="M28 25Q30 29 32 25" style="${line(.8,.8)}"/><circle cx="28.5" cy="11" r=".9" style="${dark(.7)}"/><circle cx="31.5" cy="11" r=".9" style="${dark(.7)}"/><circle cx="29" cy="17" r=".9" style="${dark(.7)}"/><circle cx="31" cy="17" r=".9" style="${dark(.7)}"/><rect x="28" y="45" width="4" height="2.5" rx="1" style="${bone(.5)}"/>`;
  /* TC: gantry (40x58) + pila di fette (a destra) */
  const sec=(cx,cy,rx,ry,kind)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" style="${bone(.22,.75,.8)}"/>`+(kind==="t"
    ?`<ellipse cx="${cx-rx*.42}" cy="${cy}" rx="${rx*.28}" ry="${ry*.6}" style="${dark(.8)}"/><ellipse cx="${cx+rx*.42}" cy="${cy}" rx="${rx*.28}" ry="${ry*.6}" style="${dark(.8)}"/>`
    :`<ellipse cx="${cx-rx*.55}" cy="${cy}" rx="${rx*.2}" ry="${ry*.45}" style="${bone(.8)}"/><ellipse cx="${cx+rx*.55}" cy="${cy}" rx="${rx*.2}" ry="${ry*.45}" style="${bone(.8)}"/><rect x="${cx-1.4}" y="${cy-ry*.35}" width="2.8" height="${ry*.7}" rx="1" style="${bone(.7)}"/>`);
  const tc=kind=>{
    let g=`<rect x="1.5" y="5" width="36" height="41" rx="9" style="fill:url(#rd-gan);stroke:${BN};stroke-opacity:.55;stroke-width:1"/>`
     +`<circle cx="19.5" cy="26" r="13.5" style="fill:#1b1713;stroke:${BN};stroke-opacity:.5;stroke-width:1"/>`
     +`<circle cx="19.5" cy="26" r="11.5" style="fill:${DK};stroke:${BN};stroke-opacity:.3;stroke-width:.8"/>`
     +`<circle cx="19.5" cy="26" r="16.2" style="fill:none;stroke:${BN};stroke-opacity:.45;stroke-width:1;stroke-dasharray:2.4 2.4"/>`
     +`<circle cx="7" cy="10" r="1.4" style="${bone(.7)}"/><circle cx="32" cy="10" r="1.4" style="${bone(.7)}"/>`
     +sec(19.5,30.5,7.2,4.6,kind)
     +`<rect x="1" y="35.4" width="38" height="3" rx="1.5" style="fill:#c9c0b0"/><rect x="14" y="46" width="11" height="6" style="fill:#8d8576"/><rect x="7" y="52" width="25" height="3.4" rx="1.7" style="fill:#a79f8f"/>`
     +`<path d="M33.5 26H41" style="${line(.5,1)};stroke-dasharray:2 1.6"/><path d="M40 23.6L43 26L40 28.4" style="${line(.7,1)}"/>`;
    [0,1,2].map(i=>{
      const y=4+i*18,p=`M43 ${y+13}L46.5 ${y}H59L55.5 ${y+13}Z`,cx=51.5,cy=y+6.5;
      g+=`<path d="${p}" style="${bone(.1,.5,.8)}"/>`+sec(cx,cy,4.4,2.8,kind)
        +`<g class="ans${i?" s"+(i+1):""}"><path d="${p}" style="fill:${AMB};fill-opacity:.35;stroke:${AMB};stroke-width:1.8;stroke-linejoin:round"/></g>`;
    });
    return g;
  };
  /* ---- righe ---- */
  const X0=88,K=12,TW=240;
  const pill=(xr,y,t,c)=>{const w=Math.round(t.length*6.5+22);return '<rect x="'+(xr-w)+'" y="'+y+'" width="'+w+'" height="22" rx="11" style="fill:'+mx(c,16)+';stroke:'+c+';stroke-opacity:.55;stroke-width:1"/>'+tx(xr-w/2,y+15.5,t,{a:"middle",b:1})};
  const row=(i,sil,name,dose,w,col,small,bottom,range)=>{
    const y0=36+i*84,ty=y0+34;
    let r=`<rect x="8" y="${y0}" width="364" height="76" rx="16" style="fill:${mx(INK,2.5)};stroke:${INK};stroke-opacity:.12;stroke-width:1;filter:url(#rd-sh)"/>`
      +`<rect class="vf k${i+1}" x="8" y="${y0}" width="364" height="76" rx="16" style="fill:${mx(AM,11)};stroke:${AM};stroke-opacity:.8;stroke-width:1.5"/>`
      +`<circle cx="44" cy="${y0+38}" r="42" style="fill:url(#rd-glow)"/><g transform="translate(14 ${y0+9})"><rect width="60" height="58" rx="12" style="fill:url(#rd-pl);stroke:${INK};stroke-opacity:.35;stroke-width:1;filter:url(#rd-sh2)"/><g clip-path="url(#rd-cl)">${sil}</g></g>`
      +pill(364,y0+10,dose,col)+tx(X0,y0+26,name,{b:1})
      +`<rect x="${X0}" y="${ty}" width="${TW}" height="14" rx="7" style="fill:${INK};fill-opacity:.07;stroke:${INK};stroke-opacity:.14;stroke-width:1"/>`;
    if(small){r+=`<rect x="${X0}" y="${ty}" width="3" height="14" rx="1.5" style="fill:${col}"/>`+tx(X0+10,ty+11,"troppo piccolo per la scala",{s:1,i:1})}
    else{
      r+=`<rect x="${X0}" y="${ty}" width="${range?K*10:w}" height="14" rx="7" style="fill:${col}"/>`;
      if(range)r+=`<rect x="${X0+K*10-3}" y="${ty}" width="${K*10+3}" height="14" rx="7" style="fill:${col};fill-opacity:.4"/>`;
      r+=`<rect x="${X0+1}" y="${ty+1.5}" width="${(range?K*20:w)-2}" height="3.5" rx="1.7" style="fill:#fff;fill-opacity:.2"/>`;
    }
    if(!small)for(const v of [5,10,15])r+=`<path d="M${X0+K*v} ${ty}V${ty+14}" style="stroke:${PA};stroke-opacity:.65;stroke-width:1"/>`;
    r+=tx(X0,y0+66,bottom,{s:1});
    return r;
  };
  const GR=mx(OK,82),AR=mx(AM,88),RD=mx(V,66,AM);
  let o=`<defs><filter id="rd-sh" x="-5%" y="-15%" width="110%" height="145%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#3a2a10" flood-opacity=".14"/></filter><filter id="rd-sh2" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="2" stdDeviation="2.2" flood-color="#3a2a10" flood-opacity=".18"/></filter><radialGradient id="rd-glow"><stop offset="0" style="stop-color:var(--amber);stop-opacity:.22"/><stop offset="1" style="stop-color:var(--amber);stop-opacity:0"/></radialGradient><linearGradient id="rd-pl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2e2a25"/><stop offset="1" stop-color="#14110f"/></linearGradient><linearGradient id="rd-gan" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6a6359"/><stop offset="1" stop-color="#35302a"/></linearGradient><clipPath id="rd-cl"><rect width="60" height="58" rx="12"/></clipPath></defs>`;
  o+=tx(16,22,"Dose efficace tipica per esame (mSv)")+`<path d="M14 29H366" style="stroke:${INK};stroke-opacity:.18;stroke-width:1"/>`;
  o+=row(0,torace,"Radiografia del torace","0,02 mSv",0,GR,true,"tempo di radiazione naturale di fondo: 3 giorni");
  o+=row(1,cranio,"Radiografia del cranio","0,07 mSv",0,GR,true,"tempo di radiazione naturale di fondo: 11 giorni");
  o+=row(2,colonna,"Radiografia della colonna lombare","1,3 mSv",15.6,AR,false,"tempo di radiazione naturale di fondo: 7 mesi");
  o+=row(3,pelvi,"Radiografia della pelvi","0,7 mSv",8.4,AR,false,"tempo di fondo: 4 mesi");
  o+=row(4,tc("t"),"TC del torace","circa 8 mSv",96,RD,false,"TC: serie di fette, dose più alta");
  o+=row(5,tc("p"),"TC del bacino","da circa 10 a circa 20 mSv",240,RD,false,"TC: serie di fette, dose più alta",true);
  const AY=36+5*84+76+22;
  o+=`<path d="M${X0} ${AY}H${X0+TW}" style="stroke:${INK};stroke-opacity:.65;stroke-width:1.2"/>`
    +[0,5,10,15,20].map(v=>`<path d="M${X0+K*v} ${AY}V${AY+6}" style="stroke:${INK};stroke-opacity:.65;stroke-width:1.2"/>`+tx(X0+K*v,AY+19,String(v),{a:"middle",s:1})).join("")
;
  o+=tx(X0,AY+36,"scala lineare, mSv",{s:1});
  return `<svg viewBox="0 0 380 596" role="img" aria-label="Sei esami con silhouette e barre in scala: radiografia del torace 0,02 mSv, cranio 0,07, colonna lombare 1,3, pelvi 0,7, TC del torace circa 8, TC del bacino da circa 10 a circa 20 mSv. Le radiografie del torace e del cranio sono troppo piccole per la scala.">${o}</svg>`;
})()},
{id:"fig-ipoacusia-weber-rinne",wide:1,t:"Ipoacusia: dove sta il problema e come lo orientano Weber e Rinne",c:"Tavola illustrata originale in tre scene. (1) Sezione schematica dell'orecchio con le tre sedi del problema: trasmissiva (canale, timpano, ossicini), neurosensoriale (coclea e nervo acustico) e mista (le due cause insieme). (2) Test di Weber: il diapason sulla fronte; il suono resta al centro nell'udito normale, va verso l'orecchio che sente peggio nella perdita trasmissiva e verso quello che sente meglio nella neurosensoriale. (3) Test di Rinne: diapason sulla mastoide e poi davanti al canale; la via aerea (AC) vince sulla ossea (BC) nel normale, la via ossea vince nella perdita trasmissiva, l'AC resta maggiore come nel normale ma entrambe le vie sono ridotte nella neurosensoriale. Il diapason orienta, non sostituisce l'audiometria.",enc:["ipoacusia","orl"],gl:["Test di Weber","Test di Rinne","Ipoacusia neurosensoriale","Ipoacusia trasmissiva (di trasmissione)"],st:/weber|rinne|ipoacusi|diapason|sordit/i,svg:(()=>{
  const E=FT.e;
  const S="var(--ok)",A="var(--amber)",V="var(--vital)",INK="var(--ink)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const OL=mx(INK,58);
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=13,fs=o.fs||11;
    return `<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:${fs}px">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?lh:0}">${E(t)}</tspan>`).join("")}</text>`;};
  /* riga di testo con prefisso in grassetto (fino ai due punti) */
  const tl=(x,y,lines,nb)=>`<text class="ft" x="${x}" y="${y}" style="font-size:11px">${lines.map((t,i)=>{const b=i===0&&nb?`<tspan class="fb" style="font-weight:700">${E(t.slice(0,nb))}</tspan>${E(t.slice(nb))}`:E(t);return `<tspan x="${x}" dy="${i?13:0}">${b}</tspan>`}).join("")}</text>`;
  const pill=(x,y,s,c)=>{const w=s.length*6.1+16;return `<rect x="${(x-w/2).toFixed(1)}" y="${y}" width="${w.toFixed(1)}" height="19" rx="9.5" style="fill:var(--paper);stroke:${mx(c||INK,50)};stroke-width:1"/>`+tx(x,y+13.5,s,{a:"middle",b:1});};
  const lk=(d,c,w)=>`<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w||1};stroke-linecap:round;stroke-linejoin:round"/>`;
  const defs=`<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity=".14"/></filter>`
   +`<radialGradient id="hl"><stop offset="0" style="stop-color:${A};stop-opacity:.22"/><stop offset="1" style="stop-color:${A};stop-opacity:0"/></radialGradient></defs>`;
  const panel=(y,h,n,title)=>`<rect x="40" y="${y}" width="336" height="${h}" rx="22" style="fill:${mx(A,6)};stroke:${mx(INK,14)};stroke-width:1;filter:url(#sh)"/><circle cx="22" cy="${y+22}" r="11" style="fill:var(--paper);stroke:${S};stroke-width:1.3"/>`+tx(22,y+26.5,n,{a:"middle",b:1})+tx(56,y+25,title,{b:1,fs:13});
  const waveC=(cx,cy,rm,c,d0)=>[0,.8,1.6].map(b=>`<circle cx="${cx}" cy="${cy}" r="5" opacity="0" style="fill:none;stroke:${c};stroke-width:1.2"><animate attributeName="r" values="5;${rm}" dur="2.4s" begin="${(d0||0)+b}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="2.4s" begin="${(d0||0)+b}s" repeatCount="indefinite"/></circle>`).join("");
  /* diapason: manico in basso a (0,0), rebbi in alto */
  const fork=(c)=>`<path d="M0 0V-16" style="fill:none;stroke:${mx(INK,50)};stroke-width:3;stroke-linecap:round"/><path d="M-4.5 -34V-20Q-4.5 -14 0 -14Q4.5 -14 4.5 -20V-34" style="fill:none;stroke:${mx(INK,62)};stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round"/><path d="M-4.5 -34V-22M4.5 -34V-22" style="fill:none;stroke:var(--paper);stroke-opacity:.5;stroke-width:.8"/>`;
  /* testa frontale centrata in (0,0); s scala */
  const headF=(cx,cy,s,full)=>{
    let g=`<g transform="translate(${cx} ${cy}) scale(${s})">`;
    if(full)g+=`<path d="M-13 30V50H13V30Z" style="fill:${mx(A,30)};stroke:${OL};stroke-width:1.2;stroke-linejoin:round"/><path d="M-46 62Q-42 50 -13 47H13Q42 50 46 62Z" style="fill:${mx(INK,16)};stroke:${OL};stroke-width:1.2;stroke-linejoin:round"/>`;
    g+=`<ellipse cx="-31" cy="3" rx="5.5" ry="9" style="fill:${mx(A,44)};stroke:${OL};stroke-width:${1.2/s}"/><ellipse cx="31" cy="3" rx="5.5" ry="9" style="fill:${mx(A,44)};stroke:${OL};stroke-width:${1.2/s}"/>`;
    g+=`<ellipse cx="0" cy="0" rx="30" ry="38" style="fill:${mx(A,30)};stroke:${OL};stroke-width:${1.3/s}"/>`;
    g+=`<path d="M-30 -6C-34 -46 34 -46 30 -6C24 -26 -24 -26 -30 -6Z" style="fill:${mx(INK,40)};stroke:${OL};stroke-width:${1.2/s};stroke-linejoin:round"/>`;
    g+=`<circle cx="-11" cy="-3" r="${full?2:2.4}" style="fill:${OL}"/><circle cx="11" cy="-3" r="${full?2:2.4}" style="fill:${OL}"/>`;
    if(full)g+=`<path d="M0 -1L-3.5 11H3.5" style="fill:none;stroke:${mx(INK,45)};stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round"/><path d="M-8 21Q0 26 8 21" style="fill:none;stroke:${mx(INK,55)};stroke-width:1.4;stroke-linecap:round"/>`;
    return g+`</g>`;};
  /* testa di profilo, rivolta a destra, in riquadro 0..120 x 0..130 */
  const headP=()=>`<path d="M40 130C38 114 28 102 25 82C20 48 40 20 68 20C94 20 108 42 106 62L113 78C115 82 111 84 109 84L109 90C111 93 109 96 107 97C109 100 107 104 103 105C101 113 97 117 91 119L91 130Z" style="fill:${mx(A,30)};stroke:${OL};stroke-width:1.4;stroke-linejoin:round"/>`
    +`<path d="M25 82C18 46 38 18 70 20C98 22 108 44 106 60C96 42 80 38 62 40C46 42 36 56 36 78Z" style="fill:${mx(INK,40)};stroke:${OL};stroke-width:1.2;stroke-linejoin:round"/>`
    +`<circle cx="94" cy="62" r="2.2" style="fill:${OL}"/>`
    +`<path d="M44 66C36 64 34 78 38 88C40 94 46 96 49 90C52 86 50 72 44 66Z" style="fill:${mx(A,48)};stroke:${OL};stroke-width:1.2;stroke-linejoin:round"/><path d="M45 74C42 78 44 84 47 86" style="fill:none;stroke:${mx(INK,45)};stroke-width:1;stroke-linecap:round"/>`;
  /* riga confronto */
  const row=(y,h,c,thumb,lines,nb,cls)=>{
    const n=lines.length,y0=y+h/2-(n-1)*6.5+4;
    return `<rect x="46" y="${y}" width="324" height="${h}" rx="18" style="fill:${mx(c,10)};stroke:${mx(c,38)};stroke-width:1"/>`+thumb+tl(126,y0,lines,nb)
     +`<rect class="${cls}" x="46" y="${y}" width="324" height="${h}" rx="18" style="fill:${mx(c,24)};fill-opacity:.16;stroke:${c};stroke-width:1.8"/>`;};
  const arr=(x1,x2,y,c)=>{const d=x2>x1?-1:1;return lk(`M${x1} ${y}H${x2}`,c,2.2)+`<path d="M${x2} ${y}l${d*-1*-7} -4.5v9Z" style="fill:${c}"/>`;};
  let o=defs;
  o+=`<path d="M22 30V1062" style="fill:none;stroke:${mx(S,55)};stroke-width:2;stroke-dasharray:2 4;stroke-linecap:round"/>`;

  /* ============ 1. dove sta il problema ============ */
  const P1=6;
  o+=panel(P1,268,"1","Dove sta il problema");
  let s=`<g transform="translate(0 ${P1})">`;
  s+=`<rect x="46" y="34" width="158" height="98" rx="20" style="fill:${mx(A,16)};stroke:${mx(A,45)};stroke-width:1"/><rect x="208" y="34" width="162" height="98" rx="20" style="fill:${mx(V,13)};stroke:${mx(V,42)};stroke-width:1"/>`;
  s+=`<rect class="ans" x="46" y="34" width="158" height="98" rx="20" style="fill:none;stroke:${A};stroke-width:2"/><rect class="ans s2" x="208" y="34" width="162" height="98" rx="20" style="fill:none;stroke:${V};stroke-width:2"/><rect class="ans s3" x="46" y="34" width="324" height="98" rx="20" style="fill:none;stroke:${INK};stroke-width:1.6;stroke-dasharray:4 4"/>`;
  /* onde che entrano */
  [[54,.5],[61,.35],[68,.2]].forEach((w,i)=>{const cl=i?(i===1?"ans s2":"ans s3"):"ans";s+=`<path d="M${w[0]} 70Q${w[0]+8} 84 ${w[0]} 98" style="fill:none;stroke:${mx(A,70)};stroke-width:1.6;stroke-linecap:round;opacity:${w[1]+.3}"/>`});
  s+=`<path class="anp" d="M80 66Q88 84 80 102" style="fill:none;stroke:${A};stroke-width:1.6;stroke-linecap:round"/>`;
  /* padiglione e canale */
  s+=`<path d="M100 60C78 54 72 78 79 92C84 104 92 108 100 102L100 94L98 78Z" style="fill:${mx(A,44)};stroke:${OL};stroke-width:1.3;stroke-linejoin:round"/>`;
  s+=`<rect x="100" y="76" width="50" height="17" style="fill:${mx(INK,7)}"/>`+lk("M100 76H150M100 93H150",OL,1.6);
  s+=`<path d="M150 72Q157 84.5 150 97" style="fill:none;stroke:${mx(A,75,INK)};stroke-width:3.2;stroke-linecap:round"/>`;
  s+=`<rect x="154" y="62" width="48" height="44" rx="14" style="fill:var(--paper);fill-opacity:.55;stroke:${mx(INK,30)};stroke-width:1;stroke-dasharray:3 3"/>`;
  s+=lk("M153 85L166 77",mx(INK,62),4.6)+lk("M153 85L166 77",mx("var(--paper)",100),1.6).replace("stroke:"+mx("var(--paper)",100),"stroke:var(--paper);stroke-opacity:.5")
    +lk("M166 77L178 87",mx(INK,62),4.6)+lk("M178 87H196",mx(INK,62),4.6)+`<circle cx="198" cy="87" r="4.4" style="fill:var(--paper);stroke:${mx(INK,62)};stroke-width:1.6"/>`;
  /* coclea */
  s+=`<circle cx="232" cy="84" r="23" style="fill:${mx(V,22)};stroke:${OL};stroke-width:1.4"/>`;
  s+=lk("M232 64A20 20 0 1 1 212 84A13 13 0 1 1 232 97A8 8 0 1 1 224 85A3.5 3.5 0 1 1 230.5 86",mx(INK,60),1.6);
  /* nervo */
  s+=lk("M252 72C270 56 290 58 304 68C322 80 342 70 356 60",mx(V,35),6.5)+lk("M252 72C270 56 290 58 304 68C322 80 342 70 356 60",mx(V,75,INK),2.2)+`<circle cx="358" cy="59" r="5" style="fill:${mx(V,45)};stroke:${OL};stroke-width:1.1"/>`;
  /* etichette */
  s+=tx(125,50,"canale",{a:"middle"})+lk("M125 54V72",mx(INK,40))+tx(182,50,"ossicini",{a:"middle"})+lk("M182 54V70",mx(INK,40))+tx(305,50,"nervo acustico",{a:"middle"})+lk("M305 54V63",mx(INK,40));
  s+=tx(150,124,"timpano",{a:"middle"})+lk("M150 99V108",mx(INK,40))+tx(236,124,"coclea",{a:"middle"})+lk("M236 109V111",mx(INK,40));
  s+=lk("M52 142V148H364V142",mx(INK,55),1.2)+pill(208,139,"mista",INK).replace(/y="139"/,'y="139"');
  /* righe */
  const r1=[[154,40,A,"Trasmissiva",["Trasmissiva: canale, timpano, ossicini","per esempio cerume o otite media con versamento"],12],[200,26,V,"",["Neurosensoriale: coclea e nervo acustico"],16],[232,26,INK,"",["Mista: le due cause insieme"],6]];
  r1.forEach(r=>{const [y,h,c,,ls,nb]=r;s+=`<rect x="46" y="${y}" width="324" height="${h}" rx="${h>30?18:13}" style="fill:${mx(c,c===INK?7:11)};stroke:${mx(c,38)};stroke-width:1"/><circle cx="64" cy="${y+h/2}" r="6" style="fill:${c===INK?mx(INK,25):mx(c,70)};stroke:${c===INK?mx(INK,60):c};stroke-width:1.2;${c===INK?"stroke-dasharray:2 2":""}"/>`+tl(78,y+h/2-(ls.length-1)*6.5+4,ls,nb)});
  s+=`</g>`;o+=s;

  /* ============ 2. Weber ============ */
  const P2=286;
  o+=panel(P2,374,"2","Test di Weber");
  s=`<g transform="translate(0 ${P2})">`;
  s+=`<circle cx="208" cy="90" r="82" style="fill:url(#hl)"/>`;
  /* diapason sulla fronte e onde */
  s+=`<g transform="translate(208 78)"><g transform="scale(1.3)">${fork()}</g></g>`;
  s+=waveC(208,54,34,A);
  s+=lk("M180 52Q172 60 180 68M236 52Q244 60 236 68",mx(A,60),1.4);
  s+=headF(208,112,1.06,true);
  s+=lk("M208 80C200 90 188 96 178 108",mx(A,70),1.2).replace("stroke-linecap:round","stroke-linecap:round;stroke-dasharray:3 3")+lk("M208 80C216 90 228 96 238 108",mx(A,70),1.2).replace("stroke-linecap:round","stroke-linecap:round;stroke-dasharray:3 3");
  /* righe Weber */
  const wr=[[190,54,S,0,["Normale: suono al centro"],7],[250,54,A,1,["Perdita trasmissiva da un lato: suono","verso l'orecchio che sente peggio"],31],[310,54,V,2,["Perdita neurosensoriale da un lato:","suono verso l'orecchio che sente meglio"],34]];
  const cls=["ans","ans s2","ans s3"];
  wr.forEach(w=>{const [y,h,c,k]=[w[0],w[1],w[2],w[3]];
    let th=headF(90,y+h/2+1,.55,false);
    const cy=y+h/2+1;
    if(k===0)th+=`<circle cx="90" cy="${cy}" r="9" style="fill:${mx(S,25)}"/><circle cx="90" cy="${cy}" r="4.2" style="fill:${S}"/>`;
    if(k===1)th+=`<circle cx="72.5" cy="${cy+1.5}" r="8" style="fill:none;stroke:${A};stroke-width:1.6;stroke-dasharray:2 2"/><path d="M90 ${cy+1}H64" style="fill:none;stroke:${A};stroke-width:2.4;stroke-linecap:round"/><path d="M58 ${cy+1}l8 -4.5v9Z" style="fill:${A}"/>`;
    if(k===2)th+=`<circle cx="72.5" cy="${cy+1.5}" r="8" style="fill:none;stroke:${V};stroke-width:1.6;stroke-dasharray:2 2"/><path d="M90 ${cy+1}H116" style="fill:none;stroke:${V};stroke-width:2.4;stroke-linecap:round"/><path d="M122 ${cy+1}l-8 -4.5v9Z" style="fill:${V}"/>`;
    s+=row(y,h,c,th,w[4],w[5],cls[k]);});
  s+=`</g>`;o+=s;

  /* ============ 3. Rinne ============ */
  const P3=672;
  o+=panel(P3,372,"3","Test di Rinne");
  s=`<g transform="translate(0 ${P3})">`;
  [[56,1,"Sulla mastoide","BC"],[222,2,"Davanti al canale","AC"]].forEach(sc=>{const [x,n,lab,tag]=sc;
    s+=`<rect x="${x-10}" y="34" width="156" height="150" rx="18" style="fill:var(--paper);fill-opacity:.55;stroke:${mx(INK,14)};stroke-width:1"/>`;
    s+=`<circle cx="${x+4}" cy="48" r="9" style="fill:var(--paper);stroke:${A};stroke-width:1.2"/>`+tx(x+4,52,n,{a:"middle",b:1});
    s+=`<g transform="translate(${x+28} 46) scale(.9)">${headP()}`;
    if(n===1){
      /* diapason sul processo mastoideo, dietro l'orecchio */
      s+=`<circle cx="36" cy="94" r="5" style="fill:${A};fill-opacity:.35;stroke:${A};stroke-width:1.2"/><g transform="translate(36 94) rotate(-62)">${fork()}</g>`;
    }else{
      s+=`<g transform="translate(-6 74) rotate(90)">${fork()}</g>`;
    }
    s+=`</g>`;
    if(n===1){s+=waveC(x+32,121,20,A,.2)}
    else{s+=[0,1,2].map(i=>`<path class="ans${i?" s"+(i+1):""}" d="M${x+30+i*0} 0" style="display:none"/>`).join("")+lk(`M${x+54} 108Q${x+62} 118 ${x+54} 128`,mx(A,75),1.6)+lk(`M${x+61} 104Q${x+72} 118 ${x+61} 132`,mx(A,55),1.4)+lk(`M${x+68} 100Q${x+82} 118 ${x+68} 136`,mx(A,38),1.2)}
    s+=pill(x+66,158,lab);
  });
  s+=lk("M205 108H218",mx(INK,50),1.6)+`<path d="M221 108l-7 -4v8Z" style="fill:${mx(INK,50)}"/>`;
  /* righe Rinne con barre AC/BC */
  const bars=(y,h,c,ac,bc)=>{const by=y+h/2;return tx(58,by-3.5,"AC",{fs:11,b:1})+`<rect x="80" y="${by-11}" width="${ac}" height="8" rx="4" style="fill:${mx(c,75)}"/>`+tx(58,by+13,"BC",{fs:11,b:1})+`<rect x="80" y="${by+5}" width="${bc}" height="8" rx="4" style="fill:${mx(c,32)}"/>`;};
  const rr=[[198,48,S,38,18,["Normale: AC > BC","(la via aerea è migliore)"],8],[252,48,A,16,32,["Perdita trasmissiva: BC > AC","(la via ossea è migliore)"],19],[306,54,V,20,10,["Perdita neurosensoriale: AC > BC","(come nel normale), ma entrambe","le vie sono ridotte"],23]];
  rr.forEach((r,k)=>{s+=row(r[0],r[1],r[2],bars(r[0],r[1],r[2],r[3],r[4]),r[5],r[6],cls[k])});
  s+=`</g>`;o+=s;

  /* ============ nota finale ============ */
  const PF=1058;
  o+=`<g transform="translate(0 ${PF})"><rect x="40" y="0" width="336" height="56" rx="22" style="fill:${mx(S,11)};stroke:${mx(S,40)};stroke-width:1;filter:url(#sh)"/><circle cx="72" cy="28" r="17" style="fill:var(--paper);stroke:${S};stroke-width:1.3"/>`
   +lk("M63 36V21M63 36H81",mx(INK,55),1.2)+lk("M65 31Q70 20 74 27T80 22",S,1.8)
   +tx(100,24,"Il diapason aiuta,",{b:1,fs:12})+tx(100,40,"non sostituisce l'audiometria",{b:1,fs:12})+`</g>`;
  return `<svg viewBox="0 0 380 1122" role="img" aria-label="Tre scene sull'ipoacusia. Uno: sezione dell'orecchio con canale, timpano, ossicini, coclea e nervo acustico, divisa in sede trasmissiva, neurosensoriale e mista. Due: test di Weber con il diapason sulla fronte e tre casi, suono al centro, verso l'orecchio che sente peggio, verso quello che sente meglio. Tre: test di Rinne con il diapason sulla mastoide e davanti al canale, e tre casi con confronto tra via aerea AC e via ossea BC. Il diapason aiuta ma non sostituisce l'audiometria.">${o}</svg>`;
})()},
{id:"fig-audiometria-audiogramma",wide:1,t:"Audiometria tonale: come si esegue, come si legge l'audiogramma e i tre quadri tipici",c:"Tavola illustrata originale in quattro scene. (1) Come si esegue: la persona seduta in una stanza silenziosa con le cuffie (conduzione aerea) alza la mano quando sente il tono, l'esaminatore usa l'audiometro; un ingrandimento mostra il vibratore sulla mastoide (conduzione ossea). (2) Come si legge: audiogramma con le frequenze in orizzontale (da 250 a 8000 Hz) e l'livello uditivo (dB HL) in verticale con lo 0 in alto; fascia verde per la soglia normale; O rossa per l'orecchio destro e X blu per il sinistro, simboli più piccoli e tratteggiati per la conduzione ossea (curve di esempio indicative). (3) Tre quadri tipici a confronto, in sequenza: neurosensoriale (via aerea e via ossea ridotte in modo simile, senza gap), trasmissiva (via ossea normale e via aerea ridotta, con il gap aereo-osseo evidenziato), mista (via aerea e via ossea ridotte con gap). (4) Tacca a 4000-6000 Hz compatibile con il rumore e limite dell'esame: un audiogramma normale non esclude una malattia del nervo acustico. La figura insegna a leggere il confronto tra le due vie per capire dove sta il problema.",enc:["audiometria","ipoacusia"],gl:["Audiogramma","Audiometria tonale","Gap aereo-osseo"],st:/audiometri|audiogramm|dB HL|soglia uditiv/i,svg:(()=>{
  const E=FT.e;
  const S="var(--ok)",A="var(--amber)",V="var(--vital)",INK="var(--ink)";
  const RED="var(--vital)",BLU="color-mix(in srgb,#3b7fd4 78%,var(--ink))";
  const mx=(c,p,b)=>"color-mix(in srgb,"+c+" "+p+"%,"+(b||"var(--paper)")+")";
  const OL=mx(INK,58);
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);const lh=13,fs=o.fs||11;
    return '<text class="ft'+(o.b?" fb":"")+'" x="'+x+'" y="'+y+'" text-anchor="'+(o.a||"start")+'" style="font-size:'+fs+'px">'+lines.map((t,i)=>'<tspan x="'+x+'" dy="'+(i?lh:0)+'">'+E(t)+'</tspan>').join("")+'</text>';};
  const tl=(x,y,lines,nb)=>'<text class="ft" x="'+x+'" y="'+y+'" style="font-size:11px">'+lines.map((t,i)=>{const b=i===0&&nb?'<tspan class="fb" style="font-weight:700">'+E(t.slice(0,nb))+'</tspan>'+E(t.slice(nb)):E(t);return '<tspan x="'+x+'" dy="'+(i?13:0)+'">'+b+'</tspan>'}).join("")+'</text>';
  const pill=(x,y,s,c)=>{const w=s.length*6.1+16;return '<rect x="'+(x-w/2).toFixed(1)+'" y="'+y+'" width="'+w.toFixed(1)+'" height="19" rx="9.5" style="fill:var(--paper);stroke:'+mx(c||INK,50)+';stroke-width:1"/>'+tx(x,y+13.5,s,{a:"middle",b:1});};
  const lk=(d,c,w,x)=>'<path d="'+d+'" style="fill:none;stroke:'+c+';stroke-width:'+(w||1)+';stroke-linecap:round;stroke-linejoin:round'+(x?';'+x:'')+'"/>';
  const defs='<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity=".14"/></filter>'
   +'<radialGradient id="hl"><stop offset="0" style="stop-color:'+A+';stop-opacity:.22"/><stop offset="1" style="stop-color:'+A+';stop-opacity:0"/></radialGradient>'
   +'<clipPath id="zc"><circle cx="92" cy="294" r="34"/></clipPath></defs>';
  const panel=(y,h,n,title)=>'<rect x="40" y="'+y+'" width="336" height="'+h+'" rx="22" style="fill:'+mx(A,6)+';stroke:'+mx(INK,14)+';stroke-width:1;filter:url(#sh)"/><circle cx="22" cy="'+(y+22)+'" r="11" style="fill:var(--paper);stroke:'+S+';stroke-width:1.3"/>'+tx(22,y+26.5,n,{a:"middle",b:1})+tx(56,y+25,title,{b:1,fs:13});
  const wave=(cx,cy,rm,c,d0)=>[0,.8,1.6].map(b=>'<circle cx="'+cx+'" cy="'+cy+'" r="4" opacity="0" style="fill:none;stroke:'+c+';stroke-width:1.2"><animate attributeName="r" values="4;'+rm+'" dur="2.4s" begin="'+((d0||0)+b)+'s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="2.4s" begin="'+((d0||0)+b)+'s" repeatCount="indefinite"/></circle>').join("");
  let o=defs;
  o+='<path d="M22 30V1262" style="fill:none;stroke:'+mx(S,55)+';stroke-width:2;stroke-dasharray:2 4;stroke-linecap:round"/>';

  /* ============ 1. come si esegue ============ */
  const P1=6;
  o+=panel(P1,336,"1","Come si esegue");
  let s='<g transform="translate(0 '+P1+')">';
  s+='<rect x="46" y="38" width="324" height="200" rx="20" style="fill:'+mx(A,10)+';stroke:'+mx(A,36)+';stroke-width:1"/>';
  s+='<circle cx="190" cy="120" r="80" style="fill:url(#hl)"/>';
  /* cabina */
  s+='<rect x="54" y="46" width="196" height="148" rx="16" style="fill:'+mx(S,8)+';stroke:'+mx(S,50)+';stroke-width:1.3;stroke-dasharray:5 3"/>';
  s+=pill(152,52,"stanza silenziosa",S);
  /* persona seduta */
  s+=lk("M130 190H226",mx(INK,30),3)+'<rect x="206" y="150" width="14" height="40" rx="5" style="fill:'+mx(INK,18)+';stroke:'+mx(INK,30)+';stroke-width:1"/>';
  s+='<path d="M150 142Q176 134 202 142L210 188H142Z" style="fill:'+mx(V,26)+';stroke:'+OL+';stroke-width:1.2;stroke-linejoin:round"/>';
  s+='<path d="M166 128H186V140Q176 146 166 140Z" style="fill:'+mx(A,30)+';stroke:'+OL+';stroke-width:1.2;stroke-linejoin:round"/>';
  s+='<ellipse cx="176" cy="106" rx="20" ry="24" style="fill:'+mx(A,30)+';stroke:'+OL+';stroke-width:1.3"/>';
  s+='<path d="M156 104C152 76 200 76 196 104C192 92 160 92 156 104Z" style="fill:'+mx(INK,40)+';stroke:'+OL+';stroke-width:1.1;stroke-linejoin:round"/>';
  s+='<circle cx="169" cy="108" r="1.9" style="fill:'+OL+'"/><circle cx="183" cy="108" r="1.9" style="fill:'+OL+'"/>'+lk("M170 119Q176 123 182 119",mx(INK,55),1.3);
  s+=lk("M153 106C150 72 202 72 199 106",mx(INK,70),3.2);
  s+='<rect x="147" y="98" width="9" height="20" rx="4.5" style="fill:'+A+';stroke:'+OL+';stroke-width:1"/><rect x="196" y="98" width="9" height="20" rx="4.5" style="fill:'+A+';stroke:'+OL+';stroke-width:1"/>';
  s+=lk("M204 148C220 146 228 136 228 110",mx(INK,62),5.5)+lk("M204 148C220 146 228 136 228 110",mx(V,26),3.5);
  s+='<circle cx="228" cy="102" r="7" class="anp" style="fill:'+mx(A,40)+';stroke:'+OL+';stroke-width:1.2"/>';
  s+=wave(148,108,16,A,0);
  s+=tx(62,84,["cuffie:","conduzione aerea"],{});s+=lk("M100 100L112 104L145 108",mx(INK,45),1);
  /* esaminatore e audiometro */
  s+='<circle cx="344" cy="106" r="14" style="fill:'+mx(A,30)+';stroke:'+OL+';stroke-width:1.2"/><path d="M330 102C332 88 356 88 358 102C352 96 336 96 330 102Z" style="fill:'+mx(INK,40)+';stroke:'+OL+';stroke-width:1"/>';
  s+='<path d="M324 152Q344 120 364 152V176H324Z" style="fill:'+mx(S,30)+';stroke:'+OL+';stroke-width:1.2;stroke-linejoin:round"/>';
  s+='<rect x="258" y="152" width="108" height="9" rx="4" style="fill:'+mx(INK,22)+';stroke:'+OL+';stroke-width:1"/>';
  s+='<rect x="262" y="124" width="52" height="28" rx="7" style="fill:var(--paper);stroke:'+OL+';stroke-width:1.3"/>';
  s+='<rect x="267" y="129" width="20" height="9" rx="2" style="fill:'+mx(S,35)+'"/><circle cx="297" cy="134" r="3.6" style="fill:'+mx(INK,45)+'"/><circle cx="307" cy="134" r="3.6" style="fill:'+mx(INK,45)+'"/>'+lk("M268 145H308",mx(INK,35),1.4,"stroke-dasharray:2 3");
  s+=tx(288,178,"audiometro",{a:"middle"})+tx(334,196,"esaminatore",{a:"middle"});
  s+=lk("M262 140H212Q202 140 200 118",mx(INK,55),1.4,"stroke-dasharray:3 3");
  /* didascalia mano */
  s+=tx(60,214,["la persona alza la mano quando sente il tono"],{});
  s+='</g>';o+=s;
  /* inserto mastoide */
  s='<g transform="translate(0 '+P1+')">';
  s+='<rect x="46" y="246" width="324" height="84" rx="18" style="fill:'+mx(V,8)+';stroke:'+mx(V,34)+';stroke-width:1"/>';
  s+='<circle cx="92" cy="288" r="34" style="fill:'+mx(A,18)+'"/>';
  s+='<g clip-path="url(#zc)"><g transform="translate(92 288) scale(.8) translate(-98 -288)">';
  s+='<path d="M54 250H98C104 262 110 280 112 300L116 340H54Z" style="fill:'+mx(A,36)+'"/>';
  s+='<path d="M112 250H150V340H116C116 310 114 270 112 250Z" style="fill:'+mx(A,26)+'"/>';
  s+='<path d="M84 270C72 268 70 292 78 300C84 306 92 300 92 292C94 282 92 272 84 270Z" style="fill:'+mx(A,52)+';stroke:'+OL+';stroke-width:1.2;stroke-linejoin:round"/>';
  s+='<rect x="108" y="286" width="18" height="18" rx="5" style="fill:'+mx(INK,60)+';stroke:'+OL+';stroke-width:1.1"/>';
  s+=lk("M126 295H150",mx(INK,60),2.2);
  s+=wave(105,295,22,V,.4);
  s+='</g></g>';
  s+='<circle cx="92" cy="288" r="34" style="fill:none;stroke:'+OL+';stroke-width:1.4"/>';
  s+='<rect x="140" y="262" width="218" height="52" rx="14" style="fill:var(--paper);fill-opacity:.6;stroke:'+mx(V,40)+';stroke-width:1"/>';
  s+=tl(152,284,["vibratore sulla mastoide:","conduzione ossea"],0);
  s+='</g>';o+=s;

  /* ============ 2. come si legge ============ */
  const P2=354;
  o+=panel(P2,332,"2","Come si legge");
  s='<g transform="translate(0 '+P2+')">';
  const fr=["250","500","1000","2000","4000","8000"],X0=108,DX=48,Y0=86,K=1.6;
  const px=i=>X0+i*DX,py=d=>Y0+d*K;
  s+=tx(216,50,"frequenza (Hz); livello uditivo (dB HL)",{a:"middle"});
  s+='<rect x="'+(X0-22)+'" y="'+Y0+'" width="'+(5*DX+44)+'" height="'+(25*K)+'" rx="8" style="fill:'+S+';fill-opacity:.2"/>';
  s+='<rect x="'+(X0-22)+'" y="'+Y0+'" width="'+(5*DX+44)+'" height="'+(160)+'" rx="8" style="fill:none;stroke:'+mx(INK,22)+';stroke-width:1"/>';
  [0,20,40,60,80,100].forEach(d=>{s+=lk("M"+(X0-22)+" "+py(d)+"H"+(X0+5*DX+22),mx(INK,16),1,d?"":"stroke-opacity:.8")+tx(X0-28,py(d)+4,""+d,{a:"end"})});
  fr.forEach((f,i)=>{s+=lk("M"+px(i)+" "+Y0+"V"+(Y0+160),mx(INK,10),1)+tx(px(i),Y0-8,f,{a:"middle"})});
  s+=tx(46,Y0-8,"dB HL",{});
  /* dati di esempio */
  const rA=[10,10,15,30,45,55],lA=[15,20,25,40,50,65],rB=[5,10,10,25,40,50],lB=[10,15,20,35,45,60];
  const path=(a,dx)=>a.map((d,i)=>(i?"L":"M")+(px(i)+dx)+" "+py(d)).join("");
  s+=lk(path(rA,0),mx(RED,80),1.6)+lk(path(lA,0),mx(BLU,80),1.6);
  rA.forEach((d,i)=>{s+='<circle cx="'+px(i)+'" cy="'+py(d)+'" r="5.2" style="fill:var(--paper);stroke:'+RED+';stroke-width:2"/>'});
  lA.forEach((d,i)=>{const x=px(i),y=py(d);s+=lk("M"+(x-4.5)+" "+(y-4.5)+"L"+(x+4.5)+" "+(y+4.5)+"M"+(x-4.5)+" "+(y+4.5)+"L"+(x+4.5)+" "+(y-4.5),BLU,2.2)});
  rB.forEach((d,i)=>{s+='<circle cx="'+(px(i)-12)+'" cy="'+py(d)+'" r="2.8" style="fill:none;stroke:'+RED+';stroke-width:1.2;stroke-dasharray:1.6 1.4"/>'});
  lB.forEach((d,i)=>{const x=px(i)+12,y=py(d);s+=lk("M"+(x-2.6)+" "+(y-2.6)+"L"+(x+2.6)+" "+(y+2.6)+"M"+(x-2.6)+" "+(y+2.6)+"L"+(x+2.6)+" "+(y-2.6),BLU,1.2,"stroke-dasharray:1.6 1.4")});
  /* legenda */
  s+='<rect x="46" y="262" width="318" height="62" rx="16" style="fill:var(--paper);fill-opacity:.6;stroke:'+mx(INK,14)+';stroke-width:1"/>';
  s+='<rect x="54" y="270" width="16" height="10" rx="3" style="fill:'+S+';fill-opacity:.3;stroke:'+mx(S,60)+';stroke-width:1"/>'+tx(78,279,"soglia normale",{});
  s+='<circle cx="62" cy="293" r="4.4" style="fill:var(--paper);stroke:'+RED+';stroke-width:2"/>'+lk("M70 289l8 8M78 289l-8 8",BLU,2)+tx(86,297,"O rossa: orecchio destro; X blu: orecchio sinistro",{fs:10.5});
  s+='<circle cx="62" cy="313" r="2.8" style="fill:none;stroke:'+RED+';stroke-width:1.2;stroke-dasharray:1.6 1.4"/>'+lk("M70 310.4l5.2 5.2M75.2 310.4l-5.2 5.2",BLU,1.2,"stroke-dasharray:1.6 1.4")+tx(86,316,"simboli piccoli e tratteggiati: conduzione ossea",{fs:10.5});
  s+='</g>';o+=s;
  /* spostare il simbolo O accanto al testo: ok */

  /* ============ 3. tre quadri tipici ============ */
  const P3=702;
  o+=panel(P3,358,"3","Tre quadri tipici: aerea contro ossea");
  s='<g transform="translate(0 '+P3+')">';
  const mini=(ox,oy,air,bone,gap,c)=>{
    const W=100,H=76,x0=ox+12,y0=oy+10,kx=W/5,ky=H/100;
    const X=i=>x0+i*kx,Y=d=>y0+d*ky;
    let g='<rect x="'+(x0-8)+'" y="'+y0+'" width="'+(W+16)+'" height="'+H+'" rx="6" style="fill:var(--paper);fill-opacity:.7;stroke:'+mx(INK,20)+';stroke-width:1"/>';
    g+='<rect x="'+(x0-8)+'" y="'+y0+'" width="'+(W+16)+'" height="'+(25*ky)+'" rx="6" style="fill:'+S+';fill-opacity:.2"/>';
    if(gap){const up=air.map((d,i)=>(i?"L":"M")+X(i)+" "+Y(d)).join("");const dn=bone.slice().reverse().map((d,j)=>"L"+X(5-j)+" "+Y(d)).join("");g+='<path d="'+up+dn+'Z" style="fill:'+A+';fill-opacity:.34;stroke:none"/><path class="ans'+(gap===2?" s2":" s3")+'" d="'+up+dn+'Z" style="fill:'+A+';fill-opacity:.4;stroke:'+A+';stroke-width:1.2"/>';}
    g+=lk(bone.map((d,i)=>(i?"L":"M")+X(i)+" "+Y(d)).join(""),mx(RED,80),1.3,"stroke-dasharray:3 2.5");
    bone.forEach((d,i)=>{g+='<circle cx="'+X(i)+'" cy="'+Y(d)+'" r="2" style="fill:var(--paper);stroke:'+RED+';stroke-width:1"/>'});
    g+=lk(air.map((d,i)=>(i?"L":"M")+X(i)+" "+Y(d)).join(""),RED,1.8);
    air.forEach((d,i)=>{g+='<circle cx="'+X(i)+'" cy="'+Y(d)+'" r="3.4" style="fill:var(--paper);stroke:'+RED+';stroke-width:1.8"/>'});
    return g;};
  const rows=[
   [58,V,[30,35,45,55,65,70],[28,33,43,53,63,68],0,["Neurosensoriale:","via aerea e via ossea","ridotte in modo simile,","senza gap"],16,"ans"],
   [158,A,[45,45,40,40,35,35],[5,5,5,10,10,10],2,["Trasmissiva:","via ossea normale e via","aerea ridotta (gap","aereo-osseo)"],12,"ans s2"],
   [258,INK,[60,60,65,70,75,80],[35,35,40,45,50,55],3,["Mista:","via aerea e via ossea","ridotte con gap"],6,"ans s3"]];
  s+=lk("M62 40H78",RED,1.8)+tx(84,44,"aerea",{})+lk("M130 40H146",RED,1.3,"stroke-dasharray:3 2.5")+tx(152,44,"ossea",{})+'<rect x="206" y="34" width="14" height="10" rx="3" style="fill:'+A+';fill-opacity:.4;stroke:'+A+';stroke-width:1"/>'+tx(226,44,"gap",{});
  rows.forEach(r=>{const [y,c,air,bone,gap,ls,nb,cl]=r;const h=94;
    s+='<rect x="46" y="'+y+'" width="324" height="'+h+'" rx="18" style="fill:'+mx(c,c===INK?7:11)+';stroke:'+mx(c,38)+';stroke-width:1"/>';
    s+=mini(50,y+2,air,bone,gap?gap:0,c);
    s+=tl(190,y+30,ls,nb);
    s+='<rect class="'+cl+'" x="46" y="'+y+'" width="324" height="'+h+'" rx="18" style="fill:'+mx(c,24)+';fill-opacity:.16;stroke:'+c+';stroke-width:1.8"/>';});
  s+='</g>';o+=s;

  /* ============ 4. tacca e limite ============ */
  const P4=1072;
  o+=panel(P4,196,"4","Un caso a parte e un limite");
  s='<g transform="translate(0 '+P4+')">';
  s+='<rect x="46" y="38" width="324" height="94" rx="18" style="fill:'+mx(A,11)+';stroke:'+mx(A,38)+';stroke-width:1"/>';
  const nx0=62,ny0=48,nW=124,nH=76,nkx=nW/5,nky=nH/100;
  const NX=i=>nx0+12+i*(nW-24)/5,NY=d=>ny0+d*nky;
  s+='<rect x="'+nx0+'" y="'+ny0+'" width="'+nW+'" height="'+nH+'" rx="6" style="fill:var(--paper);fill-opacity:.7;stroke:'+mx(INK,20)+';stroke-width:1"/><rect x="'+nx0+'" y="'+ny0+'" width="'+nW+'" height="'+(25*nky)+'" rx="6" style="fill:'+S+';fill-opacity:.2"/>';
  const nd=[10,10,15,20,55,30];
  s+='<rect x="'+(NX(4)-9)+'" y="'+(ny0+2)+'" width="'+(NX(5)-NX(4)+18)+'" height="'+(nH-4)+'" rx="8" class="ans" style="fill:'+A+';fill-opacity:.22;stroke:'+A+';stroke-width:1.4;stroke-dasharray:3 3"/>';
  s+=lk(nd.map((d,i)=>(i?"L":"M")+NX(i)+" "+NY(d)).join(""),RED,1.8);
  nd.forEach((d,i)=>{s+='<circle cx="'+NX(i)+'" cy="'+NY(d)+'" r="3.2" style="fill:var(--paper);stroke:'+RED+';stroke-width:1.8"/>'});
  s+=tl(200,70,["Tacca a 4000-6000 Hz:","compatibile con il","rumore"],0);
  s+=tl(200,122,["curva a tacca (indicativa)"],0);
  s+='<rect x="46" y="140" width="324" height="42" rx="18" style="fill:'+mx(V,10)+';stroke:'+mx(V,40)+';stroke-width:1"/><circle cx="68" cy="161" r="10" style="fill:var(--paper);stroke:'+V+';stroke-width:1.4"/>'+tx(68,165.5,"!",{a:"middle",b:1})+tl(88,156,["Un audiogramma normale non esclude","una malattia del nervo acustico"],0);
  s+='</g>';o+=s;
  return '<svg viewBox="0 0 380 1276" role="img" aria-label="Tavola in quattro scene sull\'audiometria tonale. Uno: come si esegue, persona in stanza silenziosa con cuffie per la conduzione aerea che alza la mano quando sente il tono, esaminatore con audiometro, vibratore sulla mastoide per la conduzione ossea. Due: come si legge l\'audiogramma, frequenze da 250 a 8000 Hz in orizzontale, livello uditivo (dB HL) in verticale con lo zero in alto, fascia di soglia normale, O rossa orecchio destro e X blu orecchio sinistro. Tre: quadri neurosensoriale senza gap, trasmissivo con gap aereo-osseo e misto con gap. Quattro: tacca a 4000-6000 Hz compatibile con il rumore; un audiogramma normale non esclude una malattia del nervo acustico.">'+o+'</svg>';
})()},
{id:"fig-triadi-classiche",wide:1,t:"Triadi classiche: sei triangoli, tre segni ciascuno",c:"La triade completa è un segnale forte, la triade incompleta non esclude la malattia. Tavola illustrata originale con sei triangoli colorati per area clinica, ognuno con una piccola icona (cervello, cuore, fegato, occhio) e il nome della triade al centro: Cushing (respiro irregolare, ipertensione, bradicardia), Beck (ipotensione, giugulari turgide, toni cardiaci ovattati), Charcot (dolore all'ipocondrio destro, febbre, ittero), Horner (ptosi, miosi, anidrosi del volto), Wernicke (confusione, atassia, oftalmoplegia), idrocefalo normoteso (disturbo del cammino, incontinenza urinaria, demenza). In sequenza, un triangolo alla volta: compare il nome, poi il segno in alto, quello a sinistra e quello a destra. Con «riduci movimento» tutti i segni restano visibili.",enc:["triadi-classiche"],gl:["Triade di Beck","Triade di Charcot","Triade di Wernicke"],st:/triade|triadi|Cushing|Beck|Charcot|Horner|Wernicke/i,svg:(()=>{
  const E=FT.e;
  const V="var(--vital)",NE="var(--scrub)",AM="var(--amber)",OK="var(--ok)",INK="var(--ink)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const D=42,HOLD=2,SLOT=6,G=.2;
  const f4=n=>Math.round(n*10000)/10000;
  /* animate con tempi in secondi; i valori iniziale e finale coincidono con lo stato fisso */
  const an=(attr,pts)=>{const kt=pts.map(p=>f4(p[0]/D)).join(";"),vs=pts.map(p=>p[1]).join(";");return `<animate attributeName="${attr}" values="${vs}" keyTimes="${kt}" dur="${D}s" repeatCount="indefinite"/>`;};
  /* segno: pieno nello stato fisso; nel ciclo si attenua a G e ricompare al suo turno */
  const appear=(t0,base)=>an("opacity",[[0,1],[HOLD,1],[HOLD+.05,G],[t0,G],[t0+.45,1],[D,1]]);
  const dotAnim=(t0,r0)=>an("r",[[0,r0],[t0,r0],[t0+.25,r0+3.5],[t0+.9,r0],[D,r0]]);
  const tx=(x,y,lines,o={},anim)=>{lines=[].concat(lines);return `<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:11px" opacity="1">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?13:0}">${E(t)}</tspan>`).join("")}${anim||""}</text>`;};
  const defs=`<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity=".14"/></filter></defs>`;
  /* icone minimali 28x28 */
  const ic={
    cervello:`<path d="M14 5C9 3 4 7 6 12C3 15 5 20 9 20C10 24 17 24 19 20C23 20 25 15 22 12C24 7 19 3 14 5Z"/><path d="M14 6V22M9 11Q12 12 14 10M19 15Q16 16 14 14"/>`,
    cuore:`<path d="M14 24C4 17 3 9 8 6.5C11 5 13.5 7 14 9.5C14.5 7 17 5 20 6.5C25 9 24 17 14 24Z"/>`,
    fegato:`<path d="M3 12C3 7 10 5 17 6C23 7 26 11 25 15C24 19 17 21 12 20C8 19 3 18 3 12Z"/><path d="M14 8C13 12 14 16 18 19"/>`,
    occhio:`<path d="M2 14Q14 3 26 14Q14 25 2 14Z"/><circle cx="14" cy="14" r="4"/>`,
    capsula:`<g transform="rotate(-40 14 14)"><rect x="3" y="9" width="22" height="10" rx="5"/><path d="M14 9V19"/></g>`,
    testa:`<path d="M8 24V19C4 17 5 12 7 10C8 5 14 3 19 5C24 7 25 13 22 16V24Z"/><ellipse cx="14" cy="12" rx="5" ry="3"/>`
  };
  const T=[
    ["Cushing","neuro",NE,"cervello",["Respiro irregolare"],["Ipertensione"],["Bradicardia"]],
    ["Beck","cuore",V,"cuore",["Ipotensione"],["Giugulari","turgide"],["Toni cardiaci","ovattati"]],
    ["Charcot","fegato",AM,"fegato",["Dolore ipocondrio destro"],["Febbre"],["Ittero"]],
    ["Horner","occhio",OK,"occhio",["Ptosi"],["Miosi"],["Anidrosi","del volto"]],
    ["Wernicke","neuro",NE,"capsula",["Confusione"],["Atassia"],["Oftalmoplegia"]],
    ["Idrocefalo|normoteso","neuro",NE,"testa",["Disturbo del cammino"],["Incontinenza","urinaria"],["Demenza"]]
  ];
  const RH=114,Y0=8,cx=190,hw=64;
  let o=defs;
  T.forEach((t,i)=>{
    const y=Y0+i*RH,ap=y+30,bs=y+100,xl=cx-hw,xr=cx+hw,C=t[2];
    const tri=`M${cx} ${ap}L${xr} ${bs}H${xl}Z`;
    const b=HOLD+1+i*SLOT; /* inizio del turno */
    const tN=b+.2,tA=b+1.1,tL=b+2.1,tR=b+3.1;
    o+=`<rect x="12" y="${y}" width="356" height="${RH-8}" rx="18" style="fill:${mx(C,6)};stroke:${mx(C,38)};stroke-width:1.2;filter:url(#sh)"/>`;
    /* icona e area */
    o+=`<g transform="translate(22 ${y+10})" style="fill:${mx(C,22)};stroke:${C};stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round">${ic[t[3]]}</g>`;
    o+=`<circle cx="${296}" cy="${y+16}" r="4" style="fill:${C}"/>`+tx(304,y+20,t[1]);
    /* triangolo */
    o+=`<path d="${tri}" style="fill:${mx(C,16)};stroke:${C};stroke-width:2;stroke-linejoin:round"/>`;
    /* vertici: pieni, con r animato al loro turno */
    [[cx,ap,tA],[xl,bs,tL],[xr,bs,tR]].forEach(p=>{o+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" opacity="1" style="fill:${C};stroke:var(--paper);stroke-width:1.6">${appear(p[2])}${dotAnim(p[2],5)}</circle>`});
    const nm=t[0].split("|");
    o+=tx(cx,nm.length>1?bs-25:bs-20,nm,{a:"middle",b:1},appear(tN));
    const nl=t[5].length,nr=t[6].length;
    o+=tx(cx,y+17,t[4],{a:"middle"},appear(tA));
    o+=tx(xl-9,bs-3-(nl-1)*13,t[5],{a:"end"},appear(tL));
    o+=tx(xr+9,bs-3-(nr-1)*13,t[6],{a:"start"},appear(tR));
    /* contorno del turno (solo animazione) */
    o+=`<rect x="12" y="${y}" width="356" height="${RH-8}" rx="18" opacity="0" style="fill:none;stroke:${C};stroke-width:2.4">${an("opacity",[[0,0],[b,0],[b+.3,1],[b+SLOT-.8,1],[b+SLOT-.3,0],[D,0]])}</rect>`;
  });
  const H=Y0+6*RH;
  return `<svg viewBox="0 0 380 ${H}" role="img" aria-label="Sei triangoli, uno per triade, colorati per area clinica con una piccola icona e il nome al centro. Cushing: respiro irregolare, ipertensione, bradicardia. Beck: ipotensione, giugulari turgide, toni cardiaci ovattati. Charcot: dolore all ipocondrio destro, febbre, ittero. Horner: ptosi, miosi, anidrosi del volto. Wernicke: confusione, atassia, oftalmoplegia. Idrocefalo normoteso: disturbo del cammino, incontinenza urinaria, demenza. I segni compaiono uno alla volta, un triangolo per turno.">${o}</svg>`;
})()},
{id:"fig-triadi-incomplete",wide:1,t:"Triade incompleta: non esclude la malattia",c:"Quattro esempi dalla voce, con valori indicativi. Charcot: la triade completa è presente nel 50-70% dei casi di colangite (revisione) e la sua accuratezza è circa 68% contro circa 92% dei criteri delle Linee guida di Tokyo (studio su 183 persone). Aneurisma aortico addominale rotto: la triade completa era presente in 1 caso su 19 (studio su deceduti, TC dopo la morte). Beck: la triade completa compare raramente e il sintomo più frequente è la dispnea. Idrocefalo normoteso: la triade non è sempre completa. Nei triangoli il vertice tratteggiato con «manca» indica un segno assente. Messaggio: la triade completa è un segnale forte, ma un solo segno nel contesto giusto basta per chiamare aiuto.",enc:["triadi-classiche"],gl:["Triade di Charcot","Triade di Beck"],st:/triade|triadi|Charcot|Beck|incomplet/i,svg:(()=>{
  const E=FT.e;
  const V="var(--vital)",NE="var(--scrub)",AM="var(--amber)",INK="var(--ink)",MU="var(--muted)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);return `<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:11px${o.m?";fill:"+mx(MU,85,INK):""}">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?13:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const card=(y,h,c)=>`<rect x="12" y="${y}" width="356" height="${h}" rx="18" style="fill:${mx(c,6)};stroke:${mx(c,38)};stroke-width:1.2;filter:url(#sh)"/>`;
  const pulse=`<animate attributeName="opacity" values="1;.35;1" keyTimes="0;.5;1" dur="3.5s" repeatCount="indefinite"/>`;
  const defs=`<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="125%"><feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#000" flood-opacity=".14"/></filter></defs>`;
  /* triangolino con un vertice tratteggiato: cx, y apice, mancante 0=alto 1=sx 2=dx */
  const mini=(cx,y,c,miss,labs)=>{
    const P=[[cx,y],[cx-34,y+56],[cx+34,y+56]];
    let s=`<path d="M${P[0]} L${P[2]} L${P[1]}Z" style="fill:${mx(c,14)};stroke:${c};stroke-width:1.8;stroke-linejoin:round"/>`;
    P.forEach((p,k)=>{ if(k===miss) s+=`<circle cx="${p[0]}" cy="${p[1]}" r="6" opacity="1" style="fill:var(--paper);stroke:${c};stroke-width:1.8;stroke-dasharray:3 2.4">${pulse}</circle><text class="ft fb" x="${p[0]+(k===0?11:8)}" y="${p[1]+(k===0?4:-8)}" style="font-size:11px">manca</text>`; else s+=`<circle cx="${p[0]}" cy="${p[1]}" r="5" style="fill:${c};stroke:var(--paper);stroke-width:1.5"/>`;});
    return s;
  };
  let o=defs;
  /* 1. Charcot */
  let y=8;
  o+=card(y,182,AM);
  o+=tx(26,y+24,"Charcot (colangite)",{b:1});
  o+=tx(26,y+44,"Quante volte la triade è completa (indicativo)",{m:1});
  const bx=26,bw=328,sx=v=>bx+bw*v/100;
  o+=`<rect x="${bx}" y="${y+54}" width="${bw}" height="16" rx="8" style="fill:${mx(INK,8)};stroke:${mx(INK,25)};stroke-width:1"/>`;
  o+=`<rect x="${sx(50)}" y="${y+54}" width="${sx(70)-sx(50)}" height="16" rx="4" style="fill:${AM};stroke:var(--paper);stroke-width:1.2"/>`;
  o+=tx(bx,y+88,"0%")+tx(sx(50),y+88,"50%",{a:"middle"})+tx(sx(70),y+88,"70%",{a:"middle"})+tx(bx+bw,y+88,"100%",{a:"end"});
  o+=tx(26,y+108,"completa solo nel 50-70% dei casi (revisione)");
  o+=tx(26,y+132,"Accuratezza nella diagnosi (183 persone)",{m:1});
  o+=`<rect x="${bx}" y="${y+136}" width="${bw*.68}" height="14" rx="7" style="fill:${mx(AM,70)}"/>`;
  o+=tx(bx+bw*.68+8,y+147,"triade ~68%");
  o+=`<rect x="${bx}" y="${y+155}" width="${bw*.92}" height="14" rx="7" style="fill:${mx(NE,80)}"/>`;
  o+=`<text class="ft fb" x="${bx+bw*.92-8}" y="${y+166}" text-anchor="end" style="font-size:11px;fill:var(--paper)">Tokyo ~92%</text>`;
  /* 2. aneurisma */
  y=202;
  o+=card(y,112,V);
  o+=tx(26,y+24,"Aneurisma aortico addominale rotto",{b:1});
  o+=tx(26,y+42,"Triade completa: 1 caso su 19",{});
  for(let k=0;k<19;k++){const cxk=36+k*17.5;o+=k===0?`<circle cx="${cxk}" cy="${y+64}" r="7" style="fill:${V};stroke:var(--paper);stroke-width:1.4"/>`:`<circle cx="${cxk}" cy="${y+64}" r="6" style="fill:var(--paper);stroke:${mx(V,60)};stroke-width:1.4;stroke-dasharray:3 2"/>`;}
  o+=tx(26,y+90,"studio su deceduti (TC dopo la morte): spesso c'era solo lo shock");
  /* 3. Beck e idrocefalo */
  y=326;
  o+=card(y,138,V);
  o+=`<line x1="190" y1="${y+14}" x2="190" y2="${y+124}" style="stroke:${mx(INK,18)};stroke-width:1;stroke-dasharray:3 4"/>`;
  o+=tx(100,y+24,"Beck",{a:"middle",b:1})+mini(100,y+36,V,0);
  o+=tx(100,y+108,["completa raramente;","dispnea più frequente"],{a:"middle"});
  o+=tx(280,y+24,"Idrocefalo normoteso",{a:"middle",b:1})+mini(280,y+36,NE,2);
  o+=tx(280,y+108,["non sempre completa","(un segno può mancare)"],{a:"middle"});
  /* messaggio */
  y=476;
  o+=`<rect x="12" y="${y}" width="356" height="56" rx="14" style="fill:${mx(NE,10)};stroke:${NE};stroke-width:1.4"/>`;
  o+=tx(190,y+23,"Triade completa: segnale forte",{a:"middle",b:1});
  o+=tx(190,y+41,"Triade incompleta: non esclude la malattia",{a:"middle",b:1});
  return `<svg viewBox="0 0 380 544" role="img" aria-label="Triade incompleta, non esclude la malattia. Charcot: triade completa nel 50-70% dei casi, accuratezza circa 68% contro circa 92% delle Linee guida di Tokyo. Aneurisma aortico rotto: triade completa in 1 caso su 19. Beck: triade completa solo raramente, la dispnea è il sintomo più frequente. Idrocefalo normoteso: triade non sempre completa. Valori indicativi.">${o}</svg>`;
})()},
{id:"fig-gbs-svezzamento",wide:1,t:"Guillain-Barré: svezzamento dal ventilatore in tre passi",c:"Schema originale, dalla figura della revisione, criteri da verificare. Dalla ventilazione assistita controllata: passo 1, ogni giorno, si controlla se si può passare alla pressione di supporto (almeno in fase di plateau, senza dispnea né muscoli accessori, PaCO2 35-45 mmHg); dopo almeno 24 ore in pressione di supporto, passo 2, criteri per la prova di respiro spontaneo (testa sollevata dal letto, tosse adeguata, niente secrezioni abbondanti, nessuna sedazione); prova con testata a 30-45°, saturazione oltre 92%, almeno 6 ore con ZEEP o tubo a T; passo 3, se i criteri sono rispettati si estuba, altrimenti si torna indietro (le frecce tratteggiate rosse). Il pallino scorre lungo il percorso e a turno evidenzia un passo. Tracheostomia: le fonti non coincidono, da verificare (figura: giorno 7 se la ventilazione attesa supera 7 giorni; testo: dopo circa 2 settimane con svezzamenti falliti).",enc:["guillain-barre","ventilazione","tracheostomia"],gl:["PEEP","PSV","Prova di respiro spontaneo (SBT)"],st:/svezzament|Guillain|prova di respiro spontaneo|pressione di supporto|tracheostomi/i,svg:(()=>{
  const E=FT.e;
  const V="var(--vital)",NE="var(--scrub)",AM="var(--amber)",OK="var(--ok)";
  const f4=n=>Math.round(n*10000)/10000;
  const D=21,SL=3;
  const an=(attr,pts)=>`<animate attributeName="${attr}" values="${pts.map(p=>p[1]).join(";")}" keyTimes="${pts.map(p=>f4(p[0]/D)).join(";")}" dur="${D}s" repeatCount="indefinite"/>`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);return `<text class="ft${o.s?" fsm":""}${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="${o.a||"start"}" style="font-size:11px">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?13:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const BX=26,BW=224,MX=BX+BW/2;
  /* nodi: tipo, y, h, titolo, righe */
  const N=[
    ["s",8,30,["Ventilazione assistita controllata"],[],"info"],
    ["p",54,62,["Passo 1: ogni giorno"],["Passare alla pressione di supporto?","almeno in plateau, senza dispnea né","muscoli accessori, PaCO2 35-45 mmHg"],""],
    ["s",132,40,["Pressione di supporto"],["almeno 24 ore"],"info"],
    ["p",188,76,["Passo 2: criteri per la prova"],["testa sollevata dal letto, tosse adeguata,","niente secrezioni abbondanti,","nessuna sedazione, coscienza non alterata"],""],
    ["s",280,54,["Prova di respiro spontaneo"],["testata 30-45°, saturazione oltre 92%","almeno 6 ore con ZEEP o tubo a T"],"info"],
    ["p",350,30,["Passo 3: criteri rispettati?"],[],""],
    ["s",396,30,["Estubazione"],[],"ok"]
  ];
  const mid=n=>n[1]+n[2]/2;
  let o="";
  /* binario del pallino */
  const y0=mid(N[0]),y6=mid(N[6]);
  o+=`<path class="fl" d="M12 ${y0}V${y6}" style="opacity:.5"/>`;
  N.forEach((n,i)=>{o+=`<circle cx="12" cy="${mid(n)}" r="4" style="fill:var(--paper);stroke:${n[5]==="ok"?OK:NE};stroke-width:1.6"/><path class="fl" d="M16 ${mid(n)}H${BX}" style="opacity:.5"/>`});
  /* frecce in avanti */
  for(let i=0;i<6;i++){o+=FT.arrow(MX,N[i][1]+N[i][2],MX,N[i+1][1],{h:6})}
  /* riquadri */
  N.forEach((n,i)=>{
    const t=n[3],s=n[4],k=n[5];
    const st=n[0]==="p"?`fill:color-mix(in srgb,${AM} 9%,var(--paper));stroke:${AM};stroke-width:1.2`:null;
    o+=st?`<rect x="${BX}" y="${n[1]}" width="${BW}" height="${n[2]}" rx="6" style="${st}"/>`:`<rect class="fbx k-${k}" x="${BX}" y="${n[1]}" width="${BW}" height="${n[2]}" rx="6"/>`;
    const th=13,total=th+s.length*12.5;
    const ty=n[1]+(n[2]-total)/2+10;
    o+=tx(MX,ty,t,{a:"middle",b:1});
    s.forEach((l,j)=>{o+=tx(MX,ty+th+j*12.5+1,l,{a:"middle",s:1})});
  });
  /* rami di fallimento: dal passo al riquadro precedente */
  const XR=BX+BW,XE=260;
  [[1,0,"Se no, resta in","controllata"],[3,2,"Se no, si resta","in supporto"],[5,4,"Se no, si torna","alla prova"]].forEach(([a,b,l1,l2])=>{
    const ya=mid(N[a]),yb=mid(N[b]);
    o+=`<g style="color:${V}">`+FT.elbow([[XR,ya],[XE,ya],[XE,yb],[XR+1,yb]],{dash:1,h:6}).replace(/class="fl dash"/,`class="fl dash" style="stroke:${V}"`).replace(/class="fh"/,`class="fh" style="fill:${V}"`)+`</g>`;
    o+=tx(XE+8,(ya+yb)/2-2,[l1,l2],{s:0});
  });
  /* indicatori ok e fallimento della legenda a destra */
  /* evidenza a turni */
  N.forEach((n,i)=>{
    const t=i*SL+0,a=Math.max(0,t-1.5),b=Math.min(D,t+1.5);
    const ks=[[0,0]];
    if(a>0)ks.push([a,0]);
    ks.push([Math.max(a,0),i===0?1:0]);
  });
  N.forEach((n,i)=>{
    const c=i*3.5,a=c-1.75,b=c+1.75;
    let pts;
    if(i===0)pts=[[0,1],[b,1],[b+.3,0],[D,0]];
    else if(i===6)pts=[[0,0],[a,0],[a+.3,1],[D,1]];
    else pts=[[0,0],[a,0],[a+.3,1],[b,1],[b+.3,0],[D,0]];
    o+=`<rect x="${BX-3}" y="${n[1]-3}" width="${BW+6}" height="${n[2]+6}" rx="8" opacity="0" style="fill:none;stroke:${NE};stroke-width:2.6">${an("opacity",pts)}</rect>`;
  });
  /* pallino */
  const kp=N.map(n=>f4((mid(n)-y0)/(y6-y0))).join(";"),kt=N.map((n,i)=>f4(i*3.5/D)).join(";");
  o+=`<circle class="fv anm" r="5" cx="0" cy="0"><animateMotion dur="${D}s" repeatCount="indefinite" path="M12 ${y0}V${y6}" calcMode="linear" keyPoints="${kp}" keyTimes="${kt}"/></circle>`;
  /* tracheostomia */
  const ty0=440;
  o+=`<rect x="14" y="${ty0}" width="352" height="80" rx="8" style="fill:color-mix(in srgb,${AM} 9%,var(--paper));stroke:${AM};stroke-width:1.2;stroke-dasharray:5 3"/>`;
  o+=tx(24,ty0+17,"Tracheostomia: le fonti non coincidono",{b:1});
  o+=tx(24,ty0+34,["Figura: al giorno 7, se la ventilazione attesa supera","7 giorni, si preferisce la tracheostomia.","Testo: dopo circa 2 settimane, con svezzamenti","falliti. Da verificare."]);
  const H=ty0+92;
  return `<svg viewBox="0 0 380 ${H}" role="img" aria-label="Algoritmo di svezzamento dal ventilatore in tre passi. Ventilazione assistita controllata; passo 1 ogni giorno: criteri per la pressione di supporto (almeno in plateau, senza dispnea né muscoli accessori, PaCO2 35-45 mmHg); pressione di supporto per almeno 24 ore; passo 2: criteri per la prova di respiro spontaneo (testa sollevata dal letto, tosse adeguata, niente secrezioni abbondanti, nessuna sedazione); prova di respiro spontaneo con testata 30-45 gradi, saturazione oltre 92 per cento, almeno 6 ore con ZEEP o tubo a T; passo 3: se i criteri sono rispettati estubazione, altrimenti si torna indietro con frecce tratteggiate rosse. Nota sulla tracheostomia: figura al giorno 7 se la ventilazione attesa supera 7 giorni, testo dopo circa 2 settimane con svezzamenti falliti; le fonti non coincidono, da verificare. Criteri da verificare.">${o}</svg>`;
})()},
{id:"fig-gbs-varianti",wide:1,t:"Guillain-Barré: dove colpiscono le varianti",c:"Sei sagome stilizzate originali, con la zona colpita evidenziata e la frequenza scritta nella voce: indicativo, dalla figura della revisione. Tipica: 1-2 casi su 100.000 all'anno (debolezza simmetrica che sale dalle gambe). Paraparetica circa 5%. Faringo-cervico-brachiale circa 3%. Diplegia con parestesie circa 1%. Miller-Fisher circa 30% in Asia e 5-8% in Europa e Nord America (oftalmoplegia, atassia, areflessia). Bickerstaff circa 2% (come Miller-Fisher con disturbo della coscienza). Le zone disegnate per paraparetica, faringo-cervico-brachiale e diplegia con parestesie sono dedotte dal nome: da verificare. A turno, una sagoma alla volta è evidenziata.",enc:["guillain-barre"],gl:[],st:/Guillain|Miller-Fisher|Bickerstaff|variant/i,svg:(()=>{
  const E=FT.e;
  const V="var(--vital)",NE="var(--scrub)",AM="var(--amber)",OK="var(--ok)";
  const mx=(c,p,b)=>`color-mix(in srgb,${c} ${p}%,${b||"var(--paper)"})`;
  const f4=n=>Math.round(n*10000)/10000;
  const D=18;
  const an=(attr,pts)=>`<animate attributeName="${attr}" values="${pts.map(p=>p[1]).join(";")}" keyTimes="${pts.map(p=>f4(p[0]/D)).join(";")}" dur="${D}s" repeatCount="indefinite"/>`;
  const tx=(x,y,lines,o={})=>{lines=[].concat(lines);return `<text class="ft${o.b?" fb":""}" x="${x}" y="${y}" text-anchor="middle" style="font-size:11px">${lines.map((t,i)=>`<tspan x="${x}" dy="${i?13:0}">${E(t)}</tspan>`).join("")}</text>`;};
  const body=mx("var(--ink)",16);
  const ln=(x1,y1,x2,y2,w,c,op)=>`<path d="M${x1} ${y1}L${x2} ${y2}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;opacity:${op||1}"/>`;
  /* zone: parti del corpo in coordinate relative (0,0 = centro, in alto) */
  const Z={
    gambe:c=>ln(-7,68,-9,106,8,c)+ln(7,68,9,106,8,c),
    braccia:c=>ln(-16,34,-26,64,7,c)+ln(16,34,26,64,7,c),
    gola:c=>`<ellipse cx="0" cy="25" rx="8" ry="6" style="fill:${c};opacity:.95"/>`,
    viso:c=>`<circle cx="0" cy="10" r="11" style="fill:${mx(c,35)};stroke:${c};stroke-width:2"/>`,
    occhi:c=>`<circle cx="-4.5" cy="9" r="3" style="fill:${c}"/><circle cx="4.5" cy="9" r="3" style="fill:${c}"/>`,
    parest:c=>[[-27,67],[27,67],[-9,108],[9,108]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.2" style="fill:${c};stroke:var(--paper);stroke-width:1"/>`).join(""),
    atassia:c=>`<path d="M-7 68L-9 106M7 68L9 106" style="fill:none;stroke:${c};stroke-width:2;stroke-dasharray:3 3;stroke-linecap:round"/>`
  };
  const cells=[
    ["Tipica",[],["1-2 casi su","100.000 all'anno"],NE,["gambe","braccia"]],
    ["Paraparetica",[],["circa 5%"],AM,["gambe"]],
    ["Faringo-cervico-","brachiale",["circa 3%"],V,["gola","braccia"]],
    ["Diplegia con","parestesie",["circa 1%"],OK,["viso","parest"]],
    ["Miller-Fisher",[],["circa 30% in Asia","5-8% in Europa e","Nord America"],AM,["occhi","atassia"]],
    ["Bickerstaff",[],["circa 2%"],V,["viso","occhi","atassia"]]
  ];
  const CW=116,CH=208,GX=8,GY=8,X0=8,Y0=8,SL=D/6;
  let o="";
  cells.forEach((c,i)=>{
    const col=i%3,row=(i/3)|0,x=X0+col*(CW+GX),y=Y0+row*(CH+GY),cx=x+CW/2,C=c[3];
    const t0=i*SL;
    o+=`<rect x="${x}" y="${y}" width="${CW}" height="${CH}" rx="14" style="fill:${mx(C,6)};stroke:${mx(C,38)};stroke-width:1.2"/>`;
    const nm=c[1].length?[c[0],c[1]]:[c[0]];
    o+=tx(cx,y+17,nm,{b:1});
    /* sagoma */
    o+=`<g transform="translate(${cx} ${y+46})">`;
    o+=ln(-16,34,-26,64,7,body)+ln(16,34,26,64,7,body)+ln(-7,68,-9,106,8,body)+ln(7,68,9,106,8,body);
    o+=`<rect x="-15" y="28" width="30" height="42" rx="10" style="fill:${body}"/><rect x="-4" y="18" width="8" height="12" style="fill:${body}"/><circle cx="0" cy="10" r="10" style="fill:${body}"/>`;
    c[4].forEach(z=>{o+=Z[z](C)});
    o+=`</g>`;
    o+=tx(cx,y+CH-(c[2].length*13)+6,c[2]);
    const pts=i===0?[[0,1],[t0+SL-.4,1],[t0+SL,0],[D,0]]:i===5?[[0,0],[t0,0],[t0+.4,1],[D,1]]:[[0,0],[t0,0],[t0+.4,1],[t0+SL-.4,1],[t0+SL,0],[D,0]];
    o+=`<rect x="${x}" y="${y}" width="${CW}" height="${CH}" rx="14" opacity="0" style="fill:none;stroke:${C};stroke-width:2.6">${an("opacity",pts)}</rect>`;
  });
  const H=Y0+2*CH+GY+12;
  o+=tx(190,H+8,["Indicativo, dalla figura della revisione.","Zone dedotte dal nome: da verificare."]);
  return `<svg viewBox="0 0 380 ${H+34}" role="img" aria-label="Sei sagome umane stilizzate, una per variante della sindrome di Guillain-Barré, con la zona colpita evidenziata. Tipica: gambe e braccia, 1-2 casi su 100.000 all anno. Paraparetica: gambe, circa 5 per cento. Faringo-cervico-brachiale: gola e braccia, circa 3 per cento. Diplegia con parestesie: viso e punti di formicolio alle mani e ai piedi, circa 1 per cento. Miller-Fisher: occhi e andatura atassica, circa 30 per cento in Asia e 5-8 per cento in Europa e Nord America. Bickerstaff: occhi, andatura e disturbo della coscienza, circa 2 per cento. Indicativo, dalla figura della revisione; zone dedotte dal nome, da verificare. Una sagoma alla volta è evidenziata.">${o}</svg>`;
})()}
];
