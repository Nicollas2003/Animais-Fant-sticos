import ScrollSuave from "./modules/scroll-suave.js";
import Accordion from "./modules/accordion.js";
import TabNav from "./modules/tab-nav.js";
import Tooltip from "./modules/tooltip.js";
import initAnimaScroll from "./modules/animacao-scroll.js";
import Modal from "./modules/modal.js";
import fetchAnimais from "./modules/fetchAnimais.js";
import fetchBitcoin from "./modules/fetchBitcoin.js";
import initDropDownMenu from "./modules/dropdown-menu.js";
import initFuncionamento from "./modules/funcionamento.js";

const scrollSuave = new ScrollSuave("[data-menu='suave'] a[href^='#']");
scrollSuave.init();

const accordion = new Accordion('[data-anime="accordion"] dt');
accordion.init();

const tabNav = new TabNav('[data-tab="menu"] li', '[data-tab="content"] section')
tabNav.init()

const modal = new Modal("[data-modal=abrir]",".fechar",".modal-container")
modal.init()

const tooltip = new Tooltip("[data-tooltip]")
tooltip.init()

fetchAnimais("../animaisApi.json", ".numeros-grid");
fetchBitcoin("https:://blockchain.info/ticker", ".btc-preco");
initDropDownMenu();
initAnimaScroll();
initFuncionamento();
