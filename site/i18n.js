(function () {
  'use strict';

  var STORAGE_KEY = 'wb_site_lang';
  var SUPPORTED = ['en', 'es', 'pt-BR', 'ru'];

  /* Shared translations: Navigation, Footer, Home (index.html), Getting Started (getting-started.html) */
  var BASE = {
    en: {
      'meta.home.title': 'WormBench - Play Worms Armageddon with Mods!',
      'meta.home.desc': 'A mod loader and Lua API to make and play Worms Armageddon 3.8.1 mods, custom weapons, add-ons, and profiles.',
      'meta.gs.title': 'Getting Started - WormBench for Worms Armageddon',
      'meta.gs.desc': 'Install WormBench (wkLua.dll) for Worms Armageddon 3.8.1 and learn how to use the Modloader, Profiles, Mods Config, Weapon Panel, and WSC Scheme Editor.',
      'meta.we.title': 'Weapon Editor - WormBench Sol Tutorial',
      'meta.we.desc': 'Beginner-friendly step-by-step guide to WormBench Sol Weapon Studio: tour the screen, test weapons live on the 50 Hz stage, build your first custom weapon, add art and FX, and export a ready-to-play mod.',
      'meta.me.title': 'Map Editor - WormBench Map Studio',
      'meta.me.desc': 'Place hazards, objects, zones, and rules directly inside a PNG map using WormBench Map Studio (Windows, macOS, Linux).',

      /* Navigation */
      'nav.home': 'Home',
      'nav.gs': 'Getting Started',
      'nav.mods': 'Mods',
      'nav.we': 'Weapon Editor',
      'nav.me': 'Map Editor',
      'nav.wiki': 'Wiki',
      'nav.docs': 'Documentation',
      'nav.github': 'GitHub',
      'nav.lang_label': 'Language',
      'nav.soon_mods': 'Mods browser tab is coming soon!',

      /* Footer */
      'footer.wiki_node': 'Explore the Worms2D Wiki',
      'footer.gs_node': 'Install WormBench (Getting Started)',
      'footer.docs_node': 'Read the Lua API Documentation',
      'footer.cta': 'Get WormBench Now on GitHub',
      'footer.releases': 'Releases',
      'footer.copyright': 'WormBench Contributors &bull; Requires Worms Armageddon 3.8.1 (Windows 7+, Wine, Winlator)',
      'footer.disclaimer': 'WormBench is an independent, unofficial community project and is not affiliated with, endorsed by, or associated with Team17 Digital Ltd. Worms&trade; and Worms Armageddon&trade; are trademarks of Team17 Digital Ltd.',

      /* Home (index.html) */
      'home.watch': 'Watch WormBench in Action',
      'home.slogan': 'A mod loader &amp; Lua API to make and play Worms Armageddon mods',
      'home.stat.platforms': 'Platforms',
      'home.stat.os': 'Operating systems',
      'home.stat.wa': 'W:A Version',
      'home.stat.mods': 'Mods',
      'home.cta': 'Download now',

      /* Map Editor (map-editor.html) */
      'me.title': 'Map Editor',
      'me.subtitle': 'Place objects, hazards, zones, and rules straight inside a PNG map with WormBench Map Studio.',
      'me.cta.dl': 'Download (Win / Mac / Linux)',
      'me.guide.title': 'How to Use It',
      'me.s1': '<strong>Pick your mods folder:</strong> Click <code>Mods:</code> at the bottom-left and point it at <code>Worms Armageddon/WormBench/Mods</code> so placeable objects load into the left sidebar.',
      'me.s2': '<strong>Open a PNG map:</strong> Hit <strong>Open map...</strong> to load your map. Any objects already on it appear on the canvas and in the right-hand list.',
      'me.s3': '<strong>Place and tweak objects:</strong> Pick an object on the left, click on the map to place it, and edit its coordinates or settings on the right. Use <strong>Game look</strong>, <strong>Fit</strong>, <strong>1:1</strong>, and <strong>Undo / Redo</strong> as you go.',
      'me.s4': '<strong>Save and launch:</strong> Click <strong>Save</strong> (or <strong>Save as...</strong>). Objects are stored inside the PNG itself, so loading it in W:A with WormBench enabled spawns them automatically.',
      'me.tip': '<strong>Repainting later?</strong> If your image editor strips the embedded layer when saving, use <strong>Replace picture...</strong> to swap the artwork in, or <strong>Attach layer...</strong> with the <code>.layer.zip</code> saved beside the map.',

      /* Getting Started (getting-started.html) */
      'gs.title': 'Getting Started',
      'gs.subtitle': 'Install <code>wkLua.dll</code> in three quick steps and start playing modded Worms Armageddon 3.8.1.',
      'gs.step1.h': 'Download <code>wkLua.dll</code>',
      'gs.step1.p': 'Grab the latest <code>wkLua.zip</code> from <a href="https://github.com/EdLud/WormBench/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a> and extract <code>wkLua.dll</code>.',
      'gs.step2.h': 'Drop beside <code>WA.exe</code>',
      'gs.step2.p': 'Place <code>wkLua.dll</code> directly inside your Worms Armageddon 3.8.1 folder.',
      'gs.step2.note': 'If this is your first WormKit mod, open W:A and go to <strong>Options &rarr; Advanced &rarr; Load WormKit modules</strong> to turn it on.',
      'gs.step3.h': 'Launch the game',
      'gs.step3.p': 'Start W:A normally. The <strong>WormBench Modloader</strong> window opens alongside the game and creates a <code>WormBench/</code> folder for your mods and profiles.',
      'gs.step1.cta': 'Download wkLua.zip',
      'gs.cav.incompat.label': 'Remove (incompatible)',
      'gs.cav.incompat.note': 'WormBench already includes Fog of War, Zoom, and PX ports.',
      'gs.cav.compat.label': 'Works alongside WormBench',
      'gs.mm.badge': 'Main Menu',
      'gs.mm.title': 'Playing Fullscreen? Open the GUI Anytime',
      'gs.mm.desc': 'Click the <strong>WormBench</strong> button in the top-left corner of Worms Armageddon\'s main menu to open or bring up the Modloader window without Alt-Tabbing.',
      'gs.mm.alt': 'Worms Armageddon main menu showing the WormBench button in the top-left corner',

      'gs.cav.title': 'Before You Play: Important Notes',
      'gs.cav.1.tag': 'Renderer',
      'gs.cav.1.p': 'Enable <strong>Direct3D 9 (shader)</strong> in <strong>W:A Options &rarr; Advanced</strong>. WormBench draws its truecolor sprites and maps on the GPU, so other renderers aren\'t supported.',
      'gs.cav.2.tag': 'WormKit Modules',
      'gs.cav.2.p': '<strong>Incompatible:</strong> remove <code>wkPX.dll</code>, <code>wkFOW.dll</code>, <code>wkJellyWorm.dll</code>, <code>wkMapZoom.dll</code>, <code>wkVista.dll</code>, and <code>wkRealTime.dll</code> (WormBench already includes Fog of War, Zoom, and PX ports).<br><strong>Compatible:</strong> popular modules like <code>wkRemapKeys.dll</code>, <code>wkTerrainSync.dll</code>, <code>wkTrackMeBetter.dll</code>, and <code>wkSuperFrontend.dll</code> work alongside WormBench.',
      'gs.cav.3.tag': 'Vanilla &amp; Online',
      'gs.cav.3.p': 'Uncheck <strong>WormBench enabled</strong> (and restart W:A) whenever you want to play vanilla matches. Online play requires every player in the lobby to run the same <code>wkLua.dll</code> build.',
      'gs.cav.4.tag': 'Requirements',
      'gs.cav.4.p': 'Works with <strong>Worms Armageddon 3.8.1</strong> on Windows 7 SP1+, macOS/Linux via Wine or CrossOver, and Android via Winlator.',
      'gs.scroll': 'Modloader Walkthrough',

      'gs.ug.title': 'Using the Modloader',
      'gs.ug.lead': 'When you launch W:A, the Modloader window opens beside it. Installing mods, picking a profile, building your weapon panel, and editing <code>.wsc</code> rules all happen right here.',

      'gs.t1.badge': 'Tab 1',
      'gs.t1.title': 'Profiles: Pick One and Play',
      'gs.t1.desc': 'A <strong>Profile</strong> bundles your active mods, weapon panel, and <code>.wsc</code> scheme into one ready-to-play preset.',
      'gs.mode.dark': 'Dark Mode',
      'gs.mode.light': 'Light Mode',
      'gs.t1.p1': '<strong>First-time download:</strong> Click <strong>Check online</strong> (top-right) and then <strong>Install all</strong> (or <strong>Auto-update all</strong>) to grab the entire community catalogue of mods and ready-made profiles in one click.',
      'gs.t1.p2': '<strong>Instant play:</strong> Simply click any profile card (like <em>Highlander Orange</em>, <em>Holy War</em>, or <em>Full Wormforage</em>) and start a match, either offline or as the online host. No extra setup required.',
      'gs.t1.p3': '<strong>Create your own:</strong> Click <strong>New</strong> or <strong>Save as...</strong> to save your custom setup as a shareable <code>WormBench/Profiles/&lt;name&gt;.toml</code> file.',
      'gs.t1.p4': '<strong>Global controls (top-right):</strong> Toggle <strong>Dark / Light Mode</strong>, adjust window <strong>Size</strong>, toggle <strong>GPU drawing</strong>, or uncheck <strong>WormBench enabled</strong> whenever you want to return to vanilla W:A.',

      'gs.t2.badge': 'Tab 2',
      'gs.t2.title': 'Mods Config: Toggle &amp; Tune Add-ons',
      'gs.t2.desc': 'Installing a mod doesn\'t change the game until your profile turns on its add-ons or uses its weapons.',
      'gs.t2.p1': '<strong>Configure add-ons:</strong> Click the <strong>gear icon</strong> on any mod card (such as <em>Core utilities</em>, <em>Project X ports</em>, or <em>Weather</em>) to enable and tweak add-ons like Live HP, Fog of War, damage numbers, weather, or custom rulesets.',
      'gs.t2.p2': '<strong>Manage your folder:</strong> Use <strong>Display all mods</strong> to browse every installed bundle, <strong>Refresh</strong> after adding files by hand, or <strong>Open Mods folder</strong> to jump straight to <code>WormBench/Mods/</code>.',

      'gs.t3.badge': 'Tab 3',
      'gs.t3.title': 'Weapon Panel: 130 Freely Assignable Slots',
      'gs.t3.desc': 'Mix stock and custom weapons anywhere across <code>F1</code>&ndash;<code>F12</code> and <code>Util</code>. The panel has two modes:',
      'gs.t3.cap1': '<strong>Mode 1: Available weapons</strong> (drag &amp; drop weapons onto the panel)',
      'gs.t3.cap2': '<strong>Mode 2: Weapon settings</strong> (click any slotted weapon to tune its stats)',
      'gs.t3.p1': '<strong>Drag &amp; arrange:</strong> In <strong>Available weapons</strong> mode, drag any weapon onto the grid, swap slots, or drag a weapon off to remove it. Filter by mod in the bottom-left list or search by name.',
      'gs.t3.p2': '<strong>Quick presets:</strong> Use <strong>Set to Intermediate</strong> to start from the classic stock loadout, or <strong>Clear panel</strong> to build a scheme from scratch.',
      'gs.t3.p3': '<strong>Per-weapon tuning:</strong> Click any weapon on the left grid to open <strong>Weapon settings</strong>, where you can adjust starting ammo, turn delay, crate chance, crate type, shots per use, and more.',

      'gs.t4.badge': 'Tab 4',
      'gs.t4.title': 'Scheme (.WSC): Managed by the Modloader',
      'gs.t4.desc': 'While WormBench is enabled, W:A\'s built-in scheme editor is hidden, and all scheme rules live right here instead.',
      'gs.t4.p1': '<strong>One place for all rules:</strong> Turn &amp; Round timers, Worms, Crates, Physics &amp; Wind, Rope, Glitches, RubberWorm, and Extended Rules are organized into clean category tabs (with a live search bar) and saved straight into your Profile.',
      'gs.t4.p2': '<strong>Bring your old schemes:</strong> Click <strong>Import .WSC...</strong> (top-right) to load any classic Worms Armageddon scheme file in one click.',
      'gs.nav.prev': 'Previous slide',
      'gs.nav.next': 'Next slide',
      'gs.tab.1': '1. Main Menu',
      'gs.tab.2': '2. Profiles',
      'gs.tab.3': '3. Mods Config',
      'gs.tab.4': '4. Weapon Panel',
      'gs.tab.5': '5. Scheme (.WSC)',
      'gs.t3.mode1': 'Available Weapons',
      'gs.t3.mode2': 'Weapon Settings'
    },

    es: {
      'meta.home.title': 'WormBench - Juega Worms Armageddon con Mods!',
      'meta.home.desc': 'Un cargador de mods y API Lua para crear y jugar mods de Worms Armageddon 3.8.1, armas personalizadas, complementos y perfiles.',
      'meta.gs.title': 'Primeros Pasos - WormBench para Worms Armageddon',
      'meta.gs.desc': 'Instala WormBench (wkLua.dll) en Worms Armageddon 3.8.1 y aprende a usar el Modloader, Perfiles, Configuracion de Mods, Panel de Armas y Editor de Esquemas WSC.',
      'meta.we.title': 'Editor de Armas - Tutorial de WormBench Sol',
      'meta.we.desc': 'Guia paso a paso para principiantes de WormBench Sol Weapon Studio: recorre la pantalla, prueba disparos en el escenario en vivo a 50 Hz, crea tu primera arma, agrega arte y efectos, y exporta tu mod.',
      'meta.me.title': 'Editor de Mapas - WormBench Map Studio',
      'meta.me.desc': 'Coloca trampas, objetos, zonas y reglas directamente dentro de un mapa PNG con WormBench Map Studio (Windows, macOS, Linux).',

      'nav.home': 'Inicio',
      'nav.gs': 'Primeros Pasos',
      'nav.mods': 'Mods',
      'nav.we': 'Editor de Armas',
      'nav.me': 'Editor de Mapas',
      'nav.wiki': 'Wiki',
      'nav.docs': 'Documentacion',
      'nav.github': 'GitHub',
      'nav.lang_label': 'Idioma',
      'nav.soon_mods': 'El explorador de mods llegara pronto!',

      'footer.wiki_node': 'Explorar la Wiki de Worms2D',
      'footer.gs_node': 'Instalar WormBench (Primeros Pasos)',
      'footer.docs_node': 'Leer la Documentacion de la API Lua',
      'footer.cta': 'Descargar WormBench en GitHub',
      'footer.releases': 'Versiones',
      'footer.copyright': 'Colaboradores de WormBench &bull; Requiere Worms Armageddon 3.8.1 (Windows 7+, Wine, Winlator)',
      'footer.disclaimer': 'WormBench es un proyecto comunitario independiente y no oficial, y no esta afiliado, respaldado ni asociado con Team17 Digital Ltd. Worms&trade; y Worms Armageddon&trade; son marcas registradas de Team17 Digital Ltd.',

      'home.watch': 'Ver WormBench en Accion',
      'home.slogan': 'Un cargador de mods y API Lua para crear y jugar mods de Worms Armageddon',
      'home.stat.platforms': 'Plataformas',
      'home.stat.os': 'Sistemas operativos',
      'home.stat.wa': 'Version W:A',
      'home.stat.mods': 'Mods',
      'home.cta': 'Descargar ahora',

      'gs.title': 'Primeros Pasos',
      'gs.subtitle': 'Instala <code>wkLua.dll</code> en tres pasos rapidos y empieza a jugar Worms Armageddon 3.8.1 con mods.',
      'gs.step1.h': 'Descarga <code>wkLua.dll</code>',
      'gs.step1.p': 'Baja el ultimo <code>wkLua.zip</code> desde <a href="https://github.com/EdLud/WormBench/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a> y extrae <code>wkLua.dll</code>.',
      'gs.step2.h': 'Colocalo junto a <code>WA.exe</code>',
      'gs.step2.p': 'Pega <code>wkLua.dll</code> directo en tu carpeta de Worms Armageddon 3.8.1.',
      'gs.step2.note': 'Si es tu primer modulo WormKit, abre W:A y activa <strong>Options &rarr; Advanced &rarr; Load WormKit modules</strong>.',
      'gs.step3.h': 'Abre el juego',
      'gs.step3.p': 'Inicia W:A normalmente. La ventana del <strong>WormBench Modloader</strong> se abre junto al juego y crea una carpeta <code>WormBench/</code> para tus mods y perfiles.',
      'gs.step1.cta': 'Descargar wkLua.zip',
      'gs.cav.incompat.label': 'Quitar (incompatibles)',
      'gs.cav.incompat.note': 'WormBench ya incluye niebla de guerra, zoom y ports de PX.',
      'gs.cav.compat.label': 'Funcionan junto con WormBench',
      'gs.mm.badge': 'Menu Principal',
      'gs.mm.title': 'Juegas en Pantalla Completa? Abre la GUI Cuando Quieras',
      'gs.mm.desc': 'Haz clic en el boton <strong>WormBench</strong> arriba a la izquierda del menu principal de Worms Armageddon para abrir o enfocar el Modloader sin usar Alt-Tab.',
      'gs.mm.alt': 'Menu principal de Worms Armageddon mostrando el boton de WormBench arriba a la izquierda',

      'gs.cav.title': 'Antes de Jugar: Notas Importantes',
      'gs.cav.1.tag': 'Renderizador',
      'gs.cav.1.p': 'Activa <strong>Direct3D 9 (shader)</strong> en <strong>W:A Options &rarr; Advanced</strong>. WormBench dibuja sus sprites y mapas en color real usando la GPU, asi que otros renderizadores no son compatibles.',
      'gs.cav.2.tag': 'Modulos WormKit',
      'gs.cav.2.p': '<strong>Incompatibles:</strong> quita <code>wkPX.dll</code>, <code>wkFOW.dll</code>, <code>wkJellyWorm.dll</code>, <code>wkMapZoom.dll</code>, <code>wkVista.dll</code> y <code>wkRealTime.dll</code> (WormBench ya incluye niebla de guerra, zoom y ports de PX).<br><strong>Compatibles:</strong> modulos populares como <code>wkRemapKeys.dll</code>, <code>wkTerrainSync.dll</code>, <code>wkTrackMeBetter.dll</code> y <code>wkSuperFrontend.dll</code> funcionan junto con WormBench.',
      'gs.cav.3.tag': 'Vanilla y Online',
      'gs.cav.3.p': 'Desmarca <strong>WormBench enabled</strong> (y reinicia W:A) cuando quieras jugar partidas vanilla. Para jugar online, todos en la sala deben usar la misma version de <code>wkLua.dll</code>.',
      'gs.cav.4.tag': 'Requisitos',
      'gs.cav.4.p': 'Funciona con <strong>Worms Armageddon 3.8.1</strong> en Windows 7 SP1+, macOS/Linux mediante Wine o CrossOver, y Android mediante Winlator.',
      'gs.scroll': 'Recorrido del Modloader',

      'gs.ug.title': 'Como Usar el Modloader',
      'gs.ug.lead': 'Al abrir W:A, la ventana del Modloader aparece al lado. Instalar mods, elegir un perfil, armar el panel de armas y editar reglas <code>.wsc</code> sucede todo aqui.',

      'gs.t1.badge': 'Pestana 1',
      'gs.t1.title': 'Perfiles: Elige Uno y Juega',
      'gs.t1.desc': 'Un <strong>Perfil</strong> agrupa tus mods activos, tu panel de armas y tu esquema <code>.wsc</code> en un paquete listo para jugar.',
      'gs.mode.dark': 'Modo Oscuro',
      'gs.mode.light': 'Modo Claro',
      'gs.t1.p1': '<strong>Primera descarga:</strong> Haz clic en <strong>Check online</strong> (arriba a la derecha) y luego en <strong>Install all</strong> (o <strong>Auto-update all</strong>) para bajar todo el catalogo comunitario de mods y perfiles listos en un clic.',
      'gs.t1.p2': '<strong>Juego instantaneo:</strong> Solo haz clic en cualquier tarjeta de perfil (como <em>Highlander Orange</em>, <em>Holy War</em> o <em>Full Wormforage</em>) y empieza la partida, offline o como host online. Sin configuracion extra.',
      'gs.t1.p3': '<strong>Crea el tuyo:</strong> Usa <strong>New</strong> o <strong>Save as...</strong> para guardar tu combinacion como un archivo compartible <code>WormBench/Profiles/&lt;nombre&gt;.toml</code>.',
      'gs.t1.p4': '<strong>Controles globales (arriba a la derecha):</strong> Cambia entre <strong>Modo Oscuro / Claro</strong>, ajusta el <strong>Tamano</strong> de ventana, activa o desactiva el <strong>dibujo por GPU</strong> o desmarca <strong>WormBench enabled</strong> para volver a W:A original.',

      'gs.t2.badge': 'Pestana 2',
      'gs.t2.title': 'Mods Config: Activa y Ajusta Complementos',
      'gs.t2.desc': 'Instalar un mod no cambia el juego hasta que tu perfil activa sus complementos o usa sus armas.',
      'gs.t2.p1': '<strong>Configurar complementos:</strong> Haz clic en el <strong>icono de engranaje</strong> de cualquier mod (como <em>Core utilities</em>, <em>Project X ports</em> o <em>Weather</em>) para activar y ajustar extras como vida en vivo, niebla de guerra, numeros de dano, clima o reglas especiales.',
      'gs.t2.p2': '<strong>Administrar tu carpeta:</strong> Usa <strong>Display all mods</strong> para ver cada paquete instalado, <strong>Refresh</strong> luego de copiar archivos a mano, o <strong>Open Mods folder</strong> para abrir directo <code>WormBench/Mods/</code>.',

      'gs.t3.badge': 'Pestana 3',
      'gs.t3.title': 'Panel de Armas: 130 Casillas Libres',
      'gs.t3.desc': 'Combina armas originales y personalizadas donde quieras entre <code>F1</code>&ndash;<code>F12</code> y <code>Util</code>. El panel tiene dos modos:',
      'gs.t3.cap1': '<strong>Modo 1: Armas disponibles</strong> (arrastra y suelta armas sobre el panel)',
      'gs.t3.cap2': '<strong>Modo 2: Ajustes de arma</strong> (haz clic en cualquier arma colocada para editar sus datos)',
      'gs.t3.p1': '<strong>Arrastrar y ordenar:</strong> En el modo <strong>Available weapons</strong>, arrastra cualquier arma a la grilla, intercambia casillas o arrastrala afuera para quitarla. Filtra por mod abajo a la izquierda o busca por nombre.',
      'gs.t3.p2': '<strong>Atajos rapidos:</strong> Usa <strong>Set to Intermediate</strong> para partir del arsenal clasico, o <strong>Clear panel</strong> para armar un esquema desde cero.',
      'gs.t3.p3': '<strong>Ajuste por arma:</strong> Haz clic en cualquier arma de la grilla izquierda para abrir <strong>Weapon settings</strong> y cambiar municion inicial, retraso de turno, probabilidad de caja, tipo de caja, disparos por uso y mas.',

      'gs.t4.badge': 'Pestana 4',
      'gs.t4.title': 'Esquema (.WSC): Gestionado por el Modloader',
      'gs.t4.desc': 'Mientras WormBench esta activo, el editor de esquemas original de W:A se oculta y todas las reglas viven aqui.',
      'gs.t4.p1': '<strong>Todo en un solo lugar:</strong> Tiempos de turno y ronda, gusanos, cajas, fisica y viento, cuerda, glitches, RubberWorm y reglas extendidas se ordenan en pestanas claras (con buscador en vivo) y se guardan directo en tu Perfil.',
      'gs.t4.p2': '<strong>Trae tus esquemas viejos:</strong> Haz clic en <strong>Import .WSC...</strong> (arriba a la derecha) para cargar cualquier archivo de esquema clasico de Worms Armageddon en un clic.',
      'gs.nav.prev': 'Diapositiva anterior',
      'gs.nav.next': 'Diapositiva siguiente',
      'gs.tab.1': '1. Menu Principal',
      'gs.tab.2': '2. Perfiles',
      'gs.tab.3': '3. Mods',
      'gs.tab.4': '4. Panel de Armas',
      'gs.tab.5': '5. Esquema (.WSC)',
      'gs.t3.mode1': 'Armas Disponibles',
      'gs.t3.mode2': 'Ajustes de Arma'
    },

    'pt-BR': {
      'meta.home.title': 'WormBench - Jogue Worms Armageddon com Mods!',
      'meta.home.desc': 'Um carregador de mods e API Lua para criar e jogar mods de Worms Armageddon 3.8.1, armas personalizadas, complementos e perfis.',
      'meta.gs.title': 'Primeiros Passos - WormBench para Worms Armageddon',
      'meta.gs.desc': 'Instale o WormBench (wkLua.dll) no Worms Armageddon 3.8.1 e aprenda a usar o Modloader, Perfis, Configuracao de Mods, Painel de Armas e Editor de Esquemas WSC.',
      'meta.we.title': 'Editor de Armas - Tutorial do WormBench Sol',
      'meta.we.desc': 'Guia passo a passo para iniciantes no WormBench Sol Weapon Studio: conheca a tela, teste disparos no palco ao vivo a 50 Hz, crie sua primeira arma, adicione sprites e efeitos e exporte seu mod.',
      'meta.me.title': 'Editor de Mapas - WormBench Map Studio',
      'meta.me.desc': 'Coloque armadilhas, objetos, zonas e regras diretamente dentro de um mapa PNG com o WormBench Map Studio (Windows, macOS, Linux).',

      'nav.home': 'Inicio',
      'nav.gs': 'Primeiros Passos',
      'nav.mods': 'Mods',
      'nav.we': 'Editor de Armas',
      'nav.me': 'Editor de Mapas',
      'nav.wiki': 'Wiki',
      'nav.docs': 'Documentacao',
      'nav.github': 'GitHub',
      'nav.lang_label': 'Idioma',
      'nav.soon_mods': 'A aba de mods chega em breve!',

      'footer.wiki_node': 'Explorar a Wiki Worms2D',
      'footer.gs_node': 'Instalar o WormBench (Primeiros Passos)',
      'footer.docs_node': 'Ler a Documentacao da API Lua',
      'footer.cta': 'Baixar WormBench no GitHub',
      'footer.releases': 'Lancamentos',
      'footer.copyright': 'Colaboradores do WormBench &bull; Requer Worms Armageddon 3.8.1 (Windows 7+, Wine, Winlator)',
      'footer.disclaimer': 'WormBench e um projeto independente e nao oficial da comunidade, sem afiliacao, apoio ou vinculo com a Team17 Digital Ltd. Worms&trade; e Worms Armageddon&trade; sao marcas registradas da Team17 Digital Ltd.',

      'home.watch': 'Ver o WormBench em Acao',
      'home.slogan': 'Um carregador de mods e API Lua para criar e jogar mods de Worms Armageddon',
      'home.stat.platforms': 'Plataformas',
      'home.stat.os': 'Sistemas operacionais',
      'home.stat.wa': 'Versao W:A',
      'home.stat.mods': 'Mods',
      'home.cta': 'Baixar agora',

      'gs.title': 'Primeiros Passos',
      'gs.subtitle': 'Instale o <code>wkLua.dll</code> em tres passos rapidos e comece a jogar Worms Armageddon 3.8.1 com mods.',
      'gs.step1.h': 'Baixe o <code>wkLua.dll</code>',
      'gs.step1.p': 'Pegue o <code>wkLua.zip</code> mais recente no <a href="https://github.com/EdLud/WormBench/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a> e extraia o <code>wkLua.dll</code>.',
      'gs.step2.h': 'Coloque ao lado do <code>WA.exe</code>',
      'gs.step2.p': 'Coloque o <code>wkLua.dll</code> diretamente na pasta do seu Worms Armageddon 3.8.1.',
      'gs.step2.note': 'Se for seu primeiro modulo WormKit, abra o W:A e ative <strong>Options &rarr; Advanced &rarr; Load WormKit modules</strong>.',
      'gs.step3.h': 'Inicie o jogo',
      'gs.step3.p': 'Abra o W:A normalmente. A janela do <strong>WormBench Modloader</strong> abre junto com o jogo e cria a pasta <code>WormBench/</code> para seus mods e perfis.',
      'gs.step1.cta': 'Baixar wkLua.zip',
      'gs.cav.incompat.label': 'Remover (incompativeis)',
      'gs.cav.incompat.note': 'O WormBench ja inclui neblina de guerra, zoom e ports do PX.',
      'gs.cav.compat.label': 'Funcionam junto com o WormBench',
      'gs.mm.badge': 'Menu Principal',
      'gs.mm.title': 'Joga em Tela Cheia? Abra a GUI Quando Quiser',
      'gs.mm.desc': 'Clique no botao <strong>WormBench</strong> no canto superior esquerdo do menu principal do Worms Armageddon para abrir ou trazer o Modloader sem dar Alt-Tab.',
      'gs.mm.alt': 'Menu principal do Worms Armageddon mostrando o botao do WormBench no canto superior esquerdo',

      'gs.cav.title': 'Antes de Jogar: Notas Importantes',
      'gs.cav.1.tag': 'Renderizador',
      'gs.cav.1.p': 'Ative <strong>Direct3D 9 (shader)</strong> em <strong>W:A Options &rarr; Advanced</strong>. O WormBench desenha sprites e mapas em cores reais pela GPU, entao outros renderizadores nao sao suportados.',
      'gs.cav.2.tag': 'Modulos WormKit',
      'gs.cav.2.p': '<strong>Incompativeis:</strong> remova <code>wkPX.dll</code>, <code>wkFOW.dll</code>, <code>wkJellyWorm.dll</code>, <code>wkMapZoom.dll</code>, <code>wkVista.dll</code> e <code>wkRealTime.dll</code> (o WormBench ja inclui neblina de guerra, zoom e ports do PX).<br><strong>Compativeis:</strong> modulos populares como <code>wkRemapKeys.dll</code>, <code>wkTerrainSync.dll</code>, <code>wkTrackMeBetter.dll</code> e <code>wkSuperFrontend.dll</code> funcionam junto com o WormBench.',
      'gs.cav.3.tag': 'Original e Online',
      'gs.cav.3.p': 'Desmarque <strong>WormBench enabled</strong> (e reinicie o W:A) sempre que quiser jogar partidas originais. No modo online, todos na sala precisam usar a mesma versao do <code>wkLua.dll</code>.',
      'gs.cav.4.tag': 'Requisitos',
      'gs.cav.4.p': 'Funciona com <strong>Worms Armageddon 3.8.1</strong> no Windows 7 SP1+, macOS/Linux via Wine ou CrossOver, e Android via Winlator.',
      'gs.scroll': 'Tour pelo Modloader',

      'gs.ug.title': 'Usando o Modloader',
      'gs.ug.lead': 'Quando voce abre o W:A, a janela do Modloader aparece ao lado. Instalar mods, escolher um perfil, montar o painel de armas e editar regras <code>.wsc</code> acontece tudo aqui.',

      'gs.t1.badge': 'Aba 1',
      'gs.t1.title': 'Perfis: Escolha Um e Jogue',
      'gs.t1.desc': 'Um <strong>Perfil</strong> reune seus mods ativos, painel de armas e esquema <code>.wsc</code> em um conjunto pronto para jogar.',
      'gs.mode.dark': 'Modo Escuro',
      'gs.mode.light': 'Modo Claro',
      'gs.t1.p1': '<strong>Primeiro download:</strong> Clique em <strong>Check online</strong> (canto superior direito) e depois em <strong>Install all</strong> (ou <strong>Auto-update all</strong>) para baixar todo o catalogo da comunidade de mods e perfis prontos em um clique.',
      'gs.t1.p2': '<strong>Jogar na hora:</strong> Basta clicar em qualquer cartao de perfil (como <em>Highlander Orange</em>, <em>Holy War</em> ou <em>Full Wormforage</em>) e iniciar uma partida offline ou como host online. Sem configuracao extra.',
      'gs.t1.p3': '<strong>Crie o seu:</strong> Clique em <strong>New</strong> ou <strong>Save as...</strong> para salvar sua configuracao como um arquivo compartilhavel <code>WormBench/Profiles/&lt;nome&gt;.toml</code>.',
      'gs.t1.p4': '<strong>Controles globais (topo direito):</strong> Alterne entre <strong>Modo Escuro / Claro</strong>, ajuste o <strong>Tamanho</strong> da janela, ligue ou desligue o <strong>desenho por GPU</strong> ou desmarque <strong>WormBench enabled</strong> para voltar ao W:A padrao.',

      'gs.t2.badge': 'Aba 2',
      'gs.t2.title': 'Mods Config: Ative e Ajuste Add-ons',
      'gs.t2.desc': 'Instalar um mod nao altera o jogo ate que o seu perfil ative os add-ons ou use as armas dele.',
      'gs.t2.p1': '<strong>Configurar add-ons:</strong> Clique no <strong>icone de engrenagem</strong> em qualquer mod (como <em>Core utilities</em>, <em>Project X ports</em> ou <em>Weather</em>) para ativar e ajustar recursos como HP ao vivo, neblina de guerra, numeros de dano, clima ou regras personalizadas.',
      'gs.t2.p2': '<strong>Gerenciar sua pasta:</strong> Use <strong>Display all mods</strong> para ver todos os pacotes instalados, <strong>Refresh</strong> apos copiar arquivos manualmente, ou <strong>Open Mods folder</strong> para abrir direto <code>WormBench/Mods/</code>.',

      'gs.t3.badge': 'Aba 3',
      'gs.t3.title': 'Painel de Armas: 130 Espacos Livres',
      'gs.t3.desc': 'Misture armas originais e personalizadas onde quiser entre <code>F1</code>&ndash;<code>F12</code> e <code>Util</code>. O painel tem dois modos:',
      'gs.t3.cap1': '<strong>Modo 1: Armas disponiveis</strong> (arraste e solte armas no painel)',
      'gs.t3.cap2': '<strong>Modo 2: Ajustes da arma</strong> (clique em qualquer arma no painel para editar seus atributos)',
      'gs.t3.p1': '<strong>Arrastar e organizar:</strong> No modo <strong>Available weapons</strong>, arraste qualquer arma para a grade, troque posicoes ou arraste para fora para remover. Filtre por mod na lista inferior esquerda ou pesquise pelo nome.',
      'gs.t3.p2': '<strong>Atalhos rapidos:</strong> Use <strong>Set to Intermediate</strong> para comecar pelo arsenal classico, ou <strong>Clear panel</strong> para montar um esquema do zero.',
      'gs.t3.p3': '<strong>Ajuste individual:</strong> Clique em qualquer arma na grade da esquerda para abrir <strong>Weapon settings</strong> e ajustar municao inicial, atraso de turno, chance de caixa, tipo de caixa, disparos por uso e muito mais.',

      'gs.t4.badge': 'Aba 4',
      'gs.t4.title': 'Esquema (.WSC): Controlado pelo Modloader',
      'gs.t4.desc': 'Enquanto o WormBench estiver ativo, o editor de esquemas nativo do W:A fica oculto e todas as regras ficam reunidas aqui.',
      'gs.t4.p1': '<strong>Tudo em um so lugar:</strong> Tempos de turno e rodada, minhocas, caixas, fisica e vento, corda, glitches, RubberWorm e regras estendidas ficam organizados em abas limpas (com busca em tempo real) e salvos direto no seu Perfil.',
      'gs.t4.p2': '<strong>Traga seus esquemas antigos:</strong> Clique em <strong>Import .WSC...</strong> (canto superior direito) para carregar qualquer arquivo de esquema classico do Worms Armageddon com um clique.',
      'gs.nav.prev': 'Slide anterior',
      'gs.nav.next': 'Proximo slide',
      'gs.tab.1': '1. Menu Principal',
      'gs.tab.2': '2. Perfis',
      'gs.tab.3': '3. Mods',
      'gs.tab.4': '4. Painel de Armas',
      'gs.tab.5': '5. Esquema (.WSC)',
      'gs.t3.mode1': 'Armas Disponiveis',
      'gs.t3.mode2': 'Ajustes da Arma'
    },

    ru: {
      'meta.home.title': 'WormBench - Играй в Worms Armageddon с модами!',
      'meta.home.desc': 'Загрузчик модов и Lua API для создания и запуска модов Worms Armageddon 3.8.1: новое оружие, дополнения и профили.',
      'meta.gs.title': 'Начало работы - WormBench для Worms Armageddon',
      'meta.gs.desc': 'Установите WormBench (wkLua.dll) для Worms Armageddon 3.8.1 и освойте Модлоадер, Профили, Настройку модов, Панель оружия и Редактор схем WSC.',
      'meta.we.title': 'Редактор оружия - Руководство по WormBench Sol',
      'meta.we.desc': 'Пошаговое руководство для новичков по WormBench Sol Weapon Studio: обзор экрана, живая проверка выстрелов на сцене 50 Гц, создание первого оружия, графика, эффекты и экспорт мода.',
      'meta.me.title': 'Редактор карт - WormBench Map Studio',
      'meta.me.desc': 'Размещайте ловушки, объекты, зоны и правила прямо внутри PNG-карты с помощью WormBench Map Studio (Windows, macOS, Linux).',

      'nav.home': 'Главная',
      'nav.gs': 'Начало работы',
      'nav.mods': 'Моды',
      'nav.we': 'Редактор оружия',
      'nav.me': 'Редактор карт',
      'nav.wiki': 'Вики',
      'nav.docs': 'Документация',
      'nav.github': 'GitHub',
      'nav.lang_label': 'Язык',
      'nav.soon_mods': 'Каталог модов скоро появится!',

      'footer.wiki_node': 'Открыть Вики Worms2D',
      'footer.gs_node': 'Установить WormBench (Начало работы)',
      'footer.docs_node': 'Читать документацию Lua API',
      'footer.cta': 'Скачать WormBench на GitHub',
      'footer.releases': 'Релизы',
      'footer.copyright': 'Авторы WormBench &bull; Требуется Worms Armageddon 3.8.1 (Windows 7+, Wine, Winlator)',
      'footer.disclaimer': 'WormBench является независимым фанатским проектом сообщества и не связан с Team17 Digital Ltd. Worms&trade; и Worms Armageddon&trade; являются торговыми марками Team17 Digital Ltd.',

      'home.watch': 'Посмотреть WormBench в деле',
      'home.slogan': 'Загрузчик модов и Lua API для создания и запуска модов Worms Armageddon',
      'home.stat.platforms': 'Платформы',
      'home.stat.os': 'Операционные системы',
      'home.stat.wa': 'Версия W:A',
      'home.stat.mods': 'Моды',
      'home.cta': 'Скачать сейчас',

      'gs.title': 'Начало работы',
      'gs.subtitle': 'Установите <code>wkLua.dll</code> за три простых шага и играйте в Worms Armageddon 3.8.1 с модами.',
      'gs.step1.h': 'Скачайте <code>wkLua.dll</code>',
      'gs.step1.p': 'Скачайте свежий архив <code>wkLua.zip</code> со страницы <a href="https://github.com/EdLud/WormBench/releases" target="_blank" rel="noopener noreferrer">GitHub Releases</a> и распакуйте <code>wkLua.dll</code>.',
      'gs.step2.h': 'Положите рядом с <code>WA.exe</code>',
      'gs.step2.p': 'Скопируйте <code>wkLua.dll</code> прямо в папку с Worms Armageddon 3.8.1.',
      'gs.step2.note': 'Если это ваш первый модуль WormKit, откройте W:A и включите <strong>Options &rarr; Advanced &rarr; Load WormKit modules</strong>.',
      'gs.step3.h': 'Запустите игру',
      'gs.step3.p': 'Запустите W:A как обычно. Рядом с игрой откроется окно <strong>WormBench Modloader</strong> и автоматически создаст папку <code>WormBench/</code> для модов и профилей.',
      'gs.step1.cta': 'Скачать wkLua.zip',
      'gs.cav.incompat.label': 'Убрать (несовместимы)',
      'gs.cav.incompat.note': 'В WormBench уже встроены туман войны, зум и порты PX.',
      'gs.cav.compat.label': 'Совместимы с WormBench',
      'gs.mm.badge': 'Главное меню',
      'gs.mm.title': 'Играете в полном экране? Открывайте окно прямо из меню',
      'gs.mm.desc': 'Нажмите кнопку <strong>WormBench</strong> в левом верхнем углу главного меню Worms Armageddon, чтобы открыть или переключиться на Модлоадер без Alt-Tab.',
      'gs.mm.alt': 'Главное меню Worms Armageddon с кнопкой WormBench в левом верхнем углу',

      'gs.cav.title': 'Перед игрой: важные заметки',
      'gs.cav.1.tag': 'Рендер',
      'gs.cav.1.p': 'Включите <strong>Direct3D 9 (shader)</strong> в <strong>W:A Options &rarr; Advanced</strong>. WormBench отрисовывает полноцветные спрайты и карты на видеокарте, поэтому другие рендеры не поддерживаются.',
      'gs.cav.2.tag': 'Модули WormKit',
      'gs.cav.2.p': '<strong>Несовместимы:</strong> уберите <code>wkPX.dll</code>, <code>wkFOW.dll</code>, <code>wkJellyWorm.dll</code>, <code>wkMapZoom.dll</code>, <code>wkVista.dll</code> и <code>wkRealTime.dll</code> (в WormBench уже встроены туман войны, зум и порты PX).<br><strong>Совместимы:</strong> популярные модули вроде <code>wkRemapKeys.dll</code>, <code>wkTerrainSync.dll</code>, <code>wkTrackMeBetter.dll</code> и <code>wkSuperFrontend.dll</code> спокойно работают вместе с WormBench.',
      'gs.cav.3.tag': 'Обычная игра и сеть',
      'gs.cav.3.p': 'Снимите галочку <strong>WormBench enabled</strong> (и перезапустите W:A), чтобы вернуться в ванильную игру. Для сетевого матча у всех игроков в лобби должна стоять одна и та же сборка <code>wkLua.dll</code>.',
      'gs.cav.4.tag': 'Требования',
      'gs.cav.4.p': 'Работает с <strong>Worms Armageddon 3.8.1</strong> на Windows 7 SP1+, macOS/Linux через Wine или CrossOver и Android через Winlator.',
      'gs.scroll': 'Обзор Модлоадера',

      'gs.ug.title': 'Работа с Модлоадером',
      'gs.ug.lead': 'При запуске W:A рядом открывается окно Модлоадера. Установка модов, выбор профиля, сборка панели оружия и настройка правил <code>.wsc</code> делаются прямо здесь.',

      'gs.t1.badge': 'Вкладка 1',
      'gs.t1.title': 'Профили: выбери и играй',
      'gs.t1.desc': '<strong>Профиль</strong> объединяет активные моды, панель оружия и схему <code>.wsc</code> в один готовый пресет.',
      'gs.mode.dark': 'Тёмная тема',
      'gs.mode.light': 'Светлая тема',
      'gs.t1.p1': '<strong>Первая загрузка:</strong> Нажмите <strong>Check online</strong> (справа сверху), затем <strong>Install all</strong> (или <strong>Auto-update all</strong>), чтобы в один клик скачать весь каталог модов и готовых профилей сообщества.',
      'gs.t1.p2': '<strong>Мгновенный старт:</strong> Просто выберите любую карточку профиля (например, <em>Highlander Orange</em>, <em>Holy War</em> или <em>Full Wormforage</em>) и начинайте матч офлайн или хостом по сети. Никакой лишней настройки.',
      'gs.t1.p3': '<strong>Свой профиль:</strong> Нажмите <strong>New</strong> или <strong>Save as...</strong>, чтобы сохранить свою сборку в отдельный файл <code>WormBench/Profiles/&lt;имя&gt;.toml</code> и поделиться им с друзьями.',
      'gs.t1.p4': '<strong>Общие кнопки (справа сверху):</strong> Переключайте <strong>тёмную / светлую тему</strong>, меняйте <strong>размер</strong> окна, включайте <strong>GPU drawing</strong> или снимайте галочку <strong>WormBench enabled</strong> для возврата в обычную W:A.',

      'gs.t2.badge': 'Вкладка 2',
      'gs.t2.title': 'Настройка модов: включайте дополнения',
      'gs.t2.desc': 'Сама по себе установка мода не меняет игру, пока профиль не включит его дополнения или не возьмёт его оружие.',
      'gs.t2.p1': '<strong>Настройка дополнений:</strong> Нажмите на <strong>значок шестерёнки</strong> у любого мода (например, <em>Core utilities</em>, <em>Project X ports</em> или <em>Weather</em>), чтобы включить и подстроить отображение HP, туман войны, цифры урона, погоду или особые правила.',
      'gs.t2.p2': '<strong>Управление папкой:</strong> Кнопка <strong>Display all mods</strong> показывает все установленные пакеты, <strong>Refresh</strong> обновляет список после ручного копирования файлов, а <strong>Open Mods folder</strong> сразу открывает <code>WormBench/Mods/</code>.',

      'gs.t3.badge': 'Вкладка 3',
      'gs.t3.title': 'Панель оружия: 130 свободных ячеек',
      'gs.t3.desc': 'Размещайте стандартное и пользовательское оружие как угодно по строкам <code>F1</code>&ndash;<code>F12</code> и <code>Util</code>. У панели два режима:',
      'gs.t3.cap1': '<strong>Режим 1: Доступное оружие</strong> (перетаскивайте оружие на панель)',
      'gs.t3.cap2': '<strong>Режим 2: Параметры оружия</strong> (нажмите на ячейку, чтобы настроить характеристики)',
      'gs.t3.p1': '<strong>Перетаскивание:</strong> В режиме <strong>Available weapons</strong> перетаскивайте оружие на сетку, меняйте ячейки местами или вытаскивайте за край, чтобы убрать. Внизу слева есть фильтр по моду и поиск по названию.',
      'gs.t3.p2': '<strong>Быстрые заготовки:</strong> Кнопка <strong>Set to Intermediate</strong> загрузит классический набор, а <strong>Clear panel</strong> очистит сетку, чтобы собрать схему с нуля.',
      'gs.t3.p3': '<strong>Точная настройка:</strong> Нажмите на любое оружие в левой сетке, чтобы открыть <strong>Weapon settings</strong> и задать боезапас, задержку в ходах, шанс ящика, тип ящика, число выстрелов и другие параметры.',

      'gs.t4.badge': 'Вкладка 4',
      'gs.t4.title': 'Схема (.WSC): управление из Модлоадера',
      'gs.t4.desc': 'Когда WormBench включён, встроенный редактор схем W:A скрыт, а все правила схемы удобно редактируются здесь.',
      'gs.t4.p1': '<strong>Все правила в одном месте:</strong> Таймеры хода и раунда, черви, ящики, физика и ветер, верёвка, глитчи, RubberWorm и расширенные правила разложены по понятным вкладкам (с мгновенным поиском) и сохраняются прямо в ваш Профиль.',
      'gs.t4.p2': '<strong>Импорт старых схем:</strong> Нажмите <strong>Import .WSC...</strong> (справа сверху), чтобы загрузить любой классический файл схемы Worms Armageddon в один клик.',
      'gs.nav.prev': 'Предыдущий слайд',
      'gs.nav.next': 'Следующий слайд',
      'gs.tab.1': '1. Главное меню',
      'gs.tab.2': '2. Профили',
      'gs.tab.3': '3. Настройка модов',
      'gs.tab.4': '4. Панель оружия',
      'gs.tab.5': '5. Схема (.WSC)',
      'gs.t3.mode1': 'Доступное оружие',
      'gs.t3.mode2': 'Параметры оружия'
    }
  };

  function mergePacks() {
    var extras = window.WB_I18N_PACKS || [];
    for (var i = 0; i < extras.length; i++) {
      var pack = extras[i];
      if (!pack) continue;
      for (var lang in pack) {
        if (!pack.hasOwnProperty(lang) || !BASE[lang]) continue;
        var src = pack[lang];
        var dst = BASE[lang];
        for (var k in src) {
          if (src.hasOwnProperty(k)) {
            dst[k] = src[k];
          }
        }
      }
    }
  }

  function normalizeLang(raw) {
    if (!raw) return 'en';
    var lower = String(raw).toLowerCase();
    if (lower === 'es' || lower.indexOf('es-') === 0) return 'es';
    if (lower === 'pt' || lower.indexOf('pt-') === 0) return 'pt-BR';
    if (lower === 'ru' || lower.indexOf('ru-') === 0) return 'ru';
    return 'en';
  }

  function readSavedLang() {
    try {
      var stored = window.localStorage && window.localStorage.getItem(STORAGE_KEY);
      if (stored && SUPPORTED.indexOf(stored) !== -1) {
        return stored;
      }
    } catch (e) {}
    return normalizeLang(navigator.language || navigator.userLanguage || 'en');
  }

  function saveLang(lang) {
    try {
      if (window.localStorage) {
        window.localStorage.setItem(STORAGE_KEY, lang);
      }
    } catch (e) {}
  }

  function applyLang(lang) {
    if (SUPPORTED.indexOf(lang) === -1) lang = 'en';
    var dict = BASE[lang] || BASE.en;
    var fallback = BASE.en;

    function lookup(key) {
      if (dict && dict.hasOwnProperty(key)) return dict[key];
      if (fallback && fallback.hasOwnProperty(key)) return fallback[key];
      return null;
    }

    document.documentElement.setAttribute('lang', lang);

    // Update <title> and <meta name="description">
    var pageKey = document.body ? document.body.getAttribute('data-i18n-page') : '';
    if (pageKey) {
      var t = lookup('meta.' + pageKey + '.title');
      if (t !== null) document.title = t;
      var d = lookup('meta.' + pageKey + '.desc');
      if (d !== null) {
        var metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc) metaDesc.setAttribute('content', d);
      }
    }

    var i, el, key, val;

    // Plain text replacements
    var textNodes = document.querySelectorAll('[data-i18n]');
    for (i = 0; i < textNodes.length; i++) {
      el = textNodes[i];
      key = el.getAttribute('data-i18n');
      val = lookup(key);
      if (val !== null) el.textContent = val;
    }

    // Rich HTML replacements
    var htmlNodes = document.querySelectorAll('[data-i18n-html]');
    for (i = 0; i < htmlNodes.length; i++) {
      el = htmlNodes[i];
      key = el.getAttribute('data-i18n-html');
      val = lookup(key);
      if (val !== null) el.innerHTML = val;
    }

    // Attribute replacements: data-i18n-attr="attr:key,attr2:key2"
    var attrNodes = document.querySelectorAll('[data-i18n-attr]');
    for (i = 0; i < attrNodes.length; i++) {
      el = attrNodes[i];
      var pairs = (el.getAttribute('data-i18n-attr') || '').split(',');
      for (var j = 0; j < pairs.length; j++) {
        var parts = pairs[j].split(':');
        if (parts.length < 2) continue;
        var attrName = parts[0].replace(/^\s+|\s+$/g, '');
        var attrKey = parts.slice(1).join(':').replace(/^\s+|\s+$/g, '');
        val = lookup(attrKey);
        if (val !== null) el.setAttribute(attrName, val);
      }
    }

    // Sync switcher controls
    var selects = document.querySelectorAll('[data-site-lang-select]');
    for (i = 0; i < selects.length; i++) {
      selects[i].value = lang;
    }

    // Re-sync Jungle horizon, terrain shot borders, and scrollbar height after text reflow
    if (typeof window.__wbOnLangChange === 'function') {
      window.__wbOnLangChange(lang);
    }
  }

  function bootI18n() {
    mergePacks();
    var current = readSavedLang();

    var selects = document.querySelectorAll('[data-site-lang-select]');
    for (var i = 0; i < selects.length; i++) {
      (function (sel) {
        sel.value = current;
        sel.addEventListener('change', function () {
          var next = sel.value;
          saveLang(next);
          applyLang(next);
        });
      })(selects[i]);
    }

    if (current !== 'en') {
      applyLang(current);
    } else {
      document.documentElement.setAttribute('lang', 'en');
    }
  }

  window.WB_SET_LANG = function (lang) {
    saveLang(lang);
    applyLang(lang);
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootI18n);
  } else {
    bootI18n();
  }
})();
