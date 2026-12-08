'use strict';

anatomyUnits.push({ id: 'bio-digestion', title: 'Digestive System & Nutrient Absorption', lessons: [] });
const digestionUnitIndex = anatomyUnits.length - 1;
const digestiveProcesses = ['OpenStax · Digestive Processes and Regulation', openStaxAnatomy + '23-2-digestive-system-processes-and-regulation'];
const chemicalDigestion = ['OpenStax · Chemical Digestion and Absorption', openStaxAnatomy + '23-7-chemical-digestion-and-absorption-a-closer-look'];
Object.assign(anatomyReferences, {
  'digestive-tract': [digestiveProcesses],
  'digestive-motility': [digestiveProcesses],
  'enzymes-and-bile': [chemicalDigestion],
  'intestinal-absorption': [chemicalDigestion],
  'colon-liver-cases': [digestiveProcesses, chemicalDigestion]
});

anatomyLesson(digestionUnitIndex, 'digestive-tract', 'Digestive Tract & Accessory Organs',
 '음식이 직접 지나가는 digestive tract와 그 관으로 분비물을 보내는 accessory organs를 구분해요.',
 '한 입의 음식이 지나가는 경로', '', 0, [
  ['Ingestion', 'Mouth에서 food가 잘게 나뉘고 saliva와 섞여 bolus가 돼요. Pharynx와 esophagus를 거쳐 stomach로 향합니다.', [0]],
  ['Duodenum', 'Stomach에서 나온 chyme가 duodenum으로 들어와요. Bile과 pancreatic secretions는 이곳의 lumen으로 들어옵니다.', [1]],
  ['Colon', 'Small intestine을 지나 남은 내용물은 colon으로 들어가요. 남은 일부 water와 electrolytes를 흡수한 뒤 내용물이 rectum에 닿아요.', [2]]
 ], [
  ['1. Lumen을 한 줄로 추적하기', 'Mouth → pharynx → esophagus → stomach → small intestine → large intestine 순서로 내용물이 이동해요. Lumen은 음식이나 액체가 지나가는 내부 공간입니다.', 'Small intestine은 duodenum, jejunum, ileum 순서예요. 이동 경로를 그릴 때 colon은 small intestine 뒤에 배치하고, bile ducts는 duodenum으로 들어가는 가지로 표시하세요.'],
  ['2. Bolus에서 chyme까지', 'Chewing이 음식 입자를 작게 만들고 saliva가 섞이면서 bolus가 형성돼요. Swallowing 뒤에는 esophagus의 근육 운동이 bolus를 stomach로 보내는 데 관여합니다.', 'Stomach에서는 근육이 음식을 섞고 gastric secretions가 더해져 chyme가 돼요. Chyme는 pyloric sphincter를 거쳐 조금씩 duodenum에 들어갑니다.'],
  ['3. Accessory organs의 분비 경로', 'Liver는 bile을 만들고 gallbladder는 bile을 저장하고 농축할 수 있어요. 식후 bile은 duct를 따라 duodenum으로 들어갑니다.', 'Pancreas의 exocrine 부분은 digestive enzymes와 bicarbonate가 포함된 분비물을 duct로 보내요. 음식은 pancreas 자체를 통과하지 않아요. Endocrine 부분에서 나온 insulin의 목적지는 혈액이에요.'],
  ['4. Structure와 function을 따로 묻기', '어디에서 만들어지고 어디에서 작용하는지는 같은 질문이 아니에요. 예를 들어 bile은 liver에서 만들어지며, 지방을 분산시키는 역할은 주로 small intestine의 내용물 안에서 일어나요.', 'Transport, breakdown, absorption도 구별하세요. Esophagus는 이동에, stomach는 저장·혼합과 일부 chemical digestion에, small intestine은 digestion과 대부분의 nutrient absorption에 크게 기여해요.']
 ], ['두 경로 겹쳐 그리기', 'Stomach의 chyme와 gallbladder에서 나온 bile의 출발점과 도착점을 각각 표시하세요. 두 물질이 처음 만나는 곳은 어디인가요?', 'Chyme는 pyloric sphincter를 지나 duodenum에 들어가고, bile은 duct를 통해 duodenum으로 와요.', 'Digestive tract와 accessory organ의 분비 경로를 지도에서 구분한다.'], [
  ['Stomach 바로 뒤에서 chyme를 받는 구역은?', 'Duodenum', ['Ileum', 'Colon', 'Esophagus'], 'Duodenum은 small intestine의 첫 구역이에요.'],
  ['내용물이 이동하는 내부 공간은?', 'Lumen', ['Duct의 바깥', 'Anatomical axis', 'Epithelium의 nucleus'], 'Lumen은 속이 빈 기관의 내부 공간이에요.'],
  ['Bile을 만드는 기관은?', 'Liver', ['Gallbladder', 'Stomach', 'Pancreas'], 'Gallbladder는 bile 저장과 농축에 관여해요.'],
  ['Pancreas의 exocrine 분비물이 들어가는 곳은?', 'Duodenum의 lumen', ['Bloodstream만', 'Stomach wall 내부', 'Colon의 rectum'], 'Pancreatic duct가 분비 경로예요.'],
  ['Small intestine의 순서는?', 'Duodenum → jejunum → ileum', ['Ileum → jejunum → duodenum', 'Colon → jejunum → ileum', 'Jejunum → stomach → ileum'], 'Stomach 쪽에서 duodenum이 먼저예요.'],
  ['Bolus는 어디에서 처음 형성되나요?', 'Mouth', ['Liver', 'Pancreas', 'Rectum'], 'Chewing과 saliva가 bolus 형성에 기여해요.'],
  ['음식이 직접 통과하는 구조는?', 'Esophagus', ['Gallbladder', 'Liver', 'Pancreatic islet'], 'Esophagus는 digestive tract의 일부예요.'],
  ['대부분의 nutrient absorption이 일어나는 곳은?', 'Small intestine', ['Esophagus', 'Mouth', 'Gallbladder'], 'Small intestine의 넓은 표면이 흡수에 기여해요.']
 ]);

anatomyLesson(digestionUnitIndex, 'digestive-motility', 'Motility & Mechanical Digestion',
 'Peristalsis와 segmentation을 구분하고, 이동량과 혼합 정도를 따로 해석해요.',
 '같은 시간 동안 이동과 혼합 비교', 'Relative score (model units)', 100, [
  ['Propulsion dominant', '가상 표시 입자의 Forward travel은 80, Mixing은 25예요.', [['Forward travel', 80], ['Mixing', 25]]],
  ['Mixing dominant', 'Forward travel은 15, Mixing은 85예요. 이 장면에서는 제자리에서 섞이는 활동이 더 뚜렷해요.', [['Forward travel', 15], ['Mixing', 85]]],
  ['Combined activity', 'Forward travel은 55, Mixing은 65예요. 하나의 구간에서 두 효과가 함께 나타날 수 있어요.', [['Forward travel', 55], ['Mixing', 65]]]
 ], [
  ['1. Mechanical digestion과 chemical digestion', 'Chewing은 큰 음식 조각을 작게 만들고, stomach의 수축은 내용물을 섞을 수 있어요. 이 과정에서 같은 질량이라도 enzyme이 접촉할 수 있는 표면적이 커질 수 있습니다.', 'Mechanical digestion이 직접 peptide bond나 glycosidic bond를 끊는다는 뜻은 아니에요. Chemical digestion에서는 enzymes가 이런 결합의 hydrolysis를 돕습니다.'],
  ['2. Peristalsis · 전달 방향', 'Peristalsis는 근육 수축과 이완의 파동으로 내용물을 앞으로 보내는 데 기여해요. Esophagus가 bolus를 운반하는 모습을 생각해 보세요.', '수축이 있었다는 자료만으로 앞으로 이동했는지는 알기 어려워요. 시간에 따라 표시 입자의 위치를 추적하면 net movement를 확인할 수 있어요.'],
  ['3. Segmentation · 섞이는 정도', 'Small intestine의 segmentation에서는 인접 구간이 번갈아 수축해 내용물이 섞여요. Digestive secretions와 닿거나 epithelium 표면과 접촉할 기회가 늘어납니다.', 'Mixing과 propulsion은 하나의 장에서 함께 나타날 수 있어요. 한 장면을 분류할 때 어떤 효과가 더 뚜렷한지 먼저 설명하세요.'],
  ['4. Sphincter와 조절', 'Sphincter는 관의 특정 경계에서 내용물 흐름을 조절하는 고리 모양 구조예요. Pyloric sphincter는 stomach에서 duodenum으로 넘어가는 chyme에 관여합니다.', 'Enteric nervous system과 여러 신호가 운동과 분비를 조절해요. 같은 시간 동안 구간의 압력과 내용물의 위치를 함께 보면, 근육 활동과 실제 이동을 별개로 평가할 수 있어요.']
 ], ['수축 기록과 이동 기록', '수축은 여러 번 있었지만 표시 입자가 조금 앞으로 이동했고 전체에 넓게 퍼졌어요. 어떤 형태의 운동과 더 잘 맞는지, 무엇을 더 측정해야 하는지 적으세요.', 'Mixing이 주된 segmentation과 일치해요. 여러 시점의 표시 입자 위치를 기록하면 forward travel과 퍼짐을 분리할 수 있어요.', 'Peristalsis와 segmentation을 구분하고 운동이 만든 결과를 자료로 판단한다.'], [
  ['Chewing이 먼저 바꾸는 것은?', '음식 입자의 크기와 표면적', ['모든 peptide bond', '혈액의 DNA', 'Hormone receptor 종류'], 'Chewing은 음식의 물리적 크기를 줄여요.'],
  ['Peristalsis의 주요 역할은?', '내용물 propulsion', ['Bile 합성', 'Insulin secretion만', 'Amino acid 연결'], '수축 파동이 내용물을 이동시키는 데 기여해요.'],
  ['Segmentation이 직접 돕는 것은?', '내용물과 분비물의 mixing', ['Hormone의 synthesis만', '모든 음식의 즉각적인 배출', 'Nucleotide 복제'], '번갈아 일어나는 수축이 내용물을 섞어요.'],
  ['Pyloric sphincter가 조절하는 경계는?', 'Stomach와 duodenum', ['Mouth와 pharynx', 'Colon과 liver', 'Pancreas와 blood'], 'Chyme가 stomach를 나가는 경계예요.'],
  ['Forward travel은 15, Mixing은 85예요. 두드러진 효과는?', 'Mixing', ['Forward travel', '두 값이 같다.', '자료에 두 값이 없다.'], '같은 장면에서 두 지표를 비교해요.'],
  ['Net movement를 직접 평가하려면?', '표시 입자의 시간별 위치를 본다.', ['근육이 수축했다는 사실만 확인한다.', 'Enzyme 이름의 길이를 잰다.', '내용물 색만 비교한다.'], '위치의 변화가 순이동의 근거예요.'],
  ['Chemical digestion을 보여 주는 것은?', 'Enzyme이 glycosidic bond의 hydrolysis를 돕는다.', ['Chewing으로 크기가 줄어든다.', '입자가 전체에 섞인다.', 'Bolus가 esophagus를 내려간다.'], 'Chemical digestion은 분자 결합에 변화가 생겨요.'],
  ['Combined activity 그림의 해석은?', '이동과 혼합이 함께 나타날 수 있다.', ['한 구간에서는 두 운동이 함께 일어나지 않는다.', '무조건 mixing이 0이다.', 'Forward travel이 100으로 고정된다.'], '서로 다른 효과를 두 지표로 확인해요.']
 ]);

anatomyLesson(digestionUnitIndex, 'enzymes-and-bile', 'Enzymes, Bile & Chemical Digestion',
 'Carbohydrate, protein, lipid가 분해되는 위치와 분비물의 역할을 비교해요.',
 '가상 반응에서 bile과 lipase의 역할', 'Fatty acid product (model units)', 100, [
  ['Bile only', 'Bile만 넣은 모형에서는 초기값 0에서 fatty acid product가 늘지 않아요.', [['Initial', 0], ['After', 0]]],
  ['Lipase only', '같은 fat 양에서 lipase만으로 fatty acid product가 35까지 늘었어요.', [['Initial', 0], ['After', 35]]],
  ['Bile and lipase', 'Bile과 lipase가 함께 있을 때 80까지 늘었어요. Bile은 fat droplets를 분산시키고 lipase는 결합을 끊는 반응을 도와요.', [['Initial', 0], ['After', 80]]]
 ], [
  ['1. Carbohydrates · Starch에서 sugars까지', 'Salivary amylase는 mouth에서 starch 분해를 시작할 수 있어요. Small intestine에서는 pancreatic amylase가 starch의 일부 결합을 끊어 더 작은 carbohydrate 조각들을 만들어요.', 'Brush border enzymes가 작은 carbohydrate를 monosaccharides로 나눌 수 있어요. Lactase는 lactose를 glucose와 galactose로 분해하며, amylase와 substrate가 달라요.'],
  ['2. Proteins · Stomach에서 시작되는 경로', 'Stomach의 산성 환경은 pepsin이 작용하기 좋은 조건을 제공하고 Protein의 구조에도 영향을 줘요. Pepsin은 일부 peptide bonds의 hydrolysis를 도와요.', 'Duodenum으로 들어온 산성 chyme는 pancreatic bicarbonate 등의 작용으로 덜 산성인 조건으로 바뀔 수 있어요. Pancreatic proteases와 brush border enzymes가 더 작은 peptides와 amino acids가 만들어지는 데 기여합니다.'],
  ['3. Lipids · Emulsification과 hydrolysis', 'Bile salts는 큰 fat droplets가 더 작은 방울로 분산되는 emulsification을 도와요. 방울이 작아지면 같은 지방량에서 물과 접하는 표면이 커져 lipase가 접근하기 쉬워집니다.', 'Pancreatic lipase는 triglycerides의 ester bonds를 끊는 반응을 도와 fatty acids와 monoglycerides를 만들어요. Emulsification에서 방울 크기가 줄었다는 사실과 hydrolysis에서 새 분자가 생겼다는 사실을 구분하세요.'],
  ['4. 비교 실험의 조건', '가상 실험에서 같은 fat 양, pH, temperature와 시간을 사용하면 다른 처리군의 fatty acid product를 공정하게 비교할 수 있어요.', 'Lipase 조건 사이의 차이가 관찰되면 제품을 만드는 화학 반응 자체와 효율을 바꾼 표면 조건을 나눠 설명하세요. 대조 조건에서 product가 생기지 않았는지도 함께 확인합니다.']
 ], ['처리 조건을 바꿔 읽기', 'Lipase only와 Bile and lipase에서 생성물의 차이를 계산하세요. Bile only 결과도 사용해 각 처리의 역할을 설명하세요.', '80−35 = 45 model units예요. Bile만 넣은 경우 0이므로 이 모델에서 bile은 효소처럼 끊는 대신 지방 방울을 분산시켜 lipase 작용을 돕는다고 해석해요.', 'Bile과 digestive enzymes가 다른 방식으로 chemical digestion에 기여하는 이유를 설명한다.'], [
  ['Amylase가 분해하기 시작하는 주된 substrate는?', 'Starch', ['Protein', 'Triglyceride', 'DNA'], 'Amylase는 starch의 일부 결합에 작용해요.'],
  ['Lactase의 산물은?', 'Glucose와 galactose', ['Amino acids', 'Fatty acids만', 'Glycogen 두 개'], 'Lactose가 두 monosaccharides로 나뉘어요.'],
  ['Pepsin이 주로 작용하는 곳은?', 'Stomach', ['Esophagus', 'Gallbladder', 'Colon'], 'Pepsin은 산성 stomach 환경에서 작용해요.'],
  ['Duodenum의 산성 chyme를 중화하는 데 기여하는 것은?', 'Bicarbonate', ['Myelin', 'Hemoglobin', 'Insulin receptor'], 'Pancreatic bicarbonate가 pH 변화에 기여해요.'],
  ['Bile salts가 fat droplet에 미치는 효과는?', '방울을 분산시켜 접촉 면적을 늘린다.', ['Ester bonds를 enzyme처럼 직접 끊는다.', 'Protein을 직접 합성한다.', '모든 지방을 혈액에서 만든다.'], 'Emulsification은 방울의 크기와 분포를 바꿔요.'],
  ['Triglyceride의 ester bonds에 작용하는 enzyme은?', 'Lipase', ['Pepsin', 'Amylase', 'Lactase'], 'Lipase가 lipid의 hydrolysis를 도와요.'],
  ['Lipase only와 Bile and lipase의 산물 양 차이는?', '45 model units', ['35 model units', '80 model units', '115 model units'], '80에서 35를 빼요.'],
  ['처리군 간 비교에서 통제할 조건은?', 'pH, temperature, fat 양과 반응 시간', ['결과의 크기', 'Bile 유무까지 모두 동일하게 해 비교를 없앤다.', '그래프 제목의 길이만'], '반응 속도에 영향을 주는 다른 조건을 맞춰요.']
 ]);

anatomyLesson(digestionUnitIndex, 'intestinal-absorption', 'Intestinal Absorption · Blood vs. Lymph',
 'Glucose, amino acids와 장쇄 지방의 대표 경로를 villus에서 추적해요.',
 'Intestinal lumen에서 첫 운반 경로까지', '', 0, [
  ['Glucose', 'Glucose는 enterocyte를 거쳐 blood capillary로 들어가고 hepatic portal circulation을 통해 liver 쪽으로 향해요.', [0]],
  ['Amino acids', 'Amino acids도 여러 transporters를 거쳐 enterocyte를 통과해요. 대표 경로는 blood capillary와 hepatic portal circulation이에요.', [1]],
  ['Long-chain lipids', '장쇄 지방의 많은 성분은 enterocyte에서 다시 조립되어 chylomicrons에 담겨요. Lacteal을 지나 lymph로 이동한 뒤 혈액에 합류해요.', [2]]
 ], [
  ['1. Villi, microvilli와 두 출구', 'Villus는 mucosa에서 lumen 쪽으로 나온 돌출 구조예요. 내부에는 blood capillaries와 lacteal이 있어요. Microvilli는 개별 enterocyte의 apical membrane에 있는 더 작은 돌기입니다.', 'Villus와 microvilli는 다른 크기의 구조이며 둘 모두 교환 표면 확대에 기여해요. Lumen, enterocyte, blood capillary, lacteal을 그림에 따로 표시하세요.'],
  ['2. Glucose와 amino acids · Portal blood', '대표적으로 glucose는 apical surface의 sodium–glucose cotransport로 들어오고 basolateral surface에서 transporter를 통해 나갈 수 있어요. Na⁺의 gradient가 apical uptake를 돕습니다.', 'Amino acids도 종류에 따라 다른 transporters를 사용해요. 많은 수용성 흡수 산물은 villus의 blood capillaries로 들어간 뒤 hepatic portal circulation을 거쳐 liver로 향해요.'],
  ['3. Long-chain lipids · Lacteal과 lymph', 'Bile salts를 포함한 micelles가 lipid digestion products의 일부를 enterocyte 표면으로 가져와요. Lipid 성분이 cell에 들어온 뒤 triglycerides 형태로 다시 조립될 수 있어요.', 'Chylomicrons에는 지방이 포장돼 있고, villus의 lacteal로 들어갈 수 있어요. 그 뒤 lymph를 따라 혈액에 합류합니다. 짧은 fatty acids 등 일부 지방 성분에는 다른 경로가 가능해요.'],
  ['4. 막의 양쪽에서 일어나야 하는 일', 'Apical uptake가 작동해도 basolateral exit가 막히면 흡수 산물이 transport system에 충분히 도달하지 못할 수 있어요. Cell 내부의 증가와 blood 쪽의 증가를 따로 측정해야 해요.', '지방 경로의 지연 위치를 찾을 때도 lumen, enterocyte, lacteal 중 어디에서 신호가 늘거나 줄었는지 비교하세요. 한 위치의 자료만으로 어느 단계가 원인인지 확정하기는 어려워요.']
 ], ['경로를 처음부터 다시 그리기', 'Glucose와 long-chain lipids를 각각 lumen에서 첫 운반 통로까지 그리고, 혈액으로 들어가기 전에 lymph를 지나는 쪽을 고르세요.', 'Glucose는 enterocyte → blood capillary → hepatic portal circulation, long-chain lipids의 대표 경로는 enterocyte → chylomicron → lacteal → lymph → blood예요.', 'Villus의 구조를 이용해 수용성 영양소와 장쇄 지방의 첫 흡수 경로를 비교한다.'], [
  ['Villus의 중심에서 lymph로 이어지는 구조는?', 'Lacteal', ['Microvillus', 'Hepatic vein', 'Pancreatic duct'], 'Lacteal은 villus 안의 lymphatic capillary예요.'],
  ['Microvilli가 있는 표면은?', 'Enterocyte의 apical membrane', ['Liver의 duct 내부만', 'Blood cell의 nucleus', 'Gallbladder의 바깥면만'], 'Lumen을 향하는 표면의 작은 돌기예요.'],
  ['Glucose의 대표적인 apical uptake를 돕는 gradient는?', 'Na⁺ gradient', ['T4 gradient만', 'Collagen gradient', 'DNA gradient'], 'Sodium–glucose cotransport가 Na⁺의 이동과 연결돼요.'],
  ['Glucose가 villus의 blood capillary에 들어간 뒤 거치는 경로는?', 'Hepatic portal circulation', ['먼저 lacteal만', 'Pancreatic duct', 'Esophageal lumen'], 'Portal blood가 liver로 향해요.'],
  ['Chylomicrons의 대표적인 첫 운반 경로는?', 'Lacteal과 lymph', ['바로 hepatic portal blood만', 'Bile duct에서 gallbladder로', 'Stomach lumen'], 'Chylomicrons가 먼저 lymphatic 통로로 들어갈 수 있어요.'],
  ['Micelles의 역할과 잘 맞는 것은?', 'Lipid products 일부를 enterocyte 표면으로 운반한다.', ['모든 triglycerides를 plasma membrane 자체로 만든다.', 'Amino acids를 liver에서 합성한다.', 'Lymph를 stomach로 보낸다.'], 'Micelles는 lumen 내에서 lipid products가 표면에 닿도록 도와요.'],
  ['Glucose가 enterocyte 안에 쌓이고 blood 쪽에서 줄면 가능한 설명은?', 'Basolateral exit가 제한됐다.', ['Apical uptake가 반드시 완전히 멈췄다.', 'Blood에 이미 전량이 흡수됐다.', 'Glucose가 항상 chylomicrons로 변했다.'], 'Cell에서 혈액 쪽으로 나가는 단계도 필요해요.'],
  ['모든 fatty acids가 똑같은 흡수 경로를 쓰나요?', '일부 짧은 fatty acids는 long-chain lipid와 다르게 이동할 수 있다.', ['모두 반드시 chylomicrons를 거친다.', '모두 같은 bile duct를 지난다.', '지방은 전혀 흡수되지 않는다.'], '분자의 성질에 따라 흡수 경로가 달라질 수 있어요.']
 ]);

anatomyLesson(digestionUnitIndex, 'colon-liver-cases', 'Liver, Large Intestine & Digestive Cases',
 'Liver가 흡수된 물질을 받는 경로와 colon에서 일어나는 변화를 구분하고, 가상 lactose 사례를 해석해요.',
 'Lactose 처리에 따른 가상의 colon 유입', 'Material reaching colon (model units)', 100, [
  ['Lactose with high breakdown', '분해가 잘 되는 모형에서 colon에 도착하는 intact lactose는 10, 다른 비흡수 물질은 30이에요.', [['Lactose', 10], ['Other material', 30]]],
  ['Lactose with low breakdown', '분해가 적은 모형에서 intact lactose가 70, 다른 비흡수 물질은 30이에요.', [['Lactose', 70], ['Other material', 30]]],
  ['Pre-hydrolyzed lactose', '같은 양의 carbohydrate를 미리 hydrolysis한 모형에서 intact lactose는 5, 다른 비흡수 물질은 30이에요.', [['Lactose', 5], ['Other material', 30]]]
 ], [
  ['1. Liver · Portal blood의 첫 목적지', 'Small intestine에서 흡수된 많은 수용성 물질이 portal blood를 통해 liver로 향해요. Liver는 흡수된 영양소를 처리하고 일부 glucose를 glycogen 형태로 저장할 수 있어요.', 'Liver에는 bile을 만들어 lumen에 전달하는 역할도 있어요. Portal blood는 들어오는 경로, bile duct는 분비물이 duodenum 쪽으로 나가는 경로로 그림에서 따로 표시하세요.'],
  ['2. Colon · Water, electrolytes와 microbiota', 'Small intestine에서 상당량의 water가 흡수된 뒤에도 colon에는 water와 electrolytes가 남아 있어요. Colon은 이들의 일부를 더 흡수합니다.', 'Colon의 microbiota는 흡수되지 않고 남은 여러 물질을 fermentation해 일부 short-chain fatty acids와 gas를 만들 수 있어요. Colon의 기능을 water를 흡수하는 일 하나로만 정리하면 이런 변화가 빠져요.'],
  ['3. 낮은 lactase activity에서의 경로', 'Lactase activity가 낮은 모형에서는 lactose가 충분히 hydrolysis되지 않은 채 colon에 더 많이 도착할 수 있어요. Lumen에서 물의 이동이 달라질 수 있고, microbiota의 fermentation도 달라질 수 있습니다.', '이 사례에서 비교하는 것은 intact lactose 양이에요. 불편감은 여러 원인으로 나타날 수 있으므로 숫자 하나나 식후 증상만으로 개인의 상태를 판단하지 않아요.'],
  ['4. 원인에 더 가까운 가상 비교', '같은 양의 carbohydrate를 주고 intact lactose 조건과 pre-hydrolyzed 조건을 맞춰 비교하면, lactose를 작은 sugars로 나누는 단계가 결과와 관련 있는지 조사할 수 있어요.', '결과를 해석할 때 총 carbohydrate 양, 측정 시점, 다른 음식 성분을 맞췄는지 점검하세요. 다른 비흡수 물질이 일정하게 유지된 것은 가상 모형의 비교 조건입니다.']
 ], ['같은 총량으로 다른 분해 조건 비교', 'Low breakdown과 Pre-hydrolyzed에서 colon에 도착한 intact lactose 양 차이를 구하고, 이 관찰로 설명할 수 있는 것과 추가로 측정할 것을 한 가지씩 적으세요.', '70−5 = 65 model units예요. 비교는 intact lactose 유입 차이를 보여줘요. Fermentation이 달라졌는지를 보려면 gas 또는 관련 산물을 따로 비교해야 해요.', 'Liver와 colon의 역할을 구분하고 lactose 분해 자료에서 근거와 한계를 설명한다.'], [
  ['흡수된 많은 수용성 nutrients가 liver로 가는 경로는?', 'Hepatic portal circulation', ['Bile duct', 'Esophagus', 'Gallbladder lumen'], '이 경로는 intestine에서 liver로 혈액을 운반해요.'],
  ['Liver에서 glucose를 저장하는 형태는?', 'Glycogen', ['Lactose', 'Chylomicron의 단백질', 'Cellulose'], 'Glycogen은 glucose 저장 형태예요.'],
  ['Colon이 흡수할 수 있는 것은?', '남아 있는 water와 일부 electrolytes', ['대부분의 dietary protein 전체', 'Bile만', '모든 intact starch'], 'Colon에서 water와 electrolytes를 더 흡수할 수 있어요.'],
  ['Microbiota의 fermentation 산물로 가능한 것은?', 'Short-chain fatty acids와 gas', ['오직 glycogen', 'Insulin과 glucagon만', 'DNA polymerase만'], '일부 비흡수 물질을 fermentation할 수 있어요.'],
  ['Lactase activity가 낮을 때 나타날 수 있는 변화는?', 'Intact lactose가 colon으로 더 많이 들어간다.', ['Colon에 도달하기 전에 모든 lactose가 사라진다.', '모든 lactose가 chylomicron으로 이동한다.', 'Glucose가 아예 intestine에 없어진다.'], 'Small intestine에서 lactose가 덜 hydrolysis될 수 있어요.'],
  ['Low breakdown 대비 Pre-hydrolyzed에서 intact lactose는 얼마나 줄었나요?', '65 model units', ['5 model units', '30 model units', '75 model units'], '70에서 5를 빼요.'],
  ['Intact lactose 자료만으로 확정하기 어려운 것은?', 'Fermentation 산물이 얼마나 변했는지', ['그래프가 70을 표시하는지', '가장 낮은 막대가 5인지', '70이 5보다 큰지'], '산물의 변화를 확인하려면 직접 측정해야 해요.'],
  ['가상 반응에서 lactose 형태만 비교하려면 무엇을 맞추나요?', '총 carbohydrate 양과 관찰 시간', ['두 조건의 lactose 형태도 반드시 같게 한다.', '한 조건의 시간만 기록한다.', '동시에 여러 음식 성분을 바꾼다.'], '형태 외의 차이가 해석에 영향을 주지 않도록 맞춰요.']
 ]);

foundationCheckpoints['colon-liver-cases'] = {
 prompt: '가상 식사에 starch, Protein, long-chain triglycerides가 들어 있어요. 각 영양소가 어떤 형태로 흡수되며 첫 운반 통로가 어디인지 적으세요. 별도 모형에서 bile이 줄었는데 lipase 양은 그대로일 때 lipid digestion products가 줄 수 있는 이유와 확인할 측정을 하나씩 제시하세요.',
 solution: 'Starch에서 나온 glucose와 Protein에서 나온 amino acids는 enterocyte를 거쳐 blood capillaries와 hepatic portal circulation으로 이동해요. 장쇄 지방의 분해 산물은 enterocyte에서 다시 triglycerides로 조립되어 chylomicrons에 담기고 lacteal과 lymph를 거칠 수 있어요. Bile이 줄면 emulsification과 fat 표면에 대한 lipase 접근이 감소할 수 있어요. 같은 lipase 조건의 droplet 크기와 fatty acid product 자료를 비교해 확인할 수 있어요.',
 rubric: '5점 · 세 영양소의 흡수 형태와 경로 각 1점, bile과 lipase 역할의 구분 1점, 적절한 후속 측정 1점.'
};

function drawDigestiveDiagram(theme, [stage], ctx, text, line, dot) {
  const ink = '#193c48';
  const accent = '#793c77';
  ctx.fillStyle = '#f8f3ee';
  ctx.fillRect(0, 0, 430, 280);
  const absorption = theme === 'intestinal-absorption';
  if (absorption) {
    text('Intestinal villus · simplified cross-section', 20, 27, ink, 17);
    ctx.beginPath();
    ctx.moveTo(100, 232);
    ctx.bezierCurveTo(96, 153, 124, 58, 207, 58);
    ctx.bezierCurveTo(287, 58, 314, 153, 316, 232);
    ctx.closePath();
    ctx.fillStyle = '#f1d5c8';
    ctx.fill();
    line([[134, 229], [147, 144], [178, 111], [191, 221]], '#bd4963', 6);
    line([[237, 228], [237, 132], [216, 104]], '#2c8281', 7);
    dot(stage === 2 ? 233 : 151, stage === 1 ? 173 : 143, 9, accent);
    text('Blood capillary', 17, 252, '#9f294c', 16);
    text('Lacteal', 290, 252, '#176765', 16);
    text(['Glucose → blood', 'Amino acids → blood', 'Chylomicrons → lymph'][stage], 232, 86, ink, 14);
    return;
  }

  text('Digestive tract & accessory organs', 20, 28, ink, 18);
  const positions = [[38, 65], [112, 65], [190, 65], [275, 65], [350, 142], [350, 222], [217, 222]];
  const labels = ['Mouth', 'Pharynx', 'Esophagus', 'Stomach', 'Duodenum', 'Ileum', 'Colon'];
  const points = positions.map(([x, y]) => [x + 18, y + 18]);
  line(points, '#779898', 4);
  line([[185, 154], [283, 154], points[4]], '#8a754c', 3);
  line([[185, 181], [283, 181], points[4]], '#8a754c', 3);
  text('Bile duct', 109, 158, ink, 14);
  text('Pancreatic duct', 68, 185, ink, 14);
  positions.forEach(([x, y], index) => {
    const selected = (stage === 0 && index <= 2) || (stage === 1 && index >= 3 && index <= 4) || (stage === 2 && index >= 5);
    dot(x + 18, y + 18, selected ? 12 : 8, selected ? accent : '#437a7b');
    text(labels[index], x - 9, y + 45, ink, 13);
  });
  text('Rectum follows colon', 20, 265, ink, 14);
}
