(function () {
  'use strict';

  var root = document.querySelector('[data-mutant-tabs]');
  if (!root) return;

  var tabList = root.querySelector('[role="tablist"]');
  var tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

  function activate(selected) {
    tabs.forEach(function (tab) {
      var active = tab === selected;
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute('aria-controls')).hidden = !active;
    });
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener('click', function () { activate(tab); });
    tab.addEventListener('keydown', function (event) {
      var next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;

      event.preventDefault();
      activate(tabs[next]);
      tabs[next].focus();
    });
  });

  activate(tabs[0]);
  tabList.hidden = false;
})();
