import ScrollSuave from "./modules/scroll-suave.js";
import initAnimaScroll from "./modules/animacao-scroll.js";
import initAccordion from "./modules/accordion.js";
import initTabNav from "./modules/tab-nav.js";
import abModal from "./modules/modal.js";
import initTooltip from "./modules/tooltip.js";
import initDropDownMenu from "./modules/dropdown-menu.js";
import initFuncionamento from "./modules/funcionamento.js";
import initFetchAnimais from "./modules/fetchAnimais.js";
import fetchBitcoin from "./modules/fetchBitcoin.js";

const scrollSuave = new ScrollSuave("[data-menu='suave'] a[href^='#']");
scrollSuave.init();

initDropDownMenu();
initAnimaScroll();
initAccordion();
initTabNav();
abModal();
initTooltip();
initFuncionamento();
initFetchAnimais();
fetchBitcoin();
