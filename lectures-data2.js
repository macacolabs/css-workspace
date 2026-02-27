// Part 2: 목록, 배경, 테두리 스타일
cssLectures.push(
    {
        id: "css-05",
        category: "5. 목록 스타일",
        title: "5. 목록 스타일 (list-style)",
        theory: `
      <h3>list-style-type: 목록 기호 변경</h3>
      <ul>
        <li>순서 없는 목록: <code>disc | circle | square | none</code></li>
        <li>순서 있는 목록: <code>decimal | decimal-leading-zero | lower-roman | upper-roman | lower-alpha | upper-alpha</code></li>
      </ul>
      <h3>list-style-image: 이미지로 기호 대체</h3>
      <p><code>list-style-image: url("경로");</code></p>
      <h3>list-style-position: 기호 위치</h3>
      <p><code>outside</code>(기본, 바깥) / <code>inside</code>(안쪽)</p>
      <h3>list-style 단축 속성</h3>
      <p><code>list-style: type position image;</code></p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>목록 스타일</title>
    <style>
        #disc   { list-style-type: disc; }
        #circle { list-style-type: circle; }
        #square { list-style-type: square; }
        #none   { list-style-type: none; }

        #decimal { list-style-type: decimal; }
        #zero    { list-style-type: decimal-leading-zero; }
        #roman   { list-style-type: lower-roman; }
        #alpha   { list-style-type: upper-alpha; }
    </style>
</head>
<body>
    <h1>목록 스타일</h1>
    <h3>순서 없는 목록 (ul)</h3>
    <ul id="disc">  <li>disc(기본)</li><li>HTML</li><li>CSS</li></ul>
    <ul id="circle"><li>circle</li><li>HTML</li><li>CSS</li></ul>
    <ul id="square"><li>square</li><li>HTML</li><li>CSS</li></ul>
    <ul id="none">  <li>none</li><li>HTML</li><li>CSS</li></ul>
    <hr>
    <h3>순서 있는 목록 (ol)</h3>
    <ol id="decimal"><li>decimal</li><li>HTML</li><li>CSS</li></ol>
    <ol id="zero">   <li>leading-zero</li><li>HTML</li><li>CSS</li></ol>
    <ol id="roman">  <li>lower-roman</li><li>HTML</li><li>CSS</li></ol>
    <ol id="alpha">  <li>upper-alpha</li><li>HTML</li><li>CSS</li></ol>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: 기호 없애기</h3><p>ul 목록의 기호를 <code>list-style-type: none</code>으로 없애고, 항목 3개를 추가하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>ul { list-style-type: none; padding: 0; }</style></head>
<body><ul><li>항목1</li><li>항목2</li><li>항목3</li></ul></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('list-style-type') && code.toLowerCase().includes('none'))
                        return { success: true, message: "목록 기호를 제거했습니다!" };
                    return { success: false, message: "list-style-type: none; 을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: 로마 숫자 목록</h3><p>ol 목록을 소문자 로마 숫자(<code>lower-roman</code>)로 표시하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>ol { list-style-type: lower-roman; }</style></head>
<body><ol><li>일번</li><li>이번</li><li>삼번</li></ol></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('lower-roman'))
                        return { success: true, message: "로마 숫자 목록 완성!" };
                    return { success: false, message: "list-style-type: lower-roman; 을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: square 기호</h3><p>ul 목록의 기호를 <code>square</code>로 바꾸고 항목을 3개 추가하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>ul { list-style-type: square; }</style></head>
<body><ul><li>HTML</li><li>CSS</li><li>JavaScript</li></ul></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('square'))
                        return { success: true, message: "square 기호 목록 완성! 🎯" };
                    return { success: false, message: "list-style-type: square; 를 확인하세요." };
                }
            }
        ]
    },
    {
        id: "css-06",
        category: "6. 배경 스타일",
        title: "6. 배경 스타일 (background)",
        theory: `
      <h3>background-color: 배경색</h3>
      <p><code>색상명 | #hex | rgb() | rgba() | hsl()</code></p>
      <h3>background-image: 배경 이미지</h3>
      <p><code>background-image: url("경로");</code></p>
      <h3>background-repeat: 반복 방식</h3>
      <p><code>repeat | repeat-x | repeat-y | no-repeat</code></p>
      <h3>background-size: 이미지 크기</h3>
      <p><code>auto | cover | contain | px/%</code></p>
      <h3>background-position: 이미지 위치</h3>
      <p><code>left/center/right top/center/bottom | x% y% | xpx ypx</code></p>
      <h3>background-attachment: 스크롤 고정</h3>
      <p><code>scroll</code>(기본) / <code>fixed</code>(뷰포트 고정)</p>
      <h3>background-clip: 배경 적용 범위</h3>
      <p><code>border-box | padding-box | content-box</code></p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>배경 스타일</title>
    <style>
        .box {
            width: 300px; height: 100px;
            margin: 10px; padding: 15px;
            border: 3px dashed #999;
        }
        #bg1 { background-color: lightyellow; }
        #bg2 { background-color: rgba(0, 150, 255, 0.3); }
        #bg3 { background-color: hsl(280, 70%, 80%); }

        #clip1 { background-color: hotpink; background-clip: border-box; }
        #clip2 { background-color: hotpink; background-clip: padding-box; }
        #clip3 { background-color: hotpink; background-clip: content-box; }
    </style>
</head>
<body>
    <h1>배경색과 배경 이미지</h1>
    <div class="box" id="bg1">배경색: lightyellow</div>
    <div class="box" id="bg2">배경색: rgba(0,150,255,0.3)</div>
    <div class="box" id="bg3">배경색: hsl(280,70%,80%)</div>
    <hr>
    <h3>background-clip 범위 비교</h3>
    <div class="box" id="clip1">border-box (테두리 포함)</div>
    <div class="box" id="clip2">padding-box (패딩 포함)</div>
    <div class="box" id="clip3">content-box (내용만)</div>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: 배경색 지정</h3><p>div에 <code>background-color: lightcoral</code>을 적용하고 width 200px, height 100px로 만드세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>div { background-color: lightcoral; width: 200px; height: 100px; }</style></head>
<body><div>배경색 테스트</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('background-color') && code.toLowerCase().includes('lightcoral'))
                        return { success: true, message: "배경색 설정 완료!" };
                    return { success: false, message: "background-color: lightcoral; 를 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: rgba 배경</h3><p>div에 <code>background-color: rgba(0, 100, 255, 0.4)</code>로 반투명 파란 배경을 만드세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>div { background-color: rgba(0,100,255,0.4); width: 200px; height: 100px; }</style></head>
<body><div>반투명 배경</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('rgba'))
                        return { success: true, message: "rgba로 반투명 배경 완성!" };
                    return { success: false, message: "rgba() 형태의 배경색을 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: no-repeat 배경 이미지</h3><p>div에 배경 이미지를 URL로 넣고 <code>background-repeat: no-repeat</code>, <code>background-size: cover</code>를 적용하세요. (이미지는 아무 URL 사용 가능)</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>
div {
  width: 300px; height: 200px;
  background-image: url("https://picsum.photos/300/200");
  background-repeat: no-repeat;
  background-size: cover;
}
</style></head>
<body><div></div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('background-image') && code.toLowerCase().includes('no-repeat') && code.toLowerCase().includes('cover'))
                        return { success: true, message: "배경 이미지 속성 3종 세트 완성! 🎯" };
                    return { success: false, message: "background-image, background-repeat: no-repeat, background-size: cover 를 확인하세요." };
                }
            }
        ]
    },
    {
        id: "css-07",
        category: "7. 테두리 스타일",
        title: "7. 테두리 스타일 (border)",
        theory: `
      <h3>border-style: 테두리 모양</h3>
      <p><code>none | hidden | dotted | dashed | solid | double | groove | ridge | inset | outset</code></p>
      <h3>border-width: 두께</h3>
      <p><code>thin | medium | thick | px</code></p>
      <h3>border-color: 색상</h3>
      <p>각 방향별 지정: <code>border-top-color</code> 등</p>
      <h3>border 단축 속성</h3>
      <p><code>border: 두께 스타일 색상;</code> 예: <code>border: 2px solid red</code></p>
      <h3>border-radius: 모서리 둥글게</h3>
      <p><code>border-radius: 10px;</code> (원형: 50%)</p>
      <h3>box-shadow: 박스 그림자</h3>
      <p><code>box-shadow: 가로 세로 번짐 확산 색상;</code></p>
    `,
        initialCode: `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <title>테두리 스타일</title>
    <style>
        div {
            width: 120px; height: 80px;
            margin: 10px; display: inline-block;
            vertical-align: top;
        }
        .b1 { border: 3px solid black; }
        .b2 { border: 3px dotted blue; }
        .b3 { border: 3px dashed red; }
        .b4 { border: 3px double green; }
        .b5 { border: 3px groove purple; }
        .b6 { border: 3px ridge orange; }

        .round1 { border: 2px solid black; border-radius: 10px; }
        .round2 { border: 2px solid black; border-radius: 50%; }

        .shadow { border: 2px solid #ccc; box-shadow: 5px 5px 10px rgba(0,0,0,0.3); }
    </style>
</head>
<body>
    <h1>테두리 스타일</h1>
    <div class="b1">solid</div>
    <div class="b2">dotted</div>
    <div class="b3">dashed</div>
    <div class="b4">double</div>
    <div class="b5">groove</div>
    <div class="b6">ridge</div>
    <br><br>
    <h3>border-radius</h3>
    <div class="round1">radius 10px</div>
    <div class="round2">원형 50%</div>
    <br><br>
    <h3>box-shadow</h3>
    <div class="shadow">그림자 효과</div>
</body>
</html>`,
        missions: [
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 1/3: border 단축 속성</h3><p>div에 <code>border: 3px solid tomato</code>를 지정하고 width 150px, height 80px를 설정하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션1</title>
<style>div { border: 3px solid tomato; width: 150px; height: 80px; }</style></head>
<body><div>테두리 테스트</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('solid') && code.toLowerCase().includes('tomato'))
                        return { success: true, message: "border 단축 속성 완성!" };
                    return { success: false, message: "border: 3px solid tomato; 를 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 2/3: border-radius로 원 만들기</h3><p>div를 width/height 100px로 만들고 <code>border-radius: 50%</code>를 적용해 원을 만드세요. 배경색도 추가하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션2</title>
<style>div { width: 100px; height: 100px; border-radius: 50%; background: royalblue; }</style></head>
<body><div></div></body></html>`,
                validation: function (code) {
                    if (code.includes('border-radius') && code.includes('50%'))
                        return { success: true, message: "원을 만들었습니다! border-radius: 50% 활용!" };
                    return { success: false, message: "border-radius: 50%; 와 같은 width/height를 확인하세요." };
                }
            },
            {
                practiceTheory: `<div class="mission-box"><h3>🚀 미션 3/3: box-shadow</h3><p>div에 <code>box-shadow: 4px 4px 8px gray</code>를 적용하세요. 테두리와 배경색도 추가하세요.</p></div>`,
                solutionCode: `<!DOCTYPE html>
<html lang="ko"><head><meta charset="UTF-8"><title>미션3</title>
<style>div { width: 150px; height: 80px; background: white; border: 1px solid #ccc; box-shadow: 4px 4px 8px gray; }</style></head>
<body><div>그림자 카드</div></body></html>`,
                validation: function (code) {
                    if (code.toLowerCase().includes('box-shadow') && code.toLowerCase().includes('gray'))
                        return { success: true, message: "box-shadow로 카드 효과 완성! 🎯" };
                    return { success: false, message: "box-shadow: 4px 4px 8px gray; 를 확인하세요." };
                }
            }
        ]
    }
);
