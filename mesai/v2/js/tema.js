(function(){var m=window.matchMedia&&matchMedia('(prefers-color-scheme: dark)');
function ap(){var p='light';try{p=localStorage.getItem('mesai-theme')||'light'}catch(e){}
var d=p==='dark'||(p==='auto'&&m&&m.matches);document.documentElement.setAttribute('data-theme',d?'dark':'light');
var tc=document.querySelector('meta[name=theme-color]');if(tc)tc.content=d?'#121214':'#ffffff';document.querySelectorAll('img[src*="mesai-logo"]').forEach(function(i){i.src=d?'assets/mesai-logo-dark.png':'assets/mesai-logo.png'})}
window.mesaiTheme=ap;ap();document.addEventListener('DOMContentLoaded',ap);if(m&&m.addEventListener)m.addEventListener('change',ap)})();
