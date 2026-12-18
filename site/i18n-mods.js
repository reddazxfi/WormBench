(function () {
  'use strict';

  window.WB_I18N_PACKS = window.WB_I18N_PACKS || [];
  window.WB_I18N_PACKS.push({
    en: {
      'meta.mods.title': 'Mods Showcase - WormBench for Worms Armageddon',
      'meta.mods.desc': 'Watch live 50 Hz interactive showcases of WormBench community mods for Worms Armageddon 3.8.1, including Saw, Portal Gun, Helicopter, and Keeper Bee.',

      'mods.title': 'Mods Showcase',
      'mods.subtitle': 'Click a mod below to watch it live on the Jungle platform, or let the showcase cycle through presets automatically.',
      'mods.ctrl.auto': 'Auto-Cycle Mods',
      'mods.ctrl.next_var': 'Next Variation',
      'mods.ctrl.variation': 'Variation',
      'mods.scroll': 'Mod Highlights & Install',

      'mods.saw.name': 'Saw',
      'mods.saw.tag': 'Hazard & Weapon',
      'mods.saw.short': 'Spinning invincible blade planted behind the terrain. Slices worms on contact with red sparks and sends them flying.',
      'mods.saw.detail': 'Throw it like a grenade, place it neatly, or seed the whole map with random saws. Its spinning teeth slice worms on contact and bounce crates and missiles across the landscape.',
      'mods.saw.b1': '<strong>Includes 4 components:</strong> Saw Grenade, Saw (Place), Random Saws, and Map Saws.',
      'mods.saw.b2': '<strong>Configurable in Modloader:</strong> Scale blade size from 10% to 100%, tune spin speed, or place behind terrain.',

      'mods.portal.name': 'Portal Gun',
      'mods.portal.tag': 'Project X Port',
      'mods.portal.short': 'Fires linked Orange and Blue portals onto walls. Worms, crates, and projectiles warp seamlessly through solid terrain.',
      'mods.portal.detail': 'Shoot an Orange portal on one wall and a Blue portal on another to bend the map to your will. Works with worms, missiles, mines, crates, oil drums, and even mid-air aiming while jumping.',
      'mods.portal.b1': '<strong>Momentum preserved:</strong> Jump in fast and rocket out the other side while keeping speed and direction.',
      'mods.portal.b2': '<strong>Full Project X feel:</strong> Custom glowing crosshair, switchable portal colours, EMP support, and layered glow bursts.',

      'mods.heli.name': 'Helicopter',
      'mods.heli.tag': 'Utility & Vehicle',
      'mods.heli.short': 'Full-control jetpack helicopter. Cruise freely over the map, then hold Shift to dash at high speed with airflow streaks.',
      'mods.heli.detail': 'Hop into a piloted helicopter with realistic wind and gravity. Steer smoothly with the arrow keys, hit Shift to boost past the jetpack speed cap with streaming airflow lines, and watch your landings.',
      'mods.heli.b1': '<strong>Shift to dash:</strong> Dedicated HUD dash meter lets you burst across maps with smooth coast-down drag.',
      'mods.heli.b2': '<strong>High-speed crashes:</strong> Slamming into terrain or water at full speed detonates the helicopter on impact.',

      'mods.bee.name': 'Keeper Bee',
      'mods.bee.tag': 'AI Swarm',
      'mods.bee.short': 'Patrolling AI bees that lock onto moving worms, kidnapping them straight into the sky or bursting on impact.',
      'mods.bee.detail': 'Launch smart terrain-avoiding bees or populate the map with patrol swarms. When a moving worm enters sensor range, the bee dives in to kidnap it straight upward or detonate on impact.',
      'mods.bee.b1': '<strong>Smart pathfinding:</strong> Bees weave cleanly around caves and ledges while patrolling or chasing enemies.',
      'mods.bee.b2': '<strong>Swarm or launcher:</strong> Works as both a map hazard swarm and a team weapon with custom hats and health bars.',

      'mods.ug.title': 'Play 40+ Community Mods in One Click',
      'mods.ug.lead': 'All four showcased mods (and dozens more like Sentry Gun, Gravity Gun, Lightning Strike, and Bowling Ball) are included in the WormBench Modloader online catalogue.',
      'mods.install.title': 'How to Try These Mods Right Now',
      'mods.install.copy': 'Open the <strong>WormBench Modloader</strong>, click <strong>Check online</strong> on the Profiles tab, and hit <strong>Install all</strong> to download the entire community catalogue in seconds. Want to build your own mod? Check out the <a class="guide-inline-link" href="weapon-editor.html">Weapon Editor Guide</a>!'
    },

    es: {
      'meta.mods.title': 'Vitrina de Mods - WormBench para Worms Armageddon',
      'meta.mods.desc': 'Mira demostraciones interactivas en vivo a 50 Hz de mods comunitarios de WormBench para Worms Armageddon 3.8.1: Sierra, Portal Gun, Helicoptero y Abeja.',

      'mods.title': 'Vitrina de Mods',
      'mods.subtitle': 'Haz clic en un mod abajo para verlo en vivo sobre la plataforma de la Jungla, o deja que la vitrina rote sola entre demostraciones.',
      'mods.ctrl.auto': 'Rotacion Automatica',
      'mods.ctrl.next_var': 'Siguiente Variacion',
      'mods.ctrl.variation': 'Variacion',
      'mods.scroll': 'Detalles e Instalacion',

      'mods.saw.name': 'Sierra (Saw)',
      'mods.saw.tag': 'Trampa y Arma',
      'mods.saw.short': 'Hoja giratoria invencible montada detras del terreno. Corta gusanos al contacto con chispas rojas y los lanza volando.',
      'mods.saw.detail': 'Lanzala como granada, colocala con precision o llena el mapa de sierras aleatorias. Sus dientes giratorios cortan gusanos al contacto y rebotan cajas y misiles por todo el mapa.',
      'mods.saw.b1': '<strong>Incluye 4 componentes:</strong> Granada Sierra, Colocar Sierra, Sierras Aleatorias y Sierras de Mapa.',
      'mods.saw.b2': '<strong>Configurable en el Modloader:</strong> Escala el tamano del disco de 10% a 100%, ajusta velocidad o colocala detras del terreno.',

      'mods.portal.name': 'Portal Gun',
      'mods.portal.tag': 'Port de Project X',
      'mods.portal.short': 'Dispara portales Naranja y Azul conectados en las paredes. Gusanos, cajas y proyectiles atraviesan terreno solido al instante.',
      'mods.portal.detail': 'Abre un portal Naranja en un muro y uno Azul en otro para doblar el mapa a tu favor. Funciona con gusanos, misiles, minas, cajas, barriles de aceite e incluso apuntando en pleno salto.',
      'mods.portal.b1': '<strong>Conserva el impulso:</strong> Salta rapido adentro y sal disparado por el otro lado manteniendo velocidad y direccion.',
      'mods.portal.b2': '<strong>Fiel a Project X:</strong> Mira luminosa personalizada, cambio de color de portal, soporte para EMP y destellos luminosos.',

      'mods.heli.name': 'Helicoptero',
      'mods.heli.tag': 'Utilidad y Vehiculo',
      'mods.heli.short': 'Helicoptero pilotable con control total. Vuela libre por el mapa y pulsa Shift para hacer un dash veloz con estelas de aire.',
      'mods.heli.detail': 'Subete a un helicoptero con viento y gravedad realistas. Maniobra con las flechas, pulsa Shift para superar el limite de velocidad con lineas de flujo de aire y cuida los aterrizajes.',
      'mods.heli.b1': '<strong>Shift para dash:</strong> Barra de impulso dedicada en el HUD para cruzar el mapa a toda velocidad con frenado suave.',
      'mods.heli.b2': '<strong>Choques a alta velocidad:</strong> Impactar fuerte contra el terreno o el agua hace explotar el helicoptero.',

      'mods.bee.name': 'Abeja (Keeper Bee)',
      'mods.bee.tag': 'Enjambre IA',
      'mods.bee.short': 'Abejas IA patrulleras que detectan gusanos en movimiento, los secuestran hacia el cielo o explotan al contacto.',
      'mods.bee.detail': 'Lanza abejas inteligentes que esquivan terreno o llena el mapa de enjambres patrulleros. Cuando un gusano se mueve cerca, la abeja cae en picada para llevarselo arriba o detonar.',
      'mods.bee.b1': '<strong>Navegacion inteligente:</strong> Las abejas rodean cuevas y bordes con fluidez al patrullar o perseguir enemigos.',
      'mods.bee.b2': '<strong>Enjambre o lanzador:</strong> Funciona como peligro del mapa y como arma de equipo con sombreros y barras de vida.',

      'mods.ug.title': 'Juega Mas de 40 Mods en Un Solo Clic',
      'mods.ug.lead': 'Los cuatro mods mostrados (y docenas mas como Torreta, Pistola de Gravedad, Rayo y Bola de Boliche) estan incluidos en el catalogo online del WormBench Modloader.',
      'mods.install.title': 'Como Probar Estos Mods Ahora Mismo',
      'mods.install.copy': 'Abre el <strong>WormBench Modloader</strong>, haz clic en <strong>Check online</strong> en la pestana Perfiles y pulsa <strong>Install all</strong> para descargar todo el catalogo en segundos. Quieres crear tu propio mod? Mira la <a class="guide-inline-link" href="weapon-editor.html">Guia del Editor de Armas</a>!'
    },

    'pt-BR': {
      'meta.mods.title': 'Vitrine de Mods - WormBench para Worms Armageddon',
      'meta.mods.desc': 'Veja demonstracoes interativas ao vivo a 50 Hz de mods da comunidade WormBench para Worms Armageddon 3.8.1: Serra, Portal Gun, Helicoptero e Abelha.',

      'mods.title': 'Vitrine de Mods',
      'mods.subtitle': 'Clique em um mod abaixo para assistir ao vivo na plataforma da Selva, ou deixe a vitrine alternar automaticamente entre os presets.',
      'mods.ctrl.auto': 'Alternar Mods',
      'mods.ctrl.next_var': 'Proxima Variacao',
      'mods.ctrl.variation': 'Variacao',
      'mods.scroll': 'Destaques e Instalacao',

      'mods.saw.name': 'Serra (Saw)',
      'mods.saw.tag': 'Armadilha e Arma',
      'mods.saw.short': 'Lamina giratoria invencivel montada atras do terreno. Fatia minhocas ao contato com faiscas vermelhas e manda voando.',
      'mods.saw.detail': 'Arremesse como granada, posicione com precisao ou espalhe serras aleatorias pelo mapa. Os dentes giratorios cortam minhocas ao contato e rebatem caixas e misseis pelo cenario.',
      'mods.saw.b1': '<strong>Inclui 4 componentes:</strong> Granada Serra, Posicionar Serra, Serras Aleatorias e Serras de Mapa.',
      'mods.saw.b2': '<strong>Configuravel no Modloader:</strong> Ajuste o tamanho de 10% a 100%, velocidade de giro ou camada atras do terreno.',

      'mods.portal.name': 'Portal Gun',
      'mods.portal.tag': 'Port do Project X',
      'mods.portal.short': 'Dispara portais Laranja e Azul ligados nas paredes. Minhocas, caixas e projeteis atravessam o terreno solido na hora.',
      'mods.portal.detail': 'Abra um portal Laranja em uma parede e um Azul em outra para dobrar o mapa a seu favor. Funciona com minhocas, misseis, minas, caixas, barris de oleo e ate mirando no meio do salto.',
      'mods.portal.b1': '<strong>Mantem o impulso:</strong> Pule rapido para dentro e saia lancado do outro lado preservando velocidade e direcao.',
      'mods.portal.b2': '<strong>Fiel ao Project X:</strong> Mira luminosa propria, troca de cor dos portais, suporte a EMP e brilhos em camadas no teleporte.',

      'mods.heli.name': 'Helicoptero',
      'mods.heli.tag': 'Utilidade e Veiculo',
      'mods.heli.short': 'Helicoptero pilotavel com controle total. Voe livre pelo mapa e segure Shift para dar dash em alta velocidade com linhas de vento.',
      'mods.heli.detail': 'Entre em um helicoptero com vento e gravidade realistas. Controle com as setas, aperte Shift para ultrapassar o limite do jetpack com rastros de ar e cuide das aterrissagens.',
      'mods.heli.b1': '<strong>Shift para dash:</strong> Barra de dash dedicada no HUD para atravessar o mapa em alta velocidade com desaceleracao suave.',
      'mods.heli.b2': '<strong>Quedas em alta velocidade:</strong> Bater forte no terreno ou na agua explode o helicoptero na hora.',

      'mods.bee.name': 'Abelha (Keeper Bee)',
      'mods.bee.tag': 'Enxame IA',
      'mods.bee.short': 'Abelhas IA patrulheiras que travam em minhocas em movimento, sequestrando-as para o ceu ou explodindo ao encostar.',
      'mods.bee.detail': 'Lance abelhas inteligentes que desviam do terreno ou povoe o mapa com enxames patrulheiros. Quando uma minhoca entra no alcance, a abelha mergulha para sequestra-la ou detonar.',
      'mods.bee.b1': '<strong>Busca de caminho inteligente:</strong> As abelhas contornam cavernas e bordas ao patrulhar ou perseguir inimigos.',
      'mods.bee.b2': '<strong>Enxame ou lancador:</strong> Funciona como perigo de mapa e arma de equipe com chapeus e barras de vida proprias.',

      'mods.ug.title': 'Jogue Mais de 40 Mods em Um Clique',
      'mods.ug.lead': 'Os quatro mods em destaque (e dezenas de outros como Torreta, Arma de Gravidade, Raio e Bola de Boliche) ja estao no catalogo online do WormBench Modloader.',
      'mods.install.title': 'Como Testar Esses Mods Agora Mesmo',
      'mods.install.copy': 'Abra o <strong>WormBench Modloader</strong>, clique em <strong>Check online</strong> na aba Perfis e aperte <strong>Install all</strong> para baixar todo o catalogo em segundos. Quer criar seu proprio mod? Veja o <a class="guide-inline-link" href="weapon-editor.html">Guia do Editor de Armas</a>!'
    },

    ru: {
      'meta.mods.title': 'Витрина модов - WormBench для Worms Armageddon',
      'meta.mods.desc': 'Смотрите живые интерактивные 50 Гц демонстрации модов сообщества WormBench для Worms Armageddon 3.8.1: Пила, Портальная пушка, Вертолёт и Пчела.',

      'mods.title': 'Витрина модов',
      'mods.subtitle': 'Нажмите на мод ниже, чтобы увидеть его в действии прямо на платформе Джунглей, или оставьте автоматическое переключение.',
      'mods.ctrl.auto': 'Автопереключение',
      'mods.ctrl.next_var': 'Другой вариант',
      'mods.ctrl.variation': 'Вариант',
      'mods.scroll': 'Описание и установка',

      'mods.saw.name': 'Пила (Saw)',
      'mods.saw.tag': 'Ловушка и оружие',
      'mods.saw.short': 'Неуязвимый вращающийся диск, спрятанный за рельефом. Рубит червей при касании с алыми искрами и отправляет их в полёт.',
      'mods.saw.detail': 'Бросайте как гранату, ставьте аккуратно рядом или расставляйте случайные пилы по всей карте. Вращающиеся зубья режут червей при касании и отбивают ящики и ракеты.',
      'mods.saw.b1': '<strong>Включает 4 компонента:</strong> Граната-пила, Установка пилы, Случайные пилы и Пилы карты.',
      'mods.saw.b2': '<strong>Настраивается в Модлоадере:</strong> Размер диска от 10% до 100%, скорость вращения и отрисовка за рельефом.',

      'mods.portal.name': 'Портальная пушка',
      'mods.portal.tag': 'Порт Project X',
      'mods.portal.short': 'Ставит на стенах парные Оранжевый и Синий порталы. Черви, ящики и снаряды мгновенно проходят сквозь сплошной рельеф.',
      'mods.portal.detail': 'Выстрелите Оранжевым порталом в одну стену и Синим в другую, чтобы перекроить карту под себя. Работает с червями, ракетами, минами, ящиками, бочками и даже при прицеливании в прыжке.',
      'mods.portal.b1': '<strong>Сохраняет импульс:</strong> Прыгните на скорости в один портал и вылетите из другого с тем же разгоном.',
      'mods.portal.b2': '<strong>Настоящий дух Project X:</strong> Светящийся прицел, смена цвета портала, реакция на ЭМИ и вспышки свечения при телепортации.',

      'mods.heli.name': 'Вертолёт',
      'mods.heli.tag': 'Транспорт',
      'mods.heli.short': 'Управляемый вертолёт на базе джетпака. Свободно летайте над картой и жмите Shift для скоростного рывка с потоками воздуха.',
      'mods.heli.detail': 'Садитесь в вертолёт с реалистичным ветром и гравитацией. Управляйте стрелками, нажимайте Shift для рывка быстрее лимита джетпака с линиями обтекания воздуха и берегитесь жёстких посадок.',
      'mods.heli.b1': '<strong>Рывок на Shift:</strong> Отдельная шкала рывка в интерфейсе позволяет стремительно пересекать карту с плавным торможением.',
      'mods.heli.b2': '<strong>Крушения на скорости:</strong> Сильный удар о землю или воду вызывает взрыв вертолёта.',

      'mods.bee.name': 'Пчела (Keeper Bee)',
      'mods.bee.tag': 'Рой ИИ',
      'mods.bee.short': 'Патрульные ИИ-пчёлы замечают движущихся червей, уносят их прямо в небо или взрываются при касании.',
      'mods.bee.detail': 'Запускайте умных пчёл, облетающих рельеф, или заселяйте карту патрульными роями. Когда движущийся червь попадает в радиус обнаружения, пчела пикирует, чтобы унести его вверх или взорваться.',
      'mods.bee.b1': '<strong>Умный поиск пути:</strong> Пчёлы аккуратно огибают пещеры и выступы во время патруля и погони.',
      'mods.bee.b2': '<strong>Рой или пушка:</strong> Работает и как опасность на карте, и как командное оружие со шляпками и шкалой здоровья.',

      'mods.ug.title': 'Более 40 модов сообщества в один клик',
      'mods.ug.lead': 'Все четыре показанных мода (и десятки других вроде Турели, Гравипушки, Удара молнии и Шара для боулинга) уже входят в онлайн-каталог WormBench Modloader.',
      'mods.install.title': 'Как попробовать эти моды прямо сейчас',
      'mods.install.copy': 'Откройте <strong>WormBench Modloader</strong>, нажмите <strong>Check online</strong> на вкладке Профили и кликните <strong>Install all</strong>, чтобы скачать весь каталог за секунды. Хотите сделать свой мод? Откройте <a class="guide-inline-link" href="weapon-editor.html">Руководство по редактору оружия</a>!'
    }
  });
})();
