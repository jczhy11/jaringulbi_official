# 자린굴비 홍보 페이지

```
index.html      페이지 구조·문구 (섹션: hero / features / start, 팝업 #appModal)
css/style.css   모든 스타일 (맨 위 :root 에 색상·폰트 변수)
js/main.js      팝업 열기/닫기, 기능 탭 자동 전환, 스크롤 등장 효과
assets/         배경 3장(bg-*), 앱 스크린샷(shot0~4), 굴비 캐릭터(webp)
fonts/          Pretendard 500/700/800/900, KEDU-B (한글 2,350자 서브셋 woff2)
```

## 자주 바꾸는 곳
- 앱 주소: `js/main.js` 맨 위 `APP_URL`, 그리고 `index.html` 의 `href="https://jczhy11.github.io/jaringulbee/"` 2곳
- 색상: `css/style.css` 의 `--or`(주황), `--ye`(노랑), `--ink`(글자색)
- 모바일 전환 폭: `js/main.js` 의 `max-width:700px` (이 폭 이하면 팝업 대신 새 탭)
- 스크린샷 교체: `assets/shot0~4.webp` (비율 390×844)
- 폰트는 서브셋이라 한글 KS X 1001 밖의 글자는 기본 폰트로 나옵니다.

배포: 폴더 전체를 GitHub Pages 등에 올리면 됩니다 (file:// 로도 열림).
