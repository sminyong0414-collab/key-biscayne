# Key Biscayne Resilience Atlas

최종 `Key_Biscayne_FINAL(1).txt` 원본을 외부 정적 웹사이트용으로 변환한 패키지입니다. 분석 로직과 ion Asset ID, NWS API, 배수시설 GIS 및 해안 분석 기능은 유지했습니다. CesiumJS 1.132 CDN을 사용하며 실제 외부 브라우저 및 API 접근 검증은 필요합니다.

## GitHub Pages 배포
1. https://github.com/new 에서 `key-biscayne` 이름의 Public 저장소 생성.
2. ZIP 압축 해제 후 이 폴더 **안의 파일 전체**를 저장소 최상위에 업로드 (index.html이 바로 보여야 함).
3. Settings → Pages → Build and deployment → Source: Deploy from a branch → main / (root) → Save.
4. Pages에 표시되는 주소를 복사. 예: https://USERNAME.github.io/key-biscayne/
5. https://ion.cesium.com/tokens/ 에서 읽기 전용 프로젝트 토큰의 허용 URL에 위 실제 배포 주소 추가. 기존 Sandcastle 주소는 유지 가능. 기존 분석 Asset과 World Terrain/기본 영상 접근 권한, 만료일을 확인.
6. 배포 주소를 열어 3D 분석 지도에 들어가 토큰 입력 후 실행.
7. 방문자도 입력 없이 이용하도록 하려면 `config.js`의 빈 문자열에 공개 웹용 최소 권한 토큰을 넣고 다시 커밋. 이 토큰은 누구나 소스에서 볼 수 있으므로 URL·자산·권한 제한이 필수. 비밀 토큰은 절대 사용하지 않음.

## 테스트 체크리스트
- 0~6ft 레이어, 피해액, 지도 시점 및 객체 클릭
- NWS 조회 시각과 오류 상태, 공식 특보 구역 (특보 없으면 표시 안 됨)
- 배수시설 5종 공식 GIS 조회, 시설별 거리 분석, CSV 저장
- 해안선 조회, 해안 후보구간 자동 분석, 발표 모드
- 실제 외부 사이트에서 CORS, 토큰 권한/만료, 타일 오류 확인

로컬 테스트: 폴더에서 `python -m http.server 8000` 실행 후 http://localhost:8000 접속. 로컬 주소 또한 토큰의 허용 URL에 필요할 수 있습니다. HTML 파일을 직접 더블클릭하면 JS 모듈이 차단될 수 있습니다.

연구 데이터는 기존 Cesium ion 자산 및 외부 공식 GIS API에 의존합니다. 이 패키지는 원본 자산을 재배포하지 않습니다. 정적 SLR 시나리오이며 실제 재난 대응/시설 성능 보장 자료가 아닙니다.
