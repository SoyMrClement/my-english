// Teacher Ainara: local study guidance, date-based practice and explicit self-assessment.
// No network service, generative tutor or official assessment.
const TEACHER_IMAGE='assets/teacher-ainara.png';
let teacherView='overview',teacherMiniId='',teacherTopic='start',teacherVisibleDay='';
let teacherSpeakStart=0,teacherSpeakSeconds=60;

const teacherTips=[
 'Aprende una frase, no solo una palabra. «I need help» significa «Necesito ayuda».',
 'Escucha dos veces: primero intenta captar la idea general; después localiza palabras concretas.',
 'Antes de escribir, reserva un minuto para pensar qué quieres decir. Usa frases cortas y claras.',
 'Equivocarte es normal. Repite una pregunta al día siguiente sin mirar la solución.',
 'Lee primero las preguntas de un reading. Después busca la información en el texto.',
 'Para hablar, empieza con una frase simple y añade una razón con because.',
 'Recuerda: I am, you are, he/she is. No olvides el verbo en las frases.',
 'Aprende los verbos con ejemplos: go → I go to school. Went → I went yesterday.',
 'Si una palabra es nueva, escúchala y pronúnciala en voz alta. Luego úsala en una frase.',
 'Para aprender vocabulario, intenta recordar antes de mirar la traducción.',
 'En un listening no necesitas entender todas las palabras. Escucha las que responden la pregunta.',
 'En un email, empieza con un saludo, explica tu objetivo y termina con una despedida.',
 'Una sesión corta y constante sirve mejor que intentar aprenderlo todo de golpe.',
 'Usa and, but y because para conectar dos ideas que ya sabes expresar.'
];
const teacherGuides={
 start:{label:'¿Por dónde empiezo?',title:'Un paso cada vez',intro:'Si empiezas desde cero, no saltes directamente a los simulacros. Primero aprende a construir frases y reconocer palabras frecuentes.',steps:['Empieza con el nivel A0: saludos, números, presentaciones y verbos esenciales.','Escucha las palabras mientras lees la traducción.','Haz los tres retos de hoy y vuelve sobre tus errores.','Cuando tengas una base, avanza por A1, A2 y B1.'],example:'Hello! My name is Alex. I am a student. = ¡Hola! Me llamo Alex. Soy estudiante.',action:'b1nav:route:A0',cta:'Empezar desde cero'},
 grammar:{label:'Grammar',title:'Comprender la gramática',intro:'En inglés el orden más habitual es sujeto + verbo + complemento. No hace falta memorizar todas las reglas de golpe.',steps:['Identifica quién hace la acción.','Elige el tiempo: presente para rutinas, pasado para acciones terminadas.','Fíjate en las terminaciones y en los auxiliares al negar o preguntar.'],example:'I study English. / She studies English. / Do you study English? = Estudio inglés. / Ella estudia inglés. / ¿Estudias inglés?',action:'b1lesson:b1:grammar',cta:'Practicar la gramática inicial'},
 vocab:{label:'Vocabulary',title:'Recordar palabras de verdad',intro:'Aprende el significado, escucha la pronunciación y recupera la palabra sin mirar. Repetir de memoria solo es el primer paso.',steps:['Escucha la palabra y repítela en voz alta.','Tapa la traducción e intenta recordarla.','Escribe una frase corta y vuelve a practicar las palabras pendientes.'],example:'book = libro. I read a book. = Leo un libro.',action:'b1nav:vocab:A0',cta:'Abrir vocabulario'},
 listening:{label:'Listening',title:'Cómo entender un audio',intro:'No traduzcas todo palabra por palabra. Busca la situación y las palabras que te permitan contestar.',steps:['Lee las preguntas antes de reproducir el audio.','En la primera escucha, identifica quién habla, dónde y de qué.','En la segunda escucha, confirma detalles: números, nombres, horarios.','Después revisa la transcripción y escucha otra vez lo que no reconociste.'],example:'The train leaves at nine. → What time does the train leave? Answer: At nine.',action:'b1nav:listening:A0',cta:'Practicar listening'},
 reading:{label:'Reading',title:'Leer sin traducirlo todo',intro:'Puedes comprender un texto aunque no conozcas todas sus palabras.',steps:['Lee el título y las preguntas.','Busca expresiones clave y sinónimos.','Vuelve a leer la frase que justifica cada respuesta.'],example:'Tom works in a shop. He starts at eight. → Where does Tom work? In a shop.',action:'b1nav:reading:A0',cta:'Practicar reading'},
 writing:{label:'Writing',title:'Escribir con orden',intro:'Antes de buscar palabras difíciles, asegúrate de que tu texto cumple la tarea y se entiende.',steps:['Lee el enunciado y apunta las ideas obligatorias.','Escribe una frase inicial, desarrolla las ideas y termina con una despedida o conclusión.','Conecta con and, but, because, so.','Revisa verbos, mayúsculas, puntuación y el número de palabras.'],example:'Hi Anna, Thank you for your email. I can come on Friday because I am free. See you soon! = Hola, Anna. Gracias por tu correo. Puedo ir el viernes porque estoy libre. ¡Hasta pronto!',action:'b1nav:writing:A0',cta:'Practicar writing'},
 speaking:{label:'Speaking',title:'Hablar sin quedarte en blanco',intro:'Una respuesta corta, comprensible y completa es mejor que intentar una frase muy complicada.',steps:['Responde directamente con una oración.','Añade una razón usando because.','Añade un ejemplo con for example.','Grábate si puedes y escucha una sola cosa que quieras mejorar.'],example:'I like music because it is relaxing. For example, I listen to music after class.',action:'b1nav:speaking:A0',cta:'Practicar speaking'},
 asir:{label:'Inglés de ASIR',title:'Preparar inglés técnico',intro:'El itinerario ASIR sigue los temas del libro de informática, de arquitectura de ordenadores a empleo y seguridad.',steps:['Estudia el vocabulario de la unidad que entra en tu examen.','Practica su gramática y sus dos audios originales.','Haz el modelo de writing y revisa sus criterios.','Repite el simulacro y los errores, sin memorizar respuestas.'],example:'The server stores files. = El servidor almacena archivos. I am repairing a PC. = Estoy reparando un ordenador.',action:'nav:units',cta:'Abrir las unidades ASIR'},
 exams:{label:'Simulacros',title:'Preparar una prueba',intro:'Usa simulacros para detectar qué falta por aprender. Una nota orientativa de la app no certifica el nivel ni predice una nota oficial.',steps:['Practica primero cada competencia por separado.','Después haz un simulacro sin mirar la solución.','Corrige con calma y anota por qué te equivocaste.','Pide evaluación humana de writing y speaking si necesitas una nota fiable.'],example:'Si fallas una pregunta de listening, vuelve a escuchar la parte correspondiente sin mirar la transcripción.',action:'b1nav:exam:B1',cta:'Ver simulacros B1'},
 progress:{label:'Guardar mi progreso',title:'Tu trabajo queda en este navegador',intro:'Los resultados, borradores y retos se guardan localmente. No hay una cuenta ni sincronización automática.',steps:['Usa el mismo navegador y la misma dirección para continuar.','Exporta una copia JSON desde Progreso antes de cambiar de dispositivo.','Importa esa copia en el otro navegador.'],example:'Importar un respaldo no necesita un servidor de cuentas.',action:'nav:progress',cta:'Abrir progreso'},
 audio:{label:'Problemas de audio',title:'Escuchar y grabarte',intro:'La app completa incluye archivos MP3. La grabación de speaking depende de los permisos y el contexto del navegador.',steps:['Comprueba el volumen y pulsa reproducir.','No abras la vista previa artística para estudiar, porque no incluye los audios.','Para grabar en móvil, usa HTTPS o un contexto local admitido.','Si no puedes grabar, practica con el temporizador y la lista de autoevaluación.'],example:'Puedes cambiar la velocidad de audio desde el reproductor.',action:'nav:resources',cta:'Ver recursos'}
};
function teacherLocalDate(d=new Date()){
 return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
}
function teacherOrdinal(day){const [y,m,d]=day.split('-').map(Number);return Math.floor(Date.UTC(y,m-1,d)/86400000)}
function teacherLabelDate(day){const [y,m,d]=day.split('-').map(Number);return new Date(y,m-1,d,12).toLocaleDateString('es-ES',{weekday:'long',day:'numeric',month:'long'})}
function teacherData(){
 if(!state.teacher||typeof state.teacher!=='object'||Array.isArray(state.teacher))state.teacher={track:'general',days:{}};
 if(!state.teacher.days||typeof state.teacher.days!=='object'||Array.isArray(state.teacher.days))state.teacher.days={};
 if(!['general','asir'].includes(state.teacher.track))state.teacher.track='general';
 return state.teacher;
}
function teacherNextGeneral(){
 const l=b1Lessons.find(l=>b1Known(l.vocab)<Math.ceil(l.vocab.length*.7)||!['grammar','reading','listening'].every(k=>b1Passed(l,k))||!state.b1Drafts[l.id]?.completed||!state.b1Speaking[l.id]?.completed);
 return l||b1Lessons.at(-1);
}
function teacherNextAsir(){return units.find(u=>unitProgress(u)<70)||units.at(-1)}
function teacherGoal(n){return Math.max(1,Math.ceil(n*.6))}
function teacherPlan(day=teacherLocalDate(),track=teacherData().track){
 const s=teacherData(),bucket=s.days[day]||(s.days[day]={});
 if(bucket[track]?.tasks?.length===3)return bucket[track];
 const ord=teacherOrdinal(day);let plan;
 if(track==='asir'){
  const u=teacherNextAsir(),allowed=units.slice(0,Math.min(units.length,units.indexOf(u)+2)),target=allowed[((ord%allowed.length)+allowed.length)%allowed.length],a=target.listeners[((ord%target.listeners.length)+target.listeners.length)%target.listeners.length],focus=['grammar','writing','dictation'][((ord%3)+3)%3];
  plan={day,track,level:'ASIR',topic:u.es,tasks:[
   {id:'vocab',type:'vocab',title:'Cinco palabras técnicas',unit:u.id,total:5,goal:teacherGoal(5),detail:u.es,minutes:3},
   {id:'listen',type:'listening',title:'Escucha y comprende',unit:target.id,audio:a.id,total:a.questions.length,goal:teacherGoal(a.questions.length),detail:a.title,minutes:4},
   {id:'focus',type:focus,title:{grammar:'Una regla de gramática',writing:'Mini writing técnico',dictation:'Dictado de cuatro palabras'}[focus],unit:u.id,total:focus==='grammar'?u.quiz.length:focus==='dictation'?4:0,goal:focus==='writing'?0:teacherGoal(focus==='grammar'?u.quiz.length:4),detail:focus==='writing'?u.writing.type:focus==='dictation'?u.es:u.grammar,minutes:focus==='writing'?5:3}
  ]};
 }else{
  const l=teacherNextGeneral(),ls=b1Lessons.filter(x=>x.level===l.level),allowed=ls.slice(0,Math.min(ls.length,ls.indexOf(l)+2)),target=allowed[((ord%allowed.length)+allowed.length)%allowed.length],focus=['grammar','writing','reading','speaking'][((ord%4)+4)%4];
  plan={day,track:'general',level:l.level,topic:l.title,tasks:[
   {id:'vocab',type:'vocab',title:'Cinco palabras de inglés',lesson:l.id,total:5,goal:teacherGoal(5),detail:l.title,minutes:3},
   {id:'listen',type:'listening',title:'Escucha y comprende',lesson:target.id,audio:target.listening.id,total:target.listening.questions.length,goal:teacherGoal(target.listening.questions.length),detail:target.title,minutes:4},
   {id:'focus',type:focus,title:{grammar:'Una regla de gramática',writing:'Mini writing',reading:'Un texto, varias ideas',speaking:'Habla durante un minuto'}[focus],lesson:l.id,total:focus==='grammar'?l.quiz.length:focus==='reading'?l.reading.questions.length:0,goal:['grammar','reading'].includes(focus)?teacherGoal(focus==='grammar'?l.quiz.length:l.reading.questions.length):0,detail:focus==='grammar'?l.grammar:l.title,minutes:focus==='writing'?5:focus==='speaking'?3:4}
  ]};
 }
 bucket[track]=plan;save();return plan;
}
function teacherDone(plan){return plan.tasks.filter(t=>t.completed).length}
function teacherStreak(day=teacherLocalDate()){
 const days=teacherData().days,complete=d=>Object.values(days[d]||{}).some(p=>Array.isArray(p?.tasks)&&p.tasks.length===3&&p.tasks.every(t=>t.completed));
 const [y,m,d]=day.split('-').map(Number);const cursor=new Date(y,m-1,d,12);if(!complete(teacherLocalDate(cursor)))cursor.setDate(cursor.getDate()-1);
 let n=0;
 while(n<3660&&complete(teacherLocalDate(cursor))){n++;cursor.setDate(cursor.getDate()-1)}
 return n;
}
function teacherHomeCard(){
 teacherVisibleDay=teacherLocalDate();const today=teacherData().days[teacherVisibleDay]?.[teacherData().track],done=today?.tasks?teacherDone(today):0;
 return '<section class="card teacher-home-card"><div class="teacher-avatar"><img src="'+TEACHER_IMAGE+'" alt="Teacher Ainara"></div><div><h3>Teacher Ainara</h3><p>'+(done===3?'¡Has completado tus retos de hoy!':'Tu guía de estudio y los mini retos de hoy.')+'</p><span class="label">'+done+'/3 retos completados</span></div>'+bt('Ver ayuda y retos','nav:teacher','secondary')+'</section>';
}
function teacherTrackControls(track){
 return '<div class="teacher-segments" role="group" aria-label="Itinerario de retos">'+[['general','Inglés general'],['asir','ASIR']].map(([key,title])=>'<button class="teacher-segment '+(key===track?'active':'')+'" data-action="teachertrack:'+key+'" aria-pressed="'+(key===track)+'">'+title+'</button>').join('')+'</div>';
}
const teacherSymbols={vocab:'Aa',listening:'◉',grammar:'✓',writing:'✎',reading:'▤',speaking:'♬',dictation:'Ab'};
function teacherTaskCard(t){
 const objective=t.total>0;
 return '<article class="card teacher-task '+(t.completed?'teacher-completed':'')+'"><div class="teacher-task-top"><span class="skill-icon" aria-hidden="true">'+teacherSymbols[t.type]+'</span><span class="teacher-task-status">'+(t.completed?'✓ Completado':t.attempts?'Inténtalo de nuevo':html(t.minutes)+' min')+'</span></div><h3>'+html(t.title)+'</h3><p>'+html(t.detail)+'</p><p class="label">'+(objective?'Objetivo: '+html(t.goal)+'/'+html(t.total)+' aciertos':'Práctica con autoevaluación')+(t.best!=null?' · Mejor: '+html(t.best)+'/'+html(t.total):'')+'</p>'+bt(t.completed?'Repetir':t.attempts?'Volver a intentar':'Empezar reto','teacherstart:'+t.id,t.completed?'secondary':'')+'</article>';
}
function teacherPage(){
 const plan=teacherPlan();teacherVisibleDay=plan.day;
 if(teacherView==='mini'){const task=plan.tasks.find(t=>t.id===teacherMiniId);if(task&&['writing','speaking'].includes(task.type))return teacherMiniPage(plan,task)}
 const ord=teacherOrdinal(plan.day),tip=teacherTips[((ord%teacherTips.length)+teacherTips.length)%teacherTips.length],done=teacherDone(plan),guide=teacherGuides[teacherTopic]||teacherGuides.start;
 const next=plan.track==='general'?teacherNextGeneral():teacherNextAsir();
 const focusTitle=plan.track==='general'?next.title:next.es;
 const nextPath=plan.track==='general'?b1LessonLink(next,b1NextSkill(next)):'unit:'+next.id;
 const rule=plan.track==='general'?next.rule:next.explain;
 const example=next.example;
 return section('Ayuda','Tu guía de estudio y práctica diaria.')+
 '<section class="teacher-hero card"><div class="teacher-intro"><div class="eyebrow">TU PROFESORA VIRTUAL</div><h2>¡Hola, soy Teacher Ainara!</h2><p>Vamos a aprender inglés poco a poco. Hoy te recomiendo practicar <strong>'+html(focusTitle)+'</strong>. Equivocarte forma parte de aprender.</p><div class="teacher-speech"><strong>Mi consejo de hoy</strong><p>'+html(tip)+'</p></div><div class="actions">'+bt('Ir a la lección recomendada',nextPath)+'</div></div><div class="teacher-character"><img src="'+TEACHER_IMAGE+'" alt="Teacher Ainara, mascota ilustrada de My English"></div></section>'+
 '<div class="section-title teacher-date"><div><h2>Mis mini retos de hoy</h2><p class="label">'+html(teacherLabelDate(plan.day))+' · '+html(plan.level)+'</p></div>'+teacherTrackControls(plan.track)+'</div>'+
 '<div class="card teacher-progress"><div><strong>'+done+' de 3 retos completados</strong><p class="label">'+(done===3?'¡Muy bien! Vuelve mañana para seguir practicando.':'Dedica unos minutos a cada reto. Puedes repetirlos.')+'</p></div><div class="teacher-progress-meter"><div class="bar" aria-label="'+done+' de 3 retos completados"><i style="width:'+pct(done,3)+'%"></i></div><span class="label">'+teacherStreak()+' días de racha</span></div></div>'+
 '<div class="grid three teacher-task-grid">'+plan.tasks.map(teacherTaskCard).join('')+'</div>'+
 '<div class="section-title"><h2>Explicación recomendada</h2></div><section class="card teacher-rule"><div><h3>'+html(next.grammar)+'</h3><p>'+html(rule)+'</p><div class="notice">'+html(example)+'</div></div>'+bt('Ampliar explicación',plan.track==='general'?b1LessonLink(next,'grammar'):'unit:'+next.id+':grammar','secondary')+'</section>'+
 '<div class="section-title"><h2>Pregúntale a Ainara</h2></div><section class="teacher-help-layout card"><div class="teacher-topics" role="group" aria-label="Temas de ayuda">'+Object.entries(teacherGuides).map(([k,g])=>'<button data-action="teachertopic:'+k+'" class="teacher-topic '+(k===teacherTopic?'active':'')+'" aria-pressed="'+(k===teacherTopic)+'">'+html(g.label)+'</button>').join('')+'</div><div class="teacher-guide"><h2>'+html(guide.title)+'</h2><p>'+html(guide.intro)+'</p><ol>'+guide.steps.map(step=>'<li>'+html(step)+'</li>').join('')+'</ol><div class="notice"><strong>Ejemplo</strong><p>'+html(guide.example)+'</p></div>'+bt(guide.cta,guide.action,'secondary')+'</div></section>'+
 '<p class="label teacher-disclaimer">Ainara es una guía local con explicaciones preparadas y recomendaciones basadas en tu progreso. No es un chat de IA ni sustituye la evaluación de un profesor.</p>';
}
function teacherMiniInfo(plan,t){
 const l=plan.track==='general'?getBL(t.lesson):null,u=plan.track==='asir'?units[t.unit-1]:null;
 if(t.type==='writing')return {title:t.title,prompt:l?l.writing.prompt:u.writing.prompt,model:l?l.writing.model:u.writing.model,translation:l?l.writing.translation:u.writing.translation,min:l?{A0:8,A1:12,A2:18,B1:25}[l.level]:20,checks:['He escrito sobre el tema y he respondido a la tarea.','He revisado los verbos y el orden de las frases.','He revisado la ortografía y leído el ejemplo.']};
 return {title:t.title,prompt:l.speaking[0],model:'I think… because… / For example… / In my opinion…',translation:'Creo que… porque… / Por ejemplo… / En mi opinión…',checks:['He practicado en voz alta.','He utilizado una frase completa y he añadido un detalle.','He repetido o revisado algo que me costaba.']};
}
function teacherMiniPage(plan,t){
 const info=teacherMiniInfo(plan,t),writing=t.type==='writing',checks=t.checks||[];
 return section(info.title,'Reto de Teacher Ainara · '+plan.level,bt('Volver a los retos','nav:teacher','secondary small'))+
 '<div class="grid two"><section class="card teacher-mini"><h2>Tu misión</h2><p>'+html(info.prompt)+'</p>'+
 (writing?'<p class="notice">Escribe una respuesta breve en inglés de al menos '+info.min+' palabras. Es una práctica corta, no el writing completo.</p><label for="teacherDraft" class="form-label">Tu respuesta</label><textarea id="teacherDraft" rows="7" placeholder="Escribe aquí tu mini writing…">'+html(t.draft||'')+'</textarea><p class="label" id="teacherWordCount">'+countWords(t.draft||'')+' palabras · Guardado local</p>': '<p class="notice">Intenta hablar unos 60 segundos. Usa el temporizador si te resulta útil.</p><div class="teacher-timer" id="teacherTimer">'+'01:00'+'</div><div class="actions">'+bt('Iniciar temporizador','teachertimer')+bt('Reiniciar','teacherresetimer','secondary')+'</div><p id="teacherTimerStatus" class="label">El temporizador es opcional; también puedes practicar sin grabarte.</p>')+
 '<details><summary>Ver ayuda y ejemplo</summary><p>'+html(info.model)+'</p><p class="label">'+html(info.translation)+'</p></details></section><section class="card teacher-mini"><h2>Revisión de Ainara</h2><p>Marca las opciones después de practicar, no antes. Este reto es una autoevaluación.</p><div class="checklist teacher-checklist">'+info.checks.map((c,i)=>'<label><input type="checkbox" data-teacher-check="'+i+'" '+(checks.includes(i)?'checked':'')+'> '+html(c)+'</label>').join('')+'</div>'+bt(t.completed?'Guardar revisión':'Completar reto','teachersavemini:'+t.id)+'<div class="notice" id="teacherMiniStatus">'+(t.completed?'✓ Reto completado. Puedes seguir practicando.':'Completa los criterios para guardar el reto.')+'</div></section></div>';
}
function teacherStart(id){
 const plan=teacherPlan(),t=plan.tasks.find(x=>x.id===id);if(!t)return;
 if(['writing','speaking'].includes(t.type)){teacherSpeakStart=0;nav('teacher/mini/'+id);return}
 const l=t.lesson?getBL(t.lesson):null,u=t.unit?units[t.unit-1]:null;
 let qs,type,extra=l?{lesson:l.id,b1:true}:{unit:u.id};
 if(t.type==='vocab'){qs=(l?b1VocabularyQuestions(l.vocab):makeVocab(u.id)).slice(0,5);type=l?'b1-vocab':'vocab'}
 else if(t.type==='listening'){const a=getAudio(t.audio);if(!a)return;qs=a.questions;type=l?'b1-listening':'listening';extra.audio=a.id}
 else if(t.type==='grammar'){qs=l?l.quiz:u.quiz;type=l?'b1-grammar':'grammar';extra.intro=l?l.rule:u.explain}
 else if(t.type==='reading'){qs=l.reading.questions;type='b1-reading';extra.reading=l.reading.id}
 else if(t.type==='dictation'){qs=shuffle(u.vocab).slice(0,4).map(w=>({question:'Escucha y escribe el término técnico en inglés.',answer:w.en,typed:true,word:w.id,wordAudio:w.id,explain:w.en+' = '+w.es}));type='vocab'}
 if(!qs?.length)return;
 startSession('Reto de Ainara · '+t.title,type,qs,{...extra,teacherChallenge:{day:plan.day,track:plan.track,id:t.id},intro:extra.intro||'Lee cada pregunta con calma. Supera el objetivo de '+t.goal+'/'+t.total+' aciertos. Puedes repetir este reto.'});
}
function teacherFinish(s){
 const ref=s.teacherChallenge;if(!ref)return;
 const plan=teacherData().days[ref.day]?.[ref.track],t=plan?.tasks?.find(t=>t.id===ref.id);if(!t)return;
 const correct=s.answers.filter(a=>a.correct).length;
 t.attempts=(t.attempts||0)+1;t.best=Math.max(t.best||0,correct);t.last=correct;
 if(correct>=t.goal){t.completed=true;t.completedAt=t.completedAt||new Date().toISOString()}
 s.teacherPassed=correct>=t.goal;
}
function teacherResult(s){
 if(!s.teacherChallenge)return '';
 return '<div class="card teacher-result"><div class="teacher-avatar"><img src="'+TEACHER_IMAGE+'" alt=""></div><div><h2>'+(s.teacherPassed?'¡Reto conseguido!':'¡Sigue intentándolo!')+'</h2><p>'+(s.teacherPassed?'Has alcanzado el objetivo de este mini reto. El progreso está guardado.':'Todavía no has alcanzado el objetivo. Revisa las respuestas y prueba de nuevo.')+'</p></div>'+bt('Volver a mis retos','nav:teacher','secondary')+'</div>';
}
function teacherAction(cmd,p){
 switch(cmd){
 case 'teachertrack':if(['general','asir'].includes(p)){teacherData().track=p;teacherView='overview';save();nav('teacher')}break;
 case 'teachertopic':if(teacherGuides[p]){teacherTopic=p;const prevY=window.scrollY||0;render();window.scrollTo(0,prevY);}break;
 case 'teacherstart':teacherStart(p);break;
 case 'teachertimer':teacherSpeakStart=Date.now();$('#teacherTimer').textContent='01:00';$('#teacherTimerStatus').textContent='Habla sin prisa. ¡Tú puedes!';break;
 case 'teacherresetimer':teacherSpeakStart=0;$('#teacherTimer').textContent='01:00';$('#teacherTimerStatus').textContent='Temporizador reiniciado.';break;
 case 'teachersavemini':{
  const plan=teacherPlan(),t=plan.tasks.find(t=>t.id===p);if(!t||!['writing','speaking'].includes(t.type))break;
  const info=teacherMiniInfo(plan,t);
  if(t.type==='writing'&&countWords(t.draft||'')<info.min){$('#teacherMiniStatus').textContent='Escribe al menos '+info.min+' palabras antes de completar el reto.';break}
  if((t.checks||[]).length<info.checks.length){$('#teacherMiniStatus').textContent='Revisa las '+info.checks.length+' comprobaciones antes de terminar.';break}
  t.completed=true;t.completedAt=t.completedAt||new Date().toISOString();save();$('#teacherMiniStatus').textContent='✓ Reto completado. ¡Buen trabajo!';break;
 }
 }
}
function teacherSetup(){
 setInterval(()=>{if((view==='home'||view==='teacher'&&teacherView==='overview')&&teacherVisibleDay&&teacherVisibleDay!==teacherLocalDate())render()},30000);
 document.addEventListener('input',e=>{const el=e.target;if(el.id==='teacherDraft'&&view==='teacher'&&teacherView==='mini'){const plan=teacherPlan(),t=plan.tasks.find(t=>t.id===teacherMiniId);if(!t||t.type!=='writing')return;t.draft=el.value;$('#teacherWordCount').textContent=countWords(t.draft)+' palabras · Guardado local';save()}});
 document.addEventListener('change',e=>{const el=e.target;if(el.dataset?.teacherCheck!==undefined&&view==='teacher'&&teacherView==='mini'){const t=teacherPlan().tasks.find(t=>t.id===teacherMiniId);if(!t)return;const i=+el.dataset.teacherCheck;t.checks=el.checked?[...new Set([...(t.checks||[]),i])]:(t.checks||[]).filter(x=>x!==i);save()}});
 setInterval(()=>{if(!teacherSpeakStart)return;const display=$('#teacherTimer');if(!display||view!=='teacher'||teacherView!=='mini'){teacherSpeakStart=0;return}const remaining=Math.max(0,teacherSpeakSeconds-Math.floor((Date.now()-teacherSpeakStart)/1000));display.textContent=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0');if(!remaining){teacherSpeakStart=0;$('#teacherTimerStatus').textContent='¡Tiempo terminado! Revisa cómo has hablado.'}},250);
}
