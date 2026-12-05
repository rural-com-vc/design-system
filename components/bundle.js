/* @ds-bundle: {"format":4,"namespace":"Rural","components":[{"name":"Botao"},{"name":"Selo"},{"name":"Cartao"},{"name":"Campo"},{"name":"Abas"},{"name":"Aviso"},{"name":"Barra"},{"name":"Indicador"},{"name":"Tabela"},{"name":"Valor"},{"name":"MenuLateral"},{"name":"Janela"}]} */
(function () {
  var React = window.React, h = React.createElement;
  function cx() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  function sem(obj, chaves) { var r = {}; for (var k in obj) if (chaves.indexOf(k) < 0) r[k] = obj[k]; return r; }

  var moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  function formatarMoeda(v) { return moeda.format(v); }
  function formatarPercentual(v, casas) { return (v * 100).toLocaleString('pt-BR', { minimumFractionDigits: casas == null ? 1 : casas, maximumFractionDigits: casas == null ? 1 : casas }) + '%'; }
  function formatarMultiplo(v, casas) { return v.toLocaleString('pt-BR', { minimumFractionDigits: casas == null ? 2 : casas, maximumFractionDigits: casas == null ? 2 : casas }) + 'x'; }

  function Botao(p) {
    var variante = p.variante || 'padrao';
    var props = sem(p, ['variante', 'className', 'children', 'href']);
    var cls = cx('rl-botao', variante !== 'padrao' && 'rl-botao-' + variante, p.className);
    return p.href ? h('a', Object.assign({ href: p.href, className: cls }, props), p.children)
      : h('button', Object.assign({ type: 'button', className: cls }, props), p.children);
  }

  function Selo(p) {
    var tom = p.tom || 'neutro';
    return h('span', { className: cx('rl-selo', tom !== 'neutro' && 'rl-selo-' + tom) }, p.children);
  }

  function Cartao(p) {
    var topo = (p.titulo || p.acao) ? h('div', { className: 'rl-cartao-topo' },
      p.titulo && h('h2', null, p.titulo, p.info && h('span', { className: 'rl-info', tabIndex: 0, role: 'note', 'aria-label': p.info, 'data-dica': p.info }, 'i')),
      p.acao && h('div', { className: 'rl-cartao-acao' }, p.acao)) : null;
    return h('section', { className: cx('rl-cartao', p.className) }, topo, p.children);
  }

  function Campo(p) {
    var props = sem(p, ['rotulo', 'ajuda', 'erro', 'opcoes', 'className']);
    var controle = p.opcoes
      ? h('select', props, p.opcoes.map(function (o) { var v = typeof o === 'string' ? o : o.valor; return h('option', { key: v, value: v }, typeof o === 'string' ? o : o.rotulo); }))
      : h('input', Object.assign({ type: 'text' }, props));
    return h('label', { className: cx('rl-campo', p.erro && 'rl-campo-erro', p.className) }, p.rotulo, controle,
      (p.erro || p.ajuda) && h('span', { className: 'rl-campo-ajuda' }, p.erro || p.ajuda));
  }

  function Abas(p) {
    var estilo = p.estilo || 'abas';
    return h('nav', { className: cx('rl-abas', estilo !== 'abas' && 'rl-abas-' + estilo), 'aria-label': p.rotulo },
      p.itens.map(function (it) {
        return h('a', { key: it.rotulo, href: it.href || '#', className: it.ativo ? 'ativo' : '', 'aria-current': it.ativo ? 'page' : undefined,
          onClick: it.onClick || (it.href ? undefined : function (e) { e.preventDefault(); }) }, it.rotulo);
      }));
  }

  function Aviso(p) {
    var tipo = p.tipo || 'info';
    return h('div', { className: cx('rl-aviso', tipo !== 'info' && 'rl-aviso-' + tipo), role: tipo === 'erro' ? 'alert' : 'status' }, p.children);
  }

  function Barra(p) {
    var v = Math.max(0, Math.min(1, p.valor || 0));
    return h('span', { className: cx('rl-barra', p.risco && 'rl-barra-risco'), role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': Math.round(v * 100), 'aria-label': p.rotulo, style: p.largura ? { maxWidth: p.largura } : undefined },
      h('span', { style: { width: (v * 100) + '%' } }));
  }

  function Indicador(p) {
    return h('div', { className: 'rl-indicador' },
      h('span', { className: 'rl-indicador-rotulo' }, p.rotulo),
      h('strong', { className: cx('rl-indicador-valor', p.tom === 'positivo' && 'rl-positivo', p.tom === 'negativo' && 'rl-negativo') }, p.valor),
      p.barra != null && h(Barra, { valor: p.barra, risco: p.tom === 'negativo', rotulo: p.rotulo }),
      p.detalhe && h('span', { className: 'rl-indicador-detalhe' }, p.detalhe));
  }

  function Tabela(p) {
    return h('div', { className: 'rl-tabela' }, h('table', null,
      h('thead', null, h('tr', null, p.colunas.map(function (c) { return h('th', { key: c.chave, className: c.num ? 'rl-num' : undefined, scope: 'col' }, c.rotulo); }))),
      h('tbody', null, p.linhas.map(function (l, i) {
        if (l.secao) return h('tr', { key: i, className: 'rl-secao' }, h('td', { colSpan: p.colunas.length }, l.secao));
        return h('tr', { key: i, className: l.resultado ? 'rl-resultado' : undefined }, p.colunas.map(function (c) {
          return h('td', { key: c.chave, className: c.num ? 'rl-num' : undefined }, l[c.chave]);
        }));
      }))));
  }

  function Valor(p) {
    var tipo = p.tipo || 'moeda';
    if (tipo === 'moeda' && p.oculto) return h('span', { className: 'rl-num', 'aria-label': 'Valor oculto' }, '••••••');
    var txt = tipo === 'percentual' ? formatarPercentual(p.valor) : tipo === 'multiplo' ? formatarMultiplo(p.valor) : formatarMoeda(p.valor);
    if (p.sinal && p.valor > 0) txt = '+' + txt;
    return h('span', { className: cx('rl-num', p.sinal && p.valor > 0 && 'rl-positivo', p.sinal && p.valor < 0 && 'rl-negativo') }, txt);
  }

  function MenuLateral(p) {
    return h('aside', { className: 'rl-lateral' },
      h('a', { className: 'rl-marca', href: p.inicio || '/' },
        h('img', { className: 'rl-logo-claro', src: p.logo, alt: 'Rural' }),
        p.logoEscuro && h('img', { className: 'rl-logo-escuro', src: p.logoEscuro, alt: 'Rural' }),
        p.produto && h('span', null, p.produto)),
      h('nav', { className: 'rl-menu', 'aria-label': 'Menu principal' }, p.itens.map(function (it) {
        return h('a', { key: it.rotulo, href: it.href || '#', className: it.ativo ? 'ativo' : '', 'aria-current': it.ativo ? 'page' : undefined,
          onClick: it.href ? undefined : function (e) { e.preventDefault(); } }, it.icone && h('i', { className: 'ph ph-' + it.icone, 'aria-hidden': true }), it.rotulo);
      })),
      p.usuario && h('div', { className: 'rl-lateral-usuario' }, h('strong', null, p.usuario), p.sair));
  }

  function Janela(p) {
    var ref = React.useRef(null);
    React.useEffect(function () {
      var d = ref.current; if (!d || p.embutida) return;
      if (p.aberta && !d.open) d.showModal(); else if (!p.aberta && d.open) d.close();
    }, [p.aberta, p.embutida]);
    var fechar = function () { if (p.aoFechar) p.aoFechar(); };
    return h('dialog', { ref: ref, className: cx('rl-janela', p.embutida && 'rl-janela-embutida'), open: p.embutida ? true : undefined, 'aria-label': p.titulo,
        onClose: fechar, onClick: function (e) { if (e.target === ref.current && !p.embutida) ref.current.close(); } },
      h('div', { className: 'rl-janela-topo' }, h('h2', null, p.titulo),
        h(Botao, { variante: 'fantasma', className: 'rl-janela-fechar', onClick: function () { if (p.embutida) fechar(); else ref.current.close(); } }, h('i', { className: 'ph ph-x', 'aria-hidden': true }), 'Fechar')),
      h('div', { className: 'rl-janela-corpo' }, p.children));
  }

  window.Rural = Object.assign(window.Rural || {}, {
    Botao: Botao, Selo: Selo, Cartao: Cartao, Campo: Campo, Abas: Abas, Aviso: Aviso, Barra: Barra,
    Indicador: Indicador, Tabela: Tabela, Valor: Valor, MenuLateral: MenuLateral, Janela: Janela,
    formatarMoeda: formatarMoeda, formatarPercentual: formatarPercentual, formatarMultiplo: formatarMultiplo
  });
})();
