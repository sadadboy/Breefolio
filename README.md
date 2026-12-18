# BreezePDF Reader

**0.1초대에 열리는 ~6MB 초경량 Windows PDF 뷰어**

BreezePDF Reader는 문서 읽기에만 집중한 Windows용 네이티브 PDF 뷰어입니다. 약 6MB의 작은 크기, 빠른 첫 페이지 표시, 깔끔한 화면으로 무겁고 느린 PDF 프로그램 대신 가볍게 쓰도록 만들었습니다. 광고도, 계정 로그인도, 인터넷 연결도 필요 없습니다.

> 이 저장소는 **배포 전용** 저장소입니다. 실행 파일과 릴리스 정보만 올라오며 소스 코드는 공개하지 않습니다.

## 주요 기능

- **초경량·고속**: 약 6MB 크기, 첫 페이지가 0.1초대에 열리고 부드럽게 스크롤됩니다.
- **다중 탭**: 최대 16개 문서를 탭으로 동시에 열어 둡니다. 열었던 탭과 보던 쪽은 다음 실행 때 복원됩니다.
- **읽기 도구**: 텍스트 검색(`Ctrl+F`), 인쇄(`Ctrl+P`), 확대·축소, 페이지 이동(`Ctrl+G`), 목차·썸네일·검색 결과 사이드바
- **보기 방식**: 한 쪽 / 두 쪽 / 책 모드, 폭 맞춤·쪽 맞춤, 전체 화면(`F11`), 프레젠테이션(`F5`)
- **눈이 편한 읽기**: 야간 읽기, 다크 모드, 페이지 색 반전
- **바로 번역**: 선택한 글을 마우스 오른쪽 단추로 눌러 Google 번역 또는 파파고에서 열기
- **4개 언어**: 한국어 · 영어 · 일본어 · 중국어(간체) 화면
- **광고 없음 · 로그인 없음 · 100% 오프라인**: 계정이나 결제 정보를 묻지 않으며, 텔레메트리나 파일 업로드가 없습니다. 문서는 PC 안에서만 엽니다. (웹 번역을 고를 때만 기본 브라우저에 번역 페이지가 열립니다.)
- **암호 걸린 PDF 열기**, 끌어다 놓기로 열기(여러 파일 한 번에 가능), 최근 문서 목록

## 다운로드 및 실행

1. 위 저장소의 [Releases](https://github.com/sadadboy/BreezePDF-Reader/releases) 페이지에서 최신 버전의 `BreezePDF-Reader-Free-v1.1.0-win-x64.zip`을 내려받습니다.
2. 압축을 풀고 들어 있는 `lightpdf.exe`를 실행합니다. **설치 과정이 없습니다.**
3. PDF 파일을 프로그램 창에 끌어다 놓거나, `Ctrl+O`를 눌러 엽니다. 탐색기에서 PDF를 우클릭해 이 프로그램으로 여는 것도 됩니다.

### 실행 환경

- Windows 10 (1809 이상) 또는 Windows 11, 64비트(x64)
- 별도의 런타임 설치가 필요 없습니다. (VC++ 재배포 패키지 불필요)
- 인터넷 연결 없이 동작합니다.

### 참고

- 실행 파일에 코드 서명이 없어 처음 실행할 때 Windows SmartScreen 경고가 뜰 수 있습니다. 이때 **추가 정보** → **실행**을 선택하세요.
- 포터블 방식이라 설정과 최근 문서 기록은 `lightpdf.exe` 옆에 저장됩니다. 프로그램을 지울 때는 폴더째 삭제하면 됩니다.
- 기본 PDF 앱으로 지정하려면 프로그램 첫 화면의 **기본 PDF 앱으로 설정** 버튼을 누르세요.

## 주요 단축키

| 키 | 동작 |
| --- | --- |
| `Ctrl+O` | 열기 |
| `Ctrl+F` | 문서에서 찾기 (`F3` / `Shift+F3`: 다음·이전 결과) |
| `Ctrl+P` | 인쇄 |
| `Ctrl+G` | 페이지 이동 |
| `Ctrl+=` / `Ctrl+-` / `Ctrl+0` | 확대 / 축소 / 100% |
| `Ctrl+1` / `Ctrl+2` | 쪽 맞춤 / 폭 맞춤 |
| `F9` | 사이드바 (목차·썸네일·검색 결과) |
| `Ctrl+Shift+N` | 야간 읽기 |
| `Ctrl+Shift+D` | 페이지 색 반전 |
| `F11` / `F5` | 전체 화면 / 프레젠테이션 |
| `Ctrl+W` / `Ctrl+Shift+T` | 탭 닫기 / 닫은 탭 다시 열기 |
| `Ctrl+Tab` / `Alt+1~9` | 다음 탭 / 해당 순서·마지막 탭 |
| `Alt` | 메뉴 바 열기·닫기 |
| `F1` | 단축키 목록 |

## 피드백 · 버그 제보

- 버그 신고나 기능 제안은 [GitHub Issues](https://github.com/sadadboy/BreezePDF-Reader/issues)에 남겨 주세요.
- 문제를 제보하실 때는 Windows 버전(예: Windows 11), 어떤 PDF에서 생기는지(스캔 문서, 암호 걸린 문서 등)와 상황을 함께 적어 주시면 큰 도움이 됩니다.

---

## English

**A featherlight ~6MB native Windows PDF viewer that opens in about 0.1 seconds**

BreezePDF Reader is a fast, native Windows PDF viewer focused on reading. It is small (~6MB), opens documents almost instantly and stays out of your way. No ads, no account, no internet connection required.

> This repository is for **distribution only**. Release files and notes are published here; the source code is not public.

### Features

- **Tiny and fast**: about 6MB, first page in ~0.1s, smooth scrolling
- **Tabs**: up to 16 open documents; open tabs, page and zoom are restored on the next launch
- **Reading tools**: text search (`Ctrl+F`), print (`Ctrl+P`), zoom, Go to Page (`Ctrl+G`), sidebar with outline, thumbnails and search results
- **Views**: single page, two pages and book mode; fit page / fit width; full screen (`F11`); presentation (`F5`)
- **Comfort**: night reading, dark mode, inverted page colors
- **Quick web translation**: right-click selected text to open it in Google Translate or Papago
- **4 languages**: Korean, English, Japanese, Simplified Chinese
- **No ads, no sign-in, 100% offline**: no account or payment details are requested, and there is no telemetry or file upload. Documents stay on your PC. (Only the web translation option opens a translation page in your default browser.)
- **Encrypted PDFs**, drag and drop (several files at once), recent documents

### Download and run

1. Get the latest `BreezePDF-Reader-Free-v1.1.0-win-x64.zip` from [Releases](https://github.com/sadadboy/BreezePDF-Reader/releases).
2. Unzip it and run `lightpdf.exe`. **No installation is needed.**
3. Drop a PDF onto the window or press `Ctrl+O` to open one.

### Requirements

- Windows 10 (1809 or later) or Windows 11, 64-bit (x64)
- No runtime to install (no VC++ redistributable needed)
- Works fully offline

### Notes

- The executable is not code-signed, so Windows SmartScreen may warn on first run. Choose **More info** → **Run anyway**.
- It is a portable app: settings and recent documents are stored next to `lightpdf.exe`. To remove it, delete the folder.
- To make it your default PDF app, use the **Set as default PDF app** button on the start screen.

### Feedback and bug reports

- Please use [GitHub Issues](https://github.com/sadadboy/BreezePDF-Reader/issues) for bug reports and feature requests.
- It helps if you include your Windows version (e.g. Windows 11) and what kind of PDF triggers the problem (scanned, password-protected, etc.).
