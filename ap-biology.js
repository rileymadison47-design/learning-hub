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
  if (lesson.id !== 'bio-150-water') return;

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

const apFrameworkSources = apUnits[0].lessons[0].sources.slice(0, 1);
function addApLesson(theme, title, intro, lab, axis, max, states, chapters, guided, questions, practice, unit = apUnits[0]) {
  const id = 'bio-150-' + theme;
  unit.lessons.push({
    id, theme, title, heading: title, intro, opening: '', notes: [],
    labTitle: lab, axis, max,
    instructions: '조건을 바꾸기 전에 결과를 예상하고, 관찰을 설명할 구조나 과정의 근거를 적으세요.',
    states: states.map(([label, detail, values]) => ({ label, detail, values })),
    caption: '독립적인 비교를 연습하기 위한 가상 자료예요.',
    sources: [...apFrameworkSources, practice.source], takeaway: ['가르치기 목표', practice.goal], questions: []
  });
  addStudy(id, [practice.goal, '수치 근거와 결론의 한계를 구분한다.'], chapters, guided,
    questions.map(([prompt, correct, a, b, c, feedback]) => [prompt, correct, [a, b, c], feedback]));
  document.addEventListener('DOMContentLoaded', () => {
    if (lesson.id !== id) return;
    const panel = document.createElement('section');
    panel.className = 'study-guided';
    const heading = document.createElement('h3');
    heading.textContent = 'AP-style FRQ · 5 points';
    const prompt = document.createElement('p');
    prompt.textContent = practice.prompt;
    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = '모범 답안과 채점 기준 보기';
    const answer = document.createElement('p');
    answer.textContent = practice.answer;
    details.append(summary, answer);
    const teach = document.createElement('h3');
    teach.textContent = 'Teach-back · 학생에게 설명하기';
    const teachPrompt = document.createElement('p');
    teachPrompt.textContent = practice.teach;
    panel.append(heading, prompt, details, teach, teachPrompt);
    document.getElementById('worksheet').append(panel);
  });
}

addApLesson('elements-of-life','Elements of Life',
 'Topic 1.2. 원소 이름을 외운 뒤, 각 원소가 어떤 구조에 들어가며 공급이 달라지면 어떤 기능이 영향을 받을지 설명해요.',
 '같은 시간 동안 nutrient 조건별 변화','Biomass increase (model mg)',32,[
  ['Complete nutrients','모든 조건은 같은 시작 biomass에서 출발해요. Complete에서는 24 mg 증가했어요.',[['Increase',24]]],
  ['Less available nitrogen','Nitrogen 공급만 줄인 조건에서는 8 mg 증가했어요.',[['Increase',8]]],
  ['Less available phosphorus','Phosphorus 공급만 줄인 조건에서는 12 mg 증가했어요.',[['Increase',12]]]
 ],[
 ['1. 원소와 분자의 규모를 구분하기','Carbon, hydrogen, oxygen, nitrogen, phosphorus, sulfur는 여러 생체분자를 구성해요. 글자 목록에서 시작해 어떤 atom이 어떤 구조 안에 있는지 연결해요.','예를 들어 phosphorus atom은 phosphate group의 일부예요. Phosphate group은 nucleotide나 phospholipid 구조의 일부가 될 수 있어요. 원소, functional group, molecule을 서로 다른 층으로 그리세요.'],
 ['2. Carbon backbone이 다양한 이유','Carbon은 많은 생체분자에서 네 개의 공유 결합을 만들 수 있어요. 다른 carbon atoms와 연결되어 사슬, 가지, 고리 구조를 만들고 다른 atoms와도 결합합니다.','같은 원소 조합이라도 연결 방식이 달라지면 molecule의 구조와 성질이 달라질 수 있어요. 이 생각이 carbohydrates와 lipids를 비교할 때 중요해요.'],
 ['3. Nitrogen, phosphorus, sulfur의 위치','Nitrogen은 amino acids의 amino group과 DNA·RNA의 nitrogenous bases에서 볼 수 있어요. Phosphorus를 포함한 phosphate는 DNA와 RNA의 backbone, ATP, phospholipids에 들어갑니다.','Sulfur는 cysteine과 methionine에 들어갈 수 있어요. 두 cysteine의 sulfur가 disulfide bond를 형성하면 일부 proteins의 접힌 구조를 안정화할 수 있습니다. 모든 amino acid가 sulfur를 갖는 것은 아니에요.'],
 ['4. 원소 공급과 성장의 연결','Biomass 변화는 여러 합성 과정이 누적된 결과예요. Nitrogen이 부족하면 amino acids나 nucleotides 공급이 제한될 수 있지만, biomass 하나로 어느 과정이 먼저 둔화됐는지 확인하기는 어려워요.','낮은 phosphorus 조건도 성장 감소를 보였다고 해서 protein의 모든 amino acid에 phosphate가 들어 있다는 뜻은 아니에요. ATP, nucleic acids, membrane components 등 가능한 연결을 분리하세요.'],
 ['5. 교실에서 증거를 요구하기','학생이 “Nitrogen이 성장에 중요하다”고 하면 한 단계 더 구체화해 보세요. 관찰한 수치 하나, nitrogen이 들어가는 구조 하나, 생체 기능에 미칠 가능성 하나를 문장으로 이어 말하게 하세요.','마지막에 환경이 달라져도 질소 조건이 늘 가장 제한적인지 물어보세요. 가상 비교는 주어진 공급량과 시간의 결과이며, 모든 환경의 순서를 정하지는 않아요.']
 ], ['분자에서 원소를 찾기','DNA의 backbone과 bases에 nitrogen과 phosphorus가 어디에 위치하는지 그린 뒤, protein에 nitrogen이 들어가는 이유를 말하세요.','Phosphorus는 backbone의 phosphate에, nitrogen은 nitrogenous bases에 있어요. Proteins의 구성 단위인 amino acids에는 nitrogen을 포함한 amino group이 있어요.'],[
 ['Carbon이 다양한 backbone을 만드는 이유는?','다른 carbon과 공유 결합해 사슬·가지·고리를 만들 수 있다.','항상 하나의 결합만 만든다.','물에서만 존재한다.','모든 carbon이 free ion이다.','여러 공유 결합과 배치가 다양한 구조를 만들어요.'],
 ['DNA backbone의 phosphorus는 어떤 group에 있나요?','Phosphate group','Amino group','Sulfhydryl group만','Methyl group','DNA backbone은 sugar와 phosphate가 연결돼요.'],
 ['Amino acids에 nitrogen이 포함되는 대표 위치는?','Amino group','모든 side chain에만','모든 disulfide bond','Phosphate group만','Amino group에 nitrogen이 있어요.'],
 ['Disulfide bond를 형성할 수 있는 residue는?','Cysteine','Glycine','Adenine','Glucose','Cysteine의 sulfur가 연결될 수 있어요.'],
 ['Complete와 낮은 nitrogen의 차이는?','16 mg','8 mg','24 mg','32 mg','24−8이에요.'],
 ['Phosphorus가 들어갈 수 있는 또 다른 분자는?','ATP','모든 triglycerides','모든 단순 sugars','모든 amino acids','ATP는 phosphate groups를 포함해요.'],
 ['Biomass 감소만으로 확정할 수 없는 것은?','어느 합성 경로가 먼저 제한됐는지','두 막대의 차이','낮은 nitrogen의 값','사용한 단위','경로를 구분하려면 직접 측정이 필요해요.'],
 ['Nitrogen 효과만 비교하기 위한 설계는?','다른 nutrient 공급과 시작 biomass를 맞춘다.','Phosphorus와 light도 동시에 바꾼다.','처리군만 더 오래 기른다.','Complete 조건을 없앤다.','다른 변수의 효과를 줄여요.']
 ],{
 source:['OpenStax · Carbon','https://openstax.org/books/biology-2e/pages/2-3-carbon'],
 goal:'원소가 들어가는 구조를 그린 뒤, 공급 변화가 기능에 미칠 영향을 근거와 함께 설명한다.',
 prompt:'Calculate the mean. 가상 배양에서 complete group의 증가량은 22, 24, 26 mg, low-phosphorus group은 10, 12, 14 mg예요. Explain 한 분자 수준의 가능한 이유를 설명하세요. Identify 통제할 변수 하나를 고르고, 이 자료만으로 어느 경로가 먼저 제한됐는지 판단할 수 있는지 쓰세요.',
 answer:'Mean은 24와 12 mg이에요. Phosphorus는 nucleotides 또는 ATP 등의 phosphate에 들어가므로 그 공급을 제한하면 성장에 필요한 과정에 영향을 줄 수 있어요. 시작 biomass나 nitrogen 공급을 같게 둡니다. Biomass는 여러 경로의 합이라 어느 경로가 먼저 제한됐는지는 알 수 없어요. 두 평균 각 1점, 원소·구조 연결 1점, control 1점, 한계 1점.',
 teach:'학생이 “Protein에 nitrogen이 있으니까 DNA에는 없어”라고 말해요. 칠판에 amino group과 nitrogenous base를 각각 그리고, DNA backbone의 phosphate와도 구분하게 할 질문을 하나 준비하세요.'
 });

addApLesson('macromolecules','Introduction to Macromolecules',
 'Topic 1.3. 작은 단위가 이어지거나 떨어질 때 무엇이 보존되는지 세고, 같은 구성 단위라도 배열에 따라 기능이 달라지는 이유를 설명해요.',
 '같은 polymer에서 끊어진 결합과 남은 조각','Count (model)',12,[
  ['Intact','Glucose 단위 8개로 이루어진 선형 polymer 하나예요. 조각 1개, 결합 7개예요.',[['Fragments',1],['Bonds',7]]],
  ['Partial hydrolysis','결합 2개를 끊어 조각 3개가 됐어요. 기존 사슬의 결합 중 5개가 남아요.',[['Fragments',3],['Bonds',5]]],
  ['Complete hydrolysis','결합을 모두 끊으면 단위 하나씩의 조각 8개가 남아요. 사슬을 연결하는 결합은 0개예요.',[['Fragments',8],['Bonds',0]]]
 ],[
 ['1. Monomer와 polymer','Monomer는 더 큰 사슬의 구성 단위예요. Polysaccharides의 구성 단위는 monosaccharides, proteins는 amino acids, nucleic acids는 nucleotides예요.','Lipids는 주요 biological macromolecules의 범주로 함께 공부하지만, triglyceride는 같은 monomer가 반복된 사슬로 설명하기 어려워요. Glycerol에 fatty acids 세 개가 연결된 구조예요.'],
 ['2. 결합이 생길 때와 끊어질 때','간단한 dehydration synthesis 모형에서는 두 단위를 연결하면서 water가 만들어져요. Hydrolysis에서는 water가 반응에 들어가 결합이 끊어집니다.','세포에서 polymer가 만들어지는 실제 경로에는 활성화된 중간체와 enzymes가 관여할 수 있어요. 여기서 물을 그리는 모형은 결합 변화와 산물의 수지를 이해하는 데 사용해요.'],
 ['3. 조각, 단위, 결합을 따로 세기','선형 사슬에 단위가 8개면 이를 잇는 결합은 7개예요. 결합을 두 곳에서 자르면 단위 수는 총 8개로 보존되고, 조각 수는 3개가 돼요.','조각 3개라는 값에서 free monomer 수를 자동으로 알 수는 없어요. 조각 길이가 2, 2, 4일 수도 있고 1, 3, 4일 수도 있어요. 길이 1인 조각만 이 모델에서 free monomer예요.'],
 ['4. 같은 재료, 다른 구조','Glucose 단위를 연결하는 방향과 가지가 다르면 starch와 cellulose 같은 서로 다른 구조가 나와요. 같은 재료라는 정보만으로 enzyme이 두 구조에 똑같이 작용한다고 할 수 없어요.','Protein에서도 amino acid의 종류와 순서에 따라 접힌 모양과 상호작용이 달라질 수 있어요. 분자 종류를 비교할 때 구성 단위와 결합, 배열, 기능을 나눠 적어요.'],
 ['5. 혼합된 시료에서 주장 만들기','Polymer의 평균 길이가 줄었다는 관찰은 결합이 끊어진 결과와 일치해요. 다만 어떤 결합이 어느 위치에서 끊겼는지는 조각의 길이나 구성 자료가 추가로 필요해요.','학생에게 계산 답을 말하기 전에 선형 사슬을 동그라미와 선으로 그리게 해 보세요. 선만 지워 보고 남은 동그라미의 총수와 묶음 수를 각각 세면, 무엇이 바뀌었는지 보여줄 수 있어요.']
 ], ['같은 조각 수, 다른 산물','길이 2·2·4와 길이 1·3·4의 두 결과에서 원래 단위 수, 끊어진 결합 수, free monomer 수를 비교하세요.','둘 다 총 8단위이고 결합 2개를 끊었어요. 앞쪽 free monomer는 0개, 뒤쪽은 1개예요.'],[
 ['Polysaccharide의 구성 단위는?','Monosaccharides','Amino acids','Nucleotides','Triglycerides','작은 당 단위가 이어져요.'],
 ['Protein의 구성 단위는?','Amino acids','Fatty acids만','Nucleotides','Glucose만','Amino acids가 peptide bonds로 연결돼요.'],
 ['Triglyceride 설명으로 알맞은 것은?','Glycerol과 fatty acids 세 개가 연결된다.','동일한 nucleotide가 무한 반복된다.','모두 peptide bonds로만 이뤄진다.','Monosaccharide가 두 개 붙는다.','모든 macromolecule을 반복 polymer로 보면 안 돼요.'],
 ['간단한 hydrolysis 모형에서 water는?','결합이 끊기는 반응에 쓰인다.','결합 양쪽을 항상 이어 붙인다.','항상 최종 산물로만 나온다.','반응과 관계없다.','Hydrolysis에서 water가 반응물이에요.'],
 ['8단위 선형 사슬의 처음 결합 수는?','7','8','9','4','선형 사슬의 연결은 단위 수보다 하나 적어요.'],
 ['결합 두 곳을 끊으면 조각은?','3','2','8','6','절단 한 번당 조각이 하나 늘어요.'],
 ['길이 1·3·4일 때 free monomer는?','1','3','4','8','길이가 1인 조각만 세요.'],
 ['같은 glucose 단위라도 성질이 달라질 수 있는 이유는?','결합 방향과 배열이 달라질 수 있다.','같은 단위면 모든 기능이 같다.','연결 유형은 영향을 주지 않는다.','모든 사슬에 amino acid가 들어간다.','배열이 분자의 모양과 상호작용을 바꿀 수 있어요.']
 ],{
 source:['OpenStax · Synthesis of Biological Macromolecules','https://openstax.org/books/biology-2e/pages/3-1-synthesis-of-biological-macromolecules'],
 goal:'Monomer, bond, fragment를 구분하고 결합 방식이 구조와 기능에 미치는 영향을 설명한다.',
 prompt:'Construct a model. 가상 선형 사슬의 10단위가 처리 후 길이 1, 1, 3, 5로 관찰됐어요. 처음 결합 수, 끊어진 결합 수, free monomer 수를 계산하세요. Explain 조각 수만으로 free monomer를 확정할 수 없는 이유를 다른 가능한 조각 조합과 함께 적으세요.',
 answer:'처음 9 bonds, 절단 3곳, free monomers 2개예요. 예를 들어 길이 2, 2, 3, 3도 총 10단위와 조각 4개지만 free monomer가 없어요. 세 계산 각 1점, 타당한 대체 모델 1점, 조각 수와 free monomer 수 차이 설명 1점.',
 teach:'학생이 “조각이 네 개니까 monomer가 네 개야”라고 말해요. 길이가 다른 두 사례를 그려 보여 준 뒤, 무엇을 세면 free monomer인지 학생이 직접 설명하게 하는 질문을 준비하세요.'
 });

const apBioChapter = (title, page) => ['OpenStax · ' + title, 'https://openstax.org/books/biology-2e/pages/' + page];

addApLesson('carbohydrates','Carbohydrates',
 'Topic 1.4. 같은 glucose로 만든 분자도 결합 방향과 가지 구조에 따라 어떻게 달라지는지 설명해요.',
 '같은 enzyme에 노출한 가상 polymers','Soluble product (model units)',40,[
  ['Start','세 polymer의 시작 product는 0이에요.',[['Starch',0],['Glycogen',0],['Cellulose',0]]],
  ['Early','가상 starch 6, glycogen 12, cellulose 0이에요.',[['Starch',6],['Glycogen',12],['Cellulose',0]]],
  ['Later','Starch 23, glycogen 28, cellulose 0이에요. 이 자료는 모든 enzyme의 결과를 나타내지 않아요.',[['Starch',23],['Glycogen',28],['Cellulose',0]]]
 ],[
  ['1. Glucose에서 glycosidic bond까지','Monosaccharides는 한 단위, disaccharides는 두 단위로 이루어져요. 여러 단위를 glycosidic bonds로 연결하면 polysaccharide를 만들 수 있어요.','구성 단위가 같아도 어느 carbon 위치로 이어졌는지와 결합의 방향이 다르면 구조가 달라져요. 교실에서는 먼저 glucose 단위를 원으로 그린 뒤, 원을 잇는 선에 결합 위치를 표시해 보세요.'],
  ['2. Storage와 branching','식물은 starch에, 동물은 주로 glycogen에 glucose를 저장해요. Starch에는 가지가 적은 amylose와 가지가 있는 amylopectin이 포함됩니다. Glycogen은 가지가 많은 구조예요.','Branch points는 여러 끝을 만들어요. 끝에서 작용하는 enzyme이라면 접근 가능한 끝이 많아질 수 있지만, 모든 enzyme이 끝에서 시작하는 것은 아니에요. 그래프에 차이가 있다고 branching만의 효과로 확정하지 않아요.'],
  ['3. Cellulose의 structure와 function','Cellulose의 glucose는 β(1→4) glycosidic bonds로 이어져 비교적 곧은 사슬을 만들어요. 여러 사슬 사이의 상호작용은 fibers와 plant cell wall의 강도에 기여합니다.','많은 starch 분해 enzymes가 인식하는 α 연결과 cellulose의 β 연결은 달라요. 같은 재료인 glucose를 보여주고 “어느 결합을 끊어야 하지?”라고 물어보면 specificity를 설명하기 쉬워요.'],
  ['4. 자료로 claim 세우기','Early에 glycogen의 product는 12, starch는 6이에요. “이 조건에서 glycogen의 초기 product가 더 많았다”처럼 비교한 시점과 조건을 답에 포함해요.','측정값이 0이면 사용한 측정 방식과 조건에서 product가 관찰되지 않았다는 뜻이에요. 다른 enzymes, 시간, substrate의 물리적 상태까지 포함한 모든 상황의 결론은 추가 자료가 필요해요.']
 ],['연결 방식을 설명하기','Cellulose와 starch에 모두 glucose가 들어 있는데 왜 이 모형에서 한쪽에서만 product가 보이나요?','Glycosidic bond의 방향과 enzyme specificity가 다를 수 있어요. 모형의 enzyme과 관찰 조건에 한정해 설명해요.'],[
 ['Starch와 cellulose의 공통 monomer는?','Glucose','Glycerol','Cysteine','Adenine','같은 glucose도 배열이 달라요.'],
 ['Cellulose의 대표 결합은?','β(1→4)','Peptide','Phosphodiester','α(1→6)만','β 배열은 긴 사슬에 기여해요.'],
 ['동물의 대표 glucose 저장 polymer는?','Glycogen','Cellulose','Cholesterol','RNA','Glycogen은 가지가 많은 저장 polymer예요.'],
 ['Branching이 끝에서 작용하는 enzyme에 줄 수 있는 효과는?','접근 가능한 끝이 늘 수 있다.','모든 결합이 자동으로 끊어진다.','단위가 전부 amino acids가 된다.','끝이 항상 하나 줄어든다.','가지가 끝의 수를 바꿔요.'],
 ['Early에서 glycogen과 starch의 차이는?','6 model units','12 model units','18 model units','0','12−6이에요.'],
 ['Cellulose의 0을 타당하게 해석하면?','이 조건에서 검출된 product가 없었다.','어떤 enzyme도 cellulose를 분해할 수 없다.','Cellulose에는 glucose가 없다.','측정값이 모든 조건에서 0이다.','결론을 시험한 조건으로 제한해요.'],
 ['같은 enzyme으로 polymer만 비교할 때 맞출 것은?','초기 substrate 양과 반응 시간','Polymer의 종류도 모두 동일하게 함','결과의 크기','각 시료의 enzyme을 다르게 함','질문과 무관한 변수는 통제해요.'],
 ['Plant cell wall에서 cellulose가 구조적으로 기여하는 것은?','곧은 사슬들이 모여 만든 fibers','Amino acid 저장','Hydrophobic droplets','DNA 염기 배열','사슬 배열과 상호작용이 강도에 기여해요.']
 ],{
 source:apBioChapter('Carbohydrates','3-2-carbohydrates'),
 goal:'Glucose polymer의 연결과 branching을 구조 및 기능과 연결한다.',
 prompt:'Calculate. 새 모형의 4분 product는 starch 10, glycogen 18, cellulose 0이에요. 두 저장 polymer의 차이를 구하세요. Explain 결합과 specificity를 사용해 cellulose 결과를 설명하세요. Propose branching의 효과를 분리할 비교를 제안하세요.',
 answer:'차이는 8 units(1점). 18과 10을 근거로 비교(1점). α와 β 결합 인식으로 cellulose 결과 설명(1점). 같은 종류의 결합을 가진 분자에서 branching만 다르게 비교(1점). Substrate 양이나 enzyme 농도 등 한 조건을 통제(1점).',
 teach:'같은 색 glucose 원으로 직선과 가지 모형을 그리고 “재료가 같으면 enzyme이 같은 자리를 인식할까?”라고 물어보세요. 학생이 구조를 근거로 답하게 하세요.'
 });

addApLesson('lipids','Lipids',
 'Topic 1.5. 지방산의 모양이 packing을 바꾸는 이유와 triglycerides, phospholipids, steroids의 구조를 비교해요.',
 '같은 온도에서 tail 구성 비교','Relative mobility (model units)',100,[
  ['Mostly saturated','같은 온도에서 대부분 곧은 tails의 Mobility가 24예요.',[['Mobility',24]]],
  ['Mixed tails','두 종류가 섞인 막의 Mobility는 51이에요.',[['Mobility',51]]],
  ['More cis-unsaturated','굽은 cis-unsaturated tails가 더 많은 막의 Mobility는 78이에요.',[['Mobility',78]]]
 ],[
  ['1. Lipids의 공통점과 차이','많은 lipids는 nonpolar 부분이 커서 water와 잘 섞이지 않아요. 그러나 같은 단위가 반복되어 하나의 polymer를 이루는 구조만 있는 것은 아니에요.','Triglyceride는 glycerol에 fatty acids 세 개가 ester bonds로 연결되고, 주요 저장 형태로 쓰일 수 있어요. Steroid는 결합된 고리 구조를 가져 triglyceride와 모양이 달라요.'],
  ['2. Saturated와 cis-unsaturated tails','Saturated fatty acid에는 carbon–carbon double bond가 없어요. Cis double bond가 있으면 그 주변이 굽어 사슬끼리 정렬하기 어려워질 수 있어요.','동일한 온도와 tail length를 가정한 모델에서는 cis-unsaturated tails 비율이 높을 때 서로 촘촘히 배열되기 어려워 mobility가 높아질 수 있어요. 모든 double bond가 같은 굽음을 만든다고 일반화하지 않아요.'],
  ['3. Phospholipid에서 bilayer까지','전형적인 phospholipid는 hydrophilic head와 hydrophobic tails를 함께 가진 amphipathic molecule이에요. Water 속에서는 heads가 물과 맞닿고 tails가 안쪽으로 모인 bilayer가 형성될 수 있어요.','Bilayer는 모두 고정된 판이 아니에요. 많은 lipids가 옆으로 이동할 수 있고, 얼마나 잘 움직이는지는 조성, 온도, 다른 구성 요소에 따라 달라질 수 있습니다.'],
  ['4. Mobility와 permeability를 구분','Mobility는 분자가 막 안에서 움직이는 정도를 나타낼 수 있어요. 특정 solute가 막을 얼마나 통과하는가는 permeability이며, 이 그래프는 permeability를 직접 재지 않아요.','자료를 읽을 때 같은 온도를 썼는지 먼저 보세요. 막 조성도 바꾸고 온도도 바꾸면 어느 변화가 관찰을 설명하는지 구분하기 어려워요.']
 ],['막을 다시 그리기','Water가 양쪽에 있는 bilayer에서 heads와 tails를 어디에 그리나요? Cis-unsaturated tails가 많아지면 packing을 어떻게 예측하나요?','Heads는 water를, tails는 막 안쪽을 향해요. 굽은 tails는 배열이 덜 촘촘해질 수 있어요.'],[
 ['Triglyceride의 구조는?','Glycerol + fatty acids 세 개','Sugar + phosphate + base','Amino acids 두 개','Cis double bond만','세 tails가 glycerol에 연결돼요.'],
 ['Steroid의 대표 형태는?','서로 연결된 여러 고리','한 종류의 monosaccharide 사슬','Phosphate 두 개만','모든 구조가 같은 직선','결합된 고리 구조가 특징이에요.'],
 ['Saturated fatty acid의 carbon 사슬은?','Carbon–carbon double bond가 없다.','모든 결합이 double bond다.','Cis double bond가 반드시 하나다.','Carbon이 없다.','Saturated와 unsaturated를 구별하는 기준이에요.'],
 ['Cis double bond가 packing에 미칠 수 있는 영향은?','굽은 형태로 촘촘한 배열을 어렵게 한다.','항상 직선만 만든다.','모든 tails를 물에 녹인다.','Head를 제거한다.','같은 조건에서 막 mobility에 영향을 줄 수 있어요.'],
 ['Bilayer 중앙에서 주로 마주하는 부분은?','Hydrophobic tails','Phosphate heads','Amino groups만','Water와 ions만','Tails가 물에 덜 노출되도록 모여요.'],
 ['두 극단의 mobility 차이는?','54 model units','24 model units','78 model units','102 model units','78−24예요.'],
 ['Mobility 자료로 직접 알 수 없는 것은?','특정 solute의 permeability','막대의 차이','가장 높은 관측값','측정한 label','서로 다른 물리량이에요.'],
 ['Packing 비교의 중요한 control은?','Temperature','결과의 막대 색','그래프 제목','유의하게 큰 값만 선택','온도 또한 lipid movement에 영향을 줘요.']
 ],{
 source:apBioChapter('Lipids','3-3-lipids'),
 goal:'Lipid 구조를 그려서 storage, bilayer와 mobility의 관계를 설명한다.',
 prompt:'Predict. 동일 온도에서 막 X는 곧은 saturated tails가 많고 Y는 cis-unsaturated tails가 많아요. 어느 쪽 mobility가 더 높을지, 그 기전과 통제 변수 하나를 쓰세요. Explain 이 결과가 ion permeability를 직접 입증하지 못하는 이유를 쓰세요.',
 answer:'Y가 높을 가능성(1점). Cis double bond에 의한 굽음(1점)과 덜 촘촘한 packing(1점). Tail length나 temperature 등 조건 통제(1점). Mobility와 ion permeability는 별도 측정(1점).',
 teach:'학생이 “모든 lipid는 hydrophobic이니 phospholipid도 물 쪽을 향하는 부분이 없다”고 말해요. Head와 tails를 다른 색으로 그리고 bilayer의 어느 면에 물이 있는지 학생에게 되물어요.'
 });

addApLesson('nucleic-acids','Nucleic Acids',
 'Topic 1.6. DNA와 RNA의 구조를 그리고 backbone의 5′→3′ 방향과 상보적 pairing을 구분해요.',
 '표준 DNA base pairing의 가상 계수','Base count (model)',16,[
  ['Strand A','한 가닥의 A는 9, T는 3이에요. 한 가닥에서 두 값이 같을 필요는 없어요.',[['A',9],['T',3]]],
  ['Complement','상보적인 가닥의 A는 3, T는 9예요.',[['A',3],['T',9]]],
  ['Duplex total','두 가닥을 합치면 A와 T가 각각 12예요.',[['A',12],['T',12]]]
 ],[
  ['1. Nucleotide를 세 부분으로 그리기','Nucleotide는 phosphate, five-carbon sugar와 nitrogenous base로 이루어져요. DNA는 deoxyribose를, RNA는 ribose를 사용해요.','DNA의 일반적인 bases는 A, T, G, C이고 RNA에서는 보통 T 대신 U가 쓰여요. RNA는 흔히 한 가닥으로 존재하지만, 접힌 일부가 상보적으로 짝을 이룰 수 있어요.'],
  ['2. Backbone과 가닥 사이의 결합','한 가닥에서 nucleotides를 잇는 결합은 phosphodiester bond예요. 두 DNA strands의 상보적인 bases 사이의 hydrogen bonds와 혼동하기 쉬워요.','수업에서는 두 backbone을 실선으로 그리고 가운데 pairing을 점선으로 표시하세요. 두 가닥이 분리돼도 backbone은 그대로 남을 수 있다는 점을 학생에게 보여 주세요.'],
  ['3. 5′와 3′ 방향','5′와 3′는 sugar의 carbon 위치에서 나온 이름이에요. 두 DNA 가닥은 antiparallel이라 대응 위치를 같은 쪽에서 보면 반대 방향으로 읽힙니다.','짧은 모형 5′–ATG–3′의 맞은편에 3′–TAC–5′를 놓으세요. 그 상보 가닥을 5′부터 쓰라는 질문에는 반대쪽부터 읽어 5′–CAT–3′로 적어요.'],
  ['4. Pairing으로 자료 검증','완전한 표준 double-stranded DNA에서는 가닥 전체를 합쳤을 때 A와 T, G와 C가 각각 같은 수예요. 한 가닥에서는 이 비율이 맞을 필요가 없어요.','예를 들어 double-stranded DNA의 A가 30%라면 T도 30%예요. 남은 40%를 G와 C가 나눠 각각 20%예요. 먼저 한 가닥인지 두 가닥 합계인지 확인하세요.']
 ],['방향을 손으로 표시','5′–TGA–3′의 complement를 먼저 맞은편 방향으로, 그 다음 5′→3′ 방향으로 써 보세요.','맞은편은 3′–ACT–5′이고 5′부터 다시 쓰면 5′–TCA–3′예요.'],[
 ['Nucleotide의 구성은?','Phosphate, sugar, nitrogenous base','Glycerol과 fatty acids','Amino group만','Glucose 두 개','세 구성 요소를 그림에 표시할 수 있어요.'],
 ['RNA의 sugar는?','Ribose','Deoxyribose','Glycogen','Cellulose','RNA는 ribose를 사용해요.'],
 ['한 DNA 가닥의 backbone을 잇는 결합은?','Phosphodiester bond','Hydrogen bond만','Peptide bond','Glycosidic bond만','가닥의 backbone을 잇는 공유 결합이에요.'],
 ['DNA 두 가닥의 방향 관계는?','Antiparallel','둘 다 같은 방향','양쪽에 5′ 끝만 있다.','방향이 정의되지 않는다.','두 가닥의 5′→3′ 방향이 서로 반대예요.'],
 ['5′–ATG–3′와 짝짓는 가닥을 자체 5′→3′ 방향으로 쓰면?','CAT','TAC','ATG','GTA','위치를 맞춰 TAC를 적은 뒤 반대로 읽어요.'],
 ['완전한 이중 가닥에서 A가 30%면 G는?','20%','30%','40%','70%','A와 T에 60%를 배정하고 나머지를 나눠요.'],
 ['한 가닥의 A와 T는 반드시 같나요?','아니요. 표준 pairing 조건의 이중 가닥 합계에서 관계가 성립해요.','한 가닥에서도 항상 같아요.','RNA에서만 항상 같아요.','DNA에 T가 없어요.','관찰한 범위를 확인해야 해요.'],
 ['RNA가 접힐 수 있는 이유 중 하나는?','한 RNA 안의 상보적 영역이 짝지을 수 있다.','RNA는 반드시 모두 직선이다.','Nucleotide에 bases가 없다.','모든 RNA가 지방으로 둘러싸인다.','한 가닥에서도 서로 다른 부분이 만날 수 있어요.']
 ],{
 source:apBioChapter('Nucleic Acids','3-5-nucleic-acids'),
 goal:'Nucleotide와 backbone 구조를 그리고 pairing과 5′→3′ 방향을 가르친다.',
 prompt:'Construct a model. 5′–AGC–3′와 맞은편 가닥을 방향 표시와 함께 그리세요. Identify 두 결합 유형을 표시하고, Calculate 전체 표준 DNA에서 C가 18%라면 A의 비율을 구하세요.',
 answer:'맞은편은 3′–TCG–5′예요. 상보적인 문자(1점), 반대 방향(1점), 가닥 내 phosphodiester(1점), 가닥 사이 hydrogen bonds(1점), C와 G가 각각 18%여서 A와 T가 각각 32%(1점).',
 teach:'학생이 “두 가닥을 벌리면 backbone이 잘려”라고 말해요. 점선만 지운 모형을 보여주고, 두 가닥의 5′와 3′ 끝이 그대로 남아 있는지 묻습니다.'
 });

addApLesson('proteins','Proteins',
 'Topic 1.7. Amino acid sequence와 접힌 구조를 구분하고 protein의 양과 기능을 각각 해석해요.',
 'Protein 양과 activity의 분리','Percent of reference',120,[
  ['Reference','Protein 양과 activity를 각각 100%로 기준화했어요.',[['Protein',100],['Activity',100]]],
  ['Less protein','Protein 양 50%, activity 50%예요. 양 감소와 전체 activity가 같은 비율이에요.',[['Protein',50],['Activity',50]]],
  ['Lower activity','Protein 양 100%, activity 25%예요. 같은 양으로 환산해도 activity가 낮아요.',[['Protein',100],['Activity',25]]]
 ],[
  ['1. Amino acids와 peptide bonds','Amino acid에서 amino group, carboxyl group과 R group을 표시하세요. R group은 amino acid마다 달라 주변 물질과 상호작용하는 방식에 영향을 줘요.','Peptide bonds가 amino acids를 이어 polypeptide를 만들어요. N-terminus와 C-terminus를 표시하면 sequence를 읽는 방향을 구분할 수 있어요.'],
  ['2. 네 수준의 구조','Primary는 amino acid sequence, secondary는 backbone의 hydrogen bonding으로 형성되는 α helix나 β sheet 같은 국소 패턴이에요.','Tertiary는 한 polypeptide의 전체 3차원 모양이고 quaternary는 여러 polypeptide subunits의 배열이에요. 모든 protein이 여러 subunits를 가지는 것은 아니에요.'],
  ['3. Folding 변화와 기능','Hydrophobic interactions, ionic interactions, hydrogen bonds와 일부 disulfide bonds가 구조에 기여할 수 있어요. 변화가 결합 부위의 모양이나 전하를 바꾸면 기능이 달라질 수 있습니다.','pH나 온도가 바뀌어 denaturation이 일어나도 peptide bonds가 모두 끊어지는 것은 아니에요. Sequence가 그대로인데 activity가 낮아지는 모형을 그려 보세요.'],
  ['4. 양과 기능을 따로 측정','100%의 protein 양과 25%의 activity라면 “protein 양이 줄어 activity가 감소했다”만으로는 설명이 어려워요. Folding, 위치나 필요한 cofactor처럼 다른 가설을 시험해요.','상대 activity를 상대 protein 양으로 나눠 비교할 수 있어요. 50/50은 기준의 100/100과 같은 비율이지만, 25/100은 기준의 1/4이에요.']
 ],['Activity를 양으로 나누기','Less protein과 Lower activity의 상대 비율을 각각 구하고, 양만으로 설명하기 어려운 장면을 고르세요.','1과 0.25예요. Lower activity는 양이 기준과 같으므로 다른 설명이 필요해요.'],[
 ['Protein의 primary structure는?','Amino acid sequence','여러 subunits의 배열','α helix 자체','혈액 중 전체 농도','순서가 primary structure예요.'],
 ['Secondary structure에 중요한 것은?','Backbone의 hydrogen bonds','DNA base pairing만','Phosphate bilayer','Glycosidic branching','국소 반복 구조가 생길 수 있어요.'],
 ['Quaternary structure가 필요한 경우는?','여러 polypeptides가 조립된다.','모든 protein이 한 가닥만 있다.','DNA 가닥을 복사한다.','Water만 모인다.','여러 subunits 사이의 배열이에요.'],
 ['Amino acids 사이를 연결하는 결합은?','Peptide bond','Phosphodiester bond','Glycosidic bond','Lipid bilayer','Polypeptide의 backbone을 이뤄요.'],
 ['Denaturation이 일어날 때 가능한 것은?','Sequence가 유지돼도 folding이 달라진다.','항상 peptide bonds가 모두 끊어진다.','R groups가 모두 동일해진다.','모든 protein이 DNA가 된다.','Folding과 사슬 절단을 구별해요.'],
 ['Protein 100%, activity 25%의 상대 비율은?','0.25','4','1','0.75','25/100이에요.'],
 ['Activity 감소의 원인이 folding인지 보려면?','구조나 결합 능력을 추가로 비교한다.','Protein 존재만으로 확정한다.','표의 단위를 지운다.','합계만 다시 계산한다.','Activity 변화에는 여러 설명이 가능해요.'],
 ['R group의 차이가 기능에 영향을 줄 수 있는 이유는?','주변 물질과의 상호작용이 달라질 수 있다.','모든 side chains가 같아진다.','Folding과 상호작용은 무관하다.','항상 peptide bond 자체가 없어진다.','전하나 소수성 변화가 결합 및 folding에 영향을 줄 수 있어요.']
 ],{
 source:apBioChapter('Proteins','3-4-proteins'),
 goal:'Protein 구조 네 수준을 비교하고 양과 기능의 차이를 자료로 설명한다.',
 prompt:'Explain. 처리한 시료의 Protein 양은 80%, Activity는 20%예요. 양 대비 상대 activity를 계산하고, 가능한 분자 기전과 이를 시험할 측정을 제안하세요. Explain 이 값만 보고 어떤 결합이 끊어졌다고 단정할 수 없는 이유도 쓰세요.',
 answer:'20/80 = 0.25(1점). 양 감소만으로 설명하기 어려움(1점). Folding이나 active site의 모양 변화 등 기전(1점). 구조나 substrate binding 등 관련 측정(1점). 여러 기전이 같은 activity 값을 낼 수 있으므로 특정 결합을 확정하기 어려움(1점).',
 teach:'학생이 “열 때문에 protein이 사라졌다”고 답해요. 접힌 모양과 단위의 순서를 각각 그린 뒤, 이 주장에 답하려면 protein의 양과 activity 중 무엇을 재야 하는지 물어보세요.'
 });

document.addEventListener('DOMContentLoaded', () => {
  if (lesson.theme !== 'proteins') return;
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const title = document.createElement('h3');
  title.textContent = 'Unit 1 종합 FRQ · 8점';
  const question = document.createElement('p');
  question.textContent = '네 가상 모형에서 A는 glucose polymer인데 한 enzyme에서 product가 0이고 다른 enzyme에서는 20이에요. B는 cis-unsaturated tails가 많은 phospholipid membrane이에요. C는 표준 double-stranded DNA에서 G가 22%예요. D는 열 처리 뒤 protein 양 80%, activity 20%예요. A의 결합과 enzyme specificity를 연결하고 통제 변수 하나를 쓰세요. B의 tail 배열과 mobility를 예측하세요. C의 A 비율을 계산하고 근거를 적으세요. D의 양 대비 activity를 계산하고 구조 변화로 설명할 가설을 하나 쓰세요.';
  const solution = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '종합 FRQ 모범 답안과 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = 'A는 enzyme에 따라 특정 glycosidic bond를 인식하는 정도가 다를 수 있으며 substrate 양이나 반응 시간을 맞춥니다(2점). B는 굽은 tails가 촘촘한 packing을 제한하므로 같은 온도에서 mobility가 높을 수 있어요(2점). C는 G와 C 각각 22%, 남은 56%를 A와 T가 나눠 A가 28%예요(2점). D는 20/80 = 0.25이며 folding이 바뀌어 결합 부위의 모양이 달라졌을 가능성이 있어요(2점).';
  solution.append(summary, answer);
  panel.append(title, question, solution);
  document.getElementById('worksheet').append(panel);
});

const apCells = { id: 'ap-cells', title: 'Unit 2 · Cells', lessons: [] };
apUnits.push(apCells);

addApLesson('cell-structure', 'Cell Structure and Function',
 'Topic 2.1. Protein 하나가 만들어져 세포 밖으로 나가기까지 따라가면서 organelle마다 왜 특정한 구조를 갖는지 설명해요.',
 '새로 생성된 secretory protein 추적','Labeled protein (model units)',100,[
 ['Early','초기에는 Rough ER에서 80 units가 관찰돼요.',[['Rough ER',80],['Golgi',15],['Secreted',5]]],
 ['Middle','중간에는 Golgi의 67 units가 가장 커요.',[['Rough ER',18],['Golgi',67],['Secreted',15]]],
 ['Late','나중에는 세포 밖에서 76 units가 관찰돼요.',[['Rough ER',4],['Golgi',20],['Secreted',76]]]
 ],[
 ['1. Ribosomes와 protein의 목적지','Ribosome은 rRNA와 protein으로 구성되어 mRNA sequence를 읽고 amino acids를 연결해요. Ribosome 자체에는 membrane이 없고, prokaryotes와 eukaryotes 모두에 존재합니다.',
 'Cytosol에서 translation이 시작돼요. 새로 만들어지는 protein에 적절한 signal이 있으면 ribosome이 rough ER 쪽으로 이동하고, 자라는 protein은 ER lumen 또는 membrane으로 들어갑니다. Cytosol에 남는 많은 protein은 free ribosome에서 합성돼요.'],
 ['2. Endomembrane system에서 일어나는 일','Rough ER은 ribosomes가 붙어 있고 일부 proteins의 folding과 초기 modification을 도와요. Smooth ER은 ribosomes가 붙어 있지 않은 영역이며 lipid synthesis에 관여합니다. 세포 종류에 따라 detoxification이나 Ca²⁺ 저장에도 관여해요.',
 'Transport vesicle은 ER에서 나온 물질을 Golgi의 cis side에 전달해요. Golgi는 일부 carbohydrate chains를 수정하고 trans side에서 목적지에 따라 분류해요. Secretory vesicle이 plasma membrane과 fusion하면 수용성 cargo가 세포 밖으로 나갑니다.'],
 ['3. 분해와 저장도 compartment가 필요해요','Lysosome 안의 acidic environment에서 hydrolytic enzymes가 macromolecules를 분해해요. Membrane은 이 환경을 cytosol과 구분해 줍니다. 낡은 세포 성분을 분해하면 일부 구성 단위를 다시 사용할 수 있어요.',
 'Plant cell의 large central vacuole은 물과 solutes를 보관하고 turgor pressure를 유지하는 데 기여해요. Cell wall은 팽창을 제한합니다. Vacuole과 cell wall을 함께 그려 두 구조의 역할을 구분해 보세요.'],
 ['4. Energy conversion과 membrane surface','Mitochondrion의 inner membrane은 cristae를 이루어 넓은 면적을 확보해요. Electron transport와 ATP synthesis에 관련된 membrane proteins가 이곳에 있어요. Chloroplast의 thylakoid membranes는 빛 에너지를 이용하는 반응이 일어나는 장소예요.',
 'Plant cells도 mitochondria에서 cellular respiration을 해요. Chloroplast와 mitochondrion은 vesicle을 통해 secretory cargo를 옮기는 endomembrane pathway에 속하지 않아요. 그림에서 Golgi와 이 두 organelles에 각각 기능을 붙여 보세요.'],
 ['5. 시간에 따른 위치로 경로 추론하기','그래프의 label은 처음에 표지한 protein 집단을 추적한 가상 자료예요. 어느 한 칸의 수치보다 표지의 상대적인 위치가 시간에 따라 어떻게 이동하는지 보세요.',
 '순서가 pathway와 일치해도 이것만으로 각 organelle이 필수라는 사실을 입증할 수는 없어요. 한 구간만 방해한 비교와 세포 생존 확인이 필요해요.']
 ],['Golgi bottleneck','Golgi에서 plasma membrane으로 가는 단계만 느려지면 Middle 이후 표지가 어디에 더 많이 남을까요?','Golgi 또는 이동 중인 vesicles에 더 남고, 세포 밖으로 나오는 양이 줄 것으로 예상해요. 정확한 위치는 막힌 단계에 달려요.'],[
 ['mRNA를 읽고 polypeptide를 합성하는 구조는?','Ribosome','Golgi','Lysosome','Smooth ER','Ribosome이 translation을 수행해요.'],
 ['표지된 soluble secretory protein의 순서는?','Rough ER → Golgi → vesicle → extracellular space','Golgi → Rough ER → nucleus','Lysosome → chloroplast → cytosol','Smooth ER → mitochondrion → nucleus','Vesicle은 cargo를 plasma membrane까지 옮겨요.'],
 ['Steroid-producing cell에서 발달할 것으로 예상되는 구조는?','Smooth ER','Nucleolus만','Thylakoid','Cell wall','Smooth ER은 lipid synthesis에 관여해요.'],
 ['Lysosome의 pH가 오르면 어떤 일이 예상되나요?','Acidic pH에서 작동하는 enzymes의 activity가 줄 수 있다.','Ribosomes가 직접 ATP를 합성한다.','Cell wall이 cellulose를 잃는다.','Golgi가 mRNA를 읽는다.','Enzyme activity는 pH 영향을 받아요.'],
 ['Secreted label은 Middle에서 Late까지 얼마나 증가했나요?','61 units','76 units','91 units','56 units','76 − 15 = 61이에요.'],
 ['High ATP demand를 가진 세포에서 cristae가 중요한 이유는?','ATP synthesis와 연결된 inner membrane 면적을 늘린다.','mRNA를 Golgi로 보낸다.','Cellulose 분해를 촉진한다.','Nuclear DNA를 보호한다.','주름이 있는 membrane은 동일한 용적에서 면적을 늘려요.'],
 ['Golgi를 거치는 단계를 조사할 때 중요한 비교는?','같은 시각에 처리군과 대조군의 label 분포와 생존을 비교','시간을 다르게 하고 최종 label만 비교','초기 label을 기록하지 않고 서로 다른 세포를 사용','처리군의 핵 크기만 관찰','경로 변화와 세포 손상을 구별해야 해요.'],
 ['Plant cell에서 물이 빠질 때 turgor의 예상 변화는?','Vacuole의 부피와 turgor가 줄어든다.','Vacuole이 물을 잃어 turgor가 커진다.','Golgi가 cell wall이 된다.','Chloroplast가 nucleus 안으로 이동한다.','물이 줄면 세포 내용물이 wall을 누르는 압력이 작아져요.']
 ],{
 source:apBioChapter('Eukaryotic Cells','4-3-eukaryotic-cells'),
 goal:'세포가 cargo를 만들고, 분류하고, 이동시키는 과정을 구조와 연결한다.',
 prompt:'Late control의 secreted label은 76 units, treatment는 19 units예요. Treatment에서 Golgi label은 control보다 높아요. Calculate 감소율. Describe 정상 경로. Explain 어디에서 병목이 생겼을지 제안하고, 세포 손상과 구별할 비교를 설계하세요.',
 answer:'감소율은 (76−19)/76 × 100 = 75%(1점). Rough ER → Golgi → secretory vesicle → plasma membrane을 제시(1점). Golgi 이후 전달 또는 fusion에 병목을 예측(1점). Golgi 축적과 세포 밖 label 감소를 함께 연결(1점). 같은 시간에 처리·대조군의 생존 또는 membrane integrity를 비교(1점).',
 teach:'칠판에 Rough ER, Golgi, plasma membrane을 그리고 cargo와 vesicle membrane을 두 색으로 표시해요. “Fusion 후 cargo와 vesicle membrane은 각각 어디에 있어?”라고 물어봐요. Cargo는 밖으로, vesicle membrane은 plasma membrane의 일부가 돼요.'
 }, apCells);

addApLesson('cell-size', 'Cell Size',
 'Topic 2.2. Cell이 커질수록 membrane을 통한 교환이 왜 부담이 되는지 숫자와 그림으로 설명해요.',
 '정육면체 Cell의 크기와 교환 면적','SA/V (µm⁻¹)',8,[
 ['1 µm','면적 6 µm², 부피 1 µm³, SA/V 6 µm⁻¹.',[['SA/V',6]]],
 ['2 µm','면적 24 µm², 부피 8 µm³, SA/V 3 µm⁻¹.',[['SA/V',3]]],
 ['4 µm','면적 96 µm², 부피 64 µm³, SA/V 1.5 µm⁻¹.',[['SA/V',1.5]]]
 ],[
 ['1. 면적과 부피는 다른 속도로 커져요','Surface area는 물질이 드나들 수 있는 membrane 면적을 나타내고, volume은 교환이 뒷받침해야 하는 내부 공간을 나타내요. 이 비율을 SA/V라고 써요.',
 '한 변이 L인 정육면체에서 SA = 6L², V = L³, SA/V = 6/L이에요. L이 두 배면 면적은 네 배, 부피는 여덟 배가 돼서 SA/V는 절반이 됩니다. µm²를 µm³로 나누면 µm⁻¹이에요.'],
 ['2. 면적뿐 아니라 거리도 살펴봐요','큰 cell은 총 membrane 면적이 더 커도 내부 부피당 사용할 수 있는 면적은 더 적어요. 단위 면적에서 같은 양을 교환하고 단위 부피당 요구량이 같다면, 큰 cell은 내부 요구량을 충족하기 어려워질 수 있어요.',
 '표면에서 중심까지 거리도 늘어나요. 확산에만 의존하는 모델에서는 중심까지 도착하는 데 더 오래 걸려요. SA/V와 diffusion distance는 서로 관련되지만 서로 다른 이유입니다.'],
 ['3. 같은 부피여도 shape이 달라지면','납작하고 길게 만들거나 표면을 접으면 부피에 비해 면적이 커질 수 있어요. Small intestine의 흡수 세포는 microvilli로 외부와 접하는 면적을 늘려요. 각 microvillus는 plasma membrane의 돌기예요.',
 '동일한 volume을 가진 두 세포를 비교할 때 실제 교환 속도는 transporter density, gradient와 membrane permeability에도 영향을 받아요. SA/V가 교환 가능성의 한 요소라는 점을 답에 포함해요.'],
 ['4. Diffusion block 모델 읽기','모든 면에서 0.5 cm 들어온 물질을 관찰한 정육면체를 상상해요. 2 cm cube의 중심에는 1 cm cube가 남아 전체 8 cm³ 가운데 1 cm³이 미도달 상태예요. 따라서 도달한 비율은 87.5%예요.',
 '4 cm cube에서는 남은 중심의 변이 3 cm이고 부피는 27 cm³이에요. 도달 비율은 37/64, 약 57.8%예요. 큰 cube가 도달한 총 부피는 더 커도 내부에서 도달한 비율은 더 작아요.'],
 ['5. 몸의 열 교환에 적용하기','같은 모양과 비슷한 단열 조건에서 작은 몸은 부피 또는 질량 대비 더 많은 표면을 가져요. 외부가 더 차갑다면 질량당 열을 더 빠르게 잃기 쉬워요.',
 '실제 동물 비교에서는 fur, 혈류, 자세, 외부 온도도 고려해요. 수학 모델에서 무엇을 같게 두었는지 밝히면 예측이 어디까지 적용되는지 학생에게 설명할 수 있어요.']
 ],['측정값 해석','2 cm cube와 4 cm cube에서 0.5 cm씩 들어왔다면 어느 쪽에서 더 큰 비율이 도달했나요?','2 cm cube는 87.5%, 4 cm cube는 약 57.8%예요. 도달한 총 부피와 도달한 비율을 따로 비교해요.'],[
 ['변이 3 µm인 cube의 SA/V는?','2 µm⁻¹','6 µm⁻¹','18 µm⁻¹','0.5 µm⁻¹','6/L = 6/3이에요.'],
 ['변을 3배로 늘리면 volume은?','27배','3배','9배','81배','세 방향의 길이를 곱해요.'],
 ['2 µm와 4 µm cube의 교환 면적 비교는?','4 µm cube가 총 면적은 더 크고 SA/V는 더 낮다.','4 µm cube가 두 값 모두 더 낮다.','두 cube의 SA/V는 같다.','4 µm cube가 두 값 모두 더 높다.','96 > 24, 1.5 < 3이에요.'],
 ['microvilli가 흡수에 기여하는 원리는?','내부 volume 대비 접촉하는 plasma membrane 면적 증가','외부 concentration만 증가','중심에서 mitochondria 수 감소','Nucleus에서 DNA를 더 빠르게 복제','같은 부피에 더 넓은 교환 표면을 제공해요.'],
 ['4 cm cube에 사방에서 0.5 cm 들어갔다면 남은 중심의 변은?','3 cm','3.5 cm','2 cm','0.5 cm','양쪽 면에서 각각 0.5를 빼요.'],
 ['고정된 시간 동안 크기만 비교하려면?','같은 조성, 온도, 외부 용액을 사용한다.','큰 cube의 시간을 더 길게 정한다.','서로 다른 dyes를 쓴다.','작은 cube만 저어 준다.','교환 조건을 일정하게 해야 크기의 효과를 비교할 수 있어요.'],
 ['외부가 차가울 때 형태와 단열이 같은 작은 동물의 예측은?','질량당 열 손실이 더 클 수 있다.','총 열 손실이 언제나 더 크다.','SA/V가 더 낮다.','열을 잃을 수 없다.','열 손실을 질량으로 나눈 값과 총량은 달라요.'],
 ['같은 SA/V에 solute uptake가 다르면 무엇을 더 조사하나요?','Transporter density와 gradient','보고서 제목','SA/V 단위를 바꾸기','Cell 크기를 기록에서 제거하기','실제 교환은 geometry 외 요소에도 의존해요.']
 ],{
 source:apBioChapter('Prokaryotic Cells and Cell Size','4-2-prokaryotic-cells'),
 goal:'SA/V와 diffusion distance를 이용해 cell size와 shape의 영향을 예측한다.',
 prompt:'한 변 3 µm인 cube A와 6 µm인 cube B에서 SA/V를 각각 Calculate 하세요. Explain 같은 단위 면적당 공급량과 단위 부피당 요구량을 가정할 때 어느 쪽이 공급 부족에 취약한지 설명하세요. Predict B에 membrane folds가 생기면 무엇이 달라지는지 쓰세요.',
 answer:'A = 2 µm⁻¹(1점), B = 1 µm⁻¹(1점). B가 취약할 것으로 예측(1점). 내부 부피당 교환 면적이 절반이라 같은 조건의 공급량이 상대적으로 적다는 근거(1점). Folds가 volume에 비해 SA를 높여 SA/V를 증가시킬 수 있다고 연결(1점).',
 teach:'같은 크기 블록 8개를 모아 하나의 cube를 만들고, 바깥으로 노출되는 면과 블록끼리 붙는 면을 학생이 세게 하세요. “블록을 다시 떼면 부피와 노출 면적은 각각 어떻게 돼?”라고 확인해요.'
 }, apCells);

addApLesson('plasma-membrane', 'Plasma Membrane',
 'Topic 2.3. Fluid mosaic model로 membrane의 구조를 그리고, 온도나 lipid 조성이 바뀌었을 때 움직임을 예측해요.',
 '같은 낮은 온도에서 lipid 이동성 비교','Relative mobility (model units)',100,[
 ['Mostly saturated','가상 이동성 25. 곧은 tails가 상대적으로 조밀하게 배열돼요.',[['Mobility',25]]],
 ['Mixed tails','가상 이동성 52. 중간 정도의 packing을 보이는 조건이에요.',[['Mobility',52]]],
 ['Mostly cis-unsaturated','가상 이동성 74. 꺾인 tails가 조밀한 packing을 방해해요.',[['Mobility',74]]]
 ],[
 ['1. 물이 양쪽에 있을 때의 배열','Phospholipid는 polar hydrophilic head와 nonpolar hydrophobic tails를 가진 amphipathic molecule이에요. 두 층의 heads가 각각 cytosol과 extracellular fluid를 향하고 tails가 안쪽에서 마주 봐요.',
 '물과 접하는 hydrophobic surface를 줄이는 배열이 유리해요. 작은 구멍으로 tails가 물에 노출되면 주변 lipids가 재배치될 수 있어요. 이 때문에 bilayer는 움직일 수 있으면서 경계를 유지합니다.'],
 ['2. Fluid mosaic model 읽기','Fluid는 많은 lipids와 일부 proteins가 층 안에서 옆으로 이동할 수 있다는 뜻이에요. Mosaic은 phospholipids, proteins, sterols와 carbohydrates가 서로 다른 위치와 역할을 가진다는 뜻이에요.',
 'Integral membrane proteins는 bilayer 안에 자리 잡고, transmembrane proteins는 양쪽 면을 가로질러요. Peripheral proteins는 한쪽 표면과 결합합니다. Cytoskeleton에 고정된 일부 proteins는 lateral mobility가 제한될 수 있어요.'],
 ['3. 양쪽 표면의 차이','Glycoproteins와 glycolipids의 carbohydrate chains는 일반적으로 plasma membrane의 extracellular face에 있어요. 이들은 세포 인식 및 상호작용에 관여해요. 막을 옆에서 자른 그림에 carbohydrate chain을 붙여 어느 쪽이 밖인지 확인하세요.',
 'Receptor는 extracellular signal을 인식할 수 있고, transporter는 특정 solute의 이동을 도울 수 있어요. 같은 위치에 박혀 있는 protein이라도 기능은 구조에 따라 달라져요.'],
 ['4. 온도, fatty acids, cholesterol','Cis double bond는 fatty acid tail을 굽게 해 lipid가 조밀하게 배열되기 어렵게 만들어요. Tail 길이와 온도도 packing에 영향을 줘요. 일반적으로 온도가 낮으면 움직임이 줄어요.',
 'Cholesterol은 animal membranes의 fluidity를 완충해요. 낮은 온도에서는 촘촘한 packing을 방해하고, 높은 온도에서는 주변 phospholipids의 움직임을 제한할 수 있어요. “Cholesterol이 항상 fluidity를 높인다”는 설명에는 온도 조건이 빠져 있어요.'],
 ['5. 모델 자료로 구조 추론하기','그래프는 온도와 tail 길이 등을 같게 두고 composition을 바꾼 모델이에요. 25에서 74로 이동성이 증가했다는 수치와 cis tails의 packing 설명을 연결하세요.',
 'Mobility는 막 안의 움직임을 말해요. 이동성이 큰 막에서 모든 solutes가 쉽게 통과한다는 결론은 이 자료로 낼 수 없어요. Solute flux를 따로 측정해야 해요.']
 ],['막의 두 얼굴','표면의 carbohydrate chains가 보이는 쪽을 어떻게 표시할까요?','Extracellular side를 표시하고, chains가 protein 또는 lipid에 붙어 있다는 점을 그림에 보여 주세요.'],[
 ['물에 접하는 구조는?','Hydrophilic heads','Hydrophobic tails만','Cholesterol 전체','Cis double bonds만','Bilayer 양쪽이 수용액을 마주해요.'],
 ['Fluid의 직접적인 의미는?','많은 lipids가 층 안에서 옆으로 이동한다.','모든 proteins가 자유롭게 이동한다.','Tails가 수용액으로 풀려 나온다.','Membrane의 구조가 일정하게 고정돼 있다.','움직임에는 제한이 있을 수 있어요.'],
 ['같은 조건의 cis-unsaturated tails는 packing에 어떤 영향을 주나요?','조밀한 packing을 방해한다.','항상 tails를 곧게 만든다.','Heads의 polarity를 없앤다.','Lipid를 amino acid로 바꾼다.','Cis double bond에서 tail이 굽어요.'],
 ['Extracellular face를 표시할 단서는?','Glycoprotein에 결합한 carbohydrate chain','Cytoskeleton filament','Cytosolic ATP','단독 rRNA','세포 인식에 쓰이는 chains가 바깥쪽에 노출돼요.'],
 ['두 극단 조건의 모형 mobility 차이는?','49 units','74 units','99 units','27 units','74 − 25 = 49예요.'],
 ['낮은 온도에서 cholesterol의 가능한 효과는?','Lipids가 지나치게 조밀하게 배열되는 것을 방해한다.','모든 lateral movement를 멈춘다.','Lipid layer를 protein layer로 바꾼다.','항상 membrane을 더 경직시킨다.','효과를 온도와 함께 설명해요.'],
 ['Transmembrane protein의 bilayer 내부 구간은 어떤 성질일까요?','Tails와 닿는 부분에 nonpolar residues가 많다.','Membrane 내부 쪽에만 긴 carbohydrate chain이 있다.','Tails와 닿는 구간이 모두 강한 charge를 띤다.','외부와 내부에 구분이 없다.','Nonpolar residues는 hydrophobic core와 상호작용할 수 있어요.'],
 ['Mobility만 측정했다면 어떤 결론이 직접 뒷받침되나요?','이 조건에서 lipid movement의 차이가 있다.','모든 solute flux가 같은 비율로 증가한다.','모든 proteins가 빠르게 이동한다.','거대 molecules가 bilayer를 자유롭게 통과한다.','측정한 것과 추론한 것을 구분해요.']
 ],{
 source:apBioChapter('Components and Structure','5-1-components-and-structure'),
 goal:'Fluid mosaic model을 설명하고 lipid composition과 temperature로 fluidity를 예측한다.',
 prompt:'한 낮은 온도에서 Model A의 이동성은 25, B는 74예요. B에 cis-unsaturated tails가 더 많아요. Calculate 차이를 구하세요. Explain B의 결과를 구조와 연결하세요. 새 실험에서 temperature를 바꾸려면 어떤 변수와 측정치를 사용할까요?',
 answer:'49 units(1점). Cis double bond가 tail을 굽게 함(1점). 덜 조밀한 packing을 높은 mobility와 연결(1점). Temperature가 independent variable(1점). 같은 lipid composition에서 mobility를 같은 방법으로 측정(1점).',
 teach:'동전으로 heads, 빨대로 tails를 그리고 곧은 빨대와 구부린 빨대를 같은 너비에 채워 보게 해요. “빨대 모양이 달라지면 물을 향하는 쪽도 뒤집혀?”라고 물어 packing과 orientation을 구분시켜요.'
 }, apCells);

addApLesson('membrane-permeability', 'Membrane Permeability',
 'Topic 2.4. 어느 물질이 bilayer를 직접 통과하는지 예측하고, protein이 들어간 membrane과 비교해 증거를 해석해요.',
 'Protein이 없는 bilayer와 수송 경로가 있는 membrane','Initial flux (model units)',100,[
 ['Protein-free','O₂ 80, glucose 2, Na⁺ 1. Hydrophobic core가 polar 및 charged solutes에 장벽이 돼요.',[['O₂',80],['Glucose',2],['Na⁺',1]]],
 ['Glucose carrier','O₂ 80, glucose 48, Na⁺ 1. Glucose 경로를 추가했어요.',[['O₂',80],['Glucose',48],['Na⁺',1]]],
 ['Na⁺ channel','O₂ 80, glucose 2, Na⁺ 64. Na⁺의 flux가 선택적으로 증가했어요.',[['O₂',80],['Glucose',2],['Na⁺',64]]]
 ],[
 ['1. Core를 통과할 때 무엇이 중요할까요?','Selective permeability는 membrane이 물질마다 다른 통과 속도를 보인다는 뜻이에요. O₂와 CO₂처럼 작은 nonpolar molecules는 hydrophobic core에 들어가기 쉬워 bilayer를 직접 통과할 수 있어요.',
 'Glucose처럼 비교적 큰 polar molecules와 Na⁺처럼 charge를 가진 ions는 막 안쪽에서 물과의 유리한 상호작용을 잃어야 해요. Na⁺가 glucose보다 작아도 charge가 큰 장벽이 됩니다.'],
 ['2. 물은 어떻게 이동할까요?','Water는 작고 polar해요. Bilayer를 직접 통과할 수 있지만, 세포에 따라 aquaporins가 있으면 이동이 훨씬 빨라져요. Aquaporin은 물이 지나가는 선택적 통로예요.',
 '통로가 열리면 water permeability가 바뀌어요. Net water movement의 방향은 양쪽 용액의 조건에 달려 있어요. 통과하기 쉬운 정도와 어느 방향으로 더 많이 움직이는지를 따로 생각해요.'],
 ['3. Channel과 carrier를 구분해요','Channel은 특정 solute가 지나갈 수 있는 통로를 만들고, carrier는 solute를 결합한 뒤 conformation을 바꿔 반대편에 내놓을 수 있어요.',
 'Transport protein을 통해 이동했다고 해서 ATP를 직접 사용했다는 뜻은 아니에요. Facilitated diffusion은 gradient를 따라 일어나고 직접적인 에너지 투입이 필요 없어요. 상세한 driving force는 Topics 2.5–2.8에서 다뤄요.'],
 ['4. 모형 자료로 selectivity를 검토해요','같은 solute의 flux를 서로 다른 membrane에서 비교해요. Na⁺는 protein-free에서 1, Na⁺ channel이 있는 조건에서 64예요. Glucose는 이 두 조건에서 모두 2예요. 이 패턴은 channel이 특정 solute의 이동을 높인다는 설명을 지지해요.',
 '서로 다른 solute의 절대 flux를 비교하려면 gradient와 측정 단위도 확인해요. Ion의 경우 concentration difference에 더해 voltage difference도 이동에 영향을 줘요.'],
 ['5. 변화가 없을 때의 해석','실제 반복 실험에서 flux가 비슷하게 나오면 실험에 사용한 자료와 분석으로 차이를 검출하지 못한 것일 수 있어요. 평균뿐 아니라 반복마다 값이 얼마나 달라지는지 확인해요.',
 'Null hypothesis를 “두 membrane의 해당 solute 평균 flux 차이가 없다”로 두고, 적절한 검정 결과로 판단해요. 이 가상 그래프에는 반복값과 통계량이 없어서 p-value를 계산하거나 유의성을 주장할 수 없어요.']
 ],['독립적인 비교','Glucose carrier가 Na⁺도 옮기는지 보려면 어떤 두 막에서 무엇을 재야 할까요?','같은 Na⁺ driving force에서 protein-free와 glucose carrier의 Na⁺ 초기 flux를 비교해요.'],[
 ['O₂가 bilayer를 직접 지나가기 쉬운 이유는?','작고 nonpolar하다.','O₂가 Na⁺보다 큰 charge를 갖는다.','반드시 ATP를 분해한다.','O₂가 외부 carbohydrate에 결합한다.','Nonpolar molecule은 hydrophobic core와 상호작용할 수 있어요.'],
 ['Na⁺의 이동을 가로막는 성질은?','Charge가 있어 hydrophobic core를 지나기 어렵다.','Nonpolar tails를 가진다.','크기가 glucose보다 항상 크다.','큰 polymer 사슬을 가진다.','크기와 함께 polarity와 charge를 살펴요.'],
 ['Aquaporin이 직접 바꾸는 것은?','Water permeability','Solute의 charge','모든 solute의 transport rate','양쪽 용액의 초기 solute concentration','선택적인 물 통로를 제공해요.'],
 ['Na⁺ channel 추가 후 Na⁺ 초기 flux의 차이는?','63 units','64 units','65 units','0 units','64 − 1 = 63이에요.'],
 ['Na⁺ channel의 selectivity를 뒷받침하는 관측은?','Na⁺ flux가 증가하지만 glucose flux는 계속 2다.','O₂ flux는 모든 조건에서 80이다.','Glucose carrier가 있을 때 glucose flux가 높다.','Na⁺가 protein-free에서도 1이다.','같은 막의 두 물질 반응을 함께 비교해요.'],
 ['Carrier와 channel의 구조적 차이는?','Carrier는 solute binding과 conformation change를 이용할 수 있다.','Carrier는 phospholipids만으로 만들고 channel은 DNA로 만든다.','모든 channel은 ATP를 직접 분해한다.','Carrier는 항상 모든 solutes를 운반한다.','두 경로 모두 selectivity를 보일 수 있어요.'],
 ['Na⁺ flux 차이를 channel에 연결하려면 맞출 조건은?','Voltage, Na⁺ gradient, membrane 면적','측정한 flux 자체','서로 다른 membrane 면적','Channel 유무까지 동일하게 함','Driving force와 면적을 일정하게 하고 channel 유무를 바꿔요.'],
 ['반복값이 없는 이 모형이 직접 보여주는 것은?','조건별 모형 flux와 관측된 차이','차이의 p-value','모든 세포에 적용할 실제 막 투과율','반복 실험의 표준편차','통계적 판단에는 독립적인 반복 자료가 필요해요.']
 ],{
 source:apBioChapter('Passive Transport','5-2-passive-transport'),
 goal:'Solute의 구조와 membrane의 통과 경로를 이용해 permeability 자료를 해석한다.',
 prompt:'동일 조건에서 protein-free와 Na⁺ channel membrane의 Na⁺ 초기 flux는 각각 1과 64예요. Calculate 절대 차이. Explain 왜 차이가 나는지 쓰세요. Propose Na⁺ channel이 glucose flux도 바꾸는지 검증하는 비교를 설계하세요.',
 answer:'63 units(1점). Na⁺의 charge와 hydrophobic core를 연결(1점). Channel이 Na⁺에 막을 가로지르는 경로를 제공함을 설명(1점). Channel 유무 두 조건에서 glucose 초기 flux 비교(1점). Glucose gradient, 면적 또는 온도를 통제하고 독립 반복을 실시(1점).',
 teach:'O₂, glucose, Na⁺ 카드를 같은 막 그림 앞에 놓고 어떤 카드를 직접 보낼지 고르게 해요. “Na⁺가 glucose보다 작아도 왜 더 쉽게 통과한다고 할 수 없지?”라고 물으면 size만으로 예측하는 오개념을 드러낼 수 있어요.'
 }, apCells);

addApLesson('membrane-transport','Membrane Transport',
 'Topic 2.5. 물질의 이동 방향과 에너지원, 이동 경로를 각각 표시해 passive transport와 active transport를 구분해요.',
 'ATP 공급을 바꾼 가상 membrane model','Initial transport rate (model units)',100,[
 ['Before','ATP 공급 중: O₂ 36, glucose 52, pump 70.',[['O₂',36],['Glucose',52],['Pump',70]]],
 ['ATP low','기존 gradients가 아직 유지되는 짧은 시간: O₂ 36, glucose 52, pump 20.',[['O₂',36],['Glucose',52],['Pump',20]]],
 ['Partial recovery','ATP 공급을 일부 복구한 조건에서 pump는 55로 올라와요.',[['O₂',36],['Glucose',52],['Pump',55]]]
 ],[
 ['1. 화살표에 방향과 이유 적기','Diffusion은 분자의 무작위 운동으로 일어나요. 한쪽에 입자가 많으면 같은 시간에 그쪽에서 반대편으로 넘어가는 입자가 평균적으로 더 많아져요. 두 쪽의 이동을 빼면 net movement가 나옵니다.',
 'Concentration이 같을 때 두 방향의 이동은 계속되고 평균 net movement는 0이에요. Neutral solute라면 concentration gradient, ion이라면 concentration과 charge에 작용하는 전기적 힘을 함께 봐요.'],
 ['2. Passive transport의 두 경로','O₂는 bilayer를 직접 지날 수 있어요. Glucose는 특정 carrier를 거쳐 내려갈 수 있어요. 두 경로 모두 solute의 gradient가 net movement를 이끌고, 옮기는 단계에서 ATP hydrolysis를 필요로 하지 않아요.',
 '예를 들어 glucose가 밖에 더 많으면 적절한 carrier가 있는 세포로 net entry가 일어나요. 안쪽에 더 많아지면 같은 종류의 수동 경로를 통한 net movement는 반대로 바뀔 수 있어요.'],
 ['3. Active transport는 gradient를 유지할 수 있어요','Primary active transport는 ATP hydrolysis 같은 에너지원을 수송 단계와 직접 연결할 수 있어요. Secondary active transport는 다른 물질이 자신의 electrochemical gradient를 따라 움직일 때 나오는 에너지를 이용합니다.',
 'ATP 공급을 끊어도 기존 ion gradient가 잠시 남으면 secondary transport가 계속될 수 있어요. 시간이 지나 gradient가 사라지면 secondary transport도 감소할 수 있어서 어느 시점에 속도를 잰 것인지가 중요해요.'],
 ['4. 실험에서 직접 효과와 간접 효과 나누기','ATP low에서 O₂와 glucose는 시작 조건이 같은 짧은 시간 동안 유지되고 pump만 낮아져요. 이 차이는 pump가 ATP 공급에 더 직접적으로 의존한다는 설명과 일치해요.',
 '장시간 모든 속도가 줄어들 수도 있어요. ATP가 낮으면 세포 상태나 gradients가 달라지기 때문이에요. ATP 상태, membrane integrity, 시작 gradient를 기록하고 대조군과 같은 시간에 측정하세요.']
 ],['왜 초기 속도를 재나요?','ATP를 낮춘 뒤 30초와 30분의 결과가 다르면 무엇을 추가로 확인하나요?','각 시점의 ATP와 ion gradient, membrane integrity를 비교해 직접 반응과 뒤따른 변화를 구분해요.'],[
 ['Equilibrium에서 입자는?', '두 방향으로 움직이고 net flux는 0이다.','전부 정지한다.','한 방향으로만 움직인다.','ATP를 써야 움직인다.','두 방향 속도가 평균적으로 같아요.'],
 ['Neutral solute의 수동 이동을 이끄는 것은?','Concentration gradient','Ribosome 수','ATP의 직접 결합','Cell wall 두께만','입자 농도 차이가 방향을 정해요.'],
 ['Gradient를 따라 움직이는 glucose가 carrier를 쓸 때는?','Facilitated diffusion','Primary active transport','Exocytosis','Endocytosis','경로에 protein이 있어도 에너지원은 gradient예요.'],
 ['ATP low의 pump 감소량은?','50 units','20 units','70 units','90 units','70−20 = 50이에요.'],
 ['Pump의 감소율은 처음 대비 약 얼마인가요?','71%','29%','50%','200%','50/70 × 100이에요.'],
 ['같은 pump를 재시험할 때 일정하게 둘 조건은?','초기 gradient와 membrane 면적','ATP 공급','측정 결과','Pump 속도 자체','ATP 공급을 바꾸고 비교 조건을 고정해요.'],
 ['Secondary transport가 ATP 감소 직후 잠시 계속되는 이유는?','이미 형성된 ion gradient가 남아 있다.','농도 차이는 순간적으로 항상 사라진다.','수송은 세포 밖에서 일어나지 않는다.','모든 carrier가 ATP를 직접 분해한다.','저장된 gradient 에너지를 쓸 수 있어요.'],
 ['Ion에는 concentration 외에 무엇이 필요할까요?','Membrane potential','DNA 길이','Cell wall 색','Ribosome 크기','전기적 힘도 방향에 영향을 줘요.']
 ],{
 source:apBioChapter('Active Transport','5-3-active-transport'),
 goal:'이동 경로, gradient 방향, 에너지원을 근거로 transport를 분류한다.',
 prompt:'ATP low에서 pump의 percent decrease를 Calculate 하세요. Identify 어떤 물질이 membrane을 직접 지나는지 쓰세요. Explain glucose가 계속 이동할 수 있는 이유와, ATP 감소의 간접 효과를 구분할 측정 하나를 제안하세요.',
 answer:'약 71.4%(1점). O₂(1점). Glucose가 gradient를 따라 이동(1점). Carrier가 경로를 제공하고 직접 ATP가 필요하지 않음(1점). 동일 시간대에 gradient나 membrane integrity를 측정(1점).',
 teach:'학생이 “protein을 쓰니까 active transport”라고 말하면 O₂, glucose carrier, ATP pump에 이동 화살표를 그려요. 각 화살표 옆에 에너지원만 따로 쓰게 하세요.'
 },apCells);

addApLesson('facilitated-diffusion','Facilitated Diffusion',
 'Topic 2.6. Channel과 carrier를 비교하고, 농도를 높였을 때 transport rate가 왜 계속 같은 비율로 늘지 않는지 설명해요.',
 '안쪽 농도를 고정하고 바깥쪽 glucose 증가','Initial glucose influx (model units)',100,[
 ['1 mM','표준 carrier 18, 두 배 carrier 36.',[['Standard',18],['Double carrier',36]]],
 ['5 mM','표준 carrier 39, 두 배 carrier 78.',[['Standard',39],['Double carrier',78]]],
 ['15 mM','표준 carrier 46, 두 배 carrier 92. 표준 조건에서 5 → 15 mM의 증가는 7 units예요.',[['Standard',46],['Double carrier',92]]]
 ],[
 ['1. 선택적 경로가 생긴다는 뜻','Channel은 특정 크기와 charge를 가진 입자가 지날 수 있는 수용성 경로를 만들어요. Gated channel은 신호나 membrane voltage 등에 따라 열린 상태와 닫힌 상태 사이를 오갈 수 있어요.',
 'Carrier는 solute를 결합하고 결합 부위가 반대쪽을 향하도록 conformation을 바꿔요. 이 단계에는 시간이 걸려요. Facilitated diffusion에서는 다른 에너지원으로 solute를 uphill로 밀어 올리는 과정이 없어요.'],
 ['2. Saturation을 그래프에서 찾기','낮은 glucose에서 concentration을 높이면 더 많은 carriers가 glucose를 만나 속도가 빨라져요. 높은 concentration에서는 많은 carriers가 이미 수송 중이라 추가 glucose가 있어도 속도 증가가 작아져요.',
 '그래프의 1 → 5 mM에서 표준 조건의 증가는 21 units, 5 → 15 mM에서는 7 units예요. 15 mM에서 carrier를 두 배로 두면 46에서 92로 늘어요. 각 구간의 concentration 간격도 함께 살펴보세요.'],
 ['3. Ion channel과 membrane potential','Ion의 electrochemical gradient는 concentration과 membrane potential을 합친 결과예요. 안쪽이 음전하인 세포에서는 양이온에 대한 전기적 힘이 안쪽을 향해요.',
 '양이온이 안쪽에 더 많다면 concentration에 따른 경향은 바깥쪽이에요. 두 힘이 반대일 때는 각각의 크기를 고려해 방향을 판단해야 해요. Channel 개방은 경로를 바꾸고 두 힘이 방향을 정합니다.'],
 ['4. Carrier 부족과 gradient 감소 구별','약한 influx가 보이면 gradient가 약해졌거나 carrier 수·activity가 떨어졌을 수 있어요. 시작 농도 차이, membrane 면적과 온도를 고정한 뒤 표면 carrier 양과 initial influx를 함께 기록하세요.',
 '속도 곡선이 평평해지는 현상은 carrier capacity와 일치해요. 막 양쪽의 gradient가 흐르는 동안 감소해도 속도가 낮아질 수 있으므로, 곡선을 비교할 때는 시작 직후 같은 시간 구간이 좋아요.']
 ],['Carrier 늘리기','15 mM에서 carrier를 두 배로 늘려도 equilibrium의 최종 glucose 분포가 바뀔까요?','이 모델에서 carrier는 도달 속도를 높여요. 다른 수송이나 반응이 없고 평형 조건이 같으면 최종 농도 차이는 바뀌지 않아요.'],[
 ['Glucose carrier가 자주 쓰는 과정은?','Binding과 conformation change','Vesicle budding','DNA transcription','Cell wall 분해','결합 자리를 반대편으로 노출해요.'],
 ['Channel이 열릴 때 직접 바뀌는 것은?','Ion이 지날 경로의 이용 가능성','Ion의 charge','Ion의 원자 질량','DNA sequence','이동 방향은 electrochemical gradient에 달려요.'],
 ['15 mM에서 carrier 증가 효과는?','46 units 증가','15 units 증가','92 units 증가','변화 없음','92−46 = 46이에요.'],
 ['표준 조건에서 5 → 15 mM의 증가는?','7 units','21 units','39 units','46 units','46−39를 계산해요.'],
 ['높은 glucose에서 rate 증가가 작아지는 가설은?','가용 carrier가 대부분 수송 중이다.','Carrier 하나가 무한한 glucose를 동시에 옮긴다.','Glucose가 더 이상 polar하지 않다.','모든 glucose가 ATP로 변한다.','Carrier의 개수와 주기 시간이 제한돼요.'],
 ['양이온에 작용하는 두 힘의 방향이 반대라면?','각 힘의 크기를 알아야 net 방향을 정한다.','항상 농도만 보면 된다.','항상 전압만 보면 된다.','무조건 ATP를 쓴다.','Electrochemical gradient를 함께 봐요.'],
 ['Carrier가 equilibrium에 주는 효과는?','같은 조건이면 도달 시간을 바꿀 수 있다.','새로운 에너지원을 스스로 생성한다.','최종 equilibrium을 항상 uphill로 바꾼다.','농도 차이를 영구적으로 유지한다.','Passive carrier는 equilibrium을 앞당길 수 있어요.'],
 ['Carrier 수의 효과를 검증하려면?','같은 초기 농도차에서 carrier 수만 바꾼다.','온도와 농도차를 모두 바꾼다.','결과가 같은 시료만 선택한다.','서로 다른 시간에만 측정한다.','독립 변수를 분리해요.']
 ],{
 source:apBioChapter('Passive Transport','5-2-passive-transport'),
 goal:'Facilitated diffusion에서 선택성, saturation, electrochemical gradient를 설명한다.',
 prompt:'15 mM 두 조건의 rate 차이를 Calculate 하세요. Explain 표준 carrier의 rate 증가폭이 고농도에서 작아지는 이유를 쓰세요. Predict 밖과 안의 glucose 농도를 뒤집으면 carrier의 net transport가 어떻게 되는지 설명하세요.',
 answer:'46 units(1점). 높은 농도에서 많은 carriers가 substrate에 결합 또는 수송 중(1점). Carrier의 처리 속도가 제한됨(1점). Net 방향 반전(1점). Neutral glucose의 concentration gradient가 반대로 바뀜(1점).',
 teach:'학생 두 명에게 하나는 통로, 다른 하나는 회전문 역할을 맡겨요. 높은 농도에서 회전문 앞 줄이 늘어도 통과 속도가 같은 비율로 늘지 않는 이유를 직접 말하게 해요.'
 },apCells);

addApLesson('tonicity-osmoregulation','Tonicity and Osmoregulation',
 'Topic 2.7. Water potential을 계산하고, 감자 조직의 질량 자료를 그래프로 그려 osmosis를 설명해요.',
 'Sucrose 농도와 감자 조직의 mass change','Final mass (% of initial)',125,[
 ['0.00 M','110%. 처음 5.00 g이면 5.50 g, mass change +10%.',[['Final mass',110]]],
 ['0.20 M','103%. 처음 5.00 g이면 5.15 g, mass change +3%.',[['Final mass',103]]],
 ['0.40 M','91%. 처음 5.00 g이면 4.55 g, mass change −9%.',[['Final mass',91]]]
 ],[
 ['1. Osmosis와 tonicity','Osmosis는 selectively permeable membrane을 통한 water의 net movement예요. 물은 높은 water potential에서 낮은 water potential로 이동해요. 물 분자는 양쪽 방향으로 움직이므로 net 방향만 표시합니다.',
 'Tonicity는 특정 세포의 volume에 대한 용액의 효과예요. Membrane을 거의 통과하지 않는 solutes에 특히 좌우돼요. Solute가 막을 쉽게 통과하는지에 따라 같은 총 농도의 두 용액이 다른 장기 효과를 보일 수 있어요.'],
 ['2. Water potential 계산하기','Ψ = Ψs + Ψp예요. Ψs는 solute potential, Ψp는 pressure potential이에요. 열린 용기에서 대기압을 기준으로 Ψp = 0으로 두고, 순수한 물은 표준 조건에서 Ψ = 0으로 봐요.',
 'Ψs = −iCRT. Sucrose의 i = 1, C = 0.20 mol/L, R = 0.0831 L·bar/(mol·K), T = 298 K이면 Ψs ≈ −4.95 bar예요. 같은 cell의 Ψ가 −6 bar라면 처음에는 밖(−4.95)에서 안(−6)으로 물이 이동해요.'],
 ['3. Animal cell과 plant cell 비교','Animal cell에서 외부 용액이 hypotonic이면 물이 들어와 cell이 팽창할 수 있어요. Hypertonic이면 물이 나가 cell이 수축해요. Isotonic 조건에서는 통과가 계속돼도 장기적으로 평균 net movement가 없고 volume이 유지돼요.',
 'Plant cell에는 cell wall이 있어 팽창을 제한해요. 물이 들어와 turgor가 커지면 Ψp가 증가해 물의 유입을 줄여요. Hypertonic 조건에서 물을 잃으면 turgor가 감소하고, 심하면 plasma membrane이 wall에서 떨어지는 plasmolysis가 나타나요.'],
 ['4. 조직 데이터로 교차점 찾기','Percent mass change = (final − initial)/initial × 100이에요. 연속적인 sucrose concentration(M)을 x축, percent mass change(%)를 y축에 표시하고 0% 기준선을 그려요. 세 점을 찍으면 0.20 M의 +3%에서 0.40 M의 −9% 사이에 교차점이 있어요.',
 '두 점 사이가 직선이라고 가정하면 0.20 + [3/(3+9)] × 0.20 = 0.25 M예요. 이 조건에서 조직의 평균 net mass change가 0인 용액을 추정한 값이에요. 조직 내부 sucrose concentration을 직접 측정한 값은 아니에요.'],
 ['5. 다른 환경에서 물 균형 유지하기','Freshwater protist의 contractile vacuole은 세포로 유입된 과잉 물을 모아 밖으로 내보낼 수 있어요. Water가 들어오는 과정과 water를 배출하는 세포 활동을 서로 다른 화살표로 그려요.',
 '감자 모델을 반복한다면 같은 조직에서 크기가 비슷한 절편을 쓰고, 담그는 시간과 온도, 겉의 용액을 닦는 방식을 맞춰요. 여러 독립 시료로 평균과 variability를 기록하면 교차점을 더 잘 평가할 수 있어요.']
 ],['Pressure도 더하기','Cell의 Ψs가 −8 bar, Ψp가 +3 bar이고 밖의 Ψ가 −6 bar이면 물의 net 방향은?','Cell Ψ는 −5 bar예요. −5가 −6보다 높으므로 net water movement는 밖으로 향해요.'],[
 ['Water가 net 이동하는 방향은?','높은 Ψ → 낮은 Ψ','낮은 Ψ → 높은 Ψ','높은 pressure → 낮은 pressure만','항상 cell 안으로','Solute와 pressure를 모두 반영해요.'],
 ['Tonicity를 예측할 때 중요한 solutes는?','해당 membrane을 잘 통과하지 않는 solutes','모든 solutes가 언제나 똑같이 중요하다.','물 분자만','항상 sucrose만','용액이 cell volume을 어떻게 바꾸는지 봐요.'],
 ['Cell Ψs −8, Ψp +3일 때 Ψ는?','−5 bar','−11 bar','+5 bar','+11 bar','두 항을 합해요.'],
 ['Hypertonic 용액의 plant cell 예측은?','Water가 빠지고 turgor가 감소한다.','Water가 계속 들어와 turgor가 증가한다.','Cell wall이 녹는다.','Solute potential이 항상 0이 된다.','외부의 낮은 water potential에 물이 이동해요.'],
 ['5.00 g에서 4.55 g이 되면 percent mass change는?','−9%','+9%','−0.45%','91%','(4.55−5.00)/5.00 × 100이에요.'],
 ['선형 보간으로 추정한 0% 교차점은?','0.25 M','0.30 M','0.40 M','0.15 M','+3%에서 −9%까지 전체 변화의 1/4 지점이에요.'],
 ['이 실험에서 x축에 무엇을 표시하나요?','Sucrose concentration (M)','Percent mass change (%)','Water potential과 mass를 동시에','반복 수만','연구자가 조작한 독립 변수를 x축에 둬요.'],
 ['Freshwater protist의 과잉 물 배출 예는?','Contractile vacuole','Ribosome','Thylakoid','Nucleolus','Water 유입과 배출의 메커니즘을 구분해요.']
 ],{
 source:apBioChapter('Passive Transport and Osmosis','5-2-passive-transport'),
 goal:'Water potential, tonicity, 실험 그래프를 연결해 물 이동을 예측한다.',
 prompt:'0.00, 0.20, 0.40 M에서 mass change가 +10%, +3%, −9%예요. Construct 세 점을 포함한 그래프를 그리세요. Estimate 0% 교차점을 구하세요. Explain 0.40 M에서 물이 이동한 방향과 이유를 쓰세요.',
 answer:'x축 Sucrose concentration (M)과 y축 Mass change (%)를 적절한 눈금으로 표시(1점). 세 좌표를 정확히 그림(1점). 0% 교차점 약 0.25 M(1점). 물이 조직 밖으로 net 이동해 질량 감소(1점). 외부 water potential이 초기에 더 낮았다고 설명(1점).',
 teach:'“물이 solute를 따라간다”는 설명에 압력을 추가해 보세요. 두 쪽 Ψs를 같게 두고 한쪽에 압력을 가하는 그림을 그려, 어느 쪽 Ψ가 높아지는지 학생이 설명하게 해요.'
 },apCells);

addApLesson('transport-mechanisms','Mechanisms of Transport',
 'Topic 2.8. Na⁺/K⁺ pump, cotransport, vesicle transport를 연결해 membrane을 건너는 세 가지 방식을 비교해요.',
 'Pump와 cotransport의 연쇄 효과','Initial transport rate (model units)',100,[
 ['Reference','Pump 80, Na⁺-coupled uptake 60, passive O₂ 35.',[['Pump',80],['Coupled',60],['O₂',35]]],
 ['Immediately after pump inhibition','Pump 5, coupled uptake 52, passive O₂ 35. Na⁺ gradient 일부가 남아 있어요.',[['Pump',5],['Coupled',52],['O₂',35]]],
 ['After gradient decreases','Pump 5, coupled uptake 12, O₂ 35. Coupled uptake가 60에서 12로 감소했어요.',[['Pump',5],['Coupled',12],['O₂',35]]]
 ],[
 ['1. Na⁺/K⁺ ATPase의 한 cycle','Cytosolic 쪽에서 Na⁺ 3개가 결합하면 ATP hydrolysis와 연결된 phosphorylation이 pump의 conformation을 바꿔 Na⁺를 밖에 방출해요. 바깥에서 K⁺ 2개가 결합하고 phosphate가 떨어지면 pump가 돌아와 K⁺를 안에 내놓아요.',
 '한 cycle당 양전하 1개가 net으로 나가므로 pump는 electrogenic이에요. Pump가 만든 gradients와 K⁺ leak channels 등 여러 요소가 resting membrane potential에 함께 기여해요.'],
 ['2. Cotransport에서 에너지는 어디서 오나요?','Na⁺–glucose symporter는 Na⁺가 electrochemical gradient를 따라 들어올 때의 에너지를 glucose uptake와 연결할 수 있어요. 두 물질이 같은 방향이면 symport, 반대 방향이면 antiport예요.',
 'Na⁺/K⁺ ATPase와 Na⁺–glucose symporter를 다른 모양으로 그리세요. ATP 아이콘은 pump에 붙이고, symporter에는 Na⁺의 downhill 화살표와 glucose의 uphill 화살표를 붙이면 에너지 연결이 보입니다.'],
 ['3. 큰 cargo는 vesicle로 옮겨요','Endocytosis는 plasma membrane의 일부가 안쪽으로 휘어 vesicle을 형성하는 과정이에요. Phagocytosis는 큰 입자, pinocytosis는 주변 fluid, receptor-mediated endocytosis는 receptor가 인식한 cargo를 들여오는 예예요.',
 'Exocytosis에서는 vesicle membrane이 plasma membrane에 합쳐져 lumen의 cargo가 밖으로 전달될 수 있어요. Cargo가 bilayer의 hydrophobic core를 직접 뚫고 지나는 과정으로 그리지 않아요.'],
 ['4. 시간차는 단계의 단서예요','가상 자료에서 pump inhibition 직후 pump는 80에서 5로 줄지만 coupled uptake는 60에서 52로 줄어요. 한참 뒤 Na⁺ gradient가 작아지면 coupled uptake가 12로 내려가요.',
 '시간차는 기존 gradient가 cotransport를 잠시 유지했다는 설명과 일치해요. Na⁺ gradient를 직접 측정하거나 동일한 막에서 gradient만 복구한 뒤 uptake가 돌아오는지 비교하면 설명을 더 직접적으로 확인할 수 있어요.']
 ],['두 protein 비교','Pump가 줄었지만 Na⁺ gradient를 바깥에서 유지한 모델에서 coupled uptake는 어떻게 될까요?','Symporter가 정상이고 Na⁺의 inward electrochemical gradient가 유지되면 glucose uptake가 계속될 수 있어요.'],[
 ['Na⁺/K⁺ pump 한 cycle의 이동은?','3 Na⁺ 밖, 2 K⁺ 안','2 Na⁺ 밖, 3 K⁺ 안','3 Na⁺ 안, 2 K⁺ 밖','둘 다 밖으로 3개씩','ATP로 서로 다른 ion을 반대 방향으로 옮겨요.'],
 ['Pump 한 cycle의 net charge는?','양전하 1개가 밖으로','양전하 1개가 안으로','양전하 5개가 밖으로','항상 0','세 개 나가고 두 개 들어와요.'],
 ['Glucose symport를 직접 이끄는 에너지는?','Na⁺의 electrochemical gradient','Symporter에 의한 ATP hydrolysis','Cell wall의 탄성','Ribosome 작동','Pump가 간접적으로 gradient를 유지해요.'],
 ['Pump 80 → 5의 절대 감소는?','75 units','85 units','5 units','80 units','80−5 = 75예요.'],
 ['Coupled uptake가 60 → 12로 감소한 비율은?','80%','20%','48%','72%','(60−12)/60 × 100이에요.'],
 ['Receptor-mediated endocytosis의 특징은?','Receptor가 특정 cargo를 인식한다.','O₂가 core에 녹아 막을 직접 건넌다.','Na⁺가 ion channel을 지난다.','Vesicle의 cargo가 밖으로 방출된다.','Cargo를 선택해 들여올 수 있어요.'],
 ['Exocytosis로 수용성 cargo가 방출되면 vesicle 막은?','Plasma membrane에 합쳐진다.','Cargo와 함께 통째로 extracellular fluid에 녹는다.','Nucleus로 자동 이동한다.','새 cell wall로 변한다.','Membrane fusion과 cargo 방출을 구분해요.'],
 ['Pump와 symporter 사이 연결을 검증하는 비교는?','Pump 억제 후 Na⁺ gradient만 유지했을 때 uptake를 비교한다.','온도와 solute를 동시에 바꾼다.','ATP만 한번 측정하고 uptake는 재지 않는다.','제일 낮은 수치 한 개만 선택한다.','중간 단계인 gradient를 분리해 시험해요.']
 ],{
 source:apBioChapter('Bulk Transport','5-4-bulk-transport'),
 goal:'Primary active, secondary active, vesicle transport의 과정과 에너지 연결을 설명한다.',
 prompt:'Calculate 장시간 후 coupled uptake의 감소율을 구하세요. Explain pump가 정지한 직후 coupled uptake가 0이 되지 않는 이유를 쓰세요. Predict pump 억제 중 Na⁺ gradient를 복구하면 어떤 변화가 생길까요?',
 answer:'80% 감소(1점). 기존 Na⁺ gradient가 잠시 남음(1점). 이 gradient가 glucose symport의 에너지원(1점). Coupled uptake가 증가할 것으로 예측(1점). Symporter 자체가 손상되지 않았다는 조건 명시(1점).',
 teach:'학생에게 Na⁺/K⁺ pump와 glucose symporter를 각각 그리게 하고, “ATP를 쓰는 곳은 어디야? Glucose가 uphill로 갈 수 있게 해 주는 바로 앞 단계는 뭐야?”라고 물어요.'
 },apCells);

addApLesson('cell-compartmentalization','Cell Compartmentalization',
 'Topic 2.9. 같은 cell 안에서 서로 다른 조건이 유지되어야 하는 이유를 enzyme activity와 reaction surface로 설명해요.',
 'Acidic compartment와 cytosol의 가상 효소 반응','Relative enzyme activity (model units)',100,[
 ['Separate compartments','산성 compartment의 enzyme A 88, cytosol의 enzyme B 80.',[['A',88],['B',80]]],
 ['Compartment pH rises','Compartment만 중성에 가까워지면 A 24, B 80.',[['A',24],['B',80]]],
 ['Mixed at intermediate pH','막이 구획을 나누지 못하고 균일한 pH 6이라고 가정하면 A 43, B 48.',[['A',43],['B',48]]]
 ],[
 ['1. Membrane은 다른 조건을 유지할 수 있게 해요','Compartment는 cell 안의 특정 공간이에요. Membrane과 transport proteins가 ions, solutes, proteins의 출입을 조절하면 compartment마다 pH와 solute concentration을 다르게 유지할 수 있어요.',
 '예를 들어 lysosome은 내부의 acidic pH에서 잘 작동하는 hydrolytic enzymes로 macromolecules를 분해해요. Cytosol과 pH·enzyme을 구분하면 다른 곳에서 일어나는 반응과 경쟁하거나 불필요한 접촉을 줄일 수 있어요.'],
 ['2. Enzyme과 substrate의 만남을 조절해요','관련 enzymes와 substrates가 같은 공간에 모이면 연속된 반응에서 intermediate가 다음 enzyme에 도달하기 쉬울 수 있어요. 서로 영향을 줄 수 있는 반응은 다른 공간에 배치할 수 있어요.',
 'Compartment가 분리돼도 필요한 물질은 들어오고 products는 나가야 해요. Vesicle, pores, transporters 등의 경로를 함께 그려서 구획만 있고 연결이 없는 그림을 피하세요.'],
 ['3. 내부 membrane은 반응 표면이기도 해요','Cristae는 mitochondrion inner membrane의 면적을 늘려요. 동일한 면적당 protein 수라는 조건에서 넓은 면적은 electron transport와 ATP synthase를 배치할 자리를 더 많이 제공해요.',
 'Inner membrane은 양쪽의 proton gradient 유지에도 필요해요. Thylakoid에서도 membrane에 빛에너지를 이용하는 복합체가 있고, lumen과 stroma 사이의 proton gradient가 ATP synthesis와 연결돼요.'],
 ['4. 막의 서로 다른 기능을 실험으로 구분하기','모델에서 pH를 바꾸는 조건과 membrane을 섞는 조건을 나눠 보세요. A만 줄어드는 경우 compartment의 pH가 바뀌는 설명과 일치하고, 둘 다 줄면 각 enzyme의 적정 환경이 달라졌을 가능성을 살펴봐요.',
 'Membrane disruption이 단백질 자체를 손상했을 수도 있어요. 처리 후 enzyme A를 적정 pH에 두었을 때 activity가 돌아오는지, 같은 양의 enzyme이 남았는지 확인하면 가능한 설명을 구분할 수 있어요.']
 ],['두 역할 분리','Cristae의 면적은 같지만 membrane이 H⁺를 새게 하면 어떤 변화가 예상되나요?','효소가 놓일 자리가 같아도 proton gradient가 약해져 ATP synthesis가 줄 수 있어요.'],[
 ['Compartment가 enzyme activity에 기여하는 방식은?','해당 enzyme에 맞는 local pH를 유지한다.','모든 enzyme의 최적 pH를 동일하게 만든다.','Transport를 완전히 없앤다.','모든 반응에 동일한 substrate만 준다.','구획마다 환경이 달라질 수 있어요.'],
 ['Compartment pH 상승 시 A의 감소량은?','64 units','24 units','88 units','112 units','88−24 = 64예요.'],
 ['Mixed 조건에서 B activity는?','48 units','43 units','80 units','24 units','같은 조건에서 두 enzyme 값을 따로 읽어요.'],
 ['Membrane이 반응 표면인 예는?','Cristae에 위치한 ATP synthase','Cytosol의 free ribosome','Nuclear DNA 복제 지점만','Cell wall에 저장되는 rRNA','반응 복합체가 membrane에 자리해요.'],
 ['Cristae 면적이 줄고 단위 면적당 protein 수가 같다면?','Membrane complexes를 배치할 총 자리가 감소한다.','Protein 수가 자동으로 증가한다.','Cell의 부피가 반드시 반으로 줄어든다.','모든 pH가 7로 고정된다.','Area와 density를 함께 봐요.'],
 ['Enzyme A의 손상과 pH 효과를 구분할 방법은?','같은 양의 enzyme을 적정 pH에 두고 activity가 회복되는지 확인','pH와 양을 동시에 바꿈','처리군 결과만 하나 기록','Enzyme A 대신 B만 측정','적정 환경을 복구해 activity가 돌아오는지 보세요.'],
 ['Compartment 사이의 기능적 연결 예는?','Vesicle이 ER에서 Golgi로 cargo를 옮긴다.','Membrane이 모든 solute를 항상 막는다.','모든 enzymes가 항상 같은 곳에 있다.','Nuclear envelope에 출입 경로가 없다.','구획 분리와 선택적 연결이 함께 필요해요.'],
 ['H⁺ leak이 커지면 바로 약해질 수 있는 것은?','Proton gradient','DNA의 염기쌍 수','Ribosome의 rRNA 길이','Cell wall의 cellulose monomer 수','Barrier 역할이 약해져요.']
 ],{
 source:apBioChapter('Eukaryotic Cells','4-3-eukaryotic-cells'),
 goal:'구획이 반응 조건을 분리하고 membrane surface를 제공하는 두 역할을 설명한다.',
 prompt:'Compartment pH가 상승하면 A가 88에서 24로 감소해요. Calculate 감소량을 구하세요. Explain B가 80으로 유지될 수 있는 이유를 쓰세요. Propose A의 감소가 pH 때문인지 enzyme 손상 때문인지 분리할 비교를 설계하세요.',
 answer:'64 units 감소(1점). pH 변화가 A의 compartment에 제한됨(1점). B는 별도 환경에 있어 조건을 유지(1점). A를 원래 pH로 되돌린 처리군과 대조군을 비교(1점). 같은 enzyme 양에서 activity를 재며, 회복은 pH 효과를 지지한다고 설명(1점).',
 teach:'“막은 반응을 갈라놓기만 한다”는 말을 들으면 두 방의 pH 그림과 cristae에 enzyme을 놓은 그림을 나란히 그려요. 각 그림에서 막을 없앴을 때 무엇이 먼저 바뀔지 학생이 예측하게 하세요.'
 },apCells);

addApLesson('origins-compartmentalization','Origins of Cell Compartmentalization',
 'Topic 2.10. Mitochondria와 chloroplasts의 endosymbiotic origin을 여러 독립적인 관측으로 설명해요.',
 '서로 다른 관측으로 organelle ancestry 비교','Illustrative support count',5,[
 ['Structure','가상 분류에서 두 organelles의 double membrane을 첫 관측으로 기록해요.',[['Mitochondrion',1],['Chloroplast',1]]],
 ['Genetics','별도의 organelle DNA와 bacterial-type ribosomes를 각각 두 관측으로 기록해요.',[['Mitochondrion',2],['Chloroplast',2]]],
 ['Multiple observations','구조와 유전 자료를 합친 항목 수는 각각 4. 항목 개수는 통계적 신뢰도와 달라요.',[['Mitochondrion',4],['Chloroplast',4]]]
 ],[
 ['1. 두 cell type의 공통점과 차이','Prokaryotic과 eukaryotic cells에는 모두 plasma membrane, cytosol, DNA, ribosomes가 있어요. Prokaryotes의 DNA는 membrane으로 둘러싸인 nucleus 안에 있지 않고 주로 nucleoid에 모여요.',
 'Prokaryotes도 내부 조직화가 있어요. 일부에는 specialized membrane regions나 protein-based compartments가 있고, eukaryotic cells에는 nucleus와 다양한 membrane-bound organelles가 있어요.'],
 ['2. Endosymbiosis 모델','한 세포가 다른 세포 안에서 장기간 살며, 세대를 거치면서 두 계통이 기능적으로 통합될 수 있어요. Mitochondria의 조상은 bacterial lineage와, chloroplasts의 조상은 cyanobacterial lineage와 연결돼요.',
 '두 organelles는 각각 다른 ancestry를 가진다는 점을 계통 그림에 표시하세요. 사진에서 소기관이 둘러싸인 모습만으로 ER, Golgi, nucleus의 기원까지 같은 방식으로 설명할 수는 없어요.'],
 ['3. 구조와 분자 자료 함께 보기','Mitochondria와 chloroplasts는 double membranes를 가지며 이미 존재하는 organelles에서 division으로 늘어날 수 있어요. 별개의 genomes와 bacterial ancestry를 반영하는 translation machinery도 있어요.',
 'Organelle genes의 sequence를 여러 계통과 비교하면 어떤 bacterial lineage와 더 가까운지 시험할 수 있어요. 크기가 비슷한 것은 독립적으로 생길 수도 있지만, 여러 genes에서 일관된 sequence pattern은 공통 조상의 설명을 더 강하게 지지해요.'],
 ['4. 왜 organelle은 혼자 살 수 없나요?','진화 과정에서 일부 ancestral genes는 사라지거나 host nuclear genome으로 이동했어요. 오늘날 많은 organelle proteins는 nuclear genes에서 만들어져 organelle로 수입돼요.',
 '따라서 자체 DNA와 ribosomes가 있다는 사실은 organelle이 모든 proteins를 자체적으로 만든다는 뜻과 달라요. 어떤 기능이 남았고 무엇을 host에 의존하는지 나눠 설명해요.'],
 ['5. Evidence의 강도 말하기','모형의 막 두 겹, 크기, 자체 DNA, ribosomes는 서로 다른 종류의 관측이에요. 항목 네 개를 찾았다고 신뢰도가 4점이라고 결론 내리지 않아요. 각 관측이 어떤 대안과도 일치할 수 있는지 따져요.',
 '서로 다른 여러 organelle genes가 특정 bacteria와 가까운 계통을 반복해서 보이면 shared ancestry에 대한 근거가 됩니다. 여러 genes와 여러 비교 종을 포함하고, 단일 관측의 예외를 설명할 수 있는지 검토해요.']
 ],['어느 증거가 더 직접적일까요?','비슷한 크기와 여러 유전자의 일관된 sequence 유사성 중 어느 쪽이 lineage 판단에 더 도움이 되나요?','여러 genes의 계통 패턴이 상대적으로 직접적이에요. 크기는 관련이 없는 구조에서도 비슷해질 수 있어요.'],[
 ['Prokaryotic과 eukaryotic cells 모두에 있는 것은?','Ribosomes','Membrane-bound nucleus','Mitochondria','Golgi','두 유형 모두 protein을 합성해요.'],
 ['Prokaryotic DNA가 주로 모인 영역은?','Nucleoid','Lysosome','Golgi lumen','Thylakoid lumen','Membrane-bound nucleus와 구분해요.'],
 ['Chloroplast ancestry와 관련된 bacterial lineage는?','Cyanobacteria','모든 bacteria가 같은 정도','Fungi','Animal cells','빛에너지를 쓰는 bacterial lineage와 연결돼요.'],
 ['Endosymbiosis에 더 직접적인 evidence는?','여러 organelle genes가 특정 bacterial lineage와 가까운 계통 패턴','Organelle이 둥글다.','식물 세포가 크다.','세포에 물이 많다.','계통 예측을 분자 자료로 검토해요.'],
 ['Organelle의 자체 DNA에서 직접 결론 낼 수 있는 것은?','Organelle이 자체 genome을 가진다.','모든 단백질을 스스로 만든다.','Host 없이 독립 생존한다.','Nuclear genes가 없다.','많은 proteins가 host에서 수입돼요.'],
 ['미토콘드리아의 double membrane 하나로 무엇을 말할 수 있나요?','Endosymbiosis와 일치하는 구조적 근거 중 하나다.','정확한 bacterial 종이 확정된다.','모든 다른 설명을 배제한다.','모든 organelles가 같은 기원이다.','다른 관측과 함께 비교해요.'],
 ['모형의 항목 수 4를 해석하면?','선택한 관측 종류를 네 개 기록했다.','조상 모델의 확률이 40%다.','통계적 유의성이 4다.','DNA가 네 염기로만 이루어져서다.','Evidence count와 통계적 강도는 별개예요.'],
 ['대안 계통을 비교할 때 더 좋은 표본은?','여러 organelle genes와 여러 bacterial lineages','비슷한 크기의 organelle 사진 한 장','Host의 cell 크기 하나','특정 관계를 지지하는 gene 하나만','여러 비교를 하면 한 gene의 예외에 덜 의존해요.']
 ],{
 source:apBioChapter('Eukaryotic Origins','23-1-eukaryotic-origins'),
 goal:'Cell types를 비교하고 structural evidence와 sequence evidence를 endosymbiosis claim에 연결한다.',
 prompt:'Claim. Chloroplast의 기원에 대한 가설을 쓰세요. Support. 구조 증거 하나와 유전 증거 하나를 각각 제시하고 유전 증거가 왜 ancestry와 관련되는지 설명하세요. Explain 오늘날 chloroplast가 host에 의존하는 이유 하나를 쓰세요.',
 answer:'Cyanobacterial ancestor가 host 안에서 통합되었다는 claim(1점). Double membrane 또는 기존 organelle의 division(1점). 여러 genes에서 cyanobacteria와 가까운 sequence 패턴(1점). 상속되는 sequence의 유사성을 common ancestry와 연결(1점). Nuclear genes가 부호화한 proteins를 수입한다는 근거(1점).',
 teach:'학생에게 bacterial ancestor, host, 현대 chloroplast를 세 컷으로 그리게 해요. 마지막에 nuclear genome에서 온 protein 화살표를 추가하고, “자체 DNA가 있는데 왜 이 화살표가 필요하지?”라고 물어요.'
 },apCells);

document.addEventListener('DOMContentLoaded', () => {
  if (lesson.theme !== 'origins-compartmentalization') return;
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const title = document.createElement('h3');
  title.textContent = 'Unit 2 종합 FRQ · 9 points';
  const question = document.createElement('p');
  question.textContent = '가상 실험. 동일한 plant tissue를 같은 시간 동안 0.10, 0.20, 0.30, 0.40 M sucrose에 담갔어요. 평균 mass change는 각각 +9%, +4%, −2%, −8%였어요. (a) Construct 농도에 따른 % mass change 그래프를 그리세요. (b) Estimate 0% 교차점을 구하고 의미를 해석하세요. (c) Explain 0.40 M에서 water의 net 방향과 turgor 변화를 설명하세요. (d) Predict 같은 membrane에서 aquaporin conductance만 낮추면 짧은 시간의 mass change와 최종 교차점이 각각 어떻게 달라질지, water의 경로만 달라진다는 가정에서 설명하세요.';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '종합 FRQ 답안과 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = '(a) x축 sucrose concentration (M), y축 mass change (%)와 단위 표시(1점). 일관된 눈금과 0%가 보이는 범위(1점). 네 점 정확히 표시(1점). (b) 0.20 + (4/6) × 0.10 ≈ 0.27 M(1점). 모델에서 평균 net mass change가 0이 되는 농도(1점). (c) 물은 외부의 낮은 Ψ 쪽으로 net 이동(1점). 세포가 물을 잃어 turgor가 감소(1점). (d) 짧은 시간에는 막을 통과하는 물의 속도가 낮아져 질량 감소의 절댓값이 작아짐(1점). 충분히 기다리면 permeability만의 변화로 equilibrium water potential이 달라지지 않아 교차점은 같다고 예측(1점).';
  details.append(summary, answer);
  panel.append(title, question, details);
  document.getElementById('worksheet').append(panel);
});

const apEnergetics = { id: 'ap-energetics', title: 'Unit 3 · Cellular Energetics', lessons: [] };
apUnits.push(apEnergetics);

addApLesson('enzymes', 'Enzymes',
 'Topic 3.1. Enzyme이 반응을 빠르게 하는 이유를 energy diagram과 분자 모형으로 설명해요.',
 '같은 반응의 activation energy 비교','Activation energy (model units)',100,[
 ['No catalyst','Forward 70, reverse 90. Product는 reactant보다 20 units 낮아요.',[['Forward',70],['Reverse',90]]],
 ['Working enzyme','Forward 30, reverse 50. 같은 시작점과 끝점을 잇는 낮은 경로예요.',[['Forward',30],['Reverse',50]]],
 ['Altered active site','Forward 56, reverse 76. 모형에서 transition state 안정화 효과가 작아졌어요.',[['Forward',56],['Reverse',76]]]
 ],[
 ['1. 빨리 일어나는 반응과 가능한 반응','책상 위의 종이는 산소와 반응해 더 안정한 products를 만들 수 있지만, 일상 조건에서 갑자기 타지 않아요. 반응을 시작할 때 넘어야 하는 energy barrier가 있기 때문이에요. 이 장벽을 activation energy라고 해요.',
 'Energy diagram의 x축은 시간 대신 reaction progress예요. y축에 free energy를 표시하고 시작점 reactants, 가장 높은 transition state, 끝점 products를 그려요. 시작점에서 정상까지 높이가 forward activation energy, 끝점에서 정상까지 높이가 reverse activation energy예요.'],
 ['2. Catalysis는 경로를 바꿔요','Enzyme은 substrate가 반응할 수 있는 경로를 제공해 activation energy를 낮춰요. 예를 들어 두 substrates를 알맞은 방향으로 배치하거나, 특정 bond를 변형시키거나, transition state의 charge를 안정화할 수 있어요.',
 'Catalyst가 forward 경로의 장벽을 40 units 낮추면 같은 경로를 역으로 통과할 때의 장벽도 40 units 낮아져요. Reactants와 products의 free-energy difference(ΔG)는 같은 조건에서 −20 units로 유지돼요. Equilibrium에 도달하는 시간은 달라질 수 있지만 equilibrium 자체는 그대로예요.'],
 ['3. Active site와 induced fit','Active site는 substrate가 결합하고 반응하는 영역이에요. Substrate와 enzyme 사이에는 shape뿐 아니라 charge, polarity, hydrogen bonding 같은 상호작용이 중요해요.',
 'Induced fit에서는 substrate가 접근하고 결합할 때 enzyme의 conformation이 바뀔 수 있어요. 반응 뒤에는 product가 떨어져 나오고 enzyme이 다시 작동할 수 있어요. Active site에 들어간다는 사실만으로 해당 분자가 substrate라는 결론을 내릴 수는 없어요.'],
 ['4. 단백질의 구조와 반응을 연결해요','Active site의 amino acid side chain 하나가 결합의 방향이나 charge를 조절할 수 있어요. 위치나 성질이 달라지면 substrate binding 또는 결합 후 반응 속도가 바뀔 수 있어요. 변화가 active site 바깥에 있어도 전체 conformation에 영향을 줄 수 있어요.',
 'Enzyme activity가 낮다는 관측만 보고 substrate가 약하게 결합한다고 결론 내리기 어려워요. 결합량과 시간당 product 양을 따로 재면 binding이 달라졌는지, 결합한 뒤의 catalysis가 달라졌는지 구분할 수 있어요.'],
 ['5. Enzyme을 비교하는 실험','같은 농도의 substrate와 같은 양의 enzyme을 쓰고, 초기 product-versus-time 그래프의 기울기를 비교해요. 초기에 측정하면 substrate depletion이나 product accumulation이 비교에 미치는 영향을 줄일 수 있어요.',
 'Enzyme이 없는 대조군으로 배경 반응을 확인해요. 예를 들어 10초에 product가 2에서 12 µmol로 늘었다면 평균 초기 속도는 (12−2)/10 = 1 µmol/s예요. 한 시간 뒤의 최종 product와 초기 속도를 별도로 해석하세요.']
 ],['두 경로 그리기','Reactant를 100 units에 놓았을 때 catalyst가 없는 경우와 working enzyme의 꼭대기, product를 어디에 그릴까요?','Product는 둘 다 80. 꼭대기는 uncatalyzed 170, catalyzed 130이에요. 역방향 장벽도 각각 90과 50인지 확인해요.'],[
 ['Activation energy를 나타내는 높이 차이는?','Reactants와 transition state','Reactants와 products','Products 두 종류의 농도','반응 전후 enzyme 농도','Reactants에서 장벽의 꼭대기까지예요.'],
 ['두 정방향 장벽 70과 30의 차이는?','40 units','20 units','50 units','100 units','70−30 = 40이에요.'],
 ['Working enzyme 조건의 반응 ΔG는?','−20 units','−40 units','+20 units','+50 units','Forward barrier − reverse barrier = 30−50이에요.'],
 ['Induced fit을 설명하는 것은?','Substrate 결합에 따라 active site의 conformation이 달라질 수 있다.','Active site는 언제나 고정되어 있다.','Enzyme이 product로 소모된다.','Substrate가 enzyme의 DNA sequence를 바꾼다.','결합 과정에서 두 분자의 위치와 모양이 조정될 수 있어요.'],
 ['Enzyme을 넣었을 때 예측되는 변화는?','Equilibrium에 더 빨리 도달한다.','Equilibrium에서 product 비율이 반드시 더 높다.','Reverse reaction이 불가능해진다.','모든 endergonic reaction의 ΔG가 음수가 된다.','Catalysis는 속도에 영향을 줘요.'],
 ['결합량은 같은데 초기 product rate가 낮다면?','결합 뒤의 catalysis가 느려졌을 수 있다.','Substrate가 전혀 결합하지 않는다.','반응의 ΔG가 0이라는 증거다.','Equilibrium이 항상 달라진다.','Binding과 chemical conversion은 별도 단계예요.'],
 ['12초 동안 product가 1에서 7 µmol로 늘면 평균 속도는?','0.50 µmol/s','2 µmol/s','6 µmol/s','0.58 µmol/s','(7−1)/12로 계산해요.'],
 ['Enzyme 없이 비교하는 조건이 알려주는 것은?','Catalyst가 없어도 일어나는 배경 반응','Active site의 정확한 구조','Enzyme의 sequence','Equilibrium이 항상 0인지','대조군으로 baseline을 확인해요.']
 ],{
 source:apBioChapter('Enzymes','6-5-enzymes'),
 goal:'Energy diagram에서 activation energy와 ΔG를 구분하고 enzyme structure를 rate에 연결한다.',
 prompt:'Uncatalyzed와 catalyzed의 forward activation energy가 70과 30, reverse가 90과 50이에요. Calculate ΔG를 각각 구하세요. Explain rate가 바뀌는 이유를 제시하고, substrate binding이 약해졌다는 주장을 직접 확인할 측정 하나를 제안하세요.',
 answer:'Uncatalyzed ΔG = −20(1점). Catalyzed ΔG = −20(1점). Enzyme이 transition state로 가는 낮은 장벽의 경로를 제공(1점). 시작과 끝의 free energy가 유지돼 equilibrium은 같음(1점). 동일 substrate 농도에서 enzyme에 결합한 substrate의 양을 비교(1점).',
 teach:'같은 출발점과 도착점을 가진 높은 산길과 낮은 고갯길을 그려요. 학생에게 “낮은 길을 쓰면 도착점 높이도 달라져?”라고 묻고, 그림에 ΔG와 activation energy를 서로 다른 화살표로 표시하게 해요.'
 }, apEnergetics);

addApLesson('enzyme-environment', 'Environmental Impacts on Enzyme Function',
 'Topic 3.2. Temperature, pH, substrate concentration과 inhibition이 enzyme activity를 어떻게 바꾸는지 자료로 판단해요.',
 '온도별 enzyme activity와 냉각 후 회복','Rate (model units/min)',100,[
 ['15 °C exposure','15 °C 직접 측정 24, 35 °C 복귀 후 78.',[['During exposure',24],['At 35 °C afterward',78]]],
 ['35 °C exposure','35 °C 직접 측정 80, 같은 온도 유지 후 79.',[['During exposure',80],['At 35 °C afterward',79]]],
 ['65 °C exposure','65 °C 직접 측정 6, 35 °C 복귀 후 9.',[['During exposure',6],['At 35 °C afterward',9]]]
 ],[
 ['1. 낮은 온도와 높은 온도의 효과가 다를 수 있어요','온도가 낮으면 분자 운동이 느려지고 반응에 필요한 collision이 일어날 가능성이 줄어 activity가 낮아질 수 있어요. 따뜻한 조건으로 돌아왔을 때 activity가 회복된다면 가역적인 느려짐과 일치해요.',
 '온도가 지나치게 높으면 folding을 유지하는 상호작용이 깨져 active site 구조가 달라질 수 있어요. 65 °C에서 6, 이후 35 °C에서 9라는 결과는 지속적인 기능 손상과 일치해요. 구조를 직접 관측한 자료는 아니므로 aggregation 등 다른 가능성도 남아요.'],
 ['2. pH는 protonation과 구조를 바꿔요','pH가 달라지면 enzyme side chains나 substrate의 protonation과 charge가 바뀌어요. 결합력 또는 반응을 돕는 성질이 달라져 activity가 변할 수 있어요. 극단적인 pH에서는 전체 구조도 영향을 받을 수 있어요.',
 '예를 들어 lysosome enzyme과 cytosolic enzyme의 rate-versus-pH 곡선에서 peak가 서로 다를 수 있어요. 같은 조건에서 buffer마다 다른 성분이 영향을 주는지 고려하고, 결과를 특정 enzyme과 substrate의 조합에 한정해요.'],
 ['3. Substrate와 enzyme을 각각 바꾸기','Enzyme 농도가 일정하면 낮은 substrate 농도에서는 substrate가 증가할수록 initial rate가 빨라져요. 높은 substrate 농도에서는 많은 active sites가 사용 중이라 rate가 plateau에 가까워져요.',
 'Substrate가 충분한 조건에서 active enzyme 양을 늘리면 동시에 반응할 수 있는 sites가 늘어나 최대 속도가 커질 수 있어요. 같은 enzyme 양에서 substrate를 더 넣는 상황과 그래프를 나눠 그려 보세요.'],
 ['4. Inhibition 곡선의 가능한 설명','Competitive inhibition의 단순한 모델에서는 inhibitor와 substrate가 같은 active site를 두고 경쟁해요. Substrate가 아주 많아지면 경쟁을 이길 가능성이 커져 같은 최대 속도에 접근할 수 있어요.',
 'Allosteric inhibitor는 다른 위치에 결합해 enzyme의 activity를 바꿀 수 있어요. 단순한 pure noncompetitive 모델에서는 최대 속도가 낮아지고 substrate를 더 넣어도 원래 plateau로 회복되지 않아요. 결합 위치만으로 모든 실험 곡선의 모양을 단정하진 않아요.'],
 ['5. 자료를 해석하기 전에 조건 확인','온도를 바꾼 시간, 온도를 되돌린 뒤 측정할 때까지 걸린 시간, pH, enzyme과 substrate 양을 통제해요. Independent samples를 여러 번 반복하고 각 조건의 평균과 variability를 비교하세요.',
 '회복 비교에선 35 °C를 그대로 유지한 대조군이 필요해요. 이렇게 해야 단순히 시간이 지나서 activity가 줄었는지와 온도 처리 때문에 변했는지를 구분할 수 있어요.']
 ],['비슷한 결과, 다른 원인','15 °C와 65 °C 모두 초기 activity가 낮아요. 한 번만 측정했다면 왜 원인을 구분할 수 없나요?','낮은 값만으로 reversibility를 판단할 수 없어요. 모든 시료를 같은 35 °C로 되돌려 같은 시간에 비교해요.'],[
 ['15 °C 노출 후 35 °C에서 속도 78의 의미는?','낮은 온도의 효과가 대부분 회복됐다는 해석과 일치한다.','Enzyme이 전부 분해됐다.','35 °C가 모든 enzymes의 최적 온도다.','Substrate가 전혀 남지 않았다.','같은 최종 온도에서 대조군 79와 비교해요.'],
 ['65 °C 노출 후 회복 속도와 대조군 회복 속도의 차이는?','70 units/min','79 units/min','9 units/min','88 units/min','79−9 = 70이에요.'],
 ['pH가 active site에 영향을 주는 직접적인 경로는?','Side-chain protonation과 charge를 바꾼다.','DNA 유전자 수를 항상 바꾼다.','모든 substrate의 질량을 두 배로 늘린다.','온도만 바꾼다.','Charge 변화는 binding과 반응에 영향을 줄 수 있어요.'],
 ['Substrate를 많이 넣어도 기울기가 거의 늘지 않는 이유는?','많은 active sites가 이미 사용 중이다.','Enzyme이 무조건 전부 분해된다.','Product가 만들 수 없게 된다.','Substrate가 항상 모두 inhibitor로 바뀐다.','고정된 enzyme 양의 수용 능력에 가까워져요.'],
 ['단순 competitive 모델에서 substrate를 높이면?','억제 없는 최대 속도에 접근할 수 있다.','최대 속도가 항상 0이 된다.','Binding site가 영구히 파괴된다.','Enzyme이 없어도 같은 rate가 된다.','Substrate가 inhibitor와 경쟁할 수 있어요.'],
 ['단순 pure noncompetitive 모델에서 예상되는 것은?','최대 속도가 줄어든다.','원래 plateau가 항상 유지된다.','기질과 같은 자리에서만 결합한다.','모든 농도에서 rate가 증가한다.','Substrate 증가만으로 낮아진 최대치를 회복시키기 어려워요.'],
 ['가열 처리의 효과를 분리할 조건은?','같은 enzyme 양과 pH에서 exposure temperature만 바꾼다.','높은 온도에서만 enzyme 양을 늘린다.','처리군의 substrate를 모두 다르게 한다.','시간과 온도를 동시에 바꾼다.','독립 변수 하나의 영향을 비교해요.'],
 ['65 °C의 낮은 activity만으로 결론 낼 수 있는 것은?','해당 조건에서 관측된 rate가 낮다.','Protein의 primary sequence가 끊어졌다.','회복되지 않는다는 것이 이미 입증됐다.','Active site 구조를 직접 확인했다.','회복과 구조에는 별도 관측이 필요해요.']
 ],{
 source:apBioChapter('Enzymes','6-5-enzymes'),
 goal:'조건 변화에 따른 rate와 회복 자료로 가설을 비교한다.',
 prompt:'15 °C 노출군은 24 → 78, 65 °C 노출군은 6 → 9, 35 °C 대조군은 80 → 79예요. Calculate 두 노출군의 rate 증가량. Explain 두 패턴과 일치하는 원인. Propose 가열 시간의 영향을 분리할 비교를 제안하세요.',
 answer:'15 °C +54(1점), 65 °C +3 units/min(1점). 15 °C 결과는 가역적인 운동·반응 속도 감소와 일치(1점). 65 °C 결과는 active site를 포함한 구조나 기능의 지속적 손상과 일치(1점). 같은 온도에서 exposure time만 바꾼 뒤 동일 35 °C에서 rate를 측정(1점).',
 teach:'학생이 “차가운 enzyme도 망가졌다”고 하면 두 시료를 같은 온도로 돌려놓는 두 번째 측정을 그려요. 회복했다는 말에 어떤 수치가 근거인지 학생이 직접 골라 설명하게 해요.'
 }, apEnergetics);

addApLesson('cellular-energy','Cellular Energy',
 'Topic 3.3. ATP가 세포 일을 어떻게 돕고, electron carriers가 다음 단계로 무엇을 전달하는지 연결해요.',
 '가상 ATP coupling의 free-energy 수지','ΔG의 크기 (model kJ/mol)',40,[
 ['Uncoupled','합성 ΔG +18, 연결된 ATP hydrolysis 없음.',[['Required',18],['Released',0]]],
 ['ATP coupled','합성 +18, ATP hydrolysis −32. Coupled ΔG = −14.',[['Required',18],['Released',32]]],
 ['Higher demand','다른 합성은 +36, ATP hydrolysis −32. Coupled ΔG = +4.',[['Required',36],['Released',32]]]
 ],[
 ['1. Energy와 matter를 따로 추적해요','Cell은 열린 시스템이에요. 주위와 matter와 energy를 주고받으며 내부 organization을 유지해요. Chemical reaction에서 atoms는 재배열되고, energy는 전달되거나 heat로 환경에 퍼질 수 있어요.',
 '빛을 흡수하거나 food를 분해해 얻은 에너지 일부가 cellular work에 쓰여요. 전체적으로 energy가 보존돼도 모든 energy가 다음 cell process에 그대로 사용 가능한 형태로 남지는 않아요.'],
 ['2. ΔG는 방향, activation energy는 장벽','ΔG < 0인 exergonic reaction은 주어진 조건에서 forward로 진행하기에 thermodynamically favorable해요. ΔG > 0인 endergonic reaction은 다른 과정과 결합하면 진행에 유리해질 수 있어요.',
 'ΔG만 보고 속도를 알 수 없어요. 앞 레슨의 energy diagram에 별도 장벽을 그리세요. 이 레슨의 막대그래프는 ΔG 크기를 보여 주고, 부호는 설명에서 확인해요.'],
 ['3. ATP hydrolysis와 energy coupling','ATP hydrolysis는 ATP + H₂O → ADP + Pi로 나타낼 수 있어요. Bond를 끊는 데는 energy가 들지만, 전체 반응에서 생성물이 더 안정해 hydrolysis의 ΔG는 음수예요. 세포 안의 실제 값은 ATP, ADP, Pi의 농도와 조건에 따라 달라져요.',
 '단순히 ATP를 가까이 두기만 하면 필요한 reaction이 진행되는 건 아니에요. Enzyme이 phosphate transfer로 reactive intermediate를 만들거나, ATP cycle과 protein의 conformation change를 연결하는 등 두 과정이 물리적으로 연결돼야 해요.'],
 ['4. ATP를 재생하는 세포','ATP는 cell work를 할 때 사용되고 ADP와 Pi로부터 계속 재생돼요. Substrate-level phosphorylation에서는 phosphorylated intermediate가 ADP에 phosphate를 전달해요.',
 'Chemiosmosis에서는 H⁺가 electrochemical gradient를 따라 ATP synthase를 지날 때 ATP synthesis가 일어나요. Photosynthesis와 cellular respiration 모두 이 원리를 사용하지만, gradient를 만드는 에너지원과 membrane 위치가 달라요.'],
 ['5. Electron carrier와 ATP의 역할 구분','Oxidation은 electron을 잃는 과정이고 reduction은 electron을 얻는 과정이에요. NAD⁺가 electrons를 받아 NADH가 되면 다른 과정에 electrons를 전달할 수 있어요. NADPH는 photosynthesis의 carbon fixation 과정에 reducing power를 제공해요.',
 'ATP는 phosphorylation 등을 통해 여러 cell work를 돕고, NADH와 NADPH는 redox 과정에서 electrons를 운반해요. 생화학 경로를 그릴 때 phosphate 화살표와 electron 화살표를 다른 색으로 표시하세요.'],
 ['6. 여러 단계로 나누면 무엇이 가능할까요?','Metabolic pathway는 여러 enzyme-catalyzed steps를 연결해요. 각 step의 product가 다음 step의 substrate가 될 수 있어요. 단계적으로 energy를 전달하면 ATP나 reduced carriers 같은 형태에 일부를 보존할 수 있어요.',
 '서로 관련 없는 반응의 ΔG를 더해 음수가 된다고 자동으로 coupling이 일어나진 않아요. 힘을 전달하는 연결이 있는지, 각각의 시작 물질과 생성물이 무엇인지 확인해요.']
 ],['ΔG와 연결을 함께 보기','합성 +36, hydrolysis −32인 경로가 접촉만으로 진행될까요? 두 ATP의 hydrolysis가 실제로 연결된다면 어떤 계산이 가능한가요?','한 ATP를 연결한 모형의 net ΔG는 +4. 두 ATP가 연결되면 +36−64 = −28이지만, 실제로 가능한 경로와 연결 메커니즘이 필요해요.'],[
 ['Exergonic에 해당하는 조건은?','ΔG < 0','ΔG > 0','Activation energy = 0만','Enzyme이 있어야 함','Free-energy change의 부호로 구분해요.'],
 ['+18과 −32를 실제로 coupling하면?','−14 kJ/mol','+50 kJ/mol','+14 kJ/mol','−50 kJ/mol','부호를 포함해 두 값을 더해요.'],
 ['+36과 −32를 연결하면?','+4 kJ/mol','−4 kJ/mol','−68 kJ/mol','+68 kJ/mol','아직 forward가 유리하지 않아요.'],
 ['ATP가 cellular work를 돕는 예는?','Phosphate transfer를 필요한 반응에 연결한다.','Bond를 끊는 행위 자체만으로 energy가 나온다.','온도를 항상 0 °C로 낮춘다.','제품의 농도를 자동으로 고정한다.','반응 전체와 연결 경로를 봐요.'],
 ['NAD⁺가 NADH가 되는 과정은?','Reduction','Oxidation','Protein translation','Osmosis','Electron을 받아요.'],
 ['Chemiosmosis에서 ATP synthase를 움직이는 것은?','H⁺가 electrochemical gradient를 따라 이동하는 것','O₂가 DNA로 들어가는 것','Cellulose가 자라는 것','Glucose가 nucleus 안에서 분해되는 것','Gradient가 ATP synthesis와 연결돼요.'],
 ['Exergonic이지만 느린 반응이 가능한 이유는?','Activation energy가 클 수 있다.','ΔG가 언제나 양수다.','Energy가 보존되지 않는다.','Products가 없기 때문이다.','방향과 속도는 다른 물음이에요.'],
 ['Substrate-level phosphorylation의 특징은?','Intermediate에서 ADP로 phosphate 전달','ATP synthase를 지나는 proton만 이용','빛이 ATP를 직접 구성','ATP를 없이 ADP를 전부 제거','Phosphate를 직접 건네요.']
 ],{
 source:apBioChapter('ATP: Adenosine Triphosphate','6-4-atp-adenosine-triphosphate'),
 goal:'ATP·redox carriers·gradients의 역할을 구분하고 coupling의 ΔG를 계산한다.',
 prompt:'합성 ΔG가 +27 kJ/mol이고 실제로 연결된 ATP hydrolysis가 −32 kJ/mol이에요. Calculate net ΔG. Explain 합성만 있을 때와 달리 진행에 유리해지는 이유. Compare ATP와 NADH가 전달하는 것의 차이. Predict 왜 ΔG를 알아도 rate를 계산하기 어려운지 설명하세요.',
 answer:'−5 kJ/mol(1점). 연결된 hydrolysis의 음수 ΔG가 양수 ΔG를 넘어서 전체가 음수(1점). ATP는 phosphate transfer 또는 conformation change에 coupling될 수 있음(1점). NADH는 electrons를 운반함(1점). Activation energy나 enzyme activity 정보가 필요함(1점).',
 teach:'ATP, NADH, H⁺ gradient를 세 칸에 적고, 학생에게 “무엇이 이동하고, 어디서 쓰일까?”를 각 칸에 적게 해요. ATP 한 분자가 electron carrier라는 식의 설명이 나오면 다음 과정에 전달되는 대상을 다시 확인해요.'
 }, apEnergetics);

addApLesson('photosynthesis','Photosynthesis',
 'Topic 3.4. Chloroplast 그림에 water, electrons, H⁺, ATP, NADPH와 carbon의 이동을 각각 표시해요.',
 '같은 CO₂에서 light intensity를 높인 잎','O₂ exchange rate (model units)',14,[
 ['Dark','O₂ production 0, O₂ consumption 3. Net O₂ exchange는 −3.',[['O₂ production',0],['O₂ consumption',3]]],
 ['Low light','O₂ production 5, O₂ consumption 3. Net O₂ exchange는 +2.',[['O₂ production',5],['O₂ consumption',3]]],
 ['High light','O₂ production 12, O₂ consumption 3. Net O₂ exchange는 +9.',[['O₂ production',12],['O₂ consumption',3]]]
 ],[
 ['1. Chloroplast의 공간과 두 단계','Thylakoid membrane의 light reactions는 photons의 에너지를 이용해 ATP와 NADPH를 만들어요. Stroma의 Calvin cycle은 이 둘을 사용해 CO₂를 유기물에 포함시키고 G3P를 순생산할 수 있어요.',
 '두 단계가 서로 물질을 주고받아요. Light reactions에서 ATP와 NADPH가 stroma에 공급되고, Calvin cycle에서 ADP, Pi, NADP⁺가 다시 나와요. 이 두 단계 중 어느 쪽이 막에 있는지 먼저 그림에 표시하세요.'],
 ['2. Electron 경로: H₂O → PSII → PSI → NADPH','Photosystem II(PSII)가 빛을 받아 reaction-center electron이 높은 에너지 상태로 이동해요. Water oxidation이 PSII에 electrons를 공급하고, 이때 O₂와 H⁺가 생겨요. 방출되는 O₂의 oxygen atoms는 물에서 와요.',
 'Electrons는 transport chain을 거쳐 Photosystem I(PSI)에 도달해요. PSI에서 다시 빛의 에너지를 받아 NADP⁺가 NADPH로 환원되는 데 쓰여요. 숫자 순서와 electron 이동 순서를 혼동하지 않도록 화살표를 따라가 보세요.'],
 ['3. H⁺ 경로와 ATP synthesis','Water oxidation에서 나온 H⁺와 electron transport에 연결된 proton 이동이 thylakoid lumen의 H⁺를 높여요. H⁺가 lumen에서 stroma로 ATP synthase를 통과하면 stroma 쪽에서 ATP가 만들어져요.',
 'Cyclic electron flow around PSI는 electrons를 transport chain 쪽으로 되돌려 더 많은 ATP를 제공할 수 있어요. 이 경로 자체는 NADPH를 순생산하거나 water를 산화해 O₂를 방출하지 않아요.'],
 ['4. Carbon 경로: CO₂ → G3P','Carbon fixation에서 Rubisco는 CO₂를 5-carbon RuBP에 붙여요. 불안정한 중간체가 두 3-carbon 3-PGA로 나뉩니다. Reduction 단계에서 ATP와 NADPH의 도움을 받아 G3P를 만들어요.',
 'CO₂ 3개를 고정하면 G3P 6개가 생기고, 보통 5개가 ATP를 이용한 RuBP regeneration에 들어가요. Net G3P는 1개이며, 전체에 ATP 9개와 NADPH 6개가 사용돼요. 직접 얻는 net product를 glucose라고 표시하지 않아요.'],
 ['5. 빛과 CO₂는 서로 다른 조건을 조절해요','빛이 있어도 CO₂ 공급이 제한되면 Calvin cycle에서 carbon fixation이 제약될 수 있어요. CO₂가 충분해도 빛이 부족하면 ATP와 NADPH 공급이 감소할 수 있어요.',
 'Calvin cycle은 photons를 직접 흡수하지 않지만, 공급된 ATP와 NADPH와 light-dependent regulation의 영향을 받아요. “어두운 곳에서만 일어나는 단계”라는 뜻으로 이해하면 안 돼요.'],
 ['6. Gross와 net O₂ exchange','잎은 빛이 있을 때도 cellular respiration을 해요. 모형의 high light에서 gross O₂ production 12에 consumption 3을 빼면 net +9예요. Dark에서 net −3이라는 관측은 이 모델에서 respiration에 따른 O₂ consumption을 나타내요.',
 '실제 잎의 net exchange만 보고 gross rate를 추정할 때는 light와 dark의 O₂ consumption이 같다는 가정을 확인해야 해요. Light intensity를 바꿀 때 CO₂나 온도가 같이 달라지면 별도 대조가 필요해요.']
 ],['두 화살표 방향','H⁺와 electron은 각각 어디로 가니까 ATP와 NADPH를 만들 수 있나요?','H⁺는 lumen → stroma로 ATP synthase를 지나고, electron은 PSI를 거쳐 NADP⁺를 환원하는 데 쓰여요.'],[
 ['빛에 의해 방출되는 O₂의 출처는?','H₂O','CO₂','G3P','NADPH','PSII의 water oxidation에서 O₂가 생겨요.'],
 ['Linear electron flow에서 먼저 작동하는 photosystem은?','PSII','PSI','둘 모두 Calvin cycle 후 작동','RuBP','Electron의 이동 순서를 따라 보세요.'],
 ['Light reactions에서 H⁺가 ATP synthase를 지나는 방향은?','Lumen → stroma','Stroma → lumen','Cytosol → nucleus','Matrix → cytosol','H⁺는 높은 electrochemical potential 쪽에서 낮은 쪽으로 이동해요.'],
 ['Calvin cycle에서 CO₂를 RuBP에 붙이는 enzyme은?','Rubisco','ATP synthase','Amylase','RNA polymerase','Fixation 단계예요.'],
 ['CO₂ 세 개 고정당 net G3P는?','1개','3개','5개','6개','G3P 6개 중 5개가 RuBP regeneration에 쓰여요.'],
 ['Cyclic electron flow around PSI의 효과는?','ATP 공급에 기여하며 NADPH를 순생산하지 않는다.','O₂와 NADPH를 같은 비율로 반드시 만든다.','CO₂를 직접 glucose로 바꾼다.','ATP synthase를 불필요하게 만든다.','Electron이 transport chain으로 돌아가요.'],
 ['High light에서 net O₂ exchange는?','+9 units','+12 units','−3 units','+15 units','Production 12에서 consumption 3을 빼요.'],
 ['빛은 같고 CO₂만 크게 줄이면 가장 직접적인 제한은?','Calvin cycle의 carbon fixation','PSII가 물을 산화할 때 공급하는 모든 electrons','O₂의 양성자 수','Membrane의 존재','Rubisco에 공급되는 carbon substrate가 줄어요.']
 ],{
 source:apBioChapter('Overview of Photosynthesis','8-1-overview-of-photosynthesis'),
 goal:'Light reactions와 Calvin cycle을 electron, H⁺, carbon 및 ATP의 흐름으로 연결한다.',
 prompt:'High light에서 gross O₂ production은 12, consumption은 3이에요. Calculate net exchange. Explain 방출된 O₂의 출처와 light reactions가 Calvin cycle에 주는 두 물질. Predict ATP synthase를 통과하지 않는 H⁺ leak이 늘면 ATP와 G3P 순생산에 어떤 효과가 있을까요?',
 answer:'+9 units(1점). PSII의 water oxidation에서 O₂가 나옴(1점). ATP와 NADPH를 공급(1점). H⁺ gradient가 약해져 ATP synthesis 감소(1점). 다른 조건이 일정하고 ATP가 제한되면 G3P 순생산 감소(1점).',
 teach:'칠판에 thylakoid와 stroma를 그리고 H₂O, CO₂, O₂ 카드의 끝점을 학생에게 붙이게 해요. “나온 O₂가 CO₂에서 왔다”는 설명이 나오면 물에서 출발하는 electron과 oxygen을 각각 따라가요.'
 }, apEnergetics);

addApLesson('cellular-respiration','Cellular Respiration',
 'Topic 3.5. Glucose의 carbon과 electrons가 어디로 가는지 따라가고, O₂ 부족과 proton leak이 ATP를 서로 다르게 바꾸는 이유를 설명해요.',
 '같은 substrate에서 respiration의 제한 비교','Relative rate (model units)',100,[
 ['O₂ available','O₂ consumption 50, oxidative ATP 80.',[['O₂ consumption',50],['Oxidative ATP',80]]],
 ['O₂ limited','O₂ consumption 6, oxidative ATP 10.',[['O₂ consumption',6],['Oxidative ATP',10]]],
 ['H⁺ leak','O₂ consumption 65, oxidative ATP 20. 이 모델의 ATP는 대조군보다 75% 낮아요.',[['O₂ consumption',65],['Oxidative ATP',20]]]
 ],[
 ['1. 전체 지도: carbon, electrons, ATP','Glucose에서 나온 carbon은 aerobic respiration이 완전히 진행되면 CO₂ 형태로 방출될 수 있어요. 이동한 electrons는 NADH나 FADH₂를 거쳐 electron transport chain(ETC)에 전달돼요.',
 'Aerobic ETC의 마지막 electron acceptor는 O₂이고, electrons와 H⁺를 받아 H₂O를 만들어요. CO₂를 방출하는 과정과 O₂를 소비하는 위치는 다르니 반응 전체 식을 하나의 단계로 외우지 않아요.'],
 ['2. Glycolysis: cytosol','Glycolysis는 6-carbon glucose를 두 3-carbon pyruvate로 나눠요. Glucose당 2 ATP를 쓰고 4 ATP를 만들어 net 2 ATP이며, 2 NADH도 만들어져요. ATP를 만드는 방식은 substrate-level phosphorylation이에요.',
 'Glycolysis 자체는 O₂를 직접 사용하지 않아요. 하지만 NAD⁺가 계속 공급되지 않으면 electron을 받을 수 없으므로 경로가 유지되기 어려워요.'],
 ['3. Pyruvate oxidation과 citric acid cycle','Eukaryotic cell에서 pyruvate oxidation은 주로 mitochondrial matrix에서 일어나요. Pyruvate 두 개에서 acetyl-CoA 두 개, CO₂ 두 개, NADH 두 개가 생겨요. 각 acetyl group은 2-carbon이에요.',
 'Citric acid cycle에서 acetyl group이 oxaloacetate와 결합하고, cycle이 한 바퀴 돌아 oxaloacetate를 재생해요. Glucose당 두 바퀴에서 CO₂ 4개, NADH 6개, FADH₂ 2개, ATP 또는 GTP 2개가 순생산돼요. 방출된 CO₂의 carbon이 첫 바퀴부터 모두 새 acetyl group에서 직접 나온다고 가정하진 않아요.'],
 ['4. Oxidative phosphorylation','Inner mitochondrial membrane의 ETC에서 electrons가 전달될 때 방출되는 energy로 H⁺를 matrix에서 intermembrane space 쪽으로 이동시켜요. H⁺가 ATP synthase를 통해 matrix로 돌아올 때 ATP synthesis가 일어나요.',
 'O₂가 부족하면 electron transfers가 느려지고 NADH를 NAD⁺로 되돌리는 능력과 proton gradient가 제한될 수 있어요. 반대로 H⁺ leak은 ETC가 O₂를 소비해도 gradient를 낮춰 ATP yield를 줄일 수 있어요. 실제 ATP yield는 생리 조건에 따라 달라져요.'],
 ['5. Fermentation은 NAD⁺를 재생해요','Lactate fermentation에서는 pyruvate가 electrons를 받아 lactate가 됩니다. Alcohol fermentation에서는 pyruvate에서 CO₂가 나오고 생성된 acetaldehyde가 electrons를 받아 ethanol이 돼요. 두 과정에서 NADH가 NAD⁺로 돌아가요.',
 'Fermentation이 주는 장점은 glycolysis를 지속하게 하는 거예요. 이 두 fermentation 단계가 별도 ATP를 추가로 만드는 건 아니에요. Glycolysis의 net 2 ATP와 완전한 aerobic respiration의 ATP yield 차이를 설명해 보세요.'],
 ['6. 두 membrane에서 chemiosmosis 비교','Chloroplast에서는 thylakoid lumen에 H⁺가 쌓이고 stroma로 돌아가며, mitochondrion에서는 intermembrane space에 H⁺가 쌓이고 matrix로 돌아가요. ATP synthase는 두 경우 모두 H⁺가 gradient를 따라 지나가는 흐름을 이용해요.',
 'Photosynthesis에서는 빛이 electron의 에너지를 높이는 출발점이에요. Mitochondrial respiration에선 food oxidation으로 만들어진 NADH와 FADH₂가 electrons를 제공해요. 공통된 원리와 다른 입출력을 두 열에 적어 가르쳐 보세요.']
 ],['O₂ 소비와 ATP가 반대로 움직일 때','H⁺ leak에서 O₂ consumption은 늘고 oxidative ATP는 줄었어요. 두 값이 반드시 같이 움직이지 않는 이유는?','O₂ 소비는 electron flow와 연결돼요. H⁺가 ATP synthase를 우회하면 electron flow가 있어도 proton gradient가 약해져 ATP synthesis가 줄어요.'],[
 ['Glycolysis는 어디에서 일어나나요?','Cytosol','Thylakoid lumen','Nucleus','Intermembrane space','O₂를 직접 사용하지 않는 cytosolic pathway예요.'],
 ['Glucose당 glycolysis의 net ATP는?','2','4','6','0','4개를 만들고 2개를 씁니다.'],
 ['Pyruvate oxidation에서 pyruvate 하나당 나오는 것은?','Acetyl-CoA 하나, CO₂ 하나, NADH 하나','G3P 하나와 O₂ 하나','Glucose 하나와 NADPH 하나','FADH₂ 두 개와 CO₂ 네 개','탄소는 3 = 2 + 1로 추적해요.'],
 ['ETC의 마지막 electron acceptor는?','O₂','CO₂','ATP','Lactate','O₂가 환원되어 H₂O가 형성돼요.'],
 ['Mitochondrial ATP synthase를 통과하는 H⁺ 방향은?','Intermembrane space → matrix','Matrix → intermembrane space','Stroma → lumen','Nucleus → cytosol','H⁺가 gradient를 따라 matrix로 돌아와요.'],
 ['H⁺ leak에서 oxidative ATP 80 → 20의 감소율은?','75%','25%','60%','300%','(80−20)/80 × 100이에요.'],
 ['Fermentation이 glycolysis를 계속하게 해 주는 이유는?','NAD⁺를 재생한다.','O₂를 대량 만들어 ETC를 켠다.','Pyruvate로 ATP를 직접 많이 합성한다.','Glucose를 빛으로 합성한다.','Glycolysis에 필요한 oxidized electron carrier를 돌려줘요.'],
 ['Chloroplast와 mitochondrion의 공통 원리는?','H⁺ gradient가 ATP synthesis에 연결된다.','동일한 membrane과 같은 H⁺ 저장 공간을 사용한다.','둘 다 항상 O₂를 최종 electron acceptor로 쓴다.','둘 다 CO₂를 고정해 G3P를 만든다.','Energy input과 membrane 위치는 달라요.']
 ],{
 source:apBioChapter('Oxidative Phosphorylation','7-4-oxidative-phosphorylation'),
 goal:'Aerobic respiration과 fermentation에서 carbon, electrons, ATP의 흐름을 설명한다.',
 prompt:'O₂ available에서 O₂ consumption과 ATP index가 50과 80, H⁺ leak에서 65와 20이에요. Calculate ATP index의 percent decrease. Explain O₂ consumption이 높은데 ATP가 낮을 수 있는 이유. Predict O₂가 없을 때 fermentation이 glycolysis에 주는 도움을 설명하세요.',
 answer:'75% 감소(1점). ETC에서 O₂는 마지막 electron acceptor로 계속 소비될 수 있음(1점). H⁺가 ATP synthase를 우회하면서 gradient와 ATP synthesis 감소(1점). Fermentation이 NADH를 산화해 NAD⁺ 재생(1점). NAD⁺가 glycolysis에서 electron을 받아 net ATP 생산이 지속됨(1점).',
 teach:'한 장에는 carbon의 출발·방출 위치를, 다른 장에는 NADH → ETC → O₂와 H⁺ 화살표를 그려요. 학생이 “O₂가 ATP가 된다”고 말하면 O₂가 받아 가는 것과 ATP synthase를 움직이는 것을 각각 답하게 해요.'
 }, apEnergetics);

document.addEventListener('DOMContentLoaded', () => {
  if (lesson.theme !== 'cellular-respiration') return;
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const heading = document.createElement('h3');
  heading.textContent = 'Unit 3 종합 FRQ · 9 points';
  const prompt = document.createElement('p');
  prompt.textContent = '가상 mitochondria 모델에서 substrate와 O₂ 공급을 동일하게 유지했어요. Control의 시간(min)은 0, 1, 2, 3이고 ATP 양(nmol)은 0, 14, 28, 42예요. H⁺ leak 조건의 ATP 양은 0, 4, 8, 12예요. O₂ consumption은 control 5, leak 6 nmol/min이에요. (a) 두 조건의 ATP-versus-time 그래프를 그리세요. (b) 두 조건의 초기 ATP rates와 leak의 percent reduction을 계산하세요. (c) O₂ consumption과 ATP의 패턴을 gradient를 사용해 설명하세요. (d) 실제 mitochondria 비교에서 결과가 H⁺ leak 때문인지 확인할 추가 측정을 제안하세요.';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '종합 FRQ 답안과 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = '(a) x축 Time (min), y축 ATP (nmol)와 일관된 눈금(1점). Control 좌표 4개 정확히 표시(1점). Leak 좌표 4개를 별도 선·범례로 표시(1점). (b) Rates 14와 4 nmol/min(1점). (14−4)/14 × 100 ≈ 71.4% 감소(1점). (c) O₂는 ETC 최종 electron acceptor여서 O₂ consumption 6은 electron flow가 계속된다는 설명과 일치(1점). H⁺가 ATP synthase를 우회해 gradient가 약해지고 ATP synthesis가 감소(1점). (d) 같은 시간의 membrane potential 또는 ΔpH를 대조군과 처리군에서 측정(1점). Leak 조건에서 proton-motive force의 전체 또는 측정한 성분이 낮아질 것으로 예측(1점).';
  details.append(summary, answer);
  panel.append(heading, prompt, details);
  document.getElementById('worksheet').append(panel);
});

const apSignaling = { id: 'ap-signaling', title: 'Unit 4 · Cell Communication and Cell Cycle', lessons: [] };
apUnits.push(apSignaling);

addApLesson('cell-communication','Cell Communication',
 'Topic 4.1. 신호를 보내는 cell, 신호가 이동하는 경로, 반응할 수 있는 target cell을 구분해요.',
 '세 가지 전달 상황에서 관측한 반응 세기','Response index',100,[
 ['Direct contact','막에 고정된 ligand 모형: 닿은 cell 84, 떨어진 cell 3.',[['Contact cell',84],['Near cell',3],['Far cell',2]]],
 ['Local release','조직에 분비된 local signal 모형: 가까운 cell 68, 먼 cell 5.',[['Contact cell',75],['Near cell',68],['Far cell',5]]],
 ['Circulation','혈류를 타는 signal 모형: 먼 receptor-positive cell도 63만큼 반응해요.',[['Contact cell',65],['Near cell',66],['Far cell',63]]]
 ],[
 ['1. 누가 보내고 누가 받을까요?','Signaling cell이 ligand를 만들거나 표면에 표시해요. Target cell의 receptor가 ligand를 인식하면 cell 내부에 변화가 이어질 수 있어요. 같은 ligand가 여러 세포에 도착해도 적절한 receptor와 내부 경로가 있는 세포가 반응해요.',
 'Receptor에 결합하는 일과 response를 관측하는 일은 다른 단계예요. 신호를 받았는지 궁금하다면 receptor occupancy 또는 activity를, 세포가 일을 했는지 궁금하다면 secretion이나 gene expression 같은 출력을 확인해요.'],
 ['2. 닿아야 하는 신호와 통로','Contact-dependent signaling에서는 한 세포의 membrane-bound ligand가 옆 세포의 receptor와 직접 만나야 해요. Gap junctions는 인접 animal cells 사이에 작은 분자와 ions가 지날 통로를 만들어요.',
 'Plant cells의 plasmodesmata도 이웃 세포 사이의 연결을 제공해요. 인접했다는 공통점이 있어도, 표면 receptor에 신호가 결합하는 방식과 세포 사이 통로를 통해 물질이 이동하는 방식은 그림에서 다르게 표시해요.'],
 ['3. 가까운 세포와 멀리 있는 세포','Paracrine signaling은 방출된 signal이 가까운 세포에 작용하는 경우예요. Synaptic signaling은 neuron이 특정 접점에서 neurotransmitter를 방출하는 경우예요. Axon을 따라 먼 곳까지 전기 신호가 이동해도 synaptic cleft에서 화학 신호가 건너는 거리는 짧아요.',
 'Endocrine signaling에서는 hormone이 circulation을 통해 여러 곳에 도착할 수 있어요. 적절한 receptor를 가진 target만 반응할 수 있어요. Autocrine signaling에서는 signal을 분비한 세포 자체도 그 신호에 반응할 수 있어요.'],
 ['4. 거리 자료에서 결론의 한계','모형에서 local release의 가까운 세포 반응은 68, 먼 세포 반응은 5예요. 거리 효과를 보려면 receptor 종류와 양, 신호를 받은 시간 같은 조건도 비교해야 해요.',
 '먼 세포만 receptor가 적었다면 같은 자료가 나와도 diffusion 거리만의 효과라고 단정할 수 없어요. 같은 세포 유형을 여러 거리에 배치하는 개념 모형과, 각 거리에서 receptor 유무를 비교하는 개념 모형이 답하는 질문을 구분해요.']
 ],['경로를 그림으로 비교','혈액에 hormone이 있지만 특정 세포가 반응하지 않는 경우 가능한 설명 하나는?','해당 receptor가 없거나, receptor 이후 response에 필요한 성분이 부족할 수 있어요.'],[
 ['막에 고정된 ligand를 직접 인식하는 방식은?','Contact-dependent signaling','Endocrine signaling','Osmosis','Exocytosis 자체','두 세포의 표면이 만나야 해요.'],
 ['인접 animal cells에 작은 분자 통로를 제공하는 것은?','Gap junction','Cellulose fiber','Ribosome','Chromatin','통로 전달과 ligand 결합을 구분해요.'],
 ['가까운 이웃에 분비된 signal의 예는?','Paracrine signaling','Endocrine signaling만','DNA replication','Cytokinesis','신호가 주변에서 작용해요.'],
 ['혈류로 움직이는 신호에 선택적으로 반응하는 조건은?','적절한 receptor와 downstream components','혈액에 닿으면 모두 같은 반응','Nucleus 크기가 같음','Cell wall이 두꺼움','신호 도착과 반응 가능성은 달라요.'],
 ['Local release에서 near와 far 차이는?','63 units','73 units','68 units','5 units','68−5 = 63이에요.'],
 ['Synaptic cleft의 chemical signal은 어떻게 전달되나요?','좁은 틈을 건너 target receptor에 작용한다.','혈류를 통해서만 전달된다.','반드시 sender 자신의 nucleus에 붙는다.','세포가 분열해야만 이동한다.','Axon 길이와 cleft의 길이를 구분해요.'],
 ['거리 효과만 비교할 때 통제할 것은?','Target의 receptor 상태와 관찰 시간','Target까지의 거리','측정 결과 자체','거리마다 다른 ligand 사용','거리만 독립 변수로 바꿔요.'],
 ['Autocrine signaling의 특징은?','분비한 cell도 자신의 signal에 반응한다.','모든 signal이 반드시 혈류를 탄다.','반드시 receptor가 없다.','Ligand가 물리적으로 움직이지 않는다.','Sender와 target이 겹칠 수 있어요.']
 ],{
 source:apBioChapter('Signaling Molecules and Cellular Receptors','9-1-signaling-molecules-and-cellular-receptors'),
 goal:'신호 경로의 거리와 target specificity를 자료와 그림으로 구분한다.',
 prompt:'Local release의 near/far 반응은 68/5, circulation에서는 66/63이에요. Calculate 두 조건의 near–far 차이. Explain circulation에서 먼 세포가 반응하는 이유와 반응하지 않는 세포가 있을 이유를 각각 쓰세요. Propose 거리 효과를 확인할 비교를 제시하세요.',
 answer:'Local 차이 63(1점), circulation 차이 3(1점). Circulation이 ligand를 먼 곳에 운반(1점). 적절한 receptor나 downstream components를 가진 세포가 반응(1점). 같은 receptor 상태의 세포를 다른 거리에서 동일 시간에 비교(1점).',
 teach:'Ligand 카드를 교실 전체에 보여 준 뒤 같은 모양의 receptor 카드가 있는 학생만 손을 들게 해요. 그 다음에는 바로 옆 학생에게만 카드를 보여 주고 Endocrine과 paracrine의 다른 점을 학생에게 말하게 해요.'
 },apSignaling);

addApLesson('signal-transduction-intro','Introduction to Signal Transduction',
 'Topic 4.2. Reception → transduction → response를 그린 뒤 receptor 위치와 ligand 성질을 연결해요.',
 '동일한 ligand에서 각 단계의 측정값 비교','Activity index',100,[
 ['No ligand','Receptor 4, relay 5, response 6. 배경 activity를 보여요.',[['Receptor',4],['Relay',5],['Response',6]]],
 ['Ligand added','Receptor 74, relay 70, response 58.',[['Receptor',74],['Relay',70],['Response',58]]],
 ['Relay unavailable','Receptor 73인데 relay 5, response 8. Reception이 유지돼도 response가 줄어요.',[['Receptor',73],['Relay',5],['Response',8]]]
 ],[
 ['1. 세 단계에 각각 이름 붙이기','Reception은 ligand가 receptor에 결합해 receptor 상태를 바꾸는 단계예요. Transduction은 그 변화를 세포 안에서 다른 proteins나 small molecules에 전달하는 과정이에요. Response는 세포가 실제로 바꾸는 기능이에요.',
 'Stimulus가 들어온 다음 이미 있던 enzyme이 활성화되거나 ion flow가 바뀔 수 있고, 시간이 지나 gene expression이 바뀔 수도 있어요. 따라서 같은 signal의 response라도 측정할 지표와 시점을 정해야 해요.'],
 ['2. Membrane receptor와 intracellular receptor','많은 water-soluble ligands는 bilayer의 hydrophobic core를 직접 건너기 어려워요. 이러한 signal은 plasma membrane receptor의 바깥쪽에 결합하고, receptor의 안쪽 상태가 바뀌어 signal이 전달돼요.',
 '일부 lipid-soluble signals는 cell 안으로 들어가 cytosol이나 nucleus에 있는 receptor에 결합할 수 있어요. Steroid hormone과 receptor complex가 특정 gene의 transcription에 영향을 주는 경우를 예로 들어요.'],
 ['3. 같은 입력에서도 다른 출력','두 cell types가 같은 ligand를 받아도 receptor 종류나 downstream pathways가 다르면 출력이 달라질 수 있어요. 같은 종류의 receptor를 가졌어도 relay 뒤에 어떤 protein이 놓여 있는지가 중요해요.',
 'Ligand가 들어가는 경로와 receptor가 작동을 시작하는 위치를 표시한 후, output을 실제 측정 가능한 말로 적어요. 예를 들어 “활성화됐다”를 “enzyme activity가 증가했다”로 구체화해요.'],
 ['4. 결합과 기능을 함께 재기','모형의 ligand 조건에서 receptor 74, response 58인데 relay가 없으면 receptor 73, response 8이에요. 같은 ligand가 있을 때 receptor는 거의 같은 반응을 하고 최종 출력은 크게 달라져요.',
 '이 자료는 relay가 receptor와 output 사이 연결에 필요하다는 설명을 지지해요. 서로 다른 activity index의 숫자를 분자 개수로 비교할 수는 없어요. 실험에서는 각 지표의 기준과 control을 확인해요.']
 ],['세 단계에 증거 붙이기','Ligand가 receptor에 결합했지만 response가 낮다면 어디를 확인하나요?','Receptor activity와 relay activity를 함께 확인해요. 결합 이후 receptor가 활성화되지 않았거나 relay 이후 연결이 끊겼을 수 있어요.'],[
 ['Ligand가 receptor에 결합하는 단계는?','Reception','Transduction','Cytokinesis','Response','입력 인식에 해당해요.'],
 ['Kinase relay를 따라 signal이 전달되는 과정은?','Transduction','Reception만','Translation','Endocrine transport','효과가 cell 안으로 전달돼요.'],
 ['Response의 직접 지표 예는?','Target enzyme activity','Ligand의 이름','Cell 바깥에 있는 무관한 ion 농도','배양 용기의 색','세포가 바꾼 기능을 측정해요.'],
 ['Polar ligand의 일반적인 입구는?','Plasma membrane receptor','항상 직접 nucleus로 확산','Cell wall을 제거한 곳만','Centromere','Hydrophobic core를 직접 넘기 어려워요.'],
 ['일부 steroid signal이 작용하는 방식은?','Intracellular receptor와 결합한다.','무조건 ligand-gated ion channel만 사용한다.','S phase가 끝나야 결합 가능하다.','Histones를 전부 분해한다.','막을 통과한 signal이 내부 receptor를 만나요.'],
 ['Ligand 조건과 relay unavailable의 response 차이는?','50 units','65 units','58 units','8 units','58−8 = 50이에요.'],
 ['Relay unavailable 조건에서 reception이 유지된다는 근거는?','Receptor index가 74와 비슷한 73이다.','Response가 8이다.','Relay가 5이다.','배경값이 6이다.','Receptor 지표를 같은 지표끼리 비교해요.'],
 ['같은 ligand로 다른 output이 생기는 설명은?','Cell type마다 downstream components가 다를 수 있다.','Ligand의 원자 수가 저절로 달라진다.','Receptor 차이가 언제나 무의미하다.','모든 세포가 하나의 response만 갖는다.','같은 입력도 경로에 따라 달라져요.']
 ],{
 source:apBioChapter('Propagation of the Signal','9-2-propagation-of-the-signal'),
 goal:'신호 인식, 세포 안 전달, 최종 반응을 구분하고 어느 단계가 달라졌는지 진단한다.',
 prompt:'Ligand 조건의 receptor/relay/response는 74/70/58이고 relay unavailable에서는 73/5/8이에요. Calculate response 차이. Identify 유지된 단계와 낮아진 단계. Explain ligand binding만으로 response를 보장할 수 없는 이유를 쓰세요.',
 answer:'50 units(1점). Reception이 거의 유지됨(1점). Relay를 통한 transduction이 크게 감소(1점). Response도 낮아짐(1점). Receptor 변화가 최종 effector에 전달되려면 downstream 경로가 필요하다고 설명(1점).',
 teach:'칠판에 초인종, 전선, 벨을 그리고 각각 reception, transduction, response를 붙여요. 전선을 끊어도 누르는 동작이 관측될 수 있는지 묻고, 세포에서 대응되는 측정값을 학생이 고르게 해요.'
 },apSignaling);

addApLesson('signal-transduction-pathways','Signal Transduction Pathways',
 'Topic 4.3. GPCR, receptor kinase와 ligand-gated ion channel을 비교하고, signal amplification과 shutoff를 설명해요.',
 '가상 kinase pathway에서 중간 단계의 activity','Relative activity',100,[
 ['Reference','Receptor 80, early relay 60, output 82.',[['Receptor',80],['Early relay',60],['Output',82]]],
 ['Relay inactive','Receptor 79, early relay 5, output 9.',[['Receptor',79],['Early relay',5],['Output',9]]],
 ['Downstream branch active','Receptor 79, early relay 5, output 72. 모형에서 downstream branch가 별도 입력을 받아요.',[['Receptor',79],['Early relay',5],['Output',72]]]
 ],[
 ['1. GPCR과 second messenger','Ligand가 G protein-coupled receptor(GPCR)를 활성화하면 receptor가 G protein의 GDP가 GTP로 교체되도록 도울 수 있어요. 활성 G protein은 다른 effector에 작용하고, 일부 경로에서는 adenylyl cyclase가 ATP에서 cAMP를 만들어요.',
 'cAMP는 cell 안에서 signal을 전달하는 second messenger예요. 일부 경로에서는 protein kinase A를 활성화해요. Calcium ions도 second messenger가 될 수 있어요. 바깥 ligand가 cell 안에 그대로 들어온 것으로 그리지 않아요.'],
 ['2. Receptor kinase와 ion channel','일부 receptor tyrosine kinases(RTKs)는 ligand를 받으면 함께 배열되어 서로의 tyrosine residues를 phosphorylate해요. 그 위치에 relay proteins가 결합하면서 여러 downstream 경로가 시작될 수 있어요.',
 'Ligand-gated ion channel은 ligand 결합에 따라 channel이 열리거나 닫혀 ion 이동을 조절해요. Ion은 열린 통로에서 electrochemical gradient에 따라 움직여요. 막 전위나 cytosolic Ca²⁺ 농도가 바뀌는 것은 후속 신호가 될 수 있어요.'],
 ['3. Phosphorylation, amplification, branching','Protein kinase는 ATP의 phosphate를 target protein에 전달하고, phosphatase는 phosphate를 제거해요. Phosphorylation은 protein에 따라 기능을 높이거나 낮출 수 있어요.',
 '활성 kinase 하나가 여러 targets를 바꾸고, 각 target이 다시 여러 molecules에 작용하면 작은 receptor input이 큰 output으로 이어질 수 있어요. 경로가 분기하면 일부 response만 사라질 수도 있어요.'],
 ['4. 신호를 끄는 과정','G protein은 결합한 GTP를 hydrolyze해 GDP 상태로 돌아갈 수 있어요. Phosphatases가 relay를 되돌리거나, phosphodiesterase가 cAMP를 분해하거나, Ca²⁺가 이동해 cytosolic signal이 낮아질 수 있어요.',
 'Signal duration은 켜지는 속도와 꺼지는 속도의 결과예요. 같은 peak를 보여도 shutoff가 느리면 response가 더 오래 지속될 수 있어요. 한 시점의 값만 보면 이 차이를 놓칠 수 있어요.'],
 ['5. 중간이 막힌 자료와 다른 입력','Reference에서 output은 82, relay inactive는 9, 별도 downstream input이 있는 모델은 72예요. Relay가 5에 머무는 동안 output이 9에서 72로 올라가면, 이 모형에서는 downstream 요소가 여전히 반응할 수 있어요.',
 '해당 결과는 early relay가 유일한 input이라는 주장을 약화시켜요. 최종 output 하나가 복원됐다는 사실은 다른 branch까지 모두 정상이라는 증거가 아니므로 필요한 outputs를 따로 기록해요.']
 ],['위치 찾기','Receptor와 early relay는 높은데 output만 낮다면 어떤 설명이 가능한가요?','Early relay 뒤의 연결이나 effector activity가 낮을 수 있어요. 다른 branch output도 조사해 어느 범위가 바뀌었는지 확인해요.'],[
 ['GPCR에 의해 활성화되는 G protein의 대표 변화는?','GDP가 GTP로 교체된다.','ATP가 DNA로 변한다.','G protein이 lipid bilayer가 된다.','GTP가 처음부터 전부 분해되어야 켜진다.','GTP 결합 형태가 effector를 조절할 수 있어요.'],
 ['cAMP는 보통 어디에서 전달 역할을 하나요?','Cell 내부','Extracellular matrix에서만','Cell wall에서만','Chromosome의 centromere에서만','Second messenger는 내부 relay예요.'],
 ['Ligand-gated ion channel이 열리면 ion 방향은?','Electrochemical gradient에 따라 정해진다.','항상 cell 밖으로 나간다.','항상 ATP를 직접 써서 이동한다.','Ligand가 ion 방향을 바꿀 때까지 움직이지 않는다.','Gate와 driving force를 구분해요.'],
 ['Phosphatase의 역할은?','Target에서 phosphate를 제거한다.','Target에 phosphate를 붙인다.','DNA를 복제한다.','Ligand를 항상 membrane에 붙인다.','Kinase가 붙인 phosphate를 제거할 수 있어요.'],
 ['Signal amplification의 예는?','활성 kinase 하나가 여러 targets를 바꾼다.','모든 단계가 molecule 하나에만 작용한다.','Ligand가 receptor에 붙지 않는다.','Output이 언제나 input보다 작다.','여러 relay 단계에서 효과가 늘어날 수 있어요.'],
 ['Downstream input일 때 output은 inactive 조건보다 얼마나 높나요?','63 units','72 units','81 units','5 units','72−9 = 63이에요.'],
 ['G protein의 shutoff에 기여하는 과정은?','GTP hydrolysis','항상 GTP 결합 유지','새 chromosome 복제','Cytokinesis','GDP 상태로 돌아갈 수 있어요.'],
 ['Branch 두 개 중 하나만 낮으면 결론은?','그 branch의 연결이 선택적으로 달라졌을 수 있다.','Receptor가 무조건 완전히 사라졌다.','두 branch가 동일하게 중단됐다.','아무 반응도 측정할 필요가 없다.','출력을 개별적으로 비교해요.']
 ],{
 source:apBioChapter('Propagation of the Signal','9-2-propagation-of-the-signal'),
 goal:'대표적인 receptor 경로의 전달과 종료를 설명하고 중간 단계 자료를 해석한다.',
 prompt:'세 조건의 output이 82, 9, 72예요. Calculate 두 번째에서 세 번째로의 증가량. Explain early relay가 낮은데 output이 돌아올 수 있는 이유. Describe amplification과 shutoff 각각의 예를 쓰세요.',
 answer:'63 units(1점). Early relay 이후에 별도 input이 들어감(1점). 작동 가능한 downstream effector가 output을 만듦(1점). Kinase가 여러 targets를 활성화하는 등 amplification 예(1점). GTP hydrolysis 또는 dephosphorylation 등 shutoff 예(1점).',
 teach:'학생 세 명에게 receptor, relay, output 역할을 줘요. Relay를 건너뛴 별도 화살표를 output에 그려 놓고 “원래 전달 단계가 고쳐진 걸까, 다른 길로 반응이 돌아온 걸까?”를 측정값으로 설명하게 해요.'
 },apSignaling);

addApLesson('biological-feedback','Feedback',
 'Topic 4.4. Response가 최초 변화를 줄이는지 키우는지 추적해 feedback의 부호를 판단해요.',
 '같은 perturbation 이후 조절 변수의 가상 시간 자료','Distance from reference (model units)',100,[
 ['At disturbance','두 모형 모두 deviation 20에서 시작해요.',[['Negative',20],['Positive',20]]],
 ['Middle','Negative 10, positive 37. 방향이 갈라져요.',[['Negative',10],['Positive',37]]],
 ['Later','Negative 4, positive 67. Positive는 endpoint에 닿기 전의 값이에요.',[['Negative',4],['Positive',67]]]
 ],[
 ['1. Feedback에는 닫힌 loop가 있어요','어떤 변화가 response를 만들고 그 response가 처음의 변수나 신호에 다시 영향을 줘요. 단순히 A가 B를 바꾸는 한 방향 경로와 달리, loop를 그리면 response에서 처음 대상을 향하는 화살표가 있어요.',
 'Negative feedback에서는 response가 최초의 deviation을 줄여요. Positive feedback에서는 최초 변화를 강화해요. Positive와 negative는 좋고 나쁨이 아니라 되돌아가는 효과의 방향이에요.'],
 ['2. Negative feedback과 homeostasis','Blood glucose가 높아지면 insulin signaling이 일부 tissues의 glucose uptake와 저장에 기여해 blood glucose를 낮춰요. Blood glucose가 낮을 때에는 glucagon이 liver의 glucose 공급을 높이는 데 기여할 수 있어요.',
 'Homeostasis는 값이 한 점에 고정된다는 뜻보다, disturbance 후 조절된 범위로 돌아오는 과정에 가까워요. 지연 때문에 목표 범위를 잠깐 넘을 수 있으므로 시간 자료로 해석해요.'],
 ['3. Positive feedback은 변화를 끝점까지 키울 수 있어요','Childbirth의 교과서 모델에서는 cervical stretch가 oxytocin release와 더 강한 uterine contractions에 연결돼요. Contraction이 stretch를 늘리면 loop가 강화돼요. Delivery가 이루어지면 loop를 유지할 stimulus가 줄어요.',
 '한 시점에 output이 컸다고 positive feedback이라고 결론 내릴 수 없어요. Response가 다시 처음의 변화를 강화하는 연결과, 강화가 어떤 조건에서 끝나는지 확인해요.'],
 ['4. 숫자와 인과 경로를 함께 읽기','가상 모형에서 deviation 20이 나중에 4가 되면 16 units, 즉 시작 대비 80% 줄어요. Positive 조건에서는 20에서 67로 47 units 늘어요. 그래프는 기준값과의 거리이고 실제 변수가 기준값보다 위인지 아래인지는 별도 정보예요.',
 '두 조절 시스템을 비교할 때 perturbation 크기와 관측 간격을 맞춰요. Loop가 있는 경우와 response가 처음 변수에 되돌아가지 않는 경우를 비교하면 feedback 역할을 평가할 수 있어요.']
 ],['감소 자체가 negative feedback일까요?','Temperature가 내려갔을 때 shivering으로 heat production이 늘어나면 loop의 부호는?','Temperature 하강을 shivering의 열 생산이 상쇄하므로 negative feedback이에요. Response 자체는 증가해도 최초 deviation이 줄어요.'],[
 ['Feedback loop의 정의에 필요한 연결은?','Response가 최초 변수에 다시 영향을 준다.','두 단계가 항상 한 방향으로만 연결된다.','최초 변수는 절대 바뀌지 않는다.','Response를 아무것도 측정할 수 없다.','되돌아가는 화살표를 확인해요.'],
 ['Negative feedback의 효과는?','최초 deviation을 줄인다.','최초 deviation을 항상 키운다.','모든 response를 낮춘다.','변수를 영원히 한 값으로 고정한다.','Output 크기보다 최초 변수로 돌아오는 효과를 봐요.'],
 ['Blood glucose 상승 뒤 glucose uptake가 상승해 blood glucose가 낮아지면?','Negative feedback','Positive feedback','No feedback','Oxidative phosphorylation','상승이 상쇄돼요.'],
 ['Childbirth 모델의 positive loop를 종료시키는 사건은?','Delivery로 stretch stimulus가 줄어든다.','Contraction이 더 강해진다.','Oxytocin release가 처음 시작된다.','Stretch가 더 커진다.','Stimulus가 줄면 강화 연결이 약해져요.'],
 ['Negative 조건 deviation 20 → 4의 감소율은?','80%','20%','16%','400%','(20−4)/20 × 100이에요.'],
 ['Positive 조건 deviation 20 → 67의 절대 증가는?','47 units','67 units','87 units','20 units','67−20 = 47이에요.'],
 ['Deviation 자료만으로 알 수 없는 것은?','실제 변수가 reference보다 위인지 아래인지','나중에 deviation이 4인지','어느 조건의 deviation이 더 큰지','시작 deviation이 같은지','Distance에는 방향 부호가 없어요.'],
 ['Feedback 비교에서 통제할 변수는?','Perturbation의 시작 크기와 관측 시간','Loop의 종류까지 동일하게 함','반응 결과를 같게 맞춤','한 조건만 최장 시간 관측','출발점을 맞추면 회복 양상을 비교할 수 있어요.']
 ],{
 source:apBioChapter('Homeostasis','33-3-homeostasis'),
 goal:'Feedback의 부호를 인과 화살표와 시간 자료로 판별한다.',
 prompt:'Negative 조건 deviation은 20에서 4, positive는 20에서 67이 됐어요. Calculate negative 조건 감소율. Explain 두 feedback의 서로 다른 causal loop를 하나씩 쓰세요. Describe positive feedback이 끝날 수 있는 조건을 예와 함께 쓰세요.',
 answer:'80%(1점). Negative response가 최초 변화를 상쇄(1점). Positive response가 최초 변화를 강화(1점). Endpoint에서 원래 stimulus가 줄거나 사라짐(1점). Delivery 뒤 cervical stretch 감소 같은 대응 예(1점).',
 teach:'실내 온도 하강 → heater 작동 → 온도 상승을 그리고, 학생에게 첫 화살표의 방향과 돌아오는 영향의 방향을 손으로 표시하게 해요. “Heater가 더 열심히 일하는데 왜 negative야?”에 답할 수 있으면 부호를 이해한 거예요.'
 },apSignaling);

addApLesson('cell-cycle','Cell Cycle',
 'Topic 4.5. DNA 양과 chromosome 수를 따로 추적하고, mitosis와 cytokinesis에서 무엇이 나뉘는지 설명해요.',
 'Diploid cell 한 개에서 본 chromosome과 chromatid 감수','Count per cell',18,[
 ['G₁','2n=8인 cell: chromosomes 8, chromatids 8.',[['Chromosomes',8],['Chromatids',8]]],
 ['Metaphase','Chromosomes 8, chromatids 16. Sister chromatids가 붙어 있어요.',[['Chromosomes',8],['Chromatids',16]]],
 ['Anaphase','한 cell 안에서 centromeres가 분리돼 daughter chromosomes 16개예요. 각 pole 쪽에는 8개가 이동해요.',[['Chromosomes',16],['Chromatids',16]]]
 ],[
 ['1. Interphase에서 일어나는 일','G₁에서는 cell이 자라고 필요한 components를 만들어요. S phase에서는 DNA가 복제돼 각 chromosome에 sister chromatids가 생겨요. G₂에서는 mitosis를 준비해요. Interphase는 G₁, S, G₂를 포함해요.',
 '일부 세포는 G₀ 상태에서 주기를 벗어나 분열하지 않은 채 기능을 수행해요. 세포 종류에 따라 다시 주기로 들어올 수 있거나 오랫동안 G₀에 머물 수 있어요.'],
 ['2. Chromosome count와 DNA content','G₁의 2n=8 cell은 chromosomes 8개예요. S phase가 끝나면 DNA content는 2C에서 4C로 두 배가 되지만 연결된 sister chromatids 때문에 chromosome 수는 여전히 8개예요.',
 'Anaphase에는 sisters가 분리되어 각각 daughter chromosome으로 불려요. Cytokinesis 전까지 한 cell 안에서 16개가 보이지만, 양쪽에 8개씩 분배되므로 각각의 daughter cell은 2n=8, DNA content 2C로 돌아와요.'],
 ['3. Mitosis를 배열과 이동으로 설명하기','Prophase에 chromosomes가 응축하고 spindle이 형성되기 시작해요. Prometaphase에는 nuclear envelope가 해체되고 spindle microtubules가 kinetochores에 연결될 수 있어요.',
 'Metaphase에서 chromosomes가 middle plane에 정렬해요. Anaphase에서 sister chromatids가 분리되고, telophase에는 양쪽의 chromosome sets 주위에 nuclei가 다시 형성돼요. Centromere는 chromosome 영역, kinetochore는 그 위치에서 spindle에 연결하는 protein complex예요.'],
 ['4. Cytokinesis와 cell 구조','Cytokinesis는 cytoplasm이 나뉘는 과정이에요. Animal cells에서는 actin–myosin contractile ring이 안으로 조여 cleavage furrow를 만들어요. Plant cells에서는 vesicles가 가운데에 모여 cell plate를 형성해요.',
 'Plant cell은 단단한 cell wall이 있어 animal cell처럼 cleavage furrow로 설명하기 어려워요. Mitosis가 완료돼도 cytokinesis가 일어나지 않으면 nuclei 두 개가 하나의 cytoplasm에 남을 수 있어요.'],
 ['5. 현미경 자료와 시간 추정','158개 중 16개 cell이 mitosis에 있으면 mitotic index는 16/158 × 100 ≈ 10.1%예요. 다른 그림과 비교할 때는 분자뿐 아니라 조사한 세포 총 수도 확인해요.',
 'Phase에 있는 cell의 비율로 그 단계에 걸리는 시간 비율을 추정하려면 population이 비동기적으로 순환하고, 표본이 대표적이며, 조건이 안정적이라는 가정이 필요해요. Phase에 갇힌 조건에서는 mitotic index가 높아도 완료되는 분열 수가 많다는 뜻이 아닐 수 있어요.']
 ],['2n=8에서 단계 찾기','DNA 양은 두 배인데 sister chromatids가 아직 붙어 있다면 chromosome 수는 얼마인가요?','8개예요. 복제된 chromatids가 한 chromosome 단위에 속해 있으며, anaphase에서 분리되면 각각 따로 셉니다.'],[
 ['DNA replication이 일어나는 단계는?','S phase','G₁ 전체','Metaphase','Telophase','Interphase 안의 S phase예요.'],
 ['2n=8인 cell의 metaphase count는?','8 chromosomes, 16 chromatids','16 chromosomes, 16 chromatids','8 chromosomes, 8 chromatids','16 chromosomes, 8 chromatids','두 sisters가 붙어 있는 동안 하나의 chromosome으로 세어요.'],
 ['S phase 종료 후 DNA content는?','4C','2C','C','8C','G₁의 2C에서 두 배가 돼요.'],
 ['Metaphase의 구조적 특징은?','Chromosomes가 middle plane에 정렬한다.','Nuclei 두 개가 이미 형성된다.','DNA replication이 막 시작된다.','Cytoplasm이 이미 두 daughter cells로 분리됐다.','정렬 뒤에 sisters가 분리돼요.'],
 ['Spindle microtubule attachment에 해당하는 구조는?','Kinetochore','Nucleolus','Cell plate','Chromatin 전체','Centromere 부근의 protein complex예요.'],
 ['Plant cytokinesis의 대표 구조는?','Cell plate','Cleavage furrow','Synaptic cleft','Gap junction','가운데에서 양쪽을 분리할 구조가 자라요.'],
 ['200 cells 중 30개가 mitosis이면 mitotic index는?','15%','30%','6.7%','85%','30/200 × 100이에요.'],
 ['Mitotic index가 높아져도 완료 분열 수가 낮을 수 있는 경우는?','Cells가 mitosis 단계에서 오래 멈춘다.','모든 cells가 빠르게 mitosis를 끝낸다.','Cell count를 매번 두 배로 늘린다.','G₁에서 DNA가 사라진다.','Snapshot 비율과 completed divisions는 다른 지표예요.']
 ],{
 source:apBioChapter('The Cell Cycle','10-2-the-cell-cycle'),
 goal:'DNA content와 chromosome 수를 단계별로 계산하고 mitotic index의 한계를 설명한다.',
 prompt:'2n=8 cell을 가정해 metaphase의 chromosomes와 chromatids 수, cytokinesis 직후 각 daughter cell의 DNA content를 각각 쓰세요. 200개 중 30개가 mitosis일 때 mitotic index를 Calculate 하세요. Explain 높은 index가 빠른 증식을 보장하지 않는 이유를 쓰세요.',
 answer:'Metaphase chromosomes 8(1점), chromatids 16(1점). Daughter cell DNA content 2C(1점). Mitotic index 15%(1점). Mitosis에 진입한 cells가 오래 머물거나 arrest되어 한 시점의 비율만 높을 수 있음(1점).',
 teach:'연결된 종이띠 두 개를 chromosome 하나로 세고, anaphase에 중앙 연결을 떼어 각각을 세어 보세요. “새 DNA가 anaphase에 생겼어?”라는 질문으로 count와 DNA content를 구분해요.'
 },apSignaling);

addApLesson('cell-cycle-regulation','Regulation of Cell Cycle',
 'Topic 4.6. Checkpoint가 어떤 문제를 감시하는지, 그 확인이 실패하면 세포 집단에서 어떤 결과가 보일지 설명해요.',
 '가상 세포 집단에서 초기 DNA damage 이후 관측','S-phase entry (%)',100,[
 ['No damage','Normal 62%, weakened checkpoint 64%.',[['Normal',62],['Weakened checkpoint',64]]],
 ['Damage detected','Normal 12%, weakened checkpoint 55%.',[['Normal',12],['Weakened checkpoint',55]]],
 ['Later observation','Normal 39%, weakened checkpoint 58%. 일부 normal cells가 회복한 뒤 진입한 모형이에요.',[['Normal',39],['Weakened checkpoint',58]]]
 ],[
 ['1. Cyclins와 CDKs가 진행 타이밍을 조절해요','Cyclin-dependent kinases(CDKs)는 적절한 cyclin과 결합하고 조절 신호가 맞을 때 target proteins를 phosphorylate할 수 있어요. Cyclin availability는 단계에 따라 달라지고, cyclin이 분해되면 관련 CDK activity가 낮아질 수 있어요.',
 'Cyclin 양의 변화와 CDK protein 양의 변화는 구분하세요. CDK 양이 같아도 결합 파트너나 inhibitory signal에 따라 activity가 달라질 수 있어요.'],
 ['2. 세 대표 checkpoint','G₁/S checkpoint는 cell size, nutrients, growth signaling이나 DNA damage 등 DNA 복제를 시작할 조건을 평가해요. G₂/M checkpoint는 복제가 완료됐는지와 DNA 상태 등을 확인해요.',
 'Spindle assembly checkpoint는 metaphase에서 kinetochores의 적절한 attachment를 감시해 sister chromatids가 너무 일찍 분리되는 것을 막아요. Checkpoint는 phase의 이름이 아니라 조건에 따라 진행을 지연시키는 조절 시스템이에요.'],
 ['3. 외부 신호와 손상에 대한 반응','Growth factors 같은 외부 cue가 receptor와 downstream pathways를 통해 cell-cycle progression에 영향을 줘요. DNA damage가 있으면 checkpoint가 시간을 벌어 repair가 일어날 수 있어요.',
 '일부 상황에서 damage가 심하거나 회복되지 않으면 apoptosis라는 regulated cell death로 이어질 수 있어요. Arrest, repair, apoptosis는 서로 다른 outcome이므로 동일한 readout으로 간주하지 않아요.'],
 ['4. 조절이 실패하면 어떤 일이 생길까요?','정상적인 growth-promoting gene이 과도하게 활성화되거나, tumor suppressor가 하는 성장 억제·손상 감시 기능이 약해지면 cell-cycle control을 우회할 가능성이 커져요. Cancer는 일반적으로 여러 조절 변화가 축적되는 과정이에요.',
 'DNA damage 직후 normal 12%와 weakened 55%의 차이는 43 percentage points예요. 손상된 cells의 S-phase entry가 억제되는 정도는 다르지만, 이 자료만으로 이후 모든 cells가 cancer가 된다고 결론 낼 수 없어요.'],
 ['5. Checkpoint 오류인지 어떻게 판단할까요?','초기 손상량이 비슷하고, 같은 시간 창에서 S-phase entry를 비교해야 해요. 한 집단에서 damage가 더 적었거나 cell death가 많았다면 살아남은 cells의 진입 비율만으로는 해석이 달라질 수 있어요.',
 '별도의 damage marker와 viability, 이후 division을 함께 관찰하면 entry 감소가 repair를 위한 arrest인지 cell loss인지 구분할 수 있어요. 여러 시점에서 진행을 보면 늦어진 것과 영구히 멈춘 것도 구분할 수 있어요.']
 ],['다른 checkpoint 찾아보기','DNA가 복제됐는데 일부 kinetochores가 붙지 않았어요. 어느 checkpoint가 anaphase를 지연하나요?','Spindle assembly checkpoint예요. 복제 완료 여부와 attachment 상태는 별개예요.'],[
 ['Cyclin–CDK complex의 대표 작용은?','Target protein phosphorylation','DNA를 lipid로 전환','Chromosome을 membrane에 넣음','모든 phosphate 제거','Cyclin은 CDK activity 조절에 기여해요.'],
 ['DNA 복제 시작 전 손상을 확인하는 checkpoint는?','G₁/S','Spindle assembly만','Cytokinesis 끝','Telophase만','손상 상태에서 S phase 진입을 늦출 수 있어요.'],
 ['DNA replication이 끝났는지와 손상을 확인한 뒤 mitosis를 시작하는 checkpoint는?','G₂/M','G₀ 진입','Spindle assembly만','S phase 이전만','M phase 시작 조건을 평가해요.'],
 ['Unattached kinetochore가 지연시키는 단계는?','Anaphase onset','G₁의 성장 시작','S phase의 DNA 합성 시작','G₀의 진입 자체','모든 chromosome sets의 분배 문제를 줄이는 조절이에요.'],
 ['손상 직후 두 집단의 S-phase entry 차이는?','43 percentage points','43% 증가','67 percentage points','12 percentage points','55%에서 12%를 빼요.'],
 ['Apoptosis를 설명하는 것은?','Regulated cell death','일시적 arrest와 같은 상태','DNA replication의 필수 단계','항상 외부 signal 전달 그 자체','손상 뒤 가능한 outcome 중 하나예요.'],
 ['Checkpoint 약화와 cancer 위험의 관계를 어떻게 말할까요?','손상 cells가 계속 증식할 가능성을 키울 수 있다.','단일 수치만으로 모든 세포가 cancer라고 판정한다.','조절 변화가 위험을 항상 낮춘다.','Checkpoint는 cancer와 아무 관련이 없다.','다른 조절 변화와 이후 outcome도 중요해요.'],
 ['낮은 S-phase entry가 arrest인지 cell loss인지 구분하려면?','Viability와 시간별 phase progression 측정','단일 시점의 entry만 같은 값으로 반복 보고','Receptor 이름만 확인','전체 생존을 기록에서 제외','서로 다른 outcome을 직접 구분할 지표가 필요해요.']
 ],{
 source:apBioChapter('Control of the Cell Cycle','10-3-control-of-the-cell-cycle'),
 goal:'Cyclin–CDK와 주요 checkpoints의 역할을 손상·회복 자료에 적용한다.',
 prompt:'Damage 직후 normal과 checkpoint-weakened 집단의 S-phase entry는 12%와 55%예요. Calculate percentage point difference. Explain 정상 반응의 이점과 약화 시 가능한 영향. Propose arrest와 cell death를 구분할 추가 비교를 제안하세요.',
 answer:'43 percentage points(1점). G₁/S checkpoint가 손상 DNA 복제를 지연(1점). Repair할 시간을 주거나 계속 진행하는 것을 막음(1점). 약화 시 손상 DNA를 가진 cells가 S phase에 진입할 수 있음(1점). 동일 시점의 viability와 이후 phase progression 비교(1점).',
 teach:'G₁/S, G₂/M, spindle checkpoint를 세 문으로 그려요. “DNA가 미복제 상태”, “chromosome이 spindle에 안 붙음”, “G₁에서 손상 발견” 카드를 섞고, 어떤 문에서 막힐지 학생이 근거와 함께 설명하게 해요.'
 },apSignaling);

document.addEventListener('DOMContentLoaded', () => {
  if (lesson.theme !== 'cell-cycle-regulation') return;
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const title = document.createElement('h3');
  title.textContent = 'Unit 4 종합 FRQ · 9 points';
  const question = document.createElement('p');
  question.textContent = '가상 cell population에 growth signal을 준 뒤 0, 4, 8, 12 hours의 S-phase entry를 조사했어요. Signal only는 4%, 28%, 49%, 61%이고 Signal + DNA damage는 4%, 8%, 13%, 35%예요. 두 집단의 4 h receptor activity는 거의 같았어요. (a) 두 조건의 시간 그래프를 그리세요. (b) 8 h의 entry 차이와 단위를 쓰세요. (c) receptor activity와 entry를 함께 읽고 checkpoint가 어떤 영향을 주는지 설명하세요. (d) 세포가 죽어서 entry가 낮은 경우와 살아 있지만 arrest된 경우를 구분할 측정과 안전한 해석을 제시하세요.';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '종합 FRQ 답안과 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = '(a) Time (hours), S-phase entry (%)와 일관된 눈금을 표시(1점). Signal only 네 점을 정확히 표시(1점). Damage 네 점과 구분할 범례를 정확히 표시(1점). (b) 49 − 13 = 36 percentage points(1점). (c) 4 h receptor activity가 비슷하므로 적어도 그 시점의 reception output은 비슷했다(1점). DNA damage checkpoint가 S-phase entry를 지연한다는 설명과 일치(1점). 다른 downstream 설명 가능성도 남아 receptor 하나로 checkpoint를 확정하지 않음(1점). (d) 같은 시각의 살아 있는 cell 비율 또는 death marker와 phase progression을 함께 비교(1점). 생존 유지와 이후 진입 회복은 가역적 arrest를, 생존 하락은 cell loss를 지지(1점).';
  details.append(summary, answer);
  panel.append(title, question, details);
  document.getElementById('worksheet').append(panel);
});

const apHeredity = { id:'ap-heredity', title:'Unit 5 · Heredity', lessons:[] };
apUnits.push(apHeredity);

addApLesson('meiosis','Meiosis',
 'Topic 5.1. 한 번 복제하고 두 번 나누는 과정에서 chromosome sets, DNA content, chromatid 수를 따로 추적해요.',
 '2n=4인 모형의 단계별 개수','Number per cell',10,[
 ['After S phase','4 chromosomes, 8 chromatids, 4C.',[['Chromosomes',4],['Chromatids',8]]],
 ['After meiosis I','각 cell에 2 chromosomes, 4 chromatids, 2C.',[['Chromosomes',2],['Chromatids',4]]],
 ['After meiosis II','각 product에 2 chromosomes, 2 chromatids, 1C.',[['Chromosomes',2],['Chromatids',2]]]
 ],[
 ['1. Homologs와 sisters 구별하기','Homologous chromosomes는 같은 loci를 가진 한 쌍이에요. 한쪽은 한 부모, 다른 쪽은 다른 부모에게서 유래하고 각 locus의 alleles는 다를 수 있어요. Sister chromatids는 복제로 생겨 같은 chromosome에 연결된 두 copies예요.',
 '2n=4인 cell에는 homologous pairs 두 쌍이 있어요. S phase 이후 chromosome 수는 4 그대로이고 DNA 양은 2C에서 4C로 늘어요. Ploidy는 homologous sets를 세는 값이므로 복제만으로 4n이 되지 않아요.'],
 ['2. Meiosis I — homologous chromosomes 분리','Prophase I에서 homologs가 synapsis를 이루고, nonsister chromatids 사이에 crossing over가 일어날 수 있어요. Metaphase I에는 쌍들이 정렬하고, anaphase I에는 homologs가 서로 다른 pole로 가요. Sister chromatids는 같이 이동해요.',
 'Meiosis I 뒤 각 cell은 pair마다 하나씩만 받았으므로 n=2이에요. 각 chromosome에는 sisters가 연결돼 있어 DNA는 2C입니다. Haploid와 DNA content 2C가 동시에 성립할 수 있어요.'],
 ['3. Meiosis II — sisters 분리','두 division 사이에 DNA를 다시 복제하지 않아요. Metaphase II에는 chromosomes가 개별적으로 정렬하고, anaphase II에는 sister chromatids가 분리돼요.',
 '보통 하나의 diploid precursor에서 haploid products 네 개가 생겨요. Animal oogenesis처럼 cytoplasm이 고르게 분배되지 않아 네 개 모두 기능하는 gametes가 되는 것은 아닌 사례도 있어요. Fertilization에서는 두 haploid nuclei의 chromosome sets가 합쳐져 diploid 상태가 회복돼요.'],
 ['4. Nondisjunction 읽기','한 homologous pair가 meiosis I에서 분리되지 않으면, 이후 meiosis II가 정상일 때 모형의 네 products 중 둘은 n+1, 둘은 n−1이에요. Meiosis II에서 한 cell의 sisters만 분리되지 않으면 n+1 하나, n−1 하나, n 두 개가 나와요.',
 '이 예측은 한 chromosome pair의 오류와 다른 단계의 정상 분리를 전제로 해요. 전체 DNA 양이 정상 범위처럼 보여도 특정 chromosome의 수가 바뀔 수 있어서 chromosome별 분포를 확인해요.']
 ],['한 색은 한 homolog','2n=4에서 meiosis I 직후 한 cell의 chromosome set과 DNA content는?','n=2, 2C예요. 각 homologous pair 중 하나를 갖고, 두 chromosomes는 여전히 각각 두 chromatids를 가져요.'],[
 ['Meiosis 직전 S phase의 직접 결과는?','DNA 양이 두 배가 된다.','Chromosome sets가 두 배가 된다.','Homologs가 분리된다.','Gametes가 바로 만들어진다.','Chromosome count와 DNA 양을 구분해요.'],
 ['Crossing over가 보통 일어나는 시점은?','Prophase I','Anaphase II','S phase 이후 mitosis에서만','Fertilization 이후','Homologs가 paired 상태인 때예요.'],
 ['Anaphase I에 분리되는 것은?','Homologous chromosomes','Sister chromatids','Nucleotides','Centrioles만','Sisters는 일반적으로 같이 이동해요.'],
 ['2n=4에서 meiosis I 직후 각 cell은?','2 chromosomes, 4 chromatids','4 chromosomes, 4 chromatids','2 chromosomes, 2 chromatids','4 chromosomes, 8 chromatids','Homologs만 분리됐어요.'],
 ['Meiosis I과 II 사이에 일어나지 않는 것은?','DNA replication','두 분열 사이의 전환','Spindle 재구성 가능성','Meiosis II 준비','한 번 복제 후 두 번 분열해요.'],
 ['Meiosis II에서 한 cell의 nondisjunction이 일어날 때 정상 n products는?','2개','0개','1개','4개','다른 meiosis II cell은 정상적으로 나뉘어요.'],
 ['수정 직후 diploid sets가 회복되는 이유는?','두 haploid sets가 합쳐진다.','각 gamete가 DNA를 두 번 복제한다.','Sister chromatids만 따로 복제된다.','Recombination이 chromosome을 새로 만든다.','각 gamete가 한 set을 제공해요.'],
 ['Meiosis와 mitosis의 직접적인 차이 예는?','Meiosis I에는 homologs가 쌍을 이루고 분리된다.','Mitosis에는 DNA가 전혀 복제되지 않는다.','Meiosis에서는 chromosome이 이동하지 않는다.','Mitosis는 두 번 연속 분열한다.','Meiosis II와 mitosis는 sister separation이 공통이에요.']
 ],{
 source:apBioChapter('The Process of Meiosis','11-1-the-process-of-meiosis'),
 goal:'Ploidy, chromosome 수와 DNA 양을 구분해 meiosis 단계와 오류를 해석한다.',
 prompt:'2n=4인 cell에서 각 meiosis I product의 chromosome 수와 DNA content를 쓰세요. Describe anaphase I과 II에서 나뉘는 대상을 각각 쓰세요. Predict 한 homologous pair의 meiosis I nondisjunction 뒤 정상 meiosis II를 거치면 네 products의 chromosome 수를 제시하세요.',
 answer:'Meiosis I 직후 2 chromosomes(1점), 2C(1점). Anaphase I에서 homologs 분리(1점), anaphase II에서 sisters 분리(1점). n+1인 3개짜리 두 products, n−1인 1개짜리 두 products(1점).',
 teach:'두 색 종이띠로 homologs를 만들고 각 색을 복제해 sisters를 표시하세요. 어떤 띠를 첫 번째에, 어떤 띠를 두 번째에 옮기는지 학생에게 직접 시연하게 하세요.'
 },apHeredity);

addApLesson('meiosis-genetic-diversity','Meiosis and Genetic Diversity',
 'Topic 5.2. Crossing over와 independent assortment가 만드는 variation을 분리해 설명하고, fertilization까지 연결해요.',
 'Gamete 조합의 가능한 수를 비교하는 모형','Distinct model combinations',18,[
 ['One chromosome pair','Crossing over를 제외하면 2¹ = 2가지.',[['Gamete combinations',2]]],
 ['Two chromosome pairs','독립 정렬을 가정하면 2² = 4가지.',[['Gamete combinations',4]]],
 ['Four chromosome pairs','같은 가정에서 2⁴ = 16가지. 여러 meioses에서 가능한 조합이에요.',[['Gamete combinations',16]]]
 ],[
 ['1. Crossing over는 한 chromosome 안을 섞어요','Prophase I에 paired homologs의 nonsister chromatids가 대응하는 DNA 구간을 교환할 수 있어요. 한쪽 homolog에 AB, 다른 쪽에 ab가 있다면 두 loci 사이의 교환으로 일부 chromatids가 Ab 또는 aB가 될 수 있어요.',
 '새로 조합된 것은 기존 alleles의 배열이에요. 이 설명에서 새 allele 자체가 꼭 생길 필요는 없어요. 모든 chromatids가 반드시 recombinant가 되는 것도 아니에요. 한 번의 교환에는 네 chromatids 중 두 개가 관여해요.'],
 ['2. Independent assortment는 chromosome sets를 섞어요','Metaphase I에서 서로 다른 homologous pairs의 orientation이 독립적이면, 한 pair에서 어느 쪽을 받는지가 다른 pair의 선택을 정하지 않아요. 예를 들어 pair가 두 개이면 가능한 gamete 조합은 2 × 2 = 4예요.',
 '2ⁿ의 n은 haploid chromosome 수예요. 이 계산은 crossover를 제외하고 homologs를 구별할 수 있다는 가정을 둬요. 한 번의 meiosis가 모든 조합을 만드는 것이 아니라, 여러 meioses 전체에서 가능한 유형 수예요.'],
 ['3. Fertilization도 variation을 더해요','각 부모가 crossover를 제외하고 네 종류의 gamete chromosome 조합을 만들 수 있다면, 무작위로 두 gametes를 선택할 때 부모별 조합은 4 × 4 = 16가지예요.',
 '가능한 chromosome 조합 수가 distinct phenotypes의 수와 항상 같은 것은 아니에요. 같은 allele을 가진 locus, dominance, 환경과 gene interactions가 phenotype을 바꿀 수 있어요.'],
 ['4. 같은 chromosome의 두 loci에는 별도 가정이 필요해요','가까운 loci는 같은 chromosome segment에 있어 함께 전달되기 쉬워요. 독립 정렬 법칙을 두 loci에 적용하기 전에 linkage 가능성을 확인해요. 다른 chromosomes에 있는 loci는 일반적으로 독립 정렬과 일치해요.',
 'Crossing over는 같은 chromosome의 loci를 재조합할 수 있지만, 관측 가능한 recombination fraction은 50%를 넘는 지표로 사용하지 않아요. 먼 loci는 여러 crossing over 때문에 관측상 독립적으로 보일 수 있어요.']
 ],['2ⁿ의 뜻 설명','n=3이라면 crossover를 제외한 gamete 조합의 수와 한 번의 meiosis에서 나오는 products의 수는?','조합은 여러 meioses에 걸쳐 8가지가 가능해요. 한 번의 정상적인 meiosis에서는 네 products예요.'],[
 ['Crossing over에서 교환하는 대상은?','Homologs의 nonsister chromatids','서로 다른 세포의 nuclei','Sister chromatids만','Ribosomes','Paired homologs의 대응 구간을 교환해요.'],
 ['AB/ab에서 두 loci 사이 한 번 교환한 recombinant 조합은?','Ab와 aB','AB와 ab만','AA와 BB','A와 b만','기존 alleles의 조합이 바뀌어요.'],
 ['Independent assortment의 핵심 시점은?','Metaphase I의 pair orientation','Telophase II의 nuclear envelope 형성','G₁ 성장 중','Fertilization 뒤 mitosis','각 pair 정렬이 다른 pair와 독립적일 수 있어요.'],
 ['n=3의 2ⁿ 값은?','8','6','16','3','2×2×2예요.'],
 ['두 부모가 각 4종류 gametes를 만들면 가능한 부모 조합은?','16','8','4','32','독립적으로 골라 곱해요.'],
 ['Crossing over와 independent assortment의 차이는?','앞은 chromosome 내부 구간을, 뒤는 homologs의 조합을 바꾼다.','둘 다 DNA를 전혀 재배열하지 않는다.','둘 다 fertilization 뒤에만 일어난다.','뒤는 새 alleles를 반드시 만든다.','두 과정의 화살표가 가리키는 단위가 달라요.'],
 ['가까이 linked된 loci의 관측 예는?','Parental combinations가 더 흔하다.','모든 offspring이 반드시 같은 phenotype이다.','Recombination fraction이 100%다.','Loci 사이에서 crossover가 항상 두 번 일어난다.','가까운 loci 사이 교환이 덜 자주 관찰돼요.'],
 ['2ⁿ이 뜻하지 않는 것은?','한 번의 meiosis가 그 모든 조합을 만든다.','교차를 제외한 단순한 경우를 셀 수 있다.','서로 다른 pairs가 독립 정렬한다고 가정한다.','가능한 유형을 셀 수 있다.','가능한 유형 수와 실제 products 수는 달라요.']
 ],{
 source:apBioChapter('The Process of Meiosis','11-1-the-process-of-meiosis'),
 goal:'Crossing over, independent assortment와 random fertilization이 각각 만드는 variation을 설명한다.',
 prompt:'n=3인 부모 둘을 가정하고 crossover 없이 각 부모의 gamete 유형 수와 수정 시 부모 조합 수를 구하세요. Explain crossing over가 이 모델에 추가하는 variation과, 한 번의 meiosis에서 가능한 유형 전체를 얻는다고 볼 수 없는 이유를 쓰세요.',
 answer:'부모당 8종류(1점), 수정 조합 64(1점). Nonsister chromatids가 대응 구간을 교환(1점). 한 chromosome 안의 allele 조합이 달라짐(1점). 한 meiosis는 4 products만 만들며 orientation 조합은 여러 meioses에 걸쳐 관측됨(1점).',
 teach:'두 동전을 서로 다른 homologous pairs로 놓고 toss로 independent assortment를 보여 주세요. 동전으로는 한 chromosome 내부 crossing over를 표현하지 못하니 두 색 종이띠를 따로 교환해 보게 해요.'
 },apHeredity);

addApLesson('mendelian-genetics','Mendelian Genetics',
 'Topic 5.3. Gamete 확률부터 Punnett square, testcross, pedigree와 chi-square까지 근거를 한 단계씩 연결해요.',
 'Aa × Aa 교배의 recessive offspring 비교','Recessive offspring (%)',60,[
 ['Expectation','Aa × Aa, complete dominance라면 aa 25%를 기대해요.',[['Recessive',25]]],
 ['Small sample','8개 중 aa 3개: 37.5%.',[['Recessive',37.5]]],
 ['Larger sample','160개 중 aa 43개: 26.875%. 같은 모형에서도 관측치는 달라질 수 있어요.',[['Recessive',26.875]]]
 ],[
 ['1. Segregation이 Punnett square에 들어가는 방식','Aa parent에서 두 alleles는 homologs가 분리되며 다른 gametes에 갈 수 있어요. 정상 segregation을 가정하면 P(A)=1/2, P(a)=1/2예요. Punnett square에 각 부모가 주는 이 두 가능성을 먼저 적어요.',
 'Aa × Aa의 genotype은 AA:Aa:aa = 1:2:1이에요. Complete dominance라면 phenotype은 A_:aa = 3:1이에요. Dominant allele이라는 말은 heterozygote의 phenotype에 관한 것으로, population에서 더 흔하거나 유리하다는 의미는 아니에요.'],
 ['2. AND는 곱하고, 겹치지 않는 OR는 더하기','AaBb × AaBb에서 loci가 independently assort한다고 가정해요. P(aa 그리고 bb) = P(aa) × P(bb) = 1/16이에요. Aa를 얻는 방법은 A를 첫 부모에게서 받는 경우와 두 번째 부모에게서 받는 경우로 나뉘어 1/4 + 1/4 = 1/2예요.',
 '조건이 “dominant phenotype인 자손 중”이라면 분모가 바뀌어요. Aa × Aa에서 A_는 AA 1칸과 Aa 2칸. 이 중 Aa의 확률은 2/3이에요. 한 자손이 aa였다는 사실이 다음 독립적인 교배 결과를 보장하지 않아요.'],
 ['3. Testcross와 pedigree','Dominant phenotype 개체 A_를 aa와 교배해요. A_가 AA이면 모형상 모두 Aa예요. A_가 Aa이면 1:1을 기대해요. Recessive offspring 하나를 확인하면 Aa 근거가 되지만, 소수의 offspring이 모두 dominant라고 해서 AA를 확정할 수는 없어요.',
 '완전한 표현을 가정할 때 정상 phenotype인 부모 둘에게서 aa offspring이 나온 pedigree는 autosomal recessive와 일치하고, 부모 둘은 carriers예요. Pedigree가 작으면 일부 패턴이 겹쳐 보일 수 있어, 가설이 다음 세대에 예측하는 결과를 추가로 검토해요.'],
 ['4. Chi-square goodness-of-fit','160개 중 dominant 117, recessive 43이면 3:1 가설에서 기대값은 120, 40이에요. χ² = Σ (O−E)²/E = 9/120 + 9/40 = 0.30이에요. 미리 정해진 두 category라면 df = 2−1 = 1이에요.',
 'df=1에서 α=0.05의 기준값 3.84를 사용하면 0.30 < 3.84이므로 이 자료로 null hypothesis를 reject하지 못해요. 결과가 exact 3:1이라고 증명한 것은 아니에요. Category의 기대 빈도와 관측 독립성 등 검정 가정도 확인해요.']
 ],['Phenotype이 정해졌을 때','Aa × Aa에서 자손이 dominant phenotype이라고 알려졌어요. Aa일 확률은?','2/3이에요. 전체 네 칸 중 aa는 제외하고, 세 칸 중 Aa가 두 칸이에요.'],[
 ['Aa × Aa의 genotype ratio는?','1:2:1','3:1','9:3:3:1','1:1:1','AA, Aa, aa를 순서대로 세어요.'],
 ['Complete dominance의 Aa × Aa에서 aa 확률은?','1/4','1/2','3/4','2/3','각 부모에서 a를 받을 확률을 곱해요.'],
 ['독립 정렬 AaBb × AaBb에서 aabb 확률은?','1/16','1/4','1/8','3/16','1/4 × 1/4이에요.'],
 ['Aa × Aa에서 A_ 자손이 Aa일 조건부 확률은?','2/3','1/2','1/4','3/4','A_ 세 칸으로 분모가 바뀌어요.'],
 ['A_ × aa에서 aa offspring이 나왔다면 A_는?','Aa','AA','aa','가능성 모두 같음','A_가 a도 전달할 수 있어야 해요.'],
 ['완전 표현을 가정할 때 비발현 부모 둘과 aa offspring이 있으면 부모는?','둘 다 Aa','둘 다 AA','한쪽은 반드시 aa','한쪽만 Aa','Offspring의 a는 각 부모에서 하나씩 왔어요.'],
 ['117:43과 기대값 120:40의 χ²는?','0.30','3.84','0.075','6.0','9/120 + 9/40이에요.'],
 ['χ² = 0.30, 기준 3.84이면?','3:1 null hypothesis를 reject하지 못한다.','3:1 모형을 확정했다.','3:1 가설을 reject한다.','모든 offspring이 반드시 같은 ratio를 보인다.','관측 편차가 임계값보다 작아요.']
 ],{
 source:apBioChapter('Laws of Inheritance','12-3-laws-of-inheritance'),
 goal:'Segregation과 probability를 적용하고 유전 모형을 자료와 비교한다.',
 prompt:'Aa × Aa에서 phenotype 117 dominant, 43 recessive를 얻었어요. 3:1 모형의 expected counts를 쓰고 χ²를 Calculate 하세요. df=1, 기준값 3.84를 써서 결론을 내리세요. Dominant offspring의 Aa 확률도 구하세요.',
 answer:'기대 dominant 120(1점), recessive 40(1점). χ² = 0.30(1점). 0.30 < 3.84라 null을 reject하지 못함(1점). P(Aa | dominant) = 2/3(1점).',
 teach:'학생이 Punnett square의 네 칸을 실제 자손 네 명으로 읽으면, 네 가지 동등한 확률을 다시 적고 동전 두 개로 여러 번 반복해요. 표본에 따라 3:1에서 벗어날 수 있음을 설명하게 해요.'
 },apHeredity);

addApLesson('non-mendelian-genetics','Non-Mendelian Genetics',
 'Topic 5.4. 다른 phenotype ratio가 나올 때 dominance, linkage 또는 inheritance route 중 어떤 가정이 달라졌는지 찾어요.',
 'AB/ab × ab/ab testcross에서 parental과 recombinant 비교','Offspring (%)',100,[
 ['Independent model','독립 가정: 두 parental 유형 합 50%, 두 recombinant 유형 합 50%.',[['Parental',50],['Recombinant',50]]],
 ['Linked sample A','AB 42, ab 42, Ab 8, aB 8. Recombinant는 16%.',[['Parental',84],['Recombinant',16]]],
 ['Linked sample B','AB 47, ab 45, Ab 5, aB 3. Recombinant는 8%.',[['Parental',92],['Recombinant',8]]]
 ],[
 ['1. Heterozygote가 두 homozygotes 중간이거나 둘 다 표현할 때','Incomplete dominance의 예로 red와 white 사이에 pink heterozygote가 나타날 수 있어요. Pink × pink는 phenotype도 genotype처럼 1 red:2 pink:1 white예요.',
 'Codominance는 heterozygote에서 두 allele의 산물이 구별되어 관측되는 경우예요. ABO 예시에서 IᴬIᴮ는 A와 B antigens를 모두 보여요. Population에 multiple alleles가 있어도 diploid 개체 하나는 그 locus에서 두 allele copies를 가져요.'],
 ['2. X-linked inheritance와 pedigree','교과서 XX/XY 모델에서 son은 X chromosome을 mother에게서, Y를 father에게서 받아요. 따라서 father의 X-linked allele은 그 son에게 직접 전달되지 않아요. X-linked recessive allele은 X 한 copy를 가진 개체에서 발현될 수 있어요.',
 'XᴬXᵃ × XᴬY에서는 sons를 분모로 하면 절반이 XᵃY예요. 전체 offspring을 분모로 하고 두 sex가 같은 확률이면 1/4이 XᵃY예요. 작은 pedigree의 한 패턴으로 다른 모형을 모두 제외하지 않아요.'],
 ['3. Organelle inheritance와 gene interactions','일반적인 사람의 mitochondrial inheritance에서 mitochondrial DNA는 주로 egg를 통해 전달돼요. Mitochondrial variants가 서로 다른 비율로 섞이면(heteroplasmy) offspring의 표현 정도가 달라질 수 있어요.',
 'Epistasis에서는 한 locus의 genotype이 다른 locus의 phenotype 효과를 가릴 수 있어요. 예를 들어 pigment 생성이 막히면 어느 색을 내는지 결정하는 두 번째 locus가 달라도 pigment가 없어요.'],
 ['4. Linkage는 gamete 조합의 비율을 바꿔요','AB/ab × ab/ab에서는 tester가 ab만 주므로 자손의 유형으로 heterozygote가 준 gametes를 추론할 수 있어요. Parentals는 AB와 ab, recombinants는 Ab와 aB예요. Sample A의 recombination fraction은 (8+8)/100 = 16%예요.',
 '짧은 거리에서는 1% recombination을 약 1 map unit(cM)으로 근사해요. 여러 crossovers가 겉으로 parental 배열을 복원할 수 있어 먼 loci에서는 단순 퍼센트가 실제 map distance를 과소추정할 수 있어요.']
 ],['Pedigree에서 분모 확인','Carrier mother와 unaffected father의 교배에서 affected son의 확률을 sons만 기준으로 쓰면?','1/2이에요. 전체 offspring 기준으로 sex가 같은 확률이라면 1/4이에요.'],[
 ['Red × white에서 pink heterozygote가 나타나면?','Incomplete dominance','Independent assortment만','Codominance만','Mitochondrial inheritance','Heterozygote가 중간 phenotype이에요.'],
 ['IᴬIᴮ에서 A·B antigens가 모두 관찰되면?','Codominance','Complete dominance of A','Mendelian segregation 실패','Sex linkage','두 산물이 모두 관측돼요.'],
 ['통상적인 XX/XY 모형에서 father의 X allele을 son이 직접 받나요?','아니요, son은 father에게서 Y를 받는다.','예, 항상 X를 받는다.','절반은 father의 X만 받는다.','Son은 X가 없다.','Son의 X는 mother에게서 와요.'],
 ['AB/ab에서 recombinant gametes는?','Ab와 aB','AB와 ab','AB와 Ab','aB와 ab','처음 homolog에 있던 결합이 바뀐 조합이에요.'],
 ['Sample B의 recombinant fraction은?','8%','92%','5%','16%','(5+3)/100 × 100이에요.'],
 ['AB/ab × ab/ab에서 모든 loci가 독립이면 네 유형의 예상 비율은?','1:1:1:1','9:3:3:1','1:2:1','3:1','Tester가 ab 한 종류만 줘요.'],
 ['다른 locus의 효과가 phenotype에서 가려지는 예는?','Epistasis','Crossing over','Incomplete dominance만','Cytokinesis','Locus 간 상호작용이에요.'],
 ['인간 mitochondrial DNA inheritance의 흔한 경로는?','Egg를 통한 전달','Father의 Y에서만 전달','X chromosome 표상의 일부','Mitochondria가 없는 gamete에서만 전달','대개 egg의 mitochondria가 전달돼요.']
 ],{
 source:apBioChapter('Extensions of the Laws of Inheritance','13-1-chromosomal-theory-and-genetic-linkage'),
 goal:'Phenotype 및 testcross 자료로 non-Mendelian patterns를 비교한다.',
 prompt:'AB/ab testcross에서 AB 47, ab 45, Ab 5, aB 3이 나왔어요. Identify parentals. Calculate recombination fraction과 가까운 loci라는 가정에서 map distance. Explain 왜 testcross offspring이 heterozygote gamete를 보여주는지 쓰세요.',
 answer:'AB와 ab(1점). Ab와 aB를 합쳐 8/100(1점), 8%(1점), 약 8 cM(1점). Tester는 ab만 제공하기 때문에 offspring 유형 차이가 heterozygote의 gametes를 반영함(1점).',
 teach:'학생에게 1:2:1 phenotype 카드와 parental 과잉 testcross 카드를 주고, 각각 한 locus의 dominance 관계인지 두 loci의 linkage인지 질문해요. 같은 “예상과 다른 비율”이라도 어느 가정이 달라지는지 말하게 해요.'
 },apHeredity);

addApLesson('environmental-phenotype','Environmental Effects on Phenotype',
 'Topic 5.5. Genotype을 고정했을 때 환경이 phenotype을 어떻게 바꾸고, 어떤 자료에서 gene–environment interaction을 볼 수 있는지 배워요.',
 '같은 두 plant genotypes를 서로 다른 환경에서 비교','Mean leaf area (cm²)',40,[
 ['Low light','Genotype A 10, B 12 cm².',[['A',10],['B',12]]],
 ['Medium light','Genotype A 19, B 18 cm².',[['A',19],['B',18]]],
 ['High light','Genotype A 32, B 22 cm². Low → high 증가량은 A +22, B +10.',[['A',32],['B',22]]]
 ],[
 ['1. Genotype과 phenotype은 같은 말이 아니에요','Genotype은 개체가 갖는 genetic variants를 나타내고 phenotype은 관측 가능한 성질이에요. 같은 genotype도 light, temperature나 nutrient availability에 따라 다른 phenotype을 보일 수 있어요.',
 'Phenotypic plasticity는 한 genotype이 환경에 따라 다른 phenotype을 만드는 성질이에요. 환경이 변할 때 발달 속도, enzyme activity나 expression이 달라질 수 있어요. 곧바로 DNA sequence가 바뀌었다는 결론을 내리지 않아요.'],
 ['2. Reaction norm과 두 종류의 비교','Reaction norm은 한 genotype의 phenotype을 여러 환경에서 기록한 관계예요. x축에 환경, y축에 phenotype을 놓고 A와 B의 선을 따로 그려요. 같은 선 안에서 환경 효과를, 같은 x 값에서 genotypes의 차이를 읽어요.',
 'Low에서 high로 A는 10 → 32, B는 12 → 22예요. 증가량이 각각 22와 10으로 다르고 환경에 따라 어느 genotype의 평균이 더 큰지도 달라요. 이 모형은 genotype의 효과가 환경에 따라 달라질 수 있음을 보여줘요.'],
 ['3. 가능한 예와 그 한계','어떤 식물의 leaf size는 빛 조건에 따라 달라질 수 있어요. 어떤 동물에서는 온도에 민감한 enzyme 때문에 몸의 부위별 pigment가 다르게 보일 수 있어요.',
 '환경에 따라 phenotype이 바뀌는 방향은 종과 trait마다 달라요. 어떤 환경에서 leaf area가 커졌다고 해서 그 조건이 모든 plants에 좋다거나 reproduction까지 늘었다고 가정하지 않아요.'],
 ['4. 요인 두 개를 분리할 실험','A와 B 각각을 low 및 high 조건에 나눠, 토양·물·발달 단계·측정 시각을 맞춰요. 여러 독립 plants를 쓰고 위치를 무작위 배정하면 위치에 따른 온도나 습도 차이가 한 조건에 몰리는 것을 줄일 수 있어요.',
 'A는 low에서만, B는 high에서만 기르면 genotype과 환경이 한꺼번에 바뀌어요. 모든 genotype × environment 조합에 관측이 있어야 어느 요인이 효과를 내는지, 그 효과가 다른 요인에 따라 달라지는지 구분할 수 있어요.']
 ],['두 선이 평행하다면?','두 genotype 모두 빛에 따라 면적이 10 cm²씩 커지고 차이도 일정해요. 이 그림에서 어떤 효과를 읽을 수 있나요?','환경 효과와 genotype 차이는 관찰돼요. 두 환경 사이 변화량이 같으므로 이 모형에서는 interaction의 증거가 없어요.'],[
 ['같은 genotype에서 환경에 따라 phenotype이 변하는 현상은?','Phenotypic plasticity','Nondisjunction','Crossing over','Codominance만','Trait가 환경에 따라 달라질 수 있어요.'],
 ['Reaction norm의 일반적인 x축은?','Environment','Phenotype','Chromosome 수','Time이 반드시 유일함','환경의 조건 또는 수준을 x축에 둬요.'],
 ['A의 low → high leaf area 증가는?','22 cm²','10 cm²','32 cm²','12 cm²','32−10 = 22예요.'],
 ['A와 B의 증가량 차이는?','12 cm²','22 cm²','10 cm²','32 cm²','(32−10)−(22−12) = 12예요.'],
 ['Interaction의 증거와 일치하는 것은?','환경에 따라 두 genotypes의 변화량이 다르다.','두 선이 항상 정확히 평행하다.','두 line을 한 환경에서만 조사했다.','모든 genotypes의 phenotype이 동일하다.','한 요인의 효과가 다른 요인에 따라 달라져요.'],
 ['A는 low, B는 high에서만 키우면 문제는?','Genotype과 환경이 confounded 된다.','두 요인을 완전히 분리할 수 있다.','모든 데이터에서 p-value가 0이 된다.','Crossing over를 관측할 수 있다.','두 요인이 동시에 바뀌어요.'],
 ['한 genotype의 phenotype이 변할 때 직접 결론 낼 수 있는 것은?','관측한 성질이 달라졌다.','DNA sequence가 반드시 바뀌었다.','변화가 다음 세대에 항상 유전된다.','모든 genotypes가 같은 방향으로 변한다.','Phenotype 관측과 sequence 증거는 별개예요.'],
 ['독립적인 관측을 늘리는 방법은?','조건마다 여러 개의 식물을 재배하고 측정한다.','한 잎을 여러 번 재서 서로 다른 식물로 센다.','가장 큰 개체만 기록한다.','한 쪽 조건에만 여러 개체를 둔다.','같은 식물 반복 측정과 독립 생물학적 반복을 구분해요.']
 ],{
 source:apBioChapter('Characteristics and Traits','12-2-characteristics-and-traits'),
 goal:'Reaction norm을 통해 환경 효과와 genotype-by-environment interaction을 설명한다.',
 prompt:'A는 low 10, high 32 cm²이고 B는 low 12, high 22 cm²예요. Calculate 두 genotype의 증가량. Explain 어떤 패턴이 interaction의 근거인지 쓰세요. Propose 두 요인을 분리하는 조건 배치를 제시하세요.',
 answer:'A +22 cm²(1점), B +10 cm²(1점). 같은 환경 변화에 증가량이 다름(1점). A와 B를 각각 low 및 high에 배정(1점). 물, 발달 단계 같은 조건을 맞추고 독립 반복을 포함(1점).',
 teach:'A와 B 선을 먼저 같은 색으로 그리게 한 다음 label을 붙이세요. “A가 더 크다”라는 말을 들으면 “어느 환경에서?”라고 되물어 genotype의 효과에 조건을 붙이도록 연습해요.'
 },apHeredity);

addApLesson('chromosomal-inheritance','Chromosomal Inheritance',
 'Topic 5.6. Allele이 chromosome에 있다는 모형으로 segregation, linkage와 nondisjunction 예측을 연결해요.',
 'Chromosome 하나를 추적한 meiosis product 모형','Products (out of 4)',5,[
 ['Normal meiosis','네 products 모두 n.',[['n−1',0],['n',4],['n+1',0]]],
 ['Meiosis I error','Homologs가 분리되지 않아 n−1 두 개, n+1 두 개.',[['n−1',2],['n',0],['n+1',2]]],
 ['Meiosis II error','한 daughter cell에서만 오류: n−1 1개, n 2개, n+1 1개.',[['n−1',1],['n',2],['n+1',1]]]
 ],[
 ['1. Mendel의 법칙을 물리적 그림으로','Chromosomal theory of inheritance는 genes가 chromosomes에 있으며 meiosis에서 이들이 이동하면서 alleles도 함께 전달된다는 설명이에요. Aa의 A와 a를 homologous pair의 같은 locus에 놓으면 homologs가 갈라질 때 segregation이 보입니다.',
 '서로 다른 chromosome pairs가 독립적으로 정렬하면 독립 정렬을 설명할 수 있어요. 같은 chromosome에 있는 loci는 같이 이동하는 경향이 있고, recombination으로 예외가 생겨요.'],
 ['2. Linkage 자료로 상대적 거리 추론','세 loci P, Q, R 사이에 P–Q 6%, Q–R 11%, P–R 17%의 recombination이 관측됐다고 가정해요. 짧은 거리 근사에서 6 + 11 = 17이므로 Q를 가운데 둔 P–Q–R 순서와 일치해요.',
 '반대로 R–Q–P도 같은 map이에요. Linkage map의 간격은 recombination 기반이고 physical base-pair 거리는 달라질 수 있어요. 먼 구간은 multiple crossovers 때문에 퍼센트를 단순히 더해 정확한 물리적 거리를 얻기 어려워요.'],
 ['3. Nondisjunction과 aneuploidy','정상 n gamete와 n+1 gamete가 만나면 zygote는 2n+1이에요. 특정 chromosome이 세 copies인 경우 trisomy라고 해요. n−1 gamete와 정상 gamete의 조합은 2n−1로 특정 chromosome의 monosomy에 해당해요.',
 'Aneuploidy는 개별 chromosome 수의 변화예요. Polyploidy는 chromosome sets가 통째로 추가되는 현상이에요. Karyotype의 이상을 볼 때 세트 전체가 추가됐는지, 특정 chromosome만 추가됐는지 구분해요.'],
 ['4. 증거가 설명할 수 있는 범위','한 homologous pair만 오류를 보이는 모형에서 네 products에 정상 n이 하나도 없다면 meiosis I nondisjunction과 일치해요. 정상 n 둘과 n+1·n−1 하나씩이면 한 meiosis II cell의 오류와 일치해요.',
 'Zygote 하나에서 trisomy만 확인하면 언제 오류가 발생했는지 그 정보만으로 확정하기 어려워요. 부모로부터 온 chromosome의 표지나 세포 집단에서의 분포처럼 가설마다 다른 결과를 예측하는 추가 증거가 필요해요.']
 ],['지도와 수를 따로 읽기','P–Q 6, Q–R 11, P–R 17이면 가운데 locus는?','Q예요. P–Q–R과 R–Q–P는 같은 상대 순서예요.'],[
 ['Segregation의 chromosome 근거가 되는 것은?','Homologs가 서로 다른 products로 분리된다.','모든 alleles가 한 gamete로 간다.','S phase에서 chromosome sets가 두 배가 된다.','Fertilization에서 homologs가 소실된다.','Allele을 가진 homolog의 이동을 그려요.'],
 ['가까운 linked loci가 같이 전달되는 설명은?','같은 chromosome 구간에 위치한다.','항상 다른 chromosome에 있다.','DNA가 복제되지 않는다.','같은 phenotype이면 모두 linked이다.','두 loci 사이 crossover가 없으면 조합이 유지돼요.'],
 ['P–Q 6, Q–R 11, P–R 17의 가운데 locus는?','Q','P','R','모두 같음','가장 긴 interval을 두 짧은 interval로 나눠요.'],
 ['Meiosis I 오류 모형에서 정상 n products는?','0개','1개','2개','4개','한 pair의 두 homologs가 함께 이동했어요.'],
 ['Meiosis II 한 cell 오류에서 n−1 products는?','1개','0개','2개','4개','다른 cell의 두 products는 정상이에요.'],
 ['n+1 gamete와 정상 n이 만나면?','2n+1','3n','2n−1','n+1','특정 chromosome 하나가 추가돼요.'],
 ['Polyploidy의 예는?','전체 chromosome set이 추가돼 3n이 된다.','특정 chromosome 하나만 더 있어 2n+1이다.','S phase에서 DNA만 복제된다.','한 locus의 한 allele이 달라진다.','세트 단위 변화예요.'],
 ['Zygote 하나의 trisomy에서 직접 결론 내릴 수 있는 것은?','특정 chromosome이 세 copies이다.','반드시 meiosis I에서 같은 방식으로 발생했다.','반드시 meiosis II에서만 발생했다.','모든 chromosomes가 세 copies이다.','오류의 시점에는 별도 증거가 필요해요.']
 ],{
 source:apBioChapter('Chromosomal Theory and Genetic Linkage','13-1-chromosomal-theory-and-genetic-linkage'),
 goal:'Chromosome 분리와 linkage, chromosome 수 변화의 예측을 연결한다.',
 prompt:'한 pair의 오류 뒤 네 products가 n−1, n, n, n+1이에요. Identify 일치하는 단계와 정상 product가 두 개인 이유. Predict n+1 product의 수정 결과. P–Q 6, Q–R 11, P–R 17%로 locus 순서를 추론하세요.',
 answer:'Meiosis II의 한 cell에서 오류(1점). 다른 meiosis II cell이 정상 분리해 n 둘 생성(1점). 정상 n과 수정하면 2n+1 또는 trisomy(1점). P–Q–R 또는 역순(1점). 짧은 거리 근사에서 6+11=17로 Q를 가운데 둔다는 이유(1점).',
 teach:'염색체 세트를 종이묶음으로 그리고 “묶음 하나 추가”와 “낱장 하나 추가”를 보여 주세요. 학생에게 3n과 2n+1을 각 그림에 붙이고, meiosis 오류 뒤 수정으로 어떤 그림이 되는지 설명하게 해요.'
 },apHeredity);

document.addEventListener('DOMContentLoaded', () => {
  if (lesson.theme !== 'chromosomal-inheritance') return;
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const heading = document.createElement('h3');
  heading.textContent = 'Unit 5 종합 FRQ · 9 points';
  const question = document.createElement('p');
  question.textContent = '가상 plant testcross AB/ab × ab/ab의 offspring 200개를 조사했어요. AB 83, ab 77, Ab 22, aB 18이에요. (a) 네 유형의 count를 bar graph로 그리세요. (b) Parental과 recombinant 유형을 지정하고 recombination fraction을 구하세요. (c) 독립 정렬 가설의 기대 count를 쓰고 χ²를 계산해 α=0.05에서 기준값 7.815(df=3)와 비교하세요. (d) 결과를 chromosome 위치와 crossing over에 연결해 설명하세요.';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '종합 FRQ 답안과 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = '(a) x축 offspring type, y축 count와 0부터 시작하는 일관된 눈금(1점). 막대 높이 83, 77, 22, 18 정확히 표시(1점). (b) Parental AB·ab와 recombinant Ab·aB(1점). (22+18)/200 = 20%(1점). (c) 각 50 기대(1점). χ² = (33²+27²+28²+32²)/50 = 72.52(1점). 72.52 > 7.815로 독립 정렬 가설 reject(1점). (d) Parental 과잉은 같은 chromosome에서 함께 전달되는 linkage와 일치(1점). Homologous nonsister chromatids의 crossover가 일부 recombinant 유형을 생성할 수 있음(1점).';
  details.append(summary, answer);
  panel.append(heading, question, details);
  document.getElementById('worksheet').append(panel);
});

const apExpression = { id:'ap-expression', title:'Unit 6 · Gene Expression and Regulation', lessons:[] };
apUnits.push(apExpression);

addApLesson('dna-rna-structure','DNA and RNA Structure',
 'Topic 6.1. Nucleic acid의 구조를 복습한 뒤, 방향과 염기 짝을 표시해 DNA와 여러 RNA의 기능을 설명해요.',
 '가상 duplexes의 base composition','Base composition (%)',55,[
 ['Duplex A','A 30%, T 30%, G 20%, C 20%. GC content 40%.',[['A',30],['T',30],['G',20],['C',20]]],
 ['Duplex B','A 20%, T 20%, G 30%, C 30%. GC content 60%.',[['A',20],['T',20],['G',30],['C',30]]],
 ['Duplex C','A 15%, T 15%, G 35%, C 35%. GC content 70%.',[['A',15],['T',15],['G',35],['C',35]]]
 ],[
 ['1. Nucleotide의 세 부분과 방향','Nucleotide에는 sugar, phosphate, nitrogenous base가 있어요. DNA에는 deoxyribose, RNA에는 ribose가 들어갑니다. RNA sugar에는 2′ carbon에 hydroxyl group이 있고, DNA sugar에서는 그 위치에 hydrogen이 있어요.',
 'Phosphodiester bonds가 한 nucleotide의 3′ 위치와 다음 nucleotide의 5′ phosphate 쪽을 이어 strand의 backbone을 만들어요. 5′와 3′은 글자를 어느 쪽부터 읽느냐의 약속에 그치지 않고 sugar의 실제 carbon 위치를 나타내요.'],
 ['2. Antiparallel과 complementary를 분리해요','DNA duplex의 두 strands에 방향을 표시하면 하나가 왼쪽에서 오른쪽으로 5′ → 3′일 때 맞은편은 같은 시선에서 3′ → 5′예요. A–T와 G–C는 서로 마주 보는 염기 짝이에요.',
 '예를 들어 5′–ACGTTA–3′의 맞은편은 3′–TGCAAT–5′예요. 맞은편을 자기 5′부터 쓰라는 문제라면 5′–TAACGT–3′로 순서를 뒤집어요. 보완 염기로 먼저 바꾸고, 요구한 방향에 맞게 읽어요.'],
 ['3. DNA와 RNA에 적힌 정보','DNA의 base order는 정보 저장에 쓰여요. 많은 RNA는 한 strand지만, 같은 strand 내부에서 complementary bases가 만나 folding을 할 수 있어요. 일반적인 RNA에는 thymine 대신 uracil이 들어가요.',
 'mRNA는 protein synthesis에서 codons를 제공하고, tRNA는 anticodon으로 codon을 인식해 amino acid를 제공하며, rRNA는 ribosome 구조와 peptide bond 형성에 기여해요. RNA가 항상 단순히 DNA 복사본의 역할만 하는 것은 아니에요.'],
 ['4. 비율로 알 수 있는 것','일반적인 완전한 double-stranded DNA에서 전체 A와 T, G와 C의 수는 각각 같아요. G가 35%라면 C도 35%이고 남은 30%를 A와 T가 나눠 각각 15%예요.',
 '이 짝수 관계는 양쪽 strands를 함께 센 결과예요. 한 strand만 고르면 A와 T가 같은 비율일 필요는 없어요. GC content가 같아도 sequence order는 여러 가지일 수 있어요.'],
 ['5. Structure에서 기능으로','Complementary pairing이 있으면 각 strand가 새로운 strand의 template으로 쓰일 수 있어요. Strand를 분리할 때는 두 strands 사이 상호작용을 바꾸고, strand 안의 phosphodiester backbone은 유지될 수 있어요.',
 'GC content, 길이, 배열과 용액 조건은 duplex 안정성에 영향을 줄 수 있어요. GC 비율만 비교하려면 길이와 조건이 비슷해야 해요. Backbone의 covalent bond와 paired bases 사이의 hydrogen bonding을 다른 선으로 그려요.']
 ],['맞은편 strand 읽기','5′–ACGTTA–3′를 줬을 때 complementary strand를 5′에서 쓸 경우 어떻게 적나요?','5′–TAACGT–3′예요. Pairing부터 한 후 맞은편의 5′ 쪽이 어디인지 확인해요.'],[
 ['RNA sugar에 있고 DNA sugar에서 해당 위치에 없는 것은?','2′ hydroxyl group','5′ carbon','3′ carbon','Sugar 자체','Ribose와 deoxyribose의 구조 차이예요.'],
 ['같은 strand의 nucleotides를 잇는 결합은?','Phosphodiester bond','Hydrogen bond만','Peptide bond','Glycosidic bond만','Covalent backbone을 이뤄요.'],
 ['Antiparallel 구조의 뜻은?','맞은편 strand의 5′→3′ 방향이 반대다.','두 strands를 같은 방향으로 읽는다.','염기 짝이 없다.','각 strand에 backbone이 두 개씩 있다.','두 방향을 같은 종이에서 비교해요.'],
 ['5′–ACGTTA–3′의 reverse complement는?','5′–TAACGT–3′','5′–TGCAAT–3′','5′–ACGTTA–3′','5′–ATTGCA–3′','Pairing과 방향을 모두 바꿔야 해요.'],
 ['완전한 duplex에서 G가 35%라면 T는?','15%','35%','30%','65%','G+C가 70%, 남은 30%의 절반을 T가 차지해요.'],
 ['rRNA의 대표 기능은?','Ribosome 구조와 catalysis에 기여한다.','Amino acid를 직접 운반하는 모든 molecules다.','DNA의 모든 gene을 저장한다.','Membrane lipid를 구성한다.','tRNA와 mRNA의 역할을 구분해요.'],
 ['같은 GC content에서 알 수 없는 것은?','정확한 nucleotide order','G+C의 합','Duplex의 두 strands가 complementary라는 모형','A+T의 합','비율과 sequence 정보는 달라요.'],
 ['두 strands의 분리에서 유지될 수 있는 것은?','각 strand의 phosphodiester backbone','모든 interstrand hydrogen bonds','두 strands의 pairing 상태','두 strand 사이 거리','Covalent backbone을 끊는 것과 pairing 해제를 구분해요.']
 ],{
 source:apBioChapter('DNA Structure and Sequencing','14-2-dna-structure-and-sequencing'),
 goal:'Nucleic acid 구조를 방향, 상보성, molecular function과 연결한다.',
 prompt:'Duplex에서 G가 35%예요. C와 A의 비율을 계산하세요. 5′–ACGTTA–3′의 complementary strand를 자신의 5′부터 쓰세요. Explain antiparallel과 DNA strand separation에서 유지되는 결합을 각각 설명하세요.',
 answer:'C 35%(1점), A 15%(1점). 5′–TAACGT–3′(1점). 두 strands가 반대 5′→3′ 방향(1점). Paired bases 사이 상호작용이 풀려도 각 strand의 phosphodiester backbone은 유지 가능(1점).',
 teach:'종이띠 두 개에 5′와 3′을 표시하고 두 띠의 방향을 반대로 붙여요. 학생이 맞은편 sequence를 왼쪽부터 그대로 읽으면 그 왼쪽이 5′인지 먼저 확인하게 해요.'
 },apExpression);

addApLesson('dna-replication','DNA Replication',
 'Topic 6.2. Replication fork 한 장에 template 방향, leading·lagging strand, 그리고 replication의 증거를 표시해요.',
 '가상 density experiment에서 DNA band 비율','DNA molecules (%)',100,[
 ['Before transfer','Heavy medium에서 준비된 DNA는 heavy band 100%.',[['Heavy',100],['Hybrid',0],['Light',0]]],
 ['One round afterward','Light medium으로 옮겨 한 번 복제하면 hybrid 100%.',[['Heavy',0],['Hybrid',100],['Light',0]]],
 ['Two rounds afterward','두 번 복제하면 hybrid 50%, light 50%.',[['Heavy',0],['Hybrid',50],['Light',50]]]
 ],[
 ['1. Semiconservative라는 말의 뜻','DNA duplex의 두 parental strands가 분리되고 각 strand가 complementary daughter strand의 template이 돼요. 복제 직후 두 duplexes에는 각각 old strand 한 개와 new strand 한 개가 있어요.',
 'Conservative model이라면 원래 두 strands가 한 duplex에 함께 남을 거예요. Dispersive model이라면 각 strand 내부에 old·new segments가 섞인다고 예측해요. 어떤 density 자료가 각 모형과 일치하는지 비교해요.'],
 ['2. Origin과 fork에서 역할 나누기','Replication은 origin에서 시작해 복제되는 영역이 확장돼요. Helicase가 두 strands를 벌리고, topoisomerase는 fork 앞쪽 DNA의 twisting stress를 낮춰요. Single-strand binding proteins는 분리된 strands를 안정화해요.',
 'Primase가 primer를 만들면 DNA polymerase가 새 strand의 3′ 끝에 nucleotides를 추가할 수 있어요. 따라서 template을 읽는 방향은 3′ → 5′, 새 DNA를 합성하는 방향은 5′ → 3′입니다.'],
 ['3. Leading과 lagging은 합성 방향이 같아요','Leading strand는 한 fork의 진행 방향을 따라 연속적으로 만들어질 수 있어요. 반대쪽 template에서는 새 DNA가 fork 진행과 반대쪽으로 합성되어, fork가 더 열릴 때마다 새 primer가 필요해요.',
 'Lagging strand의 짧은 DNA 조각을 Okazaki fragments라고 해요. Primer가 제거되고 DNA로 채워진 후 ligase가 backbone의 nick을 연결해요. Ligase가 base를 읽거나 새 nucleotide를 한 줄씩 고르는 역할은 아니에요.'],
 ['4. 복제 오류를 줄이는 과정','DNA polymerase 중 일부는 새로 추가한 염기가 잘못 짝지어진 경우 제거하는 proofreading 기능을 갖고 있어요. 복제 후에도 mismatch repair가 일부 오류를 바로잡을 수 있어요.',
 'Repair가 모든 변화를 없애지는 않아요. 복제 뒤 남아 안정적으로 전달되는 sequence change와, 일시적인 손상 또는 mismatch를 구분해요.'],
 ['5. Density band로 모델 고르기','처음 heavy DNA를 light 조건에 두고 한 번 복제하면 모든 duplex가 old heavy + new light예요. 한 band가 중간 밀도에서 나타나는 것은 conservative model의 heavy·light 두 band 예측과 달라요.',
 '두 번째 복제에서는 hybrid 50%, light 50%예요. 두 band의 분리는 매 세대 모든 strand에 old·new DNA가 고르게 섞인다는 단순한 dispersive 예측과 달라요. 세 번째 복제에서는 hybrid 25%, light 75%를 예상해요.']
 ],['세 번째 generation','Heavy medium을 다시 공급하지 않으면 세 번째 복제 뒤 hybrid 비율은?','25%예요. 두 original heavy strands의 수는 유지되고 전체 molecules 수는 한 번 더 두 배가 돼요.'],[
 ['Semiconservative DNA replication의 첫 결과는?','각 duplex에 old strand 하나와 new strand 하나','한 duplex는 old 두 개, 다른 하나는 new 두 개','모든 strand가 old만 포함','새 strands가 생기지 않는다.','Old strands가 서로 다른 templates가 돼요.'],
 ['Helicase의 작용은?','두 template strands를 분리한다.','Okazaki fragments의 nick을 최종 연결한다.','mRNA codon을 읽는다.','Amino acid를 합성한다.','Fork에서 base pairing을 풀어요.'],
 ['DNA polymerase는 어디에 nucleotide를 추가하나요?','새 strand의 3′ 끝','새 strand의 5′ 끝','Template 중간의 임의 위치','Ribosome의 P site','합성 방향은 5′→3′이에요.'],
 ['Lagging strand가 필요한 이유는?','Template 방향과 5′→3′ 합성 제한 때문에 짧게 반복 합성한다.','DNA polymerase가 한쪽에서는 3′→5′로 합성한다.','Lagging strand는 RNA로만 완성된다.','두 template의 방향이 같다.','Fork 이동 방향과 합성 방향을 구분해요.'],
 ['Primer 뒤 backbone의 nick을 연결하는 것은?','DNA ligase','Helicase','Primase','tRNA','Ligase가 조각 사이 covalent 연결을 완성해요.'],
 ['한 번 복제 후 hybrid band 하나가 직접 배제하는 단순 모형은?','Conservative','Semiconservative','둘 다 가설이 아님','아무것도 배제할 수 없음','Conservative는 heavy와 light의 분리된 두 band를 예측해요.'],
 ['두 번째 복제 후 light-only DNA 비율은?','50%','25%','75%','100%','Hybrid의 light strand를 복제하면 light-only duplex가 생겨요.'],
 ['Proofreading과 관련된 설명은?','새 strand의 잘못 짝지어진 nucleotide를 제거할 수 있다.','모든 mutations를 영구히 막는다.','Ribosome이 proofreading으로 DNA를 연결한다.','Old templates가 항상 제거된다.','일부 enzymes가 복제 정확도를 높여요.']
 ],{
 source:apBioChapter('Basics of DNA Replication','14-3-basics-of-dna-replication'),
 goal:'Replication의 방향 제약과 semiconservative 증거를 설명한다.',
 prompt:'Heavy에서 light로 전환한 뒤 첫 복제와 두 번째 복제의 band를 각각 예측하세요. Explain 첫 복제 결과가 conservative 모형과 다른 이유와, lagging strand가 조각으로 합성되는 이유를 쓰세요.',
 answer:'첫 회 hybrid 100%(1점). 두 회 hybrid 50%와 light 50%(1점). Conservative 모형이라면 첫 회에 heavy와 light가 분리(1점). DNA polymerase는 5′→3′로만 새 strand를 합성(1점). 반대 template에서 fork가 열리는 방향에 맞춰 반복해서 새 primer로 fragments를 시작(1점).',
 teach:'두 가지 색으로 parental과 newly synthesized DNA를 표시하고 첫 번, 두 번째 복제를 학생이 그리게 해요. 왜 old 색이 달라지지 않는데 hybrid의 비율이 줄었는지 전체 duplex 수를 세어 답하게 해요.'
 },apExpression);

addApLesson('transcription-rna-processing','Transcription and RNA Processing',
 'Topic 6.3. Template, coding strand, pre-mRNA와 mature mRNA를 차례로 연결하고 RNA processing 자료를 읽어요.',
 '가상 eukaryotic transcript 유형 비교','RNA molecules (model units)',100,[
 ['Early','Pre-mRNA 82, mature mRNA 12.',[['Pre-mRNA',82],['Mature mRNA',12]]],
 ['Later','Pre-mRNA 21, mature mRNA 67.',[['Pre-mRNA',21],['Mature mRNA',67]]],
 ['Splicing reduced','같은 later 시점: pre-mRNA 73, mature mRNA 18.',[['Pre-mRNA',73],['Mature mRNA',18]]]
 ],[
 ['1. Replication과 transcription의 질문이 달라요','Replication은 genome의 DNA를 복사해 새로운 DNA를 만들어요. Transcription은 선택된 DNA 구간의 정보를 RNA에 복사해요. RNA polymerase는 해당 gene에 지정된 template strand를 사용해 5′→3′로 RNA를 합성합니다.',
 '같은 duplex에서 gene에 따라 template으로 사용되는 strand가 다를 수 있어요. “왼쪽에 5′이 보이는 strand가 항상 template” 같은 규칙을 쓰지 말고, promoter 방향과 문제에서 표시한 template을 확인해요.'],
 ['2. Template과 coding strand 읽기','Template이 3′–TAC GGA ACT–5′이면 이에 상보적인 RNA는 5′–AUG CCU UGA–3′예요. 같은 구간의 coding strand는 5′–ATG CCT TGA–3′예요. 이 간단한 모형에서는 RNA와 coding strand의 방향과 base 순서가 같고 RNA의 U가 DNA의 T에 대응해요.',
 'Transcription은 promoter 주변에서 시작할 준비를 하고, elongation에서 RNA를 늘리고, termination 신호에 따라 진행이 끝나요. Promoter는 transcription을 시작하는 조절 DNA이며, translation의 start codon은 mRNA에서 ribosome이 읽는 신호예요.'],
 ['3. Pre-mRNA에서 mature mRNA로','많은 eukaryotic pre-mRNAs는 5′ cap과 3′ poly(A) tail을 얻어요. 이 변화는 RNA stability, nucleus에서의 export, translation initiation 등에 기여할 수 있어요.',
 'Splicing에서는 introns가 제거되고 exons가 이어져요. Exon은 mature RNA에 남는 구간이라는 뜻이에요. 일부 exon의 untranslated regions(UTRs)는 mRNA에 남아도 protein을 만드는 codons로 번역되지 않아요.'],
 ['4. Alternative splicing과 표현의 다양성','하나의 pre-mRNA에서 exon 선택이 달라지면 서로 다른 mature RNA isoforms가 만들어질 수 있어요. 예를 들어 exon 1–2–3과 exon 1–3은 서로 다른 junction을 갖습니다.',
 'RNA isoforms가 달라지면 amino acid sequence가 달라질 수도 있고, 변화가 UTR에만 있을 수도 있어요. 서로 다른 splice products가 보인다는 사실만으로 변경된 protein의 기능을 직접 증명한 것은 아니에요.'],
 ['5. 자료에서 어느 단계가 달라졌을까?','Later의 mature mRNA는 67, splicing reduced에서는 18이에요. 반대로 pre-mRNA는 21에서 73으로 높아요. Pre-mRNA가 남고 mature mRNA가 줄어드는 패턴은 processing이 느려졌다는 설명과 일치해요.',
 'Mature mRNA가 쉽게 분해되는 변화도 낮은 mature RNA를 만들 수 있어요. 단계별 RNA의 시간 변화와 exon junction을 조사하면 synthesis, processing 및 turnover의 설명을 구분하는 데 도움이 돼요.']
 ],['UTR은 intron일까요?','Mature mRNA에 남았는데 protein이 되지 않는 구간이 있어요. 자동으로 intron이라고 부를 수 있나요?','아니요. UTR은 mature RNA에 남는 untranslated region이고, 일반적인 splicing에서 제거되는 intron과 역할이 달라요.'],[
 ['Transcription의 직접적인 product는?','RNA','DNA duplex','Polypeptide','Phospholipid','DNA 정보로 RNA를 합성해요.'],
 ['RNA polymerase가 새 RNA를 합성하는 방향은?','5′→3′','3′→5′','두 방향이 무작위','방향이 없다.','RNA의 3′ 끝이 늘어나요.'],
 ['Template 3′–TAC–5′의 RNA는?','5′–AUG–3′','5′–UAC–3′','5′–ATG–3′','5′–GUA–3′','Template과 상보적이고 RNA에는 U가 있어요.'],
 ['시작 부위를 구분한 설명은?','Promoter는 transcription, start codon은 translation과 관련된다.','Promoter와 start codon은 항상 같은 분자와 같은 위치다.','Start codon은 DNA 복제를 시작한다.','Promoter에서 peptide bond를 만든다.','두 과정의 신호를 나눠 표시해요.'],
 ['Splicing 때 일반적으로 제거되는 것은?','Introns','모든 exons','모든 UTRs','5′ cap만','Exons가 이어져요.'],
 ['Exon의 일부가 protein으로 번역되지 않는 예는?','UTR','DNA ligase','Helicase','Phosphate group','Exon은 RNA에 남는 구간이라 coding과 동일 범위가 아니에요.'],
 ['Later와 splicing reduced의 mature mRNA 차이는?','49 units','55 units','67 units','18 units','67−18 = 49예요.'],
 ['Alternative splicing의 직접 결과는?','같은 pre-mRNA에서 다른 mature RNA isoforms 가능','원래 DNA sequence가 반드시 변경','모든 RNA가 같은 길이','모든 proteins가 같은 기능','Exon 조합을 바꿀 수 있어요.']
 ],{
 source:apBioChapter('RNA Processing in Eukaryotes','15-4-rna-processing-in-eukaryotes'),
 goal:'Template 방향을 적용해 RNA를 읽고 processing과 RNA 양의 관계를 해석한다.',
 prompt:'3′–TAC GGA ACT–5′ template으로부터 RNA를 쓰세요. Splicing reduced에서 mature RNA의 감소량을 구하고 pre-mRNA 변화와 함께 해석하세요. Alternative splicing이 같은 DNA에서 다른 RNA를 만들 수 있는 이유를 설명하세요.',
 answer:'5′–AUG CCU UGA–3′(1점). 49 units 감소(1점). Pre-mRNA가 21 → 73으로 증가(1점). Pre-mRNA에서 mature mRNA로의 처리 감소와 일치(1점). Exon 포함·제외가 달라져 서로 다른 isoforms 가능(1점).',
 teach:'Exon에는 색 칠한 종이를, intron에는 무채색 종이를 붙여요. 학생이 서열을 복사한 뒤 두 종류로 접어서 splicing을 보여 주고, 원래 DNA 카드가 달라졌는지 확인하게 해요.'
 },apExpression);

addApLesson('translation','Translation',
 'Topic 6.4. mRNA의 reading frame에서 출발해 tRNA와 ribosome이 polypeptide를 만드는 과정을 설명해요.',
 '같은 mRNA 양에서 가상 translation 결과 비교','Relative amount (model units)',100,[
 ['Reference','mRNA 76, full-length protein 69.',[['mRNA',76],['Full-length protein',69]]],
 ['Early stop','mRNA 75, full-length protein 4. 이 모형은 RNA 양을 비슷하게 유지했어요.',[['mRNA',75],['Full-length protein',4]]],
 ['Reduced initiation','mRNA 77, full-length protein 22. 시작 빈도가 낮은 모형이에요.',[['mRNA',77],['Full-length protein',22]]]
 ],[
 ['1. Codon은 어느 sequence에서 읽나요?','Codon은 mRNA의 연속된 세 nucleotides예요. Ribosome은 mRNA를 5′→3′로 읽고 polypeptide는 N-terminus에서 C-terminus 쪽으로 길어져요. 일반적인 교과서 예에서 AUG가 시작을 정하고 methionine을 지정해요.',
 '어떤 위치를 start로 잡느냐가 reading frame을 정해요. 5′–AUG CCU UGA–3′의 단순한 예는 Met–Pro 후 stop이에요. UGA, UAA, UAG는 일반적인 stop codons이며 amino acid로 세지 않아요.'],
 ['2. tRNA는 codon과 amino acid를 연결해요','Aminoacyl-tRNA synthetases는 적절한 tRNA에 amino acid를 붙여요. tRNA의 anticodon은 mRNA codon과 complementary이고 antiparallel하게 결합할 수 있어요.',
 '일부 codons는 같은 amino acid를 지정해 genetic code가 degenerate하다고 해요. 한 amino acid에 여러 codons가 대응할 수 있어도 주어진 일반 codon이 무작위로 여러 amino acids를 지정하는 것은 아니에요.'],
 ['3. Initiation → elongation → termination','Initiation에서 ribosomal subunits, mRNA와 initiator tRNA가 start 주변에 모여요. Elongation에서는 새 aminoacyl-tRNA가 A site로 들어오고, P site의 tRNA가 들고 있던 chain이 새 amino acid로 옮겨져요.',
 'Ribosome이 한 codon 전진하면 tRNAs의 위치가 바뀌고 빈 tRNA가 E site에서 나갈 수 있어요. Stop codon에선 일반 tRNA 대신 release factor가 작용해 polypeptide가 방출돼요. rRNA는 peptide bond formation의 catalysis에 기여해요.'],
 ['4. Polypeptide 길이와 최종 기능','Early stop이 생기면 full-length protein이 줄고 더 짧은 product가 생길 수 있어요. Start가 잘 인식되지 않으면 full-length product의 양은 낮아져도 성공적으로 시작한 산물의 길이가 꼭 바뀌는 것은 아니에요.',
 '새 polypeptide는 접히거나 다른 subunits와 결합하고 post-translational modifications를 받을 수 있어요. Full-length band가 보인다는 사실만으로 enzyme activity, 접힌 모양이나 cellular location이 정상이라고 결론 내리지 않아요.'],
 ['5. mRNA와 protein을 따로 보기','그래프에서 reference와 early stop의 mRNA는 76과 75인데 full-length protein은 69와 4예요. mRNA 양만으로 full-length protein을 예측하기 어려운 경우를 보여줘요.',
 '실제 eukaryotic cell에서는 premature stop이 일부 mRNA의 turnover도 바꿀 수 있어요. 이 가상 모형은 변수를 분리하려고 RNA 양을 비슷하게 둔 경우예요. 길이별 protein signal을 비교하면 짧은 product와 initiation 감소를 구분하는 단서를 얻을 수 있어요.']
 ],['Start와 stop의 다른 기능','AUG CCU UGA에서 codon은 3개인데 amino acids는 왜 2개인가요?','Stop codon UGA는 release factor에 의해 인식되고 amino acid를 지정하지 않아요.'],[
 ['Ribosome이 codon을 읽는 분자는?','mRNA','DNA template 직접','Phospholipid','Peptidoglycan','Codon은 mRNA의 세 bases예요.'],
 ['mRNA를 읽는 방향은?','5′→3′','3′→5′','양방향 동시','N-terminus→C-terminus로 mRNA를 읽음','N/C 방향은 polypeptide에 쓰는 표현이에요.'],
 ['AUG CCU UGA의 일반 peptide는?','Met–Pro','Met–Pro–UGA','Pro–Met','Met만','Stop은 amino acid가 아니에요.'],
 ['Amino acid를 tRNA에 붙이는 역할은?','Aminoacyl-tRNA synthetase','DNA ligase','Helicase','RNA polymerase','적절히 charged된 tRNA가 amino acid를 전달해요.'],
 ['Termination 때 stop codon을 인식하는 것은?','Release factor','Okazaki fragment','DNA polymerase','Histone','Release factor가 peptide 방출에 관여해요.'],
 ['Early stop에서 full-length 양의 감소는?','65 units','69 units','73 units','1 unit','69−4 = 65예요.'],
 ['Reduced initiation이 직접 설명하는 것은?','Translation이 시작되는 빈도가 낮아질 수 있다.','모든 product 길이가 반드시 짧아진다.','mRNA가 항상 새 codons를 얻는다.','Pre-mRNA intron이 전부 복제된다.','시작 빈도와 만들어진 peptide 길이를 구분해요.'],
 ['Full-length protein의 기능 확인에 적합한 추가 지표는?','해당 protein의 activity','mRNA 길이만','DNA가 duplex인지 확인','Stop codon의 이름만','성공적인 합성과 기능은 별개예요.']
 ],{
 source:apBioChapter('Ribosomes and Protein Synthesis','15-5-ribosomes-and-protein-synthesis'),
 goal:'Codon 읽기, translation 단계, protein 양과 기능의 차이를 설명한다.',
 prompt:'5′–AUG CCU UGA–3′의 amino acid 순서를 쓰세요. Explain stop codon에서 일어나는 일을 설명하세요. Reference와 early stop의 full-length protein 양 차이를 계산하고 mRNA 양을 함께 해석하세요. Reduced initiation과 early stop을 구분할 추가 측정 하나를 제안하세요.',
 answer:'Met–Pro(1점). Release factor가 stop을 인식해 polypeptide 방출(1점). 65 units 감소(1점). mRNA가 비슷하므로 관측된 full-length 차이를 mRNA 양만으로 설명하기 어려움(1점). Length별 protein 신호를 재서 짧은 product의 존재를 비교(1점).',
 teach:'학생에게 mRNA 띠, tRNA 카드, release factor 카드를 줘요. Start부터 세 글자씩 이동하게 하고 stop에는 amino acid 카드가 아니라 release factor 카드를 놓도록 해요.'
 },apExpression);

addApLesson('gene-expression-regulation','Regulation of Gene Expression',
 'Topic 6.5. Gene이 켜지고 꺼지는 과정을 DNA 접근성, transcription, mRNA 수명과 protein 양이라는 서로 다른 단계로 설명해요.',
 '가상 세포에서 regulation 단계에 따른 읽기값','Relative signal (model units)',100,[
 ['Baseline','Nascent RNA 24, mature mRNA 28, protein 31.',[['Nascent RNA',24],['Mature mRNA',28],['Protein',31]]],
 ['More transcription','Nascent RNA 78, mature mRNA 72, protein 68.',[['Nascent RNA',78],['Mature mRNA',72],['Protein',68]]],
 ['Reduced translation','Nascent RNA 77, mature mRNA 71, protein 23. 초기 RNA와 mature RNA는 비슷해요.',[['Nascent RNA',77],['Mature mRNA',71],['Protein',23]]]
 ],[
 ['1. Gene이 있다는 것과 쓰인다는 것은 달라요','Cell이 특정 gene의 DNA를 갖고 있어도 언제나 같은 양의 RNA나 protein을 만들지는 않아요. Regulation은 어떤 genes를, 어느 시점에, 얼마나 발현할지 바꿔 줘요.',
 '전등이 켜져 있느냐만 묻는 대신 nascent RNA, mature mRNA, protein을 각각 보세요. 한 단계의 양은 그 분자가 만들어지는 속도와 사라지는 속도 모두의 영향을 받아요.'],
 ['2. Operon으로 조건에 따라 조절되는 transcription 읽기','Operon은 함께 조절되어 한 RNA에 전사될 수 있는 여러 genes와 관련 조절 영역의 모형이에요. Promoter는 RNA polymerase가 transcription을 시작하는 데 관여하고, operator는 조절 protein이 결합할 수 있는 DNA 영역이에요.',
 '교과서 lac operon에서 lactose가 없으면 repressor가 operator에 결합해 발현을 낮출 수 있어요. Lactose에서 유래한 allolactose가 repressor에 결합하면 억제가 완화될 수 있어요. Glucose가 낮을 때의 activator 조절까지 고려하면, lactose가 있고 glucose가 낮을 때 강한 발현을 예상해요.'],
 ['3. Eukaryotic regulation과 DNA 접근성','Transcription factors가 promoter나 enhancer 같은 조절 DNA와 상호작용해 transcription 시작 가능성을 바꿔요. Enhancer가 선형 sequence에서 멀리 떨어져 있어도 DNA가 접히면 promoter 근처의 조절 장치와 상호작용할 수 있어요.',
 'Chromatin 상태에 따라 조절 DNA가 접근하기 쉬워지거나 어려워져요. 일부 promoter 주변의 DNA methylation은 낮은 transcription과 관련될 수 있고, histone acetylation은 흔히 더 열린 chromatin과 관련돼요. 위치와 cell type에 따라 해석이 달라질 수 있어요.'],
 ['4. RNA와 protein 수준의 조절','Splicing, mRNA stability와 translation efficiency가 같은 nascent RNA에서 다른 protein output을 만들 수 있어요. 일부 small RNAs는 특정 mRNA와 상호작용해 그 mRNA의 stability나 translation을 낮출 수 있어요.',
 'Protein 양에도 합성과 degradation이 함께 반영돼요. mRNA가 같고 protein이 낮다면 translation이 느려졌을 수도, protein turnover가 빨라졌을 수도 있어요. 단일 시점의 protein 양을 곧바로 번역 속도로 읽지 않아요.'],
 ['5. 세 단계의 자료를 연결해요','가상 모형에서 more transcription의 RNA 두 지표는 78과 72, reduced translation의 지표는 77과 71로 비슷하지만 protein은 68에서 23으로 줄어요.',
 '이 패턴은 RNA가 만들어진 뒤의 설명을 살펴보게 해요. 같은 시간 범위에서 새 protein 생성과 기존 protein의 감소를 각각 읽으면 translation 감소와 protein turnover 증가를 구분할 수 있어요.']
 ],['변화가 보이는 단계','Mature mRNA는 비슷한데 protein 양만 낮다면 가능한 설명 두 가지는?','한 mRNA당 translation이 줄었거나 protein이 더 빨리 분해됐을 수 있어요.'],[
 ['Operator의 기능을 가장 잘 설명하는 것은?','Regulatory protein이 결합할 수 있는 DNA 영역','Protein 합성이 일어나는 ribosome site','모든 amino acids를 갖는 tRNA','mRNA의 poly(A) tail','Promoter와 구분해요.'],
 ['교과서 lac 모형에서 lactose가 없을 때 repressor는?','Operator에 결합해 transcription을 낮출 수 있다.','Operator를 새로 합성한다.','Transcription을 항상 최대화한다.','Translation의 stop codon을 바꾼다.','Inducer가 없을 때 억제 조건이 유지돼요.'],
 ['Enhancer가 멀리 있어도 작용하는 설명은?','DNA 구조가 조절 요소를 공간적으로 가깝게 할 수 있다.','Enhancer가 항상 RNA로 이동한다.','모든 genes가 한 promoter를 공유한다.','DNA가 사라져 거리 개념이 없다.','선형 거리와 세포 안의 실제 거리는 달라요.'],
 ['Chromatin이 더 접근 가능해지면 직접 달라질 수 있는 것은?','Transcription factors의 접근','Chromosome set 수','모든 mRNA의 base order','모든 proteins의 amino acid order','DNA sequence 변경 없이도 조절할 수 있어요.'],
 ['More transcription과 reduced translation의 protein 차이는?','45 units','68 units','23 units','91 units','68−23 = 45예요.'],
 ['RNA 두 값이 비슷하고 protein이 크게 다르면 먼저 조사할 단계는?','Translation 또는 protein turnover','반드시 DNA replication','Chromosome segregation만','모든 ligands의 시작 농도','달라지는 출력과 앞 지표를 함께 읽어요.'],
 ['Small RNA의 가능한 효과는?','표적 mRNA의 translation 또는 stability 감소','모든 DNA base를 단백질로 바꿈','Nucleus를 chromosome으로 바꿈','ATP synthase를 직접 복제','RNA 수준에서 조절할 수 있어요.'],
 ['Mature mRNA 양에 영향을 줄 수 있는 요인은?','RNA synthesis와 RNA degradation','Transcription만 언제나 영향','Translation만 언제나 영향','Chromosome count만 영향','농도와 flux를 구분해요.']
 ],{
 source:apBioChapter('Eukaryotic Transcriptional Gene Regulation','16-3-eukaryotic-transcriptional-gene-regulation'),
 goal:'Transcription, mRNA processing과 stability, translation 및 protein turnover의 효과를 구분한다.',
 prompt:'조건 A의 nascent RNA/mature RNA/protein은 78/72/68, B는 77/71/23이에요. Calculate protein 차이. Explain RNA 증거가 어떤 단계를 우선 조사하게 하는지 쓰고, 두 가설과 이를 구분할 자료를 제안하세요.',
 answer:'45 units(1점). RNA 지표가 비슷해 큰 protein 차이는 RNA 이후 단계와 일치(1점). Translation 감소 가설(1점). Protein degradation 증가 가설(1점). 시간에 따른 새 protein 생성과 기존 protein 소실을 분리해 비교(1점).',
 teach:'수도꼭지와 배수구가 있는 수조를 그려요. 수위가 낮아졌을 때 공급이 줄었는지 배수가 늘었는지, 한 장의 사진으로는 왜 알기 어려운지 학생에게 설명하게 하세요.'
 },apExpression);

addApLesson('gene-expression-specialization','Gene Expression and Cell Specialization',
 'Topic 6.6. 같은 genome을 가진 cells가 서로 다른 proteins를 만들어 다른 구조와 기능을 갖는 이유를 설명해요.',
 '같은 개체의 가상 cell types에서 expression 비교','Relative RNA abundance',100,[
 ['Precursor','Contractile 12, secretory 13, core 60.',[['Contractile',12],['Secretory',13],['Core',60]]],
 ['Muscle-like','Contractile 85, secretory 8, core 59.',[['Contractile',85],['Secretory',8],['Core',59]]],
 ['Secretory-like','Contractile 9, secretory 81, core 61.',[['Contractile',9],['Secretory',81],['Core',61]]]
 ],[
 ['1. 공통 genome, 다른 expression','같은 개체의 많은 differentiated somatic cells는 대체로 같은 genome을 공유해요. 근육에 필요한 contractile proteins와 물질을 분비하는 세포의 secretory machinery가 서로 다른 양으로 만들어질 수 있어요.',
 'Core cellular functions에 필요한 genes는 여러 cell types에서 발현될 수 있어요. 차이를 설명하려면 “이 cell에 없는 gene”보다 “어느 cell에서 어느 gene이 더 발현되는가”를 먼저 자료로 확인해요.'],
 ['2. Signal에서 cell identity까지','Development 중 neighboring cells에서 오는 signals가 target cell의 receptors와 pathways를 통해 transcription factors를 바꿀 수 있어요. 특정 조절 조합이 켜지면 여러 genes의 expression이 함께 바뀌고, 그중 일부는 다시 다른 genes를 조절해요.',
 '이런 연결은 세포의 위치와 환경을 cell fate에 연결할 수 있어요. 같은 초기 signal을 받아도 수용체나 조절 성분의 차이, 발달 시점 차이로 서로 다른 결과가 나타날 수 있어요.'],
 ['3. 상태의 유지와 epigenetics','Differentiation 이후에도 expression pattern이 유지되는 데에는 여러 조절 경로와 chromatin 상태가 기여할 수 있어요. DNA base order가 같아도 특정 DNA 영역의 접근성이 다를 수 있어요.',
 '같은 결과가 보인다고 모든 차이가 영구적이라는 뜻은 아니에요. 상태가 계속되는지 보려면 시간에 따라 cell identity, proteins, function을 비교해요. Epigenetic mark와 DNA sequence change를 다른 층으로 표시해 보세요.'],
 ['4. 자료를 조직의 기능과 연결하기','Muscle-like cell의 contractile RNA가 85이고 secretory-like에서는 9예요. Secretory RNA는 반대로 8과 81이에요. Core RNA는 둘 다 60 부근이어서 모든 gene의 양이 같은 방향으로 움직이지 않아요.',
 'RNA 양은 protein 양이나 활동의 근거 중 하나예요. 수축 기능의 차이를 확인하려면 contractile protein의 양·위치와 실제 수축 지표도 확인해요. 평균 RNA만 높으면 같은 cell type 안의 모든 세포가 똑같이 높다고 볼 수도 없어요.'],
 ['5. 원인과 표지를 구분하기','Marker는 어느 cell state와 함께 관측되는 특징일 수 있어요. 높아진 marker RNA가 그 상태를 만들었는지, 그 상태가 된 결과인지 한 시점의 자료로 결정할 수 없어요.',
 '가설을 평가할 때 어느 변화가 먼저 나타날지 예상하고, 여러 시점의 자료와 독립적인 기능 지표를 함께 읽어요. 어떤 marker를 썼는지와 어떤 기능을 실제로 측정했는지 답에 포함해요.']
 ],['기능을 입증할 자료','근육과 비슷한 cell에서 contractile RNA가 많으면 실제로 수축하는지 어떻게 구별할까요?','Protein의 위치와 양, 그리고 관측된 수축을 별도로 비교해요.'],[
 ['같은 개체의 일반적 differentiated somatic cells가 다르게 기능하는 이유는?','서로 다른 genes를 다른 수준으로 발현한다.','모든 cells의 genome이 각각 전혀 다르다.','대부분이 DNA가 없다.','모든 cells가 같은 protein만 만든다.','공통 genome에서 gene use가 달라질 수 있어요.'],
 ['Cell-cell signal이 development expression을 바꾸는 경로는?','Receptor → intracellular relay → transcription factors','Ribosome → DNA 모두 제거','Cell wall → chromosome sets 무조건 두 배','Protein → 모든 RNA 제거','Unit 4의 signal pathway와 연결해요.'],
 ['Muscle-like와 secretory-like의 contractile RNA 차이는?','76 units','85 units','94 units','9 units','85−9 = 76이에요.'],
 ['두 differentiated cell types에서 비슷한 지표는?','Core RNA','Contractile RNA','Secretory RNA','세 지표 모두 크게 다름','Core RNA는 59와 61이에요.'],
 ['같은 DNA sequence인데 접근성이 다른 이유가 될 수 있는 것은?','Chromatin 상태 차이','반드시 DNA sequence 차이','모든 nucleotides가 RNA로 변함','Sister chromatids가 항상 분리됨','Chromatin 상태와 염기 배열은 다른 층이에요.'],
 ['RNA 양이 높다는 결과만으로 증명할 수 없는 것은?','해당 cell의 실제 수축 기능','측정된 RNA 지표가 높았다는 것','두 평균이 다르다는 것','비교한 cell type 이름','Protein과 기능 지표를 따로 비교해요.'],
 ['Cell marker가 기능의 원인이라고 바로 말하기 어려운 이유는?','Marker가 상태 변화의 결과일 수도 있다.','모든 marker는 무조건 무관하다.','Cell type은 측정할 수 없다.','RNA와 protein은 항상 수치가 같다.','상관과 인과를 구분해요.'],
 ['상태가 안정적으로 유지되는지 평가할 자료는?','여러 시점의 expression과 기능 비교','맨 처음 한 시점만 관찰','가장 높은 RNA 수치 하나만 보고','Cell type마다 다른 단위를 혼용','시간 자료가 유지와 일시 변화를 나눠줘요.']
 ],{
 source:apBioChapter('Eukaryotic Epigenetic Gene Regulation','16-2-eukaryotic-epigenetic-gene-regulation'),
 goal:'Differential gene expression을 cell specialization과 연결하고 자료의 한계를 판단한다.',
 prompt:'Muscle-like와 secretory-like cell에서 contractile RNA는 85와 9예요. 차이를 구하세요. 같은 genome을 갖는데 기능이 달라질 수 있는 이유를 설명하세요. RNA가 많은 cell의 실제 수축을 확인할 자료를 두 가지 제시하세요.',
 answer:'76 units(1점). Cell type별 transcription factors 또는 chromatin 상태가 다름(1점). 같은 genes 중 일부가 다른 수준으로 발현되어 protein 구성과 기능이 달라짐(1점). Contractile protein 양 또는 위치 조사(1점). 실제 수축에 대한 측정(1점).',
 teach:'같은 전체 악보를 두 사람에게 주고 각각 다른 부분에 표시하게 해요. 어느 음표가 종이에서 없어진 것과 어느 음표가 연주되지 않은 것의 차이를 gene과 expression에 대응시켜 설명하게 해요.'
 },apExpression);

addApLesson('mutations','Mutations',
 'Topic 6.7. DNA change가 reading frame, protein과 phenotype에 미치는 영향을 차례로 추론해요.',
 '가상 enzyme variants에서 양과 기능 비교','Relative signal (model units)',100,[
 ['Reference','Protein amount 80, total activity 80.',[['Protein amount',80],['Total activity',80]]],
 ['Variant A','Amount 76, total activity 19. Protein 양은 기준과 비슷해요.',[['Protein amount',76],['Total activity',19]]],
 ['Variant B','Amount 21, total activity 20. 이 모형에서 남은 protein의 단위당 activity는 기준에 가까워요.',[['Protein amount',21],['Total activity',20]]]
 ],[
 ['1. Mutation은 DNA sequence의 변화','Substitution은 한 base가 다른 것으로 바뀌는 경우예요. Insertion과 deletion은 nucleotides가 추가되거나 빠지는 경우예요. 복제 중 오류, 자연적인 DNA 손상 또는 특정 환경 요인으로 변화가 생길 수 있어요.',
 'DNA damage와 stable mutation은 구분해요. 손상이 수리될 수 있고, 수리되지 않은 변화가 복제되면 뒤 세대의 세포에 이어질 수 있어요. Mutation이 항상 강한 phenotype을 만드는 것도 아니에요.'],
 ['2. Coding sequence에서 읽기','Synonymous substitution은 codon이 달라져도 같은 amino acid를 지정해요. Missense는 amino acid가 달라지고, nonsense는 보통 amino acid를 지정하던 codon이 stop으로 바뀌어 translation이 일찍 끝날 수 있어요.',
 '예를 들어 교과서용 짧은 mRNA 비교에서 GAA → GAG는 둘 다 Glu, GAA → GUA는 Glu에서 Val, GAA → UAA는 Glu에서 stop이에요. Amino acid가 같다는 근거와 실제 expression이 영향받지 않는다는 결론은 구분해요.'],
 ['3. Frameshift와 위치 효과','Coding region에서 한두 bases가 추가되거나 빠지면 바로 뒤 codons를 묶는 reading frame이 바뀔 수 있어요. 세 bases가 빠지면 downstream frame은 유지될 수 있지만 해당 위치의 amino acid가 하나 사라지거나 주변 codons가 달라질 수 있어요.',
 '같은 substitution도 active site에 필요한 residue를 바꿀 때와 protein 표면의 덜 중요한 위치를 바꿀 때 효과가 다를 수 있어요. Promoter나 splice site에 생긴 변화는 protein sequence를 직접 바꾸지 않고 RNA 양이나 종류를 바꿀 수도 있어요.'],
 ['4. Protein 양과 protein 한 단위의 기능','Variant A의 total activity는 19이고 protein amount는 76이에요. Ratio는 19/76 = 0.25로, 기준 80/80 = 1보다 낮아요. 단순히 protein이 적어서 전체 activity가 낮아진 모형과 구별돼요.',
 'Variant B는 20/21 ≈ 0.95예요. Total activity는 A와 비슷하지만 protein amount가 작아요. 이 자료만으로 어떤 base가 바뀌었는지 알 수 없고, 단위당 activity의 계산은 두 읽기값을 비례 척도로 비교할 수 있다는 모델 가정을 사용해요.'],
 ['5. Somatic과 germline, environment와 fitness','Somatic mutation은 그 세포에서 나온 cell lineage에 전달될 수 있어요. Germline mutation은 gamete에 포함되면 offspring에 전달될 수 있어요. 한 조직에서 발견됐다는 것만으로 germline inheritance를 추론하진 않아요.',
 'Mutation의 fitness 효과는 환경과 genetic background에 따라 달라질 수 있어요. 대부분의 sequence 변화를 한마디로 좋다거나 나쁘다고 판단하기보다 어떤 조건에서 어떤 phenotype과 reproductive outcome이 달라졌는지 물어요.']
 ],['양과 activity 분리','Variant A와 B의 total activity가 비슷해도 원인 가설이 다른 이유는?','A는 protein 양이 남아 있지만 단위당 activity가 낮고, B는 단위당 값은 기준과 비슷한데 protein 양이 적어요.'],[
 ['GAA → GAG가 둘 다 Glu라면 어떤 변화인가요?','Synonymous substitution','Nonsense substitution','Frameshift','Chromosome duplication','Amino acid는 같지만 codon이 달라요.'],
 ['GAA → GUA가 Glu를 Val로 바꾸면?','Missense substitution','Synonymous substitution','Frameshift','Nondisjunction','하나의 amino acid identity가 달라져요.'],
 ['Amino acid codon이 UAA로 바뀌면?','Nonsense substitution','항상 synonymous','Chromosome inversion만','모든 protein 양이 반드시 증가','조기 termination이 일어날 수 있어요.'],
 ['Coding region에서 한 base deletion의 대표 결과는?','Frameshift 가능','Reading frame은 반드시 유지','Protein이 항상 정상이 된다.','모든 DNA가 사라진다.','세 단위 묶음이 바뀔 수 있어요.'],
 ['Variant A의 단위당 activity는?','0.25','4','0.95','1','19/76이에요.'],
 ['Variant B의 결과가 더 직접적으로 지지하는 것은?','낮은 protein 양이 낮은 total activity에 기여한다.','단위당 기능이 기준의 1/4이다.','Protein 양은 기준과 동일하다.','모든 variant가 같은 원인을 가진다.','20/21은 80/80에 가까워요.'],
 ['Promoter 변화가 직접 바꿀 수 있는 것은?','Transcription level','모든 proteins의 amino acid 순서','모든 chromosomes의 수','모든 gametes의 ploidy','조절 부위는 coding region과 다른 방식으로 영향을 줘요.'],
 ['Offspring으로 전달될 수 있는 mutation의 위치는?','Gamete에 포함되는 germline','어떤 피부 cell에만 있는 mutation','일시적인 RNA 오류만','Ribosome의 위치 변화','DNA variant가 gamete를 통해 전달돼야 해요.']
 ],{
 source:apBioChapter('DNA Repair','14-6-dna-repair'),
 goal:'Sequence change를 분류하고 protein 양, 단위당 기능 및 phenotype의 근거를 구분한다.',
 prompt:'Reference와 A의 protein/activity가 80/80과 76/19예요. 두 조건의 단위당 activity를 계산하세요. Explain A의 낮은 total activity가 protein 양만으로 설명되기 어려운 이유. Predict coding region의 single-base deletion과 nonsense substitution이 각각 어떻게 영향을 줄 수 있는지 쓰세요.',
 answer:'Reference 1(1점), A 0.25(1점). Protein 양은 비슷하지만 단위당 activity가 크게 낮음(1점). Single-base deletion은 downstream reading frame을 바꿀 수 있음(1점). Nonsense는 premature stop을 만들어 polypeptide를 짧게 할 수 있음(1점).',
 teach:'“THE CAT ATE”처럼 세 글자씩 나눈 문장에서 한 글자만 지워 보게 해요. 다음에는 단어 하나의 글자만 바꾸고, 뒤쪽 단어 묶음 전체가 달라지는 경우를 학생에게 설명하게 해요.'
 },apExpression);

addApLesson('biotechnology-data','Biotechnology',
 'Topic 6.8. PCR, gel electrophoresis, transformation, sequencing이 각각 어떤 질문에 답하는지 가상 결과로 연습해요.',
 '가상 gel에서 fragment size 읽기','Fragment size (bp)',550,[
 ['Size ladder','Reference bands: 500, 300, 150 bp.',[['Upper',500],['Middle',300],['Lower',150]]],
 ['Sample A','450, 300, 150 bp. A는 300 bp 위치에 band가 보여요.',[['Upper',450],['Middle',300],['Lower',150]]],
 ['Sample B','450, 250, 150 bp. 250 bp fragment가 A의 300 bp fragment보다 더 멀리 이동해요.',[['Upper',450],['Middle',250],['Lower',150]]]
 ],[
 ['1. 방법마다 얻는 정보가 달라요','PCR(polymerase chain reaction)은 특정 DNA 구간의 copies를 늘리는 개념이에요. 두 strands가 분리되고 primers가 상보 구간에 결합하며 polymerase가 새 strand를 연장하는 원리가 반복돼요.',
 'PCR 결과가 보인다는 것은 조건에 맞는 DNA fragment가 관측됐다는 근거예요. 그 DNA가 어떤 tissue에서 발현되는지, 또는 protein이 실제로 기능하는지는 RNA나 protein 및 기능 자료로 판단해요.'],
 ['2. Gel electrophoresis와 ladder','DNA는 phosphate backbone 때문에 음전하를 띠고, gel을 통과할 때 비슷한 형태의 작은 DNA fragments가 일반적으로 더 멀리 이동해요. Size ladder의 알려진 band 위치를 기준으로 sample fragment의 길이를 추정해요.',
 '여기 그래프는 이동 거리 대신 이미 추정된 길이를 표시해요. 실제 gel 그림을 그릴 때는 wells에 더 가까운 쪽에 500 bp, 더 멀리 간 쪽에 150 bp를 놓아요. 길이 그래프에서 막대가 큰 것과 gel에서 이동이 멀다는 말을 구분해요.'],
 ['3. Same size와 same sequence 구별','A와 B에는 모두 450 bp 위치에 band가 있어요. 이 결과는 길이가 비슷하다는 뜻이에요. 같은 길이를 가진 다른 sequences도 비슷한 위치에 놓일 수 있어서 sequence의 identity는 별도 자료가 필요해요.',
 'Sequencing은 nucleotide order를 읽고, gel band 비교는 주로 관측된 fragment lengths의 패턴을 비교해요. 여러 위치의 pattern이 맞으면 하나의 band보다 강한 비교 자료가 될 수 있지만 완전히 같은 genome이라는 증거는 아니에요.'],
 ['4. Controls로 결과가 해석 가능한지 확인','가상 데이터에서 expected positive control에 band가 보이면 측정 시스템이 기대대로 반응했다는 근거예요. Template DNA가 없는 negative control에서 band가 보이면 contamination 등의 가능성을 먼저 점검해요.',
 'Sample에 band가 보이지 않을 때에는 target이 없거나 검출에 충분하지 않았거나 분석에 문제가 있었을 수 있어요. 동시에 기록된 controls가 어떤 대안을 약화시키는지 쓰고, 하나의 관찰로 모든 설명을 버리지 않아요.'],
 ['5. Transformation과 expression은 다른 증거','Bacterial transformation은 cell이 외부 DNA를 받아들이는 현상을 가리켜요. 교과서에서 보는 가상 결과에서 새 DNA의 존재, 그 DNA에서 생긴 RNA, functional protein이나 phenotype은 서로 다른 주장입니다.',
 '예를 들어 DNA 관련 측정값만 달라졌으면 DNA가 검출됐다는 주장에 더 직접적이에요. 새로운 기능을 설명하려면 그 기능의 직접 측정과 적절한 대조군이 필요해요. Band 하나만 보고 uptake, inheritance, expression, phenotype이 모두 확인됐다고 말하지 않아요.']
 ],['같은 위치의 band','A와 B에서 450 bp band가 같은 위치에 있어요. Sequence까지 같은지 확인하려면 무엇을 보나요?','Sequencing 자료로 nucleotide order를 비교해요. 같은 크기만으로 같은 순서는 확정할 수 없어요.'],[
 ['PCR이 직접 늘리는 것은?','선택된 DNA 구간의 copy 수','Protein activity','Allele의 dominance','Chromosome sets 전체','증폭 대상과 표현형을 구분해요.'],
 ['비슷한 형태의 DNA fragments 중 gel에서 더 멀리 이동하는 것은?','150 bp','500 bp','300 bp가 항상 가장 멀다.','크기에 상관없이 동일하다.','일반적으로 작은 fragment가 더 멀리 가요.'],
 ['Ladder의 역할은?','알려진 크기의 bands로 sample 길이를 추정하는 기준','모든 DNA를 똑같게 만드는 것','mRNA를 amino acid로 번역','세포가 DNA를 흡수했다는 증거','이동 위치와 크기를 연결해요.'],
 ['A와 B의 middle fragment 크기 차이는?','50 bp','250 bp','300 bp','150 bp','300−250 = 50 bp예요.'],
 ['같은 450 bp band에서 직접 결론 낼 수 있는 것은?','관측된 fragment 길이가 비슷하다.','nucleotide 순서 전체가 같다.','두 genome이 동일하다.','Protein 기능이 같다는 것이 확정됐다.','크기와 sequence information을 구분해요.'],
 ['Negative control에서 예상 밖 band가 나오면?','Contamination 등의 가능성을 검토한다.','Sample에 대한 모든 결론이 자동으로 강화된다.','Band가 없는 것과 같은 데이터다.','Sequence 전체를 아는 것이다.','대조군의 예상 결과부터 확인해요.'],
 ['Bacterial transformation의 뜻은?','외부 DNA가 bacterial cell에 들어가는 현상','모든 genes가 동시에 translation되는 현상','DNA가 gel에서 이동하는 현상','Protein을 RNA로 변환하는 현상','DNA uptake와 subsequent expression은 다른 관측이에요.'],
 ['Nucleotide order를 직접 비교하는 자료는?','Sequencing read','Gel band 크기 하나','Protein 양만','세포 크기 사진','순서를 읽는 방법과 크기를 추정하는 방법이 달라요.']
 ],{
 source:apBioChapter('Biotechnology','17-1-biotechnology'),
 goal:'DNA 양, fragment 크기, sequence 및 gene expression에 대한 증거를 구분한다.',
 prompt:'A의 bands는 450/300/150 bp, B는 450/250/150 bp예요. 가운데 fragment 차이를 계산하세요. 같은 gel에서 어느 middle band가 well에서 더 먼지 근거를 쓰세요. 450 bp bands의 sequence가 같은지 확인할 자료와 negative control band의 해석을 제안하세요.',
 answer:'50 bp(1점). B의 가운데 band가 더 멀리 이동(1점). 같은 조건에서 더 작은 250 bp fragment이기 때문(1점). Nucleotide sequence 자료로 비교(1점). Negative control에서 band는 contamination 등의 문제 가능성을 시사(1점).',
 teach:'학생에게 같은 길이의 문장 두 개를 보여 주고, 글자 수가 같아도 문장이 다를 수 있는지 확인해요. 그 다음 gel과 sequencing이 각각 문장의 길이와 순서 중 무엇을 보여 주는지 대답하게 해요.'
 },apExpression);

document.addEventListener('DOMContentLoaded', () => {
  if (lesson.theme !== 'biotechnology-data') return;
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const heading = document.createElement('h3');
  heading.textContent = 'Unit 6 종합 FRQ · 9 points';
  const question = document.createElement('p');
  question.textContent = '가상 자료: 같은 gene에 대해 reference의 nascent RNA/mature mRNA/full-length protein은 80/74/64, Variant X는 81/30/26, Variant Y는 80/73/12예요. Variant X에는 unspliced RNA signal이 높고, Variant Y의 RNA에는 upstream stop codon이 관찰됐어요. (a) 세 sample의 mature mRNA와 full-length protein 값을 grouped bar graph로 그리세요. (b) Reference 대비 Y의 full-length protein 감소율을 계산하세요. (c) X와 Y에서 어느 과정이 가장 먼저 달라진다는 설명과 일치하는지 각각 자료와 연결하세요. (d) 두 samples의 DNA에 같은 크기의 band가 보일 때 base order가 같은지 판단할 자료를 제안하세요.';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '종합 FRQ 답안과 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = '(a) x축 sample, y축 relative signal, 축 간격과 범례(1점). Mature mRNA 74/30/73(1점), full-length protein 64/26/12를 정확히 표시(1점). (b) (64−12)/64 × 100 = 81.25% 감소(1점). (c) X는 nascent RNA가 비슷하지만 mature mRNA 감소(1점), unspliced RNA 축적과 함께 RNA processing 감소 가설을 지지(1점). Y는 mature RNA가 비슷하지만 full-length protein 감소(1점), premature stop에 의한 조기 translation termination과 일치(1점). (d) 같은 band 크기는 base order의 일치를 입증하지 않으므로 sequencing 결과를 비교(1점).';
  details.append(summary, answer);
  panel.append(heading, question, details);
  document.getElementById('worksheet').append(panel);
});

const apSelection = { id:'ap-selection', title:'Unit 7 · Natural Selection', lessons:[] };
apUnits.push(apSelection);

addApLesson('introduction-natural-selection','Introduction to Natural Selection',
 'Topic 7.1. Heritable variation과 reproductive success를 연결해 natural selection이 성립하는 조건을 설명해요.',
 '가상 seed-eating bird 집단에서 beak 크기별 offspring','Mean offspring per adult',6,[
 ['Mixed seeds','Small 2.8, large 2.9. 이 조건에서는 평균 차이가 작아요.',[['Small beak',2.8],['Large beak',2.9]]],
 ['Mostly hard seeds','Small 1.3, large 4.1. Large beak의 평균이 더 높아요.',[['Small beak',1.3],['Large beak',4.1]]],
 ['Mostly soft seeds','Small 4.2, large 2.5. 환경을 바꾸면 순서가 뒤집혀요.',[['Small beak',4.2],['Large beak',2.5]]]
 ],[
 ['1. 개체의 특징과 집단의 변화를 구분해요','한 population의 개체들은 같은 종이지만 서로 다른 phenotypes를 가질 수 있어요. 예를 들어 한 bird 집단에서 beak 크기가 다양하고, 그 차이 일부가 부모에게서 자손에게 전달될 수 있어요.',
 'Natural selection에서 환경은 이미 존재하는 variation의 survival과 reproduction에 차이를 만들 수 있어요. 어느 individual이 자기 생애 동안 beak를 키웠다는 설명과, 여러 세대 뒤 큰 beak를 가진 개체의 비율이 늘었다는 설명은 다른 관측을 요구해요.'],
 ['2. 조건을 인과 순서로 쓰기','먼저 variation을 관측하고, 차이가 heritable한지 확인하고, 특정 조건에서 phenotype에 따라 살아남는 자손 수나 다음 세대에 기여하는 정도가 달라지는지 봐요.',
 'Hard seed 환경에서 큰 beak가 먹이를 얻는 데 도움이 되고 그 특징이 heritable하다면, 큰 beak와 관련된 alleles나 trait values가 다음 세대에서 더 흔해질 수 있어요. 같은 개체가 환경에 맞춰 유전자를 의도적으로 바꾸는 과정은 아니에요.'],
 ['3. Fitness는 환경을 붙여 말해요','Evolutionary fitness는 population의 다른 개체들과 비교해 다음 세대에 얼마나 기여하는가와 관련돼요. 오래 살아도 자손을 남기지 못하면 긴 수명만으로 fitness를 판단할 수 없어요.',
 'Hard seed에서 large beak는 평균 offspring 4.1, small beak는 1.3이지만 soft seed에서는 2.5와 4.2로 순서가 바뀌어요. “더 fit하다”는 말 뒤에 어느 집단과 어느 환경에서 어떤 결과를 측정했는지 붙여요.'],
 ['4. Heritability를 따로 확인하는 이유','Hard seed를 먹는 동안 근육 사용이 늘어 beak 측정치가 일시적으로 달라지는 환경 효과가 있을 수 있어요. 그것만으로 다음 세대에 같은 차이가 전달된다고 할 수 없어요.',
 '부모와 offspring을 비슷한 환경에서 비교하면 환경 차이와 전달되는 차이를 나눠 볼 단서가 생겨요. Selection을 주장할 때 phenotype 차이뿐 아니라 generation별 trait distribution이나 allele frequency 자료도 봐요.']
 ],['조건이 빠진 설명','Large beak가 hard seed에서 더 많은 offspring을 남겼다는 자료만으로 다음 세대의 beak가 커질 거라고 확정할 수 있나요?','Trait variation이 heritable한지 확인해야 해요. 환경이 바뀌거나 다른 요인이 개입할 가능성도 비교 조건에 포함해요.'],[
 ['Natural selection에 필요한 variation의 조건은?','차이 일부가 heritable하다.','모든 개체가 정확히 같은 phenotype이다.','모든 acquired changes가 자동 유전된다.','환경이 언제나 일정해야 한다.','전달되는 차이가 있어야 다음 세대에 누적될 수 있어요.'],
 ['Evolutionary fitness에 가장 직접적인 관측은?','다음 세대에 기여한 자손 수','가장 긴 beak 길이','한 시점의 몸무게','오랫동안 생존했는지만','Survival이 reproduction에 어떻게 연결되는지 봐요.'],
 ['Hard seed에서 두 평균의 차이는?','2.8 offspring','5.4 offspring','4.1 offspring','1.3 offspring','4.1−1.3이에요.'],
 ['Soft seed에서 높은 평균을 보인 집단은?','Small beak','Large beak','같은 평균','둘 다 offspring을 남기지 않음','4.2는 2.5보다 커요.'],
 ['Heritable large beak가 더 많은 offspring과 관련되면 예측은?','다음 세대에 large beak 관련 변이가 늘 수 있다.','모든 adult가 생애 중 large beak를 획득한다.','필요한 allele이 모든 개체에 자동 생성된다.','Population의 variation이 즉시 사라진다.','선택은 세대 사이 frequency를 바꿀 수 있어요.'],
 ['환경에 따라 fitness 순위가 바뀔 수 있는 이유는?','같은 trait의 이점과 비용이 조건에 따라 다르다.','좋은 trait은 어느 조건에서도 항상 최고다.','Fitness는 신체 크기만 뜻한다.','환경은 reproduction과 관계없다.','같은 trait을 다른 환경에서 비교해요.'],
 ['Hard seed 환경 후 phenotype 평균 변화만으로 모르는 것은?','그 변화가 다음 세대에 전달되는 genetic 차이인지','변화가 관측됐는지','측정한 trait 이름','두 평균의 차이','환경 효과와 유전 효과를 분리해야 해요.'],
 ['“새가 필요해서 새 allele을 얻었다”를 고치면?','기존 variation에서 일부가 더 많은 offspring을 남겼을 수 있다.','자손이 필요를 예측해 allele을 만들었다.','환경이 모든 loci를 같은 방향으로 바꿨다.','Adult가 원하면 변이가 그대로 전달된다.','Variation의 발생과 differential reproduction은 별개예요.']
 ],{
 source:apBioChapter('Understanding Evolution','18-1-understanding-evolution'),
 goal:'Heritable variation, 환경과 differential reproductive success를 연결해 selection을 설명한다.',
 prompt:'Hard seed에서 두 beak 유형의 평균이 1.3과 4.1이고 soft seed에서는 4.2와 2.5예요. Hard seed의 차이를 계산하고 두 환경에서 fitness 순위를 비교하세요. Hard seed에서 다음 세대에 예상되는 변화와 그 조건을 설명하세요.',
 answer:'2.8 offspring(1점). Hard seed에서 large가 높음(1점), soft seed에서 small이 높음(1점). Large beak 관련 trait 또는 alleles가 더 흔해질 수 있음(1점). 차이가 heritable하고 높은 reproduction과 연결돼야 함(1점).',
 teach:'학생이 “새가 환경에 맞춰 진화했다”고 하면 동일한 개체를 추적한 그림과 여러 세대의 population 그림을 나란히 놓고, 어느 그림에서 frequency가 바뀌는지 설명하게 해요.'
 },apSelection);

addApLesson('natural-selection-patterns','Natural Selection',
 'Topic 7.2. Directional, stabilizing, disruptive selection이 trait distribution에 남기는 서로 다른 패턴을 해석해요.',
 '한 환경에서 phenotype별 relative fitness 비교','Relative offspring (%)',100,[
 ['Directional','Small 25, intermediate 60, large 95. 한쪽 extreme이 유리해요.',[['Small',25],['Intermediate',60],['Large',95]]],
 ['Stabilizing','Small 38, intermediate 94, large 40. 중간 phenotype이 유리해요.',[['Small',38],['Intermediate',94],['Large',40]]],
 ['Disruptive','Small 92, intermediate 45, large 88. 두 extremes가 중간보다 유리해요.',[['Small',92],['Intermediate',45],['Large',88]]]
 ],[
 ['1. 입력 분포와 fitness 분포를 구분해요','이 그래프는 처음에 각 phenotype을 가진 개체가 몇 마리였는지 보여주지 않아요. 각 phenotype이 다음 세대에 기여하는 상대적인 정도를 보여줘요.',
 '처음에 흔한 phenotype과 가장 높은 fitness를 갖는 phenotype은 다를 수 있어요. 어떤 trait이 흔해지는지 예측하려면 시작 frequency와 trait의 heritability도 알아야 해요.'],
 ['2. Directional selection','Trait의 한쪽 extreme이 더 높은 fitness를 보이면 같은 환경이 유지될 때 distribution의 평균이 그 방향으로 이동할 수 있어요. Large beak가 hard seed를 여는 데 유리한 경우를 떠올려요.',
 '평균이 올라갔다고 항상 directional selection이 원인인 것은 아니에요. 새 집단과 유입, 환경에 따른 발달 차이 등도 평균을 바꿀 수 있어요. Phenotype별 reproductive data가 원인 판단에 필요해요.'],
 ['3. Stabilizing과 disruptive selection','Stabilizing selection에서는 intermediate phenotype의 fitness가 양 끝보다 높아요. 평균이 거의 그대로인 상태에서 extremes가 줄어 variance가 작아질 수 있어요.',
 'Disruptive selection에서는 서로 다른 두 extreme phenotype의 fitness가 intermediate보다 높아요. 예를 들어 작은 씨와 큰 씨가 풍부하지만 중간 크기 beak는 어느 쪽에도 효율적이지 않은 가상 환경을 생각해요. Variation이 늘 수 있지만 이것만으로 새 species가 생겼다는 뜻은 아니에요.'],
 ['4. Reproduction까지 들어가는 trait','Mate 선택이나 경쟁에서 Advantage가 생기면 sexual selection이 작용할 수 있어요. 눈에 띄는 trait이 mating success를 높이는 동시에 survival에 비용을 줄 수 있어요.',
 'Trait의 최종 효과를 보려면 mating 성과와 생존을 함께 추적해야 해요. Survival이 낮은 trait도 surviving individuals가 훨씬 더 많은 offspring을 남기면 다음 세대에서 늘 수 있어요.'],
 ['5. 자료로 주장할 수 있는 범위','Disruptive 그래프에서 92와 88은 모두 45보다 높아요. 이 값으로 두 extremes에서 relative fitness가 높다는 주장을 할 수 있어요.',
 '새 세대의 distribution을 그릴 때 초기 개체 수가 각 범주에서 같다는 가정을 명시해요. 중간 범주가 처음에 압도적으로 많다면 한 세대 뒤에도 절대 개체 수는 중간 쪽이 가장 많을 수 있어요.']
 ],['평균만 보면 놓치는 것','양쪽 extreme이 함께 늘고 평균이 유지되면 어떤 분포 변화를 함께 봐야 하나요?','Variance나 histogram의 모양을 봐요. 평균만으로 두 extreme의 증가를 확인하기 어려워요.'],[
 ['한쪽 extreme의 fitness가 가장 높으면?','Directional','Stabilizing','Disruptive','Random mating','Trait 평균이 한 방향으로 치우칠 수 있어요.'],
 ['Intermediate가 두 extreme보다 높은 것은?','Stabilizing','Directional','Disruptive','Founder effect','중간 phenotype 쪽이 유리해요.'],
 ['두 extremes가 중간보다 높은 것은?','Disruptive','Stabilizing','Directional만','Bottleneck','양 끝이 각각 더 많은 기여를 해요.'],
 ['Disruptive에서 small과 intermediate의 차이는?','47 percentage points','45 percentage points','92 percentage points','137 percentage points','92−45 = 47이에요.'],
 ['Stabilizing이 지속될 때 가능한 변화는?','Distribution의 variance가 감소한다.','중간값이 반드시 오른쪽으로 두 배 이동한다.','Two peaks가 무조건 만들어진다.','Extremes의 fitness가 반드시 같아진다.','중간은 유지되고 extremes가 줄 수 있어요.'],
 ['Mate attraction이 좋아지지만 survival은 줄면 필요한 자료는?','최종 생존과 reproductive success','Trait 이름만','Population 면적만','Survival만 한 번 측정','비용과 번식 이점을 함께 봐요.'],
 ['Fitness 그래프만으로 알 수 없는 것은?','처음 각 phenotype의 개체 수','어느 쪽 fitness index가 더 큰지','중간 phenotype의 상대 값','세 fitness 값의 순서','Initial frequency는 별도 자료예요.'],
 ['Disruptive selection만 관측했을 때 적절한 주장은?','이 조건에서 extremes의 relative fitness가 더 높다.','새 species 두 개가 이미 형성됐다.','두 집단 사이 gene flow가 0이다.','중간 phenotype이 모두 사라졌다.','Speciation을 주장하려면 reproductive isolation 자료가 필요해요.']
 ],{
 source:apBioChapter('Adaptive Evolution','19-3-adaptive-evolution'),
 goal:'Fitness와 trait distribution을 구분하고 selection의 세 패턴을 해석한다.',
 prompt:'Small/intermediate/large의 fitness가 92/45/88이에요. Selection 형태와 수치 근거를 쓰세요. Heritability와 환경이 유지될 때 trait distribution의 변화 하나를 예측하고, 이 자료로 speciation을 확정하기 어려운 이유를 쓰세요.',
 answer:'Disruptive selection(1점). Small 92가 intermediate 45보다 높음(1점). Large 88도 intermediate보다 높음(1점). Extremes의 상대 빈도나 variance가 증가할 수 있음(1점). Reproductive isolation 자료가 없음(1점).',
 teach:'학생에게 같은 평균을 가진 종 모양과 양쪽 봉우리 그림을 비교하게 해요. “평균이 같으니 아무 일도 없었다”가 왜 성립하지 않는지 variance를 짚어 설명하게 해요.'
 },apSelection);

addApLesson('artificial-selection','Artificial Selection',
 'Topic 7.3. 사람들이 번식에 참여할 개체를 선택할 때 heritable traits의 분포가 어떻게 달라지는지 설명해요.',
 '가상의 식용 plants에서 큰 seeds의 비율','Large-seed plants (%)',100,[
 ['Generation 0','Selected line 30%, comparison line 30%. 처음 분포는 같아요.',[['Selected',30],['Comparison',30]]],
 ['Generation 2','Selected 51%, comparison 33%.',[['Selected',51],['Comparison',33]]],
 ['Generation 4','Selected 72%, comparison 35%. 마지막 간격은 37 percentage points예요.',[['Selected',72],['Comparison',35]]]
 ],[
 ['1. 누가 번식 기회를 정하나요?','Artificial selection에서는 사람이 바라는 trait을 가진 개체를 번식에 더 많이 이용해요. 큰 seeds를 만드는 plants만 다음 세대 부모로 정하는 상황을 생각해요.',
 'Natural selection과 공통으로 variation과 differential reproduction이 필요해요. Artificial selection에서는 사람이 선호하는 기준이 어떤 individuals를 번식시키는지 직접 좌우할 수 있어요.'],
 ['2. 선택에 대한 반응에는 heritability가 필요해요','가장 큰 seed를 가진 parents를 골라도 그 크기가 전적으로 물 공급이나 토양 차이 때문이라면, 같은 환경에서 자란 다음 세대가 더 큰 phenotype을 보인다고 기대하기 어려워요.',
 'Seed size에 전달되는 genetic variation이 있다면 큰 phenotype을 가진 parents가 번식에 더 기여할 때 다음 세대의 평균이나 일정 기준을 넘는 비율이 바뀔 수 있어요.'],
 ['3. 대조군과 시작 상태','두 lines 모두 generation 0에서 30%로 시작하고 같은 환경에서 자라요. Selected line은 큰 seeds를 낸 parents를 선택하지만 comparison line은 seed size에 따라 parents를 고르지 않는 모형이에요.',
 'Generation 4에서 차이는 72−35 = 37 percentage points예요. 변화량을 각각 보면 selected +42 points, comparison +5 points예요. 대조군도 조금 바뀔 수 있으므로 선택한 line 하나만 추적할 때보다 비교할 정보가 많아요.'],
 ['4. 선택과 함께 달라질 수 있는 것','원하는 trait에 영향을 주는 genes가 다른 trait에도 영향을 주거나, 두 traits에 관여하는 loci가 linked되어 있으면 다른 trait이 같이 바뀔 수 있어요. 식용 plants의 seed 크기와 발아 시기 데이터를 함께 살펴보는 이유예요.',
 '적은 수의 parents만 계속 사용하면 genetic diversity가 감소할 수 있어요. Climate나 재배 환경이 달라졌을 때 성과가 같은지 확인하려면 새로운 조건에서도 trait과 reproduction을 비교해요.']
 ],['선택되지 않은 line도 변화해요','Comparison line이 30%에서 35%로 바뀌면 가능한 설명은?','Random sampling, 환경에 따른 phenotype 차이 등이 가능해요. 시작과 환경을 맞춘 독립 lines를 여러 개 비교하면 선택 효과를 보기 쉬워요.'],[
 ['Artificial selection의 구분점은?','사람이 번식에 더 많이 기여할 개체를 선택한다.','환경이 phenotype을 전혀 바꾸지 못한다.','Heritable variation이 필요 없다.','개체가 얻은 모든 특징이 유전된다.','다음 세대 부모를 선택하는 기준을 보세요.'],
 ['두 selection 방식의 공통점은?','Heritable variation에서 reproductive contribution이 달라진다.','사람이 반드시 존재한다.','Genetic variation이 항상 즉시 증가한다.','모든 descendants가 같은 phenotype이다.','세대 사이 변화에 관한 설명이에요.'],
 ['Generation 4의 두 lines 차이는?','37 percentage points','42 percentage points','5 percentage points','107 percentage points','72−35 = 37이에요.'],
 ['Selected line의 시작 대비 절대 증가는?','42 percentage points','37 percentage points','30 percentage points','72 percentage points','72−30 = 42예요.'],
 ['큰 seed가 환경 때문에만 생긴 차이라면?','같은 환경의 offspring에서 선택 반응이 약할 수 있다.','Offspring 모두가 반드시 큰 seed를 만든다.','무조건 모든 alleles가 바뀐다.','Environment와 phenotype은 무관하다.','전달되는 variation이 중요해요.'],
 ['Comparison line 선택에서 유지할 조건은?','비슷한 환경과 시작 상태, size에 따른 parent 선택은 하지 않음','Comparison만 전혀 다른 물과 온도 사용','모든 plants를 다른 세대에서 측정','처음과 끝의 기준을 바꿈','대조는 selection 방식의 차이를 분리해요.'],
 ['원하는 trait 이외의 trait도 달라진 이유가 될 수 있는 것은?','Linkage 또는 pleiotropy','Allele가 없어서만','모든 offspring의 환경이 반드시 동일하지 않아서만','Population이 진화할 수 없어서','관련 traits가 함께 달라질 수 있어요.'],
 ['소수의 부모만 오래 선택할 때 확인할 것은?','Genetic diversity','Seeds의 색만','꽃 이름만','염기 하나의 이름만','Parent 수와 variation 보존을 살펴요.']
 ],{
 source:apBioChapter('Understanding Evolution','18-1-understanding-evolution'),
 goal:'Artificial selection의 원리와 대조군을 포함한 세대 자료를 해석한다.',
 prompt:'두 lines가 30%에서 시작해 selected 72%, comparison 35%가 됐어요. 각 변화량을 구하세요. Explain 차이가 계속 나타나려면 trait에 어떤 성질이 있어야 하는지 설명하고, comparison line의 역할과 추가 측정 하나를 쓰세요.',
 answer:'Selected +42 points(1점), comparison +5 points(1점). Trait variation이 어느 정도 heritable(1점). 비선택 상태의 변화와 비교해 selection 효과를 평가(1점). Genetic diversity 또는 correlated trait를 세대별 측정(1점).',
 teach:'양쪽 모형에서 같은 종의 plants를 그리고, 어느 개체에 부모 표시를 붙이는지 학생이 선택하게 해요. 부모의 큰 seed가 물 때문일 경우와 유전되는 차이일 경우를 비교해 다음 세대를 각각 예측하게 해요.'
 },apSelection);

addApLesson('population-genetics','Population Genetics',
 'Topic 7.4. Allele frequency를 직접 계산하고, 같은 변화가 selection, genetic drift 또는 gene flow로 어떻게 생길 수 있는지 비교해요.',
 '같은 diploid population의 가상 변화','Allele A frequency (%)',100,[
 ['Initial population','AA 36, Aa 48, aa 16. 120/200 = 60%.',[['A',60],['a',40]]],
 ['After bottleneck','무작위로 남은 10개체: AA 5, Aa 5, aa 0. A 15/20 = 75%.',[['A',75],['a',25]]],
 ['After arrivals','이후 aa 5개체가 유입되어 교배에 참여한다고 가정해요. A 15/30 = 50%.',[['A',50],['a',50]]]
 ],[
 ['1. Gene pool에서 allele copies 세기','Diploid population의 한 autosomal locus에서 N개체에는 2N allele copies가 있어요. A의 frequency는 (2×AA 개체 수 + Aa 개체 수)/(2N)이에요.',
 'AA 36, Aa 48, aa 16이면 A copies는 72+48 = 120, 전체는 200이에요. A frequency 0.60, a frequency 0.40이에요. Aa frequency 0.48이나 dominant phenotype frequency 0.84와는 다른 값이에요.'],
 ['2. Genetic drift는 무작위 표본 효과예요','번식에 기여하는 allele copies는 매 세대 유한한 표본이에요. Neutral alleles라도 우연히 많이 또는 적게 전달될 수 있어요. Population이 작을수록 이 차이가 비율에 더 크게 나타나는 경향이 있어요.',
 'Bottleneck은 기존 population의 크기가 크게 줄어드는 상황, founder effect는 소수 개체가 새 population을 시작하는 상황이에요. 둘 다 원래 집단의 allele 조합을 그대로 담지 못할 수 있어요.'],
 ['3. Gene flow와 mutation','Gene flow는 populations 사이 이동과 번식을 통해 alleles가 전달되는 일이에요. 두 populations에서 allele 비율이 다르면 이동 후 섞일 때 지역 gene pool의 비율이 달라질 수 있어요.',
 'Mutation은 새로운 alleles가 생기는 경로예요. Selection과 drift는 존재하는 alleles의 비율도 바꿀 수 있어요. 같은 결과를 보고 어떤 과정이 있었는지 알려면 새 allele의 발생, 이동, survival이나 reproductive data를 찾아요.'],
 ['4. 가상 사건을 계산하고 설명하기','Bottleneck에서는 살아남은 10개체에 A 15 copies가 있어 frequency가 75%예요. A가 살아남는 데 도움을 주었다는 가정 없이도 표본에 우연히 더 많을 수 있어요.',
 'aa 5개체가 도착해 번식 집단에 포함되면 A copies는 15로 같지만 total copies는 20에서 30이 돼 50%예요. Frequency는 분자만 바뀌어야 변하는 값이 아니에요.'],
 ['5. Selection을 뒷받침하려면','여러 독립 populations에서 같은 환경에 놓였을 때 같은 heritable trait이 일관되게 더 많은 offspring을 남기면 selection 설명이 강화돼요. Drift라면 변화 방향이 replicate마다 다를 수 있어요.',
 '한 population에서 세대별 frequency만 얻었다면 한 가지 process로 단정하지 않아요. Population size, migration, 환경 차이, phenotype별 reproduction을 함께 보고 가능한 설명을 좁혀요.']
 ],['무작위와 유리함','Bottleneck 뒤 A가 60%에서 75%로 커졌어요. 무엇이 있어야 selection 가설을 더 직접적으로 검토할 수 있나요?','A 또는 관련 heritable phenotype에 따라 정상 조건에서 survival이나 offspring 수가 체계적으로 달랐는지 봐요.'],[
 ['AA 36, Aa 48, aa 16의 A copies는?','120','84','36','200','2×36+48이에요.'],
 ['Initial A frequency는?','0.60','0.36','0.48','0.84','120/200이에요.'],
 ['작은 population에서 상대적으로 강해지기 쉬운 과정은?','Genetic drift','Alleles가 전부 새로 생기는 mutation만','Gene flow가 항상 증가','All populations가 동일해지는 현상','표본 오차가 비율에서 커질 수 있어요.'],
 ['소수 개체가 새 population을 시작하는 효과는?','Founder effect','Bottleneck만','Directional selection만','Random mating','원래 gene pool 일부가 새 집단을 형성해요.'],
 ['Bottleneck 뒤 A 15/20의 frequency는?','75%','60%','50%','15%','15 ÷ 20이에요.'],
 ['aa 5개체 합류 후 A의 분자와 분모는?','15/30','25/30','15/20','20/30','A는 그대로, 전체는 10 copies 늘어요.'],
 ['Population 사이 이동과 번식으로 allele이 전달되는 것은?','Gene flow','Drift만','Mutation만','Independent assortment만','Migration 뒤 reproductive contribution을 보세요.'],
 ['한 allele이 증가했다는 사실만으로 확정하기 어려운 것은?','Natural selection이 유일한 원인이다.','Frequency가 달라졌다는 것','분자와 분모를 세었다는 것','두 값의 차이','Selection, drift, gene flow가 모두 frequency를 바꿀 수 있어요.']
 ],{
 source:apBioChapter('Population Genetics','19-1-population-evolution'),
 goal:'Genotype count에서 allele frequency를 구하고 evolution의 서로 다른 메커니즘을 비교한다.',
 prompt:'AA 5, Aa 5, aa 0인 집단의 A frequency를 계산하세요. aa 5개체가 번식 집단에 합류하면 어떻게 달라지나요? 두 과정 중 유입과 bottleneck의 작동 원리를 구분하고, selection을 추가로 평가할 지표를 쓰세요.',
 answer:'15/20 = 0.75(1점). 합류 후 15/30 = 0.50(1점). 유입은 gene flow(1점). Bottleneck에선 allele copies가 작은 무작위 표본에 남을 수 있음(1점). Trait별 reproduction 또는 survival을 비교(1점).',
 teach:'흰콩과 검은콩을 섞고 눈을 감고 몇 개만 남겨요. 원래 비율과 달라도 색이 유리해서 남았다는 증거인지 학생에게 묻고, 그 다음 다른 그릇에서 콩을 넣는 gene flow와 구분해요.'
 },apSelection);

addApLesson('hardy-weinberg','Hardy–Weinberg Equilibrium',
 'Topic 7.5. p와 q를 genotype 비율과 구분하고, 관측 자료로 equilibrium 모형의 예측을 검토해요.',
 '같은 allele frequency인 가상 population의 genotype 비교','Genotype frequency (%)',70,[
 ['Expected under HWE','p=0.60, q=0.40이면 AA 36%, Aa 48%, aa 16%.',[['AA',36],['Aa',48],['aa',16]]],
 ['Observed near expectation','200개체의 74/92/34는 37%/46%/17%. 같은 p에서 기대값에 가까운 표본이에요.',[['AA',37],['Aa',46],['aa',17]]],
 ['Observed heterozygote deficit','200개체의 92/56/52는 46%/28%/26%. p=0.60은 같아도 Aa가 20 percentage points 적어요.',[['AA',46],['Aa',28],['aa',26]]]
 ],[
 ['1. 두 식은 다른 대상을 세어요','한 diploid locus의 두 alleles를 A와 a로 두고, allele frequencies를 p와 q라고 해요. 두 alleles가 전부라면 p+q=1이에요. Random mating 모형에서 zygote는 두 부모로부터 allele을 한 copy씩 받으므로 expected genotype frequencies는 p², 2pq, q²예요.',
 'p²+2pq+q²=1에서 p²은 AA, 2pq는 Aa, q²은 aa예요. A가 첫 부모에서 오는 경우(pq)와 둘째 부모에서 오는 경우(qp)가 둘 다 heterozygote이므로 합이 2pq예요.'],
 ['2. 어떤 가정을 사용하는지 확인해요','세대 사이 allele frequencies가 유지되는 기본 모형은 large population(무시할 만한 drift), random mating, selection 없음, migration 없음, mutation 없음이라는 조건을 둬요.',
 'Nonrandom mating은 heterozygote 비율을 바꿔도 같은 시점의 allele frequency가 그대로일 수 있어요. Genotype proportions가 모형의 예상과 맞지 않는다는 주장과, 세대 사이에 allele frequency가 바뀌었다는 주장을 구분해요.'],
 ['3. 주어진 값에 맞게 계산을 시작해요','Genotype counts가 주어지면 q=(2×aa+Aa)/(2N)로 직접 구할 수 있어요. 모형의 성립을 가정하고 recessive phenotype frequency가 0.16만 주어졌다면 q²=0.16, q=0.40, p=0.60이에요.',
 '0.16이 “aa의 비율”인지 “a allele의 비율”인지 확인해요. Allele a가 0.16이면 이미 q를 준 것이므로 제곱근을 취하지 않아요. Recessive phenotype을 aa로 읽는 계산은 표현형이 genotype을 정확히 반영한다는 가정도 필요해요.'],
 ['4. 관측값과 기대값을 각각 그려요','200개체에서 observed AA 92, Aa 56, aa 52이면 A copies는 2×92+56 = 240, p=240/400=0.60이에요. 따라서 expected counts는 72, 96, 32입니다.',
 'Observed와 expected가 다르면 표본 오차를 고려해요. χ² = Σ(O−E)²/E = 400/72 + 1600/96 + 400/32 ≈ 34.72예요. 세 범주에서 합계 제약 하나와 자료에서 추정한 p 하나를 빼면 df=1이에요. α=0.05의 기준 3.84보다 커서 이 자료에서는 HWE genotype proportions 가설을 reject해요.'],
 ['5. Reject한 다음에도 남는 질문','Heterozygote deficit은 nonrandom mating이나 서로 allele frequencies가 다른 subpopulations를 한 표본으로 합친 상황 등과 일치할 수 있어요. 단일 시점의 genotype 자료로 원인을 확정하지 않아요.',
 '실제 allele frequency 변화가 궁금하면 같은 locus를 여러 세대에 걸쳐 표집해 p와 q를 비교해요. HWE 가설을 reject하지 못하더라도 모든 evolutionary forces가 없었다는 증명으로 읽지 않아요.']
 ],['같은 p, 다른 2pq','Observed에서 p=0.60인데 Aa가 28%예요. p가 같다는 것과 HWE를 만족한다는 것이 왜 다른가요?','p는 A copies의 비율이에요. HWE는 주어진 p와 q가 random mating을 할 때의 genotype 조합 비율을 추가로 예측해요.'],[
 ['p+q=1의 두 항은 무엇인가요?','Allele frequencies','Genotype frequencies 두 개만','Phenotypes의 절대 개체 수','Reproduction rates','두 alleles인 모형의 전체 copies 합계예요.'],
 ['p=0.60, q=0.40에서 expected Aa는?','0.48','0.24','0.36','0.16','2pq = 2×0.60×0.40이에요.'],
 ['HWE이고 recessive phenotype이 16%이면 q는?','0.40','0.16','0.60','0.84','q²=0.16이므로 제곱근이에요.'],
 ['92 AA, 56 Aa, 52 aa의 p는?','0.60','0.46','0.28','0.74','(184+56)/400 = 0.60이에요.'],
 ['200개체에서 p=0.60, q=0.40일 때 expected aa 수는?','32','80','52','16','0.16×200 = 32예요.'],
 ['Observed Aa 56, expected 96이면 관측된 heterozygotes가 몇 개 부족한가요?','40개','20개','56개','152개','96−56 = 40개예요.'],
 ['Nonrandom mating과 allele frequency는?','Genotype proportions가 달라져도 allele frequency는 같을 수 있다.','항상 p가 즉시 0이 된다.','Genotype proportions는 바뀔 수 없다.','p와 q의 합이 반드시 2가 된다.','같은 allele copies도 다르게 짝지어질 수 있어요.'],
 ['χ²≈34.72, 기준 3.84라면 무엇을 말할 수 있나요?','이 표본은 HWE genotype 기대값과 유의하게 다르다.','Nonrandom mating만이 유일한 원인이다.','p가 전 세대에 비해 바뀌었다는 증거가 충분하다.','Evolutionary forces가 전혀 없다.','검정은 관측과 기대의 차이를 평가해요.']
 ],{
 source:apBioChapter('Population Evolution','19-1-population-evolution'),
 goal:'Allele와 genotype frequencies를 계산하고 HWE의 예측과 검정 결과를 해석한다.',
 prompt:'200개체에 92 AA, 56 Aa, 52 aa가 있어요. Calculate p와 q, expected counts와 χ². 기준값 3.84(df=1)를 사용해 모형을 평가하고, 이 자료로 한 가지 원인을 확정할 수 없는 이유를 설명하세요.',
 answer:'p=0.60, q=0.40(1점). Expected 72 AA, 96 Aa, 32 aa(1점). χ²≈34.72(1점). 34.72>3.84라 HWE 기대값 가설 reject(1점). Nonrandom mating 또는 population structure 등 여러 원인이 가능하고 한 시점의 관측만으로 원인을 구분할 수 없음(1점).',
 teach:'학생에게 p, p², 2pq를 각각 “무엇을 세니?”라고 묻고 allele card와 genotype pair를 동시에 그리게 해요. 0.16을 바로 q라고 적으면 그것이 allele인지 genotype인지 먼저 표시하게 하세요.'
 },apSelection);

addApLesson('evidence-of-evolution','Evidence of Evolution',
 'Topic 7.6. Fossils, anatomy, biogeography와 molecular data가 각각 어떤 진화 예측을 시험하는지 비교해요.',
 '가상 taxa의 두 독립 DNA 구간과 morphology 비교','Recorded differences',22,[
 ['A versus B','DNA region 1에서 3, region 2에서 4, morphology에서 2개 차이.',[['Region 1',3],['Region 2',4],['Morphology',2]]],
 ['A versus C','DNA regions에서 12·14, morphology에서 2개 차이. 겉모양은 A–B와 같은 점수예요.',[['Region 1',12],['Region 2',14],['Morphology',2]]],
 ['A versus D','DNA regions에서 18·19, morphology에서 8개 차이.',[['Region 1',18],['Region 2',19],['Morphology',8]]]
 ],[
 ['1. Fossil은 변화의 순서와 시기를 제약해요','Fossil은 과거 생물의 형태와 그 형태가 존재했던 시기에 대한 직접적인 증거예요. 상대적 지층 순서와 radiometric dating을 함께 쓰면 어떤 trait이 먼저 나타났는지 검토할 수 있어요.',
 'Transitional fossil은 오래된 계통과 뒤에 나타나는 그룹의 특징이 섞인 모습을 보일 수 있어요. 반드시 살아 있는 그룹의 직접 조상이라는 뜻은 아니며, fossil이 없는 지층에서 해당 생물이 없었다고 단정하기도 어려워요.'],
 ['2. Homology와 analogy','사람 팔과 고래 flipper의 안쪽 뼈 배열은 기능이 달라도 공통 조상에서 물려받은 homologous structure로 해석할 수 있어요. 새 날개와 곤충 날개의 비행 기능은 독립적으로 발달한 analogous feature예요.',
 '비슷한 환경에서 비슷한 기능이 독립적으로 생기는 convergent evolution 때문에 겉모양 하나로 관계를 결정하기 어려워요. 비교할 trait을 “날개가 있다”보다 구체적으로 정의하고 내부 구조와 발달도 같이 봐요.'],
 ['3. 지리 분포와 분자 비교','Biogeography는 종의 분포를 지질 역사, barrier, dispersal과 함께 읽어요. 여러 섬의 plants가 비슷한 기후의 멀리 떨어진 종보다 가까운 대륙의 종과 여러 traits를 공유한다면 colonization 뒤 divergence와 일치할 수 있어요.',
 'Molecular data는 homologous DNA 또는 protein regions를 정확히 맞춰 차이를 세어요. 여러 독립 regions에서 같은 grouping이 반복되면 한 region만 비교할 때보다 설명을 검토할 재료가 많아져요.'],
 ['4. 서로 다른 증거가 충돌할 때','A–B와 A–C의 morphology 차이는 둘 다 2인데, DNA region 1에서 A–B는 3, A–C는 12예요. Region 2도 A–B가 더 비슷해요. 두 DNA regions는 모델에서 A–B의 더 가까운 관계를 지지해요.',
 'Genes마다 변하는 속도가 다르고 sampling이나 alignment에도 영향이 있어요. Morphology count와 base differences를 단위를 무시하고 그냥 더하지 말고, 각각 어떤 특징을 비교했고 왜 차이가 생길 수 있는지 설명해요.']
 ],['같은 기능인가, 같은 구조인가','두 동물에 모두 “날개”가 보인다면 공유 조상의 증거로 바로 쓸 수 있나요?','비행 기능만 같을 수 있어요. 내부 구조, 발달과 분자 자료를 비교해 homology인지 독립적으로 생긴 analogy인지 검토해요.'],[
 ['Fossils가 직접 알려줄 수 있는 것은?','과거 특정 시기에 보였던 구조','현재 모든 species의 완전한 genome','직접 조상 관계를 항상 확정','진화의 목표','형태와 연대가 가능한 설명을 제약해요.'],
 ['고래 flipper와 사람 팔의 유사한 뼈 배열은?','Homology의 근거','같은 기능만을 보여주는 analogy','공통 조상이 없다는 증거','같은 현재 환경의 증거','내부 배열이 계통 정보를 줄 수 있어요.'],
 ['새와 곤충의 날개에서 비행 기능의 유사성은?','Analogy와 일치','반드시 같은 날개 구조의 공통 조상','같은 DNA sequence의 직접 증거','Evolution이 멈췄다는 증거','비슷한 기능이 독립적으로 생길 수 있어요.'],
 ['A–B와 A–C의 region 1 차이 수 간격은?','9','12','3','15','12−3 = 9예요.'],
 ['두 DNA regions의 자료가 지지하는 비교는?','A–B가 A–C보다 가깝다.','A–D가 가장 가깝다.','A–B와 A–C가 모든 지표에서 같다.','Morphology 차이만으로 결정된다.','두 독립 구간에서 A–B의 차이가 적어요.'],
 ['Biogeography의 근거가 될 자료는?','섬과 인접 대륙 사이 종의 분포 및 유사성','한 개체의 나이만','특정 gene length만','두 종의 이름 철자','공간과 역사에 관한 자료예요.'],
 ['Fossil이 특정 지층에 없다는 결과 해석은?','보존·발견 한계가 있을 수 있다.','그 생물이 존재하지 않았음이 확정됐다.','모든 fossils가 같은 시기에 생겼다.','과거 형태는 조사할 수 없다.','관측되지 않은 이유를 비교해요.'],
 ['더 강한 ancestry 비교에는?','독립적인 molecular regions와 구체적 anatomical traits를 함께 검토한다.','가장 마음에 드는 trait 한 개만 고른다.','차이의 단위와 자료 출처를 무시한다.','외형이 비슷하면 나머지 자료를 버린다.','서로 다른 증거의 일치와 차이를 함께 봐요.']
 ],{
 source:apBioChapter('Understanding Evolution','18-1-understanding-evolution'),
 goal:'서로 다른 evolutionary evidence를 비교하고 각 자료의 한계를 설명한다.',
 prompt:'A–B와 A–C의 DNA 차이는 각각 3/4와 12/14이고 morphology 차이는 둘 다 2예요. 더 가까운 relationship에 대한 claim과 두 수치 근거를 쓰세요. Morphology가 같은 비율로 달라지지 않을 이유와 추가 근거 하나를 쓰세요.',
 answer:'A–B가 더 가깝다는 가설(1점). Region 1의 3 대 12(1점). Region 2의 4 대 14(1점). Convergent morphology나 다른 evolutionary rates 등 가능한 이유(1점). 추가 homologous region 또는 독립적 해부·fossil 자료 제시(1점).',
 teach:'학생에게 두 외형 그림과 별도의 DNA 자료를 주고, “어느 두 종이 닮아 보이나?”와 “어느 분기 가설을 더 지지하지?”에 각각 근거를 한 줄씩 쓰게 해요.'
 },apSelection);

addApLesson('common-ancestry','Common Ancestry',
 'Topic 7.7. 여러 생물이 공유하는 분자 장치와 shared derived traits가 어떤 범위의 common ancestry를 뒷받침하는지 설명해요.',
 '가상 taxa에서 shared traits가 만드는 nested groups','Number of taxa',8,[
 ['Basic cellular traits','모델의 여섯 taxa 모두 ribosomes와 DNA inheritance를 공유해요.',[['Taxa sharing traits',6]]],
 ['Derived trait X','여섯 중 네 taxa가 derived trait X를 공유해요.',[['Taxa sharing traits',4]]],
 ['Derived trait Y within X','X group 중 두 taxa만 trait Y를 공유해요. 더 작은 nested group이에요.',[['Taxa sharing traits',2]]]
 ],[
 ['1. Shared cellular machinery에서 출발하기','알려진 cellular life는 DNA에 hereditary information을 저장하고, RNA와 ribosome을 통한 protein synthesis를 사용해요. Genetic code도 매우 넓게 공유되며 일부 예외가 있어요.',
 '서로 먼 생물이 같은 여러 기본 장치를 공유하는 것은 이 장치들이 매우 오래된 common ancestry에서 물려왔다는 설명을 지지해요. 현재의 단순해 보이는 종을 다른 현생 종의 조상으로 자동 지정하지 않아요.'],
 ['2. Ancestral과 derived는 비교 범위에 따라 달라요','Shared ancestral trait은 넓은 비교 집단에 이미 있었던 특징, shared derived trait은 주어진 비교에서 한 내부 lineage에 새로 나타난 특징이에요.',
 '예를 들어 새와 다른 여러 vertebrates의 backbone은 공통 조상 근거이지만 새 안의 더 가까운 관계만 구분하는 데 정보량이 작아요. 여러 종 중 한 subgroup이 공유하는 새 trait을 찾으면 더 좁은 관계를 판별할 수 있어요.'],
 ['3. Nested groups가 만드는 예측','모형에서 여섯 taxa가 기본 traits를 공유하고, 네 taxa가 trait X, 그중 둘이 Y를 공유해요. X가 먼저, Y가 이후에 한 branching lineage에서 나타난 모델로 자료를 설명할 수 있어요.',
 '같은 trait이 독립적으로 생기거나 일부 descendants가 trait을 잃을 수 있어요. 한 trait에만 의존하기보다 다른 traits에서도 같은 nested pattern이 나오는지 확인해요.'],
 ['4. Common ancestor에 관해 무엇을 말할 수 있나요?','공통 조상은 descendant lineages가 갈라지기 전의 lineage를 나타내요. 공통 조상의 역할을 설명하려면 “A가 B로 변했다” 대신 “A와 B가 공통 조상에서 분기했다”고 쓰는 것이 정확한 경우가 많아요.',
 '공유 molecular trait을 기준으로 공통 조상을 추론해도 조상의 모든 phenotype을 알 수는 없어요. 여러 descendants의 traits와 outgroup을 함께 보면 어떤 trait state가 더 일찍 있었는지 추론할 수 있어요.']
 ],['모두 가진 trait을 쓰는 질문','모두가 ribosome을 갖는다는 사실로 여섯 taxa 중 가장 가까운 쌍을 고를 수 있나요?','넓은 common ancestry에는 근거지만 그 안의 쌍을 가르려면 subgroup이 공유하는 derived traits가 필요해요.'],[
 ['Cellular life의 넓은 common ancestry 근거는?','여러 계통에서 공유되는 ribosomes와 genetic code','모든 개체가 같은 몸 크기','모든 cells가 chloroplast 보유','모든 gene sequence가 동일','기본 molecular machinery의 반복이 근거예요.'],
 ['좁은 lineage를 구분하는 데 더 직접적인 특징은?','그 subgroup이 공유하는 derived trait','모든 taxa가 동일하게 가진 trait만','비교 대상에 없는 특징','같은 이름 철자','큰 group 내부의 공유 변화가 도움이 돼요.'],
 ['Trait X 4개 중 trait Y 2개의 패턴은?','Nested group','모든 species가 독립 기원','Y가 X 바깥에만 존재','Ancestor가 현재 종이라는 확증','작은 group이 큰 group 안에 있어요.'],
 ['공통 조상에 관한 적절한 표현은?','두 현생 lineages가 공유 조상에서 분기했다.','현재의 한 종이 자동으로 다른 현대 종의 조상이다.','현생 taxa는 모두 같은 ancestor와 같은 모습이다.','조상은 진화를 멈춘 개체다.','Ancestor와 modern tips를 구분해요.'],
 ['Trait 하나의 뜻을 비교할 때 필요한 것은?','어떤 taxa를 비교하는지','종의 이름 길이','가설의 순서 무관','항상 동일한 trait label','Derived 여부는 비교 기준에 따라 달라져요.'],
 ['X를 공유하는 taxa 수와 Y를 공유하는 taxa 수의 차이는?','2','4','6','8','4−2 = 2예요.'],
 ['한 종에서만 trait이 사라졌을 때 가능한 설명은?','Trait loss','공통 조상이 없어짐','모든 molecular data가 불가능','아무 변화도 없음','Traits는 gain뿐 아니라 loss도 생길 수 있어요.'],
 ['공통 조상의 정확한 phenotype을 알고 싶을 때 필요한 것은?','Descendants와 outgroup의 추가 trait 자료','공유 ribosome 유무만','현재 종의 몸무게 한 번','Classification 이름만','근거가 부분적이라는 점을 밝혀요.']
 ],{
 source:apBioChapter('Determining Evolutionary Relationships','20-2-determining-evolutionary-relationships'),
 goal:'Shared ancestral traits와 derived traits가 지지하는 관계의 범위를 설명한다.',
 prompt:'여섯 taxa 모두 ribosomes, 네 taxa는 X, X를 가진 taxa 중 둘은 Y를 공유해요. 세 수준이 지지하는 관계를 설명하고, ribosomes만으로 가까운 두 taxa를 고르기 어려운 이유와 추가 evidence 하나를 쓰세요.',
 answer:'Ribosomes는 넓은 common ancestry 근거(1점). X가 네 taxa subgroup을 지지(1점). Y가 그 안의 두 taxa subgroup을 지지(1점). Ribosomes가 전부에 있어 subgroup 차이를 주지 않음(1점). 독립적 derived trait 또는 homologous sequence 비교(1점).',
 teach:'모든 카드에 ribosome 표식을 붙인 다음 네 카드에 X, 그중 두 카드에 Y를 붙여요. 학생이 원을 겹쳐 그리면서 어느 표시가 더 좁은 관계에 쓰이는지 설명하게 해요.'
 },apSelection);

addApLesson('continuing-evolution','Continuing Evolution',
 'Topic 7.8. 여러 세대의 population data로 evolution이 현재도 일어나는지 확인하고 다른 원인을 비교해요.',
 '두 환경의 가상 island plant에서 allele K 추적','K allele frequency (%)',85,[
 ['Generation 0','Dry 40%, moist 40%. 같은 값에서 시작해요.',[['Dry',40],['Moist',40]]],
 ['Generation 3','Dry 52%, moist 39%.',[['Dry',52],['Moist',39]]],
 ['Generation 6','Dry 67%, moist 42%. Dry의 시작 대비 변화는 +27 percentage points.',[['Dry',67],['Moist',42]]]
 ],[
 ['1. Evolution은 조사 가능한 세대 변화예요','특정 locus에서 allele frequency가 여러 generations에 걸쳐 변하면 그 locus에서 population evolution이 일어났다고 말할 수 있어요. 현대 populations도 environment가 달라지고 genes를 전달하므로 계속 진화할 수 있어요.',
 '한 개체의 일시적 physiological response와 세대 사이 genetic frequency change를 구분해요. 같은 population에서 비슷한 방법으로 여러 generation을 관측하는 것이 중요해요.'],
 ['2. 변하는 환경에서 selection의 방향도 바뀔 수 있어요','가상 식물에서 K와 연결된 trait이 건조한 조건에서 더 많은 offspring과 관련될 수 있어요. 습한 조건에서는 이점이 작거나 비용이 더 클 수 있어요.',
 '자료의 dry line은 40→67%, moist line은 40→42%예요. 이런 차이는 환경에 따른 selection 가설과 일치해요. Migration이나 각 line의 표본 크기도 비교해야 다른 설명을 줄일 수 있어요.'],
 ['3. Replicates는 방향의 일관성을 시험해요','Dry population을 여러 개 관측했는데 각각 K가 비슷한 방향으로 늘고 moist에서는 여러 방향으로 작게 움직인다면 조건에 따른 차이를 더 강하게 검토할 수 있어요.',
 '같은 population에서 개체를 여러 번 세는 것은 측정 정밀도를 높일 수 있지만, 독립 population을 여러 개 관측하는 것과 다른 종류의 근거예요. Selection을 주장하려면 K 또는 관련 trait과 reproductive success의 관계도 비교해요.'],
 ['4. 환경이 다시 달라지면?','Dry에서 늘어난 allele이 이후 기후가 moist로 바뀌어도 계속 증가한다고 보장할 수 없어요. 상대 fitness가 바뀌면 정체하거나 감소할 수 있어요.',
 'Population에 variation이 거의 없거나 환경 변화가 빠르면 adaptation이 충분히 일어나기 전에 population size가 줄 수 있어요. Evolution은 개체의 필요를 예측해서 작동하는 과정이 아니에요.']
 ],['퍼센트와 percentage points','40%에서 67%로 변한 수치를 percentage points로 쓰면?','27 percentage points예요. 시작 대비 상대 증가율은 27/40×100 = 67.5%예요.'],[
 ['여러 generation 사이 evolution의 직접 지표는?','한 locus의 allele frequency 변화','한 개인의 수분량 변화','하루 동안 기온 변화만','같은 개체의 나이 증가','Population의 genetic composition을 봐요.'],
 ['Dry line의 시작 대비 절대 변화는?','27 percentage points','67 percentage points','40 percentage points','25 percentage points','67−40 = 27이에요.'],
 ['Generation 6의 dry와 moist 간격은?','25 percentage points','27 percentage points','42 percentage points','109 percentage points','67−42 = 25예요.'],
 ['Selection 가설에 더 직접적인 추가 근거는?','Dry에서 K와 연결된 phenotype이 더 많은 offspring을 남긴다.','K 이름에 같은 철자가 있다.','두 환경의 실험 색이 다르다.','Population count를 기록하지 않는다.','Heritable trait과 reproduction을 연결해요.'],
 ['독립 반복으로 더 적절한 것은?','각 환경의 독립 populations 여러 개','같은 개체를 여러 번 복사하여 세기','한 population의 최종 값 하나만 반복 보고','한 번의 그래프를 다른 색으로 저장','독립적인 집단 비교로 일관성을 확인해요.'],
 ['Moist로 환경이 바뀌면 적절한 예측은?','K의 상대 fitness에 따라 변화 방향이 달라질 수 있다.','K가 무조건 빠르게 계속 증가한다.','Allele frequency는 절대 바뀔 수 없다.','모든 개체가 즉시 K를 얻는다.','Selection pressure는 환경에 따라 달라져요.'],
 ['빈도의 상승만 보고 알기 어려운 것은?','Selection이 유일한 과정인지','상승 폭의 크기','관측한 generation 번호','두 관측값의 차이','Drift나 gene flow도 고려할 수 있어요.'],
 ['빠른 환경 변화에서 adaptation이 항상 일어나지 않는 이유는?','충분한 heritable variation이나 시간이 없을 수 있다.','환경 변화는 reproduction에 영향이 없다.','모든 populations가 무한 크기다.','Genetic variation은 어느 집단에도 없다.','선택이 작용할 자료와 세대가 필요해요.']
 ],{
 source:apBioChapter('Population Evolution','19-1-population-evolution'),
 goal:'현대 population 자료에서 allele frequency 변화를 정량화하고 selection 가설을 평가한다.',
 prompt:'K가 dry 40→67%, moist 40→42%로 변했어요. 두 변화량을 percentage points로 쓰세요. Dry에서 selection이 작용했다는 설명과 이를 평가할 추가 자료를 두 가지 제안하세요.',
 answer:'Dry +27 points(1점), moist +2 points(1점). Dry에서 K 관련 heritable phenotype이 더 많이 번식했을 가능성(1점). Genotype 또는 phenotype별 offspring 자료(1점). 독립 population 반복 또는 migration 기록 등 대안 평가 자료(1점).',
 teach:'Dry와 moist의 추세를 학생이 먼저 그린 뒤, “두 선을 보니 변화가 있었다”와 “왜 바뀌었는지 알아냈다”에 각각 어떤 자료가 필요한지 구분하게 해요.'
 },apSelection);

addApLesson('phylogeny','Phylogeny',
 'Topic 7.9. Tips의 좌우 위치 대신 most recent common ancestor를 찾고, trait matrix를 branching hypothesis로 바꿔요.',
 'Outgroup으로 정한 trait state에서 세 가상 tree 비교','Minimum model changes',9,[
 ['Tree 1 ((A,B),C)','이 가상 matrix를 설명하는 minimum changes가 3이에요.',[['Changes',3]]],
 ['Tree 2 ((A,C),B)','같은 matrix에서 최소 5 changes가 필요해요.',[['Changes',5]]],
 ['Tree 3 ((B,C),A)','같은 matrix에서 최소 6 changes가 필요해요.',[['Changes',6]]]
 ],[
 ['1. Root, nodes, tips','Root는 diagram에서 포함한 lineages의 공통 조상 방향을 보여줘요. Internal node는 그 지점에서 나온 branches의 common ancestor를 나타내고 tips는 연구자가 비교하는 taxa예요.',
 '두 tips의 관계를 알고 싶으면 각 가지를 root 방향으로 추적해 가장 먼저 만나는 node를 보세요. 종이에서 가깝게 쓰인 이름이 아니라 공유하는 most recent common ancestor(MRCA)가 관계를 결정해요.'],
 ['2. Node 회전과 clade','Node에서 가지를 돌려 좌우 tips를 바꿔도 연결 관계가 같으면 같은 topology예요. ((A,B),C)와 (C,(B,A))를 옆에 그려 같은 nodes를 찾아요.',
 'Clade는 공통 조상 하나와 그 조상의 모든 descendants를 포함해요. ((A,B),C)에서 A와 B는 clade를 이루지만, A와 C만 고르면 그 둘의 조상 아래 있는 B가 빠져요.'],
 ['3. Trait matrix에서 tree 만들기','가상 outgroup은 X=0, Y=0, Z=0이에요. A=110, B=111, C=100으로 주어지면 X=1은 A/B/C all ingroup을, Y=1은 A/B만을, Z=1은 B branch를 지지해요.',
 'X를 공통 ingroup branch, Y를 A–B 내부 branch, Z를 B tip 쪽에 표시해요. Outgroup은 비교 그룹 밖의 가까운 계통으로, 어떤 trait state가 비교 기준에서 ancestral일지 추론하는 데 도움을 줘요.'],
 ['4. Parsimony는 한 판단 기준이에요','같은 자료를 설명하는 두 trees가 있다면 maximum parsimony는 필요한 변화의 수가 적은 tree를 우선해요. 위 그래프는 별도 가상 matrix에서 3, 5, 6 changes를 비교해요.',
 'Trait의 convergence나 loss가 빈번하면 단순히 가장 적은 변화만 생각하는 모형의 결론이 실제 계통과 다를 수 있어요. 새로운 fossils, 추가 sequence regions, 다른 evolutionary models로 tree를 다시 검토할 수 있어요.'],
 ['5. 길이와 polytomy 읽기','Cladogram에서 가지 길이 자체에 변화량이나 시간을 표시하지 않을 수 있어요. Scale bar나 시간축이 있을 때 표시한 단위에 맞춰 길이를 해석해요.',
 '한 node에서 세 가지 이상이 갈라지는 polytomy는 branching 순서가 자료로 해결되지 않은 상태를 나타낼 수 있어요. 세 계통이 정확히 같은 순간에 분기했다고 자동으로 해석하지 않아요.']
 ],['Tree를 돌려 보기','((A,B),C)를 (C,(B,A))로 다시 그리면 A와 B의 relationship은?','같아요. A와 B가 공유하는 node와 C가 합류하는 node의 연결이 같아요.'],[
 ['두 tips의 가까운 관계를 판단하는 핵심은?','Most recent common ancestor','화면에 표시한 이름의 간격','글자 순서','항상 branch의 가로 길이','같이 공유하는 가장 최근 node를 확인해요.'],
 ['같은 node에서 branches를 회전시키면?','Topology가 유지된다.','반드시 common ancestor가 바뀐다.','한 종이 멸종한다.','모든 길이가 진화 시간으로 바뀐다.','연결을 따라 읽어요.'],
 ['((A,B),C)에서 clade인 것은?','A와 B','A와 C만','B와 C만','Tips는 어떤 조합도 clade가 아님','A–B ancestor의 모든 descendants에 해당해요.'],
 ['Outgroup 사용의 목적은?','Trait state의 ancestral 기준을 추정한다.','Outgroup을 항상 모든 taxa의 직접 조상으로 지정','Morphology 자료를 자동 제거','모든 tree가 같은 관계가 되게 함','비교 그룹 바깥의 가까운 lineage예요.'],
 ['Outgroup 000, A 110, B 111, C 100에서 A–B를 지지하는 것은?','Y=1','X=1만','Z=1','모든 traits가 없음','두 taxa만 Y=1을 공유해요.'],
 ['3, 5, 6 changes 중 parsimony가 우선하는 tree는?','3 changes','5 changes','6 changes','세 경우가 항상 동일','필요한 변화가 가장 적어요.'],
 ['길이에 척도가 없는 cladogram에서 판단할 수 없는 것은?','두 branch의 정확한 divergence 시간','A와 B의 node 공유 여부','Clade가 어느 descendants를 포함하는지','Tip label','Branch length 의미는 문서의 scale을 확인해요.'],
 ['Polytomy가 의미할 수 있는 것은?','여러 branching 순서가 자료로 해결되지 않았다.','세 종이 정확히 같은 순간에 분기함을 증명했다.','모든 taxa가 관계없다.','Tree에 ancestor가 없다.','자료가 추가되면 branching이 더 잘 구분될 수 있어요.']
 ],{
 source:apBioChapter('Organizing Life on Earth','20-1-organizing-life-on-earth'),
 goal:'Trait matrix에서 clades를 추론하고 node, outgroup과 parsimony를 해석한다.',
 prompt:'Outgroup 000, A 110, B 111, C 100인 X/Y/Z matrix의 rooted tree를 그리세요. X, Y, Z를 어느 branch에 놓았는지 표시하고, tree를 돌려도 관계가 유지되는 이유를 쓰세요.',
 answer:'Outgroup을 ingroup A/B/C 밖에 둔 rooted tree(1점). X를 세 taxa의 공통 ingroup branch에 둠(1점). Y를 A/B의 공통 branch에 둠(1점). Z를 B branch에 둠(1점). 회전은 nodes와 branches의 연결을 바꾸지 않음(1점).',
 teach:'실이나 끈으로 가지를 그린 뒤 A와 B의 순서만 바꾸게 해요. 어느 node가 그대로인지 먼저 짚게 하고, A와 C만 둘러싸면 B가 빠지는 이유를 설명하게 해요.'
 },apSelection);

addApLesson('speciation','Speciation',
 'Topic 7.10. 이동을 막는 barrier와 gene flow를 막는 reproductive isolation을 구별해요.',
 '가상 두 lineages의 번식 장벽 비교','Successful events (%)',100,[
 ['Same breeding conditions','Encounter 85%, successful mating given encounter 79%, viable offspring given mating 85%.',[['Encounter',85],['Mating',79],['Viability',85]]],
 ['Different breeding seasons','Encounter 15%, 조건부 mating 77%, 조건부 viability 83%.',[['Encounter',15],['Mating',77],['Viability',83]]],
 ['Low hybrid viability','Encounter 82%, 조건부 mating 76%, hybrid viability 18%.',[['Encounter',82],['Mating',76],['Viability',18]]]
 ],[
 ['1. Species를 보는 기준','Biological species concept는 자연 상태에서 번식하고 gene flow를 유지할 수 있는 populations를 함께 보며 다른 집단과의 reproductive isolation을 살펴요. 모든 개체 쌍이 서로 번식해야 한다는 뜻은 아니에요.',
 'Asexual organisms와 fossils는 이 기준에 직접 적용하기 어려워요. Morphology나 molecular phylogeny 자료를 이용하는 다른 species concepts도 있고 어떤 개념을 쓰는지 밝혀야 해요.'],
 ['2. Geographic barrier와 allopatric speciation','강, 산맥, 섬 사이 거리처럼 물리적 barrier가 생기면 gene flow가 줄 수 있어요. 나뉜 populations에서 mutation, genetic drift와 selection이 서로 다르게 작용해 divergence가 생길 수 있어요.',
 '처음에 지리적으로 나뉘었다는 사실은 species가 나뉘었다는 결론과 달라요. 다시 접촉했을 때 mate 선택과 viable·fertile offspring을 확인하면 reproductive barriers의 형성 여부를 평가할 수 있어요.'],
 ['3. Sympatric speciation과 polyploidy','같은 지역에서도 먹이·서식지 선택과 mate preference가 결합해 gene flow가 줄 수 있어요. 일부 plants에서는 chromosome sets가 늘어나는 polyploidy가 서로 다른 ploidy의 교배에서 정상적인 meiosis를 어렵게 해 빠른 reproductive isolation에 기여할 수 있어요.',
 'Populations이 같은 지리 공간에 있더라도 실제로 언제 어디서 만나고 어떤 대상을 mate로 고르는지가 중요해요. 공존만으로 gene flow를 가정하지 않아요.'],
 ['4. Prezygotic과 postzygotic barriers','다른 breeding seasons, courtship behavior, habitat, mechanical 또는 gametic incompatibility는 fertilization 이전의 prezygotic barriers예요. Fertilization 뒤 hybrid viability, fertility나 다음 세대 성과가 낮아지는 것은 postzygotic barriers에 해당해요.',
 '그래프의 mating과 viability는 앞 단계가 일어난 경우만 세는 조건부 값이에요. 예를 들어 낮은 encounter는 기간 분리와 일치하고, encounter/mating이 높은데 viability가 18%라면 fertilization 이후 위험을 지지해요.']
 ],['분리가 어느 때 생기나요?','두 populations가 mate해서 살아 있는 hybrids를 만들지만 hybrids가 자손을 남기지 못해요. 어느 장벽인가요?','Hybrid sterility라는 postzygotic barrier예요. Fertilization이 일어나 hybrid가 생긴 뒤 fertility가 낮았어요.'],[
 ['Biological species concept의 핵심은?','번식 집단 내부의 gene flow와 다른 집단과의 reproductive isolation','겉모양 하나의 차이','같은 섬에 사는지만','Genomes가 한 글자도 달라서는 안 됨','자연에서의 번식 관계를 봐요.'],
 ['물리적 barrier 뒤 divergence가 생기는 유형은?','Allopatric speciation의 경로','Sympatric만','Artificial selection','Polyploidy만','지리적 분리부터 시작해요.'],
 ['같은 지역에서 polyploidy로 reproductive isolation이 생길 수 있는 유형은?','Sympatric','Allopatric만','Mitosis','Genetic drift만','지리적 barrier가 없는 경우예요.'],
 ['다른 breeding seasons는 어떤 장벽인가요?','Prezygotic temporal isolation','Postzygotic sterility','Hybrid breakdown','Gene flow 증가','Fertilization 전에 만날 기회를 줄여요.'],
 ['Hybrid viability가 18%인 조건이 지지하는 것은?','Postzygotic barrier','시간이 달라 만나지 못하는 것만','두 lineages가 같은 viability라는 것','모든 encounters가 일어나지 않음','Hybrid가 생긴 뒤 생존에서 차이를 봐요.'],
 ['Sterile hybrid가 성체까지 생존한다면?','Viable이지만 fertile하지 않다.','Fertilization은 전혀 없었다.','Prezygotic barrier만 존재한다.','Offspring을 많이 남겼다.','Viability와 fertility를 구분해요.'],
 ['다른 breeding seasons가 되면 encounter는 얼마나 줄었나요?','70 percentage points','15 percentage points','85 percentage points','100 percentage points','85−15 = 70이에요.'],
 ['섬에서 지역이 나뉜 사실만으로 불충분한 결론은?','Reproductive isolation이 확립됐다.','지리적 barrier가 있다.','두 지역을 구분했다.','이동에 제약이 생길 수 있다.','재접촉이나 번식에 대한 자료가 필요해요.']
 ],{
 source:apBioChapter('Formation of New Species','18-2-formation-of-new-species'),
 goal:'Prezygotic과 postzygotic barriers를 자료로 판단하고 geographic separation과 구별한다.',
 prompt:'조건 A는 encounter 15%, mating 77%, viability 83%예요. 조건 B는 82%, 76%, 18%예요. A와 B에서 어느 단계가 주된 장벽인지 수치로 설명하고, B에서 viable hybrid도 gene flow를 남기는지 확인할 자료를 쓰세요.',
 answer:'A에서 낮은 encounter 15%(1점), fertilization 전 temporal 또는 habitat 장벽과 일치(1점). B에서 낮은 viability 18%(1점), postzygotic barrier와 일치(1점). 살아남은 hybrids의 fertility 또는 실제 offspring 확인(1점).',
 teach:'만남 → 교배 → zygote → 생존 → 번식의 다섯 칸을 그려요. 학생에게 각 사례가 막히는 지점을 표시하게 하고, “살아 있다”와 “다음 세대에 기여했다”를 구분하도록 물어요.'
 },apSelection);

addApLesson('variations-populations','Variations in Populations',
 'Topic 7.11. Genetic diversity가 환경 변화에 대응할 가능성을 어떻게 바꾸며, 어떤 자료로 그 효과를 판단할지 공부해요.',
 '가상의 식물 집단에서 다양성과 환경 변화 뒤 생존','Survival of plants (%)',100,[
 ['Before environmental change','High diversity 89%, low diversity 88%.',[['High diversity',89],['Low diversity',88]]],
 ['After dry season','High diversity 64%, low diversity 38%.',[['High diversity',64],['Low diversity',38]]],
 ['After second dry season','High diversity 52%, low diversity 25%. 두 평균 간격은 27 percentage points.',[['High diversity',52],['Low diversity',25]]]
 ],[
 ['1. Genetic variation은 무엇을 가능하게 하나요?','Population에 여러 alleles와 genotype combinations가 있으면 새로운 환경에서 일부가 유지하거나 번식하기에 유리한 traits를 가질 가능성이 커져요.',
 'Genetic diversity는 항상 더 높은 평균 survival을 보장하지 않아요. 어떤 alleles가 있는지, 환경이 무엇인지, population size와 gene flow가 어떻게 달랐는지에 따라 결과가 달라질 수 있어요.'],
 ['2. Diversity와 단순한 개체 수는 달라요','같은 수의 plants가 있어도 한 집단에는 여러 alleles가 있고 다른 집단에는 거의 같은 genotype만 있을 수 있어요. Allelic richness는 다른 allele의 수, heterozygosity는 locus에서 서로 다른 alleles를 가진 비율과 관련된 별도 지표예요.',
 'Bottleneck 뒤 population count가 다시 증가해도 사라진 alleles가 자동으로 돌아오지는 않아요. 따라서 생존 개체 수와 genetic diversity를 각자 기록해요.'],
 ['3. Variation을 만들거나 유지하는 과정','Mutation은 새 alleles를 만들 수 있고, meiosis의 recombination은 기존 alleles를 새 조합으로 배열할 수 있어요. Gene flow는 다른 곳의 alleles를 population에 가져올 수 있어요.',
 '환경이 기간이나 위치에 따라 달라지면 각 조건에서 서로 다른 variants가 유리할 수 있어요. 특정 환경에서 heterozygotes의 fitness가 두 homozygotes보다 높다면 두 alleles의 유지에 기여할 수도 있어요.'],
 ['4. 다양성 가설을 시험할 자료','두 diversity 집단의 시작 survival은 89 대 88%로 비슷하지만 두 번의 dry seasons 뒤 52 대 25%예요. 가상 자료는 변화된 환경에서 높은 diversity 집단이 더 높은 survival을 보였다는 주장과 일치해요.',
 '시작 population size, soil, 물, plant age가 다르면 diversity 외의 설명이 남아요. Replicated populations에서 같은 조건의 survival과 reproductive output을 함께 재고, 어떤 genotypes가 기여했는지 보면 해석을 좁힐 수 있어요.']
 ],['반례 생각하기','두 집단의 diversity는 다르지만 둘 다 dry 조건에 맞는 allele이 없어요. 높은 diversity가 더 잘 버틴다고 확정할까요?','아니에요. Diversity의 크기뿐 아니라 해당 환경에서 중요한 variation이 있는지와 시작 조건을 봐요.'],[
 ['같은 개체 수라도 genetic diversity가 다를 수 있는 이유는?','Allele 종류와 genotype 분포가 다를 수 있다.','개체 수만이 유일한 지표다.','모든 populations가 동일한 DNA를 갖는다.','Population size는 측정할 수 없다.','개체 수와 allele 변이를 분리해요.'],
 ['새 allele의 근원은?','Mutation','Recombination이 항상 새 base를 만들기 때문','Mating 자체만','이미 있는 allele을 세기','Recombination은 기존 variants의 조합을 바꿀 수 있어요.'],
 ['다른 population에서 allele이 유입되는 과정은?','Gene flow','Nondisjunction','Phosphorylation','Translation','이동과 reproduction이 연결돼요.'],
 ['두 번째 dry season 후 survival gap은?','27 percentage points','52 percentage points','25 percentage points','77 percentage points','52−25 = 27이에요.'],
 ['Bottleneck 뒤 population 수가 회복되면?','잃은 alleles가 여전히 적을 수 있다.','원래의 모든 allele가 자동 복원된다.','Genetic diversity가 항상 두 배가 된다.','Drift의 효과가 시간과 무관하게 사라진다.','개체 수와 allele richness가 같은 속도로 회복되진 않아요.'],
 ['Diversity의 효과를 분리할 비교는?','시작 크기와 환경을 맞춘 replicated populations','High group만 물을 더 줌','Low group만 오래 추적','한 집단에서 가장 큰 개체 하나만 비교','다른 설명을 줄이려면 조건을 맞춰요.'],
 ['Heterozygote가 두 homozygotes보다 유리하면 가능한 결과는?','두 alleles의 유지에 기여한다.','두 alleles가 즉시 모두 없어진다.','Mutation이 완전히 정지한다.','Heterozygote의 genotype은 전달될 수 없다.','상대 fitness가 allele 유지에 영향을 줄 수 있어요.'],
 ['높은 diversity가 늘 survival을 높이지 않는 이유는?','현재 환경에서 유리한 variation이 있는지에 따라 다르다.','유전 변이는 phenotype과 언제나 무관하다.','Survival은 항상 100%다.','환경은 변하지 않기 때문이다.','구체적인 alleles와 조건을 함께 봐요.']
 ],{
 source:apBioChapter('Adaptive Evolution','19-3-adaptive-evolution'),
 goal:'Genetic diversity와 환경 변화의 관계를 설명하고 대조 조건이 있는 자료를 해석한다.',
 prompt:'첫 관측에서 두 집단의 survival은 89/88%, 두 번째 dry season 뒤는 52/25%예요. 마지막 차이를 구하고 자료와 일치하는 claim을 쓰세요. 가능한 biological mechanism과 다른 원인을 줄이는 비교를 제안하세요.',
 answer:'27 percentage points(1점). Dry 조건 뒤 높은 diversity 집단이 더 많이 생존(1점). 다양한 heritable traits 중 일부가 dry 환경에 유리했을 가능성(1점). 동일한 시작 크기와 조건에서 비교(1점). 여러 독립 populations 또는 genotype별 생존·번식 자료로 검토(1점).',
 teach:'같은 개수의 색 카드 두 묶음에서 한 묶음만 여러 색을 섞어요. “특정 색만 다음 라운드를 통과”하는 조건을 바꿔, 다양성이 어떤 의미에서 여지를 늘려 주는지 학생에게 설명하게 해요.'
 },apSelection);

addApLesson('origins-of-life','Origins of Life on Earth',
 'Topic 7.12. 생명의 기원에 관한 가설을 분리하고, 관측이 가능한 화학 단계와 역사적 결론을 구별해요.',
 '가상 모델에서 각 가설과 관련된 관측 항목 비교','Observed properties (model count)',5,[
 ['Organic molecules','가상 자료 1: nonliving chemistry로 organic building blocks가 생길 수 있다는 관측 하나.',[['Properties',1]]],
 ['Compartments','가상 자료 2: boundary 형성과 내부 조건의 차이를 관측했어요.',[['Properties',2]]],
 ['RNA-like system','가상 자료 3: information storage, complementary copying 가능성, catalysis를 별도로 관측했어요. 세 항목이 한 시스템에서 동시에 작동했다는 뜻은 아니에요.',[['Properties',3]]]
 ],[
 ['1. 어떤 질문을 풀고 있나요?','Origins of life는 nonliving chemistry에서 heredity와 evolution이 가능한 시스템이 어떻게 생겼는지 묻는 분야예요. 이미 번식하고 variation을 물려주는 populations에서 일어나는 natural selection과 관련되지만 질문의 출발점은 다릅니다.',
 '화학적 building blocks, information storage와 copying, compartment, 에너지 이용이 각각 어떻게 가능해졌고 어떤 순서로 함께 작동했는지는 별도 질문이에요. 하나의 sequence가 유일한 역사라고 확정돼 있지는 않아요.'],
 ['2. Organic compounds를 얻을 수 있었을까?','Early Earth와 관련된 일부 가상 환경 모형에서는 nonliving chemistry로 amino acids 같은 organic building blocks가 생성될 수 있다는 관측이 있어요. 우주에서 유래한 물질에서도 일부 organic molecules가 관측됩니다.',
 'Organic molecules가 만들어졌다는 증거는 그 물질이 어떤 조건에서 생길 수 있다는 가능성을 보여줘요. 그 자료만으로 초기 지구의 정확한 환경이나 첫 cell의 기원을 확인할 수 없어요.'],
 ['3. Compartments가 뜻하는 것','Amphipathic molecules는 물과의 상호작용 때문에 경계를 형성할 수 있어요. 경계가 있으면 일부 물질을 가까이 두거나 바깥과 다른 chemistry를 유지하는 데 도움이 될 수 있어요.',
 '경계를 가진 구조가 있다고 self-replication이나 heredity가 자동으로 성립하는 것은 아니에요. Compartment를 설명하는 가설과 genetic information을 설명하는 가설이 어떻게 연결될 수 있는지 따로 검토해요.'],
 ['4. RNA world hypothesis','RNA는 nucleotide order로 정보를 담을 수 있고, 일부 RNA는 ribozymes로 작용하여 chemical reactions를 촉진해요. 이런 두 성질 때문에 RNA-like molecules가 초기 information과 catalysis에 관여했을 수 있다는 가설이 있어요.',
 '이 가설은 RNA가 처음부터 현대 cell과 같은 방식으로 복제됐다는 확정된 역사나, 모든 초기 반응이 RNA 하나로 이루어졌다는 주장이 아니에요. 안정적으로 여러 세대의 copying과 inheritance가 가능한지와 어떤 조건에서 가능한지는 별도 증거가 필요해요.'],
 ['5. 초기 생명의 기록과 한계','오래된 암석의 structures, minerals와 isotopic patterns는 과거 생명과 환경을 추론할 자료가 될 수 있어요. 암석이 변형되거나 비생물 과정이 비슷한 형태를 남길 수 있어 가능한 설명을 비교해요.',
 '가상 그래프의 1·2·3은 각 모형에서 설명한 관측 항목 수예요. 3이 1보다 역사적으로 더 확실하다는 점수는 아니에요. 관측이 어떤 예측에 해당하고 대안도 같은 결과를 만들 수 있는지 읽어요.']
 ],['가능성과 역사','가상 조건에서 organic molecule을 얻었다는 결과가 초기 지구에서 생명의 기원을 재현했다는 뜻인가요?','그 조건에서 building block의 abiotic formation 가능성을 지지해요. Heredity, compartment와 실제 초기 역사에 대해서는 다른 근거가 필요해요.'],[
 ['Origins of life가 묻는 질문은?','Nonliving chemistry에서 heredity를 갖는 시스템이 어떻게 나왔는가','한 개체가 먹이를 고르는 기준만','Mitosis에서 chromosome 수만','Species 이름 결정 규칙만','이미 존재하는 집단의 evolution과 출발점이 달라요.'],
 ['Abiotic organic molecule formation의 증거는?','일부 building blocks가 비생물 과정으로 생길 수 있다.','현대 cell이 그대로 만들어졌다.','첫 species를 확인했다.','Heredity가 증명됐다.','가설의 일부 단계가 가능함을 보여줘요.'],
 ['Compartment가 제공할 수 있는 것은?','일부 물질을 모으거나 내부 조건 차이를 유지하는 경계','Self-replication의 자동 보장','모든 유전 정보','현대 genome 전체','경계와 정보 시스템을 분리해요.'],
 ['RNA world hypothesis를 지지하는 RNA 특징은?','정보를 저장하고 일부 RNA가 catalysis를 수행한다.','RNA는 nucleotide order가 없다.','RNA가 언제나 현대 cell 전체를 만든다.','RNA에는 backbone이 없다.','두 기능을 할 수 있다는 것이 가설의 근거예요.'],
 ['RNA-like 모형에서 비교한 property의 개수는?','3','1','2','5','Storage, copying 가능성, catalysis를 별도로 세어요.'],
 ['RNA 모형에서 세 property가 관측되면 직접 증명되는 것은?','각 관측의 조건에서 해당 성질이 보였다.','모든 성질이 한 초기 생물에서 동시에 작용했다.','RNA world의 모든 역사 순서가 맞다.','다른 가설은 불가능하다.','같은 system에서 통합됐는지는 별도 문제예요.'],
 ['Early Earth rock evidence의 한계는?','비생물 과정도 비슷한 pattern을 만들 수 있다.','암석이 절대 변형되지 않는다.','모든 초기 organisms가 보존된다.','모든 isotope pattern이 DNA를 보여준다.','대안과 독립 증거를 살펴요.'],
 ['항목 수 3을 읽는 타당한 방법은?','가상 모형에서 기록한 성질의 수다.','가설이 세 배 더 확실하다는 뜻이다.','정확한 historical dates를 나타낸다.','현재 생물 종의 수다.','항목의 quality와 historical sequence는 따로 검토해요.']
 ],{
 source:apBioChapter('The Process of Science','1-1-the-science-of-biology'),
 goal:'Origins-of-life hypotheses를 각각의 가능한 evidence와 한계에 연결한다.',
 prompt:'Organic building blocks, boundary, catalytic RNA가 각각 관측됐어요. 각 결과가 지지하는 가능성을 쓰고, 이 자료만으로 현대 cell의 origin을 확정하기 어려운 이유 하나와 추가로 필요한 evidence 하나를 쓰세요.',
 answer:'Abiotic chemistry로 building blocks가 생길 수 있음(1점). Compartments가 형성될 수 있음(1점). 일부 RNA가 catalysis를 할 수 있음(1점). 관측을 하나의 self-sustaining system이나 실제 초기 역사로 바로 연결하기 어려움(1점). 여러 세대의 복제·heredity 또는 독립적인 초기 지구 증거 같은 추가 자료(1점).',
 teach:'Building blocks, boundary, heredity를 세 카드로 쓰고 각각을 뒷받침하는 관측을 짝지어 보게 해요. 학생에게 “세 카드를 각각 봤다는 것”과 “같은 곳에서 함께 작동했다는 것”을 구분해 말하게 해요.'
 },apSelection);

document.addEventListener('DOMContentLoaded', () => {
  if (lesson.theme !== 'origins-of-life') return;
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const heading = document.createElement('h3');
  heading.textContent = 'Unit 7 종합 FRQ · 9 points';
  const question = document.createElement('p');
  question.textContent = '가상 island plants의 X/Y/Z trait matrix는 outgroup 000, A 110, B 111, C 100이에요. A와 B는 가뭄 habitat에서 같은 leaf trait을 공유해요. 또 A population에서 allele K의 frequency를 dry habitat에서 generation 0/3/6에 40/52/67%, moist habitat에서 40/39/42%로 관측했어요. (a) Rooted tree를 그려 A/B의 clade와 이를 지지하는 trait를 표시하세요. (b) K frequency를 두 habitat의 line graph로 그리세요. (c) Dry의 0→6 변화를 percentage points로 쓰고, 이 변화와 일치하는 selection 가설의 직접 근거 하나를 제안하세요. (d) 비슷한 leaf trait 하나만으로 close ancestry를 판단하기 어려운 이유와 추가 자료 하나를 제시하세요.';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '종합 FRQ 답안과 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = '(a) Outgroup이 A/B/C 바깥에 있는 rooted tree(1점). A와 B를 sister lineages로 표시하고 shared derived Y를 공통 branch에 표시(1점). (b) x축 Generation, y축 K allele frequency (%)와 일관된 눈금(1점). Dry 40/52/67(1점), moist 40/39/42와 범례(1점). (c) +27 percentage points(1점). Dry에서 K와 연결된 heritable phenotype이 더 많은 offspring을 남긴다는 직접 자료(1점). (d) 환경이 비슷하면 leaf trait이 독립적으로 나타날 수 있음(1점). 여러 독립 homologous DNA regions나 추가 derived traits 비교(1점).';
  details.append(summary, answer);
  panel.append(heading, question, details);
  document.getElementById('worksheet').append(panel);
});

const apEcology = { id:'ap-ecology', title:'Unit 8 · Ecology', lessons:[] };
apUnits.push(apEcology);

addApLesson('responses-environment','Responses to the Environment',
 'Topic 8.1. 내부·외부 cue가 행동과 생리 반응에 미치는 영향을 구분하고, 어떤 실험이 각 설명을 시험하는지 판단해요.',
 '가상 woodlouse choice chamber에서 habitat 선택','Animals counted (out of 20)',20,[
 ['Both sides moist','왼쪽 10, 오른쪽 10. 밝기와 온도를 동일하게 둔 대조예요.',[['Left',10],['Right',10]]],
 ['Moist left, dry right','왼쪽 16, 오른쪽 4. 습한 쪽에 더 많이 모였어요.',[['Left',16],['Right',4]]],
 ['Dry left, moist right','왼쪽 5, 오른쪽 15. 습한 쪽을 바꾸자 오른쪽에 더 많이 모였어요.',[['Left',5],['Right',15]]]
 ],[
 ['1. Cue → response → consequence','Organism은 light, temperature, sound나 다른 개체의 signal처럼 바깥에서 오는 정보를 감지하고, hunger나 dehydration처럼 내부 상태에도 반응해요. 같은 외부 cue에서도 내부 상태에 따라 반응이 달라질 수 있어요.',
 'Behavioral response는 움직임, 먹이 선택, mating display처럼 관측할 수 있는 행동 변화예요. Physiological response는 metabolism, water balance, respiration rate 같은 내부 조절의 변화예요. 더운 곳을 벗어나는 행동과 체내 열 조절 반응이 동시에 나타날 수 있어요.'],
 ['2. 방향과 활동량이 다를 수 있어요','Taxis는 stimulus 쪽으로 또는 그 반대로 향하는 방향성 이동이에요. Kinesis는 조건에 따라 speed나 turning rate가 달라지는 행동으로, 반드시 stimulus 방향을 알아내는 것은 아니에요.',
 '습한 쪽에서 움직임이 느려진 개체는 그곳에 더 오래 남을 수 있어요. Chamber 마지막 사진만으로 방향을 찾아 움직였는지, 위치에 따라 활동량이 달라졌는지 구분할 수 없어요. 시간에 따른 개체별 이동 경로가 도움이 돼요.'],
 ['3. Communication과 행동의 원인','Visual displays, chemical cues, sounds는 다른 개체의 foraging, courtship 또는 경계 행동에 영향을 줄 수 있어요. Cue가 들어와 행동이 바뀌는 직접 과정과, 그 행동이 환경에서 survival이나 reproduction에 미치는 결과를 따로 설명해요.',
 'Day length 변화에 따라 flowering이나 migration의 timing이 달라지는 예에서는 cue 자체와 이후 유리한 계절 조건을 구분하세요. Day length 효과를 시험하려면 temperature와 food 같은 조건을 비교하거나 통제해요.'],
 ['4. Choice chamber에서 독립 변수와 대조','가상 실험에서 humidity가 독립 변수, 일정 시간이 지난 뒤 어느 쪽에 있는지의 count가 종속 변수예요. Both-moist 대조와 moist side를 뒤집은 조건은 기존의 좌우 선호 설명을 검토해요.',
 '같은 chamber 안의 동물은 서로 영향을 줄 수 있어요. 같은 그룹의 20마리를 chamber 20개와 같은 독립 반복으로 보지 말고 여러 chamber에서 그룹을 반복하세요. 활동량, 위치와 기간을 정해 두면 결과를 비교하기 쉬워요.']
 ],['마지막 위치와 이동 경로','습한 쪽에 동물이 더 많았을 때 positive taxis와 낮은 movement speed 중 무엇을 관측했나요?','끝 위치 자료만으로 두 설명을 구분하기 어려워요. 처음 이동 방향과 조건별 speed·turning을 각각 기록해요.'],[
 ['외부 cue의 예는?','Day length','근육의 ATP 상태','체내 dehydration만','혈당 자체','외부 환경의 신호와 내부 상태를 구분해요.'],
 ['더운 곳에서 그늘로 이동하는 것은?','Behavioral response','DNA replication','Population drift','Species richness 변화','이동이라는 관측 행동이에요.'],
 ['Taxis를 직접 지지하는 자료는?','Stimulus 방향으로 일관되게 움직이는 경로','Stimulus 쪽에서 활동량만 감소','Chamber의 색만 기록','개체 수를 기록하지 않음','방향성을 직접 봐요.'],
 ['Moist left 조건에서 왼쪽 비율은?','80%','16%','20%','60%','16/20 × 100이에요.'],
 ['Moist side를 바꾼 목적은?','좌우 편향과 humidity 효과를 구분','온도 변화를 두 배로 함','시간을 다른 단위로 바꿈','동물의 종을 바꿈','Moist 쪽을 따라 위치가 바뀌는지 봐요.'],
 ['Both-moist 조건의 기능은?','Humidity 차이가 없을 때 기준으로 사용한다.','모든 개체가 이동할 수 없게 한다.','측정 시간을 무한히 늘린다.','재현성을 계산할 필요를 없앤다.','Baseline side preference를 비교해요.'],
 ['독립 반복으로 가장 적절한 것은?','새 그룹으로 여러 choice chambers를 반복한다.','한 chamber 결과를 복사한다.','한 동물을 20번 세고 20개 독립 samples라고 부른다.','오른쪽에 온 동물만 뽑는다.','그룹 내 개체의 상호작용을 고려해요.'],
 ['행동의 evolutionary 이점을 시험하려면?','행동별 survival이나 reproductive success를 비교한다.','동작 이름만 정한다.','한 번 본 위치만 기록한다.','모든 개체를 같은 방향으로 몰아넣는다.','행동 반응과 fitness consequence를 분리해요.']
 ],{
 source:apBioChapter('Behavioral Biology: Proximate and Ultimate Causes of Behavior','45-7-behavioral-biology-proximate-and-ultimate-causes-of-behavior'),
 goal:'환경 cue와 organism response를 유형별로 연결하고 대조 조건을 해석한다.',
 prompt:'Moist left에서 16/20, moist right에서 15/20이 각 moist side에 있었어요. 두 비율을 구하고 side reversal의 목적을 설명하세요. 방향성 이동과 습한 곳에서의 활동량 감소를 구분할 측정 두 가지를 쓰세요.',
 answer:'80%(1점), 75%(1점). 좌우 선호보다 humidity를 따라 위치가 이동하는지 검토(1점). 이동 시작 방향이나 경로 기록(1점). 각 habitat에서 speed 또는 turning rate 비교(1점).',
 teach:'실내에서 한쪽으로 계속 걸어간 경우와, 양쪽을 오가다 특정 구역에서 오래 멈춘 경우의 그림을 학생에게 보여주세요. 마지막 위치가 같아도 행동 메커니즘이 다른지 설명하게 해요.'
 },apEcology);

addApLesson('energy-flow-ecosystems','Energy Flow Through Ecosystems',
 'Topic 8.2. GPP, NPP, trophic transfer efficiency를 계산하고 energy flow와 matter cycling을 구분해요.',
 '가상 생산자의 생산량과 respiration 비교','Energy (kJ/m²/year)',1400,[
 ['Reference','GPP 1200, producer respiration 500, NPP 700.',[['GPP',1200],['Respiration',500],['NPP',700]]],
 ['Less light','GPP 780, respiration 420, NPP 360.',[['GPP',780],['Respiration',420],['NPP',360]]],
 ['Warmer model','GPP 1200, respiration 740, NPP 460. 같은 GPP에서도 NPP가 감소해요.',[['GPP',1200],['Respiration',740],['NPP',460]]]
 ],[
 ['1. Producers와 소비자의 에너지원','Photosynthetic primary producers는 빛에너지를 organic molecules에 저장해요. 일부 ecosystems에서는 chemosynthetic producers가 inorganic compounds의 산화에서 얻는 에너지로 organic matter를 만들 수 있어요.',
 'Food web의 화살표는 보통 resource에서 consumer를 향해요. 화살표가 grass → rabbit → fox라면 energy와 matter가 먹이에서 먹는 개체로 전달되는 경로를 그린 거예요. Omnivore는 먹이에 따라 여러 trophic levels에 놓일 수 있어요.'],
 ['2. GPP와 NPP를 같은 단위로 계산','Gross primary productivity(GPP)는 producers가 carbon fixation을 통해 저장한 전체 에너지 또는 carbon의 시간당 양이에요. Producers 자체의 respiration(R)을 빼면 net primary productivity(NPP)가 됩니다.',
 'NPP = GPP − R. Reference의 NPP는 1200−500 = 700 kJ/m²/year예요. Warmer model에는 GPP가 그대로지만 R이 740으로 커져 NPP는 460이에요. Biomass는 어느 시점의 stock이고 productivity는 시간에 따른 rate예요.'],
 ['3. 다음 trophic level로 전달되는 비율','Producers의 NPP가 700이고 primary consumers의 생산이 84라면 transfer efficiency는 84/700 × 100 = 12%예요. 같은 단위와 기간의 production을 비교해요.',
 '모든 biomass가 먹히거나 소화되는 것은 아니고, 소비한 에너지 일부는 respiration과 활동에 쓰여 heat로 퍼져요. 한 단계의 약 10%라는 값은 교과서의 근사치이고 모든 ecosystem의 고정 법칙은 아니에요.'],
 ['4. Decomposers와 matter cycling','Detritus와 waste에는 여전히 chemical energy와 nutrients가 있어요. Decomposers가 이를 이용하면 nutrients가 다른 형태로 돌아와 producers가 다시 사용할 수 있어요.',
 'Energy가 ecosystem으로 들어와 여러 과정을 지나 heat로 나가는 방향과 carbon이나 nitrogen이 여러 reservoirs를 오가는 방향을 따로 그려요. 분해자가 nutrient를 돌려주더라도 이미 환경에 퍼진 heat를 primary productivity로 그대로 되돌리는 것은 아니에요.'],
 ['5. 식품망의 간접 효과','Producer의 NPP가 줄면 consumers에 제공되는 biomass 생산도 줄 수 있어요. 하지만 다른 food sources, immigration이나 feeding efficiency 등이 있으면 일부 consumers가 바로 감소하지 않을 수 있어요.',
 '같은 GPP에서 respiration만 높아질 때 NPP가 줄어드는 원리와, 그 감소가 특정 species까지 전달되려면 어떤 food web 연결이 필요한지 단계별로 적어 보세요.']
 ],['Stock과 rate','어느 날 biomass가 높은 숲 A가 같은 해 NPP도 더 높다고 말할 수 있나요?','Biomass는 쌓여 있는 양이고 NPP는 기간당 새 생산이에요. 성장과 respiration 또는 biomass 변화율 자료를 따로 봐요.'],[
 ['NPP의 식은?','GPP − producer respiration','GPP + producer respiration','Respiration − GPP','Consumer biomass ÷ GPP','Producers가 저장한 양에서 자신의 사용량을 빼요.'],
 ['Reference NPP는?','700 kJ/m²/year','1200 kJ/m²/year','500 kJ/m²/year','1700 kJ/m²/year','1200−500 = 700이에요.'],
 ['Warmer model의 NPP 감소량은?','240 kJ/m²/year','460 kJ/m²/year','740 kJ/m²/year','280 kJ/m²/year','700−460 = 240이에요.'],
 ['Consumer production 84, producer NPP 700의 efficiency는?','12%','10%','16%','84%','84/700 × 100이에요.'],
 ['Food web에서 화살표 방향의 일반적 뜻은?','먹이 → 소비자','포식자 → 반드시 먹이 방향','항상 오른쪽으로만','공통 조상 방향','에너지와 물질이 이동하는 방향이에요.'],
 ['Matter와 energy에 관한 옳은 설명은?','Nutrients는 순환할 수 있고 energy 일부는 heat로 퍼진다.','Energy와 nutrients가 완전히 같은 방식으로 되돌아온다.','Heat는 모두 producers가 그대로 다시 쓴다.','Decomposers는 nutrients를 사용할 수 없다.','원소의 흐름과 에너지의 흐름을 따로 봐요.'],
 ['Biomass가 큰데 productivity가 낮을 수 있는 이유는?','Stock과 단위 시간당 rate는 다르다.','두 지표는 정의가 같다.','Biomass는 언제나 0이다.','Rate는 시간을 포함하지 않는다.','축의 단위를 먼저 확인해요.'],
 ['10% transfer rule의 해석은?','조건에 따라 달라지는 근사 예다.','어떤 ecosystem에서도 정확히 10% 고정','분해자는 항상 100%의 에너지를 되돌림','비율은 trophic levels 사이에 계산할 수 없다.','실제 자료로 efficiency를 계산해요.']
 ],{
 source:apBioChapter('Energy Flow through Ecosystems','46-2-energy-flow-through-ecosystems'),
 goal:'NPP와 trophic transfer efficiency를 계산하고 food web에서 에너지와 물질을 설명한다.',
 prompt:'두 조건 GPP는 모두 1200, producer respiration은 500과 740이에요. 두 NPP를 계산하고 차이의 원인을 설명하세요. 첫 조건 consumer production이 84라면 efficiency를 구하고 나머지 에너지의 경로 한 가지를 제시하세요.',
 answer:'700(1점), 460 kJ/m²/year(1점). 같은 GPP에서 producer respiration이 더 큼(1점). 84/700×100=12%(1점). Respiration에서 heat로 퍼짐, 먹히지 않은 biomass 또는 waste로 detrital pathway에 들어감 중 하나(1점).',
 teach:'700개의 생산량 단위 중 84개만 consumer biomass가 된다고 표시해요. 남은 부분을 “사라짐”으로 표시하면, 학생에게 heat·unused biomass·waste라는 다른 화살표를 추가하도록 해요.'
 },apEcology);

addApLesson('population-ecology','Population Ecology',
 'Topic 8.3. Birth, death, immigration과 emigration으로 population size 변화를 계산하고, population을 어떻게 세는지 알아봐요.',
 '한 해 동안 가상 population의 유입과 유출','Individuals per year',70,[
 ['Growing year','Births 48, deaths 22, immigration 9, emigration 5. Net +30.',[['Births',48],['Deaths',22],['Immigration',9],['Emigration',5]]],
 ['Balanced year','Births 30, deaths 28, immigration 7, emigration 9. Net 0.',[['Births',30],['Deaths',28],['Immigration',7],['Emigration',9]]],
 ['Declining year','Births 26, deaths 40, immigration 4, emigration 11. Net −21.',[['Births',26],['Deaths',40],['Immigration',4],['Emigration',11]]]
 ],[
 ['1. Population과 측정 범위','Population은 같은 species가 특정 공간과 시간에 이루는 집단이에요. Population size(N)는 개체 수, density는 단위 면적이나 부피당 개체 수예요. 60개체가 3 ha에 있으면 20 individuals/ha예요.',
 'Dispersion은 개체가 공간에 어떻게 배치됐는지예요. 물가에 모이면 clumped, territory 간 간격이 비슷하면 uniform, 독립적인 위치라면 random에 가까울 수 있어요. 평균 density가 같아도 배치는 다를 수 있어요.'],
 ['2. Births와 이동을 포함한 수지','한 기간의 ΔN = births − deaths + immigration − emigration이에요. Growing year에는 48−22+9−5 = +30이고, N이 처음 200이면 끝은 230이에요. Balanced year에도 births나 movement가 멈춘 것이 아니라 net 변화가 0이에요.',
 'Per capita change와 total change를 구분해요. 시작 N이 200이고 연간 +30이면 시작 개체당 연간 순증가율은 0.15/year예요. 같은 +30이라도 시작 N이 100인 경우 상대 변화가 더 커요.'],
 ['3. 다 세기 힘들면 표본을 사용해요','고정된 plants에는 quadrats를 여러 위치에 배치해 단위 면적당 평균을 추정할 수 있어요. Cluster가 강한 species라면 접근하기 쉬운 한 지점만 세는 표본이 편향될 수 있어요.',
 '이동하는 animals의 표본에는 mark–recapture의 개념을 써요. 처음 marked M, 두 번째 sample C, 그 안에서 previously marked R이면 N≈MC/R. R이 작아지면 marked 개체의 비율이 낮으므로 집단 추정값은 커져요.'],
 ['4. Mark–recapture의 가정과 오류','M=40, C=50, R=10이라면 N≈200이에요. Mark가 유지되고, 첫 표식 집단이 잘 섞이며, marked와 unmarked animals의 포획 가능성이 비슷하고, 두 관측 사이에 큰 유입이나 유출이 없다고 가정해요.',
 '표시가 사라지면 R을 실제보다 낮게 세고 N을 과대추정할 수 있어요. 반대로 marked animals가 다시 쉽게 잡히면 R이 커져 N을 과소추정할 수 있어요. 공식 앞에 어떤 과정이 표본을 왜곡했는지 설명해요.'],
 ['5. Life history와 시점','Age structure에서 아직 번식하지 않는 cohort가 많으면 해당 cohort가 성숙할 때 population이 더 성장할 수 있어요. 현재의 단기 birth rate 하나로 미래를 단정하지 않아요.',
 'Survivorship curve는 cohort 중 나이에 따라 남아 있는 비율을 보여줘요. 어린 시기에 사망이 집중된 경우와 나이가 들수록 급감하는 경우는 같은 평균 개체 수를 보더라도 관리나 population 예측의 근거가 달라요.']
 ],['작은 R의 영향','조건이 그대로인데 marks가 일부 사라져 R을 10 대신 5로 읽으면 추정값은 어떻게 달라지나요?','40×50/5 = 400으로 커져요. 표식 종류가 분모에 들어간다는 점과 과대추정 방향을 함께 설명해요.'],[
 ['60 individuals가 3 ha에 있으면 density는?','20 individuals/ha','180 individuals/ha','60 individuals/ha','3 individuals/ha','개체 수를 면적으로 나눠요.'],
 ['Resource 주변에 개체가 몰린 dispersion은?','Clumped','Uniform','Random만','Exponential','공간적인 배치를 나타내요.'],
 ['Growing year의 net change는?','+30','+26','+31','+84','48−22+9−5 = 30이에요.'],
 ['Declining year의 net change는?','−21','+21','−14','−29','26−40+4−11이에요.'],
 ['M=40, C=50, R=10일 때 estimate는?','200','20','90','400','MC/R을 적용해요.'],
 ['Marks가 사라지면 보통 어떤 방향의 편향이 생기나요?','R이 작아져 N을 과대추정','R이 커져 N을 과소추정','R이 작아져 N도 작아짐','어떤 값도 변하지 않음','Marked fraction이 낮은 것으로 잘못 읽어요.'],
 ['식물 population의 대표성 높은 표집은?','여러 공간의 quadrats를 대표성 있게 배치','가장 조밀한 한 곳만 사용','Path 옆만 항상 선택','0개체인 quadrats를 제외','표본 위치가 결과에 영향을 줄 수 있어요.'],
 ['Balanced year ΔN=0의 뜻은?','Births와 immigration의 합이 deaths와 emigration의 합과 같다.','모든 births와 deaths가 0이다.','Population size가 0이다.','Immigration이 금지됐다.','Net change와 individual flows를 분리해요.']
 ],{
 source:apBioChapter('Population Demography','45-1-population-demography'),
 goal:'Population size 변화와 sampling estimates를 계산하고 가정의 위반 효과를 설명한다.',
 prompt:'처음 200개체, 연간 births 48, deaths 22, immigration 9, emigration 5일 때 ΔN과 끝 N을 구하세요. M=40/C=50/R=10인 추정값을 계산하세요. Mark loss가 R과 estimate에 미치는 영향을 각각 쓰세요.',
 answer:'ΔN +30(1점), 끝 N 230(1점). Estimate 200(1점). Mark loss는 R을 낮게 셈(1점). 분모가 작아져 N을 과대추정(1점).',
 teach:'시작 개체 20개를 카드로 놓고 들어오는 카드와 빠지는 카드를 실제로 옮기게 해요. “순변화 0”이라는 결과가 이동이나 출생이 없었다는 뜻인지 학생에게 물어요.'
 },apEcology);

addApLesson('density-populations','Effect of Density on Populations',
 'Topic 8.4. Exponential과 logistic growth를 수치로 비교하고 density가 커질 때 어떤 feedback이 작동하는지 설명해요.',
 'r=0.40/year, K=500인 가상 집단의 성장','Population growth (individuals/year)',210,[
 ['N = 100','Exponential 40, logistic 32.',[['Exponential',40],['Logistic',32]]],
 ['N = 250','Exponential 100, logistic 50. 이 logistic 모형에서 성장량이 가장 큰 N이에요.',[['Exponential',100],['Logistic',50]]],
 ['N = 450','Exponential 180, logistic 18. N이 K에 가까워져 logistic growth가 감소해요.',[['Exponential',180],['Logistic',18]]]
 ],[
 ['1. Exponential growth: 같은 per-capita rate','자원이 충분하고 제한이 약한 단순 모델에서 dN/dt=rN이에요. r은 per capita growth rate, dN/dt는 population 전체가 시간당 늘어나는 양이에요.',
 'r=0.40/year에서 N이 100이면 40/year, 250이면 100/year예요. r이 같아도 번식에 참여하는 개체가 많으면 전체 변화량이 커져요. J-shaped curve는 이런 모델이 지속될 때의 모양이에요.'],
 ['2. Logistic growth와 carrying capacity','Logistic model은 dN/dt=rN(1−N/K)예요. K는 주어진 조건에서 환경이 장기적으로 지탱할 수 있는 규모를 나타내는 모형의 parameter예요. N이 작을 때는 보정항이 1에 가깝고, N이 K에 가까워지면 0에 가까워요.',
 'N=250, K=500에서 0.40×250×(1−0.5)=50/year예요. N=450에서는 180×0.1=18/year예요. N=K에서는 net growth 0, N>K이면 이 단순 모형의 net growth는 음수예요.'],
 ['3. Absolute rate의 최고점과 K','Logistic 모형에서 absolute dN/dt가 최대인 곳은 N=K/2예요. 아주 작은 N에서는 resources가 충분해도 증가에 기여하는 개체 수가 적고, 큰 N에서는 density limitation이 강해요.',
 'Per capita rate r(1−N/K)는 N이 커질수록 낮아져요. Absolute rate가 K/2에서 최대라는 결론과 per capita rate가 어디에서 높은지 구분하세요. Graph의 x축이 time인지 N인지도 확인해요.'],
 ['4. Density-dependent와 density-independent','Crowding으로 자원 경쟁이 커지거나 disease가 더 잘 전파되는 상황은 density-dependent factor의 예예요. 이런 요인으로 N이 클 때 개체당 births가 줄거나 deaths가 늘면 negative feedback이 될 수 있어요.',
 'Storm이나 sudden freeze는 개체 밀도에 비교적 직접 의존하지 않는 요인의 예예요. 실제 영향은 shelter와 밀도가 함께 좌우하기도 하므로 같은 disturbance가 다른 densities에서 개체당 영향을 어떻게 바꾸는지 비교해요.'],
 ['5. 실제 K는 달라질 수 있어요','Rainfall과 habitat 면적이 변하면 자원 공급이 달라져 K 또한 바뀔 수 있어요. Breeding season의 지연이나 시간차가 있으면 population이 K를 잠시 넘었다가 내려가거나 진동할 수 있어요.',
 'S-shaped logistic curve는 특정 가정을 둔 모델이에요. 실제 자료에서 plateau가 보이면 자원, 이동, 계절과 관측 기간을 함께 확인하고 단 한 시점의 count를 정확한 K로 고정하지 않아요.']
 ],['K와 최고 성장량','K가 500이면 logistic model의 absolute growth peak는 어느 N이고, N=K에서는 어떤 일이 일어나나요?','N=250에서 maximum, N=500에서는 net growth 0이에요. 0은 births와 deaths가 모두 멈췄다는 뜻이 아니에요.'],[
 ['Exponential growth equation은?','dN/dt=rN','dN/dt=r/N','dN/dt=K−r','dN/dt=N/K','Per capita growth rate에 N을 곱해요.'],
 ['Logistic 보정항은?','1−N/K','1+N/K','r+K','N²만','N이 K에 접근하면 낮아져요.'],
 ['N=250, K=500, r=.4의 logistic growth는?','50/year','100/year','25/year','200/year','.4×250×.5예요.'],
 ['N=450에서 logistic과 exponential의 차이는?','162/year','198/year','180/year','18/year','180−18 = 162예요.'],
 ['단순 logistic 모형에서 N=K이면?','Net growth 0','Maximum absolute growth','Birth와 death 둘 다 반드시 0','성장률이 r의 두 배','보정항이 0이 돼요.'],
 ['N이 늘 때 per capita logistic rate는?','감소','항상 증가','무조건 일정','K/2에서만 0','r(1−N/K)를 봐요.'],
 ['Density-dependent factor의 예는?','Crowding에 따른 food competition','밀도와 무관한 급작스러운 폭풍만','날짜의 숫자','구역 이름','개체당 효과가 density에 따라 변해요.'],
 ['K가 시간에 따라 달라질 수 있는 원인은?','Rainfall과 resources 변화','K는 측정한 종의 고정 이름','Population은 자원 영향 없음','K는 DNA sequence 그 자체','환경이 제공하는 지탱 능력이 달라질 수 있어요.']
 ],{
 source:apBioChapter('Environmental Limits to Population Growth','45-3-environmental-limits-to-population-growth'),
 goal:'Exponential·logistic growth를 계산하고 density-dependent regulation을 해석한다.',
 prompt:'r=.4/year, K=500에서 N=450의 exponential와 logistic dN/dt를 구하세요. 두 값이 다른 이유와 logistic absolute growth가 최대인 N을 쓰세요. 자원 감소가 K를 어떻게 바꿀지 예측하세요.',
 answer:'180/year(1점), 18/year(1점). Logistic의 1−N/K=0.1이 density limitation을 반영(1점). Maximum N=K/2=250(1점). 자원 감소 시 다른 조건이 같으면 K가 낮아질 수 있음(1점).',
 teach:'N을 x축에 놓고 total rate와 per capita rate를 각각 그려 보여 주세요. “인구가 가장 많을 때 가장 빨리 늘어난다”는 말이 어느 모델에서는 맞고 어느 모델에서는 틀리는지 근거를 붙여 설명하게 해요.'
 },apEcology);

addApLesson('community-ecology','Community Ecology',
 'Topic 8.5. Species interactions의 부호와 trophic cascade의 간접 효과를 자료를 읽으며 구분해요.',
 '가상 연안 food web에서 predator와 kelp 비교','Relative abundance (model index)',100,[
 ['Reference','Predator 46, grazer 48, kelp 62.',[['Predator',46],['Grazer',48],['Kelp',62]]],
 ['Fewer predators','Predator 14, grazer 82, kelp 29.',[['Predator',14],['Grazer',82],['Kelp',29]]],
 ['Predator recovery','Predator 61, grazer 32, kelp 79. Grazer가 감소하고 kelp가 증가해요.',[['Predator',61],['Grazer',32],['Kelp',79]]]
 ],[
 ['1. Community에서는 다른 species가 만나요','Community는 한 곳에 있는 여러 populations와 그 상호작용을 봐요. Ecosystem은 여기에 light, nutrients, climate처럼 abiotic 환경과 그 사이 물질·에너지 흐름도 포함해요.',
 '두 species 상호작용의 +/− 표시는 survival 또는 reproduction 같은 생물학적 성과의 상대 효과를 말해요. 각 sign을 사용할 때 무엇을 비교했고 어느 시점에 기록했는지 적어 두면 해석이 정확해져요.'],
 ['2. 상호작용의 부호','Interspecific competition은 제한된 자원을 함께 쓰는 두 species에 −/− 효과를 줄 수 있어요. Predation, herbivory, parasitism은 한쪽 +, 다른 쪽 −로 나타낼 수 있고 지속 시간과 방식이 달라요.',
 'Mutualism은 +/+, commensalism은 +/0이에요. +/0의 0은 측정 가능한 영향이 관찰되지 않았다는 설명이어서 환경이나 평가 지표가 바뀌면 다른 결과가 나올 수 있어요.'],
 ['3. Competition과 niche','Fundamental niche는 다른 생물과의 제한적 상호작용을 제외하고 이용할 수 있는 조건·자원 범위예요. Realized niche는 실제 생물 관계와 환경에서 사용하는 범위를 나타내요.',
 '같은 제한 자원을 같은 방식으로 계속 요구하면 competitive exclusion이 일어날 수 있어요. Resource partitioning으로 먹이 크기, 서식 높이, 활동 시간을 다르게 사용하면 경쟁을 줄이며 공존할 수 있어요.'],
 ['4. Trophic cascade: 효과를 두 링크로 나누기','Predator가 grazers를 먹으면 grazer 수가 낮아질 수 있어요. Grazer가 kelp를 먹는 관계가 있으므로 grazer 감소는 kelp에서 grazing pressure를 줄일 수 있어요. Predator가 kelp를 직접 돕지 않아도 전체 효과는 양수일 수 있어요.',
 '가상 자료에서 predator 14→61, grazer 82→32, kelp 29→79예요. 이 패턴은 top-down cascade와 일치하지만 온도, nutrients 같은 변화까지 평가해야 해요. Nutrient availability가 먼저 producer에 영향을 주고 위쪽으로 전달되는 bottom-up 경로도 가능해요.'],
 ['5. Keystone species와 데이터의 한계','Keystone species는 abundance에 비해 community의 구조에 큰 영향을 주는 species예요. Abundance가 가장 큰 producer가 자동으로 keystone인 것은 아니에요.',
 '여러 비교 site에서 해당 species 유무에 따른 변화의 크기와 다른 conditions의 차이를 확인해요. 단일 시점 상관뿐 아니라 여러 시점에서 효과 방향이 예측과 일치하는지를 살펴봐요.']
 ],['화살표 두 개 곱하기','Predator가 grazer를 감소시키고 grazer가 kelp를 감소시켜요. Predator가 kelp에 미치는 간접 효과는?','두 번의 음의 효과를 연결하면 kelp에는 양의 간접 효과가 가능해요.'],[
 ['Community에 해당하는 것은?','같은 지역의 여러 종 populations와 그 상호작용','한 종의 개체만','모든 abiotic 요소만','특정 chromosome의 alleles','Ecosystem에는 abiotic 환경까지 포함해요.'],
 ['Competition의 일반적 부호는?','−/−','+/+','+/0','+/−','제한 자원을 함께 써 각자의 성과가 줄 수 있어요.'],
 ['Mutualism의 부호는?','+/+','−/−','+/0','+/−','두 species 모두 이점을 얻는 관계예요.'],
 ['Realized niche가 줄어드는 이유가 될 수 있는 것은?','경쟁자가 일부 자원을 더 많이 사용한다.','대상 species의 분류 이름 길이가 바뀐다.','모든 species가 항상 같은 자원을 쓴다.','Density가 절대로 영향 없음','실제 이용 범위는 interactions의 영향을 받아요.'],
 ['Predator recovery에서 grazer의 감소량은?','50 index units','32 index units','82 index units','114 index units','82−32 = 50이에요.'],
 ['Predator recovery와 함께 kelp가 증가한 가설은?','Grazer 감소로 grazing pressure가 낮아졌다.','Kelp가 predator를 직접 먹었다.','Grazer가 더 강하게 kelp를 먹었다.','Kelp의 nutrients가 반드시 0이 됐다.','Predator의 간접 효과를 두 단계로 그려요.'],
 ['Keystone species를 찾는 기준은?','Abundance에 비해 community 효과가 크다.','Count가 언제나 가장 크다.','모든 species와 직접 먹이 관계가 있다.','생태계에서 가장 작은 조직을 가진다.','상대적인 기능적 영향이 기준이에요.'],
 ['Bottom-up 설명의 예는?','Nutrients 증가가 producers를 늘리고 consumers에 영향을 준다.','Predator가 늘어 herbivores가 감소한다.','특정 predator 제거 시 cascade만 일어난다.','생물들이 항상 서로 독립적이다.','자원에서 위 trophic levels로 전달돼요.']
 ],{
 source:apBioChapter('Community Ecology','45-6-community-ecology'),
 goal:'Species interactions의 부호를 설명하고 trophic cascade 자료를 해석한다.',
 prompt:'Predator가 14에서 61, grazer가 82에서 32, kelp가 29에서 79가 됐어요. Grazer와 kelp의 change를 계산하고 가능한 cascade를 설명하세요. 이 자료를 해석할 때 함께 확인할 abiotic 변수 하나를 쓰세요.',
 answer:'Grazer −50 index units(1점), kelp +50(1점). Predator 증가가 grazer를 감소시킴(1점). Grazing 감소가 kelp 증가에 기여할 수 있음(1점). Nutrients, temperature 또는 light 등 적절한 변수 하나(1점).',
 teach:'그림에 predator→grazer−, grazer→kelp−를 각각 붙이고 둘을 직접 이어서 읽게 해요. 다음에는 nutrient→kelp+를 추가해 같은 kelp 변화의 대안 원인을 설명하게 해요.'
 },apEcology);

addApLesson('biodiversity','Biodiversity',
 'Topic 8.6. Richness와 evenness를 분리하고 Simpson diversity index로 같은 종 수의 두 community를 비교해요.',
 'Species 수는 같은 가상 community의 Simpson diversity','Simpson diversity (%)',100,[
 ['Even community','4종이 각각 25/25/25/25. D = 0.75.',[['D × 100',75]]],
 ['Moderately uneven','Counts 50/20/20/10. D = 0.66.',[['D × 100',66]]],
 ['Dominated community','Counts 70/10/10/10. D = 0.48. Richness는 여전히 4예요.',[['D × 100',48]]]
 ],[
 ['1. Biodiversity의 세 수준','Genetic diversity는 population 또는 species 내부의 variation, species diversity는 community 안의 species 구성, ecosystem diversity는 한 지역의 habitat과 ecological systems의 다양성을 봐요.',
 'Species richness는 서로 다른 종의 개수예요. Evenness는 각 종의 개체 수가 얼마나 고르게 분포하는지예요. 두 지점에서 같은 네 종을 보더라도 한 종이 대부분이면 다른 다양성 값을 얻을 수 있어요.'],
 ['2. Simpson diversity index 계산','여기서는 D = 1−Σ(nᵢ/N)²를 사용해요. nᵢ는 species i의 count, N은 총 개체 수예요. 네 종이 25개체씩이면 D=1−4×(0.25)²=0.75예요.',
 '70/10/10/10이면 D=1−(0.70²+3×0.10²)=0.48이에요. 이 공식의 비율은 복원추출 모형에서 무작위 두 개체가 다른 종일 확률로 읽을 수 있어요. 책마다 Simpson index를 다른 방식으로 표기하기도 하므로 식과 해석을 함께 확인해요.'],
 ['3. Diversity가 기능에 기여할 때','한 species가 disturbance에 영향을 받아도 비슷한 ecological function을 수행하는 다른 species가 그 역할을 일부 유지할 수 있어요. Species의 환경 반응이 서로 다르면 한 곳의 기능이 동시에 크게 줄 가능성이 낮아질 수 있어요.',
 '높은 richness가 모든 상황의 높은 resistance나 resilience를 보장하지 않아요. Resistance는 perturbation 직후 변화가 작다는 것, resilience는 변화 뒤 돌아오는 정도나 속도예요. 시간 자료에서 두 성질을 따로 판단해요.'],
 ['4. 표본 크기와 검출 가능성','이 모델은 각 community에서 개체 100개를 센 조건이에요. 조사 면적이나 조사 시간이 다르면 드문 종의 발견 여부가 달라져 richness 비교가 불공정해질 수 있어요.',
 '비슷한 크기의 quadrats와 관측 시간을 여러 위치에서 사용하고, 발견하기 어려운 species를 놓칠 가능성을 고려해요. Diversity index 하나로 특정 rare species가 보존됐는지나 community 기능이 유지됐는지 곧바로 알 수는 없어요.']
 ],['Richness와 evenness 분리','두 지역에 4종씩 있고 D가 .75와 .48이라면 어느 지표가 차이를 설명하나요?','Richness가 같으므로 modeled counts의 evenness 차이가 D의 차이에 기여해요.'],[
 ['Species richness의 정의는?','서로 다른 species 수','전체 개체 수만','Salinity 수준','Genome length','종 수와 개체 수를 따로 세어요.'],
 ['70/10/10/10과 25/25/25/25의 richness는?','둘 다 4','앞은 1, 뒤는 4','앞은 70, 뒤는 25','둘 다 100','개체 수의 분포는 달라요.'],
 ['Balanced 25/25/25/25의 D는?','0.75','0.25','1.00','0.50','1−4×.25²예요.'],
 ['Dominated community의 D는?','0.48','0.52','0.70','0.10','1−(.49+.03)=.48이에요.'],
 ['Moderately uneven과 dominated의 index 차이는?','0.18','0.27','0.12','1.14','.66−.48 = .18이에요.'],
 ['Resistance를 확인하는 자료는?','Disturbance 직후 기능이 얼마나 변했는지','장기 회복 시간만','종의 이름 목록만','기후 지역의 이름','직후 변화와 이후 회복을 구분해요.'],
 ['조사 면적이 다를 때 richness 비교의 위험은?','더 큰 면적에서 rare species를 더 많이 발견할 수 있다.','면적은 종 검출과 관련이 없다.','조사 면적이 큰 곳의 richness가 항상 낮다.','Simpson 값이 모든 곳에서 동일해진다.','Sampling effort를 맞춰야 해요.'],
 ['Community의 기능 유지에 관한 타당한 설명은?','Species들이 뜻이 비슷한 역할을 하고 disturbance에 다르게 반응하면 일부 기능이 유지될 수 있다.','높은 richness는 모든 기능 유지의 보장이다.','Species 한 종만 없어지면 항상 모든 기능이 0이다.','Species identity는 언제나 완전히 무의미하다.','다양성의 크기와 어떤 역할을 하는지 모두 봐요.']
 ],{
 source:apBioChapter('Community Ecology','45-6-community-ecology'),
 goal:'Richness와 evenness를 구분하고 Simpson diversity를 다양한 표본에서 해석한다.',
 prompt:'지역 A의 counts는 25/25/25/25, B는 70/10/10/10이에요. 두 D를 계산하고 richness와 evenness 중 어느 것이 다르게 나타나는지 설명하세요. 교란 뒤 recovery를 평가할 자료를 하나 제안하세요.',
 answer:'A D=.75(1점), B D=.48(1점). 두 지역 richness 4로 같음(1점). A가 더 even(1점). Disturbance 전후 여러 시점의 biomass·productivity 등 기능이 회복되는 속도 또는 크기 측정(1점).',
 teach:'네 가지 색 카드 100개를 고르게 나눈 묶음과 한 색에 집중한 묶음을 만들어요. 학생이 눈을 감고 두 장을 뽑기 전에, 어느 묶음에서 다른 색 조합이 더 자주 나올지 설명하도록 해요.'
 },apEcology);

addApLesson('ecosystem-disruptions','Disruptions in Ecosystems',
 'Topic 8.7. Disturbance 전후 자료와 reference sites를 비교해 ecosystem이 왜 바뀌었는지, 어떻게 회복했는지 설명해요.',
 '가상 연못에서 큰비 이후 dissolved oxygen 비교','Dissolved oxygen (mg/L)',12,[
 ['Before storm','Runoff pond 8.0, reference pond 8.2.',[['Runoff pond',8],['Reference pond',8.2]]],
 ['After bloom','Runoff pond 3.0, reference pond 7.6. 두 연못의 차이는 4.6 mg/L.',[['Runoff pond',3],['Reference pond',7.6]]],
 ['Later','Runoff pond 6.1, reference pond 7.9. Runoff pond의 oxygen이 3.1 mg/L 회복됐지만 시작보다 낮아요.',[['Runoff pond',6.1],['Reference pond',7.9]]]
 ],[
 ['1. Disturbance의 크기와 기간','Storm, wildfire, drought, 해안 침수 같은 환경 사건과 land-use change나 nutrient runoff는 ecosystem의 물리적 조건과 species interactions를 바꿀 수 있어요.',
 '짧은 pulse disturbance와 오래 지속되는 press disturbance는 시간 구조가 달라요. 하나의 폭풍이 지나간 뒤 회복이 시작될 수 있지만, 입력이 매년 반복되면 회복 추세와 계속된 압력을 구분해야 해요.'],
 ['2. Eutrophication: nutrients → bloom → oxygen','Excess nutrients가 aquatic system에 들어오면 algae가 증가할 수 있어요. Algal biomass가 죽고 분해되면 microbial respiration이 dissolved O₂를 소비해 hypoxia가 생길 수 있어요.',
 'Algae는 낮에 photosynthesis로 oxygen을 만들 수도 있어요. 밤의 respiration과 뒤이은 분해에서 oxygen 감소가 두드러질 수 있으므로 같은 시각의 관측을 비교하고, temperature나 mixing도 함께 봐요. Warm water는 일반적으로 O₂의 용해도가 낮아요.'],
 ['3. Introduced species와 extinction 가능성','다른 지역에서 들어온 introduced species 모두가 invasive인 것은 아니에요. 특정 종이 빠르게 확산하고 native species 또는 생태 기능에 피해를 줄 때 invasive로 분류할 수 있어요.',
 '경쟁, predation 또는 habitat 변경은 native populations를 줄일 수 있어요. 특정 지역에서 사라지는 local extirpation과 전 지구적으로 사라지는 extinction을 구분해요. 하나의 species 변화는 food web 여러 경로로 전파될 수 있어요.'],
 ['4. Succession과 recovery','Primary succession은 soil이 거의 없는 새 기질에서 시작하는 경우, secondary succession은 큰 교란 뒤에도 soil과 일부 biological legacies가 남는 경우예요.',
 'Recovery는 disturbance 이전의 모든 species가 그대로 돌아왔는지만으로 보지 않아요. Vegetation cover, nutrient cycling, species composition이 서로 다른 속도로 회복할 수 있고 초기 조건과 climate에 따라 다른 상태로 갈 수 있어요.'],
 ['5. Before–after와 reference를 함께 보기','Runoff pond는 8.0→3.0, reference pond는 8.2→7.6 mg/L예요. 변화량은 각각 −5.0, −0.6이고 두 변화의 차이는 −4.4 mg/L예요.',
 'After bloom 시점 두 연못의 단순 간격은 4.6 mg/L이고, 변화량의 차이는 4.4 mg/L로 달라요. 여러 runoff 및 reference sites, 충분한 초기 기간, nutrients와 algal biomass 기록을 함께 사용하면 공통된 weather 변화와 runoff 관련 효과를 구분하는 데 도움이 돼요.']
 ],['회복량과 원래 상태','Runoff pond의 O₂가 3.0에서 6.1로 회복됐어요. 처음 상태까지 돌아갔나요?','3.1 mg/L 올라갔지만 시작의 8.0보다 1.9 mg/L 낮아요. Recovery와 완전한 복귀를 구별해요.'],[
 ['Eutrophication 뒤 O₂ 감소의 직접적인 경로는?','Microbial decomposition과 respiration으로 dissolved O₂가 소비된다.','Nutrients가 O₂의 단위로 변한다.','모든 algae가 oxygen을 만드는 것을 즉시 멈춘다.','O₂가 DNA로 바뀐다.','Bloom 뒤 biomass 분해와 소비를 연결해요.'],
 ['After bloom 시점의 두 O₂ 값 차이는?','4.6 mg/L','4.4 mg/L','5.0 mg/L','0.6 mg/L','7.6−3.0이에요.'],
 ['Before 대비 각 감소량 차이의 크기는?','4.4 mg/L','4.6 mg/L','1.9 mg/L','0.2 mg/L','5.0−0.6이에요.'],
 ['Later runoff pond가 시작보다 얼마나 낮나요?','1.9 mg/L','3.1 mg/L','1.8 mg/L','5.0 mg/L','8.0−6.1 = 1.9예요.'],
 ['큰 불 뒤 soil이 남은 숲의 succession은?','Secondary succession','Primary succession만','No succession 가능성뿐','Speciation','Soil과 biological legacies가 남을 수 있어요.'],
 ['Introduced species가 invasive인지 판단하는 근거는?','확산과 native species·생태 기능의 피해 자료','처음 발견됐다는 사실만','크기가 작다는 사실만','Species 이름이 바뀌었다는 사실','외래 유입과 생태 영향의 증거를 나눠요.'],
 ['Local extirpation에 해당하는 것은?','어느 지역에서는 사라졌지만 다른 지역에 남아 있음','전 세계에서 마지막 개체가 사라짐','Richness가 항상 커짐','Growth rate가 양수임','지역 범위를 확인해요.'],
 ['Runoff 가설을 평가하기 위한 추가 자료는?','여러 유입·reference 연못의 nutrients와 algal biomass 시간 자료','한 연못의 이름만','나중 값만 비교하고 처음 값을 제거','O₂와 관계없는 변수만 기록','인과 경로의 중간 단계와 대조를 관측해요.']
 ],{
 source:apBioChapter('Preserving Biodiversity','47-4-preserving-biodiversity'),
 goal:'Disturbance 결과를 시간 자료와 대조군으로 해석하고 회복 과정을 설명한다.',
 prompt:'Runoff pond에서 O₂가 8.0→3.0, reference에서는 8.2→7.6 mg/L가 됐어요. 각 변화량과 차이의 크기를 구하세요. Eutrophication이 O₂를 낮추는 경로와, 그 설명을 검토할 추가 자료 하나를 제안하세요.',
 answer:'Runoff −5.0 mg/L(1점). Reference −0.6 mg/L(1점). 변화량의 차이 크기 4.4 mg/L(1점). Nutrients 증가 → bloom → biomass decomposition과 respiration으로 O₂ 소비(1점). Nutrients 또는 algae biomass의 반복 시간 자료, 혹은 temperature·mixing 대안 비교(1점).',
 teach:'학생에게 before와 after의 두 사진만 주고 일단 가설을 세우게 해요. 그 후 reference와 later 측정값을 하나씩 추가해, 어느 문장을 더 강하게 말할 수 있고 어느 문장은 조건을 붙여야 하는지 수정하게 해요.'
 },apEcology);

document.addEventListener('DOMContentLoaded', () => {
  if (lesson.theme !== 'ecosystem-disruptions') return;
  const panel = document.createElement('section');
  panel.className = 'study-guided';
  const heading = document.createElement('h3');
  heading.textContent = 'Unit 8 종합 FRQ · 9 points';
  const question = document.createElement('p');
  question.textContent = '가상 연못 연구에서 큰비 전·2일 후·10일 후에 dissolved O₂를 기록했어요. Runoff pond 8.0/3.0/6.1 mg/L, reference pond 8.2/7.6/7.9 mg/L예요. 2일 후 각각의 조사지점에서 무척추동물 네 종의 counts는 runoff 70/10/10/10, reference 25/25/25/25예요. (a) 두 곳의 O₂ 시간 그래프를 그리세요. (b) 시작→2일의 O₂ 변화량 차이의 크기와 두 곳의 Simpson D를 구하세요. (c) Eutrophication으로 낮은 O₂가 나타날 수 있는 경로와, 낮은 O₂가 community의 evenness에 영향을 줄 이유를 설명하세요. (d) Runoff가 원인이라는 주장을 평가할 대조 또는 추가 측정을 제안하세요.';
  const details = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = '종합 FRQ 답안과 채점 기준 보기';
  const answer = document.createElement('p');
  answer.textContent = '(a) x축 Time (days), y축 dissolved O₂ (mg/L)와 일관된 눈금(1점). Runoff (0, 8.0)/(2, 3.0)/(10, 6.1) 표시(1점). Reference 세 점을 표시하고 선의 범례를 구분(1점). (b) 변화 −5.0과 −0.6의 차이 크기 4.4 mg/L(1점). Runoff D=0.48, reference D=0.75(1점). (c) Nutrient runoff → bloom → decomposition과 respiration으로 O₂ 소비(1점). Low O₂에 민감한 species가 더 많이 감소해 일부 tolerant species의 상대 비율이 커질 수 있음(1점). (d) 독립적인 runoff·reference ponds에서 여러 시점에 nutrients 또는 algae와 O₂를 함께 측정(1점). Temperature·mixing 또는 초기 차이를 비교해 대안 원인을 평가(1점).';
  details.append(summary, answer);
  panel.append(heading, question, details);
  document.getElementById('worksheet').append(panel);
});
