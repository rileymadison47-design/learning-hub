'use strict';

const languageCopy = (ko, en) => document.documentElement.lang === 'en' ? en : ko;

{
  const study = metStudy[lesson.id];
  if (study) {
    lesson.quiz = study.quiz.map(([prompt, options, correct, feedback]) => ({ prompt, options, correct, feedback }));
    document.addEventListener('DOMContentLoaded', () => {
      const create = (tag, copy, className) => {
        const node = document.createElement(tag);
        if (copy !== undefined) node.textContent = copy;
        if (className) node.className = className;
        return node;
      };
      const main = document.getElementById('lesson');
      const lessonTitle = main.querySelector('h2');
      const lab = main.querySelector('.lab');
      const labContainer = lab.closest('#astronomy-lab') || lab;
      main.querySelector('.eyebrow').textContent = labContainer.hidden ? languageCopy("개념 노트", "Concept notes") : languageCopy("개념 노트 · 그림 실습", "Concept notes \u00b7 Visual practice");
      const goal = create('aside', undefined, 'study-goals');
      const goalList = create('ul');
      study.goals.forEach(item => goalList.append(create('li', item)));
      goal.append(create('h3', languageCopy("이 레슨에서 할 수 있게 되는 것", "Learning objectives")), goalList);
      lessonTitle.after(goal);

      const reading = create('div', undefined, 'study-reading');
      study.chapters.forEach(([title, ...paragraphs]) => {
        const section = create('section', undefined, 'study-chapter');
        section.append(create('h3', title), ...paragraphs.map(copy => create('p', copy)));
        reading.append(section);
      });
      const labHeading = labContainer === lab && Array.from(main.querySelectorAll('h3')).filter(heading =>
        heading.compareDocumentPosition(lab) & Node.DOCUMENT_POSITION_FOLLOWING).at(-1);
      (labHeading || labContainer).before(reading);

      const [title, task, answer] = study.guided;
      const exercise = create('aside', undefined, 'study-guided');
      const solution = create('details');
      solution.append(create('summary', languageCopy("예상한 뒤 해설 보기", "Show the worked answer")), create('p', answer));
      exercise.append(create('h3', title), create('p', task), solution);
      labContainer.after(exercise);

      if (study.sources.length) {
        const source = create('p', languageCopy("심화 노트 출처 · ", "Further reading \u00b7 "), 'source');
        study.sources.forEach(([label, url], index) => {
          if (index) source.append(' · ');
          const anchor = create('a', label);
          anchor.href = url;
          source.append(anchor);
        });
        main.append(source);
      }
      const worksheet = document.getElementById('worksheet');
      const worksheetTitle = document.getElementById('worksheet-title');
      worksheet.querySelector('.eyebrow').textContent = languageCopy('상황형 객관식 · ' + lesson.quiz.length + '문항', 'Multiple choice · ' + lesson.quiz.length + ' questions');
      worksheetTitle.textContent = languageCopy("개념 확인과 적용", "Check your understanding");
      const originalIntro = worksheetTitle.nextElementSibling;
      originalIntro.hidden = true;
      for (const selector of ['#questions', '#solutions', '.grading']) worksheet.querySelector(selector).hidden = true;
      const lead = create('p', languageCopy("각 상황에서 가장 타당한 설명을 하나 고르세요. 제출하면 모든 문제의 정답과 이유가 보여요. 선택한 답은 브라우저와 JSON 백업에 포함됩니다.", "Choose one answer for each scenario. Submit to see the correct choices and explanations. Your choices are stored in this browser and included in your JSON backup."));
      const quizPanel = create('div', undefined, 'study-quiz');
      quizPanel.id = 'study-quiz';
      const status = create('p', undefined, 'study-quiz-status');
      status.id = 'quiz-status';
      status.setAttribute('role', 'status');
      const submit = create('button', languageCopy("답안 제출하고 해설 보기", "Submit answers and show explanations"));
      submit.id = 'quiz-submit';
      submit.type = 'button';
      const retry = create('button', languageCopy("선택을 초기화하고 다시 풀기", "Clear selections and try again"));
      retry.id = 'quiz-retry';
      retry.type = 'button';
      const actions = create('div', undefined, 'actions');
      actions.append(submit, retry);
      const legacy = create('details', undefined, 'panel');
      const legacyCopy = create('div');
      legacy.append(create('summary', languageCopy("이전에 작성한 서술형 기록 보기", "Show earlier written work")), legacyCopy);
      worksheet.append(lead, quizPanel, status, actions, legacy);

      function blankQuiz() {
        return { choices: lesson.quiz.map(() => null), submitted: false };
      }
      const cards = lesson.quiz.map(({ prompt, options, correct, feedback }, index) => {
        const fieldset = create('fieldset', undefined, 'study-question');
        fieldset.append(create('legend', (index + 1) + '. ' + prompt));
        const inputs = options.map((option, choice) => {
          const label = create('label');
          const input = create('input');
          input.type = 'radio';
          input.name = 'study-answer-' + index;
          input.value = String(choice);
          input.addEventListener('change', () => {
            record.quiz ??= blankQuiz();
            record.quiz.choices[index] = choice;
            save();
            countAnswers();
          });
          label.append(input, create('span', option));
          fieldset.append(label);
          return input;
        });
        const explanation = create('p', undefined, 'study-feedback');
        explanation.hidden = true;
        fieldset.append(explanation);
        quizPanel.append(fieldset);
        return { inputs, explanation, correct, feedback, options };
      });

      function countAnswers() {
        const filled = record.quiz?.choices.filter(choice => choice !== null).length || 0;
        status.textContent = filled + languageCopy(" / ", " / ") + lesson.quiz.length + languageCopy("문항 선택", " answered");
      }

      function displayQuiz() {
        const quiz = record.quiz || blankQuiz();
        cards.forEach(({ inputs, explanation, correct, feedback, options }, index) => {
          inputs.forEach((input, choice) => {
            input.checked = quiz.choices[index] === choice;
            input.disabled = quiz.submitted;
          });
          explanation.hidden = !quiz.submitted;
          if (quiz.submitted) {
            const accurate = quiz.choices[index] === correct;
            explanation.dataset.correct = String(accurate);
            explanation.textContent = (accurate ? languageCopy("정답. ", "Correct. ") : languageCopy("오답. ", "Incorrect. ")) + languageCopy("정답은 “", "Correct answer: \u201c") + options[correct] + '”. ' + feedback;
          }
        });
        retry.hidden = !quiz.submitted;
        submit.hidden = quiz.submitted;
        if (quiz.submitted) {
          const correct = quiz.choices.filter((choice, index) => choice === lesson.quiz[index].correct).length;
          status.textContent = correct + languageCopy(" / ", " / ") + lesson.quiz.length + languageCopy("점 · 각 문항의 해설을 확인하세요.", " points \u00b7 Review the explanations.");
        } else countAnswers();
        legacy.hidden = !record.answers.some(answer => answer.trim());
        legacyCopy.replaceChildren();
        record.answers.forEach((answer, index) => {
          if (answer.trim()) legacyCopy.append(create('p', (index + 1) + '. ' + answer));
        });
      }

      submit.addEventListener('click', () => {
        const quiz = record.quiz || blankQuiz();
        const missing = quiz.choices.indexOf(null);
        if (missing >= 0) {
          status.textContent = (missing + 1) + languageCopy("번부터 선택하지 않은 답안이 있어요.", " is the first unanswered question.");
          cards[missing].inputs[0].focus();
          return;
        }
        quiz.submitted = true;
        record.quiz = quiz;
        record.completed = true;
        const saved = save();
        renderRecord();
        if (!saved) status.append(languageCopy(" 브라우저에 저장되지 않았으니 JSON을 내려받으세요.", " This could not be saved in the browser. Download a JSON backup."));
        status.setAttribute('tabindex', '-1');
        status.focus();
      });

      retry.addEventListener('click', () => {
        record.quiz = blankQuiz();
        record.completed = record.scores.every(score => score !== null);
        save();
        renderRecord();
        cards[0].inputs[0].focus();
      });

      document.addEventListener('hub:record', displayQuiz);
      displayQuiz();
    });
  }
}
