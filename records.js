'use strict';

function recordFormat(expectedLessonId, limits) {
  function blank() {
    return { version: 1, lessonId: expectedLessonId, answers: limits.map(() => ''),
      scores: limits.map(() => null), completed: false, notes: '', bookmarked: false, updatedAt: null };
  }
  function validate(data) {
    const validText = value => typeof value === 'string' && value.length <= 1500;
    if (!data || data.version !== 1 || data.lessonId !== expectedLessonId ||
        !Array.isArray(data.answers) || data.answers.length !== limits.length || !data.answers.every(validText) ||
        !Array.isArray(data.scores) || data.scores.length !== limits.length ||
        !data.scores.every((score, index) => score === null || Number.isInteger(score) && score >= 0 && score <= limits[index]) ||
        typeof data.completed !== 'boolean' || data.completed !== data.scores.every(score => score !== null) ||
        !validText(data.notes) || typeof data.bookmarked !== 'boolean' ||
        !(data.updatedAt === null || typeof data.updatedAt === 'string' &&
          /^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(data.updatedAt) &&
          Number.isFinite(Date.parse(data.updatedAt)))) {
      throw new Error('이 레슨의 올바른 버전 1 백업 파일을 선택해 주세요.');
    }
    const { version, lessonId, answers, scores, completed, notes, bookmarked, updatedAt } = data;
    return { version, lessonId, answers, scores, completed, notes, bookmarked, updatedAt };
  }
  function parse(raw) {
    if (typeof raw !== 'string' || raw.length > 45000) throw new Error('백업이 너무 큽니다.');
    let data;
    try { data = JSON.parse(raw); }
    catch { throw new Error('JSON 백업을 읽을 수 없습니다.'); }
    return validate(data);
  }
  return { blank, parse, validate };
}

const RecordData = { ...recordFormat('met-101-atmosphere', [2, 3, 3]), forLesson: recordFormat };
