export interface Persona {
  tier: 1 | 2 | 3
  name: string
}

export interface Prisoner {
  name: string
  bg: string   // header background color
  personas: Persona[]
}

export const PRISONERS: Prisoner[] = [
  {
    name: '이상', bg: '#6b6b6b',
    personas: [
      { tier: 3, name: '검계 살수' }, { tier: 3, name: '개화 E.G.O::통백' },
      { tier: 3, name: 'Wa사 3등급 정리 요원' }, { tier: 3, name: '약지 점묘파 스튜던트' },
      { tier: 3, name: '로보토미 E.G.O::엄숙한 애도' }, { tier: 3, name: '남부 리우 협회 3과' },
      { tier: 3, name: 'N사 E.G.O::홍탄' }, { tier: 3, name: '흑수 - 오 필두' },
      { tier: 3, name: '거미집 검지 아비' },
      { tier: 2, name: '남부 세븐 협회 6과' }, { tier: 2, name: '남부 리우 협회 해결사' },
      { tier: 2, name: '피쿼드호 일등 항해사' }, { tier: 2, name: '남부 디에치 협회 4과' },
      { tier: 2, name: 'LCE E.G.O::초롱' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '파우스트', bg: '#c06080',
    personas: [
      { tier: 3, name: '쉬는 자' }, { tier: 3, name: '남부 세븐 협회 4과' },
      { tier: 3, name: '로보토미 E.G.O::후회' }, { tier: 3, name: '검계 살수' },
      { tier: 3, name: '멀티크랙 사무소 대표' }, { tier: 3, name: 'LCE E.G.O::홍옙살' },
      { tier: 3, name: '흑수 - 묘 필두' }, { tier: 3, name: '동부 시 협회 3과' },
      { tier: 3, name: '검지 수행자: [쪽지]' },
      { tier: 2, name: 'Wa사 2등급 정리 요원' }, { tier: 2, name: '살아남은 로보토미 직원' },
      { tier: 2, name: '남부 츠바이 협회 4과' }, { tier: 2, name: '워더링하이츠 버틀러' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '돈키호테', bg: '#b09000',
    personas: [
      { tier: 3, name: 'Wa사 3등급 정리 요원' }, { tier: 3, name: '남부 샹크 협회 5과 부장' },
      { tier: 3, name: '중지 작은 아우' }, { tier: 3, name: 'T사 3등급 징수직 직원' },
      { tier: 3, name: '라만차랜드 실장' }, { tier: 3, name: '토미 E.G.O::사랑과 증오의 이름' },
      { tier: 3, name: '동부 샹크 협회 3과' }, { tier: 3, name: '흑수 - 미' },
      { tier: 3, name: '검지 대행자 - 개화 E.G.O::대행' },
      { tier: 2, name: '남부 시 협회 5과 부장' }, { tier: 2, name: 'N사 중간 망치' },
      { tier: 2, name: '로보토미 E.G.O::초롱' }, { tier: 2, name: '검계 살수' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '료슈', bg: '#b02020',
    personas: [
      { tier: 3, name: '촉운회 와카슈' }, { tier: 3, name: '료.고.파. 주방장' },
      { tier: 3, name: 'Wa사 3등급 정리 요원' }, { tier: 3, name: '에드가 가문 치프 버틀러' },
      { tier: 3, name: '로보토미 E.G.O::적안·참회' }, { tier: 3, name: '흑수 - 묘' },
      { tier: 3, name: 'N사 E.G.O::경멸, 경외' }, { tier: 3, name: '홍원 방랑무사' },
      { tier: 3, name: '로보토미 E.G.O::잔향·외로움' },
      { tier: 2, name: '남부 세븐 협회 6과' }, { tier: 2, name: 'LCCB 대리' },
      { tier: 2, name: '남부 리우 협회 4과' }, { tier: 2, name: '20구 유로지비' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '뫼르소', bg: '#1a5ca8',
    personas: [
      { tier: 3, name: 'Wa사 2등급 정리 요원' }, { tier: 3, name: 'N사 큰 망치' },
      { tier: 3, name: 'R사 제 4머리 코볼소팀' }, { tier: 3, name: '검계 우두머리' },
      { tier: 3, name: '남부 디에치 협회 4과 부장' }, { tier: 3, name: '서부 샹크 협회 3과' },
      { tier: 3, name: '동부 엄지 카포 IIII' }, { tier: 3, name: '라만차랜드 왕자' },
      { tier: 3, name: '로보토미 E.G.O::호넷 [변조]' },
      { tier: 2, name: '남부 리우 협회 6과' }, { tier: 2, name: '장미스패너 협회 해결사' },
      { tier: 2, name: '중지 작은 아우' }, { tier: 2, name: '데드레빗츠 보스' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '홍루', bg: '#108878',
    personas: [
      { tier: 3, name: '롱롱이파 두목' }, { tier: 3, name: 'K사 3등급 적출직 직원' },
      { tier: 3, name: '남부 디에치 협회 4과' }, { tier: 3, name: '20구 유로지비' },
      { tier: 3, name: '마참표 사무소 대표' }, { tier: 3, name: 'R사 제 4머리 순록팀' },
      { tier: 3, name: '홍원 군주' }, { tier: 3, name: '촉운회 와카슈' },
      { tier: 3, name: '남부 리우 협회 5과' },
      { tier: 2, name: 'Wa사 2등급 정리 요원' }, { tier: 2, name: '알고리 사무소 해결사' },
      { tier: 2, name: '중지 작은 아우' }, { tier: 2, name: '송곳니 사냥 사무소 해결사' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '히스클리프', bg: '#3a1880',
    personas: [
      { tier: 3, name: 'R사 제 4머리 토끼팀' }, { tier: 3, name: '로보토미 E.G.O::여우비' },
      { tier: 3, name: '피쿼드호 작살잡이' }, { tier: 3, name: '남부 외우피 협회 3과' },
      { tier: 3, name: '와일드헌트' }, { tier: 3, name: '마참표 사무소 해결사' },
      { tier: 3, name: '촉운회 와카슈' }, { tier: 3, name: 'Wa사 4등급 정리 요원 - CCA' },
      { tier: 3, name: '흑수 - 유 필두' },
      { tier: 2, name: '남부 시 협회 5과' }, { tier: 2, name: 'N사 작은 망치' },
      { tier: 2, name: '남부 세븐 협회 4과' }, { tier: 2, name: '멀티크랙 사무소 해결사' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '이스마엘', bg: '#c06010',
    personas: [
      { tier: 3, name: 'R사 제 4머리 순록팀' }, { tier: 3, name: '남부 리우 협회 4과' },
      { tier: 3, name: '어금니 보트 센터 해결사' }, { tier: 3, name: '피쿼드호 선장' },
      { tier: 3, name: '서부 츠바이 협회 3과' }, { tier: 3, name: '촉운회 부조장' },
      { tier: 3, name: '가주 후보' }, { tier: 3, name: '정사무소 대표' },
      { tier: 3, name: '거미집 중지 제자' },
      { tier: 2, name: '남부 시 협회 5과' }, { tier: 2, name: 'LCCB 대리' },
      { tier: 2, name: '로보토미 E.G.O::출렁임' }, { tier: 2, name: '에드가 가문 버틀러' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '로쟈', bg: '#7a1830',
    personas: [
      { tier: 3, name: '촉운회 와카슈' }, { tier: 3, name: '장미스패너 공방 대표' },
      { tier: 3, name: '남부 디에치 협회 4과' }, { tier: 3, name: '남부 리우 협회 4과 부장' },
      { tier: 3, name: '복부 제바찌 협회 3과' }, { tier: 3, name: '라만차랜드 공주' },
      { tier: 3, name: '흑수 - 사' }, { tier: 3, name: '로보토미 E.G.O::눈물로 벼려낸 검' },
      { tier: 3, name: 'R사 제 4머리 순록팀' },
      { tier: 2, name: 'LCCB 대리' }, { tier: 2, name: 'N사 중간 망치' },
      { tier: 2, name: '남부 츠바이 협회 5과' }, { tier: 2, name: 'T사 2등급 징수직 직원' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '싱클레어', bg: '#6a9a10',
    personas: [
      { tier: 3, name: '검계 살수' }, { tier: 3, name: '쥐어들 자' },
      { tier: 3, name: '남부 샹크 협회 4과 부장' }, { tier: 3, name: '새벽 사무소 해결사' },
      { tier: 3, name: '복부 제바찌 협회 3과' }, { tier: 3, name: '중지 작은 아우' },
      { tier: 3, name: '동부 엄지 솔다토 II' }, { tier: 3, name: '흑수 - 유' },
      { tier: 3, name: '거미집 소지 제자' },
      { tier: 2, name: '남부 츠바이 협회 6과' }, { tier: 2, name: '마리아치 보스' },
      { tier: 2, name: '로보토미 E.G.O::홍적' }, { tier: 2, name: '어금니 보트 센터 해결사' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '오티스', bg: '#6b7020',
    personas: [
      { tier: 3, name: '남부 세븐 협회 6과 부장' }, { tier: 3, name: '어긋니 사무소 해결사' },
      { tier: 3, name: '로보토미 E.G.O::마탄' }, { tier: 3, name: '워더링하이츠 치프 버틀러' },
      { tier: 3, name: 'Wa사 3등급 정리 요원 팀장' }, { tier: 3, name: '라만차랜드 이발사' },
      { tier: 3, name: '흑수 - 묘' }, { tier: 3, name: 'T사 3등급 강력징수직 직원' },
      { tier: 3, name: 'LCA 우제트 선봉 3팀 팀장' },
      { tier: 2, name: '검계 살수' }, { tier: 2, name: 'G사 부장' },
      { tier: 2, name: '남부 샹크 협회 4과' }, { tier: 2, name: '약지 점묘파 스튜던트' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
  {
    name: '그레고르', bg: '#7a5030',
    personas: [
      { tier: 3, name: 'G사 일등대리' }, { tier: 3, name: '남부 츠바이 협회 4과' },
      { tier: 3, name: '쌍고리 해적단 부선장' }, { tier: 3, name: '에드가 가문 승계자' },
      { tier: 3, name: '라만차랜드 신부' }, { tier: 3, name: '불주먹 사무소 생존자' },
      { tier: 3, name: '흑수 - 사' }, { tier: 3, name: '밤의 송곳 카피타노' },
      { tier: 3, name: '로보토미 E.G.O::램프' },
      { tier: 2, name: '남부 리우 협회 6과' }, { tier: 2, name: '료.고.파. 조수' },
      { tier: 2, name: '장미스패너 공방 해결사' }, { tier: 2, name: '촉운회 부조장' },
      { tier: 1, name: 'LCB 수감자' },
    ],
  },
]

export const PRISONER_NAMES = PRISONERS.map(p => p.name)
