(function () {
  'use strict';

  window.WB_I18N_PACKS = window.WB_I18N_PACKS || [];
  window.WB_I18N_PACKS.push({
    en: {
      'meta.mods.title': 'Mods Showcase - WormBench for Worms Armageddon',
      'meta.mods.desc': 'Watch live 50 Hz interactive showcases of WormBench community mods for Worms Armageddon 3.8.1, including Saw, Portal Gun, Helicopter, Keeper Bee, Sentry Gun, EMP, Trampoline, Gravity Gun, and Bowling Ball.',

      'mods.title': 'Mods Showcase',
      'mods.ctrl.auto': 'Auto-Cycle Mods',
      'mods.ctrl.next_var': 'Next Variation',
      'mods.ctrl.variation': 'Variation',

      'mods.saw.name': 'Saw',
      'mods.saw.tag': 'Hazard & Weapon',
      'mods.saw.short': 'Spinning invincible blade planted behind the terrain. Slices worms on contact with red sparks and sends them flying.',

      'mods.portal.name': 'Portal Gun',
      'mods.portal.tag': 'Project X Port',
      'mods.portal.short': 'Fires linked Orange and Blue portals onto walls. Worms, crates, and projectiles warp seamlessly through solid terrain.',

      'mods.heli.name': 'Helicopter',
      'mods.heli.tag': 'Utility & Vehicle',
      'mods.heli.short': 'Full-control jetpack helicopter. Cruise freely over the map, then hold Shift to dash at high speed with airflow streaks.',

      'mods.bee.name': 'Keeper Bee',
      'mods.bee.tag': 'AI Swarm',
      'mods.bee.short': 'Patrolling AI bees that lock onto moving worms, kidnapping them straight into the sky or bursting on impact.',

      'mods.sentry.name': 'Sentry Gun',
      'mods.sentry.tag': 'Automated Turret',
      'mods.sentry.short': 'Deployable automated machine-gun turret. Scans its arc, locks onto approaching worms, and unleashes a relentless hail of bullets.',

      'mods.emp.name': 'EMP',
      'mods.emp.tag': 'Tactical Utility',
      'mods.emp.short': 'Triggers an expanding electromagnetic shockwave that shuts down nearby mines, sentry guns, and gadgets so you can stroll right past.',

      'mods.trampoline.name': 'Trampoline',
      'mods.trampoline.tag': 'Physics & Utility',
      'mods.trampoline.short': 'Deployable bouncy trampoline pad. Launches falling worms, missiles, and mines high back into the air across the map.',

      'mods.gravity_gun.name': 'Gravity Gun',
      'mods.gravity_gun.tag': 'Physics & Weapon',
      'mods.gravity_gun.short': 'Zero-point manipulator that pulls in worms, mines, crates, and projectiles, carries them around, and blasts them across the map.',

      'mods.bowling_ball.name': 'Bowling Ball',
      'mods.bowling_ball.tag': 'Physics & Weapon',
      'mods.bowling_ball.short': 'Heavy iron bowling ball that rolls down slopes with real inertia, crushing and knocking worms, mines, and crates right off the terrain.',

      'mods.install.title': 'How to Try These Mods Right Now',
      'mods.install.copy': 'Open the <strong>WormBench Modloader</strong>, click <strong>Check online</strong> on the Profiles tab, and hit <strong>Install all</strong> to download the entire community catalogue in seconds. Want to build your own mod? Check out the <a class="guide-inline-link" href="weapon-editor.html">Weapon Editor Guide</a>!'
    },

    es: {
      'meta.mods.title': 'Vitrina de Mods - WormBench para Worms Armageddon',
      'meta.mods.desc': 'Mira demostraciones interactivas en vivo a 50 Hz de mods comunitarios de WormBench para Worms Armageddon 3.8.1: Sierra, Portal Gun, Helicoptero, Abeja, Torreta, EMP, Trampolin, Pistola de Gravedad y Bola de Bolos.',

      'mods.title': 'Vitrina de Mods',
      'mods.ctrl.auto': 'Rotacion Automatica',
      'mods.ctrl.next_var': 'Siguiente Variacion',
      'mods.ctrl.variation': 'Variacion',

      'mods.saw.name': 'Sierra (Saw)',
      'mods.saw.tag': 'Trampa y Arma',
      'mods.saw.short': 'Hoja giratoria invencible montada detras del terreno. Corta gusanos al contacto con chispas rojas y los lanza volando.',

      'mods.portal.name': 'Portal Gun',
      'mods.portal.tag': 'Port de Project X',
      'mods.portal.short': 'Dispara portales Naranja y Azul conectados en las paredes. Gusanos, cajas y proyectiles atraviesan terreno solido al instante.',

      'mods.heli.name': 'Helicoptero',
      'mods.heli.tag': 'Utilidad y Vehiculo',
      'mods.heli.short': 'Helicoptero pilotable con control total. Vuela libre por el mapa y pulsa Shift para hacer un dash veloz con estelas de aire.',

      'mods.bee.name': 'Abeja (Keeper Bee)',
      'mods.bee.tag': 'Enjambre IA',
      'mods.bee.short': 'Abejas IA patrulleras que detectan gusanos en movimiento, los secuestran hacia el cielo o explotan al contacto.',

      'mods.sentry.name': 'Torreta (Sentry Gun)',
      'mods.sentry.tag': 'Torreta Automatica',
      'mods.sentry.short': 'Torreta ametralladora desplegable. Escanea su arco, fija gusanos que se acercan y desata una rafaga implacable de disparos.',

      'mods.emp.name': 'EMP',
      'mods.emp.tag': 'Utilidad Tactica',
      'mods.emp.short': 'Lanza una onda electromagnetica expansiva que apaga minas, torretas y aparatos cercanos para que puedas pasar sin peligro.',

      'mods.trampoline.name': 'Trampolin',
      'mods.trampoline.tag': 'Fisica y Utilidad',
      'mods.trampoline.short': 'Trampolin elastico desplegable. Rebota gusanos que caen, misiles y minas bien alto de vuelta por el mapa.',

      'mods.gravity_gun.name': 'Pistola de Gravedad',
      'mods.gravity_gun.tag': 'Fisica y Arma',
      'mods.gravity_gun.short': 'Manipulador gravitatorio que atrae gusanos, minas, cajas y proyectiles, los carga contigo y los lanza disparados por el mapa.',

      'mods.bowling_ball.name': 'Bola de Bolos',
      'mods.bowling_ball.tag': 'Fisica y Arma',
      'mods.bowling_ball.short': 'Pesada bola de bolos que rueda cuesta abajo con inercia real, aplastando y empujando gusanos, minas y cajas fuera del terreno.',

      'mods.install.title': 'Como Probar Estos Mods Ahora Mismo',
      'mods.install.copy': 'Abre el <strong>WormBench Modloader</strong>, haz clic en <strong>Check online</strong> en la pestana Perfiles y pulsa <strong>Install all</strong> para descargar todo el catalogo en segundos. Quieres crear tu propio mod? Mira la <a class="guide-inline-link" href="weapon-editor.html">Guia del Editor de Armas</a>!'
    },

    'pt-BR': {
      'meta.mods.title': 'Vitrine de Mods - WormBench para Worms Armageddon',
      'meta.mods.desc': 'Veja demonstracoes interativas ao vivo a 50 Hz de mods da comunidade WormBench para Worms Armageddon 3.8.1: Serra, Portal Gun, Helicoptero, Abelha, Torreta, EMP, Trampolim, Arma de Gravidade e Bola de Boliche.',

      'mods.title': 'Vitrine de Mods',
      'mods.ctrl.auto': 'Alternar Mods',
      'mods.ctrl.next_var': 'Proxima Variacao',
      'mods.ctrl.variation': 'Variacao',

      'mods.saw.name': 'Serra (Saw)',
      'mods.saw.tag': 'Armadilha e Arma',
      'mods.saw.short': 'Lamina giratoria invencivel montada atras do terreno. Fatia minhocas ao contato com faiscas vermelhas e manda voando.',

      'mods.portal.name': 'Portal Gun',
      'mods.portal.tag': 'Port do Project X',
      'mods.portal.short': 'Dispara portais Laranja e Azul ligados nas paredes. Minhocas, caixas e projeteis atravessam o terreno solido na hora.',

      'mods.heli.name': 'Helicoptero',
      'mods.heli.tag': 'Utilidade e Veiculo',
      'mods.heli.short': 'Helicoptero pilotavel com controle total. Voe livre pelo mapa e segure Shift para dar dash em alta velocidade com linhas de vento.',

      'mods.bee.name': 'Abelha (Keeper Bee)',
      'mods.bee.tag': 'Enxame IA',
      'mods.bee.short': 'Abelhas IA patrulheiras que travam em minhocas em movimento, sequestrando-as para o ceu ou explodindo ao encostar.',

      'mods.sentry.name': 'Torreta (Sentry Gun)',
      'mods.sentry.tag': 'Torreta Automatica',
      'mods.sentry.short': 'Torreta metralhadora posicionavel. Vigia o arco, trava em minhocas se aproximando e dispara uma rajada implacavel de balas.',

      'mods.emp.name': 'EMP',
      'mods.emp.tag': 'Utilidade Tatica',
      'mods.emp.short': 'Dispara uma onda eletromagnetica expansiva que desliga minas, torretas e aparelhos proximos para voce passar tranquilo.',

      'mods.trampoline.name': 'Trampolim',
      'mods.trampoline.tag': 'Fisica e Utilidade',
      'mods.trampoline.short': 'Trampolim elastico posicionavel. Rebate minhocas caindo, misseis e minas bem alto de volta pelo mapa.',

      'mods.gravity_gun.name': 'Arma de Gravidade',
      'mods.gravity_gun.tag': 'Fisica e Arma',
      'mods.gravity_gun.short': 'Manipulador gravitacional que puxa minhocas, minas, caixas e projeteis, carrega por ai e arremessa com forca pelo mapa.',

      'mods.bowling_ball.name': 'Bola de Boliche',
      'mods.bowling_ball.tag': 'Fisica e Arma',
      'mods.bowling_ball.short': 'Pesada bola de boliche que rola ladeira abaixo com inercia real, esmagando e jogando minhocas, minas e caixas para fora do terreno.',

      'mods.install.title': 'Como Testar Esses Mods Agora Mesmo',
      'mods.install.copy': 'Abra o <strong>WormBench Modloader</strong>, clique em <strong>Check online</strong> na aba Perfis e aperte <strong>Install all</strong> para baixar todo o catalogo em segundos. Quer criar seu proprio mod? Veja o <a class="guide-inline-link" href="weapon-editor.html">Guia do Editor de Armas</a>!'
    },

    ru: {
      'meta.mods.title': 'Витрина модов - WormBench для Worms Armageddon',
      'meta.mods.desc': 'Смотрите живые интерактивные 50 Гц демонстрации модов сообщества WormBench для Worms Armageddon 3.8.1: Пила, Портальная пушка, Вертолёт, Пчела, Турель, ЭМИ, Батут, Гравипушка и Шар для боулинга.',

      'mods.title': 'Витрина модов',
      'mods.ctrl.auto': 'Автопереключение',
      'mods.ctrl.next_var': 'Другой вариант',
      'mods.ctrl.variation': 'Вариант',

      'mods.saw.name': 'Пила (Saw)',
      'mods.saw.tag': 'Ловушка и оружие',
      'mods.saw.short': 'Неуязвимый вращающийся диск, спрятанный за рельефом. Рубит червей при касании с алыми искрами и отправляет их в полёт.',

      'mods.portal.name': 'Портальная пушка',
      'mods.portal.tag': 'Порт Project X',
      'mods.portal.short': 'Ставит на стенах парные Оранжевый и Синий порталы. Черви, ящики и снаряды мгновенно проходят сквозь сплошной рельеф.',

      'mods.heli.name': 'Вертолёт',
      'mods.heli.tag': 'Транспорт',
      'mods.heli.short': 'Управляемый вертолёт на базе джетпака. Свободно летайте над картой и жмите Shift для скоростного рывка с потоками воздуха.',

      'mods.bee.name': 'Пчела (Keeper Bee)',
      'mods.bee.tag': 'Рой ИИ',
      'mods.bee.short': 'Патрульные ИИ-пчёлы замечают движущихся червей, уносят их прямо в небо или взрываются при касании.',

      'mods.sentry.name': 'Турель (Sentry Gun)',
      'mods.sentry.tag': 'Автотурель',
      'mods.sentry.short': 'Устанавливаемая пулемётная турель. Сканирует сектор, наводится на приближающихся червей и поливает их градом пуль.',

      'mods.emp.name': 'ЭМИ (EMP)',
      'mods.emp.tag': 'Тактическая утилита',
      'mods.emp.short': 'Выпускает расширяющуюся электромагнитную волну, отключающую мины, турели и гаджеты, чтобы вы спокойно прошли мимо.',

      'mods.trampoline.name': 'Батут (Trampoline)',
      'mods.trampoline.tag': 'Физика и утилита',
      'mods.trampoline.short': 'Пружинящий батут, который подбрасывает падающих червей, ракеты и мины высоко обратно в воздух через всю карту.',

      'mods.gravity_gun.name': 'Гравипушка',
      'mods.gravity_gun.tag': 'Физика и оружие',
      'mods.gravity_gun.short': 'Гравитационный манипулятор притягивает червей, мины, ящики и снаряды, носит их перед собой и выстреливает через всю карту.',

      'mods.bowling_ball.name': 'Шар для боулинга',
      'mods.bowling_ball.tag': 'Физика и оружие',
      'mods.bowling_ball.short': 'Тяжёлый шар для боулинга катится вниз по склону с реальной инерцией, сбивая и сталкивая червей, мины и ящики с острова.',

      'mods.install.title': 'Как попробовать эти моды прямо сейчас',
      'mods.install.copy': 'Откройте <strong>WormBench Modloader</strong>, нажмите <strong>Check online</strong> на вкладке Профили и кликните <strong>Install all</strong>, чтобы скачать весь каталог за секунды. Хотите сделать свой мод? Откройте <a class="guide-inline-link" href="weapon-editor.html">Руководство по редактору оружия</a>!'
    }
  });
})();
