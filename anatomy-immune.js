'use strict';

anatomyUnits.push({ id: 'bio-immune', title: 'Lymphatic & Immune Systems', lessons: [] });
const immuneIndex = anatomyUnits.length - 1;
function immuneLesson(theme, title, intro, lab, axis, max, states, chapters, exercise, questions, source) {
  anatomyReferences[theme] = [['OpenStax · Lymphatic and Immune Systems', openStaxAnatomy + source]];
  anatomyLesson(immuneIndex, theme, title, intro, lab, axis, max, states, chapters, exercise,
    questions.map(([q, answer, a, b, c, reason]) => [q, answer, [a,b,c], reason]));
}
immuneLesson('lymphatic-anatomy','Lymph, Lymphatic Vessels & Organs','Interstitial fluid가 lymph로 들어가 다시 venous blood와 만나는 경로를 따라가요.',
 'Tissue에서 vein까지','',0,[
 ['Tissue','Tissue 사이의 interstitial fluid 일부가 막힌 끝을 가진 lymphatic capillary로 들어가면 lymph라고 불러요.',[0]],
 ['Vessel and node','Collecting vessels가 lymph를 운반해요. 경로에 있는 lymph node에서는 lymph 속 물질이 immune cells와 만날 수 있어요.',[1]],
 ['Venous return','Lymph는 큰 lymphatic ducts를 거쳐 neck 부근의 venous circulation으로 합류합니다.',[2]]
 ],[
 ['1. 같은 fluid의 위치별 이름','Capillary에서 여과된 물과 일부 solutes가 tissue의 세포 사이에 있으면 interstitial fluid라고 해요. 이 fluid의 일부가 lymphatic capillary로 이동하면 lymph입니다.','Lymphatic capillary의 겹쳐진 endothelial edges는 주변 압력이 더 높을 때 fluid가 들어오는 데 도움을 줘요. 이는 blood capillary에서 조직으로 나오는 단계와는 별개예요.'],
 ['2. Collecting vessels와 duct','Lymphatic vessels에는 한 방향으로 흐르도록 돕는 valves가 있어요. 주변 skeletal muscle 수축과 vessel 자체의 수축 등이 흐름에 기여합니다.','Thoracic duct는 몸 대부분에서 오는 lymph를 받아요. 오른쪽 위쪽 일부 영역의 lymph는 right lymphatic duct 등을 통해 돌아올 수 있어요. 두 경로는 결국 venous blood로 이어집니다.'],
 ['3. Node, spleen, thymus','Lymph nodes는 lymph를 받는 곳이에요. Spleen은 주로 blood를 감시하고 노화된 blood cells의 제거에 관여합니다. 두 구조에 도착하는 fluid를 구분하세요.','Bone marrow는 blood cells의 출발점이며 B cells의 성숙에 관여해요. T cells는 thymus에서 성숙합니다. 성숙 장소와 실제로 immune response가 시작될 수 있는 장소는 다를 수 있어요.'],
 ['4. 앞 단원과 연결하기','Intestinal villus의 lacteal은 lymphatic capillary의 한 예예요. Chylomicrons는 lacteal로 들어가 lymph를 따라 이동한 뒤 venous blood에 합류할 수 있습니다.','장쇄 지방의 운반과 tissue fluid의 회수는 출발점과 내용물이 다르지만 같은 종류의 운반망에 합류해요. 처음 만나는 혈관을 순서도로 찾아 보세요.']
 ],['두 fluid를 비교','Lymph node와 spleen에 처음 들어오는 대표 fluid를 쓰고, lacteal에서 출발한 물질이 마지막에 어디로 돌아가는지 설명하세요.','Lymph node는 lymph, spleen은 blood를 받아요. Lacteal에서 들어온 물질은 lymphatic vessels와 duct를 거쳐 venous blood로 이어질 수 있어요.','Lymph의 흐름을 그리고 주요 lymphatic organs의 역할을 구분한다.'],[
 ['Interstitial fluid가 lymph가 되는 시점은?','Lymphatic capillary에 들어갈 때','Vein에서 나올 때','Thymus를 떠날 때','Spleen에서 만들어질 때','이름은 fluid가 있는 공간을 반영해요.'],
 ['Collecting vessel의 valves는?','역방향 흐름을 제한한다.','모든 flow를 막는다.','Antibody를 합성한다.','혈액을 artery로 직접 보낸다.','Valves는 순방향 흐름에 기여해요.'],
 ['Lymph가 돌아가는 곳은?','Venous circulation','Small intestine lumen','Aortic valve','Trachea','큰 duct를 거쳐 veins에 합류해요.'],
 ['몸 대부분의 lymph가 모이는 대표 duct는?','Thoracic duct','Pancreatic duct','Bile duct','Ureter','Thoracic duct는 넓은 영역을 받습니다.'],
 ['Spleen이 직접 감시하는 대표 fluid는?','Blood','Lymph만','Bile','Alveolar air','Spleen에는 blood가 흐릅니다.'],
 ['T cells가 성숙하는 대표 장소는?','Thymus','Gallbladder','Bronchiole','Aorta','Thymus는 T cell maturation에 관여해요.'],
 ['Villus에서 chylomicrons가 처음 들어가는 lymphatic 구조는?','Lacteal','Hepatic vein','Bronchus','Pancreatic islet','Lacteal이 일부 지방 흡수 산물을 운반해요.'],
 ['Muscle movement가 lymph flow를 돕는 이유는?','Vessels를 압박해 fluid 이동을 돕는다.','Lymph를 새로 합성한다.','모든 valves를 없앤다.','Lymph를 bile로 바꾼다.','압박과 valves가 흐름에 함께 기여해요.']
 ],'21-1-anatomy-of-the-lymphatic-and-immune-systems');

immuneLesson('lymph-return-edema','Fluid Return & Edema','Filtration이 많아진 경우와 lymph drainage가 줄어든 경우를 자료에서 구분해요.',
 'Tissue fluid의 유입과 회수','Flow (model mL per interval)',20,[
 ['Balanced','Filtration 10, Drainage 10이에요. Net accumulation은 0이에요.',[['Filtration',10],['Drainage',10]]],
 ['Higher filtration','Filtration 17, Drainage 12예요. Drainage도 늘었지만 5가 남아요.',[['Filtration',17],['Drainage',12]]],
 ['Lower drainage','Filtration 10, Drainage 5예요. 같은 net accumulation 5가 다른 변화에서 생겼어요.',[['Filtration',10],['Drainage',5]]]
 ],[
 ['1. Fluid balance의 두 단계','Blood capillary에서 tissue로 fluid가 이동하고 lymphatic vessels가 일부를 회수해요. 단순 지역 모형에서 filtration이 drainage를 넘으면 tissue fluid가 늘 수 있어요.','Graph에서는 같은 시간 동안의 volume을 비교해요. 한쪽이 mL/min이고 다른 쪽이 5분 동안의 mL라면 단위를 맞춘 뒤 차이를 구해야 합니다.'],
 ['2. Filtration을 바꾸는 조건','Capillary hydrostatic pressure는 fluid가 밖으로 이동하는 데 기여해요. Plasma proteins에 의한 oncotic pressure 차이와 barrier permeability도 filtration에 영향을 줍니다.','Inflammation에서 permeability가 달라질 수 있어요. 똑같이 tissue fluid가 늘어도 압력 변화와 permeability 변화는 서로 다른 관찰을 요구합니다.'],
 ['3. Drainage가 제한되면','Lymphatic flow가 제한되면 같은 filtration에서도 tissue에 fluid가 남을 수 있어요. 회수 경로는 fluid뿐 아니라 일부 proteins도 운반합니다.','Edema는 tissue에 fluid가 축적된 상태를 뜻해요. Edema의 크기만 보고 여러 가능한 경로 중 하나를 확정하기는 어려워요.'],
 ['4. 시간에 따른 관찰','한 구간에 5가 축적됐다고 다음 구간에도 같은 양이 남는다는 보장은 없어요. 압력과 drainage가 달라지는지 시간별로 확인하세요.','독립적으로 filtration과 drainage를 비교하는 것이 원인을 좁히는 데 도움이 돼요. 이 숫자들은 기전을 구별하기 위한 가상 자료입니다.']
 ],['같은 결과, 다른 흐름','두 교란에서 net accumulation을 계산하고, 두 모델을 가를 수 있는 관찰값 한 가지를 적으세요.','둘 다 5예요. Drainage가 각각 12와 5이므로 같은 시간 동안 drainage를 비교하면 구분할 수 있어요.','Fluid 축적을 계산하고 filtration과 drainage를 구별한다.'],[
 ['Balanced의 순변화는?','0','10','20','−10','10−10이에요.'],
 ['Higher filtration의 순변화는?','+5','−5','+29','+12','17−12예요.'],
 ['Lower drainage의 순변화는?','+5','0','+15','−5','10−5예요.'],
 ['같은 edema 관찰로 가능한 두 설명은?','Filtration 증가 또는 drainage 감소','두 흐름이 언제나 0','Antibody 증가만','Tidal volume 감소만','여러 경로가 같은 fluid 축적을 만들 수 있어요.'],
 ['Plasma proteins의 관련 힘은?','Oncotic pressure','Electrical threshold','Action potential','Alveolar pressure만','Protein에 의한 삼투 효과와 관련돼요.'],
 ['Filtration과 drainage를 빼기 전에 확인할 것은?','측정 간격과 단위','막대의 색만','Lymph node의 이름 길이','Graph의 제목만','같은 시간 단위로 비교해야 해요.'],
 ['Edema 하나만으로 찾기 어려운 것은?','어느 흐름이 변화를 일으켰는지','Fluid가 축적됐는지','5가 0보다 큰지','두 값의 단위가 쓰였는지','원인마다 직접 비교할 자료가 필요해요.'],
 ['Inflammation에서 filtration에 영향을 줄 수 있는 것은?','Barrier permeability','DNA base의 개수만','Thymus의 이름','Aorta의 valve sound만','투과성 변화가 fluid 이동에 영향을 줄 수 있어요.']
 ],'21-1-anatomy-of-the-lymphatic-and-immune-systems');

immuneLesson('innate-inflammation','Innate Defenses & Inflammation','Barrier, inflammation, phagocytosis를 구분하고 국소 반응이 시간에 따라 달라지는 이유를 살펴봐요.',
 '가상 tissue 반응의 시간 경과','Relative marker (model units)',100,[
 ['Baseline','Local signal 10, Neutrophils 10이에요.',[['Local signal',10],['Neutrophils',10]]],
 ['Early','Local signal 80, Neutrophils 25예요. 이 모델에서는 신호가 먼저 높아져요.',[['Local signal',80],['Neutrophils',25]]],
 ['Later','Local signal은 40, Neutrophils는 75예요. 지금은 cell 신호가 더 두드러져요.',[['Local signal',40],['Neutrophils',75]]]
 ],[
 ['1. Barrier의 세 가지 예','Skin과 mucosal epithelium은 물리적 경계를 만들어요. Mucus와 cilia는 입자 이동을 줄이고 여러 분비물의 화학적 성질도 보호 역할을 해요.','Barrier 안쪽에서 나타난 반응을 볼 때 손상 자체와 외부 물질에 대한 반응을 구분하세요. Tissue 손상만으로도 inflammation이 일어날 수 있어요.'],
 ['2. Inflammation의 국소 변화','Tissue의 signals가 vasodilation과 permeability 변화에 관여할 수 있어요. 혈류 증가와 fluid 축적은 redness, warmth, swelling과 각각 연결될 수 있습니다.','Inflammation은 여러 관찰을 묶은 과정이에요. Swelling 하나로 시작 원인을 특정할 수는 없어요.'],
 ['3. Phagocytosis와 초기 방어','Neutrophils와 macrophages는 일부 물질을 둘러싸고 내부에서 처리하는 phagocytosis를 할 수 있어요. Chemical signals가 cell을 해당 위치로 유도할 수 있습니다.','Complement 같은 circulating proteins도 innate defense에 기여할 수 있어요. 예를 들어 표면에 붙어 phagocytes의 인식을 돕는 작용이 있어요.'],
 ['4. 여러 시점의 순서 읽기','가상 model에서 local signal의 최고 관측값은 Early에, neutrophil marker는 Later에 나타나요. 어느 값이 먼저 증가했는지와 두 peak가 언제 관찰됐는지를 나눠 쓰세요.','순서가 원인 가설에 도움을 주지만 한 신호가 다른 반응을 직접 만들었는지를 혼자 증명하지는 않아요. 더 촘촘한 시점이나 독립적인 비교가 필요해요.']
 ],['Peak와 원인 구분','두 marker의 최고 관측 시점을 적고, 이 자료로 인과관계를 확정할 수 있는지 설명하세요.','Local signal은 Early, Neutrophils는 Later예요. 시간 순서가 가설을 뒷받침하지만 직접 원인은 확정할 수 없어요.','Innate defenses를 구분하고 inflammation 자료의 시간 순서를 해석한다.'],[
 ['물리적인 barrier의 예는?','Skin epithelium','Antibody만','T cell receptor만','Plasma glucose','연속된 표면이 외부와 내부를 가릅니다.'],
 ['Vasodilation이 연결될 수 있는 변화는?','Local blood flow 증가','모든 blood flow의 정지','Hemoglobin 합성만','모든 tissue fluid 제거','혈관 너비 변화가 흐름에 영향을 줘요.'],
 ['Permeability 증가가 기여할 수 있는 관찰은?','Swelling','Action potential만','Tidal volume만','DNA 복제','Fluid가 tissue 쪽으로 더 이동할 수 있어요.'],
 ['Phagocytosis를 수행할 수 있는 cell은?','Neutrophil','Erythrocyte','Platelet만','Enterocyte만','Neutrophils는 일부 물질을 둘러싸 처리할 수 있어요.'],
 ['Tissue 손상만으로 inflammation이 가능한가요?','가능하다.','항상 불가능하다.','Antibody가 있어야만 한다.','기계적 손상은 tissue에 영향을 주지 않는다.','손상된 tissue의 signal도 반응을 시작할 수 있어요.'],
 ['Local signal의 최고 관찰값은?','Early의 80','Later의 75','Baseline의 10','Later의 40','Marker를 다른 막대와 혼동하지 마세요.'],
 ['Later의 Neutrophils 값은?','75','40','25','10','Later 장면의 해당 막대예요.'],
 ['시간 순서가 보여 주는 것은?','가능한 가설을 좁히는 단서','인과관계의 확정','모든 marker가 같다는 증거','관측한 값이 모두 0이라는 증거','함께 변화해도 대체 설명이 있을 수 있어요.']
 ],'21-2-barrier-defenses-and-the-innate-immune-response');

immuneLesson('adaptive-memory','Adaptive Immunity & Immune Memory','B cells, T cells, memory cells가 맡는 역할을 연결하고 첫 노출과 재노출을 비교해요.',
 '같은 antigen의 첫 반응과 재노출 반응','Antibody signal (model units)',100,[
 ['Day 0','첫 반응의 시작은 0, 재노출 반응의 시작은 10이에요.',[['First',0],['Repeat',10]]],
 ['Day 4','첫 반응 12, 재노출 반응 60이에요. 같은 경과 시간의 값을 비교하세요.',[['First',12],['Repeat',60]]],
 ['Day 8','첫 반응 42, 재노출 반응 85예요. 두 값 모두 증가했지만 재노출 신호가 더 높아요.',[['First',42],['Repeat',85]]]
 ],[
 ['1. Antigen recognition','Adaptive immune responses에서는 특정 antigen을 인식하는 lymphocytes가 활성화될 수 있어요. 같은 antigen을 만나도 어떤 cell이 인식했는지에 따라 역할이 다릅니다.','Antigen-presenting cells는 peptide 조각을 MHC에 표시할 수 있어요. T cell은 이 조합을 인식하며, 반응에는 다른 보조 신호도 필요할 수 있습니다.'],
 ['2. B cells, plasma cells, antibodies','활성화된 B cells 일부는 plasma cells가 되어 antibodies를 분비해요. Antibodies는 특정 표적에 결합하고 일부 표적을 중화하거나 다른 방어 과정이 인식하도록 도와요.','항체 반응 자료는 adaptive immunity의 한 부분을 보여줘요. 이 자료만으로 T cell activity까지 직접 읽을 수는 없어요.'],
 ['3. Helper와 cytotoxic T cells','Helper T cells는 신호를 통해 다른 immune cells의 반응 조절에 기여해요. Cytotoxic T cells는 특정 신호가 표시된 세포를 제거하는 데 관여할 수 있어요.','T cells의 역할과 plasma cells의 antibody 분비를 구분하세요. 같은 adaptive response에도 여러 types의 cells가 서로 다른 단계를 맡습니다.'],
 ['4. Memory와 response timing','첫 노출 이후 일부 B cells와 T cells는 memory cells로 남을 수 있어요. 같은 antigen을 다시 만나면 반응이 더 빠르거나 강할 수 있습니다.','재노출의 높은 시작값에는 남아 있던 antibodies가 기여할 수 있어요. Day 0과 Day 4를 같이 보면 시작값과 초기 증가량을 구별할 수 있어요.']
 ],['증가량부터 비교','Day 0에서 Day 4까지 첫 반응과 재노출 반응이 각각 얼마나 증가했나요? 이 그래프가 직접 재는 것은 무엇인가요?','첫 반응은 12, 재노출은 50 model units 증가했어요. 이 그림은 antibody signal을 재요.','Adaptive immune cells의 역할과 immune memory 자료를 구분한다.'],[
 ['많은 antibodies를 분비하는 것은?','Plasma cells','Erythrocytes','Platelets','Villus의 lacteals','활성화된 B cells 일부가 plasma cells가 돼요.'],
 ['다른 immune cells의 반응을 조절하는 역할은?','Helper T cells','Erythrocytes','Platelets','Alveolar type I cells','Helper T cells가 신호를 보내요.'],
 ['Cytotoxic T cells에 해당할 수 있는 기능은?','특정 신호를 표시한 세포 제거','항상 모든 antibody를 직접 분비','Oxygen 운반','Lymph를 blood로 펌프질','표적 cell의 제거에 관여할 수 있어요.'],
 ['Antigen-presenting cell이 T cell에 표시할 수 있는 것은?','Peptide–MHC 조합','Tidal volume','Glycogen만','Hemoglobin saturation','T cell은 표시된 조합을 인식할 수 있어요.'],
 ['Memory의 대표 결과는?','같은 antigen 재노출에 더 빠르게 반응할 수 있다.','모든 antigen에 반응이 동일하다.','첫 반응은 절대 일어나지 않는다.','모든 blood proteins가 없어져야 한다.','이전에 활성화된 memory cells가 남을 수 있어요.'],
 ['Repeat의 Day 0→4 증가량은?','50','60','12','70','60에서 10을 빼요.'],
 ['Day 8의 첫 반응은?','42','85','12','0','First 막대를 읽어요.'],
 ['Antibody 그래프만으로 직접 알기 어려운 것은?','Cytotoxic T cell activity','Antibody signal 크기','측정 시점','서로 다른 막대의 차이','T cell activity는 다른 측정값이에요.']
 ],'21-4-the-adaptive-immune-response-b-lymphocytes-and-antibodies');

immuneLesson('vaccination-evidence','Vaccination & Immune Response Evidence','가상의 집단 자료에서 exposure 이후 발생률을 계산하고 antibody 자료와 구분해요.',
 '가상 집단의 관찰 비율','Observed cases (%)',25,[
 ['First comparison','같은 기간에 A는 100명 중 8명, B는 100명 중 20명이에요.',[['Group A',8],['Group B',20]]],
 ['Equal counts','두 집단 모두 10건이지만 A는 200명 중 10명, B는 100명 중 10명이에요.',[['Group A',5],['Group B',10]]],
 ['Matched comparison','조건을 맞춘 새 가상 비교에서 A는 100명 중 6명, B는 100명 중 12명이에요.',[['Group A',6],['Group B',12]]]
 ],[
 ['1. Immune memory의 적용','Vaccination은 adaptive immune system이 특정 antigen에 대한 기억을 형성하도록 도울 수 있어요. 이후 노출에서 response가 달라지는 원리는 앞 레슨의 memory와 연결됩니다.','어떤 질환이나 제품을 비교할 때는 결과가 무엇인지 먼저 확인해요. Antibody response, 감염 관찰, 증상 발생과 중증 결과는 서로 다른 outcome이에요.'],
 ['2. Antibody 자료와 집단 자료','Antibody 수치는 immune response의 한 종류를 나타내요. 반면 population study에서 증상이 기록된 사람의 비율은 정의된 시간 내의 관찰 결과예요.','두 결과는 관련될 수 있으나 하나를 다른 값으로 바로 환산할 수는 없어요. 실제로 어떤 비교가 적절한지는 outcome, 추적 기간과 연구 설계에 따라 달라져요.'],
 ['3. 분모와 비교 단위','Cases를 그룹의 전체 참가자 수로 나누면 관찰 비율이 나와요. 6%와 12%의 차이는 6 percentage points이고, 6%는 12%의 절반이에요.','같은 10건도 200명과 100명에서 다른 비율이에요. 분모가 달라지면 건수만으로는 공정하게 비교하기 어려워요.'],
 ['4. 비교의 한계','Exposure, 연령 구성, follow-up 기간과 outcome definition이 다르면 관찰 비율이 달라질 수 있어요. 비교 결과를 읽을 때 어떤 조건을 맞췄는지 확인하세요.','그래프는 계산 연습용 가상 자료예요. 실제 제품의 효과를 나타내려면 특정 outcome과 시점에 대한 연구 자료, 표본 수와 불확실성이 필요해요.']
 ],['6%와 12% 설명하기','Matched comparison에서 absolute difference와 비율의 관계를 각각 쓰고, 무엇을 알아야 집단을 공정하게 비교할 수 있는지 적으세요.','차이는 6 percentage points이며 A는 B의 절반이에요. 노출, 추적 기간, outcome 정의 등을 같은 기준으로 비교해야 해요.','가상 집단 자료의 분모를 확인하고 immune response와 health outcome을 구분한다.'],[
 ['Vaccination이 활용하는 adaptive 기능은?','Immune memory','Gas exchange','Platelet plug만','Osmosis만','특정 antigen에 대한 기억 형성을 도울 수 있어요.'],
 ['200명 중 10명의 비율은?','5%','10%','20%','2%','10÷200×100이에요.'],
 ['6%와 12%의 absolute difference는?','6 percentage points','50 percentage points','18 percentage points','0 percentage points','두 비율의 차이를 구해요.'],
 ['6%는 12%의 얼마인가요?','절반','두 배','6배','같은 값','6÷12 = 0.5예요.'],
 ['건수만 비교하기 특히 어려운 상황은?','집단 규모가 다르다.','두 분모를 함께 표시했다.','같은 기준으로 비율을 구했다.','측정 단위가 표에 있다.','건수가 같아도 비율은 다를 수 있어요.'],
 ['Antibody 신호가 직접 보여 주는 것은?','측정한 antibody 반응','집단의 증상 비율 자체','모든 T cell 활동','정확한 추적 기간 자체','Immune marker와 실제 outcome을 구분해요.'],
 ['가상 집단 비교에서 맞춰 볼 조건은?','Outcome 정의와 follow-up 기간','막대 색만','집단 이름 길이만','모든 실제 결과값','관찰 기준을 공통으로 맞춰야 해요.'],
 ['실제 연구의 효과 범위를 평가할 추가 자료는?','표본 수와 결과의 불확실성','가상 그래프 제목만','표의 글꼴만','가장 높은 값 하나만','측정된 효과의 크기와 정밀도를 구분해야 해요.']
 ],'21-5-the-immune-response-against-pathogens');

foundationCheckpoints['vaccination-evidence'] = {
 prompt: '사례 A의 가상 tissue에서 filtration 15, lymph drainage 8이에요. 순축적을 계산하고 fluid가 정상적으로 혈액으로 돌아가는 경로를 그리세요. 사례 B에서는 같은 antigen의 첫 반응이 Day 0에 0, Day 4에 15이고 재노출은 12와 54예요. 각 증가량을 구하고 이 자료가 직접 평가하지 못하는 immune outcome을 하나 쓰세요.',
 solution: 'A는 15−8 = 7이며 interstitial fluid → lymphatic capillary → collecting vessel과 lymph nodes → duct → venous circulation으로 이어져요. B의 초기 증가량은 15와 42예요. Antibody signal은 T cell activity나 실제 증상 여부를 직접 보여주지 않아요.',
 rubric: '5점 · 순축적 1점, fluid 경로 1점, 두 증가량 각 1점, 자료 한계 1점.'
};

function drawLymphaticDiagram([stage], ctx, text, line, dot) {
  ctx.fillStyle = '#eef8f4';
  ctx.fillRect(0, 0, 430, 280);
  const ink = '#193c48';
  text('Interstitial fluid to venous blood', 22, 32, ink, 18);
  const nodes = [[59,105,'Tissue fluid'],[168,105,'Capillary'],[269,105,'Lymph node'],[366,185,'Vein']];
  const segments = [[[59,105],[168,105]],[[168,105],[269,105]],[[269,105],[313,105],[366,185]]];
  segments.forEach((points,i)=>line(points,i===stage?'#793c77':'#8bb6a8',i===stage?7:3));
  nodes.forEach(([x,y,label])=>{
    dot(x,y,11,'#438477');
    text(label,x-39,y+30,ink,13);
  });
  text('→',103,98,ink,19);
  text('→',212,98,ink,19);
  text('↘',324,141,ink,19);
  text(['Fluid enters a lymphatic capillary','Collecting vessels carry lymph','Lymph returns through a duct'][stage],22,245,ink,15);
}
