const cssLectures = [
  // ===================== 1. 선택자 =====================
  {
    id: "css-01-1",
    category: "1. 선택자",
    title: "1-1. 기본 선택자",
    theory: `
      <p>CSS 선택자(Selector)란 특정 HTML 태그를 선택할 때 사용하는 기능입니다.</p>
      <h3>기본 선택자 종류</h3>
      <ul>
        <li><code>*</code> — 전체 선택자: 문서 내 모든 태그 선택</li>
        <li><code>태그명</code> — 태그 선택자: 같은 태그 모두 선택 (예: <code>p { color: red; }</code>)</li>
        <li><code>#아이디명</code> — 아이디 선택자: 특정 id 속성 태그 선택</li>
        <li><code>.클래스명</code> — 클래스 선택자: 동일 class 태그 모두 선택</li>
      </ul>
      <h3>CSS 작성 위치</h3>
      <ul>
        <li>내부: <code>&lt;style&gt;</code> 태그 안에 작성</li>
        <li>인라인: 태그의 <code>style</code> 속성으로 작성</li>
        <li>외부: 별도 .css 파일로 분리 후 <code>&lt;link&gt;</code> 태그로 연결</li>
      </ul>
    `,
    initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>CSS 기본 선택자</title>
    <style>
        /* 전체 선택자 */
        * { color: blue; }

        /* 태그 선택자 */
        p, li { color: blueviolet; }

        /* 아이디 선택자 */
        #id2 { background: purple; color: whitesmoke; }

        /* 클래스 선택자 */
        .class1 { background: gray; color: azure; }
    </style>
</head>
<body>
    <h1>CSS 기본 선택자</h1>
    <hr>
    <h2>아이디 선택자</h2>
    <ol>
        <li id="id1">아이디 선택자 테스트1</li>
        <li id="id2">아이디 선택자 테스트2</li>
        <li id="id3">아이디 선택자 테스트3</li>
    </ol>
    <hr>
    <h2>클래스 선택자</h2>
    <ul>
        <li class="class1">클래스 선택자 테스트1</li>
        <li class="class2">클래스 선택자 테스트2</li>
        <li class="class1">클래스 선택자 테스트3</li>
    </ul>
</body>
</html>`,
    missions: [
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 1/4: 전체 선택자로 색상 바꾸기</h3>
            <p>style 태그 안에 전체 선택자(<code>*</code>)를 사용해 모든 글자색을 <strong>navy</strong>로 바꿔보세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션1 정답</title>
    <style>
        * { color: navy; }
    </style>
</head>
<body>
    <h1>전체 선택자 테스트</h1>
    <p>모든 글자가 navy 색상입니다.</p>
</body>
</html>`,
        validation: function(code) {
          if (code.includes('*') && code.toLowerCase().includes('color') && code.toLowerCase().includes('navy'))
            return { success: true, message: "전체 선택자로 색상을 잘 바꿨습니다!" };
          return { success: false, message: "* { color: navy; } 형태로 작성되어 있는지 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 2/4: 태그 선택자 사용하기</h3>
            <p><code>p</code> 태그를 태그 선택자로 선택해 배경색을 <strong>lightyellow</strong>로 바꿔보세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션2 정답</title>
    <style>
        p { background: lightyellow; }
    </style>
</head>
<body>
    <p>태그 선택자로 배경색 변경</p>
    <p>두 번째 문단도 같이 바뀝니다.</p>
</body>
</html>`,
        validation: function(code) {
          if (/p\s*\{/.test(code) && code.toLowerCase().includes('lightyellow'))
            return { success: true, message: "p 태그 선택자로 배경색을 잘 바꿨어요!" };
          return { success: false, message: "p { background: lightyellow; } 형태로 작성하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 3/4: 아이디 선택자</h3>
            <p><code>id="box"</code>를 가진 div를 만들고, <code>#box</code> 선택자로 배경색을 <strong>coral</strong>로 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션3 정답</title>
    <style>
        #box { background: coral; width: 200px; height: 100px; }
    </style>
</head>
<body>
    <div id="box">아이디 선택자</div>
</body>
</html>`,
        validation: function(code) {
          if (code.includes('#box') && code.toLowerCase().includes('coral') && code.includes('id="box"'))
            return { success: true, message: "#box 아이디 선택자 완성!" };
          return { success: false, message: "#box 선택자와 id=\"box\" 태그가 모두 있는지 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 4/4: 클래스 선택자</h3>
            <p><code>class="highlight"</code>를 가진 p 태그를 여러 개 만들고, <code>.highlight</code> 선택자로 배경을 <strong>yellow</strong>로 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션4 정답</title>
    <style>
        .highlight { background: yellow; }
    </style>
</head>
<body>
    <p class="highlight">클래스 선택자 테스트1</p>
    <p>일반 문단</p>
    <p class="highlight">클래스 선택자 테스트2</p>
</body>
</html>`,
        validation: function(code) {
          if (code.includes('.highlight') && code.toLowerCase().includes('yellow') && code.includes('class="highlight"'))
            return { success: true, message: "클래스 선택자로 여러 태그를 한 번에 스타일링했습니다! 🎯" };
          return { success: false, message: ".highlight { background: yellow; } 와 class=\"highlight\" 태그를 확인하세요." };
        }
      }
    ]
  },
  {
    id: "css-01-2",
    category: "1. 선택자",
    title: "1-2. 속성·자손·동위·반응 선택자",
    theory: `
      <h3>속성 선택자</h3>
      <ul>
        <li><code>선택자[속성=값]</code> — 속성값 일치</li>
        <li><code>선택자[속성~=값]</code> — 값이 단어 단위로 포함</li>
        <li><code>선택자[속성^=값]</code> — 값으로 시작</li>
        <li><code>선택자[속성$=값]</code> — 값으로 끝</li>
        <li><code>선택자[속성*=값]</code> — 값을 포함</li>
      </ul>
      <h3>자손·후손 선택자</h3>
      <ul>
        <li><code>A &gt; B</code> — 자손: A 바로 아래 B</li>
        <li><code>A B</code> — 후손: A 하위의 모든 B</li>
      </ul>
      <h3>동위 선택자</h3>
      <ul>
        <li><code>A + B</code> — A 바로 뒤의 B</li>
        <li><code>A ~ B</code> — A 뒤에 있는 모든 B</li>
      </ul>
      <h3>반응(가상 클래스) 선택자</h3>
      <ul>
        <li><code>:hover</code> — 마우스 올렸을 때</li>
        <li><code>:active</code> — 클릭하는 동안</li>
        <li><code>:focus</code> — 포커스 받았을 때</li>
        <li><code>:checked</code> — 체크 상태</li>
      </ul>
    `,
    initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>CSS 선택자2</title>
    <style>
        /* 자손 선택자 */
        #wrap > p { background: hotpink; }

        /* 후손 선택자 */
        #wrap span { color: blue; }

        /* 동위 선택자 */
        #first + div { background: orange; }

        /* 반응 선택자 */
        .btn { width: 120px; height: 50px; background: steelblue; color: white; cursor: pointer; }
        .btn:hover { background: royalblue; transform: scale(1.05); }
        .btn:active { background: navy; }
    </style>
</head>
<body>
    <div id="wrap">
        <p>자손 (핫핑크)</p>
        <div>
            <p>후손 안의 p - 자손이 아님</p>
            <span>후손 선택자 테스트 (파랑)</span>
        </div>
    </div>
    <hr>
    <div id="first">첫 번째 div</div>
    <div>두 번째 div (+ 동위 선택자 — 오렌지)</div>
    <div>세 번째 div</div>
    <hr>
    <button class="btn">hover / active</button>
</body>
</html>`,
    missions: [
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 1/3: :hover 효과 만들기</h3>
            <p>div 하나를 만들고, 마우스를 올렸을 때(<code>:hover</code>) 배경색이 <strong>skyblue</strong>로 바뀌게 하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>hover 정답</title>
    <style>
        .box { width: 150px; height: 80px; background: lightgray; }
        .box:hover { background: skyblue; }
    </style>
</head>
<body>
    <div class="box">마우스를 올려보세요</div>
</body>
</html>`,
        validation: function(code) {
          if (code.includes(':hover') && code.toLowerCase().includes('skyblue'))
            return { success: true, message: ":hover 선택자로 인터랙티브한 효과를 구현했습니다!" };
          return { success: false, message: ":hover 선택자와 skyblue 배경색을 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 2/3: 자손 선택자</h3>
            <p><code>#container</code> 안에 <code>p</code> 태그를 넣고, 자손 선택자(<code>#container &gt; p</code>)로 색상을 <strong>green</strong>으로 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>자손 선택자 정답</title>
    <style>
        #container > p { color: green; }
    </style>
</head>
<body>
    <div id="container">
        <p>자손 p 태그 (초록색)</p>
    </div>
</body>
</html>`,
        validation: function(code) {
          if (code.includes('#container') && code.includes('> p') && code.toLowerCase().includes('green'))
            return { success: true, message: "자손 선택자를 정확히 사용하셨습니다!" };
          return { success: false, message: "#container > p { color: green; } 가 맞게 작성되었는지 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 3/3: :focus 선택자</h3>
            <p>input 텍스트 필드를 만들고, 클릭하면(<code>:focus</code>) 테두리색이 <strong>blue</strong>로 바뀌게 하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>focus 정답</title>
    <style>
        input:focus { border: 2px solid blue; outline: none; }
    </style>
</head>
<body>
    <input type="text" placeholder="클릭해보세요">
</body>
</html>`,
        validation: function(code) {
          if (code.includes(':focus') && code.toLowerCase().includes('blue'))
            return { success: true, message: ":focus로 입력 필드에 스타일을 적용했습니다! 🎯" };
          return { success: false, message: "input:focus 와 파란색 테두리 설정을 확인하세요." };
        }
      }
    ]
  },
  {
    id: "css-01-3",
    category: "1. 선택자",
    title: "1-3. 구조·부정·문자 선택자",
    theory: `
      <h3>일반 구조 선택자 (위치 기준)</h3>
      <ul>
        <li><code>:first-child</code> — 첫 번째 자식</li>
        <li><code>:last-child</code> — 마지막 자식</li>
        <li><code>:nth-child(n)</code> — n번째 자식 (짝수: 2n, 홀수: 2n-1)</li>
      </ul>
      <h3>형태 구조 선택자 (태그 종류 기준)</h3>
      <ul>
        <li><code>:first-of-type</code> — 같은 태그 중 첫 번째</li>
        <li><code>:nth-of-type(n)</code> — 같은 태그 중 n번째</li>
      </ul>
      <h3>부정 선택자</h3>
      <ul>
        <li><code>:not(선택자)</code> — 해당 선택자가 아닌 것 선택</li>
      </ul>
      <h3>문자 선택자</h3>
      <ul>
        <li><code>::first-letter</code> — 첫 글자</li>
        <li><code>::first-line</code> — 첫 줄</li>
        <li><code>::selection</code> — 드래그로 선택한 영역</li>
        <li><code>::before</code> / <code>::after</code> — 태그 앞/뒤에 내용 추가</li>
      </ul>
    `,
    initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>구조 선택자</title>
    <style>
        /* 짝수 번째 li에 배경색 */
        ul li:nth-child(2n) { background: lightyellow; }

        /* 첫 번째 자식 */
        ul li:first-child { font-weight: bold; color: red; }

        /* 마지막 자식 */
        ul li:last-child { color: blue; }

        /* 첫 글자 크게 */
        p::first-letter { font-size: 2em; color: crimson; }

        /* 선택 영역 배경 */
        p::selection { background: gold; }
    </style>
</head>
<body>
    <ul>
        <li>항목 1 (첫 번째, 빨강 굵게)</li>
        <li>항목 2 (짝수, 노랑)</li>
        <li>항목 3</li>
        <li>항목 4 (짝수, 노랑)</li>
        <li>항목 5 (마지막, 파랑)</li>
    </ul>
    <hr>
    <p>첫 글자가 크게 보입니다. 이 텍스트를 드래그해보면 금색 배경이 됩니다. 구조 선택자를 활용하면 다양한 스타일링이 가능합니다.</p>
</body>
</html>`,
    missions: [
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 1/3: nth-child 짝수 행 배경색</h3>
            <p>li 항목을 5개 만들고, 짝수 번째(<code>nth-child(2n)</code>) 항목의 배경을 <strong>lightblue</strong>로 설정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션1</title>
    <style>
        li:nth-child(2n) { background: lightblue; }
    </style>
</head>
<body>
    <ul>
        <li>항목1</li><li>항목2</li><li>항목3</li><li>항목4</li><li>항목5</li>
    </ul>
</body>
</html>`,
        validation: function(code) {
          if (code.includes(':nth-child') && code.toLowerCase().includes('lightblue'))
            return { success: true, message: "nth-child로 줄무늬 효과를 만들었습니다!" };
          return { success: false, message: "li:nth-child(2n) 과 lightblue를 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 2/3: ::first-letter 스타일</h3>
            <p>p 태그를 만들고 <code>::first-letter</code>로 첫 글자 크기를 <strong>3em</strong>으로, 색상을 <strong>crimson</strong>으로 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션2</title>
    <style>
        p::first-letter { font-size: 3em; color: crimson; }
    </style>
</head>
<body>
    <p>첫 글자가 크고 빨간색으로 표시됩니다. 드롭캡 효과입니다.</p>
</body>
</html>`,
        validation: function(code) {
          if (code.includes('::first-letter') && code.includes('3em') && code.toLowerCase().includes('crimson'))
            return { success: true, message: "드롭캡 효과를 완성했습니다!" };
          return { success: false, message: "p::first-letter { font-size: 3em; color: crimson; } 를 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 3/3: :not 부정 선택자</h3>
            <p>li 항목들 중 <code>.special</code> 클래스가 없는 항목에 <code>:not(.special)</code>로 색상을 <strong>gray</strong>로 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션3</title>
    <style>
        li:not(.special) { color: gray; }
        .special { color: red; font-weight: bold; }
    </style>
</head>
<body>
    <ul>
        <li>일반 항목</li>
        <li class="special">특별 항목</li>
        <li>일반 항목2</li>
    </ul>
</body>
</html>`,
        validation: function(code) {
          if (code.includes(':not') && code.toLowerCase().includes('gray'))
            return { success: true, message: ":not 부정 선택자를 활용했습니다! 🎯" };
          return { success: false, message: "li:not(.special) { color: gray; } 를 확인하세요." };
        }
      }
    ]
  },
  {
    id: "css-01-4",
    category: "1. 선택자",
    title: "1-4. 선택자 우선순위",
    theory: `
      <h3>CSS 선택자 우선순위 (Specificity)</h3>
      <p>같은 속성에 여러 선택자가 적용될 때, 명시도(Specificity)가 높은 것이 적용됩니다.</p>
      <ul>
        <li><strong>1순위</strong>: 인라인 스타일 <code>style=""</code> (1000점)</li>
        <li><strong>2순위</strong>: 아이디 선택자 <code>#id</code> (100점)</li>
        <li><strong>3순위</strong>: 클래스 선택자 <code>.class</code>, 가상 클래스 (10점)</li>
        <li><strong>4순위</strong>: 태그 선택자 <code>p</code>, 가상 요소 (1점)</li>
      </ul>
      <p>동일 명시도라면 <strong>나중에 작성된 스타일</strong>이 적용됩니다.</p>
      <p><code>!important</code>를 붙이면 모든 우선순위를 무시하고 강제 적용됩니다. (남용 금지)</p>
    `,
    initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>선택자 우선순위</title>
    <style>
        /* 태그 선택자 (1점) */
        p { color: blue; }

        /* 클래스 선택자 (10점) — 더 높음 */
        .text { color: green; }

        /* 아이디 선택자 (100점) — 가장 높음 */
        #special { color: red; }
    </style>
</head>
<body>
    <p>파란색 (태그 선택자)</p>
    <p class="text">초록색 (클래스가 우선)</p>
    <p class="text" id="special">빨간색 (아이디가 우선)</p>
    <p style="color: orange;">오렌지 (인라인이 최우선)</p>
</body>
</html>`,
    missions: [
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 1/3: 우선순위 확인</h3>
            <p>같은 p 태그에 태그 선택자(<code>p</code>)로 <strong>blue</strong>, 클래스 선택자(<code>.highlight</code>)로 <strong>red</strong>를 지정하고 어떤 색이 나오는지 확인하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>우선순위 미션1</title>
    <style>
        p { color: blue; }
        .highlight { color: red; }
    </style>
</head>
<body>
    <p class="highlight">클래스 선택자가 우선 → 빨간색</p>
</body>
</html>`,
        validation: function(code) {
          if (/p\s*\{/.test(code) && code.includes('.highlight') && code.toLowerCase().includes('red') && code.toLowerCase().includes('blue'))
            return { success: true, message: "클래스 선택자(10점)가 태그 선택자(1점)보다 우선입니다!" };
          return { success: false, message: "p { color: blue; } 와 .highlight { color: red; } 를 모두 작성하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 2/3: !important 사용</h3>
            <p>아이디 선택자보다 클래스 선택자가 이기게 하려면?<br>클래스 선택자에 <code>!important</code>를 사용해보세요. 클래스 색상을 <strong>limegreen</strong>으로 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>우선순위 미션2</title>
    <style>
        #box { color: red; }
        .win { color: limegreen !important; }
    </style>
</head>
<body>
    <p id="box" class="win">!important로 클래스가 이깁니다</p>
</body>
</html>`,
        validation: function(code) {
          if (code.includes('!important') && code.toLowerCase().includes('limegreen'))
            return { success: true, message: "!important의 강력한 힘을 확인했습니다 (남용은 금지!)." };
          return { success: false, message: "!important 와 limegreen 색상을 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 3/3: 종합 우선순위 실습</h3>
            <p>다음 조건을 모두 만족하는 코드를 작성하세요:</p>
            <ul>
              <li>태그 선택자 <code>p</code>: color blue</li>
              <li>클래스 <code>.mid</code>: color orange</li>
              <li>아이디 <code>#top</code>: color purple</li>
              <li>세 가지를 모두 가진 p 태그 하나 작성</li>
            </ul>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>우선순위 미션3</title>
    <style>
        p { color: blue; }
        .mid { color: orange; }
        #top { color: purple; }
    </style>
</head>
<body>
    <p class="mid" id="top">아이디(100점) 이겨서 보라색!</p>
</body>
</html>`,
        validation: function(code) {
          if (/p\s*\{/.test(code) && code.includes('.mid') && code.includes('#top') && code.toLowerCase().includes('purple'))
            return { success: true, message: "우선순위 완전 정복! id > class > tag 순서입니다. 🎯" };
          return { success: false, message: "p, .mid, #top 세 선택자와 purple 색상을 모두 작성하세요." };
        }
      }
    ]
  },
  // ===================== 2. 글꼴 스타일 =====================
  {
    id: "css-02",
    category: "2. 글꼴 스타일",
    title: "2. 글꼴 스타일 (font)",
    theory: `
      <h3>font-family: 글꼴 지정</h3>
      <p><code>선택자 { font-family: 글꼴1, 글꼴2, ...; }</code></p>
      <p>앞 글꼴이 없으면 다음 글꼴로 대체됩니다. 구글 웹폰트를 사용하려면 link 태그로 불러옵니다.</p>
      <h3>font-size: 크기 지정</h3>
      <ul>
        <li><code>px</code> — 고정 픽셀</li>
        <li><code>em</code> — 부모 기준 배율</li>
        <li><code>%</code> — 부모 기준 %</li>
        <li><code>rem</code> — root(html) 기준 배율</li>
      </ul>
      <h3>font-weight: 두께</h3>
      <p><code>normal | bold | 100~900</code></p>
      <h3>font-style: 기울임</h3>
      <p><code>normal | italic | oblique</code></p>
      <h3>font-variant: 소문자를 작은 대문자로</h3>
      <p><code>normal | small-caps</code></p>
      <h3>font 단축 속성</h3>
      <p><code>font: style variant weight size/line-height family</code></p>
    `,
    initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>글꼴 스타일</title>
    <link href="https://fonts.googleapis.com/css2?family=Nanum+Gothic&display=swap" rel="stylesheet">
    <style>
        #ff1 { font-family: "굴림"; }
        #ff2 { font-family: "궁서체"; }
        #ff3 { font-family: "Nanum Gothic", sans-serif; }

        #size1 { font-size: 30px; }
        #size2 { font-size: 2em; }
        #size3 { font-size: 80%; }

        #fw1 { font-weight: bold; }
        #fw2 { font-weight: 300; }
        #fw3 { font-weight: 900; }

        #fv { font-variant: small-caps; }

        #fs1 { font-style: italic; }
        #fs2 { font-style: oblique; }

        #f1 { font: italic bold 20px/2 "Nanum Gothic"; color: purple; }
    </style>
</head>
<body>
    <h1>글꼴 관련 스타일</h1>
    <p id="ff1">font-family: 굴림</p>
    <p id="ff2">font-family: 궁서체</p>
    <p id="ff3">font-family: Nanum Gothic</p>
    <hr>
    <p id="size1">font-size: 30px</p>
    <p id="size2">font-size: 2em</p>
    <p id="size3">font-size: 80%</p>
    <hr>
    <p id="fw1">font-weight: bold</p>
    <p id="fw2">font-weight: 300 (가늘게)</p>
    <p id="fw3">font-weight: 900 (굵게)</p>
    <hr>
    <p id="fv">font-variant: small-caps → i love css</p>
    <p id="fs1">font-style: italic (기울임)</p>
    <p id="fs2">font-style: oblique (기울임2)</p>
    <hr>
    <p id="f1">font 단축 속성 테스트 — italic bold 20px Nanum Gothic</p>
</body>
</html>`,
    missions: [
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 1/4: font-size 변경</h3>
            <p>p 태그를 만들고 <code>font-size</code>를 <strong>24px</strong>로 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션1</title>
    <style>
        p { font-size: 24px; }
    </style>
</head>
<body>
    <p>글꼴 크기 24px 테스트</p>
</body>
</html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('font-size') && code.includes('24px'))
            return { success: true, message: "font-size 24px 설정 완료!" };
          return { success: false, message: "font-size: 24px; 가 작성되어 있는지 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 2/4: font-weight 굵게</h3>
            <p><code>font-weight</code>를 <strong>bold</strong>로, <code>font-style</code>을 <strong>italic</strong>으로 p 태그에 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션2</title>
    <style>
        p { font-weight: bold; font-style: italic; }
    </style>
</head>
<body>
    <p>굵고 기울어진 텍스트</p>
</body>
</html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('font-weight') && code.toLowerCase().includes('bold') && code.toLowerCase().includes('font-style') && code.toLowerCase().includes('italic'))
            return { success: true, message: "굵고 기울어진 스타일 완성!" };
          return { success: false, message: "font-weight: bold; 와 font-style: italic; 를 모두 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 3/4: 구글 웹폰트 적용</h3>
            <p>구글 웹폰트 <strong>Nanum Gothic</strong>을 link 태그로 불러와 p 태그에 적용하세요.</p>
            <ul>
              <li>link URL: <code>https://fonts.googleapis.com/css2?family=Nanum+Gothic&display=swap</code></li>
            </ul>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션3</title>
    <link href="https://fonts.googleapis.com/css2?family=Nanum+Gothic&display=swap" rel="stylesheet">
    <style>
        p { font-family: "Nanum Gothic", sans-serif; }
    </style>
</head>
<body>
    <p>나눔 고딕 웹폰트 적용 테스트</p>
</body>
</html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('nanum') && code.toLowerCase().includes('font-family'))
            return { success: true, message: "구글 웹폰트를 성공적으로 불러왔습니다!" };
          return { success: false, message: "Nanum Gothic 링크와 font-family 설정을 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 4/4: font 단축 속성</h3>
            <p>font 단축 속성으로 한 줄에 작성하세요:<br><code>italic bold 20px/1.5 sans-serif</code></p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>미션4</title>
    <style>
        p { font: italic bold 20px/1.5 sans-serif; }
    </style>
</head>
<body>
    <p>font 단축 속성으로 한 번에 지정</p>
</body>
</html>`,
        validation: function(code) {
          if (/font\s*:/.test(code) && code.toLowerCase().includes('italic') && code.toLowerCase().includes('bold') && code.includes('20px'))
            return { success: true, message: "font 단축 속성 완성! 🎯" };
          return { success: false, message: "font: italic bold 20px/1.5 sans-serif; 형태로 작성하세요." };
        }
      }
    ]
  },
  // ===================== 3. 텍스트 스타일 =====================
  {
    id: "css-03",
    category: "3. 텍스트 스타일",
    title: "3. 텍스트 스타일 (text)",
    theory: `
      <h3>color: 텍스트 색상</h3>
      <ul>
        <li>색상명: <code>red</code>, <code>blue</code></li>
        <li>16진수: <code>#ff0000</code></li>
        <li>rgb/rgba: <code>rgb(255,0,0)</code> / <code>rgba(255,0,0,0.5)</code></li>
        <li>hsl/hsla: <code>hsl(0, 100%, 50%)</code></li>
      </ul>
      <h3>text-decoration: 줄 표시</h3>
      <p><code>none | underline | overline | line-through</code></p>
      <h3>text-transform: 대소문자 변환</h3>
      <p><code>none | capitalize | uppercase | lowercase</code></p>
      <h3>text-shadow: 그림자 효과</h3>
      <p><code>text-shadow: 가로거리 세로거리 번짐정도 색상</code></p>
      <h3>white-space: 공백 처리</h3>
      <p><code>normal | nowrap | pre | pre-line | pre-wrap</code></p>
      <h3>letter-spacing / word-spacing</h3>
      <p>글자 간격 / 단어 간격 조절</p>
    `,
    initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>텍스트 스타일</title>
    <style>
        #c1 { color: red; }
        #c2 { color: #00aaff; }
        #c3 { color: rgba(255, 0, 128, 0.7); }

        #td1 { text-decoration: none; }
        #td2 { text-decoration: underline; }
        #td3 { text-decoration: line-through; }
        #td4 { text-decoration: overline; }

        #tt1 { text-transform: capitalize; }
        #tt2 { text-transform: uppercase; }
        #tt3 { text-transform: lowercase; }

        .shadow-big { font-size: 60px; font-weight: 900; }
        #ts1 { color: orangered; text-shadow: 4px 4px 6px orange; }
        #ts2 { color: white; text-shadow: 0 0 15px white; }

        #ls { letter-spacing: 8px; }
        #ws { word-spacing: 20px; }
    </style>
</head>
<body>
    <h1>텍스트 스타일</h1>
    <p id="c1">color: red</p>
    <p id="c2">color: #00aaff</p>
    <p id="c3">color: rgba(255,0,128,0.7)</p>
    <hr>
    <a href="#" id="td1">밑줄 없애기 (none)</a><br>
    <span id="td2">밑줄 (underline)</span><br>
    <span id="td3">취소선 (line-through)</span><br>
    <span id="td4">윗줄 (overline)</span>
    <hr>
    <p id="tt1">hello world (capitalize)</p>
    <p id="tt2">hello world (uppercase)</p>
    <p id="tt3">HELLO WORLD (lowercase)</p>
    <hr>
    <p class="shadow-big" id="ts1">CSS</p>
    <p class="shadow-big" id="ts2" style="background:#333;">CSS</p>
    <hr>
    <p id="ls">letter-spacing: 8px</p>
    <p id="ws">word spacing test</p>
</body>
</html>`,
    missions: [
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 1/4: color와 text-decoration</h3>
            <p>p 태그에 색상은 <strong>tomato</strong>, 밑줄(<code>text-decoration: underline</code>)을 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="UTF-8"><title>미션1</title>
<style>
  p { color: tomato; text-decoration: underline; }
</style></head>
<body><p>tomato 색상과 밑줄 테스트</p></body></html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('tomato') && code.toLowerCase().includes('underline'))
            return { success: true, message: "색상과 밑줄 설정 완료!" };
          return { success: false, message: "color: tomato; 와 text-decoration: underline; 을 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 2/4: text-shadow 그림자</h3>
            <p>h1 태그를 만들고 <code>text-shadow</code>를 사용해 <strong>3px 3px 5px gray</strong> 그림자를 적용하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="UTF-8"><title>미션2</title>
<style>
  h1 { text-shadow: 3px 3px 5px gray; }
</style></head>
<body><h1>그림자 효과</h1></body></html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('text-shadow') && code.includes('3px') && code.toLowerCase().includes('gray'))
            return { success: true, message: "텍스트 그림자 효과 완성!" };
          return { success: false, message: "text-shadow: 3px 3px 5px gray; 를 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 3/4: text-transform 대소문자</h3>
            <p>"hello world"를 적고 <code>text-transform: uppercase</code>로 모두 대문자로 바꾸세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="UTF-8"><title>미션3</title>
<style>
  p { text-transform: uppercase; }
</style></head>
<body><p>hello world</p></body></html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('text-transform') && code.toLowerCase().includes('uppercase'))
            return { success: true, message: "text-transform으로 대문자 변환 완료!" };
          return { success: false, message: "text-transform: uppercase; 를 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 4/4: letter-spacing</h3>
            <p>p 태그에 <code>letter-spacing: 10px</code>으로 글자 간격을 넓게 지정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="UTF-8"><title>미션4</title>
<style>
  p { letter-spacing: 10px; }
</style></head>
<body><p>글자 간격 테스트</p></body></html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('letter-spacing') && code.includes('10px'))
            return { success: true, message: "letter-spacing으로 글자 간격을 설정했습니다! 🎯" };
          return { success: false, message: "letter-spacing: 10px; 를 확인하세요." };
        }
      }
    ]
  },
  // ===================== 4. 문단 스타일 =====================
  {
    id: "css-04",
    category: "4. 문단 스타일",
    title: "4. 문단 스타일 (단락 정렬·간격)",
    theory: `
      <h3>direction: 텍스트 방향</h3>
      <p><code>ltr</code> (좌→우, 기본) / <code>rtl</code> (우→좌)</p>
      <h3>text-align: 텍스트 정렬</h3>
      <p><code>left | center | right | justify</code></p>
      <ul>
        <li><code>justify</code>: 양쪽 정렬 (좌우 여백 균등 배분)</li>
      </ul>
      <h3>line-height: 줄 간격</h3>
      <p><code>normal | px | em | %</code></p>
      <p>값이 클수록 줄 간격이 넓어집니다.</p>
      <h3>text-indent: 들여쓰기</h3>
      <p><code>text-indent: 20px;</code> — 첫 줄 들여쓰기</p>
    `,
    initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>문단 스타일</title>
    <style>
        .left   { text-align: left; }
        .center { text-align: center; }
        .right  { text-align: right; }
        .justify { text-align: justify; }

        #lh1 { line-height: normal; }
        #lh2 { line-height: 40px; }
        #lh3 { line-height: 3em; }

        #indent { text-indent: 30px; }

        .sample { border: 1px solid #ccc; padding: 10px; margin: 6px 0; }
    </style>
</head>
<body>
    <h1>문단 스타일</h1>
    <p class="sample left">왼쪽 정렬 (left)</p>
    <p class="sample center">가운데 정렬 (center)</p>
    <p class="sample right">오른쪽 정렬 (right)</p>
    <p class="sample justify">양쪽 정렬 (justify): 꽃이 거친 쓸쓸한 것이다. 피가 같이, 얼마나 뭇 힘차게 우리 것은 눈이 아니한 있는가? 이는 얼마나 봄바람을 우리의 같지 힘있다.</p>
    <hr>
    <p class="sample" id="lh1">기본 줄 간격 (normal): 꽃이 거친 쓸쓸한 것이다. 이는 얼마나 봄바람을 우리의 같지 힘있다.</p>
    <p class="sample" id="lh2">줄 간격 40px: 꽃이 거친 쓸쓸한 것이다. 이는 얼마나 봄바람을 우리의 같지 힘있다.</p>
    <p class="sample" id="lh3">줄 간격 3em: 꽃이 거친 쓸쓸한 것이다. 이는 얼마나 봄바람을 우리의 같지 힘있다.</p>
    <hr>
    <p class="sample" id="indent">들여쓰기 30px: 문단의 첫 번째 줄이 들여쓰기되어 있습니다. 이 효과는 text-indent 속성으로 지정합니다.</p>
</body>
</html>`,
    missions: [
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 1/3: text-align center</h3>
            <p>h1 태그를 만들고 <code>text-align: center</code>로 가운데 정렬하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="UTF-8"><title>미션1</title>
<style> h1 { text-align: center; } </style></head>
<body><h1>가운데 정렬 제목</h1></body></html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('text-align') && code.toLowerCase().includes('center'))
            return { success: true, message: "가운데 정렬 완성!" };
          return { success: false, message: "text-align: center; 를 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 2/3: line-height 줄 간격</h3>
            <p>본문 p 태그에 <code>line-height: 2</code>로 줄 간격을 넓게 지정하세요. (2는 폰트 크기의 2배)</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="UTF-8"><title>미션2</title>
<style> p { line-height: 2; } </style></head>
<body><p>줄 간격이 넓어진 텍스트입니다. 글이 여러 줄일 때 효과가 잘 보입니다. CSS line-height 속성 테스트입니다.</p></body></html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('line-height') && /line-height\s*:\s*2/.test(code))
            return { success: true, message: "line-height 2배 설정 완료!" };
          return { success: false, message: "line-height: 2; 를 확인하세요." };
        }
      },
      {
        practiceTheory: `
          <div class="mission-box">
            <h3>🚀 미션 3/3: text-indent 들여쓰기</h3>
            <p>p 태그에 <code>text-indent: 2em</code>으로 첫 줄 들여쓰기를 설정하세요.</p>
          </div>
        `,
        solutionCode: `<!DOCTYPE html>
<html lang="ko">
<head><meta charset="UTF-8"><title>미션3</title>
<style> p { text-indent: 2em; } </style></head>
<body><p>들여쓰기가 된 첫 줄입니다. 두 번째 줄은 들여쓰기가 되지 않습니다. text-indent 속성으로 첫 줄에만 적용됩니다.</p></body></html>`,
        validation: function(code) {
          if (code.toLowerCase().includes('text-indent') && code.includes('2em'))
            return { success: true, message: "text-indent 들여쓰기 완성! 🎯" };
          return { success: false, message: "text-indent: 2em; 를 확인하세요." };
        }
      }
    ]
  }
];
