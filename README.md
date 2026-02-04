# Obsidian 할일 관리 플러그인

Obsidian에서 할일을 관리할 수 있는 플러그인입니다.

## 주요 기능

- **할일 추가**: 우선순위(낮음/보통/높음)와 함께 할일 등록
- **완료 체크**: 클릭 한 번으로 완료/미완료 전환
- **우선순위 변경**: 각 할일의 우선순위 변경 가능
- **삭제**: 완료된 할일 삭제
- **자동 저장**: Vault 내 `todos.json` 파일에 저장

## 설치 방법

### 방법 1: 수동 설치

1. `main.js`, `manifest.json`, `styles.css` 파일 준비
2. Vault의 `.obsidian/plugins/todo-tracker/` 폴더 생성
3. 3개 파일을 해당 폴더에 복사
4. Obsidian 재시작 후 "할일 관리" 플러그인 활성화

### 방법 2: 직접 빌드

```bash
cd todo
npm install
npm run build
```

생성된 `main.js`, `manifest.json`, `styles.css`를 `.obsidian/plugins/todo-tracker/`에 복사

## 사용 방법

- **리본 아이콘**: 왼쪽 사이드바 체크리스트 아이콘 클릭
- **커맨드 팔레트** (`Ctrl/Cmd + P`):
  - "할일 사이드바에서 열기"
  - "할일 새 탭에서 열기"
