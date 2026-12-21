/* Gerador de Requerimento de Diárias (MLR-41) e Relatório de Viagem (MLR-42) - GTI
   Uso: GTIDiarias.requerimentoHTML(d) / GTIDiarias.relatorioHTML(d) -> HTML (2 páginas A4)
        await GTIDiarias.gerarPDF(html, janelaComHtml2pdf) -> Blob PDF                    */
(function (g) {
  const BRASAO = 'data:image/png;base64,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';
  const esc = s => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const brl = n => 'R$ ' + Number(n).toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const q1 = n => Number(n).toFixed(1).replace('.', ',');
  const MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];

  function extenso(valor) {
    const u = ['', 'UM', 'DOIS', 'TRÊS', 'QUATRO', 'CINCO', 'SEIS', 'SETE', 'OITO', 'NOVE', 'DEZ', 'ONZE', 'DOZE', 'TREZE', 'QUATORZE', 'QUINZE', 'DEZESSEIS', 'DEZESSETE', 'DEZOITO', 'DEZENOVE'];
    const d = ['', '', 'VINTE', 'TRINTA', 'QUARENTA', 'CINQUENTA', 'SESSENTA', 'SETENTA', 'OITENTA', 'NOVENTA'];
    const c = ['', 'CENTO', 'DUZENTOS', 'TREZENTOS', 'QUATROCENTOS', 'QUINHENTOS', 'SEISCENTOS', 'SETECENTOS', 'OITOCENTOS', 'NOVECENTOS'];
    const ate999 = n => {
      if (n === 0) return '';
      if (n === 100) return 'CEM';
      const p = [];
      if (n >= 100) p.push(c[Math.floor(n / 100)]);
      const r = n % 100;
      if (r) { if (r < 20) p.push(u[r]); else { p.push(d[Math.floor(r / 10)]); if (r % 10) p.push(u[r % 10]); } }
      return p.join(' E ');
    };
    const inteiro = Math.floor(valor + 1e-9), cent = Math.round((valor - inteiro) * 100);
    const mil = Math.floor(inteiro / 1000), resto = inteiro % 1000;
    let s = '';
    if (mil) s = (mil === 1 ? 'MIL' : ate999(mil) + ' MIL') + (resto ? (resto < 100 || resto % 100 === 0 ? ' E ' : ' ') + ate999(resto) : '');
    else s = ate999(resto);
    if (inteiro) s += inteiro === 1 ? ' REAL' : ' REAIS';
    if (cent) s += (inteiro ? ' E ' : '') + ate999(cent) + (cent === 1 ? ' CENTAVO' : ' CENTAVOS');
    return s || 'ZERO REAIS';
  }

  function totais(d) {
    const v = Object.assign({ estado: 110, pernoite: 220, fora: 153 }, d.valores || {});
    const q = Object.assign({ estado: 0, pernoite: 0, fora: 0 }, d.quantidades || {});
    const t = { estado: q.estado * v.estado, pernoite: q.pernoite * v.pernoite, fora: q.fora * v.fora };
    return { v, q, t, total: t.estado + t.pernoite + t.fora };
  }

  const CSS = `
  .gp{width:190mm;height:274mm;position:relative;overflow:hidden;font-family:Arial,Helvetica,sans-serif;color:#000;font-size:8.6pt;box-sizing:border-box;padding:0 7mm 0 9mm}
  .gp+.gp{page-break-before:always}
  .gp .hd{height:23mm;position:relative}
  .gp .hd img{position:absolute;left:0;top:0;width:11mm}
  .gp .hd .es{position:absolute;left:22mm;top:6mm;font-size:10pt}
  .gp .hd .ti{position:absolute;right:2mm;top:6mm;font-size:10pt;font-weight:bold}
  .gp table{width:100%;border-collapse:collapse;table-layout:fixed;font-size:8pt}
  .gp td,.gp th{font-size:inherit;border:0.6pt solid #000;padding:1px 2px;vertical-align:top;overflow:hidden;word-wrap:break-word}
  .gp .lb{font-weight:bold;font-size:7.6pt;border-bottom:none;height:14px}
  .gp .vl{border-top:none;height:22px;vertical-align:bottom;padding-bottom:2px}
  .gp .sec{background:#f2f2f2;font-weight:bold;text-align:center;font-size:8.8pt;padding:2px}
  .gp .st{font-weight:bold;font-size:8.6pt;margin:5mm 0 1px}
  .gp .red{color:#e00000;font-weight:bold}
  .gp .c{text-align:center}.gp .r{text-align:right}.gp .b{font-weight:bold}
  .gp .nt{font-size:7.2pt;line-height:1.45}
  .gp .nt a{color:#1155cc;text-decoration:underline}
  .gp .mlr{position:absolute;right:4mm;font-weight:bold;font-size:7.4pt}
  .gp .dl td{height:19px;vertical-align:middle;font-size:7.8pt}`;

  const cab = t => `<div class="hd"><img src="${BRASAO}"><div class="es">ESTADO DE SANTA CATARINA</div><div class="ti">${t}</div></div>`;

  function blocoServidor(d, marcaFTG) {
    const ftg = marcaFTG ? 'x' : '&nbsp;';
    return `
    <table><col style="width:72%"><col style="width:28%">
      <tr><td style="border-bottom:none">DESCRIÇÃO DO ÓRGÃO/ENTIDADE:</td><td class="c" style="border-bottom:none;padding-top:3px">LOCAL DE TRABALHO (SIGLA):</td></tr>
      <tr><td style="border-top:none;font-size:7.4pt;padding-bottom:3px">${esc(d.orgao)}</td><td class="c" style="border-top:none;font-size:7.4pt">${esc(d.sigla)}</td></tr>
    </table>
    <div class="st" style="margin-top:1mm">SERVIDOR</div>
    <table><col style="width:45%"><col style="width:12%"><col style="width:15%"><col style="width:6%"><col style="width:22%">
      <tr><td colspan="5" class="sec">DADOS CADASTRAIS E FUNCIONAIS</td></tr>
      <tr><td class="lb">CPF:</td><td class="lb" colspan="4">MATRÍCULA (DV E VÍNCULO):</td></tr>
      <tr><td class="vl">${esc(d.cpf)}</td><td class="vl" colspan="4">${esc(d.matricula)}</td></tr>
      <tr><td class="lb" colspan="5">NOME SOCIAL:</td></tr><tr><td class="vl" colspan="5">${esc(d.nome)}</td></tr>
      <tr><td class="lb" colspan="5">NOME CIVIL:</td></tr><tr><td class="vl" colspan="5">${esc(d.nome)}</td></tr>
      <tr><td class="lb">LOCAL DE TRABALHO (LOTAÇÃO):</td><td class="lb" colspan="4">MUNICÍPIO DO LOCAL DE TRABALHO:</td></tr>
      <tr><td class="vl">${esc(d.lotacao)}</td><td class="vl" colspan="4">${esc(d.municipioLotacao)}</td></tr>
      <tr><td class="lb">CARGO/EMPREGO:</td><td class="lb" colspan="4">COMPETÊNCIA: <span style="font-size:5pt">(1)</span></td></tr>
      <tr><td class="vl">${esc(d.cargo)}</td><td class="vl" colspan="4"></td></tr>
      <tr><td colspan="3" style="border-right:none;height:68px;font-size:7.8pt;line-height:2.1">CÓDIGO/NÍVEL DO CARGO/FUNÇÃO OCUPADA (2)<br>( ) DGS-1 ( ) DGS-2 ( ) DGS-3 ( ${ftg} ) FTG-1 ( ) FTG-2 ( ) FTG-3 ( ) FG-1 ( ) FG-2 ( ) FG-3<br>( ) DGI - 1 (CODIFICADO) ( ) OUTRO. QUAL? __</td>
        <td colspan="2" class="c" style="font-size:7.4pt">( ) ADM. SUPERIOR - 3<br>(AGENTE POLÍTICO)<br><br>( ) ADM. SUPERIOR - 8<br>(NÃO CODIFICADO)</td></tr>
      <tr><td class="lb" colspan="2" style="padding-top:5px">E-MAIL:</td><td class="lb" colspan="2" style="padding-top:5px">TELEFONE:</td><td class="lb" style="padding-top:5px">CELULAR:</td></tr>
      <tr><td class="vl" colspan="2">${esc(d.email)}</td><td class="vl" colspan="2">${esc(d.telefone)}</td><td class="vl">${esc(d.celular)}</td></tr>
    </table>`;
  }

  function blocoDeslocamentos(d, linhas) {
    const rows = [];
    for (let i = 0; i < linhas; i++) {
      const x = (d.deslocamentos || [])[i] || {};
      rows.push(`<tr><td class="c">${esc(x.data)}</td><td>${esc(x.origem)}</td><td>${esc(x.destino)}</td><td class="c">${esc(x.saida)}</td><td class="c">${esc(x.chegada)}</td><td class="c">${esc(x.meio)}</td></tr>`);
    }
    return `<table class="dl"><col style="width:11%"><col style="width:23.5%"><col style="width:28%"><col style="width:6.5%"><col style="width:6.5%"><col style="width:24.5%">
      <tr><td colspan="6" class="sec">DESLOCAMENTOS</td></tr>
      <tr><td rowspan="2" class="b c" style="vertical-align:bottom;background:#f2f2f2">DIA / MÊS</td><td rowspan="2" class="b c" style="vertical-align:bottom;background:#f2f2f2">DE (ORIGEM)</td><td rowspan="2" class="b c" style="vertical-align:bottom;background:#f2f2f2">PARA (DESTINO)</td>
        <td colspan="2" class="b c" style="background:#f2f2f2">HORÁRIO</td><td rowspan="2" class="b c" style="font-size:6.8pt;line-height:1.15;background:#f2f2f2">MEIO DE TRANSPORTE<br>(Ônibus, Avião, Veículo Próprio, Veículo Oficial)</td></tr>
      <tr><td class="b c" style="font-size:6pt;background:#f2f2f2">SAÍDA</td><td class="b c" style="font-size:6pt;background:#f2f2f2">CHEGADA</td></tr>
      ${rows.join('')}</table>`;
  }

  function requerimentoHTML(d) {
    const T = totais(d);
    const p1 = `<div class="gp">${cab('REQUERIMENTO DE DIÁRIAS')}${blocoServidor(d, true)}
      <table><col style="width:45%"><col style="width:23%"><col style="width:32%">
        <tr><td colspan="3" class="sec">DADOS BANCÁRIOS</td></tr>
        <tr><td style="border-bottom:none">BANCO:</td><td style="border-bottom:none">AGÊNCIA:</td><td style="border-bottom:none">NÚMERO DA CONTA:</td></tr>
        <tr><td class="vl b">${esc(d.banco)}</td><td class="vl b">${esc(d.agencia)}</td><td class="vl b">${esc(d.conta)}</td></tr></table>
      ${blocoDeslocamentos(d, 11)}
      <table><col style="width:34.5%"><col style="width:65.5%">
        <tr><td colspan="2" class="sec">OBJETIVO(S) DA VIAGEM</td></tr>
        <tr><td colspan="2" class="b" style="height:48px">${esc(d.objetivo)}</td></tr>
        <tr><td colspan="2" style="font-size:7.4pt">*Declaro, para os devidos fins e efeitos, que não me enquadro em qualquer das situações impeditivas para o recebimento de diária(s).</td></tr>
        <tr><td style="height:30px">LOCAL E DATA:<br><br>${esc(d.localData)}</td><td><span class="b" style="font-size:7.4pt">ASSINATURA DO SERVIDOR</span> <span class="red" style="font-size:7.4pt">*Em processo digital, assinatura eletrônica/digital obrigatória pelo SGPE</span></td></tr>
      </table></div>`;
    const aut = (t, sig) => `<div class="st">${t}</div><table><col style="width:11%"><col style="width:89%">
        <tr><td colspan="2" class="b c" style="font-size:7.4pt;padding:9px 2px">( ) AUTORIZO &nbsp; ( ) NÃO AUTORIZO</td></tr>
        <tr><td class="b" style="height:30px;vertical-align:middle">DATA:</td><td style="font-size:7.4pt">${sig} <span style="color:#e00000">*Em processo digital, assinatura eletrônica/digital obrigatória pelo SGPE</span></td></tr></table>`;
    const p2 = `<div class="gp">${cab('REQUERIMENTO DE DIÁRIAS')}
      ${aut('CHEFIA IMEDIATA DO SERVIDOR REQUERENTE', 'ASSINATURA DA CHEFIA IMEDIATA')}
      ${aut('DIRETOR OU EQUIVALENTE DA ÁREA DE LOTAÇÃO (EXERCÍCIO) DO SERVIDOR REQUERENTE', 'ASSINATURA DO DIRETOR/EQUIVALENTE')}
      ${aut('ORDENADOR DE DESPESA OU AGENTE DELEGADO (DIRETOR OU EQUIVALENTE DA ÁREA FINANCEIRA/FUNDO)', 'ASSINATURA DO ORDENADOR DE DESPESA')}
      <div class="st">SERVIDOR RESPONSÁVEL PELO CÁLCULO E PAGAMENTO/ADIANTAMENTO DE DIÁRIAS</div>
      <table><col style="width:11%"><col style="width:52%"><col style="width:13%"><col style="width:12%"><col style="width:12%">
        <tr><td colspan="5" class="sec">DIÁRIAS A PAGAR</td></tr>
        <tr><td rowspan="2" class="b c" style="font-size:6.8pt;background:#f2f2f2">GRUPO (4)<br>DO CARGO</td><td rowspan="2" class="b c" style="font-size:6.8pt;vertical-align:middle;background:#f2f2f2">DESLOCAMENTO</td><td rowspan="2" class="b c" style="font-size:6.8pt;vertical-align:middle;background:#f2f2f2">QUANTIDADE</td><td colspan="2" class="b c" style="font-size:6.8pt;background:#f2f2f2">DIÁRIA</td></tr>
        <tr><td class="b c" style="font-size:6.8pt;background:#f2f2f2">VALOR</td><td class="b c" style="font-size:6.8pt;background:#f2f2f2">TOTAL, POR TIPO</td></tr>
        <tr><td rowspan="3" class="b c" style="vertical-align:middle;font-size:8.2pt">( ) 1º<br>( ) 2º<br>( ) 3º</td><td class="b">NO ESTADO</td><td class="b c">${q1(T.q.estado)}</td><td class="b c">${brl(T.v.estado)}</td><td class="b c">${brl(T.t.estado)}</td></tr>
        <tr><td class="b">PERNOITE</td><td class="b c">${q1(T.q.pernoite)}</td><td class="b c">${brl(T.v.pernoite)}</td><td class="b c">${brl(T.t.pernoite)}</td></tr>
        <tr><td class="b">FORA DO ESTADO</td><td class="b c">${q1(T.q.fora)}</td><td class="b c">${brl(T.v.fora)}</td><td class="b c">${brl(T.t.fora)}</td></tr>
        <tr><td style="border-right:none"></td><td colspan="3" class="b c" style="background:#f2f2f2;font-size:8.2pt">TOTAL</td><td class="b c" style="font-size:9pt">${brl(T.total)}</td></tr>
        <tr><td class="b" style="height:30px">DATA:<br><br>${esc(d.dataDoc)}</td><td colspan="4" style="font-size:7.4pt"><b>ASSINATURA DO RESPONSÁVEL PELO PAGTO/ADIANT. DE DIÁRIAS</b> <span class="red">Em processo digital, assinatura eletrônica/digital obrigatória pelo SGPE</span></td></tr>
      </table>
      <div class="st">NOTAS EXPLICATIVAS</div>
      <table><tr><td class="nt" style="height:180px">(1) CAMPO DE USO EXCLUSIVO DE SERVIDOR EFETIVO DA SECRETARIA DE ESTADO DA SAÚDE (SES), SENDO:<br>
        &nbsp;CARGO/EMPREGO = ANALISTA TÉCNICO EM GESTÃO E PROMOÇÃO DE SAÚDE; COMPETÊNCIA = Ex.: MÉDICO<br>
        (2) CAMPO OBRIGATÓRIO A SER PREENCHIDO POR SERVIDOR QUE NÃO OCUPA CARGO EFETIVO.<br>
        &nbsp;A INFORMAÇÃO PODE SER OBTIDA NO <a>PORTAL DE SERVIÇOS DO SIGRH</a> – NO MENU “FUNCIONAL”<br>
        (3) NO CASO DE USO DE PASSAGENS É OBRIGATÓRIA A DEVOLUÇÃO DOS RESPECTIVOS BILHETES.<br>
        (4) O GRUPO DO CARGO CONSTA NO ANEXO I DO DECRETO QUE REGULAMENTA AS DIÁRIAS, OBSERVADO SUAS ALTERAÇÕES POSTERIORES.<br>
        &nbsp;ANEXAR: DOCUMENTOS QUE COMPROVEM E/OU RATIFIQUEM O OBJETIVO DA VIAGEM.<br>
        &nbsp;* INFORMAÇÕES DETALHADAS SOBRE DIÁRIAS PODEM SER OBTIDAS CONSULTANDO O RESPECTIVO MANUAL ADMINISTRATIVO PUBLICADO NO PORTAL DE SERVIÇO DO SIGRH – EM ACESSO AOS MANUAIS ADMINISTRATIVOS, FORMULÁRIOS E INFORMES, NA CATEGORIA “MANUAIS”, SUBCATEGORIA “GERAL” E DIGITAR NO CAMPO DE BUSCA O NOME DO MANUAL OU PARTE DELE E CLICAR EM PESQUISAR.</td></tr></table>
      <div class="mlr" style="margin-top:2mm">MLR-41</div></div>`;
    return `<style>${CSS}</style>${p1}${p2}`;
  }

  function resultadoTexto(d) {
    const T = totais(d), q = T.q, partes = [];
    if (q.estado) partes.push(q1(q.estado) + ' DIÁRIA(S)');
    if (q.pernoite) partes.push(q1(q.pernoite) + ' PERNOITE');
    if (q.fora) partes.push(q1(q.fora) + ' DIÁRIA(S) FORA DO ESTADO');
    const ds = d.deslocamentos || [];
    const dt = s => { const [dd, mm] = String(s).split('/'); return Number(dd) + ' de ' + MESES[Number(mm) - 1]; };
    const muni = [];
    ds.forEach((x, i) => { if (i === 0) muni.push(x.origem); if (muni[muni.length - 1] !== x.destino) muni.push(x.destino); });
    const ini = ds.length ? dt(ds[0].data) : '', fim = ds.length ? dt(ds[ds.length - 1].data) : '';
    return `${partes.join(', ')} realizada(s) no período de ${ini} a ${fim}, com deslocamentos pelos municípios de ${muni.join(' :: ')}, com o objetivo de cumprir ${d.objetivo}, totalizando ${brl(T.total)} (${extenso(T.total)})`;
  }

  function relatorioHTML(d) {
    const T = totais(d);
    const p1 = `<div class="gp">${cab('RELATÓRIO DE VIAGEM')}${blocoServidor(d, false)}
      ${blocoDeslocamentos(d, 16)}
      <table><tr><td class="sec">RESULTADO DA VIAGEM, EM CONSONÂNCIA COM O(S) OBJETIVO(S) (3)</td></tr>
        <tr><td style="height:46px;font-size:8.2pt;line-height:1.3">${esc(d.resultado || resultadoTexto(d))}</td></tr></table></div>`;
    const p2 = `<div class="gp">${cab('RELATÓRIO DE VIAGEM')}
      <table><col style="width:35%"><col style="width:28%"><col style="width:15%"><col style="width:22%">
        <tr><td colspan="4" class="sec">DIÁRIAS RECEBIDAS</td></tr>
        <tr><td class="b c" style="background:#f2f2f2">DESLOCAMENTO</td><td class="b c" style="background:#f2f2f2">QUANTIDADE</td><td class="b c" style="background:#f2f2f2">VALOR UNITÁRIO</td><td class="b c" style="background:#f2f2f2">TOTAL</td></tr>
        <tr><td class="b" style="height:18px;vertical-align:middle">NO ESTADO</td><td class="c" style="vertical-align:middle">${q1(T.q.estado)}</td><td class="c">${brl(T.v.estado)}</td><td class="c">${brl(T.t.estado)}</td></tr>
        <tr><td class="b" style="height:18px;vertical-align:middle">PERNOITE</td><td class="c" style="vertical-align:middle">${q1(T.q.pernoite)}</td><td class="c">${brl(T.v.pernoite)}</td><td class="c">${brl(T.t.pernoite)}</td></tr>
        <tr><td class="b" style="height:18px;vertical-align:middle">FORA DO ESTADO</td><td class="c" style="vertical-align:middle">${q1(T.q.fora)}</td><td class="c">${brl(T.v.fora)}</td><td class="c">${brl(T.t.fora)}</td></tr>
        <tr><td rowspan="3" class="b c" style="background:#f2f2f2;vertical-align:middle;font-size:9pt">TOTAL GERAL</td><td colspan="3" class="b r" style="font-size:9pt">${brl(T.total)}</td></tr>
        <tr><td colspan="3" class="b" style="border-bottom:none">POR EXTENSO:</td></tr>
        <tr><td colspan="3" class="b vl">${extenso(T.total)}</td></tr>
        <tr><td class="b" style="height:30px">DATA:<br><br>${esc(d.dataDoc)}</td><td colspan="3" style="font-size:7.4pt"><b>ASSINATURA DO SERVIDOR</b> <span class="red" style="font-size:6.8pt">*Em processo digital, assinatura eletrônica/digital obrigatória pelo SGPE</span></td></tr>
      </table>
      <div class="st" style="font-size:8.8pt">ORDENADOR DE DESPESA OU AGENTE DELEGADO (DIRETOR OU EQUIVALENTE DA ÁREA FINANCEIRA/FUNDO)</div>
      <table><col style="width:35%"><col style="width:65%"><tr><td class="b" style="height:30px">DATA:<br><br>${esc(d.dataDoc)}</td><td style="font-size:7.4pt"><b>ASSINATURA DO ORDENADOR DA DESPESA</b><br><span class="red" style="font-size:6.8pt">*Em processo digital, assinatura eletrônica/digital obrigatória pelo SGPE</span></td></tr></table>
      <div class="st">NOTAS EXPLICATIVAS</div>
      <table><tr><td class="nt" style="height:160px"><span style="color:#e00000">(1)</span> CAMPO DE USO EXCLUSIVO DE SERVIDOR EFETIVO DA SECRETARIA DE ESTADO DA SAÚDE (SES), SENDO:<br>
        &nbsp;CARGO/EMPREGO = ANALISTA TÉCNICO EM GESTÃO E PROMOÇÃO DE SAÚDE; COMPETÊNCIA = Ex.: MÉDICO<br>
        <span style="color:#e00000">(2)</span> CAMPO OBRIGATÓRIO A SER PREENCHIDO POR SERVIDOR QUE NÃO OCUPA CARGO EFETIVO.<br>
        &nbsp;* A INFORMAÇÃO PODE SER OBTIDA NO <a>PORTAL DE SERVIÇOS SIGRH</a> – NO MENU “FUNCIONAL”<br>
        <span style="color:#e00000">(3)</span> DESCREVER SE OS OBJETIVOS PROPOSTOS FORAM ALCANÇADOS, JUSTIFICANDO.<br>
        <span style="color:#e00000">*</span> ANEXAR OS DOCUMENTOS EXIGIDOS PARA PRESTAÇÃO DE CONTAS.<br>
        &nbsp;* INFORMAÇÕES DETALHADAS SOBRE DIÁRIAS PODEM SER OBTIDAS CONSULTANDO O RESPECTIVO MANUAL ADMINISTRATIVO DISPONÍVEL NO <a>PORTAL DE SERVIÇOS SIGRH</a>, EM ACESSO AOS MANUAIS ADMINISTRATIVOS, FORMULÁRIOS E INFORMES, NA CATEGORIA “MANUAIS”, SUBCATEGORIA “GERAL” E ESCREVER NO CAMPO DE BUSCA O NOME DO DOCUMENTO.</td></tr></table>
      <div class="mlr" style="margin-top:2mm">MLR-42</div></div>`;
    return `<style>${CSS}</style>${p1}${p2}`;
  }

  async function gerarPDF(html, win) {
    const el = win.document.createElement('div');
    el.innerHTML = html;
    win.document.body.appendChild(el);
    try {
      // opções criadas no contexto da janela do html2pdf (evita erro de Array entre quadros)
      const opt = win.JSON.parse(JSON.stringify({
        margin: [10, 10, 10, 10], jsPDF: { unit: 'mm', format: 'a4' },
        html2canvas: { scale: 2, backgroundColor: '#fff' }, pagebreak: { mode: 'css' }, image: { type: 'jpeg', quality: 0.95 }
      }));
      return await win.html2pdf().set(opt).from(el).outputPdf('blob');
    } finally { el.remove(); }
  }

  g.GTIDiarias = { requerimentoHTML, relatorioHTML, resultadoTexto, extenso, gerarPDF };
})(typeof window !== 'undefined' ? window : globalThis);
