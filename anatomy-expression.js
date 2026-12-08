'use strict';

const proteinSynthesis = anatomyReferences['dna-expression'][0];
Object.assign(anatomyReferences, {
  'dna-replication': [['OpenStax · Cell Growth and Division', openStaxAnatomy + '3-5-cell-growth-and-division']],
  'rna-processing': [proteinSynthesis],
  'translation-function': [proteinSynthesis, organicCompounds]
});

anatomyLesson(2, 'dna-replication', 'DNA Structure & Replication',
  '두 DNA strands의 방향을 읽고, 처음 있던 strand가 복제 뒤 어느 분자에 남는지 추적해요.',
  '처음 있던 strand를 셀 때', 'DNA duplex count', 4, [
    ['Start', '출발 DNA duplex 하나에 처음 있던 strand 두 가닥이 모두 들어 있어요.', [['Two original', 1], ['One original', 0], ['No original', 0]]],
    ['After round 1', '두 duplex에 처음 있던 strand가 한 가닥씩 들어 있어요.', [['Two original', 0], ['One original', 2], ['No original', 0]]],
    ['After round 2', '네 duplex 중 둘에 처음 있던 strand가 하나씩 남고 다른 둘에는 0개예요.', [['Two original', 0], ['One original', 2], ['No original', 2]]]
  ], [
    ['1. Backbone과 base pairing', 'DNA의 각 strand에는 sugar와 phosphate가 이어진 backbone이 있어요. Base는 안쪽을 향하고, 한 strand의 A와 T는 다른 strand의 T와 A에, G와 C는 C와 G에 대응합니다.', 'Backbone의 covalent bonds와 두 strand 사이의 hydrogen bonds를 구분해요. 두 strand를 벌리는 일은 각 strand의 backbone을 잘라 조각내는 것과 달라요.'],
    ['2. Antiparallel과 5′, 3′', '5′와 3′는 두 끝의 방향을 표시해요. 한 strand가 왼쪽에서 오른쪽으로 5′→3′라면, 맞은편 strand는 같은 위치 순서에서 3′→5′입니다.', '따라서 complement를 쓸 때는 먼저 각 위치에 대응하는 base를 찾고, 답을 5′→3′ 형식으로 요구하는지 확인하세요. 같은 complement도 어느 끝에서 시작해 읽느냐에 따라 문자 순서가 역전돼요.'],
    ['3. Replication fork에서의 합성', 'Helicase가 strands를 벌리면 각각이 template가 됩니다. DNA polymerase는 자라는 strand의 3′ 끝에 nucleotide를 추가하므로 새 DNA는 5′→3′로 합성돼요.', '두 templates의 방향이 반대이므로 같은 fork에서 한쪽은 연속적으로, 다른 쪽은 짧은 Okazaki fragments로 합성됩니다. DNA ligase는 이어진 fragment 사이 backbone의 틈을 봉합해요.'],
    ['4. Semiconservative replication의 세대별 예측', '출발 duplex의 strands 두 가닥을 서로 구별할 수 있다고 가정해요. 한 번 복제한 뒤에는 원래 strand가 한 가닥씩 나뉘어요. 한 번 더 복제하면 그 두 strand는 각각 다시 한 duplex에만 속해요.', 'Replication을 반복해 duplex 수는 늘어도 출발 때 이미 있던 strand는 이 모델에서 두 개예요. 원래 strand를 담은 duplex의 개수와 전체 duplex에서 차지하는 비율을 따로 생각하세요.']
  ], ['세 번째 복제 예측', '두 번째 복제 뒤 duplex가 네 개예요. 한 번 더 복제하면 전체 duplex 수와 출발 때의 strand가 들어 있는 duplex의 비율은 얼마인가요?', '8개 중 2개로 25%예요. 출발 strand 자체의 수는 그대로예요.', 'DNA 방향과 template 관계를 사용해 semiconservative replication의 결과를 예측한다.'], [
    ['DNA의 두 strands 사이에서 base pairing을 돕는 결합은?', 'Hydrogen bonds', ['Peptide bonds', 'Ester bonds만', 'Glycosidic bonds만'], '상보적 bases 사이에 hydrogen bonds가 생겨요.'],
    ['Antiparallel은 무엇을 뜻하나요?', '두 strand의 5′→3′ 방향이 서로 반대다.', ['두 strand에 같은 base가 있다.', '모든 결합이 반대 방향으로 끊어진다.', '한 strand에 3′ 끝이 없다.'], '짝지은 두 strand가 서로 반대 방향입니다.'],
    ['새 DNA nucleotide가 추가되는 쪽은?', '자라는 strand의 3′ 끝', ['자라는 strand의 5′ 끝만', '어느 쪽이든 방향이 없다.', 'Ribosome의 표면'], 'DNA polymerase가 3′ 끝을 늘려요.'],
    ['DNA strands를 벌리는 역할은?', 'Helicase', ['DNA ligase', 'Ribosome', 'tRNA'], 'Helicase가 template를 드러내요.'],
    ['같은 fork에서 한 strand가 짧은 fragments로 만들어지는 이유는?', 'Templates가 antiparallel이고 합성 방향이 정해져 있다.', ['한 template에 bases가 없다.', 'Ligase가 모든 DNA를 자른다.', '복제에는 방향이 없다.'], '합성은 두 쪽 모두 5′→3′입니다.'],
    ['DNA ligase가 맡는 역할은?', 'DNA backbone의 틈을 봉합한다.', ['RNA에서 introns를 제거한다.', 'Amino acids를 연결한다.', '먼저 DNA strands를 벌린다.'], '짧게 합성된 조각들을 연속 strand로 잇는 데 필요해요.'],
    ['첫 복제 후 출발 strand 두 개는 어디에 있나요?', '두 duplex에 하나씩', ['한 duplex에 둘 다', '네 duplex에 하나씩', '새 strand와 함께 모두 사라진다.'], '각 기존 strand가 새 strand와 짝지어요.'],
    ['두 번째 복제 후 original strand를 가진 duplex의 비율은?', '50%', ['0%', '25%', '100%'], '네 duplex 중 두 개가 해당해요.']
  ]);

anatomyLesson(2, 'rna-processing', 'Transcription & RNA Processing',
  'RNA가 만들어지는 단계와 처리되는 단계를 나눠 읽고, 같은 pre-mRNA에서 서로 다른 mature mRNA가 나오는 이유를 살펴봐요.',
  '같은 pre-mRNA의 두 가지 처리 결과', 'Segments in this model', 8, [
    ['Pre-mRNA', '가상 transcript에 exon 3개와 intron 2개가 있어요.', [['Exons', 3], ['Introns', 2]]],
    ['Isoform A', '두 intron이 없어지고 exon 세 개가 연결돼요.', [['Exons', 3], ['Introns', 0]]],
    ['Isoform B', '두 intron과 가운데 exon이 빠져요. Mature mRNA에 exon이 2개 남아요.', [['Exons', 2], ['Introns', 0]]]
  ], [
    ['1. Transcription에서 template 읽기', 'RNA polymerase는 선택된 DNA strand를 template로 삼아 RNA를 5′→3′ 방향으로 합성해요. RNA에서는 U가 쓰이며, DNA template의 A와 짝을 맞출 수 있어요.', 'Coding strand는 만들어지는 RNA와 같은 방향으로 놓고 비교할 수 있어요. RNA는 coding strand와 대체로 같은 base 순서를 가지지만 T 대신 U를 쓰고, mature mRNA는 processing을 거친 결과예요.'],
    ['2. Cap과 tail', '많은 eukaryotic pre-mRNA에는 5′ cap과 3′ poly(A) tail이 붙어요. 이 변화는 RNA의 안정성, nucleus 밖으로의 이동과 translation 개시에 관여할 수 있어요.', 'Poly(A) tail에 있는 A의 연속이 모두 DNA에서 그 길이 그대로 복사되었다고 생각하면 안 돼요. 여기서는 연결되는 exon 순서와 양끝에 붙는 요소를 서로 구별해요.'],
    ['3. Splicing과 alternative splicing', 'Splicing은 많은 pre-mRNA에서 introns를 제거하고 exons를 연결합니다. Alternative splicing은 서로 다른 exon 조합을 남겨 형태가 다른 mature RNA를 만들 수 있어요.', 'Exon이 mature RNA에 남는다고 항상 그 전부가 amino acids로 번역되지는 않아요. 일부 transcript의 exons에는 translation 앞뒤의 untranslated regions도 있어요.'],
    ['4. 여러 측정값으로 가설 좁히기', '같은 양의 pre-mRNA를 관찰해도 mature mRNA가 줄어들 수 있어요. 예를 들어 processing이 원활하지 않거나 mature mRNA가 더 빠르게 분해됐을 수 있어요.', '측정이 어떤 RNA를 세는지 먼저 확인하세요. Exon 1만 포함하는 신호는 exon 2가 포함된 형태와 빠진 형태 모두에서 나올 수 있어요. exon 2를 포함한 자료를 더하면 두 isoform을 구별하기 쉬워요.']
  ], ['같은 DNA, 서로 다른 RNA', 'Isoform A가 exons 1–2–3, B가 exons 1–3이라면 두 isoform을 모두 나타내는 exon과 B에는 없는 exon을 고르세요.', 'Exon 1과 3은 두 isoform에 있고 exon 2는 B에 없어요. 같은 DNA에서도 processing 결과가 달라질 수 있어요.', 'Pre-mRNA와 mature mRNA의 차이를 읽고 alternative splicing의 증거를 구분한다.'], [
    ['RNA polymerase의 결과는?', 'RNA', ['Protein', 'Glucose', 'DNA duplex'], 'Transcription은 RNA 합성이에요.'],
    ['RNA에서 DNA template의 A와 짝을 이루는 것은?', 'U', ['T만', 'C', 'G'], 'RNA에서는 uracil이 adenine과 짝지을 수 있어요.'],
    ['5′ cap과 poly(A) tail이 관여할 수 있는 일은?', 'mRNA 안정성과 이동', ['DNA duplex의 양을 직접 두 배로 늘린다.', 'Ribosome을 DNA로 바꾼다.', 'Protein의 membrane fusion만 돕는다.'], 'RNA의 처리와 이후 사용에 관여해요.'],
    ['Splicing에서 제거되는 구간은?', 'Introns', ['모든 exons', '모든 nucleotides', 'DNA 원본 전체'], 'Pre-mRNA의 introns가 빠져요.'],
    ['같은 pre-mRNA에서 exon 조합이 달라지는 이유는?', 'Alternative splicing', ['Semiconservative replication', 'Protein degradation', 'Osmosis'], '각 isoform에 남는 exon의 조합을 다르게 할 수 있어요.'],
    ['Mature RNA의 exon은 전부 amino acids로 바뀌나요?', 'Exons에도 untranslated regions가 있을 수 있다.', ['모든 exon이 항상 전부 번역된다.', 'Exons에는 RNA가 없다.', 'Introns만 모두 번역된다.'], 'RNA에 남는 구간과 번역 구간은 구분해야 해요.'],
    ['A가 exons 1–2–3이고 B가 1–3일 때 B에는 없는 것은?', 'Exon 2', ['Exon 1', 'Exon 3', 'Exons 1과 3'], 'B는 가운데 exon을 건너뛰어요.'],
    ['Exon 1을 보는 신호만으로 두 isoform을 비교하기 어려운 이유는?', 'Exon 1이 두 형태에 모두 있다.', ['Exon 1이 어느 형태에도 없다.', '측정이 DNA를 무조건 바꾼다.', 'Exon 1은 항상 intron이다.'], '신호만으로 어느 형태에서 왔는지 구별할 수 없어요.']
  ]);

anatomyLesson(2, 'translation-function', 'Translation & Protein Function',
  'Ribosome에서 만들어진 amino acid chain이 세포 안에서 접히고 기능하는 과정을 구분해요.',
  'Protein 양과 activity를 비교하기', 'Relative signal (% of reference)', 100, [
    ['Reference', 'Protein 양과 activity를 각각 기준값 100%로 놓아요.', [['Protein', 100], ['Activity', 100]]],
    ['Less protein', 'Protein 양과 activity가 모두 50%예요. 같은 양의 Protein으로 비교하면 activity는 기준과 비슷해요.', [['Protein', 50], ['Activity', 50]]],
    ['Lower activity', 'Protein 양은 100%, activity는 25%예요. 양이 유지돼도 기능 변화가 관찰돼요.', [['Protein', 100], ['Activity', 25]]]
  ], [
    ['1. Initiation과 reading frame', 'Ribosome은 mRNA에서 start codon과 주변 신호를 이용해 translation을 시작해요. 시작 위치에서 세 nucleotide씩 읽는 순서를 reading frame이라고 합니다.', 'Start와 stop 신호를 순서대로 표시해 보세요. Stop codon은 amino acid에 해당하지 않고, release factor가 작동하여 사슬이 떨어져 나오는 데 관여합니다.'],
    ['2. Elongation에서 tRNA와 peptide bond', 'Amino acid를 실은 tRNA의 anticodon은 mRNA의 codon과 짝을 맞춰요. Ribosome은 이어지는 amino acids 사이에 peptide bond가 생기도록 돕고, mRNA를 따라 다음 codon으로 이동해요.', 'Codon은 mRNA의 세 문자이고 anticodon은 tRNA의 상보적인 세 문자예요. Peptide bond는 이 두 RNA 사이가 아니라 amino acids 사이에 생겨요.'],
    ['3. Folding, 이동과 역할', 'Amino acid sequence가 folding에 영향을 주고, 주변 환경과 다른 분자도 접힌 모양에 영향을 줄 수 있어요. 일부 Protein은 여러 polypeptide chains가 모여야 기능합니다.', 'Collagen 같은 structural protein과 enzyme, receptor는 각각 다른 일을 해요. 어떤 것은 세포에서 나와 주변 조직을 구성하고, 어떤 것은 membrane에 박혀 신호를 감지해요. Protein이 존재하는 위치도 기능의 일부예요.'],
    ['4. 양과 activity를 따로 측정하기', 'Protein 양과 세포 전체의 activity가 같은 비율로 낮으면 양의 감소만으로 설명할 수 있어요. Protein 양이 그대로인데 전체 activity가 낮다면 folding, 위치, 필요한 cofactor 같은 다른 설명을 검토해요.', 'Activity를 Protein 양으로 나눈 상대 비율은 같은 양의 Protein이 얼마나 기능하는지를 비교하는 데 도움이 됩니다. 이 값만으로 folding 문제가 확정되지는 않아요.']
  ], ['같은 양의 Protein으로 비교', 'Less protein과 Lower activity에서 activity를 Protein 양으로 나누어 보세요. 어느 쪽에서 Protein 양만으로 결과를 설명하기 어려운가요?', '각각 50/50 = 1과 25/100 = 0.25예요. Lower activity에서는 양이 기준과 같아서 양의 감소만으로 설명하기 어려워요.', 'Translation의 순서를 설명하고 Protein 양, 위치, activity를 구분한다.'], [
    ['Reading frame은 무엇을 정하나요?', '어느 위치부터 세 nucleotide씩 읽는지', ['DNA가 세포에 몇 개 있는지', 'Protein의 최종 위치만', '세포의 pH만'], '시작 위치가 codon을 나누는 기준이에요.'],
    ['Amino acid를 운반하는 RNA는?', 'tRNA', ['DNA template', 'mRNA만', 'Poly(A) tail'], 'tRNA는 anticodon과 실어 온 amino acid를 연결해요.'],
    ['Peptide bond는 어디에 생기나요?', 'Amino acids 사이', ['Codon과 anticodon 사이', '두 DNA strands 사이', 'Phospholipids와 DNA 사이'], 'Amino acid chain을 만드는 결합입니다.'],
    ['Stop codon에 도착하면 일반적으로 무엇이 일어나나요?', 'Release factor가 사슬 방출을 돕는다.', ['Stop이라는 amino acid가 붙는다.', 'DNA replication을 시작한다.', 'Intron이 새로 추가된다.'], 'Stop codon은 번역 종료 신호예요.'],
    ['Protein 양은 100%, activity는 25%일 때 가능한 설명은?', '정상적으로 기능하는 Protein의 비율이 낮아졌다.', ['Protein 양이 75% 줄었다.', 'Activity와 Protein 양은 언제나 같다.', 'Translation이 전혀 일어나지 않았다.'], '양이 같아도 기능이나 세포 내 위치가 달라질 수 있어요.'],
    ['Protein 양과 activity가 각각 50%라면, 정규화한 activity는?', '기준과 같다.', ['기준의 절반이다.', '기준의 두 배다.', '반드시 0이다.'], '50/50은 기준의 100/100과 같아요.'],
    ['Membrane receptor의 위치가 중요할 수 있는 이유는?', '받아야 할 신호와 만날 수 있어야 한다.', ['어떤 위치에서도 반드시 같은 신호를 만난다.', 'Protein은 모든 membrane을 자동으로 통과한다.', 'Receptor에는 amino acids가 없다.'], '적절한 위치가 기능에 필요할 수 있어요.'],
    ['Activity 감소 원인이 folding인지 확인하려면?', 'Protein 구조나 접힌 상태에 관한 추가 자료를 확인한다.', ['Activity 하나만으로 확정한다.', '그래프에서 단위를 지운다.', 'DNA 총량만 보고 확정한다.'], 'Activity 감소에는 folding 외의 설명도 가능해요.']
  ]);

const expressionLessons = anatomyUnits[2].lessons;
const genomeLesson = expressionLessons.splice(1, 1)[0];
expressionLessons.push(genomeLesson);

foundationCheckpoints['genome-evidence'] = {
  prompt: '같은 gene을 조사한 가상 샘플에서 DNA sequence의 차이는 관찰되지 않았어요. A는 mature mRNA 40%, Protein 양 40%, 전체 activity 40%예요. B는 각각 100%, 100%, 25%예요. 두 샘플의 activity를 Protein 양으로 나누고, 각 샘플에서 어떤 단계부터 조사할지 설명하세요.',
  solution: 'A는 40/40 = 1이에요. mRNA 합성·처리·분해 자료를 더 보면 mRNA가 줄어든 이유를 좁힐 수 있어요. B는 25/100 = 0.25예요. Protein 자체의 구조, 위치 또는 cofactor에 관한 자료를 추가해 보세요.',
  rubric: '4점 · 두 비율 각 1점, 샘플별로 가설을 좁힐 추가 증거 각 1점.'
};
