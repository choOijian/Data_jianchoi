export const week13 = {
  "week": "13",
  "title": "프로토타입 수정보완",
  "thumbnail": "assets/week13/poster.png",
  "content": {
    "layout": "implemented-website",
    "overview": "지난 주차에 구체화한 웹사이트의 콘텐츠 구조와 와이어프레임을 바탕으로 전체 웹사이트 디자인을 구현했다. 사용자 흐름을 더욱 세부적으로 수정하고, 각 페이지에 필요한 데이터 시각화와 인터랙션을 적용했다. 플라워 가이드의 기능 및 사용성 오류를 개선했으며, 프로젝트의 가치와 결과물을 전달하기 위한 영상과 포스터를 제작했다.",
    "sections": [
      {
        "label": "WEBSITE FLOW",
        "title": "웹사이트 플로우 개선",
        "description": "기존에 설계한 웹사이트의 콘텐츠 흐름을 실제 사용 환경에 맞게 구체화했다. 사용자가 꽃의 순환이 필요한 이유를 이해하고, 자연스럽게 Flore의 서비스와 꽃 관리 정보로 접근할 수 있도록 페이지 간 연결과 정보 전달 순서를 개선했다."
      },
      {
        "label": "WEBSITE DESIGN",
        "title": "웹사이트 디자인 구현",
        "description": "브랜드의 로고타입, 컬러, 그래픽 모티브, 아이콘 시스템을 웹사이트 전반에 적용했다. 각 페이지의 목적과 정보 특성에 따라 레이아웃과 시각적 위계를 설정하고, 일관된 브랜드 경험을 제공할 수 있도록 디자인했다."
      },
      {
        "label": "DATA VISUALIZATION",
        "title": "데이터 시각화 구현",
        "description": "수집한 데이터를 웹사이트의 콘텐츠 흐름에 맞게 배치하고, 사용자가 복잡한 정보를 직관적으로 이해할 수 있도록 다양한 시각화 방식을 구현했다."
      },
      {
        "label": "FLOWER GUIDE",
        "title": "플라워 가이드 고도화",
        "description": "기존 플라워 가이드의 기능 및 인터랙션 오류를 수정하고, 사용자가 꽃의 정보를 탐색하는 과정에서 보다 자연스럽게 서비스를 이용할 수 있도록 개선했다."
      },
      {
        "label": "LIVE WEBSITE",
        "title": "웹사이트 프로토타입",
        "description": "설계한 콘텐츠와 시각 시스템을 실제 웹 환경에 구현했다. 사용자가 직접 웹사이트를 탐색하며 데이터 시각화, 페이지 이동, 꽃 관리 가이드 등의 인터랙션을 경험할 수 있도록 제작했다."
      },
      {
        "label": "PROJECT FILM",
        "title": "프로젝트 영상 제작",
        "description": "Flore가 지향하는 꽃의 순환과 새로운 쓰임의 가치를 전달하기 위한 프로젝트 영상을 제작했다."
      },
      {
        "label": "PROJECT POSTER",
        "title": "프로젝트 포스터 제작",
        "description": "Flore의 브랜드 아이덴티티와 웹사이트 결과물을 하나의 시각 매체로 전달하기 위한 프로젝트 포스터를 제작했다."
      }
    ],
    "flow": [
      [
        "THE PROBLEM",
        "꽃의 사용과 폐기 문제 인식"
      ],
      [
        "DISCOVERY",
        "예식 이후에도 남아 있는 꽃의 생명력 발견"
      ],
      [
        "NEW",
        "Flore의 탄생과 브랜드 가치"
      ],
      [
        "OUR SERVICE",
        "꽃의 회수·선별·재구성·전달 과정"
      ],
      [
        "MOMENTS",
        "꽃이 다시 전해지는 순간"
      ],
      [
        "PARTICIPATION",
        "서비스 참여 유도"
      ]
    ],
    "pages": [
      [
        "HOME",
        "프로젝트 주제 및 브랜드 가치 전달",
        "home.html",
        "flore-home.jpg"
      ],
      [
        "ABOUT",
        "꽃의 사용과 폐기, 순환 가능성에 대한 정보 전달",
        "index.html",
        "flore-about.jpg"
      ],
      [
        "SERVICE",
        "꽃 순환 서비스 소개 및 신청",
        "apply.html",
        "flore-service.jpg"
      ],
      [
        "FLOWER GUIDE",
        "꽃의 정보, 관리 및 추가 활용 방법",
        "guide.html",
        "flore-guide.jpg"
      ],
      [
        "MY FLORE",
        "개인화된 꽃 관련 경험",
        "my.html",
        "flore-my.jpg"
      ]
    ],
    "visualizations": [
      {
        "title": "꽃의 사용 및 폐기 현황",
        "image": "flore-viz-reuse.jpg",
        "info": "사용된 꽃의 폐기와 재활용 비중",
        "method": "반원 도넛 차트와 수치 비교",
        "purpose": "전체 사용량 중 다시 활용되는 비중을 직관적으로 비교한다."
      },
      {
        "title": "결혼식과 꽃 소비 관련 데이터",
        "image": "flore-viz-map.jpg",
        "info": "서울 25개 자치구별 혼인건수에 기반한 꽃 폐기량 환산값",
        "method": "자치구 단계구분도와 폐기량 / FLORE 활용 보기 전환",
        "purpose": "지역별 분포와 상대적인 차이를 탐색한다."
      },
      {
        "title": "꽃의 순환 및 재사용 과정",
        "image": "flore-viz-cycle.jpg",
        "info": "회수·선별·재구성·전달로 이어지는 꽃 순환 과정",
        "method": "실제 장면 이미지와 4단계 순차 프로세스",
        "purpose": "예식 이후 꽃이 다시 전달되기까지의 흐름을 이해하도록 한다."
      },
      {
        "title": "꽃 종류별 수명 및 관리 정보",
        "image": "flore-viz-life.jpg",
        "info": "예식 이후 꽃 종류별로 더 감상할 수 있는 기간",
        "method": "꽃 이미지 위 수명 수치와 연결선을 배치한 비교 인포그래픽",
        "purpose": "예식이 끝난 뒤에도 꽃의 생명력이 남아 있음을 전달한다."
      },
      {
        "title": "꽃의 상태와 시간에 따른 변화",
        "image": "flore-guide-time.jpg",
        "info": "꽃을 꽂은 뒤 경과한 날짜와 현재 상태",
        "method": "1–15일 시간 슬라이더와 꽃 이미지·상태 문구 연동",
        "purpose": "시간 변화에 맞춰 꽃의 상태와 관리 정보를 함께 탐색한다."
      }
    ],
    "guideText": "꽃의 종류와 특성, 시간에 따른 변화, 관리 방법, 꽃 조합 및 화병 선택 등 주요 기능의 연결과 사용성을 점검했다.",
    "improvements": [
      "꽃 정보 탐색 및 선택 과정 개선",
      "꽃의 변화 과정과 관리 정보의 연결",
      "꽃 조합 및 화병 선택 인터랙션 점검",
      "화면 구성과 정보 전달 방식 개선",
      "기존 기능 및 인터랙션 오류 수정"
    ],
    "url": "https://flore-kr.github.io/flore/home.html",
    "imageSizes": {
      "poster.png": [
        1839,
        2600
      ],
      "flore-about.jpg": [
        1425,
        891
      ],
      "flore-guide-time.jpg": [
        1425,
        891
      ],
      "flore-viz-map.jpg": [
        1440,
        895
      ],
      "film-poster.jpg": [
        1920,
        1080
      ],
      "flore-viz-reuse.jpg": [
        1440,
        1170
      ],
      "flore-home.jpg": [
        1425,
        891
      ],
      "flore-service.jpg": [
        1425,
        891
      ],
      "flore-guide.jpg": [
        1425,
        891
      ],
      "flore-viz-cycle.jpg": [
        1425,
        891
      ],
      "flore-viz-life.jpg": [
        1440,
        1024
      ],
      "flore-my.jpg": [
        1425,
        891
      ]
    }
  }
};
