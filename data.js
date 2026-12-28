// Original study content. Curriculum mapped to the 2014 student book's contents.
const V = s => s.trim().split('\n').map(l=>{const [en,es,ipa]=l.split('|');return {en,es,ipa}});
const Q = (question,answer,...wrong)=>({question,answer,options:[answer,...wrong]});
const L=(title,level,text,translation,questions)=>({title,level,text,translation,questions});
const W=(type,prompt,structure,phrases,model,translation,check)=>({type,prompt,structure,phrases,model,translation,check});
const units=[
{title:'Computer architecture',es:'Arquitectura de ordenadores',grammar:'Present simple & continuous',explain:'Usa el presente simple para hechos y rutinas (I use / she uses). Usa am/is/are + verbo-ing para acciones que ocurren ahora. Para negar: do not / does not + verbo base.',example:'The server stores files. / I am repairing a PC.',vocab:V(`
desktop computer|ordenador de sobremesa|ˈdesktɒp kəmˈpjuːtə
laptop|portátil|ˈlæptɒp
workstation|estación de trabajo|ˈwɜːksteɪʃən
mainframe|ordenador central|ˈmeɪnfreɪm
tablet|tableta|ˈtæblət
smartphone|teléfono inteligente|ˈsmɑːtfəʊn
keyboard|teclado|ˈkiːbɔːd
mouse|ratón|maʊs
monitor|monitor|ˈmɒnɪtə
printer|impresora|ˈprɪntə
scanner|escáner|ˈskænə
headset|auriculares con micrófono|ˈhedset
speaker|altavoz|ˈspiːkə
webcam|cámara web|ˈwebkæm
motherboard|placa base|ˈmʌðəbɔːd
processor|procesador|ˈprəʊsesə
memory|memoria|ˈmeməri
storage|almacenamiento|ˈstɔːrɪdʒ
hard drive|disco duro|ˈhɑːd draɪv
USB flash drive|memoria USB|ˌjuː es ˈbiː flæʃ draɪv
battery|batería|ˈbætəri
screen|pantalla|skriːn
power supply|fuente de alimentación|ˈpaʊə səˌplaɪ
portable|portátil (adjetivo)|ˈpɔːtəbl
`),quiz:[Q('She ___ a laptop every day.','uses','use','is use'),Q('They ___ repairing the computer now.','are','is','do'),Q('The monitor ___ work.','does not','do not','is not')],listeners:[
L('Buying a laptop','Principiante','Hello. I need a laptop for my IT course. This model has sixteen gigabytes of memory and a five hundred and twelve gigabyte drive. It costs six hundred euros. The cheaper model has eight gigabytes of memory. I prefer the first laptop because I use virtual machines.','Hola. Necesito un portátil para mi curso de informática. Este modelo tiene 16 GB de memoria y un disco de 512 GB. Cuesta 600 euros. El modelo más barato tiene 8 GB. Prefiero el primero porque uso máquinas virtuales.',[Q('How much RAM does the first laptop have?','16 GB','8 GB','32 GB'),Q('How much does it cost?','600 euros','512 euros','800 euros'),Q('Why does the buyer prefer it?','They use virtual machines.','It is lighter.','It has a bigger screen.')]),
L('Choosing equipment','Examen','Our school is replacing twelve old desktop computers. The new machines have faster processors, but we are keeping the existing monitors. Each student needs a keyboard and a mouse. The supplier will deliver the computers on Friday. We have also ordered two spare power supplies for the workshop.','Nuestro centro sustituye doce ordenadores de sobremesa antiguos. Los nuevos tienen procesadores más rápidos, pero conservamos los monitores actuales. Cada estudiante necesita un teclado y un ratón. El proveedor entregará los equipos el viernes. También hemos pedido dos fuentes de alimentación de repuesto.',[Q('How many computers will be replaced?','12','2','20'),Q('What will the school keep?','The monitors','The processors','The power supplies'),Q('When will the computers arrive?','Friday','Thursday','Monday')])],
writing:W('For and against essay','Redacta 80–120 palabras sobre las ventajas y desventajas de usar portátiles en clase.','Introducción → dos ventajas → dos inconvenientes → conclusión.','Nowadays… | One advantage is… | However… | In conclusion…','Nowadays, many students use laptops in class. There are several advantages and disadvantages.\nOne advantage is that laptops are easy to carry. They also allow students to take notes and find information quickly.\nHowever, laptops can be expensive. Students may also become distracted by games or social media.\nIn conclusion, I think laptops are useful in class if students use them responsibly.','Hoy en día muchos estudiantes usan portátiles en clase. Hay varias ventajas y desventajas. Una ventaja es que son fáciles de transportar. También permiten tomar apuntes y buscar información rápidamente. Sin embargo, pueden ser caros y distraer. En conclusión, son útiles si se usan responsablemente.',['Introducción con el tema','Al menos dos ventajas','Al menos dos inconvenientes','Conclusión con opinión'])},
{title:'Operating systems',es:'Sistemas operativos',grammar:'Past simple & past continuous',explain:'Usa el pasado simple para acciones terminadas: installed, went, did. En preguntas y negaciones, did/did not + verbo base. Usa was/were + -ing para una acción que estaba ocurriendo.',example:'I installed Linux yesterday. / The PC was restarting.',vocab:V(`
operating system|sistema operativo|ˈɒpəreɪtɪŋ ˈsɪstəm
kernel|núcleo|ˈkɜːnl
interface|interfaz|ˈɪntəfeɪs
desktop|escritorio|ˈdesktɒp
window|ventana|ˈwɪndəʊ
icon|icono|ˈaɪkɒn
menu|menú|ˈmenjuː
pointer|puntero|ˈpɔɪntə
file|archivo|faɪl
folder|carpeta|ˈfəʊldə
command|comando|kəˈmɑːnd
execute|ejecutar|ˈeksɪkjuːt
software|software|ˈsɒftweə
application|aplicación|ˌæplɪˈkeɪʃən
driver|controlador|ˈdraɪvə
install|instalar|ɪnˈstɔːl
boot|arrancar|buːt
update|actualizar|ʌpˈdeɪt
backup|copia de seguridad|ˈbækʌp
settings|ajustes|ˈsetɪŋz
partition|partición|pɑːˈtɪʃən
reboot|reiniciar|ˌriːˈbuːt
`),quiz:[Q('Yesterday I ___ Linux.','installed','install','installing'),Q('Did you ___ the file?','delete','deleted','deleting'),Q('The computer ___ updating when I arrived.','was','were','did')],listeners:[
L('Installing Linux','Principiante','First, back up your files. Then connect the USB drive and restart the computer. Choose the USB drive in the boot menu. Select your language. When the installation finishes, remove the USB drive and restart again.','Primero haz una copia de seguridad. Conecta la memoria USB y reinicia. Elige la USB en el menú de arranque. Selecciona tu idioma. Cuando termine la instalación, retira la USB y reinicia de nuevo.',[Q('What should you do first?','Back up files','Remove the drive','Choose a language'),Q('What do you select in the boot menu?','The USB drive','The keyboard','The printer'),Q('What do you do after installation?','Remove USB and restart','Turn off forever','Delete all files')]),
L('The failed update','Examen','Last night, our lab computers installed an operating system update. Two of them failed to start this morning. The technician discovered that a driver was incompatible with the new version. She restored the previous driver from a backup. Both machines worked again before the first lesson.','Anoche los ordenadores del aula instalaron una actualización. Dos no arrancaron esta mañana. La técnica descubrió un controlador incompatible y restauró el anterior desde una copia. Ambos funcionaron antes de la primera clase.',[Q('How many computers failed?','Two','Twelve','One'),Q('What caused the issue?','An incompatible driver','A broken screen','A lost password'),Q('When were they fixed?','Before the first lesson','At lunchtime','The next day')])],
writing:W('Biography','Escribe una biografía breve de una persona ficticia que desarrolló un sistema operativo.', 'Nacimiento → estudios → trayectoria → logros.','He was born in… | He studied… | Later… | In 2015…','Alex Morgan was born in Bristol in 1988. He studied computer science at university and learned several programming languages. After graduation, he worked for a small software company. In 2015, he started developing an operating system for old computers. His project became popular because it was easy to use. Today, he teaches programming and helps students create their own applications.','Alex Morgan nació en Bristol en 1988. Estudió informática y aprendió varios lenguajes. Tras graduarse, trabajó en una empresa de software. En 2015 inició un sistema operativo para equipos antiguos. Su proyecto se hizo popular por ser fácil de usar. Hoy enseña programación.',['Fechas y nombre','Pasado simple','Estudios o profesión','Logro y cierre'])},
{title:'Networking',es:'Redes',grammar:'Modal verbs',explain:'Can = poder/capacidad, should = consejo, must = obligación, must not = prohibición. Después del modal usa el verbo base sin to: You should restart. Para pedir ayuda: Could you…?',example:'You should check the cable. / Can you connect?',vocab:V(`
network|red|ˈnetwɜːk
router|router|ˈruːtə
switch|conmutador|swɪtʃ
hub|concentrador|hʌb
server|servidor|ˈsɜːvə
client|cliente|ˈklaɪənt
node|nodo|nəʊd
device|dispositivo|dɪˈvaɪs
wireless|inalámbrico|ˈwaɪələs
cable|cable|ˈkeɪbl
packet|paquete|ˈpækɪt
protocol|protocolo|ˈprəʊtəkɒl
bandwidth|ancho de banda|ˈbændwɪdθ
hotspot|punto de acceso|ˈhɒtspɒt
intranet|intranet|ˈɪntrənet
firewall|cortafuegos|ˈfaɪəwɔːl
configure|configurar|kənˈfɪɡə
troubleshoot|diagnosticar y solucionar|ˈtrʌblʃuːt
plug in|enchufar|plʌɡ ɪn
set up|configurar / montar|set ʌp
log on|iniciar sesión|lɒɡ ɒn
switch off|apagar|swɪtʃ ɒf
local area network|red de área local|ˌləʊkl ˈeəriə ˌnetwɜːk
peer-to-peer|entre pares|ˌpɪə tə ˈpɪə
`),quiz:[Q('You ___ restart the router. (consejo)','should','are','did'),Q('We ___ share passwords. (prohibición)','must not','must','can'),Q('Could you ___ the cable?','check','checking','checked')],listeners:[
L('Calling IT support','Principiante','Technical support, how can I help? My computer cannot connect to the network. The wireless icon is missing. Please check if Wi-Fi is enabled. Oh, it is disabled. I will turn it on now. Great, I can see the network again.','Soporte técnico, ¿en qué puedo ayudar? Mi ordenador no se conecta a la red. Falta el icono inalámbrico. Compruebe si el Wi-Fi está activado. Está desactivado; lo activo. Ya veo la red.',[Q('What is the problem?','No network connection','No sound','A broken keyboard'),Q('What is disabled?','Wi-Fi','The screen','The server'),Q('Does the solution work?','Yes','No','They do not know')]),
L('A network problem','Examen','Three employees reported slow internet access. I tested the connection from a desktop near the switch and found that the local network was fine. The problem was a faulty cable between the router and the modem. After replacing the cable, the download speed increased. I advised everyone to report similar issues to technical support.','Tres empleados informaron de acceso lento a internet. Probé desde un sobremesa cerca del switch y la red local estaba bien. El problema era un cable defectuoso entre el router y el módem. Tras sustituirlo, aumentó la velocidad. Aconsejé comunicar problemas similares a soporte.',[Q('How many employees reported an issue?','Three','Five','One'),Q('What was faulty?','A cable','A switch','A desktop'),Q('What improved after the repair?','Download speed','Screen quality','Battery life')])],
writing:W('Giving advice','Un compañero no puede conectarse a internet. Escríbele recomendaciones.', 'Saludo → comprender el problema → tres consejos → despedida.','You should… | You can… | If that does not work… | I hope this helps.','Hi Sam,\nI am sorry to hear that your internet connection is not working. First, you should check the network cable. You can also restart your router and check the Wi-Fi settings. If that does not work, try connecting another device. You must not share your password with strangers. If you still have problems, contact technical support.\nI hope this helps.\nBest wishes,\nAlex','Hola Sam. Siento que tu conexión no funcione. Primero deberías comprobar el cable. Puedes reiniciar el router y comprobar el Wi-Fi. Si no funciona, prueba otro dispositivo. No compartas tu contraseña con desconocidos. Contacta con soporte si persiste. Espero que ayude.',['Saludo','Al menos tres consejos','Un modal correcto','Despedida'])},
{title:'The Internet',es:'Internet',grammar:'Future forms',explain:'Will + verbo base expresa predicciones y decisiones. Be going to + verbo expresa planes o predicciones con indicios. Usa present continuous para planes concertados.',example:'People will use faster networks. / We are going to launch a blog.',vocab:V(`
website|sitio web|ˈwebsaɪt
browser|navegador|ˈbraʊzə
search engine|motor de búsqueda|ˈsɜːtʃ ˌendʒɪn
domain name|nombre de dominio|dəˈmeɪn neɪm
IP address|dirección IP|ˌaɪ ˈpiː əˈdres
gateway|puerta de enlace|ˈɡeɪtweɪ
blog|blog|blɒɡ
blogger|bloguero|ˈblɒɡə
post|publicación|pəʊst
link|enlace|lɪŋk
upload|subir archivos|ʌpˈləʊd
download|descargar|ˌdaʊnˈləʊd
web page|página web|ˈweb peɪdʒ
data|datos|ˈdeɪtə
connection|conexión|kəˈnekʃən
service provider|proveedor de servicios|ˈsɜːvɪs prəˌvaɪdə
bridge|puente de red|brɪdʒ
server|servidor|ˈsɜːvə
online|en línea|ˌɒnˈlaɪn
address bar|barra de direcciones|əˈdres bɑː
`),quiz:[Q('In the future, computers ___ be faster.','will','are','did'),Q('We are going ___ create a website.','to','for','at'),Q('I think the Internet ___ change education.','will','was','does')],listeners:[
L('Starting a blog','Principiante','I created a blog about computer repair last month. I publish a new post every Tuesday. On each page I include a short video and useful links. Next month I will write about operating systems. My readers can send questions through the website.','Creé un blog sobre reparación el mes pasado. Publico cada martes. Incluyo vídeo y enlaces. El mes próximo escribiré sobre sistemas operativos. Los lectores pueden mandar preguntas por la web.',[Q('What is the blog about?','Computer repair','Cooking','Sports'),Q('When does the author publish?','Tuesday','Friday','Sunday'),Q('What is next month’s topic?','Operating systems','Music','Photography')]),
L('Moving a website','Examen','Our company is going to move its website to a new server. The domain name will stay the same, but the IP address will change. We expect a short interruption on Saturday morning. Customers will receive an email with details. When the transfer is complete, the new site should load faster.','Nuestra empresa moverá la web a un servidor nuevo. El dominio se mantendrá, cambiará la IP. Esperamos una interrupción breve el sábado por la mañana. Los clientes recibirán un correo. Al completar la transferencia, la web debería cargar más rápido.',[Q('What will stay the same?','The domain name','The IP address','The server'),Q('When is the interruption expected?','Saturday morning','Monday night','Sunday afternoon'),Q('What should improve?','Loading speed','Screen size','Email address')])],
writing:W('Predicting the future','Escribe sobre cómo cambiará internet en los próximos diez años.', 'Situación actual → tres predicciones → opinión final.','In the future… | I think… | People will… | It is possible that…','In the future, the Internet will play an even bigger role in our lives. I think connections will become faster and more reliable. People will use online services for education and work. Many homes will have smart devices connected to the Internet. However, online security will be more important because people will share more information. In my opinion, technology will make life easier if we use it carefully.','En el futuro internet tendrá un papel mayor. Creo que las conexiones serán más rápidas y fiables. Se usarán servicios en línea para estudiar y trabajar. Habrá dispositivos inteligentes en los hogares. Sin embargo, la seguridad será más importante. En mi opinión, la tecnología facilitará la vida si la usamos con cuidado.',['Expresión de futuro','Tres predicciones','Will + verbo base','Opinión final'])},
{title:'Office software',es:'Ofimática',grammar:'Questions',explain:'En presente simple: Do/Does + sujeto + verbo base? En pasado: Did + sujeto + verbo base? Con to be invierte el orden: Is it…? What, where, when, why, how many introducen preguntas concretas.',example:'How many files do you have? / Does the app save data?',vocab:V(`
word processor|procesador de textos|ˈwɜːd ˌprəʊsesə
spreadsheet|hoja de cálculo|ˈspredʃiːt
database|base de datos|ˈdeɪtəbeɪs
cell|celda|sel
row|fila|rəʊ
column|columna|ˈkɒləm
field|campo|fiːld
table|tabla|ˈteɪbl
chart|gráfico|tʃɑːt
formula|fórmula|ˈfɔːmjələ
font|fuente tipográfica|fɒnt
bold|negrita|bəʊld
italic|cursiva|ɪˈtælɪk
toolbar|barra de herramientas|ˈtuːlbɑː
template|plantilla|ˈtempleɪt
cut|cortar|kʌt
copy|copiar|ˈkɒpi
paste|pegar|peɪst
undo|deshacer|ʌnˈduː
redo|rehacer|ˌriːˈduː
cursor|cursor|ˈkɜːsə
worksheet|hoja de trabajo|ˈwɜːkʃiːt
`),quiz:[Q('___ you use spreadsheets?','Do','Are','Does'),Q('How many rows ___ the table have?','does','is','do'),Q('___ did you save the file? — In Documents.','Where','Who','Why')],listeners:[
L('A spreadsheet lesson','Principiante','Today we are using a spreadsheet to record sales. Each row represents one product. Column A contains the product name. Column B contains the price. Column C contains the quantity. We use a formula in column D to calculate the total.','Hoy usamos una hoja de cálculo para ventas. Cada fila representa un producto. A contiene el nombre, B el precio, C la cantidad y D una fórmula para el total.',[Q('What does each row represent?','One product','One month','One employee'),Q('Which column contains the price?','B','A','D'),Q('What is calculated in column D?','The total','The name','The quantity')]),
L('A small business presentation','Examen','Our online shop started two years ago. We used a spreadsheet to record orders, but it became difficult to manage thousands of rows. This year we moved our information into a database. The new system saves time and helps us prepare monthly reports. In the next presentation, I will show you a chart of our sales.','Nuestra tienda en línea empezó hace dos años. Registrábamos pedidos en una hoja pero se volvió difícil gestionar miles de filas. Este año trasladamos la información a una base de datos. Ahorra tiempo y prepara informes mensuales. En la próxima presentación mostraré un gráfico de ventas.',[Q('When did the shop start?','Two years ago','Last month','Ten years ago'),Q('What replaced the spreadsheet?','A database','A word processor','A printer'),Q('What will the presenter show next?','A sales chart','A new keyboard','A receipt')])],
writing:W('A survey','Prepara una encuesta de cinco preguntas sobre el uso de aplicaciones ofimáticas.', 'Título → breve propósito → preguntas claras → agradecimiento.','Do you…? | How often…? | Which…? | How many…?','Office software survey\nWe want to learn about the software students use. Please answer the following questions.\n1. Do you use a word processor every day?\n2. How often do you use spreadsheets?\n3. Which office application do you prefer?\n4. How many documents do you create each week?\n5. Do you use a database at school?\nThank you for your time.','Encuesta de ofimática. Queremos saber qué software usan los alumnos. ¿Usas un procesador cada día? ¿Con qué frecuencia usas hojas de cálculo? ¿Qué aplicación prefieres? ¿Cuántos documentos creas a la semana? ¿Usas bases de datos en el centro? Gracias por tu tiempo.',['Título','Cinco preguntas','Auxiliares correctos','Agradecimiento'])},
{title:'Programming languages',es:'Programación',grammar:'Giving instructions',explain:'El imperativo usa el verbo base sin sujeto: Open the file. Para negar: Do not close it. Ordena pasos con First, Next, Then, Finally. Para expresar finalidad: to + verbo.',example:'First, open the editor. Then, run the program.',vocab:V(`
source code|código fuente|ˈsɔːs kəʊd
program|programa|ˈprəʊɡræm
script|script / guion|skrɪpt
function|función|ˈfʌŋkʃən
variable|variable|ˈveəriəbl
parameter|parámetro|pəˈræmɪtə
command|comando|kəˈmɑːnd
debug|depurar|ˌdiːˈbʌɡ
compile|compilar|kəmˈpaɪl
execute|ejecutar|ˈeksɪkjuːt
loop|bucle|luːp
condition|condición|kənˈdɪʃən
error|error|ˈerə
input|entrada|ˈɪnpʊt
output|salida|ˈaʊtpʊt
machine code|código máquina|məˈʃiːn kəʊd
editor|editor|ˈedɪtə
developer|desarrollador|dɪˈveləpə
framework|marco de desarrollo|ˈfreɪmwɜːk
open-source|de código abierto|ˌəʊpən ˈsɔːs
`),quiz:[Q('First, ___ the editor.','open','opens','opened'),Q('___ close the window yet.','Do not','Does not','Not to'),Q('Click Run ___ start the program.','to','at','from')],listeners:[
L('Writing a program','Principiante','Open your code editor and create a new file. Type a short program that prints your name. Save the file in your project folder. Run the program and check the output. If you see an error, check the spelling of your command.','Abre el editor y crea un archivo. Escribe un programa corto que muestre tu nombre. Guarda en la carpeta del proyecto. Ejecuta y comprueba la salida. Si hay error, revisa la ortografía del comando.',[Q('What should the program print?','Your name','Your age','The time'),Q('Where should you save the file?','Project folder','Recycle bin','Browser'),Q('What should you check if there is an error?','The command spelling','The mouse','The battery')]),
L('Planning a web application','Examen','The client wants a web application for booking appointments. We need a home page, a form and a database. I will write the server code, and my colleague will design the interface. We have two weeks to finish the first version. Before delivery, we must test the form on mobile phones.','El cliente quiere una aplicación para reservar citas. Necesitamos una portada, un formulario y una base de datos. Yo escribiré el código del servidor y mi compañero diseñará la interfaz. Tenemos dos semanas para la primera versión. Antes de entregar debemos probar el formulario en móviles.',[Q('What is the app for?','Booking appointments','Watching films','Reading ebooks'),Q('What will the colleague design?','The interface','The database server','A keyboard'),Q('How long do they have?','Two weeks','Two days','A month')])],
writing:W('A set of instructions','Escribe instrucciones para crear y ejecutar un programa sencillo.', 'Objetivo → pasos ordenados → comprobación final.','First… | Next… | Then… | Finally…','How to run your first program\nFirst, open your code editor and create a new file. Next, type a simple command to display a message. Save your file in a new folder. Then, open a terminal and go to that folder. Run the program using the correct command. If you see an error, check your code. Finally, read the output and make sure the message is correct.','Cómo ejecutar tu primer programa. Abre el editor y crea un archivo. Escribe un comando sencillo para mostrar un mensaje. Guarda en una carpeta nueva. Abre una terminal y entra en ella. Ejecuta el programa. Si hay error, comprueba el código. Revisa la salida.',['Título con objetivo','Pasos en orden','Imperativos','Comprobación final'])},
{title:'Security',es:'Seguridad informática',grammar:'Conditionals',explain:'Zero: If + presente, presente (hechos). First: If + presente, will + base (posible futuro). Second: If + pasado, would + base (hipótesis). Third: If + past perfect, would have + participio (pasado hipotético).',example:'If you update the software, it will be safer.',vocab:V(`
malware|software malicioso|ˈmælweə
virus|virus|ˈvaɪrəs
worm|gusano|wɜːm
trojan|troyano|ˈtrəʊdʒən
spyware|software espía|ˈspaɪweə
adware|software publicitario|ˈædweə
antivirus|antivirus|ˌæntiˈvaɪrəs
password|contraseña|ˈpɑːswɜːd
username|nombre de usuario|ˈjuːzəneɪm
phishing|suplantación mediante engaño|ˈfɪʃɪŋ
cybercrime|ciberdelito|ˈsaɪbəkraɪm
cyberstalking|acoso en línea|ˈsaɪbəˌstɔːkɪŋ
plagiarism|plagio|ˈpleɪdʒərɪzəm
piracy|piratería|ˈpaɪrəsi
encryption|cifrado|ɪnˈkrɪpʃən
decode|descodificar|ˌdiːˈkəʊd
secure|seguro / proteger|sɪˈkjʊə
reliable|fiable|rɪˈlaɪəbl
prevent|prevenir|prɪˈvent
protect|proteger|prəˈtekt
threat|amenaza|θret
attachment|archivo adjunto|əˈtætʃmənt
padlock|candado|ˈpædlɒk
risk|riesgo|rɪsk
`),quiz:[Q('If you click that link, you ___ risk your data.','will','would have','was'),Q('If I had more time, I ___ learn security.','would','will','am'),Q('If she had updated the app, she ___ avoided the bug.','would have','will','would')],listeners:[
L('A suspicious email','Principiante','This morning I received an email that asked for my password. It looked like a message from my bank, but the address was different. I did not click the link. I reported the email and deleted it. Always check the sender before opening attachments.','Esta mañana recibí un correo pidiendo mi contraseña. Parecía de mi banco, pero la dirección era diferente. No pulsé el enlace. Lo denuncié y borré. Comprueba el remitente antes de abrir adjuntos.',[Q('What did the email ask for?','A password','A new computer','A phone number'),Q('Did the person click the link?','No','Yes','They forgot'),Q('What should you check?','The sender','The monitor','The printer')]),
L('Four security incidents','Examen','Our help desk received four reports. The first employee opened an infected attachment. The second forgot a password and could not log in. The third found a fake website that copied our company logo. The fourth reported that a private file had been shared by mistake. We reminded all staff to report suspicious activity immediately.','Soporte recibió cuatro avisos: primero un adjunto infectado, segundo una contraseña olvidada, tercero una web falsa con nuestro logo y cuarto un archivo privado compartido por error. Recordamos al personal que avise de actividad sospechosa.',[Q('Who found a fake website?','The third employee','The first employee','The fourth employee'),Q('What happened to the private file?','It was shared by mistake','It was encrypted','It was deleted'),Q('What should staff do?','Report suspicious activity','Ignore all email','Share passwords')])],
writing:W('An email of apology','Responde al cliente de una tienda informática que recibió un ordenador sin el software prometido.', 'Saludo formal → disculpa → explicación → solución/compensación → cierre.','Dear… | We apologise for… | We will… | Please accept…','Dear Customer,\nThank you for contacting us. We are very sorry that your new computer did not include the software you requested. There was a mistake during the installation process. We will arrange a free appointment with our technician and install the correct software as soon as possible. We would also like to offer you a discount on your next purchase. Please accept our apologies for the inconvenience.\nYours faithfully,\nCustomer Support','Estimado cliente: Gracias por contactar. Lamentamos que el equipo no incluyera el software solicitado. Hubo un error durante la instalación. Organizaremos una cita gratuita con nuestro técnico e instalaremos el software correcto. También ofrecemos un descuento en la próxima compra. Disculpe las molestias. Atentamente, soporte.',['Saludo formal','Disculpa clara','Solución concreta','Despedida formal'])},
{title:'Applications and multimedia',es:'Aplicaciones y multimedia',grammar:'Passive voice',explain:'La pasiva centra la atención en lo que recibe la acción: sujeto + be + participio. Presente: is/are installed. Pasado: was/were installed. Puedes añadir by para mencionar el agente.',example:'The application was developed in Spain.',vocab:V(`
application|aplicación|ˌæplɪˈkeɪʃən
native app|aplicación nativa|ˈneɪtɪv æp
hybrid app|aplicación híbrida|ˈhaɪbrɪd æp
gadget|dispositivo electrónico|ˈɡædʒɪt
multimedia|multimedia|ˌmʌltiˈmiːdiə
animation|animación|ˌænɪˈmeɪʃən
digital|digital|ˈdɪdʒɪtl
analogue|analógico|ˈænəlɒɡ
display|pantalla / visualización|dɪˈspleɪ
touchscreen|pantalla táctil|ˈtʌtʃskriːn
motion|movimiento|ˈməʊʃən
simulation|simulación|ˌsɪmjəˈleɪʃən
interactive|interactivo|ˌɪntərˈæktɪv
voice recognition|reconocimiento de voz|ˈvɔɪs rekəɡˌnɪʃən
camera|cámara|ˈkæmərə
record|grabar|rɪˈkɔːd
feature|característica|ˈfiːtʃə
portable|portátil|ˈpɔːtəbl
wearable|dispositivo vestible|ˈweərəbl
virtual reality|realidad virtual|ˌvɜːtʃuəl riˈæləti
`),quiz:[Q('The app ___ developed last year.','was','is','were'),Q('These videos ___ recorded every day.','are','is','do'),Q('The device is ___ in many schools.','used','use','using')],listeners:[
L('Testing smart glasses','Principiante','I tried a pair of smart glasses at a technology fair. They have a small screen and a camera. I used voice commands to take a photo. The glasses were light and comfortable, but the battery only lasted two hours.','Probé unas gafas inteligentes en una feria. Tienen pantalla pequeña y cámara. Usé comandos de voz para una foto. Eran cómodas y ligeras, pero la batería duró dos horas.',[Q('Where were the glasses tested?','A technology fair','A train station','A cinema'),Q('How was the photo taken?','With a voice command','With a keyboard','With a printer'),Q('How long did the battery last?','Two hours','Ten hours','One day')]),
L('A multimedia project','Examen','Our museum has launched an interactive guide. Visitors can download the application and choose between English and Spanish. The videos were recorded by local students. A map is displayed on the main screen. The guide can be used without an internet connection after the first download.','Nuestro museo lanzó una guía interactiva. Los visitantes eligen inglés o español. Los vídeos fueron grabados por estudiantes locales. Se muestra un mapa en la pantalla principal. La guía funciona sin internet después de la primera descarga.',[Q('Which languages are available?','English and Spanish','English and French','Spanish and German'),Q('Who recorded the videos?','Local students','Tourists','The museum director'),Q('When can it work offline?','After the first download','Before installing','Never')])],
writing:W('Tweeting','Escribe tres publicaciones cortas en inglés para anunciar una aplicación nueva.', 'Una idea por publicación → función/beneficio → invitación o enlace.','Try our new app! | It helps you… | Available now. | Download it today.','Our new study app is here! Learn IT vocabulary with short daily exercises. Try it today! #LearnEnglish\nNeed listening practice? Our app lets you listen slowly and repeat difficult sentences. #ITEnglish\nNew update available! Track your progress and practise your writing with clear examples. #StudySmart','¡Ya está nuestra app! Aprende vocabulario con ejercicios diarios. ¿Necesitas listening? Escucha despacio y repite. ¡Nueva actualización! Sigue tu progreso y practica writing.',['Tres publicaciones','Mensajes claros y breves','Vocabulario tecnológico','Invitación a actuar'])},
{title:'The world of work I',es:'El mundo laboral I',grammar:'Reported speech',explain:'Para comunicar lo que alguien dijo, usa said (that) o told + persona. Si el verbo introductorio está en pasado, a menudo cambia el tiempo: am → was, work → worked, will → would, can → could.',example:'She said that she worked in IT. / He told me that he could help.',vocab:V(`
webmaster|administrador web|ˈwebmɑːstə
network administrator|administrador de redes|ˈnetwɜːk ədˌmɪnɪstreɪtə
software engineer|ingeniero de software|ˈsɒftweər ˌendʒɪˈnɪə
hardware engineer|ingeniero de hardware|ˈhɑːdweər ˌendʒɪˈnɪə
developer|desarrollador|dɪˈveləpə
IT support officer|técnico de soporte|ˌaɪ ˈtiː səˈpɔːt ˌɒfɪsə
project manager|gestor de proyectos|ˈprɒdʒekt ˌmænɪdʒə
database administrator|administrador de bases de datos|ˈdeɪtəbeɪs ədˌmɪnɪstreɪtə
applicant|solicitante|ˈæplɪkənt
job advert|anuncio de empleo|ˈdʒɒb ˌædvɜːt
apply for|solicitar|əˈplaɪ fɔː
vacancy|vacante|ˈveɪkənsi
degree|título universitario|dɪˈɡriː
qualification|titulación / cualificación|ˌkwɒlɪfɪˈkeɪʃən
skill|habilidad|skɪl
work experience|experiencia laboral|ˈwɜːk ɪkˌspɪəriəns
responsibility|responsabilidad|rɪˌspɒnsəˈbɪləti
maintain|mantener|meɪnˈteɪn
salary|salario|ˈsæləri
reference|referencia|ˈrefrəns
CV|currículum|ˌsiː ˈviː
requirement|requisito|rɪˈkwaɪəmənt
`),quiz:[Q('She said that she ___ in IT. (work)','worked','working','works to'),Q('He ___ me that he was a developer.','told','said','tell'),Q('They said they ___ help us. (can)','could','can to','are')],listeners:[
L('An IT company','Principiante','We are a small IT company in Manchester. We have twenty employees. Our main services are network installation and technical support. Our customers include schools and small shops. We are looking for a new network administrator with basic experience.','Somos una empresa informática pequeña en Manchester. Tenemos veinte empleados. Instalamos redes y ofrecemos soporte. Nuestros clientes son centros educativos y tiendas. Buscamos administrador de redes con experiencia básica.',[Q('How many employees are there?','20','12','30'),Q('What does the company offer?','Network installation and support','Online games','Food delivery'),Q('Which position is available?','Network administrator','Teacher','Sales manager')]),
L('An interview with a developer','Examen','The manager told me that the company had two offices, one in Spain and another in Ireland. She said that the Spanish office focused on customer support, while the Irish office developed software. Candidates needed good communication skills and knowledge of databases. Previous work experience was useful but not essential.','La directora me dijo que la empresa tenía dos oficinas: España e Irlanda. La oficina española ofrecía soporte, la irlandesa desarrollaba software. Pedían comunicación y bases de datos. La experiencia era útil pero no imprescindible.',[Q('Where is software developed?','Ireland','Spain','France'),Q('What skill is required?','Knowledge of databases','Driving a truck','Video editing'),Q('Is previous experience essential?','No','Yes','Not mentioned')])],
writing:W('A CV','Prepara un currículum de un aspirante ficticio a soporte técnico.', 'Contacto → perfil → formación → experiencia → habilidades e idiomas.','Personal profile | Education | Work experience | Skills | Languages','Alex Taylor\nEmail: alex@example.com\nPersonal profile: Motivated IT student interested in computer repair and networking.\nEducation: Advanced vocational training in IT systems, 2025–present.\nWork experience: IT assistant, summer 2025. I helped users install software and resolve basic network problems.\nSkills: Windows, Linux, computer hardware and teamwork.\nLanguages: Spanish (native), English (basic).\nReferences: Available on request.','Alex Taylor. Perfil: estudiante motivado interesado en reparación y redes. Formación: ciclo superior de informática, 2025-actualidad. Experiencia: asistente en verano de 2025; instalación y redes. Habilidades: Windows, Linux, hardware y trabajo en equipo. Idiomas: español nativo, inglés básico. Referencias a petición.',['Datos de contacto ficticios','Formación','Experiencia o proyectos','Habilidades e idiomas'])},
{title:'The world of work II',es:'El mundo laboral II',grammar:'Tense revision',explain:'Repasa presente para hechos, pasado para experiencias terminadas, present perfect (have/has + participio) para experiencias vinculadas al presente y will para futuro. Usa since con un punto temporal y for con duración.',example:'I have studied IT for two years. / I worked last summer.',vocab:V(`
full-time job|empleo a tiempo completo|ˌfʊl taɪm ˈdʒɒb
part-time job|empleo a tiempo parcial|ˌpɑːt taɪm ˈdʒɒb
temporary job|empleo temporal|ˈtemprəri dʒɒb
permanent job|empleo fijo|ˈpɜːmənənt dʒɒb
self-employed|autónomo|ˌself ɪmˈplɔɪd
employee|empleado|ɪmˈplɔɪiː
employer|empleador|ɪmˈplɔɪə
hire|contratar|ˈhaɪə
dismiss|despedir|dɪsˈmɪs
quit|dejar un empleo|kwɪt
earn|ganar dinero|ɜːn
wage|sueldo|weɪdʒ
shift|turno|ʃɪft
overtime|horas extra|ˈəʊvətaɪm
sick leave|baja por enfermedad|ˈsɪk liːv
trainee|aprendiz|ˌtreɪˈniː
job interview|entrevista de trabajo|ˈdʒɒb ˌɪntəvjuː
cover letter|carta de presentación|ˈkʌvə ˌletə
hard-working|trabajador|ˌhɑːd ˈwɜːkɪŋ
reliable|fiable|rɪˈlaɪəbl
punctual|puntual|ˈpʌŋktʃuəl
team player|persona que trabaja bien en equipo|ˈtiːm ˌpleɪə
strength|fortaleza|streŋθ
weakness|debilidad|ˈwiːknəs
`),quiz:[Q('I have studied IT ___ two years.','for','since','ago'),Q('Last summer I ___ in a shop.','worked','have work','will work'),Q('I ___ available next Monday.','will be','was','have been yesterday')],listeners:[
L('A job interview','Principiante','Good morning. Tell me about yourself. I am an IT student and I have experience repairing computers. I can work with Windows and Linux. I am looking for a part-time job because I study in the morning. I am available in the afternoon and at weekends.','Buenos días. Háblame de ti. Soy estudiante de informática con experiencia reparando ordenadores. Puedo trabajar con Windows y Linux. Busco empleo parcial porque estudio por la mañana. Estoy disponible por la tarde y fines de semana.',[Q('What does the candidate study?','IT','Medicine','Law'),Q('What type of job is requested?','Part-time','Full-time','Unpaid leave'),Q('When is the candidate available?','Afternoons and weekends','Mornings only','Never at weekends')]),
L('A technical support vacancy','Examen','Thank you for coming today. The position is permanent and the working hours are from nine to five. We provide training during the first month. The successful candidate must be able to communicate with customers and solve basic problems. Experience with networks is desirable. We will contact all applicants next Wednesday.','Gracias por venir. El puesto es fijo y el horario de nueve a cinco. Damos formación durante el primer mes. El candidato debe comunicarse con clientes y resolver problemas básicos. La experiencia en redes es deseable. Contactaremos con todos el próximo miércoles.',[Q('What type of position is it?','Permanent','Temporary','Part-time'),Q('When is training provided?','During the first month','After one year','Never'),Q('When will applicants be contacted?','Next Wednesday','Next Friday','Tomorrow')])],
writing:W('A cover letter','Solicita un puesto de técnico de soporte junior mediante una carta formal.', 'Saludo formal → puesto solicitado → formación/experiencia → cualidades → disponibilidad → cierre.','Dear Sir or Madam… | I am writing to apply… | I have experience in… | I look forward to…','Dear Sir or Madam,\nI am writing to apply for the position of junior IT support technician. I am currently studying computer systems and networking. I have experience installing operating systems and solving basic hardware problems. I am a reliable and hard-working person, and I enjoy working in a team. I would like to develop my skills in your company. I am available for an interview at your convenience. Thank you for considering my application.\nYours faithfully,\nAlex Taylor','Estimados señores: Solicito el puesto de técnico de soporte junior. Estudio sistemas y redes. Tengo experiencia instalando sistemas y resolviendo problemas básicos de hardware. Soy fiable y trabajador, me gusta trabajar en equipo. Quiero desarrollar mis habilidades en su empresa. Estoy disponible para una entrevista. Gracias por considerar mi solicitud. Atentamente.',['Saludo formal','Puesto que solicitas','Formación y habilidades','Disponibilidad y cierre'])}
];
units.forEach((u,i)=>{u.id=i+1;u.listeners.forEach((l,j)=>l.id=`u${i+1}-${j+1}`);u.vocab.forEach((v,j)=>v.id=`v${i+1}-${j+1}`)});
const basics=[
['Pronombres y to be','I am / you are / he is / she is / it is / we are / they are. En español equivale a ser o estar.','I am a student. = Soy estudiante.',Q('I ___ a student.','am','is','are'),Q('The PC ___ new.','is','am','are'),Q('They ___ technicians.','are','is','am')],
['Artículos y plurales','A delante de consonante sonora, an delante de vocal sonora; the para algo conocido. La mayoría de plurales añade -s.','An application. / Two computers.',Q('___ operating system','an','a','two'),Q('Two ___','computers','computer','computers is'),Q('___ router on my desk is new.','The','An','Are')],
['Sujeto + verbo + objeto','Las frases normalmente siguen ese orden. No omitas el sujeto como en español.','I use a computer. = Uso un ordenador.',Q('Orden correcto:','I use a computer.','Use I a computer.','A computer I uses.'),Q('She ___ Linux.','uses','use','using'),Q('We ___ networks.','study','studies','studying')],
['Negación y preguntas','To be: Is it…? It is not… Otros verbos: Do you…? I do not…; Does he…? He does not + base.','Does it work? / It does not work.',Q('___ it work?','Does','Do','Is'),Q('I ___ not know.','do','am','does'),Q('___ you ready?','Are','Do','Is')],
['Números, fechas y horas','13 thirteen; 30 thirty; 15 fifteen; 50 fifty. Para horas: at nine. Para fechas: on Monday.','The laptop costs fifty euros.',Q('Fifty =','50','15','5'),Q('Thirteen =','13','30','3'),Q('At nine =','a las nueve','el día nueve','nueve euros')],
['Palabras interrogativas','What qué; where dónde; when cuándo; who quién; why por qué; how cómo; how many cuántos.','How many files? = ¿Cuántos archivos?',Q('Where?','¿Dónde?','¿Cuándo?','¿Quién?'),Q('How many?','¿Cuántos?','¿Por qué?','¿Dónde?'),Q('Why?','¿Por qué?','¿Quién?','¿Cuál?')],
['Presente simple','Hábitos y hechos. I/you/we/they + base. He/she/it + -s.','She installs software.',Q('He ___ files.','stores','store','storing'),Q('We ___ English.','study','studies','studying'),Q('The computer ___ data.','processes','process','processing')],
['Presente continuo','Am/is/are + verbo-ing para lo que ocurre ahora.','I am installing Linux.',Q('She is ___ a file.','opening','open','opens'),Q('They ___ working.','are','is','am'),Q('I ___ repairing it.','am','is','do')],
['Pasado simple','Verbos regulares: -ed. Irregulares: go/went, have/had, buy/bought. Preguntas: did + base.','I bought a laptop yesterday.',Q('Yesterday I ___ a PC.','bought','buy','buying'),Q('Did you ___ it?','install','installed','installs'),Q('We ___ to class.','went','goes','going')],
['Modales','Can: saber/poder; should: consejo; must: obligación. Verbo base después.','You should study every day.',Q('You should ___ English.','study','studies','to study'),Q('Can you ___ me?','help','helps','helped'),Q('You must ___ a password.','use','to use','using')],
['Futuro','Will + verbo base. Going to para planes.','I will study tomorrow.',Q('I will ___ tomorrow.','study','studies','studied'),Q('We are going ___ learn.','to','at','for'),Q('It ___ be easier.','will','is to','was')],
['Conectores de writing','First primero; also también; because porque; however sin embargo; finally finalmente; in conclusion en conclusión.','I like Linux because it is flexible.',Q('However significa…','sin embargo','porque','también'),Q('Because significa…','porque','finalmente','pero'),Q('First significa…','primero','después','nunca')],
['Listening: estrategia','Lee las preguntas antes de escuchar. Primera escucha: idea principal. Segunda escucha: datos (números, horarios, nombres). No te bloquees por una palabra desconocida.','How much = precio/cantidad; how many = número.',Q('Primera escucha: busca…','la idea principal','cada palabra exacta','la traducción completa'),Q('How much does it cost? busca…','un precio','una fecha','una persona'),Q('Si no entiendes una palabra…','continúa escuchando','abandona','inventa una traducción')],
['Writing: estrategia','Lee el enunciado, subraya requisitos, escribe frases sencillas, organiza párrafos y revisa verbo, ortografía y conectores.','First, plan. Then, write. Finally, check.',Q('Antes de escribir…','planifica los apartados','memoriza sin leer','ignora el enunciado'),Q('Revisa especialmente…','sujeto, verbo y sentido','solo longitud','solo título'),Q('Una frase clara es…','The server works.','Server work the.','Works server the.')]
];
