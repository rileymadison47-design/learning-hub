'use strict';

const apUnits = [{
  id: 'ap-chemistry',
  title: 'Unit 1 · Chemistry of Life',
  lessons: [{
    id: 'bio-150-water', theme: 'water-hydrogen-bonding', title: 'Water & Hydrogen Bonding',
    intro: 'AP Biology Topic 1.1. 분자 수준에서 출발해 물의 성질을 설명하고, 처음 보는 실험 결과를 근거로 학생에게 가르쳐 봐요.',
    heading: 'Water & Hydrogen Bonding', opening: '', notes: [],
    labTitle: '같은 capillary tube에서 water column 비교',
    instructions: '먼저 어떤 tube에서 물이 가장 높이 올라갈지 예상하고, 장면별 설명과 수치를 비교하세요.',
    axis: 'Water rise (simulated mm)', max: 40,
    states: [
      { label: 'Clean glass', detail: '가상 관측 29 mm. Water와 clean glass 사이의 adhesion이 meniscus 형성에 기여해요.', values: [['Water rise',29]] },
      { label: 'Partly coated', detail: '가상 관측 15 mm. 같은 지름에서 wall surface만 바꿨어요.', values: [['Water rise',15]] },
      { label: 'Water-repellent coating', detail: '가상 관측 2 mm. Water–surface interaction이 달라져 상승량이 줄었어요.', values: [['Water rise',2]] }
    ],
    caption: '학습용 가상 자료. Tube 지름, liquid, temperature를 동일하게 두었어요.',
    sources: [
      ['College Board · AP Biology Course and Exam Description','https://apcentral.collegeboard.org/media/pdf/ap-biology-course-and-exam-description.pdf'],
      ['OpenStax · Water','https://openstax.org/books/biology-2e/pages/2-2-water']
    ],
    takeaway: ['학생에게 설명할 때', 'Bond의 위치 → 물 분자가 서로 또는 표면에 끌리는 방식 → 관찰한 결과 순서로 설명하세요.'],
    questions: []
  }]
}];

addStudy('bio-150-water', [
  'Polar covalent bond와 hydrogen bond를 그림에서 각각 표시한다.',
  'Water의 성질을 분자 간 상호작용에서 출발해 설명한다.',
  '처음 보는 자료로 claim을 만들고, 근거와 실험의 한계를 구분한다.'
], [
  ['1. 먼저 한 문장으로',
   'Water 한 분자에서 oxygen은 electron을 hydrogen보다 더 강하게 끌어당겨요. Oxygen 쪽은 partial negative charge (δ−), hydrogen 쪽은 partial positive charge (δ+)가 됩니다. Water는 전체적으로 중성이어도 내부에서 전하의 분포가 고르지 않아요.',
   'O–H는 한 분자 안에서 electron을 공유하는 polar covalent bond예요. 이웃한 두 water molecules 사이에서는 한 분자의 δ+ hydrogen이 다른 분자의 δ− oxygen에 끌릴 수 있어요. 이 분자 간 연결이 hydrogen bond예요.'],
  ['2. 칠판에 그릴 때',
   '큰 O에 H 두 개를 굽은 모양으로 붙이고, O–H를 실선으로 그려요. 옆에 같은 분자를 그린 뒤, 첫 분자의 H와 두 번째 분자의 O 사이에 점선을 그리세요. 실선과 점선에 각각 polar covalent bond와 hydrogen bond라고 이름을 붙여요.',
   '학생이 “점선을 끊으면 hydrogen gas가 생기나요?”라고 묻는다면, 점선을 지운 후 두 H₂O의 실선 구조가 그대로임을 보여 주세요. Liquid water에서도 hydrogen bonds는 끊어지고 다시 생겨요.'],
  ['3. Cohesion, adhesion, surface tension',
   'Cohesion은 같은 종류의 물질끼리 끌리는 것이고, adhesion은 서로 다른 물질 사이의 끌림이에요. Water molecule끼리의 cohesion은 표면의 surface tension에 기여하고 water와 glass 사이의 adhesion은 물이 관 벽을 적시는 데 기여해요.',
   'Water column이 위로 올라가면 gravity가 아래 방향으로 작용해요. 같은 재질의 두 tube는 지름이 다를 때 상승 높이도 달라질 수 있어요. 그래서 표면 재질의 효과를 보려면 지름을 같은 값으로 맞춰요. 좁은 tube의 결과만으로 큰 식물에서 물이 이동하는 모든 과정을 설명할 수는 없어요.'],
  ['4. 왜 온도가 완만하게 변할까?',
   'Water의 high specific heat는 같은 질량에 같은 양의 energy를 전달했을 때 온도 변화가 비교적 작다는 뜻이에요. 들어온 energy의 일부는 분자 간 상호작용을 바꾸는 데 쓰여요. 관찰을 비교할 때는 질량과 전달한 energy를 맞추세요.',
   'Evaporative cooling에서는 표면에서 에너지가 큰 molecules 일부가 빠져나가 남은 액체의 평균 kinetic energy가 낮아질 수 있어요. High specific heat와 evaporative cooling을 같은 현상으로 외우지 말고 각각 온도 변화와 물질의 이동을 구분해 설명해 보세요.'],
  ['5. Ice와 solvent에 같은 출발점 적용하기',
   '일반적인 ice에서는 hydrogen bonds가 비교적 열린 배열을 유지해 같은 질량의 liquid water보다 더 큰 부피를 차지해요. Density = mass ÷ volume이므로 ice의 density가 더 낮을 수 있어요.',
   'Salt가 녹을 때에는 water의 δ− oxygen이 positive ion 쪽을, δ+ hydrogen이 negative ion 쪽을 향하는 경향이 있어요. 물의 polarity가 ions를 둘러싸는 데 기여해요. Oil 같은 nonpolar 물질에는 같은 방식의 강한 상호작용을 기대하기 어려워요.'],
  ['6. 관찰에서 설명으로 넘어가는 법',
   'Clean glass 29 mm와 coated 2 mm를 비교하면 상승 높이의 차이는 27 mm예요. 관마다 다른 조건이 wall surface뿐이라는 가정에서, 이 결과는 water와 wall의 상호작용이 상승량에 영향을 준다는 설명과 일치합니다.',
   'Tube 지름이나 온도도 바뀌었다면 surface 효과를 따로 해석하기 어려워요. 독립적인 tube를 여러 개 써 보고 측정값의 평균과 변동 범위를 비교하세요. 답안에는 관찰 숫자, 분자 수준의 기전, 추가로 확인할 조건을 각각 한 문장씩 적어 보세요.']
], ['두 물 분자를 그려서 설명하기',
    'O–H 실선 두 개가 있는 water molecule 두 개를 그리세요. 두 분자 사이에 그을 점선 하나의 양끝을 표시한 다음, 그 연결이 surface tension과 어떤 관련이 있는지 60초 안에 설명해 보세요.',
    '점선은 한 분자의 δ+ H에서 이웃 분자의 δ− O로 이어져요. 물 표면에서 이웃 분자들 사이의 cohesion은 표면적을 늘리기 어렵게 만드는 surface tension에 기여해요.'],
[
 ['O–H 한 분자 내부의 bond는?', ['Polar covalent bond','Hydrogen bond','Ionic bond','Peptide bond'],0,'Electron을 공유하되 고르게 공유하지 않는 bond예요.'],
 ['이웃한 water molecules 사이에서 hydrogen bond가 형성될 수 있는 쌍은?', ['δ+ H와 δ− O','두 δ+ H만','두 δ− O만','두 covalent bonds 전체'],0,'서로 다른 분자의 partial charges가 끌려요.'],
 ['Water가 전체적으로 중성인데 polar인 이유는?', ['부분 전하가 비대칭으로 분포한다.','전체 전하가 반드시 음수다.','Hydrogen이 모두 ion이다.','물은 electron을 전혀 공유하지 않는다.'],0,'순전하와 분자 내부 전하 분포는 서로 다른 성질이에요.'],
 ['Water와 glass의 끌림은?', ['Adhesion','Cohesion만','Evaporation','Hydrolysis'],0,'서로 다른 물질 사이의 상호작용이에요.'],
 ['Clean과 water-repellent 관의 상승량 차이는?', ['27 mm','31 mm','14 mm','2 mm'],0,'29−2 = 27 mm예요.'],
 ['Surface만의 효과를 해석하려면?', ['Tube diameter를 맞춘다.','두 관의 diameter도 함께 바꾼다.','처리 조건별 temperature를 다르게 한다.','한 조건만 기록한다.'],0,'지름도 capillary rise에 영향을 줄 수 있어요.'],
 ['Sweat가 증발할 때 냉각되는 이유는?', ['에너지가 큰 molecules가 떠나 남은 쪽의 평균 kinetic energy가 줄 수 있다.','남은 water에서 O–H bonds가 전부 끊긴다.','Water의 mass가 늘어난다.','남은 분자의 kinetic energy가 반드시 증가한다.'],0,'Evaporation 때 에너지가 표면에서 빠져나갈 수 있어요.'],
 ['같은 질량의 ice가 더 큰 부피를 차지하면?', ['Ice의 density가 더 낮다.','Ice의 density가 더 높다.','Density는 반드시 같다.','Volume과 density는 무관하다.'],0,'Density = mass ÷ volume이에요.']
].map(([prompt, [answer, ...distractors], , feedback]) => [prompt, answer, distractors, feedback]));

document.addEventListener('DOMContentLoaded', () => {
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const title = document.createElement('h3');
  title.textContent = 'AP-style FRQ · Experimental Design and Evidence';
  const prompt = document.createElement('p');
  prompt.textContent = '새 모형의 tube 상승량은 clean glass에서 26, 28, 30 mm, coated glass에서 2, 3, 4 mm예요. (a) 그룹별 mean을 계산하세요. (b) 값을 인용해 coating의 영향을 설명하고 adhesion을 사용해 기전을 제안하세요. (c) 유지할 control variable 하나와 이유를 쓰세요. (d) 다른 설계에서 coated tube만 더 넓었다면 어떤 문제가 생기나요?';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '풀이와 5점 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = 'Mean은 28과 3 mm입니다. Coated에서 25 mm 낮아 water–wall adhesion의 변화와 일치합니다. Diameter는 capillary rise에 영향을 주므로 같은 값으로 맞춥니다. Coated tube만 넓으면 coating과 diameter의 효과를 분리할 수 없어요. 채점은 두 mean 1점, 수치 근거 1점, adhesion 기전 1점, control과 이유 1점, confounding의 설명 1점입니다.';
  details.append(summary, answer);
  const teach = document.createElement('p');
  teach.textContent = '가르치기 확인 · 학생이 “물 분자 하나 안의 hydrogen bond가 끊겨 물이 증발한다”고 말하면 어떤 그림과 질문으로 바로잡을까요? 먼저 직접 설명하고 위의 분자 그림과 대조하세요. 마지막에는 “공기 중으로 간 molecule의 화학식은 무엇이지?”라고 물어 이해를 확인해요.';
  panel.append(title, prompt, details, teach);
  document.getElementById('worksheet').append(panel);
});
