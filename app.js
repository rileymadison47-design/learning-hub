'use strict';

const byId = id => document.getElementById(id);
const pointsAvailable = lesson.questions.reduce((sum, question) => sum + question.points, 0);
const isFirstLesson = lesson.id === 'met-101-atmosphere';
const key = isFirstLesson ? 'personal-learning-hub:v1' : `personal-learning-hub:v1:${lesson.id}`;
const lessonRecords = RecordData.forLesson(lesson.id, lesson.questions.map(question => question.points),
  lesson.quiz?.map(question => question.options.length));
let record = lessonRecords.blank();
let storageReadable = true;
try {
  const saved = localStorage.getItem(key);
  if (saved !== null) record = lessonRecords.parse(saved);
} catch {
  storageReadable = false;
  byId('storage-status').textContent = '기존 기록을 읽지 못했습니다. 이 세션에 작성한 내용은 JSON으로 보관할 수 있습니다. 올바른 백업을 가져오면 저장을 다시 시도합니다.';
}

const answers = [];
const scores = [];
lesson.questions.forEach(({ prompt, points, answer, rubric }, index) => {
  const card = document.createElement('div');
  card.className = 'question';
  const label = document.createElement('label');
  label.htmlFor = `answer-${index}`;
  label.textContent = `${index + 1}. ${prompt} (${points}${languageCopy('점', ' points')})`;
  const input = document.createElement('textarea');
  input.id = label.htmlFor;
  input.rows = 3;
  input.maxLength = 1500;
  input.addEventListener('input', () => {
    record.answers[index] = input.value;
    save();
  });
  answers.push(input);
  card.append(label, input);
  byId('questions').append(card);

  const model = document.createElement('p');
  model.textContent = `${index + 1}. ${answer} ${languageCopy('채점 기준', 'Scoring guide')} — ${rubric}`;
  byId('rubrics').append(model);
  const scoreLabel = document.createElement('label');
  scoreLabel.textContent = languageCopy(`${index + 1}번`, `Question ${index + 1}`);
  const select = document.createElement('select');
  select.setAttribute('aria-label', `${languageCopy(index + 1 + '번 점수', 'Score for question ' + (index + 1))}`);
  select.add(new Option(languageCopy('선택', 'Select'), ''));
  for (let point = 0; point <= points; point++) select.add(new Option(`${point} / ${points}`, String(point)));
  scores.push(select);
  scoreLabel.append(select);
  byId('score-inputs').append(scoreLabel);
});

function renderRecord() {
  answers.forEach((input, index) => { input.value = record.answers[index]; });
  scores.forEach((input, index) => { input.value = record.scores[index] ?? ''; });
  byId('notes').value = record.notes;
  byId('bookmark').checked = record.bookmarked;
  byId('progress').textContent = record.completed ? '1 / 1 레슨 완료' : '0 / 1 레슨 완료';
  const legacyScore = record.scores.length > 0 && record.scores.every(score => score !== null);
  const quizScore = record.quiz?.submitted ? record.quiz.choices.filter((choice, index) => choice === lesson.quiz[index].correct).length : null;
  byId('result').textContent = quizScore !== null ? `${quizScore} / ${lesson.quiz.length}점` :
    legacyScore ? `${record.scores.reduce((sum, value) => sum + value, 0)} / ${pointsAvailable}점${lesson.quiz ? ' · 이전 자기 채점' : ''}` : '채점 전';
  document.dispatchEvent(new Event('hub:record'));
}

function save({ restore = false } = {}) {
  if (!restore) record.updatedAt = new Date().toISOString();
  if (!storageReadable && !restore) return false;
  try {
    localStorage.setItem(key, JSON.stringify(record));
    storageReadable = true;
    byId('storage-status').textContent = '이 브라우저에 저장됨';
    return true;
  } catch {
    byId('storage-status').textContent = '브라우저에 저장할 수 없습니다. 페이지를 닫기 전에 JSON 백업을 내려받으세요.';
    return false;
  }
}
renderRecord();

byId('notes').addEventListener('input', event => {
  record.notes = event.target.value;
  save();
});
byId('bookmark').addEventListener('change', event => {
  record.bookmarked = event.target.checked;
  save();
});
byId('grade').addEventListener('click', () => {
  if (scores.some(select => select.value === '')) {
    byId('grade-status').textContent = '세 문항의 점수를 모두 선택해 주세요. 0점도 선택할 수 있습니다.';
    scores.find(select => select.value === '').focus();
    return;
  }
  record.scores = scores.map(select => Number(select.value));
  record.completed = true;
  const saved = save();
  renderRecord();
  byId('grade-status').textContent = saved ? '채점 결과와 완료 상태를 저장했습니다.' : '이 탭에 채점 결과를 반영했습니다. JSON 백업을 내려받으세요.';
});

byId('export').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([JSON.stringify(record, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `learning-hub-${isFirstLesson ? '' : lesson.id + '-'}${new Date().toISOString().slice(0, 10)}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
let pending;
let importRequest = 0;
function clearPending() {
  pending = undefined;
  byId('restore-panel').hidden = true;
  byId('import').value = '';
}
byId('import').addEventListener('change', async event => {
  const request = ++importRequest;
  const [file] = event.target.files;
  clearPending();
  byId('transfer-status').textContent = '';
  if (!file) return;
  try {
    if (file.size > 150000) throw new Error('백업 파일이 너무 큽니다.');
    const candidate = lessonRecords.parse(await file.text());
    if (request !== importRequest) return;
    pending = candidate;
    const date = pending.updatedAt ? new Date(pending.updatedAt).toLocaleString('ko-KR') : '날짜 없음';
    const answered = pending.quiz ? pending.quiz.choices.filter(choice => choice !== null).length : pending.answers.filter(answer => answer.trim()).length;
    const total = pending.quiz ? pending.quiz.choices.length : pending.answers.length;
    byId('restore-preview').textContent = `백업 미리보기 · ${date} · 답안 ${answered}/${total}개 · ${pending.completed ? '완료' : '진행 중'}. 교체하면 이 브라우저의 현재 기록을 덮어씁니다.`;
    byId('restore-panel').hidden = false;
    byId('restore').focus();
  } catch (error) {
    if (request === importRequest) byId('transfer-status').textContent = error.message;
  }
});
byId('cancel-restore').addEventListener('click', () => {
  clearPending();
  byId('transfer-status').textContent = '가져오기를 취소했습니다.';
  byId('import').focus();
});
byId('restore').addEventListener('click', () => {
  if (!pending) return;
  const previous = record;
  record = pending;
  if (!save({ restore: true })) {
    record = previous;
    byId('transfer-status').textContent = '이 백업을 저장할 수 없어 현재 기록을 유지했습니다.';
    return;
  }
  clearPending();
  renderRecord();
  byId('solutions').open = false;
  byId('grade-status').textContent = '';
  byId('transfer-status').textContent = '백업에서 학습 기록을 복원했습니다.';
  byId('import').focus();
});

window.addEventListener('storage', event => {
  if (event.key !== key && event.key !== null) return;
  try {
    record = event.newValue === null ? lessonRecords.blank() : lessonRecords.parse(event.newValue);
    storageReadable = true;
    renderRecord();
    byId('storage-status').textContent = '다른 탭에서 바뀐 기록을 불러왔습니다.';
  } catch {
    storageReadable = false;
    byId('storage-status').textContent = '다른 탭의 기록을 읽을 수 없습니다. 올바른 백업을 가져오면 저장을 다시 시도합니다.';
  }
});
