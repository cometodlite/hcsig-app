# apps/game — Svelte 실험실 (LAB)

> ⚠️ **이 앱에 게임 코드를 복사하지 마세요.**

## 진실의 원본 (Source of Truth)

게임 본체(app-core.js 등)의 원본은 **별도 저장소**입니다:

- 저장소: https://github.com/cometodlite/developer.hackingcode.simulation
- 정식 서비스: **https://hcsig.pages.dev**
- 게임 코드 수정은 무조건 그 저장소에서 합니다.

과거 이 폴더의 `static/`에 게임 파일 사본을 두었다가, 원본에 5개 커밋이
쌓이는 동안 사본이 구버전이 되는 일이 실제로 발생해 사본을 전부 제거했습니다.

## 이 앱의 역할

Svelte 점진 이전 실험실입니다. 현재는 정식 서비스를 iframe으로 띄우는
셸이며, 실제 이전은 아래 원칙으로 진행합니다:

1. 패널 하나(예: 캐시샵)를 통째로 Svelte 컴포넌트로 작성
2. 같은 시점에 원본 저장소에서 해당 패널 코드를 **삭제**
3. 코드는 항상 한 곳에만 존재해야 함

## src/lib/components/

- `EnergyBar.svelte`, `StatHud.svelte` — `hcsig:save` CustomEvent 를 구독하는
  HUD 프로토타입. **iframe 경계는 CustomEvent 가 넘어가지 못하므로**, 게임과
  같은 문서에서 로드되거나 postMessage 브리지가 생기기 전까지는 동작하지
  않습니다. 이전 착수 시점의 참고용으로만 유지합니다.

## 개발

```sh
npm run dev        # 개발 서버
npm run build      # @sveltejs/adapter-cloudflare 빌드
```

배포: Cloudflare Pages `hcsig-game` 프로젝트 (`.svelte-kit/cloudflare` 산출물)
