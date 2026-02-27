// Part 3: 레이아웃 스타일 (display, padding/margin, position, float, flex)
cssLectures.push(
    {
        id: "css-08-1",
        category: "8. 레이아웃 스타일",
        title: "8-1. display 속성",
        theory: `
      <h3>display: 화면 배치 방법</h3>
      <ul>
        <li><code>block</code>: 블록 요소 (줄 전체 차지, width/height 적용)</li>
        <li><code>inline</code>: 인라인 요소 (내용 크기만, width/height 무시)</li>
        <li><code>inline-block</code>: 인라인처럼 배치 + 블록처럼 크기 지정</li>
        <li><code>none</code>: 화면에서 숨김 (공간도 사라짐)</li>
      </ul>
      <p>기본적으로 div는 block, span은 inline입니다.</p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>display 속성</title>
    <style>
        .block { display: block; width: 120px; height: 60px; background: salmon; margin: 4px; }
        .inline { display: inline; background: skyblue; padding: 5px; }
        .inline-block { display: inline-block; width: 100px; height: 60px; background: lightgreen; margin: 4px; vertical-align: top; }
        .hidden { display: none; }
    </style>
</head>
<body>
    <h3>block</h3>
    <div class="block">블록1</div>
    <div class="block">블록2</div>
    <h3>inline</h3>
    <span class="inline">인라인1</span>
    <span class="inline">인라인2</span>
    <h3>inline-block</h3>
    <div class="inline-block">인라인블록1</div>
    <div class="inline-block">인라인블록2</div>
    <div class="hidden">hidden (안 보임)</div>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: inline-block 가로 배치</h3><p>div 3개를 <code>inline-block</code>으로 만들어 가로로 나란히 배치하세요. 각각 다른 배경색을 주세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>.box{display:inline-block;width:80px;height:80px;vertical-align:top;}
.a{background:red}.b{background:blue}.c{background:green}</style></head>
<body><div class="box a"></div><div class="box b"></div><div class="box c"></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('inline-block')) return { success: true, message: "inline-block으로 가로 배치 완성!" };
                    return { success: false, message: "display: inline-block; 을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: span을 block으로</h3><p>span 태그에 <code>display: block</code>을 적용해 width와 height를 지정해보세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>span{display:block;width:150px;height:60px;background:orange;}</style></head>
<body><span>블록으로 변환된 span</span></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('display') && code.toLowerCase().includes('block') && /span/.test(code))
                        return { success: true, message: "span을 block으로 변환했습니다!" };
                    return { success: false, message: "span { display: block; } 을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: display: none 숨기기</h3><p>p 태그 2개를 만들고 두 번째 p에 <code>display: none</code>을 적용해 숨기세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>.hidden{display:none;}</style></head>
<body><p>보이는 문단</p><p class="hidden">숨겨진 문단</p></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('display') && code.toLowerCase().includes('none'))
                        return { success: true, message: "display: none으로 요소를 숨겼습니다! 🎯" };
                    return { success: false, message: "display: none; 을 확인하세요." };
                }
            }
        ]
    },
    {
        id: "css-08-2",
        category: "8. 레이아웃 스타일",
        title: "8-2. padding / margin (여백)",
        theory: `
      <h3>padding: 내부 여백 (테두리~내용 사이)</h3>
      <ul>
        <li><code>padding: 20px</code> — 전체</li>
        <li><code>padding: 상 우 하 좌</code> — 시계방향 순서</li>
        <li><code>padding-top / right / bottom / left</code></li>
      </ul>
      <h3>margin: 외부 여백 (요소 바깥)</h3>
      <ul>
        <li><code>margin: auto</code> — 수평 가운데 정렬</li>
        <li>margin도 padding과 같은 방향별 지정 가능</li>
      </ul>
      <p>padding은 배경색 영역에 포함, margin은 포함되지 않습니다.</p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>padding / margin</title>
    <style>
        .box { background: lightblue; border: 2px solid steelblue; width: 200px; }
        .p1 { padding: 20px; }
        .p2 { padding: 10px 30px; }
        .p3 { padding-top: 5px; padding-left: 40px; }

        .center { width: 200px; background: salmon; margin: 0 auto; }
        .m1 { margin: 20px; }
        .m2 { margin: 10px 0; }
    </style>
</head>
<body>
    <h3>padding</h3>
    <div class="box p1">padding: 20px (전체)</div>
    <div class="box p2">padding: 10px 30px (상하/좌우)</div>
    <div class="box p3">padding-top:5px left:40px</div>
    <hr>
    <h3>margin auto — 가운데 정렬</h3>
    <div class="center">margin: 0 auto</div>
    <div class="box m1">margin: 20px</div>
    <div class="box m2">margin: 10px 0</div>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/2: padding 지정</h3><p>div에 <code>padding: 30px</code>을 적용하고 배경색을 추가하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>div{padding:30px;background:lightyellow;border:1px solid #ccc;}</style></head>
<body><div>padding 30px 테스트</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('padding') && code.includes('30px'))
                        return { success: true, message: "padding 30px 적용 완료!" };
                    return { success: false, message: "padding: 30px; 을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/2: margin auto 가운데 정렬</h3><p>width 300px인 div를 <code>margin: 0 auto</code>로 화면 가운데 정렬하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>div{width:300px;background:lightgreen;margin:0 auto;padding:20px;}</style></head>
<body><div>가운데 정렬된 div</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('margin') && code.toLowerCase().includes('auto'))
                        return { success: true, message: "margin: auto로 가운데 정렬 완성! 🎯" };
                    return { success: false, message: "margin: 0 auto; 와 width를 확인하세요." };
                }
            }
        ]
    },
    {
        id: "css-08-3",
        category: "8. 레이아웃 스타일",
        title: "8-3. position 속성",
        theory: `
      <h3>position: 요소 배치 기준</h3>
      <ul>
        <li><code>static</code>: 기본값 (흐름대로)</li>
        <li><code>relative</code>: 자신의 원래 위치 기준으로 이동</li>
        <li><code>absolute</code>: 가장 가까운 position 지정 조상 기준</li>
        <li><code>fixed</code>: 뷰포트(화면) 기준으로 고정</li>
        <li><code>sticky</code>: 스크롤에 따라 fixed처럼 동작</li>
      </ul>
      <p>위치 지정: <code>top | right | bottom | left</code></p>
      <p>겹침 순서: <code>z-index</code> (값이 클수록 위에 표시)</p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>position 속성</title>
    <style>
        .wrap { position: relative; border: 2px solid #333; width: 300px; height: 200px; margin: 20px; }
        .box { width: 80px; height: 80px; background: salmon; display: flex; align-items: center; justify-content: center; }
        .static   { position: static; background: lightblue; }
        .relative { position: relative; top: 10px; left: 20px; background: lightgreen; }
        .absolute { position: absolute; top: 10px; right: 10px; background: orange; }
        .fixed-box { position: fixed; bottom: 10px; right: 10px; background: purple; color: white; padding: 10px; border-radius: 5px; }
    </style>
</head>
<body>
    <h3>position 비교</h3>
    <div class="wrap">
        <div class="box static">static</div>
        <div class="box relative">relative<br>top:10 left:20</div>
        <div class="box absolute">absolute<br>top:10 right:10</div>
    </div>
    <div class="fixed-box">fixed 버튼</div>
    <p style="margin-top:30px;">페이지 나머지 내용</p>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: relative 이동</h3><p>div에 <code>position: relative</code>로 <code>top: 20px, left: 30px</code>을 적용해 이동시키세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>div{position:relative;top:20px;left:30px;background:lightblue;width:100px;height:60px;}</style></head>
<body><div>relative 이동</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('relative') && code.includes('top') && code.includes('left'))
                        return { success: true, message: "relative 위치 이동 완성!" };
                    return { success: false, message: "position:relative; top, left를 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: absolute 배치</h3><p>부모 div에 <code>position: relative</code>를 주고, 자식 div를 <code>position: absolute; bottom: 0; right: 0</code>으로 우측 하단에 배치하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>
.parent{position:relative;width:200px;height:150px;background:#eee;border:1px solid #ccc;}
.child{position:absolute;bottom:0;right:0;background:coral;padding:5px;}
</style></head>
<body><div class="parent">부모<div class="child">자식</div></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('absolute') && code.toLowerCase().includes('relative'))
                        return { success: true, message: "absolute/relative 조합 완성!" };
                    return { success: false, message: "부모에 relative, 자식에 absolute를 설정하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: fixed 고정</h3><p>화면 오른쪽 하단에 고정되는 버튼을 <code>position: fixed; bottom: 20px; right: 20px</code>으로 만드세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>.btn{position:fixed;bottom:20px;right:20px;background:royalblue;color:white;padding:12px 20px;border-radius:30px;cursor:pointer;}</style></head>
<body><p>스크롤해도 버튼은 고정됩니다.</p><div class="btn">TOP ↑</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('fixed') && code.includes('bottom') && code.includes('right'))
                        return { success: true, message: "fixed로 고정 버튼 완성! 🎯" };
                    return { success: false, message: "position: fixed; bottom, right를 확인하세요." };
                }
            }
        ]
    },
    {
        id: "css-08-4",
        category: "8. 레이아웃 스타일",
        title: "8-4. float 속성",
        theory: `
      <h3>float: 요소를 좌/우로 띄움</h3>
      <ul>
        <li><code>float: left</code> — 왼쪽으로 이동, 주변 요소가 오른쪽을 채움</li>
        <li><code>float: right</code> — 오른쪽으로 이동</li>
        <li><code>float: none</code> — float 해제</li>
      </ul>
      <h3>clear: float 영향 해제</h3>
      <ul>
        <li><code>clear: left | right | both</code></li>
        <li>float 이후 요소에 clear를 적용해 float 영향을 벗어남</li>
      </ul>
      <p>현재는 Flexbox/Grid가 더 많이 쓰이지만, 기존 코드 이해를 위해 알아야 합니다.</p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>float 속성</title>
    <style>
        .box { width: 100px; height: 100px; margin: 5px; padding: 10px; }
        .fl { float: left; background: salmon; }
        .fr { float: right; background: skyblue; }
        .clear { clear: both; background: lightgreen; padding: 10px; }
    </style>
</head>
<body>
    <h3>float 좌/우 배치</h3>
    <div class="box fl">float left</div>
    <div class="box fl">float left</div>
    <div class="box fr">float right</div>
    <div class="clear">clear: both — float 해제 후 정상 흐름</div>
    <p>이 텍스트는 clear 이후 정상 위치에 옵니다.</p>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/2: float left로 가로 배치</h3><p>div 3개를 <code>float: left</code>로 가로로 나란히 배치하세요. 각각 다른 배경색을 주세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>.box{float:left;width:80px;height:80px;margin:5px;}
.a{background:red}.b{background:blue}.c{background:green}</style></head>
<body><div class="box a"></div><div class="box b"></div><div class="box c"></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('float') && code.toLowerCase().includes('left'))
                        return { success: true, message: "float left로 가로 배치 완성!" };
                    return { success: false, message: "float: left; 를 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/2: clear both</h3><p>float 요소 다음에 오는 div에 <code>clear: both</code>를 적용해 float 영향을 해제하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>.fl{float:left;width:80px;height:80px;background:coral;}
.clear{clear:both;background:lightgray;padding:10px;}</style></head>
<body><div class="fl">float</div><div class="fl">float</div><div class="clear">clear: both</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('clear') && code.toLowerCase().includes('both'))
                        return { success: true, message: "clear: both로 float 해제 완성! 🎯" };
                    return { success: false, message: "clear: both; 를 확인하세요." };
                }
            }
        ]
    },
    {
        id: "css-08-5",
        category: "8. 레이아웃 스타일",
        title: "8-5. Flexbox",
        theory: `
      <h3>Flexbox: 유연한 박스 레이아웃</h3>
      <p>부모에 <code>display: flex</code>를 지정하면 자식이 flex 아이템이 됩니다.</p>
      <h3>주요 부모 속성</h3>
      <ul>
        <li><code>flex-direction</code>: row(가로) | column(세로)</li>
        <li><code>justify-content</code>: 주축 정렬 — flex-start | center | flex-end | space-between | space-around</li>
        <li><code>align-items</code>: 교차축 정렬 — stretch | center | flex-start | flex-end</li>
        <li><code>flex-wrap</code>: wrap | nowrap (줄바꿈)</li>
        <li><code>gap</code>: 아이템 간격</li>
      </ul>
      <h3>자식 속성</h3>
      <ul>
        <li><code>flex</code>: 비율 분배 (예: flex:1)</li>
        <li><code>align-self</code>: 개별 교차축 정렬</li>
      </ul>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>Flexbox</title>
    <style>
        .container {
            display: flex;
            justify-content: space-between;
            align-items: center;
            gap: 10px;
            background: #f0f0f0;
            padding: 10px;
            border: 1px solid #ccc;
            margin-bottom: 15px;
        }
        .item { background: steelblue; color: white; padding: 20px; text-align: center; border-radius: 5px; }
        .item.grow { flex: 1; }

        .column { flex-direction: column; height: 200px; }
    </style>
</head>
<body>
    <h3>flex — space-between</h3>
    <div class="container">
        <div class="item">1</div>
        <div class="item">2</div>
        <div class="item">3</div>
    </div>
    <h3>flex — flex:1 비율 분배</h3>
    <div class="container">
        <div class="item grow">1 (flex:1)</div>
        <div class="item grow">2 (flex:1)</div>
        <div class="item grow">3 (flex:1)</div>
    </div>
    <h3>flex-direction: column</h3>
    <div class="container column">
        <div class="item">A</div>
        <div class="item">B</div>
    </div>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: flex 가운데 정렬</h3><p>div 컨테이너에 <code>display: flex; justify-content: center; align-items: center</code>로 자식 요소를 정중앙에 배치하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>
.wrap{display:flex;justify-content:center;align-items:center;height:200px;background:#eee;}
.box{background:coral;padding:20px;color:white;}
</style></head>
<body><div class="wrap"><div class="box">가운데!</div></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('flex') && code.toLowerCase().includes('center'))
                        return { success: true, message: "flexbox로 정중앙 정렬 완성!" };
                    return { success: false, message: "display:flex; justify-content:center; align-items:center; 를 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: space-between</h3><p>flex 컨테이너에 3개 박스를 <code>justify-content: space-between</code>으로 양 끝 + 가운데에 배치하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>
.wrap{display:flex;justify-content:space-between;background:#eee;padding:10px;}
.box{background:royalblue;color:white;width:80px;height:80px;display:flex;align-items:center;justify-content:center;}
</style></head>
<body><div class="wrap"><div class="box">1</div><div class="box">2</div><div class="box">3</div></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('space-between'))
                        return { success: true, message: "space-between 배치 완성!" };
                    return { success: false, message: "justify-content: space-between; 을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: flex:1 비율 분배</h3><p>flex 컨테이너 안에 3개 박스 모두 <code>flex: 1</code>을 적용해 균일하게 나눠가지게 하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>
.wrap{display:flex;gap:8px;background:#eee;padding:8px;}
.box{flex:1;background:mediumseagreen;color:white;padding:20px;text-align:center;}
</style></head>
<body><div class="wrap"><div class="box">A</div><div class="box">B</div><div class="box">C</div></div></body></html>`,
                validation: function (code) {
                    if (/flex\s*:\s*1/.test(code))
                        return { success: true, message: "flex:1로 균일한 비율 분배 완성! 🎯" };
                    return { success: false, message: "각 자식 박스에 flex: 1; 을 설정하세요." };
                }
            }
        ]
    }
);
