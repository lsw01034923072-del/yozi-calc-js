# yozi-calc-js

계산기TOOLS(life.yozistory.com) 계산기 글에 공용으로 붙이는 JS — GitHub + jsDelivr CDN 배포용.

## 파일

- `percent-calculator.js` — 퍼센트 계산기(전체의 몇 % 금액 · 비율 · 증감률 · 할인 적용) 위젯을 그리고 계산한다. 외부 의존성 없음.

## 글에 붙이는 방법

```html
<div id="yozi-percent-calc"></div>
<script src="https://cdn.jsdelivr.net/gh/lsw01034923072-del/yozi-calc-js@v1.0.0/percent-calculator.js" defer></script>
```

- 주소는 태그(`@v1.0.0`)로 고정한다. `@main`은 캐시가 남을 수 있다.
- 스크립트가 `#yozi-percent-calc` 컨테이너 안에 위젯(원래 `#percent-tool` 마크업과 동일)을 직접 그린다.
- 수정할 때는 이 저장소에서 고치고 새 태그(예: `v1.0.1`)를 단 뒤, 각 글의 `@v1.0.0` 부분만 바꾼다.
- JS API: `window.YoziCalc.percent.compute(mode, x, y)` / `.mountAll()` / `.version`.
