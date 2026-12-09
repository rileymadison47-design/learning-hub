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

const apChemistrySources = apUnits[0].lessons[0].sources.slice(0, 1);
function addApChemistryLesson(theme, title, intro, lab, axis, max, states, chapters, guided, questions, practice) {
  const id = 'bio-150-' + theme;
  apUnits[0].lessons.push({
    id, theme, title, heading: title, intro, opening: '', notes: [],
    labTitle: lab, axis, max,
    instructions: '조건을 바꾸기 전에 결과를 예상하고, 관찰을 설명할 분자 수준의 근거를 적으세요.',
    states: states.map(([label, detail, values]) => ({ label, detail, values })),
    caption: '독립적인 비교를 연습하기 위한 가상 자료예요.',
    sources: [...apChemistrySources, practice.source], takeaway: ['가르치기 목표', practice.goal], questions: []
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

addApChemistryLesson('elements-of-life','Elements of Life',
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

addApChemistryLesson('macromolecules','Introduction to Macromolecules',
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
