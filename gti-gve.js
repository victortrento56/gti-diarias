/* GTI - PDFs do GVE (Autorização para uso de veículo e Relatório de tráfego) e envio para o SGPE.
   No GVE (tela de informações de uma viagem):   await GTIGve.prepararNoGve()
       -> gera os dois PDFs, guarda na aba e mostra o botão "ABRIR SGPE".
   No SGPE (aba aberta por esse botão):         await GTIGve.receberNoSgpe()
       -> devolve [{nome, buf}] com os dois PDFs.
   No SGPE (tela Inserir Peça aberta):          await GTIGve.enfileirar(arquivos)
       -> coloca os arquivos na fila de anexos.                                         */
(function (g) {
  const H2P = 'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js';
  const GVE = 'https://gve.sea.sc.gov.br', SGPE = 'https://sgpe.sea.sc.gov.br';
  const espera = ms => new Promise(r => setTimeout(r, ms));

  function documentos(d, a) {
    a = a || []; a.push(d);
    d.querySelectorAll('iframe,frame').forEach(f => { try { documentos(f.contentDocument, a); } catch (e) { } });
    return a;
  }

  async function carregarScript(doc, src) {
    await new Promise(res => { const s = doc.createElement('script'); s.src = src; s.onload = res; s.onerror = res; doc.head.appendChild(s); setTimeout(res, 15000); });
  }

  // URLs que os botões AUTORIZAÇÃO e RELATÓRIO DE TRÁFEGO abririam, sem abrir janela
  function urlsDaViagem() {
    const d = documentos(document).find(x => x.getElementById('autorizacao'));
    if (!d) throw new Error('Abra a tela de informações de uma viagem no GVE.');
    const w = d.defaultView, urls = {};
    const stub = new Proxy(function () { }, { get: (t, k) => k === Symbol.toPrimitive ? (() => '') : stub, set: () => true, apply: () => stub });
    const orig = w.open;
    w.open = u => { urls.cur = u; return stub; };
    try {
      w.abrirAutorizacaoUso(w.$.url('Placa'), w.$.url('IU')); urls.aut = urls.cur;
      w.abrirRelatorioTrafego(w.$.url('Placa'), w.$.url('IU')); urls.rel = urls.cur;
    } finally { w.open = orig; }
    return { aut: new URL(urls.aut, w.location.href).href, rel: new URL(urls.rel, w.location.href).href };
  }

  // carrega a página do documento num quadro invisível, sem a impressão automática
  async function renderizar(url) {
    let html = await (await fetch(url, { credentials: 'include' })).text();
    html = html.replace(/(window\.)?print\s*\(\s*\)/g, 'void 0')
      .replace(/<head([^>]*)>/i, `<head$1><base href="${location.origin}/"><script>window.print=function(){};<\/script>`);
    const f = document.createElement('iframe');
    f.style.cssText = 'position:absolute;left:-9999px;top:0;width:1000px;height:1400px';
    document.body.appendChild(f); f.srcdoc = html;
    await new Promise(r => { f.onload = r; setTimeout(r, 15000); });
    await espera(1200);
    await carregarScript(f.contentDocument, H2P);
    return f;
  }

  // captura a área das tabelas, apara as margens brancas e monta um A4
  async function paraPdf(f) {
    const fw = f.contentWindow, d = f.contentDocument;
    const els = Array.from(d.body.querySelectorAll('table'));
    const R = Math.max(...els.map(e => e.getBoundingClientRect().right));
    const B = Math.max(...els.map(e => e.getBoundingClientRect().bottom));
    const W = Math.ceil(R) + 10, H = Math.ceil(B) + 20;
    const opt = fw.JSON.parse(JSON.stringify({ html2canvas: { scale: 2, backgroundColor: '#fff', x: 0, y: 0, width: W, height: H, windowWidth: W + 20, windowHeight: H, scrollX: 0, scrollY: 0 } }));
    const canvas = await fw.html2pdf().set(opt).from(d.body).toCanvas().get('canvas');
    const px = canvas.getContext('2d').getImageData(0, 0, canvas.width, canvas.height).data;
    let minX = canvas.width, maxX = 0;
    for (let y = 0; y < canvas.height; y += 4) {
      for (let x = 0; x < canvas.width; x++) { if (px[(y * canvas.width + x) * 4] < 200) { if (x < minX) minX = x; break; } }
      for (let x = canvas.width - 1; x >= 0; x--) { if (px[(y * canvas.width + x) * 4] < 200) { if (x > maxX) maxX = x; break; } }
    }
    const x0 = Math.max(0, minX - 16), x1 = Math.min(canvas.width, maxX + 16);
    const c2 = fw.document.createElement('canvas'); c2.width = x1 - x0; c2.height = canvas.height;
    const cx = c2.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, c2.width, c2.height); cx.drawImage(canvas, -x0, 0);
    const tmp = fw.document.createElement('div'); tmp.textContent = '.'; fw.document.body.appendChild(tmp);
    const pdf = await fw.html2pdf().set(fw.JSON.parse(JSON.stringify({ jsPDF: { unit: 'mm', format: 'a4' } }))).from(tmp).toPdf().get('pdf');
    tmp.remove();
    pdf.addPage();
    const pw = 194, ph = 281; let w = pw, h = c2.height * pw / c2.width; if (h > ph) { h = ph; w = c2.width * ph / c2.height; }
    pdf.addImage(c2.toDataURL('image/jpeg', 0.95), 'JPEG', (210 - w) / 2, 8, w, h);
    pdf.deletePage(1);
    return pdf.output('arraybuffer');
  }

  function nomeDoc(texto, padrao, reserva) {
    return ((texto.match(padrao) || [reserva])[0]).replace(/\s+/g, ' ').trim() + '.pdf';
  }

  async function prepararNoGve() {
    const urls = urlsDaViagem();
    const pdfs = {};
    for (const k of ['aut', 'rel']) {
      const f = await renderizar(urls[k]);
      const txt = f.contentDocument.body.innerText;
      pdfs[k] = {
        nome: k === 'aut'
          ? nomeDoc(txt, /AUTORIZA[ÇC][ÃA]O PARA USO DE VE[ÍI]CULO N[ºo°]\s*\d+/i, 'AUTORIZAÇÃO PARA USO DE VEÍCULO')
          : nomeDoc(txt, /RELAT[ÓO]RIO DE TR[ÁA]FEGO N[ºo°]\s*\d+/i, 'RELATÓRIO DE TRÁFEGO'),
        buf: await paraPdf(f)
      };
      f.remove();
    }
    const txtRel = (await (async () => { const f = await renderizar(urls.rel); const t = f.contentDocument.body.innerText; f.remove(); return t; })());
    const placa = ((txtRel.match(/VE[ÍI]CULO\s*\/\s*GRUPO\s+([A-Z0-9]{7})/i) || [])[1] || 'SEMPLACA').toUpperCase();
    g.__gvePdf = null; // desativa respostas de versões antigas
    g.__gveLote = g.__gveLote || {};
    g.__gveLote[placa] = { placa, aut: pdfs.aut, rel: pdfs.rel };
    if (!g.__gtiListenerLote) {
      g.__gtiListenerLote = true;
      g.addEventListener('message', e => {
        if (e.origin !== SGPE || e.data !== 'gti-pedir-gve' || !g.__gveLote) return;
        const arr = [];
        Object.values(g.__gveLote).forEach(v => ['aut', 'rel'].forEach(k => arr.push({ placa: v.placa, tipo: k, nome: v[k].nome, buf: v[k].buf.slice(0) })));
        e.source.postMessage({ tipo: 'gti-gve-pdfs', arquivos: arr }, e.origin, arr.map(a => a.buf));
      });
    }
    document.getElementById('gtiBtn')?.remove();
    const b = document.createElement('button'); b.id = 'gtiBtn'; b.textContent = 'ABRIR SGPE (PDFs do GVE prontos)';
    b.style.cssText = 'position:fixed;right:30px;bottom:30px;z-index:99999;padding:14px 22px;font-size:16px;background:#c00;color:#fff;border:0;border-radius:6px;cursor:pointer';
    b.onclick = () => { g.__gtiSgpe = g.open(SGPE + '/sgpe/', 'gtiSgpe'); };
    document.body.appendChild(b);
    return { placa, arquivos: [pdfs.aut, pdfs.rel].map(p => p.nome + ' ' + Math.round(p.buf.byteLength / 1024) + 'KB'), viaturasNoLote: Object.keys(g.__gveLote) };
  }

  async function receberNoSgpe() {
    if (!g.opener) throw new Error('Esta aba do SGPE não foi aberta pelo botão do GVE.');
    const r = await new Promise(res => {
      const h = e => { if (e.origin === GVE && e.data && e.data.tipo === 'gti-gve-pdfs') { g.removeEventListener('message', h); res(e.data.arquivos); } };
      g.addEventListener('message', h);
      g.opener.postMessage('gti-pedir-gve', GVE);
      setTimeout(() => res(null), 10000);
    });
    if (!r) throw new Error('O GVE não respondeu.');
    for (const a of r) await GTILote.guardar(a.placa + '|' + a.tipo, { placa: a.placa, tipo: a.tipo, nome: a.nome, buf: a.buf });
    return r.map(a => a.placa + ' ' + a.nome);
  }

  // coloca arquivos [{nome, buf}] na fila de "Inserir Peça" do SGPE
  async function enfileirar(arquivos) {
    const w = documentos(document).map(d => d.defaultView).find(x => x.document.querySelector('input[type=file]'));
    if (!w) throw new Error('Abra Peças → Inserir peça → Selecionar um arquivo no meu computador.');
    const inp = w.document.querySelector('input[type=file]');
    const dt = new w.DataTransfer();
    arquivos.forEach(a => dt.items.add(new w.File([a.buf], a.nome, { type: 'application/pdf' })));
    inp.files = dt.files;
    inp.dispatchEvent(new w.Event('change', { bubbles: true }));
    await espera(1000);
    return Array.from(w.document.querySelectorAll('.plupload_file_name')).map(e => e.textContent.trim()).slice(1, -1);
  }

  /* Lote de diárias: documentos guardados no navegador (IndexedDB) até o fim do cadastro de todos os processos.
     Chaves: 'PLACA|aut', 'PLACA|rel' (GVE) e livres para outros documentos (ex.: 'JUST|pagamento', 'MATRICULA|atraso'). */
  const DB = 'gti-lote', ST = 'docs';
  function abrirDb() {
    return new Promise((res, rej) => { const q = indexedDB.open(DB, 1); q.onupgradeneeded = () => q.result.createObjectStore(ST); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
  }
  async function op(modo, fn) {
    const db = await abrirDb();
    return new Promise((res, rej) => { const t = db.transaction(ST, modo); const r = fn(t.objectStore(ST)); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); });
  }
  const GTILote = {
    guardar: (chave, doc) => op('readwrite', s => s.put(Object.assign({ salvoEm: new Date().toISOString() }, doc), chave)),
    pegar: chave => op('readonly', s => s.get(chave)),
    remover: chave => op('readwrite', s => s.delete(chave)),
    listar: async () => { const ks = await op('readonly', s => s.getAllKeys()); const vs = await op('readonly', s => s.getAll()); return ks.map((k, i) => ({ chave: k, nome: vs[i].nome, kb: Math.round(vs[i].buf.byteLength / 1024) })); },
    daViatura: async placa => { const out = []; for (const t of ['aut', 'rel']) { const d = await GTILote.pegar(placa.toUpperCase() + '|' + t); if (d) out.push({ nome: d.nome, buf: d.buf }); } return out; },
    // apaga o lote, mas mantém os documentos fixos (chaves 'FIXO|...', ex.: justificativas)
    limpar: async () => { const ks = await op('readonly', s => s.getAllKeys()); for (const k of ks) if (!String(k).startsWith('FIXO|')) await op('readwrite', s => s.delete(k)); },
    limparTudo: () => op('readwrite', s => s.clear()),
    // guarda os arquivos de um <input type=file> como documentos fixos
    guardarFixos: async (input, chaves) => { const out = []; for (let i = 0; i < input.files.length; i++) { const f = input.files[i]; const k = 'FIXO|' + (chaves && chaves[i] || f.name); await GTILote.guardar(k, { nome: f.name, buf: await f.arrayBuffer() }); out.push(k + ' ' + f.name); } return out; },
    fixo: async chave => { const d = await GTILote.pegar('FIXO|' + chave); return d ? { nome: d.nome, buf: d.buf } : null; }
  };

  g.GTIGve = { prepararNoGve, receberNoSgpe, enfileirar };
  g.GTILote = GTILote;
})(window);
