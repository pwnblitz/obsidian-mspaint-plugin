# Obsidian MS Paint Plugin

이 플러그인은 옵시디언 파일 탐색기에서 이미지 파일을 우클릭하여 MS Paint(또는 설정된 다른 이미지 편집기)에서 즉시 열 수 있게 해줍니다.

## 🚀 설치 및 빌드 방법

### 1. 사전 준비
컴퓨터에 [Node.js](https://nodejs.org/)가 설치되어 있어야 합니다.

### 2. 프로젝트 설정 및 빌드
터미널에서 아래 명령어를 순서대로 실행하세요.

```bash
# 의존성 패키지 설치
npm install

# 플러그인 빌드 (main.js 생성)
npm run build
```

### 3. 옵시디언에 적용하기
빌드가 완료되면 프로젝트 폴더에 `main.js` 파일이 생성됩니다. 다음 파일들을 옵시디언 플러그인 폴더로 복사해야 합니다.

**복사할 파일들:**
- `main.js`
- `manifest.json`

**복사 위치:**
`당신의_보관소/.obsidian/plugins/obsidian-mspaint-plugin/`
(해당 폴더가 없다면 직접 생성하세요.)

### 4. 플러그인 활성화
1. 옵시디언 설정(Settings) -> Community Plugins로 이동합니다.
2. 'Open in MS Paint' 플러그인을 활성화(Toggle on)합니다.

## ⚙️ 설정 (Settings)
기본적으로 `mspaint` 명령어를 실행하도록 되어 있습니다. 만약 다른 프로그램(예: Pinta, GIMP 등)을 사용하거나 실행 파일의 전체 경로가 필요한 경우, 플러그인 설정에서 **Editor Path**를 수정할 수 있습니다.

## 🛠 사용 방법
1. 옵시디언 왼쪽 파일 탐색기에서 이미지 파일(`png`, `jpg`, `gif` 등)을 찾습니다.
2. 이미지 파일 위에서 **우클릭**합니다.
3. 메뉴에서 **"Open in MS Paint"**를 클릭합니다.
