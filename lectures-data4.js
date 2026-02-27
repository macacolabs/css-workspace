// Part 4: 변형, 애니메이션, 시맨틱 태그
cssLectures.push(
    {
        id: "css-09-1",
        category: "9. 변형 (Transform)",
        title: "9-1. 트랜지션 (transition)",
        theory: `
      <h3>transition: 속성 값이 서서히 변하게</h3>
      <ul>
        <li><code>transition-duration</code>: 걸리는 시간 (예: 0.3s)</li>
        <li><code>transition-property</code>: 적용할 속성 (생략시 all)</li>
        <li><code>transition-timing-function</code>: ease | linear | ease-in | ease-out</li>
        <li><code>transition-delay</code>: 시작 지연 시간</li>
      </ul>
      <h3>단축 속성</h3>
      <p><code>transition: property duration timing-function delay;</code></p>
      <p>예: <code>transition: all 0.3s ease;</code></p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>트랜지션</title>
    <style>
        .box {
            width: 100px; height: 100px;
            background: steelblue; color: white;
            display: flex; align-items: center; justify-content: center;
            margin: 15px; cursor: pointer;
            transition: all 0.4s ease;
        }
        .box:hover {
            width: 200px;
            background: tomato;
            border-radius: 50%;
        }
        .box2 {
            width: 100px; height: 100px;
            background: seagreen; color: white;
            display: flex; align-items: center; justify-content: center;
            margin: 15px; cursor: pointer;
            transition-property: transform, background;
            transition-duration: 0.5s, 1s;
        }
        .box2:hover {
            transform: rotateZ(45deg);
            background: purple;
        }
    </style>
</head>
<body>
    <h3>마우스를 올려보세요</h3>
    <div class="box">all 0.4s ease</div>
    <div class="box2">개별 transition</div>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: hover 트랜지션</h3><p>div에 <code>transition: background 0.5s ease</code>를 주고, hover시 배경색을 <strong>coral</strong>로 변경하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>div{width:150px;height:80px;background:steelblue;transition:background 0.5s ease;cursor:pointer;}
div:hover{background:coral;}</style></head>
<body><div>hover me</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('transition') && code.toLowerCase().includes('coral'))
                        return { success: true, message: "트랜지션으로 부드러운 색상 변환 완성!" };
                    return { success: false, message: "transition 속성과 :hover의 coral 배경을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: 크기 변환 트랜지션</h3><p>div를 hover하면 <code>width</code>가 100px → 250px로 <strong>0.4s</strong> 동안 늘어나게 하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>div{width:100px;height:60px;background:royalblue;color:white;transition:width 0.4s;cursor:pointer;}
div:hover{width:250px;}</style></head>
<body><div>늘어나요</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('transition') && code.includes('0.4s'))
                        return { success: true, message: "width 트랜지션 완성!" };
                    return { success: false, message: "transition에 0.4s와 hover의 width 변경을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: 회전 트랜지션</h3><p>div를 hover하면 <code>transform: rotate(180deg)</code>로 <strong>0.6s</strong> 동안 회전하게 하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>div{width:100px;height:100px;background:orange;transition:transform 0.6s;cursor:pointer;}
div:hover{transform:rotate(180deg);}</style></head>
<body><div></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('rotate') && code.includes('0.6s'))
                        return { success: true, message: "회전 트랜지션 완성! 🎯" };
                    return { success: false, message: "transform: rotate(180deg); 와 transition 0.6s를 확인하세요." };
                }
            }
        ]
    },
    {
        id: "css-09-2",
        category: "9. 변형 (Transform)",
        title: "9-2. transform 변형 함수",
        theory: `
      <h3>transform: 2D 변형 함수</h3>
      <ul>
        <li><code>translate(x, y)</code>: 이동</li>
        <li><code>scale(x, y)</code>: 크기 변환 (1=기본, 2=2배)</li>
        <li><code>rotate(deg)</code>: 회전</li>
        <li><code>skew(xdeg, ydeg)</code>: 기울이기</li>
      </ul>
      <h3>3D 변형</h3>
      <ul>
        <li><code>rotateX(deg)</code>, <code>rotateY(deg)</code>, <code>rotateZ(deg)</code></li>
        <li><code>perspective</code>: 원근감 지정</li>
      </ul>
      <p>여러 함수를 조합: <code>transform: translate(10px) rotate(45deg);</code></p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>transform 변형</title>
    <style>
        .box { width: 80px; height: 80px; background: steelblue; color: white; display: inline-flex; align-items: center; justify-content: center; margin: 30px; font-size: 12px; text-align: center; }
        .t1 { transform: translate(20px, 10px); }
        .t2 { transform: scale(1.5); }
        .t3 { transform: rotate(45deg); }
        .t4 { transform: skew(20deg, 10deg); }
        .t5 { transform: translate(10px) rotate(30deg) scale(1.2); background: tomato; }
    </style>
</head>
<body>
    <h3>transform 변형 함수</h3>
    <div class="box t1">translate<br>20,10</div>
    <div class="box t2">scale<br>1.5</div>
    <div class="box t3">rotate<br>45deg</div>
    <div class="box t4">skew<br>20,10</div>
    <div class="box t5">조합</div>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/2: scale 확대</h3><p>div에 <code>transform: scale(2)</code>로 2배 크게 만드세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>.box{width:80px;height:80px;background:coral;transform:scale(2);margin:50px;}</style></head>
<body><div class="box"></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('scale(2)') || code.toLowerCase().includes('scale(2,'))
                        return { success: true, message: "scale(2)로 2배 확대 완성!" };
                    return { success: false, message: "transform: scale(2); 를 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/2: rotate + scale 조합</h3><p>div를 <code>rotate(45deg)</code>와 <code>scale(1.5)</code>를 동시에 적용하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>.box{width:80px;height:80px;background:royalblue;color:white;margin:60px;transform:rotate(45deg) scale(1.5);}</style></head>
<body><div class="box"></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('rotate') && code.toLowerCase().includes('scale'))
                        return { success: true, message: "rotate + scale 조합 완성! 🎯" };
                    return { success: false, message: "transform에 rotate와 scale을 함께 작성하세요." };
                }
            }
        ]
    },
    {
        id: "css-10",
        category: "10. 애니메이션",
        title: "10. 애니메이션 (animation)",
        theory: `
      <h3>@keyframes: 애니메이션 정의</h3>
      <pre>@keyframes 이름 {
  from { /* 시작 */ }
  to   { /* 끝 */ }
}</pre>
      <p>또는 백분율로: <code>0% { } 50% { } 100% { }</code></p>
      <h3>animation 속성 (요소에 적용)</h3>
      <ul>
        <li><code>animation-name</code>: keyframes 이름</li>
        <li><code>animation-duration</code>: 재생 시간</li>
        <li><code>animation-iteration-count</code>: 반복 횟수 (infinite)</li>
        <li><code>animation-direction</code>: normal | reverse | alternate</li>
        <li><code>animation-timing-function</code>: ease | linear 등</li>
      </ul>
      <h3>단축 속성</h3>
      <p><code>animation: 이름 시간 타이밍 딜레이 반복 방향;</code></p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>애니메이션</title>
    <style>
        @keyframes bounce {
            0%   { transform: translateY(0); }
            50%  { transform: translateY(-60px); }
            100% { transform: translateY(0); }
        }
        @keyframes colorChange {
            from { background: steelblue; }
            to   { background: tomato; border-radius: 50%; }
        }
        .ball {
            width: 80px; height: 80px;
            background: steelblue; border-radius: 50%;
            margin: 80px auto;
            animation: bounce 1s ease infinite;
        }
        .box {
            width: 100px; height: 100px;
            margin: 20px auto;
            animation: colorChange 2s ease alternate infinite;
        }
    </style>
</head>
<body>
    <h3>bounce 애니메이션</h3>
    <div class="ball"></div>
    <h3>color + shape 변화</h3>
    <div class="box"></div>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: 색상 변화 애니메이션</h3><p>@keyframes로 배경색이 blue → red로 바뀌는 애니메이션을 만들고, div에 2s 무한 반복으로 적용하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>
@keyframes colorAnim { from{background:blue;} to{background:red;} }
div{width:100px;height:100px;animation:colorAnim 2s infinite alternate;}
</style></head>
<body><div></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('@keyframes') && code.toLowerCase().includes('infinite'))
                        return { success: true, message: "색상 변화 애니메이션 완성!" };
                    return { success: false, message: "@keyframes 정의와 animation 속성에 infinite를 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: 이동 애니메이션</h3><p>@keyframes로 <code>translateX(0) → translateX(200px)</code>로 이동하는 애니메이션을 만들고, 1.5s alternate infinite로 적용하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>
@keyframes move { from{transform:translateX(0);} to{transform:translateX(200px);} }
div{width:80px;height:80px;background:royalblue;animation:move 1.5s ease alternate infinite;}
</style></head>
<body><div></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('translatex') && code.includes('1.5s'))
                        return { success: true, message: "이동 애니메이션 완성!" };
                    return { success: false, message: "translateX 이동과 1.5s 설정을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: 복합 애니메이션</h3><p>0%에서 배경 green, 50%에서 yellow + scale(1.3), 100%에서 배경 blue로 돌아오는 3단계 애니메이션을 만드세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>
@keyframes multi {
  0%   { background: green; }
  50%  { background: yellow; transform: scale(1.3); }
  100% { background: blue; }
}
div { width: 100px; height: 100px; animation: multi 2s linear infinite; }
</style></head>
<body><div></div></body></html>`,
                validation: function (code) {
                    if (code.includes('0%') && code.includes('50%') && code.includes('100%'))
                        return { success: true, message: "3단계 복합 애니메이션 완성! 🎯" };
                    return { success: false, message: "0%, 50%, 100% 세 단계를 모두 정의했는지 확인하세요." };
                }
            }
        ]
    },
    {
        id: "css-11",
        category: "11. 시맨틱 태그",
        title: "11. 시맨틱 태그와 페이지 레이아웃",
        theory: `
      <h3>시맨틱(Semantic) 태그란?</h3>
      <p>의미를 담은 HTML 태그. 검색엔진과 스크린리더가 구조를 이해할 수 있습니다.</p>
      <ul>
        <li><code>&lt;header&gt;</code>: 머리말 (로고, 내비게이션 포함)</li>
        <li><code>&lt;nav&gt;</code>: 메뉴, 링크 모음</li>
        <li><code>&lt;main&gt;</code>: 문서의 핵심 콘텐츠</li>
        <li><code>&lt;section&gt;</code>: 주제별 구역</li>
        <li><code>&lt;article&gt;</code>: 독립적인 콘텐츠 단위 (기사, 포스트)</li>
        <li><code>&lt;aside&gt;</code>: 사이드바 (광고, 관련 링크)</li>
        <li><code>&lt;footer&gt;</code>: 바닥글 (저작권, 연락처)</li>
      </ul>
      <p>CSS로 각 시맨틱 태그에 스타일을 입혀 레이아웃을 구성합니다.</p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>시맨틱 태그 레이아웃</title>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: sans-serif; }
        header { background: #2c3e50; color: white; padding: 15px 20px; }
        nav { background: #34495e; color: white; width: 160px; min-height: 300px; float: left; padding: 15px; }
        nav a { display: block; color: #ccc; text-decoration: none; padding: 5px 0; }
        nav a:hover { color: white; }
        main { margin-left: 160px; padding: 20px; min-height: 300px; }
        section { margin-bottom: 20px; }
        article { background: #f9f9f9; border: 1px solid #ddd; padding: 15px; margin: 10px 0; border-radius: 5px; }
        aside { background: #ecf0f1; padding: 15px; border-left: 3px solid #3498db; margin-top: 20px; }
        footer { background: #2c3e50; color: #aaa; text-align: center; padding: 15px; clear: both; }
    </style>
</head>
<body>
    <header><h1>🎨 CSS 학습 사이트</h1></header>
    <nav>
        <a href="#">선택자</a>
        <a href="#">글꼴</a>
        <a href="#">레이아웃</a>
        <a href="#">애니메이션</a>
    </nav>
    <main>
        <section>
            <h2>오늘의 학습</h2>
            <article><h3>시맨틱 태그</h3><p>의미 있는 태그로 구조를 잡읍시다.</p></article>
            <article><h3>Flexbox</h3><p>현대적인 레이아웃 방법입니다.</p></article>
        </section>
        <aside>💡 TIP: 시맨틱 태그는 SEO와 접근성에 중요합니다.</aside>
    </main>
    <footer><p>© 2024 CSS 학습 — All Rights Reserved</p></footer>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: 기본 레이아웃 구성</h3><p>header, main, footer를 만들고 CSS로 각각 배경색을 지정하세요: header는 <strong>navy</strong>, footer는 <strong>gray</strong>.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>header{background:navy;color:white;padding:15px;}main{padding:20px;min-height:200px;}footer{background:gray;color:white;padding:15px;text-align:center;}</style></head>
<body><header><h1>헤더</h1></header><main><p>메인 콘텐츠</p></main><footer><p>푸터</p></footer></body></html>`,
                validation: function (code) {
                    if (code.includes('<header') && code.includes('<main') && code.includes('<footer') && code.toLowerCase().includes('navy'))
                        return { success: true, message: "header/main/footer 레이아웃 완성!" };
                    return { success: false, message: "header, main, footer 태그와 navy 색상을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: nav 메뉴 만들기</h3><p>header 안에 nav를 넣고, a 태그로 메뉴 3개를 만드세요. a 태그의 밑줄을 없애고 색상을 white로 지정하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>header{background:#333;padding:15px;}nav a{color:white;text-decoration:none;margin-right:15px;}</style></head>
<body><header><nav><a href="#">홈</a><a href="#">소개</a><a href="#">연락처</a></nav></header></body></html>`,
                validation: function (code) {
                    if (code.includes('<nav') && code.toLowerCase().includes('text-decoration') && code.toLowerCase().includes('none'))
                        return { success: true, message: "nav 메뉴 완성!" };
                    return { success: false, message: "nav 태그와 a의 text-decoration: none; 을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: article 카드 스타일</h3><p>section 안에 article 2개를 만들어 각각 배경 흰색, 테두리, 그림자, 패딩으로 카드 스타일을 만드세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>article{background:white;border:1px solid #ddd;box-shadow:2px 2px 8px rgba(0,0,0,0.1);padding:20px;margin:10px 0;border-radius:8px;}</style></head>
<body><section><article><h3>카드1</h3><p>첫 번째 카드입니다.</p></article><article><h3>카드2</h3><p>두 번째 카드입니다.</p></article></section></body></html>`,
                validation: function (code) {
                    if (code.includes('<article') && code.toLowerCase().includes('box-shadow') && code.toLowerCase().includes('border'))
                        return { success: true, message: "article 카드 레이아웃 완성! 🎯" };
                    return { success: false, message: "article 태그와 box-shadow, border를 확인하세요." };
                }
            }
        ]
    }
);
