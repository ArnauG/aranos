(function () {
  var pas = document.getElementById('pas');
  var cami = document.getElementById('cami');
  var accions = document.getElementById('accions');
  var sobre = document.getElementById('sobre');
  var frase = document.getElementById('frase');
  var sintagmes = frase.querySelectorAll('button');

  var respostes = [];   // [{ node, opcio }] en l'ordre en què s'han triat
  var practica = null;  // botó del sintagma d'exemple que s'està analitzant

  function crea(etiqueta, text, classe) {
    var el = document.createElement(etiqueta);
    if (text) el.textContent = text;
    if (classe) el.className = classe;
    return el;
  }

  function opcioTriada(resposta) {
    return ARANOS.arbre[resposta.node].opcions[resposta.opcio];
  }

  function mostraPregunta(id) {
    var node = ARANOS.arbre[id];
    var titol = crea('h2', node.pregunta);
    var llista = crea('ul', '', 'opcions');
    node.opcions.forEach(function (opcio, i) {
      var li = crea('li');
      var boto = crea('button', opcio.text);
      boto.type = 'button';
      boto.dataset.opcio = i;
      if (opcio.ajuda) boto.append(crea('small', opcio.ajuda));
      li.append(boto);
      llista.append(li);
    });
    pas.replaceChildren(titol, llista);
    return titol;
  }

  function mostraResultat(slug) {
    var funcio = ARANOS.funcions[slug];
    var titol = crea('h2', 'El sintagma que analitzes fa de…');
    var caixa = crea('div', '', 'resultat');
    var nom = crea('strong');
    nom.append(crea('mark', funcio.nom + ' (' + funcio.abreviatura + ')'));
    caixa.append(nom);

    if (practica) {
      var esperada = practica.dataset.funcio;
      practica.querySelector('span').textContent = slug === esperada ? funcio.abreviatura : '?';
      if (slug !== esperada) {
        caixa.append(crea('p', 'En aquest exemple no és la funció correcta. Repassa les respostes i torna-ho a provar.', 'avis'));
      }
    }

    caixa.append(crea('p', funcio.definicio));
    var mes = crea('p');
    var enllac = crea('a', 'Mira’n la fitxa i un exemple');
    enllac.href = 'funcions.html#' + slug;
    mes.append(enllac);
    caixa.append(mes);
    pas.replaceChildren(titol, caixa);
    return titol;
  }

  function mostraCami() {
    cami.replaceChildren.apply(cami, respostes.map(function (resposta, i) {
      var li = crea('li');
      var boto = crea('button', opcioTriada(resposta).text);
      boto.type = 'button';
      boto.dataset.pas = i;
      boto.title = 'Canvia aquesta resposta';
      li.append(crea('span', ARANOS.arbre[resposta.node].pregunta), boto);
      return li;
    }));
    cami.hidden = accions.hidden = respostes.length === 0;
  }

  function mostra(ambFocus) {
    var ultima = respostes.length ? opcioTriada(respostes[respostes.length - 1]) : { ves: '0' };
    var titol = ultima.resultat ? mostraResultat(ultima.resultat) : mostraPregunta(ultima.ves);
    titol.tabIndex = -1;
    mostraCami();
    if (ambFocus) {
      titol.focus({ preventScroll: true });
      if (titol.getBoundingClientRect().top < 0) titol.scrollIntoView();
    }
  }

  function nodeActual() {
    return respostes.length ? opcioTriada(respostes[respostes.length - 1]).ves : '0';
  }

  pas.addEventListener('click', function (e) {
    var boto = e.target.closest('[data-opcio]');
    if (!boto) return;
    respostes.push({ node: nodeActual(), opcio: Number(boto.dataset.opcio) });
    mostra(true);
  });

  cami.addEventListener('click', function (e) {
    var boto = e.target.closest('[data-pas]');
    if (!boto) return;
    respostes = respostes.slice(0, Number(boto.dataset.pas));
    mostra(true);
  });

  document.getElementById('anterior').addEventListener('click', function () {
    respostes.pop();
    mostra(true);
  });

  document.getElementById('inici').addEventListener('click', function () {
    respostes = [];
    mostra(true);
  });

  frase.addEventListener('click', function (e) {
    var boto = e.target.closest('button');
    if (!boto) return;
    practica = practica === boto ? null : boto;
    sintagmes.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b === practica));
    });
    sobre.hidden = !practica;
    sobre.textContent = practica ? 'Analitzes «' + practica.querySelector('b').textContent + '»' : '';
    respostes = [];
    mostra(false);
    if (practica) document.getElementById('eina').scrollIntoView({ block: 'nearest' });
  });

  // Els vídeos només es carreguen quan algú els vol veure.
  document.querySelectorAll('[data-video]').forEach(function (enllac) {
    enllac.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      var marc = document.createElement('iframe');
      marc.src = enllac.dataset.video;
      marc.title = enllac.textContent;
      marc.allow = 'autoplay; fullscreen; picture-in-picture';
      marc.allowFullscreen = true;
      var caixa = crea('div', '', 'video');
      caixa.append(marc);
      enllac.replaceWith(caixa);
    });
  });
})();
