/* Neuigkeiten-Fenster nach einem Update. Bei jeder spürbaren Änderung NEWS_ID und NEWS ersetzen. */
(() => {
  'use strict';
  const NEWS_ID = '2026-12-17-groessen';
  const TITLE = 'Neu im Lougenuss-Cockpit';
  const NEWS = [
    ['Rezepte umrechnen:', 'Trag beim Rezept die Form ein, zum Beispiel 26 cm. Danach rechnet es sich auf jede runde oder eckige Form um, auch auf mehrere Etagen.'],
    ['Handy-Kalender:', 'Im Planer landen alle Termine und Lieferungen mit einem Tipp in deinem Kalender, mit Erinnerung am Vortag.'],
    ['Planer:', 'Liefertermine stehen jetzt mit drin, Termine haben eine Uhrzeit und lassen sich durch Antippen ändern.'],
    ['Beträge:', '„1.250,50“ wird jetzt richtig gelesen.']
  ];
  const KEY = 'lougenuss-cockpit.news';
  try { if (localStorage.getItem(KEY) === NEWS_ID) return; } catch (e) { return; }
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };
  const back = el('div', 'news-hg');
  const card = el('div', 'news-blatt');
  card.setAttribute('role', 'dialog'); card.setAttribute('aria-modal', 'true'); card.setAttribute('aria-label', TITLE);
  const list = el('ul');
  NEWS.forEach(([head, text]) => { const li = el('li'); li.append(el('b', '', head), ' ' + text); list.append(li); });
  const ok = el('button', 'primary', 'Verstanden'); ok.type = 'button';
  ok.addEventListener('click', () => { localStorage.setItem(KEY, NEWS_ID); back.remove(); });
  card.append(el('div', 'news-griff'), el('h2', '', TITLE), list, ok);
  back.append(card);
  document.body.append(back);
  ok.focus();
})();
