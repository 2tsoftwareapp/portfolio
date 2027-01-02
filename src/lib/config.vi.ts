import {
  Layers as LayersIcon,
  Sparkles as SparklesIcon,
  Server as ServerIcon,
  Users as UsersIcon,
} from 'lucide-react';
import {
  personalInfo,
  projectsConfig,
  type SkillCardData,
  type Experience,
  type Project,
  type Testimonial,
  type Certificate,
  type Award,
} from './config';

/** Vietnamese labels for navLinks, keyed by link.key */
export const navLabelsVi: Record<string, string> = {
  experience: 'Kinh nghiệm',
  projects: 'Dự án',
  skills: 'Kỹ năng',
  now: 'Now',
  blog: 'Blog',
  techRadar: 'Tech Radar',
  services: 'Dịch vụ',
  contact: 'Liên hệ',
};

export const personalInfoVi = {
  ...personalInfo,
  role: 'Kỹ sư Fullstack tại VietIS',
  bio: 'Kỹ sư fullstack tại VietIS với 6 năm kinh nghiệm làm sản phẩm web, mobile và desktop. Công việc hiện tại dùng NestJS, PostgreSQL, Next.js và C#, gồm nền tảng quản lý trường học và chấm thi OCR cho thị trường Nhật cùng hệ thống báo cáo ERP doanh nghiệp. Trước đó làm ở Blameo (outsourcing cho Viettel Group), CMC Global và NTQ Solution. Công việc độc lập gồm Disk Timeline, Quickshort, qa-skills, TIRAI, Super Agent, DB Pro và các công cụ AI cho lập trình viên.',
  location: 'Hà Nội, Việt Nam',
  focusAreas: [
    'Kỹ thuật ứng dụng full-stack',
    'Phát triển backend & API',
    'Kiến trúc đa nền tảng',
    'Lãnh đạo kỹ thuật',
  ],
  typingPhrases: [
    'Lập trình viên Fullstack',
    'Kỹ sư ứng dụng Web',
    'Kỹ sư Backend & API',
    'Kiến trúc sư đa nền tảng',
  ],
  stats: [
    { label: 'Năm kinh nghiệm', value: '6+' },
  ],
};

export const uiStringsVi = {
  common: {
    logo: 'TRUONG.DEV',
  },
  hero: {
    eyebrow: 'Hồ sơ kỹ sư full-stack',
    focusLabel: 'Chuyên môn cốt lõi',
    snapshotLabel: 'Tóm tắt sự nghiệp',
    currentFocusLabel: 'Đang tập trung',
    cta: {
      projects: 'Xem các dự án tiêu biểu',
      cv: 'Tải CV',
      contact: 'Bắt đầu trao đổi',
    },
  },
  skills: {
    title: 'Kỹ năng kỹ thuật',
    subtitle: 'Kỹ thuật full-stack · Ứng dụng web · Phát triển đa nền tảng',
  },
  experience: {
    title: 'Kinh nghiệm làm việc',
    subtitle: 'Lãnh đạo, bàn giao và kết quả đo lường được',
    achievementsTitle: 'Thành tựu chính',
  },
  projects: {
    title: 'Dự án tiêu biểu',
    subtitle: 'Hệ thống production, công cụ cho lập trình viên và sản phẩm mã nguồn mở',
    emptyMessage: 'KHÔNG_TÌM_THẤY_DỰ_ÁN',
    impactLabel: 'Kết quả',
    viewLive: 'Xem dự án',
  },
  contact: {
    title: 'Liên hệ',
    subtitle: 'Sẵn sàng cho các cơ hội kỹ thuật full-stack và platform',
    form: {
      nameLabel: '01 // Tên',
      namePlaceholder: 'NHẬP_TÊN',
      emailLabel: '02 // Email',
      emailPlaceholder: 'NHẬP_EMAIL',
      messageLabel: '03 // Tin nhắn',
      messagePlaceholder: 'VIẾT_TIN_NHẮN...',
      submitButton: 'GỬI_TIN_NHẮN',
      submittingButton: 'ĐANG_GỬI...',
    },
    messages: {
      success: 'Cảm ơn bạn! Tin nhắn đã được gửi thành công.',
      error: 'Gửi không thành công. Vui lòng thử lại.',
    }
  }
};

export const skillsConfigVi: { cards: SkillCardData[] } = {
  cards: [
    {
      id: 'frontend-crossplatform',
      title: 'Stack cốt lõi & đa nền tảng',
      level: 'Nâng cao',
      icon: LayersIcon,
      subSections: [
        {
          label: 'Cốt lõi',
          skills: ['TypeScript', 'React', 'Next.js', 'TanStack', 'React Native', 'Electron.js', 'Vue.js', 'Flutter', 'Nuxt.js'],
          highlight: 'Thành thạo xây dựng giải pháp đa nền tảng thống nhất cho Web, Mobile và Desktop.',
        },
        {
          label: 'Trực quan hóa dữ liệu',
          skills: ['D3.js', 'ChartJS', 'Leaflet.js'],
          highlight: 'Trực quan hóa dữ liệu địa lý phức tạp và dashboard KPI.',
        },
      ],
    },
    {
      id: 'backend-devops',
      title: 'Backend & DevOps',
      level: 'Nâng cao',
      icon: ServerIcon,
      subSections: [
        {
          label: 'Backend',
          skills: ['Node.js (NestJS/Express)', 'C#', 'Python', 'PostgreSQL'],
        },
        {
          label: 'Hạ tầng',
          skills: ['Docker', 'Jenkins', 'GitLab CI/CD', 'GitHub Actions', 'Linux/Ubuntu', 'Nginx', 'AWS'],
          highlight: 'Kiến trúc giải pháp doanh nghiệp quy mô lớn với pipeline CI/CD vững chắc.',
        },
      ],
    },
    {
      id: 'leadership',
      title: 'Lãnh đạo kỹ thuật',
      icon: UsersIcon,
      subSections: [
        {
          label: 'Quản lý',
          skills: ['Mentoring team', 'Phỏng vấn kỹ thuật', 'Agile/Scrum', 'Kiến trúc hệ thống'],
          highlight: 'Dẫn dắt và mentor team đa chức năng 8+ kỹ sư.',
        },
      ],
    },
  ],
};

export const workExperienceVi: Experience[] = [
  {
    id: 'vietis',
    role: 'Lập trình viên Fullstack',
    company: 'VIETIS',
    period: 'Tháng 3/2026 – Hiện tại',
    description: 'Phát triển tính năng full-stack cho nền tảng quản lý trường học và chấm thi OCR của Nhật, cùng nền tảng kế toán và báo cáo ERP doanh nghiệp.',
    achievements: [
      'Nền tảng quản lý trường học & chấm thi OCR (Nhật Bản): Phát triển tính năng quản lý học sinh, giáo viên cho hệ thống vận hành trường học thị trường Nhật.',
      'Chấm thi OCR: Sửa và cải thiện quy trình chấm điểm bằng OCR, xử lý lỗi trong xử lý scan và kết quả chấm.',
      'Định danh & phân quyền: Điều tra và xử lý các vấn đề xác thực/phân quyền liên quan Keycloak.',
      'Nền tảng kế toán & báo cáo ERP: Phát triển tính năng báo cáo và quy trình xuất/sinh file theo business rule với frontend TanStack React và backend C#.',
    ],
  },
  {
    id: 'blameo',
    role: 'Kỹ sư phần mềm / Team Leader',
    company: 'Blameo (Outsourcing cho Viettel Group)',
    period: 'Tháng 6/2022 – Tháng 2/2024',
    achievements: [
      'Lãnh đạo kỹ thuật: Dẫn dắt và mentor team đa chức năng 8 kỹ sư. Mở rộng phòng kỹ thuật qua khung phỏng vấn kỹ thuật chặt chẽ và chương trình mentorship cho thực tập sinh.',
      'Kiến trúc backend: Refactor các service Node.js cũ, giảm 50% độ trễ API và tăng độ tin cậy khi tải cao.',
      'Phát triển full-stack: Kiến trúc nền tảng theo dõi KPI và tính năng Viettel Cloud bằng React, TypeScript, Node.js. Xây dựng chuẩn code như ESLint và Git flow.',
    ],
  },
  {
    id: 'cmc',
    role: 'Kỹ sư phần mềm',
    company: 'CMC Global',
    period: 'Tháng 10/2021 – Tháng 6/2022',
    achievements: [
      'Phát triển đa nền tảng: Xây dựng giải pháp họp video thống nhất trên Web (Vue.js), Desktop (Electron.js) và Mobile (React Native).',
      'Real-Time Communication (RTC): Nghiên cứu và triển khai thuật toán đồng bộ media, giúp chất lượng video và kết nối ổn định trên nhiều thiết bị và băng thông.',
      'Chất lượng code: Tham gia tích cực review code và thảo luận kiến trúc để giữ code sạch, giảm lỗi production.',
    ],
  },
  {
    id: 'ntq',
    role: 'Lập trình viên Frontend',
    company: 'NTQ Solution',
    period: 'Tháng 10/2020 – Tháng 10/2021',
    achievements: [
      'Nền tảng low-code: Xây dựng tính năng cốt lõi cho nền tảng sinh ứng dụng mobile bằng React Native, tập trung vào tự động hóa và chức năng động.',
      'Ứng dụng e-learning: Phát triển app thi cử và học trực tuyến trên mobile với giao diện trực quan và luồng tương tác mượt.',
    ],
  },
];

const baseProjects: Record<string, Partial<Project>> = {
  'dotagents': {
    description: 'Bộ workflow, skill và bộ nhớ dùng chung cho các AI coding agent: bộ nhớ là một kho kiến thức có thể tìm kiếm, kiểm chứng, cập nhật và quản lý phiên bản, tách lớp global và theo dự án.',
    achievements: [
      'Skill cho cả vòng đời: làm rõ yêu cầu, thiết kế, lập trình, kiểm thử và review code.',
      'Review thiết kế và code được giao cho một subagent mới, chỉ đọc tài liệu hoặc diff.',
    ],
  },
  'senior-automation-template': {
    description: 'Template và quy trình cho tester manual chuyển lên senior automation tại thị trường Việt Nam: thực hành API và SQL, Page Object Model gọn và regression nhanh.',
    achievements: [
      'Template Playwright TypeScript gồm page object, helper API và dữ liệu test độc lập.',
      'Lộ trình 90 ngày từ API, SQL đến tự động hóa 10–15 luồng chính.',
    ],
  },
  'gh-star': {
    description: 'Công cụ dòng lệnh không phụ thuộc thư viện ngoài, tìm repository GitHub theo số sao, tên và thời gian, hiển thị dạng thẻ màu hoặc xuất báo cáo JSON, Markdown.',
    achievements: [
      'Chạy trên Node.js 18+, không cần cài thêm dependency.',
    ],
  },
  'hyprland-macos-ui': {
    description: 'Giao diện desktop Hyprland lấy cảm hứng từ macOS, ghép từ các phần nhỏ thay thế được: thanh trên, Dynamic Island, dock, launcher kiểu Spotlight, thông báo và theme.',
    achievements: [
      'Mỗi phần cài hoặc gỡ độc lập, có tài liệu design system và hỗ trợ giảm chuyển động.',
    ],
  },
  'data-centric-ml': {
    description: 'Công cụ workflow và agent skill để xây dữ liệu huấn luyện chất lượng có quản lý phiên bản và fine-tune model nhỏ, chỉ nhận phiên bản mới khi chỉ số mục tiêu tăng đo được. Đang ở giai đoạn đầu; bài toán demo là sinh tin nhắn nhóm tiếng Việt.',
    achievements: [
      'Bao gồm định nghĩa bài toán, thu thập, làm sạch và chấm điểm, quản lý phiên bản dữ liệu và huấn luyện.',
    ],
  },
  rateconflow: {
    description: 'Sản phẩm logistics trích xuất dữ liệu từ PDF rate-confirmation của broker, tạo factoring packet và tích hợp QuickBooks Online.',
    achievements: [
      'Trích xuất dữ liệu từ PDF rate confirmation của broker.',
      'Tạo factoring packet và tích hợp QuickBooks Online.',
    ],
  },
  'ai-agentic-systems': {
    description: 'Công việc độc lập về workflow AI cho lập trình viên và phương pháp multi-agent cho vòng đời phát triển phần mềm. Công trình công khai trong mảng này gồm Super Agent và qa-skills.',
    achievements: [
      'Dự án cá nhân, không thuộc công ty hay tổ chức nào.',
      'Công trình liên quan công khai: Super Agent — pipeline spec-kit chạy local trên desktop với các cổng phê duyệt.',
    ],
  },
  quickshort: {
    description: 'Công cụ chụp màn hình native bằng Rust cho macOS, Linux và Windows: chụp vùng, chú thích, OCR và quay màn hình tùy chọn. Không dùng Electron.',
    achievements: [
      'Bản mới nhất: v0.4.3 (11/2026).',
      'Chụp, chụp cuộn và chú thích native đa nền tảng, có OCR.',
      'Phát hành qua GitHub releases và Homebrew tap.',
    ],
  },
  'db-pro': {
    description: 'IDE cơ sở dữ liệu desktop native viết bằng Rust với GPUI, không WebView, không Node runtime. PostgreSQL, SQLite và MongoDB được kiểm chứng kỹ nhất. Chưa có bản phát hành công khai.',
    achievements: [
      'IDE desktop native không WebView và không Node runtime.',
      'Trạng thái: đang phát triển, chưa phát hành công khai.',
    ],
  },
  tirai: {
    description: 'Công cụ ghi lại bằng chứng kiểm thử: bạn mô tả kịch bản; một agent chạy nó trong trình duyệt hoặc app desktop thật, có thể kiểm tra database ở tab thứ hai, và xuất video MP4 có phụ đề cùng báo cáo HTML, Excel, JUnit.',
    achievements: [
      'Ghi bằng chứng theo kịch bản cho trình duyệt và app desktop.',
      'Xuất MP4 có phụ đề và báo cáo HTML, Excel, JUnit.',
    ],
  },
  templatenext: {
    description: 'Template engine compile-to-JS cho Node.js và edge runtime. Ngữ pháp khép kín compile thành hàm JavaScript chỉ chứa JSON literal và định danh do parser sở hữu, nên text template không bao giờ trở thành code.',
    achievements: [
      'Ngữ pháp khép kín với interpolation, vòng lặp, điều kiện, partial, filter và helper; không có khối JS.',
      'Sinh code chỉ phát ra literal đã JSON-stringify và định danh của parser, không bao giờ phát text template thô.',
      'Escape HTML mặc định; output thô yêu cầu brand SafeHtml hỗ trợ bởi WeakSet.',
      'precompile() và load() cho runtime chặn new Function như Workers và Vercel Edge.',
    ],
  },
  'lachong-calendar': {
    title: 'Lạc Hồng – Lịch Vạn Niên',
    description: 'Ứng dụng Flutter lịch âm Việt Nam với sự kiện, ghi nhớ, ghi chú, timeline và thông báo đẩy, backend FastAPI + PostgreSQL. Đã lên store; bản mới nhất v2.2.1 (build 67, 12/2026).',
    achievements: [
      'App mobile theo Clean Architecture (data / domain / presentation cho từng feature) với Riverpod; Firebase Auth và Messaging cho đăng nhập, push notification và deep link.',
      'v2.2.0 / v2.2.1 (12/2026): icon và logo mới, xóa tài khoản trong app kèm thu hồi token Sign in with Apple, màn hình xem/sửa hồ sơ, sửa lỗi tick checklist và gộp ghi sự kiện/memo/hồ sơ.',
      'Backend FastAPI với refresh token, migration Alembic, profile staging/prod bằng Docker Compose và tương thích API cũ cho các bản app đã phát hành.',
    ],
  },
  'qltx-driver-management': {
    title: 'Xe Lạc Hồng – Nền tảng quản lý tài xế & chuyến xe',
    description: 'Hệ thống quản lý tài xế và đội xe: app Flutter cho tài xế/chủ xe, API NestJS, admin và web Next.js trong một monorepo pnpm/Turborepo. Đã lên store từ bản 1.0.0 (07/12/2026); mobile hiện ở 1.2.0 (build 111).',
    achievements: [
      'Điều phối và đặt chuyến, hóa đơn theo từng chuyến, sở hữu cá nhân/nhóm, sổ công nợ tài xế và nhập số tiền lương.',
      'Gói thuê bao cho chủ xe với mười mức sức chứa (tháng, năm, trọn đời) và xử lý webhook có chữ ký; nhóm tài xế, hạng và huy hiệu.',
      'Quản lý QR thanh toán: tải lên, API đọc nội dung QR, vẽ QR trên điện thoại và cache ảnh trên đĩa (12/2026).',
      'Một schema PostgreSQL và một hợp đồng OpenAPI với client sinh tự động dùng chung cho mobile, admin và web.',
    ],
  },
  'vietis-school-ocr': {
    description: 'Nền tảng quản lý trường học doanh nghiệp cho thị trường Nhật: quản trị học sinh, giáo viên, scan bài thi OCR và quy trình chấm điểm tự động.',
    achievements: [
      'Phạm vi: Phát triển tính năng quản lý học sinh, giáo viên trong quy trình quản trị trường học.',
      'Chấm thi OCR: Sửa và cải thiện quy trình chấm điểm OCR, xử lý lỗi ảnh hưởng xử lý scan và kết quả.',
      'Định danh & phân quyền: Điều tra và xử lý vấn đề xác thực/phân quyền liên quan Keycloak.',
    ],
  },
  'vietis-erp-accounting': {
    description: 'Nền tảng kế toán ERP doanh nghiệp tập trung vào báo cáo theo business rule, xuất file và sinh tài liệu.',
    achievements: [
      'Báo cáo: Phát triển tính năng báo cáo theo quy trình kế toán và nghiệp vụ doanh nghiệp.',
      'Xuất file: Triển khai luồng xuất và sinh file theo business rule và dữ liệu vận hành.',
      'Full-stack: Xây giao diện React trên TanStack và kết nối quy trình báo cáo với backend C#.',
    ],
  },
  rnui: {
    title: 'RNUI — Registry component React Native',
    description: 'Component registry tương thích shadcn cho React Native (iOS + Android): component được copy vào dự án nên bạn sở hữu code. 83 component, biến thể NativeWind và Uniwind, 7 theme. Demo: https://rnui.pages.dev.',
    achievements: [
      'Cài component bằng shadcn CLI hoặc RNUI CLI.',
      '83 component cho input, điều hướng, phản hồi, hiển thị dữ liệu, overlay và layout.',
      'Hai biến thể style (NativeWind, Uniwind) và 7 theme.',
    ],
  },
  'example-react': {
    description: 'Dashboard thân thiện với người mới, demo toàn bộ thư viện TanStack chạy trong một app thật — Query, Table, Virtual, Form, Store và Router. Dùng TanStack Start (SSR), shadcn/ui, Tailwind CSS v4, deploy trên Vercel. Source: https://github.com/2tsoftwareapp/example-react.',
    achievements: [
      'Thách thức: Demo toàn bộ thư viện TanStack lớn trong một app gắn kết, dễ tiếp cận cho người mới.',
      'Giải pháp: Dashboard 3 trang — Todos (Query + Form + Store với optimistic update), Posts (Table + sort/filter/pagination + Virtual list 100 dòng), Users (Table + Form dialog với mutation).',
      'Kết quả: App SSR chuẩn production trên Vercel, minh họa pattern thực tế: optimistic update, cache invalidation, virtualization, headless UI và state SSR-safe.',
    ],
  },
  'universal-music-downloader': {
    description: 'Web app tải nhạc và playlist từ YouTube và SoundCloud thành MP3. Chạy hoàn toàn trên trình duyệt — chuyển đổi audio bằng ffmpeg.wasm (không cần binary phía server). Giao diện phong cách developer đồng nhất design system của portfolio.',
    achievements: [
      'Thách thức: Xây trình tải nhạc thực dụng không cần binary phía server, chạy trên nền tảng serverless như Vercel.',
      'Giải pháp: Thay ffmpeg-static bên server bằng ffmpeg.wasm chạy trong trình duyệt; input thống nhất tự nhận diện URL SoundCloud vs YouTube; thiết kế lại UI theo phong cách dark zinc của portfolio với JetBrains Mono.',
      'Kết quả: Trình tải hoàn toàn serverless, hỗ trợ đơn track, playlist và chọn chất lượng MP3 — deploy không phụ thuộc native.',
    ],
  },
  netbi: {
    description: 'Xây nền tảng web và mobile thống nhất giám sát KPI doanh nghiệp với nhu cầu trực quan hóa dữ liệu phức tạp.',
    achievements: [
      'Thách thức: Nền tảng web + mobile thống nhất giám sát KPI doanh nghiệp với trực quan hóa phức tạp.',
      'Giải pháp: Dẫn dắt frontend, dựng codebase React và React Native nền tảng. Thiết kế và triển khai tính năng trực quan hóa dữ liệu địa lý tương tác (Bản đồ Việt Nam) cho mobile.',
      'Kết quả: Theo dõi KPI theo vùng thời gian thực trên mobile. Tự động hóa build và deploy, giảm đáng kể thời gian phát hành thủ công.',
    ],
  },
  'naver-cloud': {
    description: 'Phát triển giải pháp họp video đa nền tảng ổn định với trải nghiệm người dùng nhất quán.',
    achievements: [
      'Thách thức: Giải pháp họp video đa nền tảng ổn định, UX nhất quán.',
      'Giải pháp: Kỹ thuật hóa tính năng video real-time cho web (Vue.js), desktop (Electron) và mobile (React Native) trên lõi Jitsi Meet.',
      'Kết quả: Công cụ họp video đa nền tảng, chất lượng ổn định.',
    ],
  },
  gopass: {
    description: 'Tạo ứng dụng thi trực tuyến ổn định cho thị trường Nhật với khả năng offline.',
    achievements: [
      'Thách thức: Ứng dụng thi trực tuyến ổn định cho Nhật, có offline.',
      'Giải pháp: Phát triển app bằng React Native, kiến trúc offline-first dùng Realm DB để cache và đồng bộ dữ liệu.',
      'Kết quả: Ra mắt thành công, luồng thi phức tạp chạy mượt.',
    ],
  },
  'disk-timeline': {
    description: 'Cho biết thư mục nào đã phình ra trên ổ đĩa: ghi dung lượng thư mục theo lịch và so sánh hai lần quét bất kỳ. Chạy trên macOS, Windows, Linux; dữ liệu file nằm trên máy của bạn.',
    achievements: [
      'So sánh hai ngày bất kỳ, xem lịch sử từng thư mục, treemap và thay đổi ở mức file.',
      'Cảnh báo khi dung lượng tăng nhanh hoặc sắp đầy; xuất so sánh ra HTML, CSV hoặc JSON.',
      'Đã phát hành cho macOS, Windows và Linux (v1.1.0, 01/2027).',
    ],
  },
  'qa-skills': {
    description: 'Bộ agent skill QA cho Claude Code, Codex và Antigravity, từ kiểm thử thủ công đến tự động hóa.',
    achievements: [
      'Viết và review mù test case từ spec, giữ mã case xuyên suốt tới báo cáo.',
      'Kiểm tra API và database, tự động hóa UI, thu bằng chứng lỗi trên web, API, mobile và desktop, viết báo cáo retest và release.',
    ],
  },
  'super-agent': {
    description: 'Ứng dụng desktop và daemon chạy nền (Rust, Tauri, React) thực thi workflow spec-kit bằng model tích hợp hoặc coding agent bên ngoài, có cổng phê duyệt của con người. Bản xem trước sớm.',
    achievements: [
      'Pipeline specify → plan → tasks → implement với cổng phê duyệt.',
      'Daemon tách rời vẫn chạy tiếp khi đóng hoặc mở lại cửa sổ app.',
      'Dùng được với Claude Code, Codex, Gemini CLI, OpenCode và có tìm kiếm code lai.',
    ],
  },
  'slack-lite': {
    description: 'Slack client desktop local-first cho mục đích cá nhân, viết bằng Tauri 2 và Rust, tìm kiếm được khi offline. Dự án độc lập, không liên kết với Slack.',
    achievements: [
      'Nhắn tin realtime, có hàng đợi gửi khi mất mạng.',
      'Tìm kiếm toàn văn không phân biệt dấu trên cache SQLite local.',
    ],
  },
  'js-libraries': {
    title: 'Thư viện JavaScript: matchnext, semvernext, jsondiffnext, textdiffnext',
    description: 'Bốn thư viện nhỏ cho glob matching, SemVer range, diff/patch JSON và diff văn bản, ưu tiên hành vi an toàn, dễ đoán.',
    achievements: [
      'matchnext: glob matching giới hạn bước, không dùng RegExp.',
      'jsondiffnext: bundle patch có hash-guard, áp dụng nguyên tử.',
      'textdiffnext: chỉ số diff và patch khớp với độ dài chuỗi JavaScript.',
      'semvernext: explain() chỉ rõ vì sao range không khớp.',
    ],
  },
};

/** Vietnamese variants of projectsConfig — translations by project id. */
export const projectsConfigVi: Project[] = projectsConfig.map((project) => ({
  ...project,
  ...(baseProjects[project.id] ?? {}),
}));

export const testimonialsVi: Testimonial[] = [
  {
    quote: 'Trường là một kỹ sư xuất sắc, mang lại cả chiều sâu kỹ thuật lẫn kỹ năng lãnh đạo cho mọi dự án. Khả năng kiến trúc giải pháp mở rộng được trong khi vẫn mentor các bạn junior rất ấn tượng.',
    author: 'Nguyen Van An',
    role: 'PM tại Viettel Net',
  },
  {
    quote: 'Chuyên môn phát triển đa nền tảng của Trường giúp chúng tôi bàn giao giải pháp họp video mượt mà trên web, mobile và desktop. Kỹ năng chi tiết và xử lý vấn đề của bạn ấy rất nổi bật.',
    author: 'Vu Ba Huan',
    role: 'Giám đốc tại CMC',
  },
];

export const certificatesVi: Certificate[] = [
  {
    title: 'Nhân viên của năm',
    issuer: 'Công ty Blameo',
    year: 'Tháng 5/2023',
    description: 'Ghi nhận hiệu suất và đóng góp xuất sắc trong năm.',
    credentialId: 'EOTY-2023-001',
  },
];

export const awardsVi: Award[] = [
  {
    id: 'employee-of-year-2023',
    title: 'Nhân viên của năm',
    organization: 'Công ty Blameo',
    date: 'Tháng 5/2023',
    icon: SparklesIcon,
  },
];
