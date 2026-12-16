export const THEME_KEY = 'bible-js-mode';

/**
 * Picks the mode before the first paint, so the page never flashes the wrong colours.
 * Christmas runs from 1 December to 6 January (Epiphany, when the wise men arrive). In season it is on by
 * default and can be chosen; out of season it is hidden. A visitor's own choice always wins.
 */
export const THEME_SCRIPT = `(function(){var h=document.documentElement,d=new Date(),m=d.getMonth(),x=m===11||(m===0&&d.getDate()<=6),t;try{t=localStorage.getItem('${THEME_KEY}')}catch(e){}if(x)h.dataset.season='christmas';if(t!=='light'&&t!=='dark'&&!(x&&t==='christmas'))t=x?'christmas':matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';h.dataset.theme=t})()`;
