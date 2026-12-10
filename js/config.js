/* =========================================================
   설정 파일 — 배포 전에 여기만 고치면 됩니다.
   ========================================================= */
window.GAME_CONFIG = {
  // Apps Script 웹 앱 URL (배포 후 받은 https://script.google.com/macros/s/.../exec 주소)
  // 비워 두면 기록은 이 브라우저에만 저장됩니다.
  APPS_SCRIPT_URL: 'https://script.google.com/macros/s/AKfycbz_4-WztMbEuIc3K8DxRz9ihdOmDhX214YgeU-mIv-QTnc92pvEecu8pFgv6UvtmBvLHw/exec',

  // Apps Script의 TOKEN 값과 똑같이 맞춰 주세요. (아무나 기록을 쓰지 못하게 하는 간단한 열쇠)
  TOKEN: 'cv-5BbDfs_YytLE7GqB',

  // 접속 비밀번호 잠금. 비밀번호를 바꾸려면 게임 화면에서 F12 → 콘솔에 counselHash('새 비밀번호')를
  // 입력하고 나온 값(h로 시작)을 여기에 넣으세요. 비워 두면('') 비밀번호 없이 열립니다.
  // 현재 비밀번호: 연수 안내문 참고 (정적 사이트라 강한 보안은 아니고, 링크를 받은 사람만 들어오게 하는 정도입니다)
  ACCESS_HASH: 'hf9d28598',

  // 이미지 폴더. ChatGPT로 만든 PNG를 이 폴더에 IMAGE_PROMPTS.md의 파일명대로 넣으면 됩니다.
  // 이미지가 없으면 자리표시 그림이 대신 나옵니다.
  ASSET_PATH: 'assets/',

  // 대사 글자 속도 (ms, 작을수록 빠름)
  TEXT_SPEED: 22,
  // 배경음악 기본 음량 (0~1). 8비트 음악은 실제보다 크게 들려서 낮게 둡니다.
  BGM_VOLUME: 0.35
};
