// Copia o app web (mesai/v2) para www/, que é o que vai dentro do app nativo.
// Fica de fora o que só faz sentido no site: testes, ferramentas e o service worker.
const fs = require('fs'), path = require('path');
const src = path.resolve(__dirname, '../../v2'), dst = path.resolve(__dirname, '../www');
const skip = new Set(['tests', 'tools', 'README.md', 'sw.js', 'download', 'painel.html', 'iphone.html']);
fs.rmSync(dst, { recursive: true, force: true });
(function copy(a, b) {
  fs.mkdirSync(b, { recursive: true });
  for (const n of fs.readdirSync(a)) {
    if (skip.has(n) || n.startsWith('.')) continue;
    const s = path.join(a, n), d = path.join(b, n);
    fs.statSync(s).isDirectory() ? copy(s, d) : fs.copyFileSync(s, d);
  }
})(src, dst);
// Versão das lojas: sem tela de Planos nem oferta (a Play só aceita assinatura pelo sistema de pagamento dela).
// Para religar quando houver cobrança pela loja, apague este trecho.
const cfg = path.join(dst, 'js/config.js');
const c0 = fs.readFileSync(cfg, 'utf8'), c1 = c0.replace(/planos:\s*true/, 'planos: false');
if (c1 === c0 && !/planos:\s*false/.test(c0)) throw new Error('config.js: não achei "planos: true"');
fs.writeFileSync(cfg, c1);
console.log('www pronto a partir de', src, '(sem Planos)');
