{
const PAGE=document.body.dataset.page;

/* ===== Configuración: datos de contacto y enlaces ===== */
const CONFIG={
  email:'themjtechnique@gmail.com',
  linkedin:'https://www.linkedin.com/in/mj-gonzalez-bustos/',
  github:'https://github.com/CodingtheMJ',
  instagram:'https://www.instagram.com/themjtechnique/',
  whatsapp:'',      // p. ej. '+57 300 000 0000' para mostrar el botón de WhatsApp
  vimeo:'',         // enlace a Vimeo o YouTube para mostrar ese botón
  cvFront:'docs/CV_Desarrolladora_MJ_Gonzalez.pdf',       // enlace al PDF del CV de Desarrollo Frontend
  cvArt:'docs/CV_Artistico_MJ_Gonzalez.pdf',         // enlace al PDF del CV Artístico
  formEndpoint:'https://formsubmit.co/ajax/themjtechnique@gmail.com'
};

const $=s=>document.querySelector(s);
const ico=(n,sz=24)=>`<svg class="i" width="${sz}" height="${sz}"><use href="#${n}"/></svg>`;
let U=0;
const R=seed=>{let s=(Math.abs(seed)*7919+13)%2147483647||7;return()=>(s=s*16807%2147483647)/2147483647};
const PAL=['#2B112E','#570E35','#543654','#945F75','#E3CCEE','#5C3131','#A2777B','#D4AAAD','#F1E5E3','#FCEEEC','#000000'];
const C=(h,s,l)=>{s/=100;l/=100;const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>255*(l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1)));const c=[f(0),f(8),f(4)];let best=PAL[0],bd=1e9;PAL.forEach(p=>{const q=[1,3,5].map(i=>parseInt(p.substr(i,2),16));const d=(c[0]-q[0])**2*2+(c[1]-q[1])**2*4+(c[2]-q[2])**2*3;if(d<bd){bd=d;best=p}});return best};
const pick=(r,a)=>a[Math.floor(r()*a.length)];
const wrap=(s,vb='0 0 400 300')=>`<svg class="art" viewBox="${vb}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`;

/* ===== Ilustraciones generadas (marcadores de posición para fotos reales) ===== */
function stage(seed){
  const r=R(seed),id='g'+(U++),hue=pick(r,[352,12,268,200,330]);
  let s=`<defs><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C(hue,45,14)}"/><stop offset="1" stop-color="#000000"/></linearGradient><linearGradient id="${id}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FCEEEC" stop-opacity=".7"/><stop offset="1" stop-color="#FCEEEC" stop-opacity=".08"/></linearGradient><radialGradient id="${id}p"><stop offset="0" stop-color="#FCEEEC" stop-opacity=".8"/><stop offset="1" stop-color="#FCEEEC" stop-opacity="0"/></radialGradient></defs>`;
  s+=`<rect width="400" height="300" fill="url(#${id}b)"/><rect y="218" width="400" height="82" fill="${C(hue,20,10)}"/>`;
  const cx=140+r()*120;
  s+=`<polygon points="${cx-14},0 ${cx+14},0 ${cx+95},236 ${cx-95},236" fill="url(#${id}c)"/><ellipse cx="${cx}" cy="236" rx="110" ry="20" fill="url(#${id}p)"/>`;
  for(let i=0;i<7;i++){const f=C(hue,65,i%2?24:33);s+=`<rect x="${i*10}" width="10" height="300" fill="${f}"/><rect x="${390-i*10}" width="10" height="300" fill="${f}"/>`}
  s+=`<rect width="400" height="26" fill="${C(hue,60,22)}"/>`;
  for(let i=0;i<20;i++)s+=`<circle cx="${i*21+10}" cy="26" r="11" fill="${C(hue,60,22)}"/>`;
  const n=1+Math.floor(r()*3);
  for(let i=0;i<n;i++){
    const fx=cx+(i-(n-1)/2)*48+(r()-.5)*14,fh=70+r()*26,fy=236,t=fy-fh*.7;
    s+=`<ellipse cx="${fx+14}" cy="${fy}" rx="22" ry="4" fill="#000000" opacity=".5"/><path d="M${fx-16} ${fy}Q${fx-18} ${fy-fh*.55} ${fx-8} ${t}L${fx+8} ${t}Q${fx+18} ${fy-fh*.55} ${fx+16} ${fy}Z" fill="#000000"/><circle cx="${fx}" cy="${t-11}" r="11" fill="#000000"/><path d="M${fx+8} ${t}Q${fx+18} ${fy-fh*.55} ${fx+16} ${fy}" stroke="${C(hue,70,72)}" stroke-opacity=".55" fill="none" stroke-width="2"/>`;
  }
  return wrap(s);
}
function land(seed){
  const r=R(seed),id='g'+(U++),h=pick(r,[16,28,200,330,262,180,45]),lh=(h+140)%360;
  let s=`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${C(h,70,80)}"/><stop offset="1" stop-color="${C(h+25,65,58)}"/></linearGradient></defs><rect width="400" height="300" fill="url(#${id})"/>`;
  s+=`<circle cx="${60+r()*280}" cy="${60+r()*60}" r="${24+r()*22}" fill="${C(h+10,95,92)}"/>`;
  for(let k=0;k<4;k++){
    const y=140+k*38;let d=`M0 ${y}`;
    for(let x=0;x<400;x+=100)d+=` Q${x+50} ${y-15-r()*45} ${x+100} ${y+(r()-.5)*24}`;
    s+=`<path d="${d} L400 300 L0 300Z" fill="${C(lh,30+k*6,62-k*13)}"/>`;
  }
  if(r()>.4){const tx=40+r()*320;s+=`<rect x="${tx-2}" y="222" width="4" height="30" fill="${C(lh,30,12)}"/><circle cx="${tx}" cy="212" r="16" fill="${C(lh,35,18)}"/>`}
  for(let i=0;i<3;i++){const bx=100+r()*200,by=50+r()*60;s+=`<path d="M${bx-7} ${by-4}Q${bx-3} ${by-7} ${bx} ${by}Q${bx+3} ${by-7} ${bx+7} ${by-4}" stroke="${C(h,30,25)}" stroke-width="1.6" fill="none"/>`}
  return wrap(s);
}
function tech(seed,v){
  const r=R(seed);v=v??seed%3;
  let s=`<rect width="400" height="300" fill="${C(232,45,13)}"/>`;
  if(v===0){
    for(let i=0;i<30;i++)s+=`<rect x="${r()*400}" y="${r()*180}" width="2" height="2" fill="#FCEEEC" opacity="${.3+r()*.6}"/>`;
    for(let x=0;x<400;x+=25)s+=`<rect x="${x}" y="250" width="25" height="50" fill="${C(140,45,32)}"/><rect x="${x}" y="250" width="25" height="8" fill="${C(120,60,52)}"/><rect x="${x}" y="250" width="1" height="50" fill="#000000" opacity=".3"/>`;
    [[50,192,100],[210,150,90],[300,205,70]].forEach(([x,y,w])=>{s+=`<rect x="${x}" y="${y}" width="${w}" height="16" rx="3" fill="${C(30,60,48)}"/><rect x="${x}" y="${y}" width="${w}" height="4" fill="${C(40,85,66)}"/><circle cx="${x+w/2}" cy="${y-18}" r="6" fill="#F1E5E3" stroke="#A2777B"/>`});
    const px=150,py=250;
    s+=`<ellipse cx="${px}" cy="${py}" rx="18" ry="3" fill="#000000" opacity=".4"/><rect x="${px-14}" y="${py-30}" width="28" height="30" rx="6" fill="#000000"/><circle cx="${px-13}" cy="${py-56}" r="6" fill="#000000"/><circle cx="${px+13}" cy="${py-56}" r="6" fill="#000000"/><rect x="${px-16}" y="${py-58}" width="32" height="30" rx="10" fill="#FCEEEC"/><rect x="${px-16}" y="${py-54}" width="32" height="4" fill="#A2777B"/><path d="M${px+16} ${py-52}l12 -4l-2 8z" fill="#A2777B"/><ellipse cx="${px-6}" cy="${py-42}" rx="4" ry="5" fill="#000000"/><ellipse cx="${px+6}" cy="${py-42}" rx="4" ry="5" fill="#000000"/><circle cx="${px-5}" cy="${py-43}" r="1.3" fill="#FCEEEC"/><circle cx="${px+7}" cy="${py-43}" r="1.3" fill="#FCEEEC"/>`;
  }else if(v===1){
    for(let gx=0;gx<16;gx++)for(let gy=0;gy<12;gy++)if(r()<.55)s+=r()<.5?`<rect x="${gx*25}" y="${gy*25}" width="25" height="3" fill="${C(190,85,58)}"/>`:`<rect x="${gx*25}" y="${gy*25}" width="3" height="25" fill="${C(190,85,58)}"/>`;
    s+=`<circle cx="62" cy="62" r="8" fill="#A2777B"/><g transform="translate(316 232)"><circle r="7" fill="none" stroke="#F1E5E3" stroke-width="3"/><rect x="5" y="-2" width="16" height="4" fill="#F1E5E3"/></g>`;
  }else{
    s+=`<rect x="20" y="20" width="360" height="260" rx="10" fill="${C(232,30,20)}"/><rect x="20" y="20" width="360" height="26" rx="10" fill="${C(232,25,28)}"/>`;
    ['#A2777B','#D4AAAD','#F1E5E3'].forEach((c,i)=>s+=`<circle cx="${38+i*16}" cy="33" r="5" fill="${c}"/>`);
    for(let i=0;i<11;i++){
      let x=60+Math.floor(r()*3)*16;s+=`<rect x="32" y="${62+i*19}" width="12" height="6" fill="#543654"/>`;
      const n=1+Math.floor(r()*3);
      for(let j=0;j<n;j++){const w=20+r()*90;if(x+w>364)break;s+=`<rect x="${x}" y="${60+i*19}" width="${w}" height="9" rx="4" fill="${pick(r,['#A2777B','#E3CCEE','#F1E5E3','#E3CCEE','#F1E5E3'])}"/>`;x+=w+8}
    }
  }
  return wrap(s);
}
function mag(seed,title,sub){
  const r=R(seed),bg=pick(r,['#A2777B','#F1E5E3','#000000','#F1E5E3','#D4AAAD','#D4AAAD']),fg=bg==='#000000'?'#FCEEEC':'#000000';
  const acc=pick(r,['#543654','#FCEEEC','#A2777B','#F1E5E3'].filter(c=>c!==bg));
  let s=`<rect width="300" height="400" fill="${bg}"/>`;
  const v=seed%3;
  if(v===0)s+=`<circle cx="150" cy="258" r="110" fill="${acc}"/><circle cx="150" cy="258" r="56" fill="${bg}"/><circle cx="150" cy="258" r="20" fill="${fg}"/>`;
  else if(v===1)s+=`<path d="M40 400V236A110 110 0 0 1 260 236V400Z" fill="${acc}"/><circle cx="150" cy="242" r="34" fill="${fg}"/><path d="M90 400Q150 286 210 400Z" fill="${fg}"/>`;
  else for(let i=0;i<6;i++)s+=`<rect x="${20+i*45}" y="${150+(i%2)*40}" width="36" height="${250-(i%2)*40}" fill="${i%2?acc:fg}"/>`;
  s+=`<text x="20" y="74" font-family="Candara,Cabin,Segoe UI,sans-serif" font-size="56" font-weight="700" fill="${fg}">${title}</text><text x="22" y="102" font-family="Candara,Cabin,Segoe UI,sans-serif" font-size="16" fill="${fg}">${sub}</text><rect x="214" y="364" width="70" height="26" rx="13" fill="${bg}"/><text x="249" y="382" text-anchor="middle" font-family="Candara,Cabin,Segoe UI,sans-serif" font-size="15" fill="${fg}">Nº 0${seed%9+1}</text>`;
  return wrap(s,'0 0 300 400');
}
function layout(seed){
  const r=R(seed),P=['#A2777B','#543654','#F1E5E3','#000000','#F1E5E3'];
  let s=`<rect width="400" height="300" fill="#F1E5E3"/><rect x="22" y="22" width="176" height="256" fill="#FCEEEC"/><rect x="202" y="22" width="176" height="256" fill="#FCEEEC"/>`;
  s+=`<rect x="36" y="36" width="148" height="130" fill="${pick(r,P)}"/><circle cx="${80+r()*60}" cy="${80+r()*40}" r="${22+r()*14}" fill="${pick(r,P)}"/>`;
  for(let i=0;i<5;i++)s+=`<rect x="36" y="${182+i*16}" width="${80+r()*68}" height="7" fill="#F1E5E3"/>`;
  s+=`<rect x="216" y="40" width="${110+r()*40}" height="18" fill="#000000"/><rect x="216" y="64" width="90" height="18" fill="#000000"/>`;
  for(let c=0;c<2;c++)for(let i=0;i<8;i++)s+=`<rect x="${216+c*78}" y="${100+i*14}" width="${50+r()*20}" height="6" fill="#F1E5E3"/>`;
  s+=`<rect x="216" y="222" width="148" height="44" fill="${pick(r,P)}"/>`;
  return wrap(s);
}
function portrait(){
  return wrap(`<defs><linearGradient id="pt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D4AAAD"/><stop offset="1" stop-color="#5C3131"/></linearGradient></defs><rect width="300" height="600" fill="url(#pt)"/><rect x="180" y="60" width="90" height="160" fill="#F1E5E3" opacity=".35"/><path d="M30 600Q50 440 150 425Q250 440 270 600Z" fill="#000000"/><rect x="128" y="370" width="44" height="64" fill="#000000"/><ellipse cx="150" cy="330" rx="58" ry="72" fill="#000000"/><path d="M90 320Q92 240 152 238Q214 240 212 330Q200 280 150 276Q104 280 90 320Z" fill="#000000"/><path d="M206 300Q212 350 196 384M262 520Q250 460 210 440" stroke="#FCEEEC" stroke-width="3" fill="none" opacity=".7"/>`,'0 0 300 600');
}

/* ===== Contenido de MJ ===== */
const IMG=(f,alt='',fit='cover',eager)=>`<img class="art" src="img/${f}" alt="${alt}"${eager?' decoding="async"':' loading="lazy"'} style="object-fit:${fit}">`;
const SK=[['adobe','Adobe Suite','Photoshop, Illustrator, InDesign, Lightroom, Premiere y After Effects.'],['figma','Figma','Wireframes y prototipos, como los de este sitio.'],['blender','Blender','Modelado y animación 3D.'],['css','CSS','Estilos, animación y diseño adaptable.'],['html','HTML','Estructura de sitios web.'],['js','JavaScript','Interacción y lógica en la web.'],['py','Python','Programación y análisis de datos.'],['unity','Unity','Desarrollo de videojuegos con C#.']];
const TE=[
  {t:'Pedro Páramo',y:'2024',c:'Mandrágora Arte en Escena, colectivo que cofundé',
   roles:['Dramaturgia (adaptación)','Diseño de escenografía','Diseño de iluminación','Asistencia de dirección','Actriz','Danza'],
   d:'Mi adaptación de la novela de Juan Rulfo: Juan Preciado llega a Comala buscando a su padre y encuentra un pueblo de murmullos y ánimas. Un montaje independiente con música en vivo que estrenó temporada en el Teatro Bernardo Romero Lozano.',
   s:[['paramo-1.webp'],['paramo-2.webp'],['paramo-3.webp'],['paramo-4.webp'],['paramo-5.webp'],['paramo-6.webp'],['paramo-7.webp'],['paramo-8.webp'],['paramo-9.webp']]},
  {t:'Piel Mercurio',y:'2025',c:'Centro Nacional de las Artes Delia Zapata Olivella, Colmena Lab',
   roles:['Dirección de arte y escenografía','Diseño','Realización'],
   d:'La obra de Philip Ridley sobre jóvenes que intentan sobrevivir en una ciudad devastada. Fui seleccionada para la residencia de escenografía: en pocas semanas levantamos un espacio posapocalíptico con materiales reciclados y las 3 funciones fueron a sala llena.',
   s:[['piel-1.webp'],['piel-2.webp'],['piel-3.webp'],['piel-4.webp'],['piel-5.webp']]},
  {t:'Hércules y el establo de Augías',y:'2026',c:'Mandrágora Arte en Escena, colectivo que cofundé',
   roles:['Asistencia de dirección','Diseño de escenografía','Diseño de iluminación','Actriz (dos personajes)'],
   d:'La comedia de Friedrich Dürrenmatt: un Hércules endeudado intenta limpiar la Élide y termina atrapado en la burocracia. Un montaje independiente con música en vivo.',
   s:[['hercules-1.webp'],['hercules-2.webp'],['hercules-3.webp'],['hercules-4.webp']]},
  {t:'Barahúnda',y:'2023',c:'Colectivo Uvas Chéveres, proyecto independiente',
   roles:['Dirección','Guion','Producción','Bailarina'],
   d:'Obra corta de 15 minutos sobre lo que esconde la gente de circo: el payaso solitario, la bailarina sexualizada, el bailarín doble faz rechazado por todos.',
   s:[['barahunda-1.webp'],['barahunda-2.webp'],['barahunda-3.webp']]}
];
const TSEC=[{id:'game',t:'Videojuegos',k:['N','P','R']},{id:'web',t:'Páginas web'},{id:'m3d',t:'Modelado 3D y animación'}];
const TK=[
  {sec:'m3d',key:'B',n:'blender',t:'Exploraciones en Blender',m:'Modelado, texturizado y animación 3D',b:'Reel 3D',
   d:'Exploraciones primarias de modelado y animación en Blender: un caracol con gestualidad, objetos modelados y texturizados, y un personaje con caminata, expresiones y lip-sync.',gal:[]},
  {sec:'game',key:'R',n:'reconstruir',t:'Reconstruir a través',m:'Juego de decisiones de terror / C# y web interactiva',
   roles:['Guion','Diseño de caminos','Programación en C#'],
   d:'Despiertas sin memoria en una casa que huele a polvo y humedad: eliges puertas, reúnes cajas y pistas, y descubres quién eres en uno de dos finales. La versión web interactiva la construí con Claude.',gal:[],
   links:[['Jugar en la web','https://reconstruir-a-traves-interactivo.vercel.app'],['Ver el código','https://github.com/CodingtheMJ/RECONSTRUIR-A-TRAVES']]},
  {sec:'web',key:'J',n:'journey',t:'Journey',m:'E-commerce / Bootcamp Generation Colombia 2025',
   roles:['Diseño frontend','UX/UI','Dirección de imagen','Diseño de assets','Apoyo en backend'],
   d:'Plataforma de e-commerce que ofrece a niñas y niños con trastorno del espectro autista productos didácticos adaptados a sus necesidades, con un enfoque de informar a todo público. Su mascota es Blue-T, la ballena que acompaña la navegación.',
   gal:['journey-1','journey-2','journey-3','journey-4'],
   links:[['Visitar el sitio','https://journey-ecommerce.vercel.app/index.html'],['Ver el código','https://github.com/httpsmarioooo/ProyectoEcomerce-RR-PA2']]},
  {sec:'game',key:'N',n:'notando',t:'Notando',m:'Terror 2D en pixel art / GDevelop',
   roles:['Diseño de personajes','Historia base','Programación en GDevelop','Fondos'],
   d:'Mamá dejó de responder hace tres noches. Siguiendo sus notas, recorres la casa, un hospital y una capilla sin mirar atrás, mientras algo te sigue. Está basado en Reconstruir a través y lo construí desde cero en menos de 20 horas.',
   gal:['notando-1','notando-2'],links:[['Jugar en gd.games','https://gd.games/themjtechnique/notando']]},
  {sec:'game',key:'P',n:'pandout',t:'PAND-OUT: Fight your way out',m:'Videojuego 3D / Unity y Blender',
   roles:['Programación en Unity','Diseño del juego','Modelado en Blender','Diseño de personajes y escenarios','Diseño de pantallas'],
   d:'Kumo, un panda ninja, debe escapar de un laberinto recogiendo llaves y esquivando trampas para no perder su honor.',
   gal:['pandout-1','pandout-2','pandout-3']}
];
const PF=[
  {k:'adarryn',roles:['Dirección','Iluminación','Maquillaje','Edición','Escenografía','Historia'],t:'Adarryn',g:'Fotografía conceptual de personaje',
   d:'Adarryn es una mujer gorrión que pierde sus alas trágicamente y, al no poder hablar, se comunica con la danza. A raíz de esto, es reclutada por un circo y su acto proviene de la flor seca.',
   r:[2.22,.45,.45,2.22,2.22,.45,2.22,.45]},
  {k:'asterion',roles:['Dirección','Fotomontaje','Edición'],t:'La casa de Asterión',g:'Fotografía narrativa y fotomontaje',num:true,
   d:'El cuento de Jorge Luis Borges narrado en fotografías y fotomontaje. Asterión es un minotauro que vive solo en un lugar de muchas puertas y corredores, sueña con mundos lejanos y con su destino mientras espera a quien logre matarlo.',
   r:[1.5,1.5,.845,1.5,1.5]},
  {k:'teatral',roles:['Fotografía','Edición'],t:'Fotografía teatral',g:'Registro de artes escénicas',c:'Funciones de teatro y danza',
   d:'Fotos tomadas durante funciones en vivo, buscando el gesto, el movimiento y la luz de cada escena.',
   r:[1.5,1.5,1.5,1.5,1.5]}
];
const VID=[
  {id:'y5naEyQ65GY',roles:['Dirección','Guion','Cámara','Edición','Producción'],t:'En-Cadré',g:'Cortometraje / Thriller',b:'Participó en Bogoshorts',c:['#2B112E','#5C3131'],
   d:'Thriller corto participante de Bogoshorts 2024; sobre la identidad oculta en lo profundo de la mente humana.'},
  {id:'usUTmI9EGKY',roles:['Dirección','Guion','Cámara','Edición','Producción'],t:'La nieve ardió en otra vida',g:'Stop motion',b:'Hecho en 18 horas',c:['#5C3131','#A2777B'],
   d:'Un stop motion hecho desde cero en solo 18 horas.'},
  {id:'wiR8U931_g8',roles:['Dirección','Guion','Edición','Producción','Iluminación'],t:'Sin Máscara: La dulce realidad',g:'Filminuto / Terror psicológico',b:'Filminuto',c:['#000000','#543654'],
   d:'Ronny tiene doble personalidad y oye la voz de su abuela, que le dice que calme su ansia de sangre con los dulces que ella le daba. En realidad está consumiendo drogas y, tras cometer un asesinato, termina en una sobredosis. Hecho en conjunto con el Colectivo Uvas Chéveres.'},
  {id:'Jp94fO4f1Ss',roles:['Dirección','Producción','Montaje de la instalación','Iluminación'],t:'Susurros tras la máscara',g:'Instalación sensorial',b:'Montada en un hospital',c:['#000000','#A2777B'],
   d:'Instalación sensorial por rondas hecha en un hospital abandonado real, construida a partir del filminuto Sin Máscara: La dulce realidad con el Colectivo Uvas Chéveres.'}
];
const PROG=Array.from({length:12},(_,i)=>`programa-${i}.webp`);
const MAG=[
  {n:'01',t:'Flyers y arañas promocionales',s:'Piezas de difusión para obras de teatro',bg:'dark',
   pages:[{s:'Piezas de difusión para obras de teatro',split:['p1-arana',[['p1-marat']]]},{s:'Amores Destinados, Pedro Páramo y Como sombras pasaron',split:['p1-amores',[['p1-pp2'],['p1-sombras']]]}]},
  {n:'02',t:'Boletería y banners',s:'Boletas, bonos de apoyo y banners para funciones',bg:'light',
   pages:[{s:'Banners de Pedro Páramo y Como sombras pasaron, boleta de Marat/Sade',span:['p2-banner-pp','p2-banner-sombras'],rows:[['p2-boleta-marat']]},{s:'Banners y bono de apoyo de Amores Destinados',span:['p2-banner-pp','p2-banner-sombras'],rows:[['p2-bono-1']]}]},
  {n:'03',t:'Programas de mano',s:'Portadas e interiores pensados para el público',bg:'dark2',
   pages:[{s:'Pedro Páramo (2025) y Marat/Sade (2023)',rows:[['p3-pp-1'],['p3-marat-esp','p3-marat-int']]},{s:'Amores Destinados y Desconectados',rows:[['p3-amores'],['p3-desc-esp','p3-desc-4']]}]},
  {n:'04',t:'Marca y personaje para animación',s:'Identidad de marca y diseño de personaje',bg:'lav',
   pages:[{s:'Rekishi',ich:598,pan:{c:'rk',l:'Personaje para animación',d:'Rekishi, cortometraje animado 2D'},note:{p:'Una muñeca de porcelana del Japón del periodo Heian cobra vida tras la guerra y viaja en el tiempo para resistirla. Cada viaje la agrieta, y sana sus heridas con kintsugi.',links:[['Leer el guión final','docs/Rekishi-guion.pdf'],['Ver el dossier','docs/Rekishi-dossier.pdf']]},rows:[['p4-rekishi-poster']]},{s:'Diseño Piel Mercurio',ich:1004,pan:{c:'pm',l:'Diseño Piel Mercurio',d:'Marcas y etiquetas de los productos del universo de la obra'},rows:[['p4-caligo-logo','p4-caligo-label'],['p4-papillion','p4-atalanta'],['p4-numillia','p4-danaus']]}]}
];
const DZ={'p1-arana':[.5,'Araña promocional','Hércules y el establo de Augías'],'p1-hercules':[.707,'Flyer','Hércules y el establo de Augías'],'p1-amores':[.7127,'Afiche','Amores Destinados'],'p1-amores-foto':[.75,'Foto de escena','Amores Destinados'],'p2-amores-foto-1':[2.2222,'Foto de escena','Amores Destinados'],'p2-amores-foto-2':[1.3251,'Foto de escena','Amores Destinados'],'p1-marat':[.7069,'Póster','Marat/Sade'],'p1-pp2':[.7071,'Afiche','Pedro Páramo'],'p1-sombras':[.707,'Flyer para historias','Como sombras pasaron'],
 'p2-banner-pp':[6.1903,'Banner','Pedro Páramo'],'p2-banner-sombras':[5.2884,'Banner','Como sombras pasaron'],'p2-boleta-marat':[2.2784,'Boleta','Marat/Sade'],'p2-bono-1':[2.401,'Bono de apoyo','Amores Destinados'],
 'p3-pp-1':[1.5357,'Programa de mano, portada','Pedro Páramo (2025)'],'p3-marat-esp':[1.7778,'Programa de mano, contraportada y portada','Marat/Sade (2023)'],'p3-marat-int':[1.3946,'Programa de mano, intérpretes','Marat/Sade (2023)'],'p3-desc-esp':[1.7778,'Programa de mano, contraportada y portada','Desconectados'],'p3-marat':[.6973,'Programa de mano, portada','Marat/Sade (2023)'],'p3-desc-1':[1.5639,'Programa de mano, portada','Desconectados'],'p3-desc-4':[1.5639,'Programa de mano, interior','Desconectados'],'p3-pp-4':[1.5357,'Programa de mano, reparto','Pedro Páramo (2025)'],'p3-amores':[2.5654,'Programa de mano','Amores Destinados'],
 'p4-rekishi-turn':[1.7981,'Diseño de personaje','Rekishi, la protagonista'],'p4-rekishi-poster':[1.7127,'Portada','Rekishi'],'p4-caligo-logo':[1.4076,'Logo','Cerveza Caligo'],'p4-caligo-label':[1.6352,'Etiqueta','Cerveza Caligo'],'p4-papillion':[1.1427,'Etiqueta de champaña','Papillion Doré'],'p4-atalanta':[.8718,'Etiqueta de laca para pelo','Atalanta by Lola'],'p4-numillia':[1.9986,'Caja de fósforos','Numillia'],'p4-danaus':[1,'Etiqueta de ambientador','Danaus Rosae']};

const HOV={'p1-arana':'Araña - Hércules (2026)','p1-marat':'Póster - Marat/Sade (2022)','p1-amores':'Afiche - Amores Destinados (2021)','p1-pp2':'Afiche - Pedro Páramo (2024)','p1-sombras':'Flyer - Sombras (2026)'};
const YR={'p1-arana':'2026','p1-marat':'2022','p1-amores':'2021','p1-pp2':'2024','p1-sombras':'2026'};
if(PAGE==='inicio'){
/* ===== Inicio ===== */
const panel=$('#panel'),cimg=$('#cimg');
if(matchMedia('(hover:hover) and (prefers-reduced-motion:no-preference)').matches){
  panel.addEventListener('mousemove',e=>{const b=panel.getBoundingClientRect(),dx=(e.clientX-b.left)/b.width-.5,dy=(e.clientY-b.top)/b.height-.5;cimg.style.setProperty('--x',`${-dx*18}px`);cimg.style.setProperty('--y',`${-dy*18}px`);cimg.style.setProperty('--r',`${dx*2}deg`)});
  panel.addEventListener('mouseleave',()=>{['--x','--y','--r'].forEach(k=>cimg.style.setProperty(k,'0'))});
}
}
if(PAGE==='sobre-mi'){
/* ===== Sobre mí ===== */
$('#sk').innerHTML=SK.map(([f,n,t])=>`<li><button type="button" aria-label="${n}: ${t}"><img src="img/sk3-${f}.webp" alt=""></button><span class="tip">${t}</span></li>`).join('');
const chips=['Desarrollo frontend','Diseño UX/UI','Dramaturgia y guion','Desarrollo de videojuegos','Animación 2D y 3D','Dirección escénica','Escenografía e iluminación','Diseño gráfico e identidad','Producción','Fotografía y video','Creatividad','Trabajo en equipo','Adaptabilidad'];
const ch=chips.map(c=>`<span>${c}</span>`).join('');
$('#chipsTrack').innerHTML=ch+ch.replace(/<span>/g,'<span aria-hidden="true">');
[['#cvF',CONFIG.cvFront],['#cvA',CONFIG.cvArt]].forEach(([id,u])=>{const a=$(id);if(u){a.href=u;a.target='_blank';a.rel='noopener'}else a.addEventListener('click',e=>{e.preventDefault();toast('Este CV aún no está enlazado: se agrega en CONFIG del archivo js/site.js.')})});
}
if(PAGE==='portafolio'){
/* ===== Portafolio ===== */
const hub=$('#hub');
const Q=[['tl','teatro.html','Teatro','Dramaturgia, diseño escénico y actuación',IMG('paramo-1.webp')],['tr','audiovisual.html','Audiovisual','Fotografía y video',IMG('adarryn2.webp')],['bl','tecnologia.html','Tecnología','Videojuegos, web y animación 3D',IMG('tp-pandout.webp')],['br','diseno.html','Diseño','Piezas gráficas',IMG('dz-p1-amores-foto.webp','Foto de escena de Amores Destinados')]];
hub.insertAdjacentHTML('afterbegin',Q.map(([k,h,t,s,a])=>`<a class="q" href="${h}" data-q="${k}">${a}<span class="lab"><h3>${t}</h3><small>${s}</small><em>Ver proyectos</em></span></a>`).join(''));
hub.querySelectorAll('.q').forEach(q=>{const on=()=>{hub.dataset.h=q.dataset.q};q.addEventListener('mouseenter',on);q.addEventListener('focus',on)});
hub.addEventListener('mouseleave',()=>{delete hub.dataset.h});
hub.addEventListener('focusout',e=>{if(!hub.contains(e.relatedTarget))delete hub.dataset.h});
}
const toast=msg=>{const t=$('#toast');t.textContent=msg;t.classList.add('show');clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove('show'),3200)};
/* ===== Carrusel ===== */
const videoSlide=(art,src='')=>`${art}<button class="play" type="button" data-src="${src}" aria-label="Reproducir video">${ico('i-play',30)}</button><span class="vnote">Video de ejemplo: aquí va el archivo .mp4 del proyecto.</span>`;
function car(host,slides,label){
  const n=slides.length;
  host.innerHTML=`<div class="carw"><div class="car" tabindex="0" role="region" aria-label="${label}">${slides.map(s=>`<div class="sl">${s}</div>`).join('')}</div><button class="cnav prev" type="button" aria-label="Anterior">${ico('i-l')}</button><button class="cnav next" type="button" aria-label="Siguiente">${ico('i-r')}</button><div class="cdots">${slides.map((_,i)=>`<button type="button" aria-label="Ir a ${i+1} de ${n}"${i?'':' class="on"'}></button>`).join('')}</div></div>`;
  const c=host.querySelector('.car'),ds=[...host.querySelectorAll('.cdots button')];
  const cur=()=>Math.round(c.scrollLeft/c.clientWidth);
  const go=i=>c.scrollTo({left:((i+n)%n)*c.clientWidth,behavior:'smooth'});
  host.querySelector('.prev').addEventListener('click',()=>go(cur()-1));
  host.querySelector('.next').addEventListener('click',()=>go(cur()+1));
  ds.forEach((d,i)=>d.addEventListener('click',()=>go(i)));
  let raf=0;
  c.addEventListener('scroll',()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>{const k=cur();ds.forEach((d,i)=>d.classList.toggle('on',i===k))})});
  c.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(cur()+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(cur()-1)}});
}
document.addEventListener('click',e=>{
  const b=e.target.closest('.play');if(!b)return;
  if(b.dataset.src){const v=document.createElement('video');v.src=b.dataset.src;v.controls=true;v.autoplay=true;v.playsInline=true;b.parentElement.replaceChildren(v);return}
  const n=b.nextElementSibling;n.classList.add('show');clearTimeout(n._h);n._h=setTimeout(()=>n.classList.remove('show'),2800);
});

if(PAGE==='teatro'){
/* ===== Teatro ===== */
const feat=$('#feat'),lineup=$('#lineup');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function showTeatro(i,scroll){
  const p=TE[i];
  car($('#fcar'),p.s.map(([f,fit],k)=>IMG(f,`${p.t}, foto ${k+1}`,fit,true)),`Fotos de ${p.t}`);
  $('#fdesc').innerHTML=`<h3>${esc(p.t)}</h3><p class="meta">${esc([p.y,p.c].filter(Boolean).join(' / '))}</p><p class="lbl">Mi rol</p><ul class="roles">${p.roles.map(r=>`<li>${esc(r)}</li>`).join('')}</ul><p class="syn">${esc(p.d)}</p>`;
  lineup.innerHTML=TE.map((q,j)=>j===i?'':`<button class="pv" type="button" data-i="${j}" aria-label="Iluminar ${esc(q.t)}"><span class="cone"></span><span class="spot"><span class="pool"></span><span class="mini">${IMG(q.s[0][0])}</span></span><b>${esc(q.t)}</b></button>`).join('');
  feat.classList.remove('flick');void feat.offsetWidth;feat.classList.add('flick');
  if(scroll)feat.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});
}
lineup.addEventListener('click',e=>{const b=e.target.closest('.pv');if(b)showTeatro(+b.dataset.i,true)});
showTeatro(0);
}
if(PAGE==='tecnologia'){
/* ===== Tecnología ===== */
{
  const r=R(77);let s='';
  for(let i=0;i<30;i++){
    const L=r()<.5,dir=L?1:-1,y=30+r()*840,x0=L?-10:1410,x1=x0+dir*(80+r()*280),dy=(r()<.5?-1:1)*(20+r()*50),x2=x1+dir*Math.abs(dy),x3=x2+dir*(40+r()*200);
    s+=`<path class="trace" d="M${x0} ${y}H${x1}L${x2} ${y+dy}H${x3}"/><circle class="node${r()<.5?' h':''}" cx="${x3}" cy="${y+dy}" r="8"/>`;
  }
  $('#circ').innerHTML=s;
}
const tec=$('#tecnologia'),kb=$('#kb');
const e3=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const keyHTML=(p,i,w)=>`<button class="key${w?' wide':''}" type="button" id="key-${p.key}" data-i="${i}" aria-label="${e3(p.t)}: ver video y detalles"><span class="kface"><span class="klg" aria-hidden="true">${p.key}</span><span class="kscreen"><img src="img/tp-${p.n}.webp" alt=""><video muted loop playsinline preload="none" data-src="video/tv-${p.n}-loop.mp4"></video>${p.b?`<span class="kbadge">${e3(p.b)}</span>`:''}<span class="kplay">${ico('i-play',26)}</span></span><span class="kt">${e3(p.t)}</span><span class="km">${e3(p.m)}</span></span></button>`;
kb.innerHTML=TSEC.map(sc=>{const o=sc.k||[],ks=TK.map((p,i)=>[p,i]).filter(([p])=>p.sec===sc.id).sort(([a],[b])=>o.indexOf(a.key)-o.indexOf(b.key));return `<section class="krow"><h3 class="khead"><span>${e3(sc.t)}</span></h3><div class="keys${ks.length===3?' n3':''}">${ks.map(([p,i])=>keyHTML(p,i,ks.length===1)).join('')}</div></section>`}).join('');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const loops=[...kb.querySelectorAll('video')];
const vio=new IntersectionObserver(es=>es.forEach(en=>{const v=en.target;if(en.isIntersecting&&!still){if(!v.src)v.src=v.dataset.src;v.play().then(()=>v.classList.add('on')).catch(()=>{})}else v.pause()}),{threshold:.5});
loops.forEach(v=>vio.observe(v));
const kd=$('#kdlg');let cur=null;
function kMedia(p,which){
  const m=$('#kMain');
  if(which==='v'){m.innerHTML=`<video controls playsinline autoplay preload="metadata" poster="img/tp-${p.n}.webp" src="video/tv-${p.n}.mp4"></video>`}
  else m.innerHTML=`<img src="img/tg-${which}.webp" alt="${e3(p.t)}">`;
  $('#kThumbs').querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.m===which));
}
function openKey(i){
  const p=TK[i];cur=p;
  $('#kTag').textContent=p.m;$('#kT').textContent=p.t;
  $('#kB').textContent=p.b||'';$('#kB').hidden=!p.b;
  $('#kR').innerHTML=(p.roles||[]).map(r=>`<li>${e3(r)}</li>`).join('');$('#kR').hidden=!p.roles;
  $('#kD').textContent=p.d;$('#kW').textContent=p.w||'';$('#kW').hidden=!p.w;
  $('#kL').innerHTML=(p.links||[]).map(([l,u],j)=>`<a class="btn${j?' ghost':''}" href="${u}" target="_blank" rel="noopener">${e3(l)}</a>`).join('');
  $('#kThumbs').innerHTML=p.gal.length?`<button type="button" data-m="v" class="vth"><img src="img/tp-${p.n}.webp" alt=""><span>${ico('i-play',18)}</span></button>`+p.gal.map(g=>`<button type="button" data-m="${g}"><img src="img/tg-${g}.webp" alt=""></button>`).join(''):'';
  kMedia(p,'v');kd.showModal();
}
$('#kThumbs').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&cur)kMedia(cur,b.dataset.m)});
kd.addEventListener('close',()=>{$('#kMain').innerHTML='';cur=null});
const press=(k,then)=>{k.classList.add('down');tec.classList.add('live');setTimeout(()=>{k.classList.remove('down');tec.classList.remove('live');then&&then()},170)};
kb.addEventListener('click',e=>{const k=e.target.closest('.key');if(k)press(k,()=>openKey(+k.dataset.i))});
kb.querySelectorAll('.key').forEach(k=>{k.addEventListener('mouseenter',()=>tec.classList.add('live'));k.addEventListener('mouseleave',()=>tec.classList.remove('live'))});
document.addEventListener('keydown',e=>{
  if(kd.open||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA/.test(document.activeElement?.tagName||''))return;
  const k=document.getElementById('key-'+e.key.toUpperCase());if(!k)return;
  e.preventDefault();k.scrollIntoView({behavior:still?'auto':'smooth',block:'center'});press(k,()=>openKey(+k.dataset.i));
});
}
if(PAGE==='audiovisual'){
/* ===== Audiovisual ===== */
const esc2=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const item=(p,i,dup)=>`<button class="ph2" type="button" data-k="${p.k}" data-i="${i}" style="aspect-ratio:${p.r[i]}"${dup?' tabindex="-1" aria-hidden="true"':''} aria-label="${esc2(p.t)}, foto ${i+1}"><img src="img/ft-${p.k}-${i+1}-t.webp" alt="">${p.num?`<span class="num">${i+1}</span>`:''}</button>`;
$('#photoRows').innerHTML=PF.map((p,n)=>`<article class="prow${n%2?'':' rev'}"><div class="pinfo"><p class="tag">${esc2(p.g)}</p><h4>${esc2(p.t)}</h4>${p.c?`<p class="meta">${esc2(p.c)}</p>`:''}<ul class="roles sm">${p.roles.map(r=>`<li>${esc2(r)}</li>`).join('')}</ul><p>${esc2(p.d)}</p><button class="btn ghost sm" type="button" data-open="${p.k}">Ver la serie (${p.r.length})</button></div><div class="marq pstrip"><div class="track" style="--d:${p.r.length*7}s">${p.r.map((_,i)=>item(p,i)).join('')}${p.r.map((_,i)=>item(p,i,1)).join('')}</div></div></article>`).join('');
const gal=$('#gal');let gk=null,gi=0;
function gShow(){const p=PF.find(x=>x.k===gk);$('#gFig').innerHTML=`<img src="img/ft-${p.k}-${gi+1}.webp" alt="${esc2(p.t)}, foto ${gi+1}">`;$('#gT').textContent=p.t;$('#gN').textContent=`${gi+1} de ${p.r.length}`}
function gOpen(k,i){gk=k;gi=i;gShow();if(!gal.open)gal.showModal()}
function gStep(d){const n=PF.find(x=>x.k===gk).r.length;gi=(gi+d+n)%n;gShow()}
$('#photoRows').addEventListener('click',e=>{const b=e.target.closest('.ph2');if(b)return gOpen(b.dataset.k,+b.dataset.i);const o=e.target.closest('[data-open]');if(o)gOpen(o.dataset.open,0)});
$('#gPrev').addEventListener('click',()=>gStep(-1));$('#gNext').addEventListener('click',()=>gStep(1));
gal.addEventListener('keydown',e=>{if(e.key==='ArrowRight')gStep(1);if(e.key==='ArrowLeft')gStep(-1)});
const canEmbed=/^https?:$/.test(location.protocol)&&!/claude|anthropic/i.test(location.hostname);
const poster=v=>`<span class="poster" style="--pa:${v.c[0]};--pb:${v.c[1]}"><span class="ptitle">${esc2(v.t)}</span><img class="yt" src="https://img.youtube.com/vi/${v.id}/hqdefault.jpg" alt=""></span>`;
$('#films').innerHTML=VID.map((v,i)=>`<button class="film" type="button" data-v="${i}"><span class="pwrap">${poster(v)}<span class="pplay">${ico('i-play',30)}</span></span><span class="fbody"><span class="tag">${esc2(v.g)}</span><b>${esc2(v.t)}</b><span class="roles sm">${v.roles.map(r=>`<span>${esc2(r)}</span>`).join('')}</span><span class="fd">${esc2(v.d)}</span>${v.w?`<span class="warn">${esc2(v.w)}</span>`:''}</span></button>`).join('');
const fixYt=root=>root.querySelectorAll('img.yt').forEach(img=>{const drop=()=>img.remove();if(img.complete&&!img.naturalWidth)drop();else img.addEventListener('error',drop)});
fixYt($('#films'));
const vd=$('#vdlg');
$('#films').addEventListener('click',e=>{const b=e.target.closest('.film');if(!b)return;const v=VID[+b.dataset.v],url=`https://www.youtube.com/watch?v=${v.id}`;
  $('#vG').textContent=v.g;$('#vT').textContent=v.t;$('#vR').innerHTML=v.roles.map(r=>`<li>${esc2(r)}</li>`).join('');$('#vD').textContent=v.d;$('#vW').textContent=v.w||'';$('#vW').hidden=!v.w;$('#vLink').href=url;
  $('#vFrame').innerHTML=canEmbed?`<iframe src="https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0" title="${esc2(v.t)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`:`${poster(v)}<span class="vnote2">El video se reproduce en el sitio publicado. Aquí puedes abrirlo en YouTube.</span>`;
  fixYt($('#vFrame'));vd.showModal()});
vd.addEventListener('close',()=>{$('#vFrame').innerHTML=''});
}
if(PAGE==='diseno'){
/* ===== Diseño: revista ===== */
const CW=920,CH=1100,G=16;
const AR={'p3-pp-1':1.25,'p3-marat-esp':1.456,'p3-marat-int':1.142,'p3-amores':1.25,'p3-desc-esp':1.456,'p3-desc-4':1.142};
const POS={'p3-amores':'97% 50%','p3-desc-esp':'0% 50%','p3-desc-4':'0% 50%','p3-marat-esp':'0% 50%','p3-pp-1':'30% 50%'};
const CAP={};
const ar=k=>AR[k]||DZ[k][0];
const rowBoxes=(row,x,y,W)=>{const S=row.reduce((a,k)=>a+ar(k),0);let h=(W-G*(row.length-1))/S;const cp=Math.min(...row.map(k=>CAP[k]||Infinity));if(h>cp)h=cp;let cx=x+(W-(S*h+G*(row.length-1)))/2;return {h,boxes:row.map(k=>{const w=ar(k)*h,bx={k,x:cx,y,w,h};cx+=w+G;return bx})}};
function stack(rows,W){let y=0,out=[];rows.forEach(r=>{const {h,boxes}=rowBoxes(r,0,y,W);out.push(...boxes);y+=h+G});return {boxes:out,h:y-G}}
function layoutPage(p,ch=CH){
  let boxes,w,h;
  if(p.split){
    const [L,R]=p.split,rl=DZ[L][0];let lo=100,hi=CW-100;
    for(let i=0;i<40;i++){const lw=(lo+hi)/2,lh=lw/rl,rh=stack(R,CW-lw-G).h;if(lh>rh)hi=lw;else lo=lw}
    const lw=lo,st=stack(R,CW-lw-G);boxes=[{k:L,x:0,y:0,w:lw,h:lw/rl},...st.boxes.map(b=>({...b,x:b.x+lw+G}))];w=CW;h=Math.max(lw/rl,st.h);
  }else{const st=stack(p.rows,CW);boxes=st.boxes;w=CW;h=st.h}
  const f=Math.min(1,ch/h,p.f||1);const ox=(CW-w*f)/2,oy=(ch-h*f)/2;
  return boxes.map(b=>({k:b.k,x:(ox+b.x*f)/CW*100,y:(oy+b.y*f)/ch*100,w:b.w*f/CW*100,h:b.h*f/ch*100}));
}
const CALIGO={p:'Diseño Piel Mercurio. Una de las marcas creadas para el universo de Piel Mercurio. Estuve encargada de hacer las etiquetas y marcas de todos los productos usados en el universo teatral de la obra, y estos son los diseños a destacar.'};
const INFO={'p4-rekishi-poster':{p:'Cortometraje de animación 2D, en desarrollo para 2027 (fantasía, drama histórico, 15 min). En el Japón del periodo Heian, una muñeca de porcelana cobra vida tras absorber el dolor de la guerra que acabó con su familia. Con su kimono puede viajar en el tiempo para resistir contra la guerra, pero cada viaje la agrieta, y sana sus heridas con kintsugi. Cuando ya no resiste más, usa su último viaje para salvar a la niña que fue su dueña.',links:[['Leer el guión final','docs/Rekishi-guion.pdf'],['Ver el dossier','docs/Rekishi-dossier.pdf']]},'p4-caligo-logo':CALIGO,'p4-caligo-label':CALIGO,'p4-papillion':CALIGO,'p4-atalanta':CALIGO,'p4-numillia':CALIGO,'p4-danaus':CALIGO};
const FULL={};
let PN=0;
const SPAN_CH=Math.round(CH*.35);
const spanHTML=(ks,j,sw)=>`<div class="mspanc"${sw?` style="width:${sw}%;left:${j?-sw/2:100-sw/2}%"`:''}>${ks.map(k=>`<button type="button" class="zi" data-k="${k}" style="aspect-ratio:${DZ[k][0]}"${j?' tabindex="-1" aria-hidden="true"':` aria-label="Ampliar: ${DZ[k][1]}, ${DZ[k][2]}"`}><img src="img/dz-${k}.webp" alt="" loading="lazy" decoding="async"><span class="zcap">${HOV[k]||`${DZ[k][1]} - ${DZ[k][2]}`}</span></button>`).join('')}</div>`;
const pageHTML=(p,pg,j)=>`<div class="mpage mp-${p.bg} ${j?'mright':'mleft'}"><header class="mhead mspread"><span class="mnum">${p.n}</span><span class="mtt"><b>${p.t}</b><small>${p.s}</small></span></header>${pg.span?spanHTML(pg.span,j,pg.sw):''}${pg.pan?`<div class="mpan pan-${pg.pan.c}"><div class="mpanlab"><b>${pg.pan.l}</b><small>${pg.pan.d}</small></div>`:''}<div class="mcont${pg.span?' mlow':''}">${layoutPage(pg,pg.ich||(pg.span?SPAN_CH:CH)).map(b=>`<button type="button" class="zi" data-k="${b.k}" style="left:${b.x}%;top:${b.y}%;width:${b.w}%;height:${b.h}%" aria-label="Ampliar: ${DZ[b.k][1]}, ${DZ[b.k][2]}"><img src="img/dz-${b.k}.webp" alt="" style="object-position:${POS[b.k]||'50% 50%'}" loading="lazy" decoding="async"><span class="zcap">${HOV[b.k]||`${DZ[b.k][1]} - ${DZ[b.k][2]}`}</span></button>${FULL[b.k]?`<button type="button" class="zfull" data-full="${b.k}" style="left:${b.x}%;top:${b.y+b.h}%">${FULL[b.k].label}</button>`:''}`).join('')}</div>${pg.note?`<div class="mnote"><p>${pg.note.p}</p><span>${pg.note.links.map(([l,h])=>`<a href="${h}" target="_blank" rel="noopener">${l}</a>`).join('')}</span></div>`:''}${pg.pan?'</div>':''}<span class="mfolio">${++PN}</span></div>`;
const COVER=`<div class="mpage mcover mcover-img"><img src="img/portada-diseno.webp" alt="Diseños, hechos por MJ"></div>`;
const BACK=`<div class="mpage mback"><img class="mpanda" src="img/panda.webp" alt=""><h3>MJ González Bustos</h3><p>Diseño gráfico para teatro, marca y animación.</p><p class="mmail">themjtechnique@gmail.com</p><a class="btn" href="contacto.html">Escríbeme</a></div>`;
const PAGES=[COVER,...MAG.flatMap(p=>p.pages.map((pg,j)=>pageHTML(p,pg,j))),BACK];
const book=$('#book'),wrap=$('#magwrap');let leaves=[],flipped=0,busy=0,mode='';
const LABELS=['Portada','01 Flyers','02 Boletería','03 Programas','04 Marca','Contraportada'];
function setZ(){const n=leaves.length;leaves.forEach((l,i)=>{l.style.zIndex=i<flipped?i+1:n-i})}
function renderBook(){const n=leaves.length;leaves.forEach((l,i)=>l.classList.toggle('flip',i<flipped));book.classList.toggle('start',flipped===0);book.classList.toggle('end',flipped===n);$('#bPrev').disabled=flipped===0;$('#bNext').disabled=flipped===n;$('#sPrev').disabled=flipped===0;$('#sNext').disabled=flipped===n;$('#bLab').textContent=LABELS[flipped];document.querySelectorAll('#mtabs button').forEach(b=>b.classList.toggle('on',+b.dataset.s===flipped))}
function goTo(nf){const n=leaves.length;if(busy||nf<0||nf>n||nf===flipped)return;const d=nf>flipped?1:-1;
  const moving=d>0?leaves.slice(flipped,nf):leaves.slice(nf,flipped);moving.forEach((l,j)=>l.style.zIndex=n+2+(d>0?j:moving.length-j));
  flipped=nf;renderBook();busy=1;setTimeout(()=>{busy=0;setZ()},matchMedia('(prefers-reduced-motion:reduce)').matches?0:950)}
function buildBook(){
  book.innerHTML='';let h='';for(let L=0;L<PAGES.length/2;L++)h+=`<div class="leaf"><div class="face fa">${PAGES[2*L]}</div><div class="face fb">${PAGES[2*L+1]}</div></div>`;
  book.innerHTML=h;leaves=[...book.querySelectorAll('.leaf')];busy=0;flipped=Math.min(flipped,leaves.length);
  leaves.forEach((l,j)=>l.addEventListener('click',e=>{if(e.target.closest('.zi,.zfull,a'))return;goTo(j<flipped?flipped-1:flipped+1)}));setZ();renderBook();
}
function buildStrip(){book.innerHTML=`<div class="mstrip" tabindex="0">${PAGES.map(p=>`<div class="mslide">${p}</div>`).join('')}</div>`}
function build(){const m=innerWidth<760?'strip':'book';if(m===mode)return;mode=m;wrap.dataset.mode=m;m==='book'?buildBook():buildStrip()}
build();addEventListener('resize',()=>{clearTimeout(build._t);build._t=setTimeout(build,150)});
$('#bPrev').addEventListener('click',()=>mode==='book'?goTo(flipped-1):$('.mstrip').scrollBy({left:-innerWidth,behavior:'smooth'}));
$('#bNext').addEventListener('click',()=>mode==='book'?goTo(flipped+1):$('.mstrip').scrollBy({left:innerWidth,behavior:'smooth'}));
$('#sPrev').addEventListener('click',()=>$('#bPrev').click());
$('#sNext').addEventListener('click',()=>$('#bNext').click());
$('#mtabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(mode==='book')goTo(+b.dataset.s);else{const sl=document.querySelectorAll('.mslide')[+b.dataset.p];sl&&sl.scrollIntoView({behavior:'smooth',inline:'start',block:'nearest'})}});
document.addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight')$('#bNext').click();if(e.key==='ArrowLeft')$('#bPrev').click()});
const zd=$('#zoom');let zset=null,zi=0;
const ZALL=[];MAG.forEach(p=>p.pages.forEach(pg=>{[...(pg.split?[pg.split[0],...pg.split[1].flat()]:[]),...(pg.span||[]),...(pg.rows||[]).flat()].forEach(k=>{if(DZ[k]&&!ZALL.includes(k))ZALL.push(k)})}));
const ZITEMS=ZALL.map(k=>({k,src:`dz-${k}-xl.webp`,t:`${DZ[k][2]}${YR[k]?` (${YR[k]})`:''}`,d:DZ[k][1]}));
const fullItems=s=>s.pages.map((src,i)=>({src,t:s.t,d:`${s.d}${s.pages.length>1?` · Página ${i+1}`:''}`}));
function zShow(){const n=zset.length,it=zset[zi];$('#zImg').innerHTML=`<img src="img/${it.src}" alt="${it.t}, ${it.d}">`;const inf=INFO[it.k];$('#zCap').innerHTML=`<b>${it.t}</b> ${it.d}${inf?`<span class="zinfo">${inf.p}</span>${inf.links?`<span class="zlinks">${inf.links.map(([l,h])=>`<a class="zlink" href="${h}" target="_blank" rel="noopener">${l}</a>`).join('')}</span>`:''}`:''}`;$('#zoom').classList.toggle('hasinfo',!!inf);$('#zPrev').hidden=$('#zNext').hidden=n<2}
function zShowOld(){const n=zset.pages.length;$('#zImg').innerHTML=`<img src="img/${zset.pages[zi]}" alt="${zset.t}, página ${zi+1}">`;$('#zCap').innerHTML=`<b>${zset.t}</b> ${zset.d}${n>1?` · Página ${zi+1} de ${n}`:''}`;$('#zPrev').hidden=$('#zNext').hidden=n<2}
function zOpen(set,i){zset=set;zi=i||0;zShow();if(!zd.open)zd.showModal()}
$('#zPrev').addEventListener('click',()=>{zi=(zi-1+zset.length)%zset.length;zShow()});
$('#zNext').addEventListener('click',()=>{zi=(zi+1)%zset.length;zShow()});
zd.addEventListener('keydown',e=>{if(!zset||zset.length<2)return;if(e.key==='ArrowRight')$('#zNext').click();if(e.key==='ArrowLeft')$('#zPrev').click()});
book.addEventListener('click',e=>{const f=e.target.closest('.zfull');if(f)return zOpen(fullItems(FULL[f.dataset.full]),0);const z=e.target.closest('.zi');if(!z)return;const k=z.dataset.k;if(FULL[k])return zOpen(fullItems(FULL[k]),0);zOpen(ZITEMS,Math.max(0,ZALL.indexOf(k)))});
zd.addEventListener('close',()=>{$('#zImg').innerHTML=''});
}
if(PAGE==='contacto'){
/* ===== Contacto ===== */
const SOC=[['LinkedIn','i-in',CONFIG.linkedin,'linkedin.com/in/mj-gonzalez-bustos'],['Behance','i-be','https://www.behance.net/mjgonzalez2','behance.net/mjgonzalez2'],['GitHub','i-code',CONFIG.github,'github.com/CodingtheMJ'],['Instagram','i-cam',CONFIG.instagram,'@themjtechnique'],['WhatsApp','i-chat',CONFIG.whatsapp&&'https://wa.me/'+CONFIG.whatsapp.replace(/\D/g,''),CONFIG.whatsapp],['Vimeo','i-film',CONFIG.vimeo,CONFIG.vimeo]].filter(x=>x[2]);
const sg=$('#sgrid');sg.style.gridTemplateColumns=`repeat(${SOC.length<=4?2:3},minmax(0,1fr))`;
sg.innerHTML=SOC.map(([l,ic,u],i)=>`<a href="${u}" target="_blank" rel="noopener" data-i="${i}"><i>${ico(ic,28)}</i>${l}</a>`).join('');
const hd=$('#handle');
sg.querySelectorAll('a').forEach(a=>{const s=SOC[+a.dataset.i],show=()=>{hd.textContent=`${s[0]}: ${s[3]}`};a.addEventListener('mouseenter',show);a.addEventListener('focus',show)});
$('#direct').textContent=`Correo: ${CONFIG.email}`+(CONFIG.whatsapp?`   WhatsApp: ${CONFIG.whatsapp}`:'');

const form=$('#form'),fc=$('#fcard'),ok=$('#ok');
const F=[[$('#f-name'),v=>v.trim().length>1,'Escribe tu nombre.'],[$('#f-phone'),v=>v.replace(/\D/g,'').length>=7,'Escribe un número válido, de al menos 7 dígitos.'],[$('#f-msg'),v=>v.trim().length>=10,'Cuéntame un poco más, al menos 10 caracteres.']];
F.forEach(([el])=>el.addEventListener('input',()=>{const f=el.closest('.fld');if(f.classList.contains('bad')){f.classList.remove('bad');f.querySelector('.err').textContent=''}}));
function done(kind,text){
  ok.innerHTML='';
  const h=document.createElement('h3'),p=document.createElement('p'),btns=document.createElement('div');btns.className='btns';
  if(kind==='sent'){h.textContent='¡Gracias por escribir!';p.textContent='Tu mensaje llegó. Te responderé muy pronto.'}
  else{
    h.textContent='Tu mensaje está listo';p.textContent='Envíalo desde tu correo, o cópialo y escríbeme por cualquiera de mis redes.';
    const a=document.createElement('a');a.className='btn';a.href=`mailto:${CONFIG.email}?subject=${encodeURIComponent('Contacto desde el portafolio')}&body=${encodeURIComponent(text)}`;a.textContent='Abrir en mi correo';
    const c=document.createElement('button');c.type='button';c.className='btn ghost';c.textContent='Copiar mensaje';
    c.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(text);c.textContent='Copiado'}catch{toast('No se pudo copiar. Selecciona el texto manualmente.')}});
    btns.append(a,c);
  }
  const again=document.createElement('button');again.type='button';again.className='btn ghost';again.textContent='Escribir otro mensaje';
  again.addEventListener('click',()=>{form.reset();fc.classList.remove('done');F[0][0].focus()});
  btns.append(again);ok.append(h,p,btns);fc.classList.add('done');
}
form.addEventListener('submit',async e=>{
  e.preventDefault();let first=null;
  F.forEach(([el,test,msg])=>{const good=test(el.value),f=el.closest('.fld');f.classList.toggle('bad',!good);f.querySelector('.err').textContent=good?'':msg;if(!good&&!first)first=el});
  if(first){first.focus();return}
  const [n,p,m]=F.map(([el])=>el.value.trim());
  const text=`Hola MJ, soy ${n}.\n\n${m}\n\nMi número de contacto: ${p}`;
  if(CONFIG.formEndpoint){try{const res=await fetch(CONFIG.formEndpoint,{method:'POST',headers:{Accept:'application/json'},body:(()=>{const fd=new FormData(form);fd.append('_subject','Contacto desde el portafolio');fd.append('_captcha','false');return fd})()});if(res.ok){done('sent');return}}catch{}}
  done('draft',text);
});
const restore=d=>{if(d&&d.f)F.forEach(([el],i)=>{el.value=d.f[i]||''})};
window.claude?.hot?.snapshot?.(()=>({f:F.map(([el])=>el.value)}));
window.claude?.hot?.ready?window.claude.hot.ready(restore):restore(window.claude?.hot?.data??{});
}
document.querySelectorAll('dialog').forEach(d=>{
  d.querySelector('[data-close]').addEventListener('click',()=>d.close());
  d.addEventListener('click',e=>{if(e.target===d)d.close()});
  d.addEventListener('close',()=>{d.querySelectorAll('video').forEach(v=>v.pause())});
});
/* ===== Botón volver: regresa a la página anterior del sitio ===== */
const back=document.getElementById('back');
if(back)back.addEventListener('click',e=>{
  let same=false;try{same=!!document.referrer&&new URL(document.referrer).origin===location.origin&&history.length>1}catch{}
  if(same){e.preventDefault();history.back()}
});
}
