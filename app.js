// =====================================================
// CSS 워크스페이스 — 애플리케이션 로직
// =====================================================

// CodeMirror 에디터 (전역 변수로 선언, DOMContentLoaded 후 초기화)
let editor;
let isPracticeMode = false;
let currentLectureId = "css-01-1";
let currentMissionIndex = 0;

function updatePreview() {
    const previewFrame = document.getElementById('previewIframe');
    const previewDoc = previewFrame.contentDocument || previewFrame.contentWindow.document;
    const userCode = editor.getValue();
    previewDoc.open();
    previewDoc.write(userCode);
    previewDoc.close();
}

function loadLecture(lectureId, missionIdx = 0) {
    currentLectureId = lectureId;
    currentMissionIndex = missionIdx;
    const lecture = cssLectures.find(lec => lec.id === lectureId);
    if (!lecture) return;

    const missionNav = document.getElementById('missionNav');
    const prevMissionBtn = document.getElementById('prevMissionBtn');
    const nextMissionBtn = document.getElementById('nextMissionBtn');
    const missionProgress = document.getElementById('missionProgress');

    document.getElementById('theoryTitle').innerText = isPracticeMode ? '미션 가이드' : '이론 설명';

    if (isPracticeMode) {
        const hasMultipleMissions = Array.isArray(lecture.missions) && lecture.missions.length > 0;
        let missionData;
        if (hasMultipleMissions) {
            missionData = lecture.missions[currentMissionIndex];
            missionNav.style.display = 'flex';
            missionProgress.innerText = `${currentMissionIndex + 1} / ${lecture.missions.length}`;
            prevMissionBtn.disabled = currentMissionIndex === 0;
            nextMissionBtn.disabled = currentMissionIndex === (lecture.missions.length - 1);
        } else {
            missionData = { practiceTheory: lecture.practiceTheory, solutionCode: lecture.solutionCode, validation: lecture.validation };
            missionNav.style.display = 'none';
        }
        document.getElementById('theoryContent').innerHTML = missionData.practiceTheory || '<p>실습 미션이 아직 등록되지 않았습니다.</p>';
        editor.setValue('<!DOCTYPE html>\n<html lang="ko">\n<head>\n    <meta charset="UTF-8">\n    <title>실습</title>\n    <style>\n        /* 여기에 CSS를 작성하세요 */\n    </style>\n</head>\n<body>\n    <!-- 여기에 HTML을 작성하세요 -->\n\n</body>\n</html>');
    } else {
        missionNav.style.display = 'none';
        document.getElementById('theoryContent').innerHTML = lecture.theory;
        editor.setValue(lecture.initialCode);
    }

    document.querySelectorAll('.lesson-list li.sub-item').forEach(li => li.classList.remove('active'));
    const activeLi = document.getElementById('nav-' + lecture.id);
    if (activeLi) activeLi.classList.add('active');

    updatePreview();
}

function renderSidebar() {
    const ul = document.getElementById('lessonList');
    ul.innerHTML = '';
    let currentCategory = "";
    let currentGroupUl = null;

    cssLectures.forEach(lecture => {
        if (lecture.category !== currentCategory) {
            currentCategory = lecture.category;
            const categoryLi = document.createElement('li');
            categoryLi.className = 'category-title';
            categoryLi.innerText = currentCategory;
            ul.appendChild(categoryLi);

            currentGroupUl = document.createElement('ul');
            currentGroupUl.style.display = 'none';
            ul.appendChild(currentGroupUl);

            const targetUl = currentGroupUl;
            categoryLi.addEventListener('click', () => {
                targetUl.style.display = targetUl.style.display === 'none' ? 'block' : 'none';
            });
        }
        const li = document.createElement('li');
        li.id = 'nav-' + lecture.id;
        li.className = 'sub-item';
        li.innerText = lecture.title;
        li.addEventListener('click', () => loadLecture(lecture.id));
        currentGroupUl.appendChild(li);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    // CodeMirror 초기화
    editor = CodeMirror.fromTextArea(document.getElementById('htmlEditor'), {
        mode: 'htmlmixed',
        theme: 'dracula',
        lineNumbers: true,
        autoCloseTags: true,
        lineWrapping: true,
        tabSize: 2,
        indentWithTabs: false,
        extraKeys: { "Ctrl-Space": "autocomplete" }
    });

    editor.on('change', updatePreview);

    // 사이드바 열기/닫기
    const sidebarEl = document.getElementById('sidebar');
    document.getElementById('menuOpenBtn').addEventListener('click', () => sidebarEl.classList.toggle('open'));
    document.getElementById('menuCloseBtn').addEventListener('click', () => sidebarEl.classList.remove('open'));

    // 모드 전환
    const modeToggleBtn = document.getElementById('modeToggleBtn');
    const labelTheory = document.getElementById('modeLabelTheory');
    const labelPractice = document.getElementById('modeLabelPractice');
    const checkAnswerBtn = document.getElementById('checkAnswerBtn');
    const showAnswerBtn = document.getElementById('showAnswerBtn');

    modeToggleBtn.addEventListener('change', (e) => {
        isPracticeMode = e.target.checked;
        if (isPracticeMode) {
            labelPractice.classList.add('active');
            labelTheory.classList.remove('active');
            checkAnswerBtn.style.display = 'inline-block';
            showAnswerBtn.style.display = 'inline-block';
        } else {
            labelTheory.classList.add('active');
            labelPractice.classList.remove('active');
            checkAnswerBtn.style.display = 'none';
            showAnswerBtn.style.display = 'none';
        }
        loadLecture(currentLectureId);
    });

    // 이전/다음 미션
    document.getElementById('prevMissionBtn').addEventListener('click', () => {
        if (currentMissionIndex > 0) loadLecture(currentLectureId, currentMissionIndex - 1);
    });
    document.getElementById('nextMissionBtn').addEventListener('click', () => {
        const lecture = cssLectures.find(lec => lec.id === currentLectureId);
        if (lecture && lecture.missions && currentMissionIndex < lecture.missions.length - 1)
            loadLecture(currentLectureId, currentMissionIndex + 1);
    });

    // 정답 보기
    showAnswerBtn.addEventListener('click', () => {
        const lecture = cssLectures.find(lec => lec.id === currentLectureId);
        const missionData = (lecture && Array.isArray(lecture.missions)) ? lecture.missions[currentMissionIndex] : lecture;
        if (!missionData || !missionData.solutionCode) { alert("정답 코드가 등록되지 않았습니다."); return; }
        if (confirm("정답 코드를 에디터에 불러오시겠습니까?")) editor.setValue(missionData.solutionCode);
    });

    // 정답 확인
    checkAnswerBtn.addEventListener('click', () => {
        const lecture = cssLectures.find(lec => lec.id === currentLectureId);
        const missionData = (lecture && Array.isArray(lecture.missions)) ? lecture.missions[currentMissionIndex] : lecture;
        if (!missionData || !missionData.validation) { alert("채점 로직이 등록되지 않았습니다."); return; }
        const result = missionData.validation(editor.getValue());
        if (result.success) {
            confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            let msg = "🎉 정답입니다!\n" + result.message;
            if (lecture.missions && currentMissionIndex < lecture.missions.length - 1) {
                msg += "\n\n다음 미션으로 넘어갑니다!";
                setTimeout(() => { alert(msg); loadLecture(currentLectureId, currentMissionIndex + 1); }, 300);
            } else {
                setTimeout(() => alert(msg), 300);
            }
        } else {
            alert("오답입니다. ❌\n" + result.message);
        }
    });

    // 코드 복사
    document.getElementById('copyCodeBtn').addEventListener('click', () => {
        navigator.clipboard.writeText(editor.getValue())
            .then(() => alert('코드가 클립보드에 복사되었습니다!'))
            .catch(() => alert('복사에 실패했습니다.'));
    });

    // 초기 실행
    renderSidebar();
    loadLecture(cssLectures[0].id);
});
