/* ===== Idioma: español / English =====
   El sitio está escrito en español. Con la versión en inglés activa, este archivo
   traduce los textos de la página (incluidos los que aparecen después, como
   ventanas y galerías). Los nombres propios y los documentos PDF no se traducen. */
(()=>{
const KEY='mj-lang';
let lang='es';try{lang=localStorage.getItem(KEY)||''}catch{}
if(!lang)lang=/(^|;)mj-lang=en/.test(window.name)?'en':'es';
const save=l=>{try{localStorage.setItem(KEY,l)}catch{}window.name='mj-lang='+l};

const EN={
'INICIO - MJGB':'HOME - MJGB','PERFIL - MJGB':'PROFILE - MJGB','PORTAFOLIO - MJGB':'PORTFOLIO - MJGB','TEATRO - MJGB':'THEATER - MJGB','DISEÑO - MJGB':'DESIGN - MJGB','AUDIOVISUAL - MJGB':'AUDIOVISUAL - MJGB','TECNOLOGÍA - MJGB':'TECHNOLOGY - MJGB','CONTACTO - MJGB':'CONTACT - MJGB',
/* Navegación y generales */
'INICIO - MJGB':'HOME - MJGB','PERFIL - MJGB':'PROFILE - MJGB','PORTAFOLIO - MJGB':'PORTFOLIO - MJGB','TEATRO - MJGB':'THEATER - MJGB','DISEÑO - MJGB':'DESIGN - MJGB','AUDIOVISUAL - MJGB':'AUDIOVISUAL - MJGB','TECNOLOGÍA - MJGB':'TECHNOLOGY - MJGB','CONTACTO - MJGB':'CONTACT - MJGB',
'Volver':'Back','Cerrar':'Close','Anterior':'Previous','Siguiente':'Next','Foto anterior':'Previous photo','Foto siguiente':'Next photo',
'Página anterior':'Previous page','Página siguiente':'Next page','Principal':'Main','Pieza ampliada':'Enlarged piece','Ampliar':'Enlarge',
'Ver proyectos':'View projects','Proyecto':'Project','Mi rol':'My role','Ver en YouTube':'Watch on YouTube','Ver el código':'View the code',
'Visitar el sitio':'Visit the site','Jugar en la web':'Play on the web','Jugar en gd.games':'Play on gd.games',
'Portafolio de MJ':"MJ's Portfolio",'MJ, portafolio':'MJ, portfolio','Sobre mí, MJ':'About me, MJ','Teatro, MJ':'Theater, MJ','Tecnología, MJ':'Technology, MJ',
'Audiovisual, MJ':'Audiovisual, MJ','Diseño, MJ':'Design, MJ','Contacto, MJ':'Contact, MJ',
/* Inicio */
'Sobre MJ':'About MJ','Portafolio':'Portfolio','Contacto':'Contact','Artes Vivas - Tecnología - Artes Digitales':'Live Arts - Technology - Digital Arts',
'Collage de MJ con la frase: Sensibilizando lo digital desde nuevas miradas':'Collage of MJ with the phrase: Sensitizing the digital through new perspectives',
/* Sobre mí */
'¿Quién es MJ?':'Who is MJ?','Stack técnico':'Tech stack','Habilidades':'Skills','Retrato de MJ':'Portrait of MJ','CV':'CV','Desarrolladora':'Developer','Artístico':'Artistic',
'Soy María José González Bustos, más conocida como MJ: artista multidisciplinar, desarrolladora Fullstack Jr. y desarrolladora de videojuegos Jr.':'I am María José González Bustos, better known as MJ: a multidisciplinary artist, Jr. Fullstack developer and Jr. video game developer.',
'Vengo de las artes vivas, donde he sido actriz, bailarina, guionista, diseñadora y productora escénica. Mi amor por aprender me llevó a la tecnología: hoy creo diseño interactivo, desarrollo web, videojuegos y animación.':'I come from the live arts, where I have been an actress, dancer, scriptwriter, designer and stage producer. My love of learning led me to technology: today I create interactive design, web development, video games and animation.',
'Mi objetivo es aportar a proyectos que unan el escenario con lo digital. Entiendo tanto el lenguaje creativo como el técnico, así que puedo diseñar, narrar, escribir, producir y construir… ¡Lo que se requiera, con buena actitud y mucho amor a las artes!':'My goal is to contribute to projects that bring the stage and the digital together. I understand both the creative and the technical language, so I can design, tell stories, write, produce and build… Whatever it takes, with a great attitude and a lot of love for the arts!',
'Adobe Suite':'Adobe Suite','Photoshop, Illustrator, InDesign, Lightroom, Premiere y After Effects.':'Photoshop, Illustrator, InDesign, Lightroom, Premiere and After Effects.',
'Wireframes y prototipos, como los de este sitio.':'Wireframes and prototypes, like the ones for this site.','Modelado y animación 3D.':'3D modeling and animation.',
'Estilos, animación y diseño adaptable.':'Styling, animation and responsive design.','Estructura de sitios web.':'Website structure.','Interacción y lógica en la web.':'Interaction and logic on the web.',
'Programación y análisis de datos.':'Programming and data analysis.','Desarrollo de videojuegos con C#.':'Video game development with C#.',
'Desarrollo frontend':'Frontend development','Diseño UX/UI':'UX/UI design','Dramaturgia y guion':'Playwriting and scriptwriting','Desarrollo de videojuegos':'Video game development',
'Animación 2D y 3D':'2D and 3D animation','Dirección escénica':'Stage direction','Escenografía e iluminación':'Set and lighting design','Diseño gráfico e identidad':'Graphic design and identity',
'Producción':'Production','Fotografía y video':'Photography and video','Creatividad':'Creativity','Trabajo en equipo':'Teamwork','Adaptabilidad':'Adaptability','Actuación y danza':'Acting and dance',
'Este CV aún no está enlazado: se agrega en CONFIG del archivo js/site.js.':'This CV is not linked yet.',
/* Portafolio */
'Teatro':'Theater','Audiovisual':'Audiovisual','Tecnología':'Technology','Diseño':'Design',"MJ's":"MJ's",'portfolio':'portfolio',
'Dramaturgia, diseño escénico y actuación':'Playwriting, stage design and acting','Fotografía y video':'Photography and video','Videojuegos, web y animación 3D':'Video games, web and 3D animation','Piezas gráficas':'Graphic pieces',
/* Teatro */
'Mandrágora Arte en Escena, colectivo que cofundé':'Mandrágora Arte en Escena, a collective I co-founded','Colectivo Uvas Chéveres, proyecto independiente':'Colectivo Uvas Chéveres, independent project',
'Centro Nacional de las Artes Delia Zapata Olivella, Colmena Lab':'Centro Nacional de las Artes Delia Zapata Olivella, Colmena Lab',
'Dramaturgia (adaptación)':'Playwriting (adaptation)','Diseño de escenografía':'Set design','Diseño de iluminación':'Lighting design','Asistencia de dirección':'Assistant director',
'Actriz':'Actress','Actriz (dos personajes)':'Actress (two characters)','Danza':'Dance','Dirección de arte y escenografía':'Art direction and set design','Realización':'Construction',
'Dirección':'Direction','Guion':'Script','Bailarina':'Dancer',
'Mi adaptación de la novela de Juan Rulfo: Juan Preciado llega a Comala buscando a su padre y encuentra un pueblo de murmullos y ánimas. Un montaje independiente con música en vivo que estrenó temporada en el Teatro Bernardo Romero Lozano.':'My adaptation of Juan Rulfo\'s novel: Juan Preciado arrives in Comala looking for his father and finds a town of murmurs and souls. An independent production with live music that premiered its season at the Teatro Bernardo Romero Lozano.',
'La obra de Philip Ridley sobre jóvenes que intentan sobrevivir en una ciudad devastada. Fui seleccionada para la residencia de escenografía: en pocas semanas levantamos un espacio posapocalíptico con materiales reciclados y las 3 funciones fueron a sala llena.':'Philip Ridley\'s play about young people trying to survive in a devastated city. I was selected for the set design residency: in a few weeks we built a post-apocalyptic space from recycled materials, and all 3 performances sold out.',
'La comedia de Friedrich Dürrenmatt: un Hércules endeudado intenta limpiar la Élide y termina atrapado en la burocracia. Un montaje independiente con música en vivo.':'Friedrich Dürrenmatt\'s comedy: a Hercules in debt tries to clean up Elis and ends up trapped in bureaucracy. An independent production with live music.',
'Obra corta de 15 minutos sobre lo que esconde la gente de circo: el payaso solitario, la bailarina sexualizada, el bailarín doble faz rechazado por todos.':'A 15-minute short play about what circus people hide: the lonely clown, the sexualized dancer, the two-faced dancer rejected by everyone.',
'Iluminar':'Spotlight','Fotos de':'Photos of',
/* Tecnología */
'Presiona en tu teclado la letra de cada esquina y descubre lo que hay detrás':'Press the letter in each corner on your keyboard and discover what lies behind it',
'Videojuegos':'Video games','Páginas web':'Websites','Modelado 3D y animación':'3D modeling and animation','Reel 3D':'3D reel',
'Terror 2D en pixel art / GDevelop':'2D pixel-art horror / GDevelop','Videojuego 3D / Unity y Blender':'3D video game / Unity and Blender','Juego de decisiones de terror / C# y web interactiva':'Horror choice-based game / C# and interactive web',
'E-commerce / Bootcamp Generation Colombia 2025':'E-commerce / Generation Colombia Bootcamp 2025','Modelado, texturizado y animación 3D':'3D modeling, texturing and animation','Exploraciones en Blender':'Blender explorations',
'Diseño de personajes':'Character design','Historia base':'Base story','Programación en GDevelop':'GDevelop programming','Fondos':'Backgrounds','Programación en Unity':'Unity programming',
'Diseño del juego':'Game design','Modelado en Blender':'Modeling in Blender','Diseño de personajes y escenarios':'Character and environment design','Diseño de pantallas':'Screen design',
'Diseño de caminos':'Path design','Programación en C#':'C# programming','Diseño frontend':'Frontend design','UX/UI':'UX/UI','Dirección de imagen':'Art direction','Diseño de assets':'Asset design','Apoyo en backend':'Backend support',
'Mamá dejó de responder hace tres noches. Siguiendo sus notas, recorres la casa, un hospital y una capilla sin mirar atrás, mientras algo te sigue. Está basado en Reconstruir a través y lo construí desde cero en menos de 20 horas.':'Mom stopped answering three nights ago. Following her notes, you walk through the house, a hospital and a chapel without looking back, while something follows you. It is based on Reconstruir a través, and I built it from scratch in under 20 hours.',
'Kumo, un panda ninja, debe escapar de un laberinto recogiendo llaves y esquivando trampas para no perder su honor.':'Kumo, a ninja panda, must escape a maze by collecting keys and dodging traps so as not to lose his honor.',
'Despiertas sin memoria en una casa que huele a polvo y humedad: eliges puertas, reúnes cajas y pistas, y descubres quién eres en uno de dos finales. La versión web interactiva la construí con Claude.':'You wake up with no memory in a house that smells of dust and damp: you choose doors, gather boxes and clues, and discover who you are in one of two endings. I built the interactive web version with Claude.',
'Plataforma de e-commerce que ofrece a niñas y niños con trastorno del espectro autista productos didácticos adaptados a sus necesidades, con un enfoque de informar a todo público. Su mascota es Blue-T, la ballena que acompaña la navegación.':'An e-commerce platform that offers children on the autism spectrum educational products adapted to their needs, with a focus on informing the general public. Its mascot is Blue-T, the whale that guides the browsing.',
'Exploraciones primarias de modelado y animación en Blender: un caracol con gestualidad, objetos modelados y texturizados, y un personaje con caminata, expresiones y lip-sync.':'Early explorations of modeling and animation in Blender: an expressive snail, modeled and textured objects, and a character with a walk cycle, facial expressions and lip-sync.',
'ver video y detalles':'watch video and details','Video de ejemplo: aquí va el archivo .mp4 del proyecto.':'Sample video: the project\'s .mp4 file goes here.',
/* Audiovisual */
'Fotografía':'Photography','Video':'Video','Fotografía conceptual de personaje':'Conceptual character photography','Fotografía narrativa y fotomontaje':'Narrative photography and photomontage',
'Fotografía teatral':'Theater photography','Registro de artes escénicas':'Performing arts documentation','Funciones de teatro y danza':'Theater and dance performances','Serie fotográfica':'Photo series',
'Iluminación':'Lighting','Maquillaje':'Makeup','Edición':'Editing','Escenografía':'Set design','Historia':'Story','Fotomontaje':'Photomontage','Cámara':'Camera','Montaje de la instalación':'Installation setup',
'Adarryn es una mujer gorrión que pierde sus alas trágicamente y, al no poder hablar, se comunica con la danza. A raíz de esto, es reclutada por un circo y su acto proviene de la flor seca.':'Adarryn is a sparrow woman who tragically loses her wings and, unable to speak, communicates through dance. Because of this, she is recruited by a circus, and her act comes from the dried flower.',
'El cuento de Jorge Luis Borges narrado en fotografías y fotomontaje. Asterión es un minotauro que vive solo en un lugar de muchas puertas y corredores, sueña con mundos lejanos y con su destino mientras espera a quien logre matarlo.':'Jorge Luis Borges\'s short story told through photographs and photomontage. Asterion is a minotaur who lives alone in a place of many doors and corridors, dreaming of distant worlds and of his fate while he waits for whoever manages to kill him.',
'Fotos tomadas durante funciones en vivo, buscando el gesto, el movimiento y la luz de cada escena.':'Photos taken during live performances, looking for the gesture, movement and light of each scene.',
'Cortometraje / Thriller':'Short film / Thriller','Stop motion':'Stop motion','Filminuto / Terror psicológico':'One-minute film / Psychological horror','Instalación sensorial':'Sensory installation',
'Participó en Bogoshorts':'Screened at Bogoshorts','Hecho en 18 horas':'Made in 18 hours','Filminuto':'One-minute film','Montada en un hospital':'Set up in a hospital',
'Thriller corto participante de Bogoshorts 2024; sobre la identidad oculta en lo profundo de la mente humana.':'A short thriller screened at Bogoshorts 2024, about the identity hidden deep in the human mind.',
'Un stop motion hecho desde cero en solo 18 horas.':'A stop motion film made from scratch in just 18 hours.',
'Ronny tiene doble personalidad y oye la voz de su abuela, que le dice que calme su ansia de sangre con los dulces que ella le daba. En realidad está consumiendo drogas y, tras cometer un asesinato, termina en una sobredosis. Hecho en conjunto con el Colectivo Uvas Chéveres.':'Ronny has a split personality and hears the voice of his grandmother, who tells him to soothe his thirst for blood with the sweets she used to give him. In reality he is taking drugs and, after committing a murder, ends up overdosing. Made together with Colectivo Uvas Chéveres.',
'Instalación sensorial por rondas hecha en un hospital abandonado real, construida a partir del filminuto Sin Máscara: La dulce realidad con el Colectivo Uvas Chéveres.':'A sensory installation in rounds, staged in a real abandoned hospital and built from the one-minute film Sin Máscara: La dulce realidad with Colectivo Uvas Chéveres.',
'El video se reproduce en el sitio publicado. Aquí puedes abrirlo en YouTube.':'The video plays on the published site. Here you can open it on YouTube.',
'Ver la serie':'View the series','foto':'photo',
/* Diseño */
'Clic en cada imagen para ver el detalle':'Click each image to see the details','Índice de la revista':'Magazine index','Diseños, hechos por MJ':'Designs, made by MJ','Portada':'Cover',
'01 Flyers':'01 Flyers','02 Boletería':'02 Tickets','03 Programas':'03 Programs','04 Marca':'04 Brand',
'Flyers y arañas promocionales':'Flyers and promotional spider posters','Piezas de difusión para obras de teatro':'Promotional pieces for theater productions',
'Boletería y banners':'Tickets and banners','Boletas, bonos de apoyo y banners para funciones':'Tickets, support vouchers and banners for performances',
'Programas de mano':'Hand programs','Portadas e interiores pensados para el público':'Covers and interiors designed for the audience',
'Marca y personaje para animación':'Brand and character for animation','Identidad de marca y diseño de personaje':'Brand identity and character design',
'Amores Destinados, Pedro Páramo y Como sombras pasaron':'Amores Destinados, Pedro Páramo and Como sombras pasaron',
'Banners de Pedro Páramo y Como sombras pasaron, boleta de Marat/Sade':'Banners for Pedro Páramo and Como sombras pasaron, Marat/Sade ticket',
'Banners y bono de apoyo de Amores Destinados':'Banners and support voucher for Amores Destinados','Pedro Páramo (2025) y Marat/Sade (2023)':'Pedro Páramo (2025) and Marat/Sade (2023)',
'Amores Destinados y Desconectados':'Amores Destinados and Desconectados',
'Afiche':'Poster','Póster':'Poster','Araña':'Spider poster','Araña promocional':'Promotional spider poster','Banner':'Banner','Boleta':'Ticket','Bono de apoyo':'Support voucher','Flyer para historias':'Stories flyer','Flyer':'Flyer',
'Programa de mano':'Hand program','contraportada y portada':'back and front cover','interior':'interior','intérpretes':'cast','reparto':'cast','portada':'cover',
'Logo':'Logo','Etiqueta':'Label','Etiqueta de champaña':'Champagne label','Etiqueta de laca para pelo':'Hairspray label','Caja de fósforos':'Matchbox','Etiqueta de ambientador':'Air freshener label',
'Cerveza Caligo':'Caligo Beer','Foto de escena':'Stage photo','Foto de escena de Amores Destinados':'Stage photo from Amores Destinados','Diseño de personaje':'Character design','Rekishi, la protagonista':'Rekishi, the protagonist',
'Personaje para animación':'Character for animation','Rekishi, cortometraje animado 2D':'Rekishi, 2D animated short film','Diseño Piel Mercurio':'Piel Mercurio design',
'Marcas y etiquetas de los productos del universo de la obra':'Brands and labels for the products in the world of the play',
'Una muñeca de porcelana del Japón del periodo Heian cobra vida tras la guerra y viaja en el tiempo para resistirla. Cada viaje la agrieta, y sana sus heridas con kintsugi.':'A porcelain doll from Heian-period Japan comes to life after the war and travels through time to resist it. Every journey cracks her, and she heals her wounds with kintsugi.',
'Leer el guión final':'Read the final script (in Spanish)','Ver el dossier':'View the dossier (in Spanish)',
'Cortometraje de animación 2D, en desarrollo para 2027 (fantasía, drama histórico, 15 min). En el Japón del periodo Heian, una muñeca de porcelana cobra vida tras absorber el dolor de la guerra que acabó con su familia. Con su kimono puede viajar en el tiempo para resistir contra la guerra, pero cada viaje la agrieta, y sana sus heridas con kintsugi. Cuando ya no resiste más, usa su último viaje para salvar a la niña que fue su dueña.':'A 2D animated short film in development for 2027 (fantasy, historical drama, 15 min). In Heian-period Japan, a porcelain doll comes to life after absorbing the pain of the war that wiped out her family. With her kimono she can travel through time to resist the war, but every journey cracks her, and she heals her wounds with kintsugi. When she can no longer hold on, she uses her last journey to save the girl who was her owner.',
'Diseño Piel Mercurio. Una de las marcas creadas para el universo de Piel Mercurio. Estuve encargada de hacer las etiquetas y marcas de todos los productos usados en el universo teatral de la obra, y estos son los diseños a destacar.':'Piel Mercurio design. One of the brands created for the world of Piel Mercurio. I was in charge of making the labels and brands for every product used in the theatrical world of the play, and these are the standout designs.',
'Diseño gráfico para teatro, marca y animación.':'Graphic design for theater, branding and animation.','Escríbeme':'Write to me',
/* Contacto */
'¡Siempre dispuesta a trabajar!':'Always ready to work!','Pongámonos en contacto':"Let's get in touch",'Nombre':'Name','Número de contacto':'Contact number','Cuéntame qué puedo hacer por ti':'Tell me what I can do for you',
'Enviar mensaje':'Send message','O escríbeme a mis redes:':'Or message me on my socials:','Pasa el cursor por una red para ver el usuario.':'Hover over a network to see the username.',
'Correo':'Email','Escribe tu nombre.':'Please write your name.','Escribe un número válido, de al menos 7 dígitos.':'Please enter a valid number with at least 7 digits.','Cuéntame un poco más, al menos 10 caracteres.':'Tell me a bit more, at least 10 characters.',
'¡Gracias por escribir!':'Thanks for writing!','Tu mensaje llegó. Te responderé muy pronto.':'Your message arrived. I will reply very soon.','Tu mensaje está listo':'Your message is ready',
'Envíalo desde tu correo, o cópialo y escríbeme por cualquiera de mis redes.':'Send it from your email, or copy it and message me on any of my socials.',
'Abrir en mi correo':'Open in my email','Copiar mensaje':'Copy message','Escribir otro mensaje':'Write another message','No se pudo copiar. Selecciona el texto manualmente.':'Could not copy. Please select the text manually.'
};
const RULES=[
 [/^Ir a (\d+) de (\d+)$/,(m)=>`Go to ${m[1]} of ${m[2]}`],
 [/^(\d+) de (\d+)$/,(m)=>`${m[1]} of ${m[2]}`],
 [/^Ver la serie \((\d+)\)$/,(m)=>`View the series (${m[1]})`],
 [/^Iluminar (.+)$/,(m)=>`Spotlight ${tr(m[1])||m[1]}`],
 [/^Fotos de (.+)$/,(m)=>`Photos of ${tr(m[1])||m[1]}`],
 [/^(.+), foto (\d+)$/,(m)=>`${tr(m[1])||m[1]}, photo ${m[2]}`],
 [/^Página (\d+) de (\d+)$/,(m)=>`Page ${m[1]} of ${m[2]}`]
];
const SEPS=[' - ',': ',' / ',', '];
const REV=new Set(Object.values(EN));
function tr(t){
  if(EN[t]!==undefined)return EN[t];
  for(const [re,f] of RULES){const m=t.match(re);if(m)return f(m)}
  for(const sp of SEPS){if(t.includes(sp)){const parts=t.split(sp);const out=parts.map(p=>{const x=tr(p);return x==null?p:x});if(out.some((o,i)=>o!==parts[i]))return out.join(sp)}}
  return null;
}
function trText(raw){const t=raw.trim();if(!t||REV.has(t))return null;const x=tr(t);if(x==null||x===t)return null;return raw.replace(t,x)}
const ATTRS=['alt','aria-label','title','placeholder'];
function walk(root){
  if(root.nodeType===3){const v=trText(root.nodeValue);if(v!=null)root.nodeValue=v;return}
  if(root.nodeType!==1)return;
  if(root.closest&&root.closest('script,style,textarea,.mjlang'))return;
  ATTRS.forEach(a=>{if(root.hasAttribute&&root.hasAttribute(a)){const v=trText(root.getAttribute(a));if(v!=null)root.setAttribute(a,v)}});
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT);let n;
  while(n=w.nextNode()){
    if(n.nodeType===3){if(n.parentElement&&n.parentElement.closest('script,style,textarea,.mjlang'))continue;const v=trText(n.nodeValue);if(v!=null)n.nodeValue=v}
    else ATTRS.forEach(a=>{if(n.hasAttribute(a)){const v=trText(n.getAttribute(a));if(v!=null)n.setAttribute(a,v)}});
  }
}
function applyEN(){
  document.documentElement.lang='en';
  const tt=tr(document.title);if(tt)document.title=tt;
  walk(document.body);
  const mo=new MutationObserver(recs=>{mo.disconnect();recs.forEach(r=>{if(r.type==='characterData')walk(r.target);else if(r.type==='attributes')walk(r.target);else r.addedNodes.forEach(walk)});mo.observe(document.body,OPT)});
  const OPT={subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS};
  mo.observe(document.body,OPT);
}
/* Botón de idioma */
const css=document.createElement('style');
css.textContent=`.mjlang{position:fixed;right:16px;bottom:16px;z-index:60;display:flex;padding:4px;border-radius:99px;background:#2B112E;box-shadow:0 6px 20px rgba(0,0,0,.25);font:700 14px/1 var(--body,sans-serif)}
.mjlang button{border:0;background:transparent;color:#FCEEEC;padding:9px 14px;border-radius:99px;cursor:pointer;font:inherit;letter-spacing:.06em}
.mjlang button[aria-pressed=true]{background:#D4AAAD;color:#2B112E}
.mjlang button:focus-visible{outline:2px solid #E3CCEE;outline-offset:2px}`;
document.head.appendChild(css);
const box=document.createElement('div');box.className='mjlang';box.setAttribute('role','group');box.setAttribute('aria-label',lang==='en'?'Language':'Idioma');
box.innerHTML=`<button type="button" data-l="es" lang="es" aria-pressed="${lang==='es'}" title="Español">ES</button><button type="button" data-l="en" lang="en" aria-pressed="${lang==='en'}" title="English">EN</button>`;
box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.dataset.l===lang)return;save(b.dataset.l);location.reload()});
document.body.appendChild(box);
if(lang==='en')applyEN();
})();
