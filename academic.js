(function () {
  'use strict';

  var yearNode = document.getElementById('updated-year');
  if (yearNode) yearNode.textContent = String(new Date().getFullYear());

  document.addEventListener('toggle', function (event) {
    var details = event.target;
    if (details && details.matches && details.matches('.paper-abstract-details') && details.open) {
      typesetMath(details);
    }
  }, true);

  Promise.all([
    fetch('/profile.json?v=20260929').then(checkResponse),
    fetch('/papers.json?v=20261221-withdraw-shimura').then(checkResponse)
  ])
    .then(function (results) {
      renderProfile(results[0]);
      renderPaperList('preprints-list', results[1].preprints);
    })
    .catch(function () {
      // Keep the readable HTML fallback if data cannot be loaded.
    });

  function checkResponse(response) {
    if (!response.ok) throw new Error('Could not load site data');
    return response.json();
  }

  function renderProfile(profile) {
    setText('headline-en', profile.headlineEnglish);
    setText('headline-subtitle', profile.headlineSubtitle);

    if (profile.name) {
      document.title = profile.name + ' (杨嘉维) — Mathematics at Xiamen University';
    }

    var list = document.getElementById('about-list');
    if (!list || !Array.isArray(profile.about)) return;

    list.replaceChildren();
    profile.about.forEach(function (item) {
      if (!item) return;
      var li = document.createElement('li');
      li.textContent = item;
      list.appendChild(li);
    });

    if (profile.email) {
      var emailItem = document.createElement('li');
      emailItem.appendChild(document.createTextNode('Email me at '));
      var emailLink = document.createElement('a');
      emailLink.href = 'mailto:' + profile.email;
      emailLink.textContent = profile.email;
      emailItem.appendChild(emailLink);
      list.appendChild(emailItem);
    }
  }

  function renderPaperList(containerId, papers) {
    var container = document.getElementById(containerId);
    if (!container) return;

    clearMath(container);
    container.replaceChildren();
    if (!Array.isArray(papers) || papers.length === 0) {
      var empty = document.createElement('p');
      empty.className = 'empty-state';
      empty.textContent = 'No preprints listed yet.';
      container.appendChild(empty);
      typesetMath(container);
      return;
    }

    var list = document.createElement('ul');
    list.className = 'paper-list';

    papers.forEach(function (paper) {
      if (!paper || !paper.title) return;

      var item = document.createElement('li');
      appendPaperTitle(item, paper);
      appendText(item, 'paper-authors', paper.authors || '');

      var meta = document.createElement('span');
      meta.className = 'paper-meta';
      var details = [paper.venue, paper.uploaded || paper.year, paper.pages].filter(Boolean);
      if (details.length) meta.appendChild(document.createTextNode(details.join(' · ')));

      appendLink(meta, paper.pdf, 'PDF', details.length > 0);
      appendLink(meta, paper.url, 'arXiv', details.length > 0 || Boolean(paper.pdf));
      appendLink(meta, paper.hexagon, 'Hexagon', meta.childNodes.length > 0);
      appendLink(meta, paper.source, 'Source (ZIP)', meta.childNodes.length > 0);
      if (paper.note) {
        if (meta.childNodes.length) meta.appendChild(document.createTextNode(' · '));
        meta.appendChild(document.createTextNode(paper.note));
      }

      item.appendChild(meta);
      if (paper.abstract) {
        var abstractDetails = document.createElement('details');
        abstractDetails.className = 'paper-abstract-details';
        var abstractSummary = document.createElement('summary');
        abstractSummary.textContent = 'Abstract';
        abstractDetails.appendChild(abstractSummary);
        paper.abstract.split(/\n\s*\n/).forEach(function (paragraph) {
          var abstract = document.createElement('p');
          abstract.className = 'paper-abstract';
          abstract.textContent = paragraph;
          abstractDetails.appendChild(abstract);
        });
        item.appendChild(abstractDetails);
      }
      list.appendChild(item);
    });

    container.appendChild(list);
    typesetMath(container);
  }

  function clearMath(container) {
    if (window.MathJax && typeof window.MathJax.typesetClear === 'function') {
      window.MathJax.typesetClear([container]);
    }
  }

  function typesetMath(container) {
    if (window.MathJax && typeof window.MathJax.typesetPromise === 'function') {
      window.MathJax.typesetPromise([container]).catch(function () {
        // Keep readable LaTeX source if typesetting is unavailable.
      });
    }
  }

  function setText(id, value) {
    var node = document.getElementById(id);
    if (node && value) node.textContent = value;
  }

  function appendText(parent, className, value) {
    var node = document.createElement('span');
    node.className = className;
    node.textContent = value;
    parent.appendChild(node);
  }

  function appendPaperTitle(parent, paper) {
    var node = document.createElement(paper.page ? 'a' : 'span');
    node.className = 'paper-title';
    node.textContent = paper.title;
    if (paper.page) node.href = paper.page;
    parent.appendChild(node);
  }

  function appendLink(parent, href, label, needsSeparator) {
    if (!href) return;
    if (needsSeparator) parent.appendChild(document.createTextNode(' · '));
    var link = document.createElement('a');
    link.href = href;
    link.textContent = label;
    if (/^https?:\/\//.test(href)) {
      link.target = '_blank';
      link.rel = 'noreferrer';
    }
    parent.appendChild(link);
  }
})();
