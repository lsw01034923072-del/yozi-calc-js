/*!
 * yozi-calc-js — percent-calculator.js v1.0.0
 * 계산기TOOLS(https://www.life.yozistory.com) 퍼센트 계산기 공용 스크립트
 * jsDelivr: https://cdn.jsdelivr.net/gh/lsw01034923072-del/yozi-calc-js@v1.0.0/percent-calculator.js
 *
 * 사용법(글 본문):
 *   <div id="yozi-percent-calc"></div>
 *   <script src="https://cdn.jsdelivr.net/gh/lsw01034923072-del/yozi-calc-js@v1.0.0/percent-calculator.js" defer></script>
 */
(function () {
  'use strict';

  var VERSION = '1.0.0';

  var MARKUP = [
    '<div class="percent-tool" id="percent-tool" style="padding:16px;border:1px solid #ddd;border-radius:12px">',
    ' <label for="pct-mode">계산 방식</label>',
    ' <select id="pct-mode" style="display:block;width:100%;margin:8px 0">',
    '<option value="amount">전체의 몇 % 금액</option>',
    '<option value="ratio">부분이 전체의 몇 %</option>',
    '<option value="change">처음 값에서 나중 값으로 증감률</option>',
    '<option value="discount">정가에서 할인 적용</option>',
    '</select>',
    ' <label id="pct-al" for="pct-a">전체 값</label>',
    ' <input id="pct-a" type="number" step="any" inputmode="decimal" value="80000" style="display:block;width:100%;box-sizing:border-box;margin:8px 0">',
    ' <label id="pct-bl" for="pct-b">퍼센트(%)</label>',
    ' <input id="pct-b" type="number" step="any" inputmode="decimal" value="20" style="display:block;width:100%;box-sizing:border-box;margin:8px 0">',
    ' <button type="button" id="pct-run" style="padding:10px 18px">계산하기</button>',
    ' <button type="button" id="pct-clear">초기화</button>',
    ' <p id="pct-out" role="status" aria-live="polite">결과: 16,000</p>',
    '</div>'
  ].join('');

  var LABELS = {
    amount: ['전체 값', '퍼센트(%)'],
    ratio: ['부분 값', '전체 값'],
    change: ['처음 값', '나중 값'],
    discount: ['정가(원)', '할인율(%)']
  };

  function fmt(n) {
    return n.toLocaleString('ko-KR', { maximumFractionDigits: 6 });
  }

  // 원래 글에 인라인으로 박혀 있던 계산 로직 그대로.
  // 반환: { ok, value?, text } — text 는 결과 문구(성공/오류 모두).
  function compute(mode, x, y) {
    if (!Number.isFinite(x) || !Number.isFinite(y)) {
      return { ok: false, text: '두 숫자를 입력하세요.' };
    }
    var z;
    var s = '';
    switch (mode) {
      case 'amount':
        z = x * y / 100;
        break;
      case 'ratio':
        if (y === 0) return { ok: false, text: '전체 값이 0이면 비율을 계산할 수 없습니다.' };
        z = x / y * 100;
        s = '%';
        break;
      case 'change':
        if (x <= 0) return { ok: false, text: '증감률의 기준값은 0보다 커야 합니다.' };
        z = (y - x) / x * 100;
        s = '%';
        break;
      case 'discount':
        if (x < 0 || y < 0 || y > 100) {
          return { ok: false, text: '정가는 0 이상, 할인율은 0~100 사이로 입력하세요.' };
        }
        z = x * (1 - y / 100);
        s = '원 (할인액 ' + fmt(x - z) + '원)';
        break;
      default:
        return { ok: false, text: '두 숫자를 입력하세요.' };
    }
    if (!Number.isFinite(z)) return { ok: false, text: '입력 범위를 줄여 주세요.' };
    return { ok: true, value: z, text: '결과: ' + fmt(z) + s };
  }

  function mount(container) {
    if (!container) return null;
    if (container.__yoziPercent) return container.__yoziPercent;

    var r = container.querySelector('#percent-tool');
    if (!r) {
      container.innerHTML = MARKUP;
      r = container.querySelector('#percent-tool');
    }
    var m = r.querySelector('#pct-mode');
    var a = r.querySelector('#pct-a');
    var b = r.querySelector('#pct-b');
    var o = r.querySelector('#pct-out');
    var al = r.querySelector('#pct-al');
    var bl = r.querySelector('#pct-bl');
    var run = r.querySelector('#pct-run');
    var clear = r.querySelector('#pct-clear');
    if (!m || !a || !b || !o || !run || !clear) return null;

    function labels() {
      var pair = LABELS[m.value] || LABELS.amount;
      if (al) al.textContent = pair[0];
      if (bl) bl.textContent = pair[1];
      o.textContent = '값을 입력하고 계산하세요.';
    }

    function calculate() {
      var res = compute(m.value, a.valueAsNumber, b.valueAsNumber);
      o.textContent = res.text;
      return res;
    }

    m.addEventListener('change', labels);
    run.addEventListener('click', calculate);
    clear.addEventListener('click', function () {
      a.value = '';
      b.value = '';
      labels();
      a.focus();
    });

    var api = { version: VERSION, root: r, calculate: calculate, labels: labels };
    container.__yoziPercent = api;
    container.setAttribute('data-yozi-percent-mounted', '1');
    return api;
  }

  function mountAll(scope) {
    var doc = scope || document;
    var nodes = doc.querySelectorAll('#yozi-percent-calc, .yozi-percent-calc');
    var out = [];
    for (var i = 0; i < nodes.length; i++) {
      var api = mount(nodes[i]);
      if (api) out.push(api);
    }
    return out;
  }

  function boot() {
    mountAll(document);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  var ns = window.YoziCalc = window.YoziCalc || {};
  ns.percent = { version: VERSION, compute: compute, mount: mount, mountAll: mountAll };
})();
