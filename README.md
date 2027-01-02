# dev-study

2026–2027 개발자 기본기 학습 기록입니다. STAGE별 정리, 그림, 실습 결과를 모읍니다.

- 사이트: https://jungky4132.github.io/dev-study/

## STAGE 1 · 컴퓨터 시스템 + 리눅스 기초
- [STAGE 1 컴퓨터 시스템 · 리눅스 마인드맵](https://jungky4132.github.io/dev-study/stage1/mindmap.html) — 정리 페이지 17편과 용어 사전 166개 항목 전부를 한 장에 펼친 지도
- [STAGE 1 용어 사전](https://jungky4132.github.io/dev-study/stage1/glossary.html) — STAGE 1 그림에 나오는 용어 166개(핵심 104 + 설명 속 기초 62)를, 그 개념이 왜 생길 수밖에 없었는지(시대 → 문제 → 개념) 순서로 정리
- [CPU 레지스터 한 장 그림](https://jungky4132.github.io/dev-study/stage1/cpu-register.html) — if 문 한 줄이 CPU 안에서 어떻게 실행되는지(비교 → 결과 표시 → 건너뛰기), 장치가 끼어들 때(인터럽트) 무슨 일이 일어나는지, 프로그램이 쓰는 주소가 실제 메모리 위치로 어떻게 바뀌는지(MMU)를 레지스터 하나하나까지 따라가기
- [SSD 셀 · 페이지 · 블록과 수명](https://jungky4132.github.io/dev-study/stage1/ssd-wear.html) — SSD는 왜 덮어쓰지 못하고 블록 단위로만 지우는지, 그리고 지울 때마다 수명이 줄어드는 과정
- [보조기억장치 정리](https://jungky4132.github.io/dev-study/stage1/storage-notes.html) — SSD 종류(셀 하나에 1~4비트)별 차이와 용도, 빠른 쓰기 영역(SLC 캐시), 하드디스크의 역사, 용어 정리
- [RAID 정리](https://jungky4132.github.io/dev-study/stage1/raid.html) — 디스크 여러 개를 묶어 더 빠르게, 또는 하나가 고장 나도 데이터를 잃지 않게 쓰는 방법과 그 등장 배경
- [입출력 방식 한 장 그림](https://jungky4132.github.io/dev-study/stage1/io-methods.html) — 키보드 · 디스크 같은 장치와 컴퓨터가 데이터를 주고받는 세 가지 방법(CPU가 계속 확인 · 장치가 알려 줌 · 전용 장치가 대신 옮김)과 CPU 부담의 차이
- [데이터와 문자 인코딩 한 장 그림](https://jungky4132.github.io/dev-study/stage1/data-encoding.html) — 컴퓨터가 숫자를 0과 1로 나타내는 방법(음수 포함)과 글자를 바이트로 저장하는 규칙, 그리고 한글이 깨지는 이유
- [메모리 계층과 캐시 한 장 그림](https://jungky4132.github.io/dev-study/stage1/memory-hierarchy.html) — 빠른 메모리는 작고 비싸서 여러 층으로 나눠 쓰는 이유, CPU가 데이터를 찾는 순서(캐시 → RAM), 작은 캐시가 잘 맞는 이유
- [MMU 한 장 그림](https://jungky4132.github.io/dev-study/stage1/mmu.html) — 프로그램이 쓰는 주소가 실제 메모리 위치로 바뀌는 과정과, 다른 프로그램의 영역을 침범하지 못하게 막는 방법(메모리 보호)
- [시스템 콜과 사용자 · 커널 모드 한 장 그림](https://jungky4132.github.io/dev-study/stage1/syscall-mode.html) — 일반 프로그램이 하드웨어를 직접 만지지 못하게 막는 이유(사용자 모드 · 커널 모드)와, 파일 읽기 같은 일을 운영체제에 부탁하는 방법(시스템 콜)
- [운영체제 · 커널 · 인터럽트 질문 정리](https://jungky4132.github.io/dev-study/stage1/os-kernel-qa.html) — 운영체제 전체가 커널 영역에 들어가는지, root와 커널 모드는 같은지, 시스템 콜은 왜 인터럽트인지 등 강의를 들으며 생긴 질문 8개를 그림 3장으로 정리
- [프로세스와 스레드 한 장 그림](https://jungky4132.github.io/dev-study/stage1/process-thread.html) — 실행 중인 프로그램(프로세스)이 메모리를 어떻게 나눠 쓰고 운영체제가 어떻게 관리하는지, 프로세스가 어떤 상태를 오가고 어떻게 태어나는지(fork · exec), 한 프로세스 안에서 일을 나누는 스레드는 무엇을 함께 쓰는지, 스레드 하나가 죽으면 프로세스도 죽는지
- [CPU 스케줄링 한 장 그림](https://jungky4132.github.io/dev-study/stage1/cpu-scheduling.html) — CPU는 하나인데 실행할 프로그램이 여러 개일 때 누구를 먼저 실행할지 정하는 방법들(먼저 온 순서 · 짧은 것 먼저 · 돌아가며)을 같은 예시로 비교
- [코어 · 스레드 · 스케줄링 질문 정리](https://jungky4132.github.io/dev-study/stage1/core-thread-qa.html) — 물리 · 논리 코어와 프로세스 · 스레드는 어떤 관계인지, 서버 CPU는 코어당 스레드가 몇 개인지, STT 채널은 코어와 어떻게 연결되는지, CPU 스케줄링이 실무에서 왜 중요한지 등 질문 9개를 그림 3장으로 정리
- [파일 시스템과 inode 한 장 그림](https://jungky4132.github.io/dev-study/stage1/filesystem.html) — 경로(/etc/hostname)만으로 디스크 여기저기 흩어진 파일 내용을 찾아가는 과정: 디렉터리 → inode(파일 정보 카드) → 데이터 블록
- [리눅스 권한 (755) 한 장 그림](https://jungky4132.github.io/dev-study/stage1/linux-permission.html) — ls -l에 보이는 -rwxr-xr-x가 무슨 뜻인지, 755 같은 숫자로 바꾸는 법, 누가 어떤 파일을 읽고 고치고 실행할 수 있는지
- [systemd와 패키지 관리 한 장 그림](https://jungky4132.github.io/dev-study/stage1/systemd-dnf.html) — 리눅스에서 서비스(sshd 등)를 켜고 끄고 부팅 때 자동으로 띄우는 방법(systemd)과, 프로그램을 설치하는 방법(rpm · dnf)
- [STAGE 1 관문 정리 · 핵심 6문항과 꼬리 질문](https://jungky4132.github.io/dev-study/stage1/gate-review.html) — 관문 점검에서 나온 6문항의 최종 답과, 답하다 막혔던 꼬리 질문(크롬 탭 · Apache 403 · printf → write · 2차원 배열과 캐시 등) 정리

## STAGE 2 · 네트워크 기초
- [STAGE 2 네트워크 전체 지도](https://jungky4132.github.io/dev-study/stage2/network-map.html) — 네트워크 설계 진화(이슈 → 설계 결정 → 개념), 정리 21편의 계층별 위치와 빈칸, 관문 질문별 준비 상태, 추천 읽기 순서, 사실관계 검토 결과(그림 9장)
- [왜 개발자가 네트워크를 공부해야 하나](https://jungky4132.github.io/dev-study/stage2/why-network.html) — 요청 하나가 브라우저에서 DB까지 지나가는 길과 구간별 장애 증상(timed out vs refused), 성능 · 보안 · 고객사 방화벽 신청 · 녹취 업무와의 연결
- [네트워크의 구조와 분류](https://jungky4132.github.io/dev-study/stage2/network-basics.html) — 호스트 · 장비 · 매체, 그래프 자료구조(인접 리스트 · 행렬 · 최단 경로)와 토폴로지, LAN · MAN · WAN과 회선 · 메시지 · 패킷 교환으로 나눈 이유와 역사
- [패킷: 개념 · 구조 · 보는 법 · 음성 패킷](https://jungky4132.github.io/dev-study/stage2/packet.html) — 데이터를 쪼개는 이유, 캡슐화 구조, tcpdump · Wireshark로 보는 법, 전화 음성이 RTP 패킷으로 흐르고 녹취되는 과정
- [네트워크 장비 종류와 역할](https://jungky4132.github.io/dev-study/stage2/devices.html) — 계층별로 장비가 무엇을 보고 판단하는지, 허브와 스위치의 차이, 집 공유기에 들어 있는 기능들
- [실무 네트워크 아키텍처와 금융권 구성](https://jungky4132.github.io/dev-study/stage2/architecture.html) — DMZ · 내부망 · 관리망 기본 구성, 은행의 채널계 · 계정계 · 정보계 · 대외계와 망분리(2013~2026), STT · 녹취 서버의 자리
- [OSI · TCP/IP · 세션 질문 정리](https://jungky4132.github.io/dev-study/stage2/osi-tcpip-qa.html) — OSI 모델을 만든 역사적 이유, 계층을 나누는 진짜 이유, 학교에서 "왜"를 안 가르친 이유, 세션의 정확한 뜻과 실무의 여러 세션, TCP/IP 모델이 따로 있는 이유
- [데이터 단위 이름 · 계층별 프로토콜과 장비](https://jungky4132.github.io/dev-study/stage2/pdu-protocols.html) — 세그먼트 · 데이터그램 · 패킷 · 프레임의 뜻과 이름이 생긴 역사, OSI · TCP/IP 층별 프로토콜과 장비, 장비를 나누는 기준, 분류가 애매한 프로토콜, MTU · MSS
- [트래픽 · 대역폭 · 패킷 손실](https://jungky4132.github.io/dev-study/stage2/traffic-loss.html) — 트래픽의 뜻과 역사, 서버에서 재는 법, 과도한 트래픽 판단과 견디는 아키텍처, 대역폭 · 지연 · 처리량, 패킷 손실의 원인 · 영향 · 줄이는 방법
- [이더넷: 역사 · 프레임 · 프리엠블 · FCS · IEEE 802.3 · BASE](https://jungky4132.github.io/dev-study/stage2/ethernet.html) — 공유 케이블에서 스위치로 바뀐 역사, 프레임 구조, 프리엠블로 박자를 맞추는 이유, FCS 오류 검출, 802.3 번호와 BASE 이름, 실무 연동 체크포인트
- [MAC과 IP 매핑 · ARP · 미러링에서 보이는 주소](https://jungky4132.github.io/dev-study/stage2/arp-mac-ip.html) — MAC은 구간 · IP는 종단 주소인 이유, ARP 동작, ARP 테이블과 MAC 테이블, Gratuitous ARP, 미러링 녹취의 통화 구분 기준
- [광트랜시버(SFP)와 광케이블 연결 구조](https://jungky4132.github.io/dev-study/stage2/sfp-fiber.html) — 구조화 배선, 폼팩터, 싱글모드와 멀티모드, 커넥터와 연마, Tx/Rx 극성과 BiDi, DAC · AOC, 장애 점검과 광출력 읽기
- [신호와 잡음: 전압 파동 · 중첩 · 반사 · 잡음 상쇄](https://jungky4132.github.io/dev-study/stage2/signal-noise.html) — 전압 파동, 중첩과 충돌 판정, 반사와 종단 저항, 최소 프레임과 왕복 시간, 차동 신호와 꼬임, 자석과 잡음원
- [UTP 케이블: 4쌍 · 핀 배치 · 크로스 · 케이블 관리](https://jungky4132.github.io/dev-study/stage2/utp-cable.html) — 4쌍의 유래와 쌍 사용법, 3·6번 한 쌍과 split pair, MDI/MDI-X, 케이블 타이 손상
- [링크와 장애 구간 좁히기: 링크 업 · LED · tcpdump · 보고 수준](https://jungky4132.github.io/dev-study/stage2/link-troubleshoot.html) — 링크 업 과정과 UP/LOWER_UP, 계층별 확인 순서, LED, tcpdump, TCP 손실 감지, 장애 보고 4단계
- [MAC 주소: UUID와 다른 점 · 바뀌는 이유 · MAC 기반 라이선스](https://jungky4132.github.io/dev-study/stage2/mac-uuid-license.html) — MAC이 UUID 같은 고정 고유값이 아닌 이유(제조사 배정 방식), ROM 값은 그대로 두고 프레임에 실리는 값을 바꾸는 원리, 유일해야 하는 범위, MAC에 묶은 라이선스가 막는 것과 못 막는 것(서명 → 바인딩)을 그림 3장으로 정리
- [IP 패킷의 여행: 쪼개기 · TTL · 라우터 · NAT · 단편화 · IPv6](https://jungky4132.github.io/dev-study/stage2/ip-packet-journey.html) — 패킷을 누가 쪼개는지(TCP MSS), TTL을 누가 정하고 버리는지, 라우터가 패킷 하나를 처리하는 5단계와 한계, 사설 IP가 NAT에서 바뀌는 과정, IP 단편화가 나쁜 이유와 PMTUD 블랙홀, IPv6 주소 모양을 그림 6장으로 정리
- [브로드캐스트와 ARP 꼬리 질문: 충돌 · 테이블 갱신 · 위치 · 원격 확인](https://jungky4132.github.io/dev-study/stage2/arp-broadcast-qa.html) — 브로드캐스트와 유니캐스트의 공통점 · 차이점, ARP가 브로드캐스트인데 충돌하지 않는 이유와 진짜 위험, ARP 테이블이 추가 · 갱신되는 시점(상태 변화)과 저장 위치(커널 메모리), 원격지 ARP를 확인할 수 있는지를 그림 5장으로 정리
- [IPv4 주소 체계: 클래스 · 사설 IP · 특수 주소 · 서브넷 마스크 · CIDR](https://jungky4132.github.io/dev-study/stage2/ipv4-subnet.html) — 클래스가 첫 비트 0 · 10 · 110으로 나뉜 이유, 사설 IP와 0.0.0.0 · 1.1.1.1, A 클래스 보유 기관과 8.8.8.8 · Level 3, 서브넷 마스크가 필요한 이유와 /24의 의미, 클래스리스(CIDR), 마스크가 틀렸을 때 ARP에서 생기는 일을 그림 10장으로 정리
- [홉 · 게이트웨이 · 라우팅 · ICMP · ARPANET 질문 정리](https://jungky4132.github.io/dev-study/stage2/routing-qa.html) — 홉, 게이트웨이가 없을 때, DHCP 임대의 주체, 라우팅 테이블, 라우팅의 개념과 역사, IMP, 회선 · 패킷 교환, ICMP, ARPANET(그림 21장)
- [ARPANET IMP 꼬리 질문 정리](https://jungky4132.github.io/dev-study/stage2/imp-qa.html) — IMP의 정체와 BBN · DDP-516, IMP마다 역할이 다른가, 망과 신뢰성, RFNM과 ACK, 거리 벡터, 1987 메트릭 개정, 패킷 크기를 그림 9장으로 정리
- [IP · UDP · 포트 · NAT 질문 정리](https://jungky4132.github.io/dev-study/stage2/ip-port-nat-qa.html) — UDP와 IP, 포트와 bind 주소, 동적 포트 한계와 고갈, 포트 공간과 스캔, IP와 IP 주소, NAT · NAPT · 포트포워딩(그림 15장)
- [TCP와 UDP: 세그먼트 · 핸드셰이크 · 상태 · UDP 구조](https://jungky4132.github.io/dev-study/stage2/tcp-udp.html) — TCP · UDP가 나뉜 역사, 헤더 전체와 제어 비트, 3-way · 4-way handshake, seq · ack 계산, TCP 상태(TIME_WAIT · CLOSE_WAIT), UDP와 RTP, 녹취 · STT 구성에서 TCP · UDP가 지나는 길(그림 11장)
- [TCP 오류 · 흐름 · 혼잡 제어와 ECN](https://jungky4132.github.io/dev-study/stage2/tcp-control.html) — 세 가지 제어를 "어디가 넘치나"로 구분, 타임아웃 · 빠른 재전송 · SACK, 슬라이딩 윈도우와 ZeroWindow, cwnd 변화와 1986년 혼잡 붕괴, ECN 비트, ss -ti로 확인하는 법(그림 10장)
- [DNS와 URI: 이름으로 자원 찾기](https://jungky4132.github.io/dev-study/stage2/dns-uri.html) — HOSTS.TXT의 한계와 DNS, 도메인 계층, 재귀 · 반복 질의, 캐시 · TTL, 레코드, URI 구조, 폐쇄망 DNS 문제(그림 10장)
- [HTTP 기본: 특성 · 메시지 · 메서드 · 상태 코드](https://jungky4132.github.io/dev-study/stage2/http-basics.html) — 버전 흐름, 무상태 · 연결 방식, 메시지 구조, 안전 · 멱등, 상태 코드와 나오는 위치, STT API 202 · 413 · 504(그림 8장)
- [HTTP 헤더 · 캐시 · 쿠키 · 콘텐츠 협상](https://jungky4132.github.io/dev-study/stage2/http-headers.html) — 헤더 분류, ETag · 304, Cache-Control, 쿠키 · 세션 속성, 세션 공유, 콘텐츠 협상(그림 8장)
- [HTTPS · TLS · 인증서](https://jungky4132.github.io/dev-study/stage2/https-tls.html) — HTTPS가 생긴 배경, HTTP와 HTTPS에서 보이는 것, 대칭키와 공개키, TLS 1.3 핸드셰이크, 인증서 체인과 검증, 고객사의 TLS 종료 · 사설 CA · fullchain 문제를 그림 6장으로 정리
- [프록시 · CDN · 로드밸런싱 · 이중화 · WebSocket](https://jungky4132.github.io/dev-study/stage2/proxy-ha.html) — 포워드 · 리버스 프록시, CDN, L4 · L7 로드밸런서와 헬스 체크, VIP 이중화와 가용성 수치, WebSocket과 실시간 STT 프록시 설정을 그림 7장으로 정리
- [VLAN · 무선 LAN · IPv6](https://jungky4132.github.io/dev-study/stage2/vlan-wifi-ipv6.html) — 802.1Q 태그와 보이스 VLAN · 포트 미러링 녹취, 무선 LAN의 CSMA/CA · 숨은 노드 · 대역, IPv6 주소와 IPv4에서 바뀐 점을 그림 7장으로 정리
- [URL 입력부터 화면까지 · Wireshark로 확인하기](https://jungky4132.github.io/dev-study/stage2/url-journey.html) — 관문 1번 질문의 답: URL 입력 후 7단계를 장비 지도와 패킷 순서로, 구간별 헤더 변화, Wireshark 실습 순서 · 필터, 캡처로 장애 위치 좁히기를 그림 6장으로 정리
- [토폴로지 · 그래프 알고리즘 질문 정리](https://jungky4132.github.io/dev-study/stage2/topology-graph-qa.html) — 토폴로지 4형과 물리 · 논리 토폴로지, 그래프 저장 · BFS · DFS · 최단 경로, OSPF · RIP · STP · IVR 시나리오와의 연결을 그림 8장으로 정리
- [RFC · SIP · RTP · Wireshark 질문 정리](https://jungky4132.github.io/dev-study/stage2/sip-rtp-qa.html) — RFC의 일생, SIP · SDP · RTP의 관계와 장애 패턴, Wireshark로 RTP 보기와 녹취 장애 추적을 그림 8장으로 정리
- [STAGE 2 네트워크 마인드맵](https://jungky4132.github.io/dev-study/stage2/mindmap.html) — 정리한 내용 전체와 용어 사전 110개 항목 전부를 한 장에 펼친 지도
- [STAGE 2 용어 사전 · 네트워크](https://jungky4132.github.io/dev-study/stage2/glossary.html) — 네트워크 용어 110개를 시대 → 문제(그림) → 개념 · 역할 → 실무 순서로 정리

## STAGE 3 · 자료구조 · 알고리즘 기초 (Python)
- [STAGE 3 자료구조 · 알고리즘 마인드맵](https://jungky4132.github.io/dev-study/stage3/mindmap.html) — 용어 사전 16개 전부와 정리 페이지 · 정리 예정 항목을 한 장에 펼친 지도
- [STAGE 3 공부 기록 · 배운 자료구조와 관문 15문제](https://jungky4132.github.io/dev-study/stage3/ds-journey.html) — 자료구조 고르기, 해시 · 스택 · 큐 · 재귀 · 연결표 · BFS · DFS · 미로 비유 그림, 관문 15문제 풀이, 자주 틀린 곳
- [STAGE 3 전체 지도 · 일정 · 관문 · 질문](https://jungky4132.github.io/dev-study/stage3/roadmap.html) — 12/21–1/3 일정, 녹취 · STT 업무에서 만나는 자료구조, 관문 백준 5단계 × 3문제, 관문 질문(최종 + Q1–Q10), 정리 계획
- [STAGE 3 용어 사전](https://jungky4132.github.io/dev-study/stage3/glossary.html) — 인터프리터부터 BFS · DFS까지 16개를 시대 → 문제 → 단계별 그림 → 개념 → 실무 → 실습 순서로 정리
- [Rocky 9에 Python 3.12 설치 · hello.py 실행](https://jungky4132.github.io/dev-study/stage3/python-setup.html) — 시스템 Python과 따로 설치하는 이유, 코드 한 줄이 화면에 찍히기까지, 백준 입출력

## 특별 정리 · AI 인프라와 STT 파인튜닝
- [LLM 인프라 · KV 캐시 · 파인튜닝 · Whisper 정리](https://jungky4132.github.io/dev-study/ai/llm-stt-finetune.html) — 상용 LLM에 데이터센터가 필요한 이유, KV 캐시 메모리 계산, 학습과 파인튜닝의 원리, LoRA · QLoRA와 GPU 메모리, Whisper 파인튜닝 순서, 속기록 100시간으로 학습 데이터 만들기, 개인정보 마스킹(질문 9개 · 그림 9장)
- [용어 사전 · LLM 인프라 · 파인튜닝 · Whisper](https://jungky4132.github.io/dev-study/ai/glossary.html) — 용어 42개를 시대 → 문제(그림) → 개념 · 역할 → 실무 순서로 정리
- [Whisper 파인튜닝 스크립트](ai/train_whisper.py) — CSV(path,text) → 학습 → CER 평가
