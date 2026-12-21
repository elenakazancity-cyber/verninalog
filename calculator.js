(function () {
  var root = document.getElementById('calc');
  if (!root) return;
  function el(id) { return document.getElementById(id); }
  function num(id) { var e = el(id); var v = e ? parseFloat(e.value) : 0; return isFinite(v) ? v : 0; }
  function tax(x) {
    if (x <= 0) return 0;
    if (x <= 2400000) return x * 0.13;
    if (x <= 5000000) return 2400000 * 0.13 + (x - 2400000) * 0.15;
    if (x <= 20000000) return 2400000 * 0.13 + 2600000 * 0.15 + (x - 5000000) * 0.18;
    if (x <= 50000000) return 2400000 * 0.13 + 2600000 * 0.15 + 15000000 * 0.18 + (x - 20000000) * 0.20;
    return 2400000 * 0.13 + 2600000 * 0.15 + 15000000 * 0.18 + 30000000 * 0.20 + (x - 50000000) * 0.22;
  }
  function fmt(n) { return Math.round(n).toLocaleString('ru-RU'); }
  function set(id, val) { var e = el(id); if (e) e.textContent = fmt(val); }
  function calc() {
    var income = num('income');
    var social = Math.min(150000, num('exp-treatment') + num('exp-education-self') + num('exp-sport') + num('exp-dms'));
    var children = Math.min(110000 * Math.floor(num('children-count')), num('exp-children-edu'));
    var expensive = num('exp-expensive');
    var property = Math.min(num('exp-home'), Math.max(0, 2000000 - num('used-property')));
    var interest = Math.min(num('exp-interest'), Math.max(0, 3000000 - num('used-interest')));
    var total = social + children + expensive + property + interest;
    var taxWithout = tax(income);
    var taxWith = tax(Math.max(0, income - total));
    set('res-social', social); set('res-children', children); set('res-expensive', expensive);
    set('res-property', property); set('res-interest', interest); set('res-total', total);
    set('res-tax-without', taxWithout); set('res-tax-with', taxWith); set('res-refund', taxWithout - taxWith);
  }
  var ids = ['income','exp-treatment','exp-expensive','exp-education-self','exp-children-edu','children-count','exp-sport','exp-dms','exp-home','exp-interest','used-property','used-interest'];
  ids.forEach(function (id) { var e = el(id); if (e) e.addEventListener('input', calc); });
  calc();
})();