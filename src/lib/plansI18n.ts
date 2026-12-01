import type { Lang } from '../i18n'

/**
 * Traveler subscription plans — copy. Three plans sized by how often someone travels
 * (Netflix-style ladder). No amount or voucher count is written here: prices come from
 * pricing.ts and voucher counts from the wallet, filled into {price} and {n}; a test pins that.
 */
export type PlanId = 'getaway' | 'voyager' | 'nomad'
export const PLAN_IDS: PlanId[] = ['getaway', 'voyager', 'nomad']

/** Billing period: the cost per month is highest on 1 month, lower at 6 months and lowest at 1 year. */
export type PeriodId = 'monthly' | 'semiannual' | 'annual'
export const PERIOD_IDS: PeriodId[] = ['monthly', 'semiannual', 'annual']

export interface PlanCopy {
  name: string
  kicker: string
  forWho: string
  features: string[]
}

export interface PlansStrings {
  nav: string
  /** Link text on the hotel detail page, next to the member voucher. */
  detailLink: string
  metaTitle: string
  metaDesc: string
  eyebrow: string
  title: string
  subtitle: string
  previewTitle: string
  previewText: string
  explainTitle: string
  explain: { t: string; d: string }[]
  periodTitle: string
  periodNote: string
  periods: Record<PeriodId, { label: string }>
  plansTitle: string
  forWho: string
  /** "{price}" a month. */
  perMonth: string
  billedMonthly: string
  /** "{price}" for "{months}" months. */
  billedPeriod: string
  /** "{pct}" percent saved against paying monthly. */
  save: string
  best: string
  /** Tag on a plan that is not open yet, with its planned monthly "{price}". */
  soon: string
  soonPrice: string
  soonButton: string
  /** The voucher line at the top of each plan, "{n}" vouchers. */
  perkLine: string
  perkRow: { label: string; value: string }
  plans: Record<PlanId, PlanCopy>
  interest: string
  interestDone: string
  /** Button on the other plans once the member already has one. */
  change: string
  interestNote: string
  compareTitle: string
  colFeature: string
  /** Tool rows of the comparison table; the voucher row above them is built from perkRow. */
  rows: { label: string; values: [string, string, string] }[]
  faqTitle: string
  faq: { q: string; a: string }[]
  endTitle: string
  endText: string
  endBtn: string
}

export const plansStrings: Record<Lang, PlansStrings> = {
  en: {
    nav: 'Plans',
    detailLink: 'See subscription plans',
    metaTitle: 'Subscription plans preview — StayEasy',
    metaDesc: 'StayEasy’s subscription plans: Getaway is open, Voyager and Nomad are coming. Members receive hotel perk vouchers and book on the hotel’s own site.',
    eyebrow: 'Membership plans',
    title: 'How often do you travel?\nPick the plan that fits.',
    subtitle: 'Joining is free. Subscribers also receive hotel perk vouchers, and still book on the hotel’s own site. Getaway is open now; Voyager and Nomad come later.',
    previewTitle: 'Payment is not connected yet',
    previewText: 'These are our prices. For now we only take your request and charge nothing. We are recruiting partner hotels, so perk vouchers open as hotels join, and the tools below arrive in stages.',
    explainTitle: 'How the plans work',
    explain: [
      { t: 'Joining is free', d: 'Sign up and you can request a plan. Choosing a hotel and going to its official site is free whether or not you subscribe.' },
      { t: 'Subscribers get perk vouchers', d: 'Every 30 days a subscriber receives vouchers for perks at partner hotels. The fee covers those vouchers and StayEasy tools such as AI recommendations and translated inquiries.' },
      { t: 'You book on the hotel’s own site', d: 'Booking and payment always happen on the hotel’s official website. StayEasy takes no fee based on the amount or number of your bookings.' },
    ],
    periodTitle: 'Billing period',
    periodNote: 'Every period has the same features. Only how long you pay for at once changes.',
    periods: {
      monthly: { label: '1 month' },
      semiannual: { label: '6 months' },
      annual: { label: '1 year' },
    },
    plansTitle: 'Three plans',
    forWho: 'Best for',
    perMonth: '{price} a month',
    billedMonthly: 'Paid month by month',
    billedPeriod: '{price} for {months} months',
    save: 'Save {pct}%',
    best: 'Best value',
    soon: 'Coming soon',
    soonPrice: 'Planned price: {price} a month',
    soonButton: 'Not open yet',
    perkLine: 'Hotel perk vouchers: {n} every 30 days',
    perkRow: { label: 'Hotel perk vouchers', value: '{n} every 30 days' },
    plans: {
      getaway: {
        name: 'Getaway',
        kicker: 'For occasional trips',
        forWho: 'Travelers who book a hotel now and then and take their time choosing',
        features: ['Everything in free membership', 'AI hotel picks and itineraries (monthly limit)', 'Standard hotel inquiry templates', 'A few wishlists'],
      },
      voyager: {
        name: 'Voyager',
        kicker: 'For frequent trips',
        forWho: 'Travelers who go often, compare many hotels and message them a lot',
        features: ['Everything in Getaway', 'Early notice of new hotel benefits', 'More AI picks and itineraries', 'Translated hotel inquiries, prioritized', 'Unlimited wishlists'],
      },
      nomad: {
        name: 'Nomad',
        kicker: 'For business and constant movers',
        forWho: 'People and teams who travel for work or stay on the move and rebook hotels again and again',
        features: ['Everything in Voyager', 'Voucher expiry reminders and room to keep several', 'Unlimited AI picks and itineraries', 'Save your frequent inquiry phrases', 'Share wishlists with your team'],
      },
    },
    interest: 'Subscribe',
    interestDone: 'Request received',
    change: 'Switch to this plan',
    interestNote: 'Subscribing starts with a free account. For now we only take the request on My page and charge nothing; we’ll tell you when payment opens.',
    compareTitle: 'Compare the plans',
    colFeature: 'Feature',
    rows: [
      { label: 'AI hotel picks and itineraries', values: ['Monthly limit', 'More', 'No limit'] },
      { label: 'Hotel inquiries', values: ['Standard templates', 'Translated, prioritized', 'Save frequent phrases'] },
      { label: 'Wishlists', values: ['A few lists', 'Unlimited', 'Share with your team'] },
    ],
    faqTitle: 'Questions',
    faq: [
      { q: 'Is the fee a booking commission?', a: 'No. Booking and payment happen on the hotel’s official website and StayEasy takes no money from bookings. The fee is for StayEasy’s perk vouchers and tools.' },
      { q: 'Will hotel rates be cheaper if I subscribe?', a: 'We don’t promise lower rates. What a subscription gives is hotel perks; room rates are set by each hotel, and perks differ from hotel to hotel.' },
      { q: 'Which plan can I choose?', a: 'Getaway is open now. Voyager and Nomad will open later at the prices shown.' },
      { q: 'When can I pay?', a: 'Payment is not connected yet, so we only record your request. Before any payment we’ll show the auto-renewal and cancellation terms.' },
      { q: 'What changes between 1 month, 6 months and 1 year?', a: 'The features are the same; only the billing period differs. A year costs the least per month. We’ll show refund and cancellation terms before any payment.' },
    ],
    endTitle: 'Start free first',
    endText: 'Sign up first, then request your plan.',
    endBtn: 'Join for free',
  },
  ko: {
    nav: '요금제',
    detailLink: '구독 단계 보기',
    metaTitle: '구독 요금제 미리보기 — StayEasy',
    metaDesc: 'StayEasy 구독 요금제입니다. Getaway가 열려 있고 Voyager와 Nomad는 이후에 열립니다. 회원은 호텔 특전 바우처를 받고 호텔 공식 사이트에서 예약합니다.',
    eyebrow: '구독 요금',
    title: '얼마나 자주 떠나세요?\n그만큼만 고르세요',
    subtitle: '가입은 무료입니다. 구독하면 호텔 특전 바우처를 받고, 예약은 호텔 공식 사이트에서 합니다. 지금은 Getaway가 열려 있고 Voyager와 Nomad는 이후에 열립니다.',
    previewTitle: '결제는 아직 연결 전입니다',
    previewText: '요금은 아래와 같습니다. 지금은 신청만 접수하고 청구하지 않습니다. 파트너 호텔을 모집하고 있어 특전 바우처는 호텔이 참여하는 대로 열리고, 아래 도구도 단계적으로 열립니다.',
    explainTitle: '구독이 어떻게 돌아가나요',
    explain: [
      { t: '가입은 무료', d: '가입하면 구독을 신청할 수 있습니다. 호텔을 고르고 공식 사이트로 이동하는 기능은 구독과 상관없이 무료입니다.' },
      { t: '구독하면 특전 바우처', d: '구독 회원은 30일마다 파트너 호텔의 특전 바우처를 받습니다. 구독료는 이 바우처와 AI 추천, 호텔 문의 번역 같은 StayEasy 도구 이용료입니다.' },
      { t: '예약은 호텔 공식 사이트에서', d: '예약과 결제는 늘 호텔 공식 사이트에서 이뤄집니다. StayEasy는 예약 금액이나 건수에 따라 어떤 수수료도 받지 않습니다.' },
    ],
    periodTitle: '결제 주기',
    periodNote: '어느 주기를 골라도 기능은 같고, 한 번에 결제하는 기간만 달라집니다.',
    periods: {
      monthly: { label: '1개월' },
      semiannual: { label: '6개월' },
      annual: { label: '1년' },
    },
    plansTitle: '3단계',
    forWho: '이런 분께',
    perMonth: '월 {price}',
    billedMonthly: '매달 결제',
    billedPeriod: '{months}개월에 {price}',
    save: '{pct}% 할인',
    best: '가장 저렴',
    soon: '출시 예정',
    soonPrice: '예정 요금 월 {price}',
    soonButton: '아직 열리지 않았어요',
    perkLine: '30일마다 호텔 특전 바우처 {n}장',
    perkRow: { label: '호텔 특전 바우처', value: '30일마다 {n}장' },
    plans: {
      getaway: {
        name: 'Getaway',
        kicker: '가끔 떠나는 분',
        forWho: '호텔을 가끔 예약하고, 그때마다 천천히 고르는 여행자',
        features: ['무료 회원 혜택 전부', 'AI 호텔 추천·일정 (월 이용 횟수 제한)', '호텔 문의 기본 문구', '위시리스트 몇 개'],
      },
      voyager: {
        name: 'Voyager',
        kicker: '자주 떠나는 분',
        forWho: '여행이 잦아서 호텔을 여러 곳 비교하고 자주 문의하는 여행자',
        features: ['Getaway의 모든 기능', '새 호텔 혜택을 먼저 알림', 'AI 호텔 추천·일정 더 많이', '호텔 문의 다국어 번역 우선', '위시리스트 제한 없음'],
      },
      nomad: {
        name: 'Nomad',
        kicker: '출장·이동이 잦은 분',
        forWho: '출장이나 장기 이동이 많아 호텔을 반복해서 예약하는 사람과 팀',
        features: ['Voyager의 모든 기능', '바우처 만료 알림, 여러 개 보관', 'AI 호텔 추천·일정 제한 없음', '자주 쓰는 문의 문구 저장', '위시리스트를 팀·동료와 공유'],
      },
    },
    interest: '구독 신청하기',
    interestDone: '신청 접수됨',
    change: '이 단계로 변경',
    interestNote: '구독은 무료 회원가입부터 시작해요. 지금은 신청만 접수하고 요금은 청구하지 않으며, 결제가 열리면 안내해 드려요.',
    compareTitle: '단계별 비교',
    colFeature: '기능',
    rows: [
      { label: 'AI 호텔 추천·일정', values: ['월 횟수 제한', '더 많이', '제한 없음'] },
      { label: '호텔 문의', values: ['기본 문구', '다국어 번역 우선', '자주 쓰는 문구 저장'] },
      { label: '위시리스트', values: ['몇 개', '제한 없음', '팀·동료와 공유'] },
    ],
    faqTitle: '자주 묻는 질문',
    faq: [
      { q: '구독료가 호텔 예약 수수료인가요?', a: '아닙니다. 예약과 결제는 호텔 공식 사이트에서 이뤄지고, StayEasy는 예약에서 어떤 돈도 받지 않습니다. 구독료는 StayEasy 특전 바우처와 도구 이용료입니다.' },
      { q: '구독하면 호텔 요금이 더 싸지나요?', a: '요금이 낮아진다고 약속하지 않습니다. 구독으로 받는 것은 호텔 특전이고, 객실 요금은 호텔이 정합니다. 특전의 내용은 호텔마다 다릅니다.' },
      { q: '어떤 단계를 고를 수 있나요?', a: '지금은 Getaway가 열려 있습니다. Voyager와 Nomad는 표시된 요금으로 이후에 열립니다.' },
      { q: '결제는 언제부터 하나요?', a: '아직 결제를 연결하지 않아 신청만 기록합니다. 결제를 시작하기 전에 자동 갱신과 해지 조건을 먼저 보여 드리겠습니다.' },
      { q: '1개월, 6개월, 1년은 무엇이 다른가요?', a: '기능은 같고 결제 기간만 다릅니다. 개월당 요금은 1년이 가장 저렴합니다. 결제 전에 환불과 해지 조건을 먼저 보여 드리겠습니다.' },
    ],
    endTitle: '먼저 무료로 시작해 보세요',
    endText: '가입한 다음 구독을 신청하세요.',
    endBtn: '무료로 가입하기',
  },
  ja: {
    nav: 'プラン',
    detailLink: 'プランを見る',
    metaTitle: '購読プランのプレビュー — StayEasy',
    metaDesc: 'StayEasyの購読プランです。Getawayは受付中、VoyagerとNomadは今後公開します。会員はホテル特典バウチャーを受け取り、ホテル公式サイトで予約します。',
    eyebrow: '購読料金',
    title: 'どのくらい旅行しますか?\n頻度に合わせて選べます',
    subtitle: '登録は無料です。購読するとホテル特典バウチャーが届き、予約はホテル公式サイトで行います。現在はGetawayを受付中で、VoyagerとNomadは今後公開します。',
    previewTitle: 'お支払いはまだ接続していません',
    previewText: '料金は下記のとおりです。現在は申し込みの受け付けのみで請求しません。提携ホテルを募集中のため、特典バウチャーはホテルの参加に合わせて使えるようになり、下のツールも段階的に開放します。',
    explainTitle: '購読のしくみ',
    explain: [
      { t: '登録は無料', d: '会員登録をすると購読を申し込めます。ホテルを選んで公式サイトへ進む機能は、購読にかかわらず無料です。' },
      { t: '購読すると特典バウチャー', d: '購読会員には30日ごとに提携ホテルの特典バウチャーが届きます。購読料はこのバウチャーと、AIのおすすめや問い合わせ翻訳などのStayEasyツールの利用料です。' },
      { t: '予約はホテル公式サイトで', d: '予約と決済は常にホテルの公式サイトで行います。StayEasyは予約の金額や件数に応じた手数料を一切受け取りません。' },
    ],
    periodTitle: 'お支払い期間',
    periodNote: 'どの期間を選んでも機能は同じで、一度に支払う期間だけが変わります。',
    periods: {
      monthly: { label: '1か月' },
      semiannual: { label: '6か月' },
      annual: { label: '1年' },
    },
    plansTitle: '3つのプラン',
    forWho: 'こんな方に',
    perMonth: '月{price}',
    billedMonthly: '毎月払い',
    billedPeriod: '{months}か月で{price}',
    save: '{pct}%お得',
    best: '一番お得',
    soon: '近日公開',
    soonPrice: '予定料金 月{price}',
    soonButton: 'まだ申し込めません',
    perkLine: '30日ごとにホテル特典バウチャー{n}枚',
    perkRow: { label: 'ホテル特典バウチャー', value: '30日ごとに{n}枚' },
    plans: {
      getaway: {
        name: 'Getaway',
        kicker: 'ときどき旅行する方',
        forWho: 'ホテルをときどき予約し、そのたびにじっくり選ぶ旅行者',
        features: ['無料会員の特典すべて', 'AIのホテルおすすめ・旅程(月ごとの回数制限)', 'ホテルへの問い合わせの定型文', 'ウィッシュリストを数件'],
      },
      voyager: {
        name: 'Voyager',
        kicker: 'よく旅行する方',
        forWho: '旅行が多く、複数のホテルを比べて頻繁に問い合わせる旅行者',
        features: ['Getawayのすべての機能', 'ホテルの新しい特典をいち早く通知', 'AIのおすすめ・旅程をより多く', 'ホテルへの問い合わせ翻訳を優先', 'ウィッシュリストは無制限'],
      },
      nomad: {
        name: 'Nomad',
        kicker: '出張や移動が多い方',
        forWho: '出張や長期の移動が多く、ホテルを繰り返し予約する人とチーム',
        features: ['Voyagerのすべての機能', 'バウチャーの期限通知と複数保管', 'AIのおすすめ・旅程は無制限', 'よく使う問い合わせ文を保存', 'ウィッシュリストをチームや同僚と共有'],
      },
    },
    interest: '購読を申し込む',
    interestDone: '申し込み済み',
    change: 'このプランに変更',
    interestNote: '購読は無料の会員登録から始まります。現在は申し込みの受け付けのみで料金は請求せず、決済を開始する際にご案内します。',
    compareTitle: 'プランの比較',
    colFeature: '機能',
    rows: [
      { label: 'AIのホテルおすすめ・旅程', values: ['月の回数制限', 'より多く', '制限なし'] },
      { label: 'ホテルへの問い合わせ', values: ['定型文', '翻訳を優先', 'よく使う文を保存'] },
      { label: 'ウィッシュリスト', values: ['数件', '無制限', 'チームと共有'] },
    ],
    faqTitle: 'よくある質問',
    faq: [
      { q: 'この料金はホテル予約の手数料ですか?', a: 'いいえ。予約と決済はホテルの公式サイトで行われ、StayEasyは予約からお金を受け取りません。料金はStayEasyの特典バウチャーとツールの利用料です。' },
      { q: '購読するとホテルの料金は安くなりますか?', a: '料金が下がるとはお約束しません。購読で届くのはホテルの特典で、客室料金はホテルが決めます。特典の内容はホテルごとに異なります。' },
      { q: 'どのプランを選べますか?', a: '現在はGetawayを受付中です。VoyagerとNomadは表示の料金で今後公開します。' },
      { q: '支払いはいつからですか?', a: '決済はまだ接続していないため、申し込みのみ記録します。お支払いの開始前に、自動更新と解約の条件を先にお見せします。' },
      { q: '1か月・6か月・1年は何が違いますか?', a: '機能は同じで、お支払い期間だけが異なります。ひと月あたりは1年が最も安くなります。お支払い前に返金と解約の条件を先にお見せします。' },
    ],
    endTitle: 'まずは無料で始めましょう',
    endText: '登録してからプランをお申し込みください。',
    endBtn: '無料で登録する',
  },
  vi: {
    nav: 'Gói đăng ký',
    detailLink: 'Xem các gói đăng ký',
    metaTitle: 'Xem trước các gói đăng ký — StayEasy',
    metaDesc: 'Các gói đăng ký của StayEasy: Getaway đã mở, Voyager và Nomad sẽ mở sau. Thành viên nhận voucher ưu đãi khách sạn và đặt phòng trên website của khách sạn.',
    eyebrow: 'Giá gói đăng ký',
    title: 'Bạn đi du lịch thường xuyên đến đâu?\nChọn gói vừa với bạn',
    subtitle: 'Đăng ký thành viên là miễn phí. Khi đăng ký gói, bạn nhận voucher ưu đãi khách sạn và vẫn đặt phòng trên website của khách sạn. Hiện đã mở Getaway; Voyager và Nomad sẽ mở sau.',
    previewTitle: 'Chưa kết nối thanh toán',
    previewText: 'Giá như bên dưới. Hiện chúng tôi chỉ nhận yêu cầu và không thu phí. Chúng tôi đang tuyển khách sạn đối tác nên voucher ưu đãi sẽ mở khi khách sạn tham gia, còn các công cụ bên dưới mở dần.',
    explainTitle: 'Các gói hoạt động thế nào',
    explain: [
      { t: 'Đăng ký thành viên miễn phí', d: 'Đăng ký tài khoản xong là bạn có thể đăng ký gói. Chọn khách sạn và chuyển tới trang chính thức luôn miễn phí, dù bạn có đăng ký gói hay không.' },
      { t: 'Đăng ký gói để nhận voucher ưu đãi', d: 'Cứ 30 ngày, thành viên đăng ký gói nhận voucher ưu đãi tại khách sạn đối tác. Phí gói gồm các voucher này và công cụ của StayEasy như gợi ý AI, dịch tin nhắn gửi khách sạn.' },
      { t: 'Đặt phòng trên trang chính thức của khách sạn', d: 'Việc đặt phòng và thanh toán luôn diễn ra trên website chính thức của khách sạn. StayEasy không thu khoản phí nào dựa trên giá trị hay số lượng đặt phòng của bạn.' },
    ],
    periodTitle: 'Chu kỳ thanh toán',
    periodNote: 'Chọn chu kỳ nào thì tính năng cũng như nhau, chỉ khác khoảng thời gian thanh toán một lần.',
    periods: {
      monthly: { label: '1 tháng' },
      semiannual: { label: '6 tháng' },
      annual: { label: '1 năm' },
    },
    plansTitle: 'Ba gói',
    forWho: 'Phù hợp với',
    perMonth: '{price}/tháng',
    billedMonthly: 'Trả từng tháng',
    billedPeriod: '{price} cho {months} tháng',
    save: 'Tiết kiệm {pct}%',
    best: 'Tiết kiệm nhất',
    soon: 'Sắp ra mắt',
    soonPrice: 'Giá dự kiến: {price}/tháng',
    soonButton: 'Chưa mở',
    perkLine: 'Voucher ưu đãi khách sạn: {n} mỗi 30 ngày',
    perkRow: { label: 'Voucher ưu đãi khách sạn', value: '{n} mỗi 30 ngày' },
    plans: {
      getaway: {
        name: 'Getaway',
        kicker: 'Thỉnh thoảng đi',
        forWho: 'Du khách thỉnh thoảng đặt khách sạn và thong thả chọn mỗi lần',
        features: ['Mọi quyền lợi của thành viên miễn phí', 'Gợi ý khách sạn và lịch trình bằng AI (giới hạn theo tháng)', 'Mẫu tin nhắn cơ bản gửi khách sạn', 'Một vài danh sách yêu thích'],
      },
      voyager: {
        name: 'Voyager',
        kicker: 'Đi thường xuyên',
        forWho: 'Du khách đi nhiều, so sánh nhiều khách sạn và hay liên hệ với khách sạn',
        features: ['Mọi tính năng của Getaway', 'Được báo sớm về ưu đãi mới của khách sạn', 'Nhiều gợi ý và lịch trình AI hơn', 'Dịch tin nhắn gửi khách sạn, ưu tiên xử lý', 'Danh sách yêu thích không giới hạn'],
      },
      nomad: {
        name: 'Nomad',
        kicker: 'Công tác và di chuyển liên tục',
        forWho: 'Người và nhóm hay đi công tác hoặc di chuyển dài ngày, đặt lại khách sạn nhiều lần',
        features: ['Mọi tính năng của Voyager', 'Nhắc voucher sắp hết hạn, lưu được nhiều voucher', 'Gợi ý và lịch trình AI không giới hạn', 'Lưu các câu hay dùng khi hỏi khách sạn', 'Chia sẻ danh sách yêu thích với nhóm, đồng nghiệp'],
      },
    },
    interest: 'Đăng ký gói',
    interestDone: 'Đã nhận yêu cầu',
    change: 'Chuyển sang gói này',
    interestNote: 'Đăng ký gói bắt đầu bằng tài khoản miễn phí. Hiện chỉ nhận yêu cầu và không thu phí; chúng tôi sẽ báo khi mở thanh toán.',
    compareTitle: 'So sánh các gói',
    colFeature: 'Tính năng',
    rows: [
      { label: 'Gợi ý khách sạn và lịch trình AI', values: ['Giới hạn theo tháng', 'Nhiều hơn', 'Không giới hạn'] },
      { label: 'Liên hệ khách sạn', values: ['Mẫu cơ bản', 'Dịch, ưu tiên', 'Lưu câu hay dùng'] },
      { label: 'Danh sách yêu thích', values: ['Vài danh sách', 'Không giới hạn', 'Chia sẻ với nhóm'] },
    ],
    faqTitle: 'Câu hỏi thường gặp',
    faq: [
      { q: 'Phí gói có phải hoa hồng đặt phòng không?', a: 'Không. Đặt phòng và thanh toán diễn ra trên website chính thức của khách sạn, StayEasy không thu tiền từ việc đặt phòng. Phí gói là phí cho voucher ưu đãi và công cụ của StayEasy.' },
      { q: 'Đăng ký gói thì giá phòng có rẻ hơn không?', a: 'Chúng tôi không cam kết giá thấp hơn. Gói đăng ký mang đến ưu đãi của khách sạn; giá phòng do khách sạn quy định và ưu đãi tùy từng khách sạn.' },
      { q: 'Tôi chọn được gói nào?', a: 'Hiện đã mở Getaway. Voyager và Nomad sẽ mở sau với giá đã nêu.' },
      { q: 'Khi nào thanh toán được?', a: 'Chưa kết nối thanh toán nên chúng tôi chỉ ghi nhận yêu cầu. Trước khi thanh toán, chúng tôi sẽ nêu rõ điều kiện tự động gia hạn và hủy gói.' },
      { q: '1 tháng, 6 tháng và 1 năm khác nhau thế nào?', a: 'Tính năng giống nhau, chỉ khác chu kỳ thanh toán. Gói 1 năm có giá mỗi tháng thấp nhất. Chúng tôi sẽ nêu rõ điều kiện hoàn tiền và hủy gói trước khi thanh toán.' },
    ],
    endTitle: 'Hãy bắt đầu miễn phí',
    endText: 'Tạo tài khoản rồi đăng ký gói.',
    endBtn: 'Đăng ký miễn phí',
  },
  zh: {
    nav: '订阅方案',
    detailLink: '查看订阅方案',
    metaTitle: '订阅方案预览 — StayEasy',
    metaDesc: 'StayEasy订阅方案：Getaway现已开放，Voyager与Nomad稍后推出。会员可获得酒店礼遇券，并在酒店官网预订。',
    eyebrow: '订阅价格',
    title: '您多久出行一次？\n选择适合自己的方案',
    subtitle: '注册免费。订阅后可获得酒店礼遇券，预订仍在酒店官网完成。目前开放Getaway，Voyager与Nomad稍后推出。',
    previewTitle: '尚未接入付款',
    previewText: '价格如下。目前只受理申请、不收取费用。我们正在招募合作酒店，礼遇券将随酒店加入而开放，下列工具也会分阶段开放。',
    explainTitle: '订阅是怎么运作的',
    explain: [
      { t: '注册免费', d: '注册后即可申请订阅。挑选酒店并前往官网的功能，无论是否订阅都免费。' },
      { t: '订阅即可获得礼遇券', d: '订阅会员每30天获得合作酒店的礼遇券。订阅费包含这些礼遇券，以及AI推荐、酒店咨询翻译等StayEasy工具。' },
      { t: '预订在酒店官网完成', d: '预订与付款始终在酒店官网进行。StayEasy不按您的预订金额或次数收取任何费用。' },
    ],
    periodTitle: '付费周期',
    periodNote: '无论选择哪个周期，功能都相同，只是一次付费的时长不同。',
    periods: {
      monthly: { label: '1个月' },
      semiannual: { label: '6个月' },
      annual: { label: '1年' },
    },
    plansTitle: '三档方案',
    forWho: '适合',
    perMonth: '每月{price}',
    billedMonthly: '按月支付',
    billedPeriod: '{months}个月 {price}',
    save: '省{pct}%',
    best: '最划算',
    soon: '即将推出',
    soonPrice: '预定价格 每月{price}',
    soonButton: '尚未开放',
    perkLine: '每30天 {n} 张酒店礼遇券',
    perkRow: { label: '酒店礼遇券', value: '每30天 {n} 张' },
    plans: {
      getaway: {
        name: 'Getaway',
        kicker: '偶尔出行',
        forWho: '偶尔订酒店、每次都愿意慢慢挑选的旅行者',
        features: ['免费会员的全部权益', 'AI酒店推荐与行程(每月次数有限)', '酒店咨询的基础模板', '少量心愿单'],
      },
      voyager: {
        name: 'Voyager',
        kicker: '经常出行',
        forWho: '出行频繁、会比较多家酒店并常常联系酒店的旅行者',
        features: ['包含Getaway的全部功能', '酒店新优惠优先通知', '更多AI推荐与行程', '酒店咨询翻译优先处理', '心愿单不限数量'],
      },
      nomad: {
        name: 'Nomad',
        kicker: '出差、频繁移动',
        forWho: '经常出差或长期在外、需要反复订酒店的个人与团队',
        features: ['包含Voyager的全部功能', '优惠券到期提醒，可保存多张', 'AI推荐与行程不限次数', '保存常用咨询话术', '心愿单与团队、同事共享'],
      },
    },
    interest: '申请订阅',
    interestDone: '已申请',
    change: '改为此方案',
    interestNote: '订阅从免费注册开始。目前只受理申请、不收取费用，开放付款时会另行通知。',
    compareTitle: '方案对比',
    colFeature: '功能',
    rows: [
      { label: 'AI酒店推荐与行程', values: ['每月次数有限', '更多', '不限次数'] },
      { label: '酒店咨询', values: ['基础模板', '翻译优先处理', '保存常用话术'] },
      { label: '心愿单', values: ['少量', '不限数量', '与团队共享'] },
    ],
    faqTitle: '常见问题',
    faq: [
      { q: '订阅费是酒店预订的佣金吗？', a: '不是。预订与付款在酒店官网完成，StayEasy不从预订中收取任何款项。订阅费是StayEasy礼遇券和工具的使用费。' },
      { q: '订阅后酒店房价会更便宜吗？', a: '我们不承诺房价更低。订阅带来的是酒店礼遇，房价由酒店决定，礼遇内容因酒店而异。' },
      { q: '可以选择哪个方案？', a: '目前开放Getaway。Voyager与Nomad将按所示价格稍后推出。' },
      { q: '什么时候可以付款？', a: '付款尚未接入，目前只记录申请。开始收款之前，我们会先说明自动续费与取消的条款。' },
      { q: '1个月、6个月和1年有什么区别？', a: '功能相同，只是付费周期不同。按月计算，1年最划算。付款前我们会先说明退款与取消条款。' },
    ],
    endTitle: '先免费开始',
    endText: '先注册，再申请订阅。',
    endBtn: '免费注册',
  },
}
