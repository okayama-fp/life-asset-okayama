# サイト管理ダッシュボード — ライフアセットオフィス

> このファイルはサイトの健康状態と改善バックログを一元管理する。
> チェックの実行: リポジトリルートで `python3 tools/site-check.py`
> 更新ルール: サイトに変更を加えたセッションでは必ずチェックを再実行し、このファイルを最新化する。

**最終チェック: 2026-12-30（全ブログ記事に動画枠を追加した後） ｜ 状態: 🟢 site-check.py 問題ゼロ（143ファイル）**

---

## 🔴 深刻度：高（今すぐ対応）

なし（2026-07-02 全件解消済み）

---

## 🟡 深刻度：中（計画的に対応）

### 1. 裸の `nav{}` セレクタ — 約55ファイル
- CLAUDE.md 規約違反（`.topnav{}` にスコープすべき）。現状バグは顕在化していないが、目次 `<nav class="toc">` を導入した瞬間にスティッキー化バグが再現する時限爆弾。
- 対象: `blog/post-411〜557.html` のほぼ全て、`index.html`、`contact.html`、`privacy.html`、`lifeplan.html`、`loan-check.html`、`couples-sim.html`、`fire.html`、`nisa.html`、`fp-tools.html`、`404.html`、`app.html` など
- 対応方針: 一括置換スクリプトで `nav{` → `.topnav{`＋`<nav>` → `<nav class="topnav">`。1PRでまとめて実施可能（機械的変更）。

### 2. canonical 欠落 — 8ファイル
- `404.html`（※404は不要・除外してよい）、`app.html`、`fire.html`、`fp-tools.html`、`future-plans.html`、`loan.html`、`nisa.html`、`blog/asset-building-beginner/index.html`

### 3. sitemap.xml 未登録の公開ページ — 4件
- `/app.html`・`/fp-tools.html`・`/mypage.html`・`/tools.html`
- ※意図的な非公開（マイページ等）なら sitemap 登録せず `noindex` を付ける方が正しい。**ユーザーに公開意図を確認してから対応。**

---

## 🟢 深刻度：低（2026-07-02 全件解消）

- ✅ favicon/canonical/OGP 欠落: 9ページ＋blog2ページに補完済み
- ✅ 裸の `nav{}` セレクタ 54ファイル: `.topnav` にスコープ済み（CLAUDE.md規約の時限爆弾を解消）
- ✅ sitemap未登録の補助ページ（app/tools/fp-tools/mypage）: noindex付与で非公開扱いに整理
- ✅ site-check.py 改良: noindexページを canonical/OGP/sitemap 要求から除外

---

## 💡 改善アイデア（バグではないが効果が見込めるもの）

| 優先度 | 項目 | 理由 |
|--------|------|------|
| 2026-12-16 | 記事追加: blog-shogai-rourei-nenkin-65（65歳からの障害年金と老齢年金の選び方）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP/X画像を同時更新。site-check 問題なし |
| 2026-12-18 | 記事追加: blog-okozukai-chou-5nen（体験談編）と blog-okozukai-chou-tsuzukekata（やり方編）の2本。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP/X画像を同時更新。同日、tedori-sim と他シミュレーター5つ・記事2本を2026年分の税制に更新（#404・#405）。site-check 問題なし |
| 2026-12-18 | 記事追加: blog-otoshidama-toushi（お年玉の投資と児童手当のジュニアNISA）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP/X画像を同時更新。site-check 問題なし |
| 2026-12-25 | 記事追加: blog-oya-rougo-souzoku-0en（親の老後と相続）と blog-oya-kara-koteihi（親の代から続く手数料）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP/X画像を同時更新。site-check 問題なし |
| 2026-12-23 | 記事追加: blog-otetsudai-10en（お手伝い1回10円の体験）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP/X画像を同時更新。site-check 問題なし |
| 2026-12-14 | 記事タイトルの改善（10本）: ①「FPが解説」削除で語尾が不自然になった post-542・post-554 ②検索結果で途中で切れる長いタイトル3本（zeisei-kaisei-2027・nennai-tetsuzuki・rockefeller）を30字台中心に短縮 ③同じテーマの重複を役割で区別（繰り上げ返済: post-459「投資とどっちが先」・post-545「期間短縮型と返済額軽減型」、ふるさと納税: post-429「活用法と落とし穴」、変動か固定: post-542「違いと選び方の基本」／post-552「2026年の金利上昇局面」） ④短く内容が伝わりにくい post-557・post-411 に具体語を追加。title・og/twitter・schema headline・h1・パンくず・ブログ一覧カード・サイト内の関連リンク（33ファイル）・llms.txt・feed.xml を一括更新、OGP画像4枚を作り直し。あわせて「FP技能士が〜」の残り表現（5ファイル）を整理。**次の候補**: 重複テーマの記事統合（繰り上げ返済4本・ふるさと納税4本）、Search Consoleの実データでのタイトル見直し |
| 2026-12-14 | 表記ルール変更（#394〜399・運営者名は「ライフアセット」、著者欄は「ライフアセット編集部」、運営者名にFPを入れない）への追随: 著者ボックス16記事の表記を修正し運営者ページへのリンクを追加、llms.txt・feed.xml を新しいサイト名・説明で再生成（運営者ページ・最新記事を含む）、og-default・og-blog の副題と、タイトルが変わった4記事（post-538・542・545・554）のOGP画像を作り直し |
| 2026-12-14 | 信頼性・新しい流入経路: ①llms.txt を新規作成（サイト概要・シミュレーター17本・ブログ100本の一覧と説明） ②feed.xml（RSS 2.0・最新30本）を新規作成し、index.html と blog/index.html に `<link rel="alternate">` を追加 ③見える著者表示がなかった16記事（post-411〜495の15本・blog-lifeplan-diff）にフッター上の著者ボックス（ライフアセット編集部・運営者ページへのリンク付き）を追加 ④シミュレーター17ページに印刷用CSS（メニュー・フッター・ボタン・シェア・関連記事・Cookieバナーを非表示）。**運用メモ**: 記事を追加したら feed.xml と llms.txt にも反映する（blog/index.html のカードから再生成できる。生成スクリプトを tools/ に置くかはユーザー確認待ち）。**次の候補**: 運営者情報ページ（FP資格・経歴の確認待ち） |
| 2026-12-14 | 拡散の導線: シミュレーター15ページの関連記事の上に「結果をXでシェアする」ボタンを追加（x.com/intent/tweet、ページごとの定型文＋URL）。入力した金額などの個人の数字はシェア文に含めない（画面にも明記）。couples-sim のみ家計ヘルススコアの評価（A〜E）を文に入れる。kakei-diagnosis（タイプ名入り）と loan-check は既存のシェア機能を維持。**次の候補**: サイトからXアカウント・noteへの導線（アカウント確認待ち）、再訪の仕組み（制度改正のお知らせ登録）、Search Console・GAの実データでの優先順位づけ（画面共有待ち） |
| 2026-12-14 | スマホ表示とシミュレーター文言の修正: ①asset-sim・prepayment-sim の .tool-grid の子要素に min-width:0 を指定し、390px幅での横はみ出し（394px・442px）を解消（繰り上げ返済の比較表は従来どおり枠内で横スクロール） ②couples-sim の家計ヘルススコア（ゲージ＋コメント）を600px以下で縦並びにし、横はみ出し（473px）を解消 ③couples-sim の行動プラン等から特定の銀行・家計簿アプリ・保険ショップ・不動産サイト・格安SIM・投資信託の名前と「無料」を外し、機能ベースの一般的な表現に変更。「今すぐ特定ファンドで自動積立設定してください」という投資助言に近い文を、商品の選び方の観点を示す中立的な文に変更 |
| 2026-12-13 | 導線の改善: シミュレーター16ページに「この結果に関連する記事」（各3本・既存記事）を追加。13ページはシミュレーター直後（解説・FAQの前）、couples-sim は免責欄の前、lifeplan はフッター前、rent-vs-buy は結果エリアの後。あわせて couples-sim.html の不具合2件を修正: ①idecoRate が updateGoal の中で定義されていてアクションプラン側から呼べず「idecoRate is not defined」で途中停止していた（iDeCoの行動プランが出なかった）→共通の位置へ移動 ②fmtMan()（「万」付きで返す）の後ろにさらに「万」「万円」を付けていた28か所で「20万万」などと表示→修正。→ 2026-12-14 対応済み（下の行） |
| 2026-12-13 | OGP・画像の整備（サイト全体チェックの指摘への対応）: ①og:image が無かった53ページに追加（ブログ記事27本は記事ごとのOGP画像 images/og-*.jpg を新規作成、シミュレーター・固定ページは images/og-default.jpg）。twitter:card があるページには twitter:image も追加。noindex の tools.html・post-513・mypage・404 と Google 確認用ファイルは対象外 ②存在しない images/og-blog.png を参照していた旧ブログ24本ほか（計51ファイル）を images/og-blog.jpg（新規）に、blog-lifeplan-diff の誤ったパスを images/og-lifeplan-diff.jpg（新規）に修正。サイト内の画像URLの参照切れはゼロ ③kakei-diagnosis の装飾アイコン6つに alt="" ④fp-avatar.webp（1086×1448・約99KB）を44〜56pxで表示していた16ファイルを fp-avatar-small.webp に差し替え、ファーストビュー外は loading="lazy" ⑤images/fp-avatar.png（2.15MB→約240KB、600×800）、life-asset-kun.png（1.17MB→約180KB、630×630）、favicon の life-asset-kun-small.png（62KB→27KB）をファイル名を変えずに縮小・減色（見た目の差なしを確認） ⑥recruit/index.html に canonical を追加。※blog/post-513.html は既に noindex,nofollow でsitemap未登録のため変更なし |
| 2026-12-13 | 表示速度の改善（2）: FPアイコンを画面に表示する3ページ（blog-bukka-kakeibo・recruit/・blog/asset-building-beginner/）の img を images/fp-avatar.png（1086×1448・2.15MB）から images/fp-avatar-small.webp（300×400・約18KB）に差し替え（ページ下部のものは loading="lazy"）。fp-avatar.png 本体は schema.org の logo 等で参照されるため残す。表示は変更前後をPlaywrightで比較し同一を確認 |
| 2026-12-13 | 表示速度の改善: kakei-diagnosis.html（家計体質タイプ占い）に base64 で埋め込まれていた画像14個（うち重複6個）を images/kakei-diagnosis/ の WebP 7ファイルに分離。バナーは1254px PNG(1.8MB)→720px WebP(約90KB)、タイプ画像は200px WebP(各5〜8KB)。HTML 3.43MB→約49KB、画像込みの合計 約178KB。表示と診断結果画面の画像はPlaywrightで変更前後を比較し同一を確認。→ 同日対応済み（下の行） |
| 2026-12-12 | 体験記事4本を追加（体験記事のルール適用）: blog-kodomo-nisa-3nin・blog-hendou-kinri-agatta・blog-buai-kyuyo-kakei・blog-hikari-nashi-tsushinhi。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP/X画像を同時更新。site-check 問題なし |
| 2026-12-12 | 内部リンク強化: 記事どうしの関連度を計算し、31記事に「あわせて読みたい」（計60リンク）を追加。他記事へのリンクが無い記事5→0本、どこからもリンクされない記事6→0本。sitemap.xml の lastmod を更新ページ87件で 2026-12-12 に。**次の候補**: 同じテーマの重複記事の統合（変動vs固定: post-542/552、iDeCo改正: blog-ideco-kaisei-2027/post-550、繰上返済: post-459/537/539/545、ふるさと納税4本、年収の壁: blog-nenshu-kabe/post-549）。post-549 は2026年改正（106万円の壁撤廃・178万円）に未対応の可能性 |
| 2026-12-12 | 禁止ワードの一掃: 「相談」「無料」「岡山」「FP情報サイト」を約80ページで言い換え・削除（営業的なCTAボックス2つはシミュレーター導線に置換）。公的窓口（#9110・188・労働局等）と手数料などの事実は残した。site-check.py に文脈つき検出を追加。CLAUDE.md の古い一覧・ブランチ表を整理 |
| 高 | ブログ記事の定期追加（post-558以降） | SEO流入の柱。テンプレート規約に従うこと |
| 高 | 記事間の内部リンク強化（関連記事セクション） | 回遊率・SEO向上。現状ツールCTAのみの記事が多い |
| 中 | 画像の alt 属性充実・WebP統一 | SEO・表示速度 |
| 中 | `fire.html`・`nisa.html`・`loan.html` の位置づけ整理 | `*-sim.html` と重複気味。リダイレクトか統合を検討 |
| 低 | 404.html のデザイン改善（人気ページへの誘導） | 離脱防止 |

---

## 📋 効率化メモ（作業のしかた）

- **マージ後の同期を忘れない**: `git fetch origin gh-pages && git merge origin/gh-pages`（忘れると次のPRで必ずコンフリクト）
- **一括テキスト修正**: Python の `str.replace()` ループが安全（sed より事故が少ない）
- **base64埋め込み画像入りのHTML**: grep 結果が巨大化するので `data:image` を除去してから検査（site-check.py は対応済み）
- **新規ページ追加時の3点セット**: ①ページ本体 ②`blog/index.html` or `simulation.html` へのカード追加 ③`sitemap.xml` 登録

---

## 🔧 シミュレーター監査（2026-07-02・計算ロジックの検算監査）

**修正済み（利用者が損する系の重大バグ3本）:**
- `furusato-sim.html`: 上限計算式の分母誤り＋2,000円加算欠落＋社会保険料控除欠落 → 総務省の正式式に全面修正（修正前は上限が13〜32%過大＝上限超過寄附で自己負担増の実害）。総務省目安表と±4%以内で一致を検算済み。内訳表示も限界税率ベースに修正。住宅ローン控除の一律20%減額（根拠なし）を廃止
- `tedori-sim.html`: 所得税の基礎控除が旧48万円のまま → 2025年改正の段階制（88万等）に修正。給与所得控除最低65万円に更新。扶養ラベルに「16歳未満は含めない」を明記
- `nisa-ideco-sim.html`: 公務員iDeCo限度額が旧1.2万円 → 月2.0万円（2024年12月改正）。節税額計算が「年収に税率表を直接適用」で約1.5倍過大 → 概算課税所得ベースに修正。URLパラメータの不正値対策
- `souzoku-sim.html`: 子がいない場合（親・兄弟相続）は計算対象外である旨を免責に明記

**第2陣修正済み（2026-07-02・監査9グループ完了後）:**
- `couples-sim.html`: 未定義変数 nisaMonthly の ReferenceError（貯蓄率15%以上でアクションプラン非表示になるクラッシュ）／NISA表示の単位バグ（0万表示）／老後ギャップのNISA元本二重計上／「3600ヶ月」表示
- `lifeplan.html`: 追加投資が収支から控除されず資産が無から生まれるバグ（3エンジン）／大学進学予定・学校タイプ入力が未使用／手取り概算calcTHの旧税制（103万の壁表記含む）
- `loan-check.html`: 返済額軽減型が常に「0円削減」になる式誤り＋利息削減の過大表示 → 月次シミュレーションに全面修正／住宅ローン控除の限度額を2024〜25年入居の実制度（省エネ適合3,000万/認定4,500万）に修正／控除総額を年末残高逓減ベースに修正
- `insurance-check.html`: 手取り計算に給与所得控除が無く税額約2倍 → 2025年改正後の正式計算に修正
- `retirement-gap.html`: 年金を退職年齢から受給計算（65歳原則を無視）→ 65歳開始に修正／参照年度更新
- `education-sim.html`: 教育費データが幼児教育無償化前の水準 → 文科省令和3年度調査に更新／教育ローン金利・贈与制度の古い記述修正／学資保険返戻率の統一

**残バックログ（監査所見・中〜低）:**
- **js/student-sim-app.js（高3件・未修正）**: 収支が額面ベースで税・社保未控除（累計が数千万過大）／資格取得組が取得年齢まで収入ゼロ計算／データサイエンティスト等のカーブ突出（curveFlat無し）→ 大規模改修のため個別対応
- ✅ couples-sim: iDeCo節税(個人×住民税)・育休給付(実質係数)・FIRE年齢ハードコードを修正済み。残: 住居費出典表記
- lifeplan: ✅メインエンジンに児童手当計上・NISA生涯枠1,800万管理を追加。残: モンテカルロ/比較エンジンへの同反映・インフレ適用範囲
- ✅ insurance-check: 遺族基礎年金107万(2025年度)・フリーランスの国民年金を反映済み
- ✅ fire-sim: 感度分析を実質利回りに統一済み。残: 収入の手取り明示
- ✅ asset-sim: NISA非課税メリットの生涯枠按分・4%ルール表現を修正済み
- ✅ nisa-ideco-sim: つみたて枠ゲージ1,800万・受取時課税注記を追加済み
- ✅ rent-vs-buy: 敷金の返還前提注記・住宅ローン控除を年末残高化を修正済み。残: 固定資産税の新築軽減・大規模修繕の二重計上（低）
- furusato-sim: 住宅ローン控除入力UIの注記整備
- tedori-sim: 健保の標準報酬上限・調整控除の精緻化
- souzoku-sim: 親・兄弟相続パターンの実装（現在は免責で対応）
- ✅ prepayment-sim: 期間短縮型の総利息を最終月端数考慮に修正済み
- misc-pages監査（診断・子ども・紹介ページ）完了。診断ページの計算例は検算OK・子どもページの制度記述も正確。「無料」強調の言い換え・ツール数の不整合（17/19→実数18）・メタ文の文法崩れを修正済み

## 更新履歴

| 日付 | 内容 |
|------|------|
| 2026-12-30 | 全ブログ記事108本（post-513を除く）の本文の終わりに「動画で見る」を追加（YouTube 5本をテーマ別に割り当て）。再生ボタンを押すまでYouTubeを読み込まず、押すと youtube-nocookie.com で再生（js/la-video.js、表紙画像は images/video/）。CSPのある19本は frame-src に youtube-nocookie.com を追加。privacy.html に「9. YouTube動画について」を追加。post-548・554 のタグ閉じ忘れ（スマホで後半が2列に詰まる）も修正。未公開動画3本はURL受領後に差し替え予定 |
| 2026-12-27 | 運営者の訂正により、貯蓄型保険の解約年齢とFP3級の勉強を始めた年齢を「40歳」から「39歳」に統一（blog-chochiku-hoken-kaiyaku・about）。sitemap.xml・BLOG-REVIEW.md も更新 |
| 2026-12-12 | ブログ記事3本追加（投資の続け方シリーズ）: blog-yaranakatta-kiroku・blog-kobetsukabu-benchmark・blog-nagasarenai-3kanri。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP/X画像を同時更新。site-check 問題なし |
| 2026-12-02 | ブログ記事追加: blog-okane-kanri-3koza（お金が貯まる人の「お金の管理」・口座3分割と先取り）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新。バックログ: couples-sim.html のmeta descriptionの「無料」を言い換える |
| 2026-12-02 | ブログ記事追加: blog-ai-okane-hito-ugokasu-202612（AIは「お金」で人を動かせるのか。ユーザーのドライブのエッセイをもとに、詐欺・闇バイトの実データと家計の備えを加えて記事化）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新 |
| 2026-12-29 | blog-kodomo-nisa-3nin: 書き手の表記を「お金の専門家ではない父親」にそろえた（題名・description・OGP・本文・著者アイコン・OGP画像）。blog/index.html・feed.xml・llms.txt・sitemap.xml を同時更新。site-check 問題ゼロ |
| 2026-11-30 | ブログ記事追加: blog-rockefeller-okane-kyoiku（ロックフェラー家の「お小遣い帳」に学ぶ子どものお金の教育。ユーザーのドライブの台本を出典確認のうえブログ化）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新 |
| 2026-11-28 | ブログ記事追加: blog-nennai-tetsuzuki-2026（年内にやっておくお金の手続き2026・締め切りカレンダー）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新 |
| 2026-11-24 | ブログ記事追加: blog-denki-gas-hojo-saikai-202611（電気・ガス代の補助が12月使用分から再開）。旧記事 blog-fuyu-hojo-kentou-202610 に決定済みの追記を追加（dateModified・sitemap lastmod更新）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新 |
| 2026-11-24 | ブログ記事追加: blog-zeisei-kaisei-2027-202611（2027年度税制改正の議論本格化と家計に関わる論点）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新。12月中旬の大綱公表後に更新予定 |
| 2026-11-21 | ブログ記事追加: blog-fuyu-bonus-202611（冬のボーナス2026の予測・手取り・使い道）。tedori-sim.html の雇用保険料率を2026年度の0.5%（一般の事業・本人負担）に更新。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新 |
| 2026-11-15 | 不具合修正: lifeplan.html で nisaContribCum 未宣言によりライフプラン表が生成できなかった問題を修正（#376） |
| 2026-11-15 | ブログ記事追加: blog-stagflation-202611（企業物価7.1%・景気ウォッチャー46.1とスタグフレーション懸念）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新 |
| 2026-11-04 | ブログ記事2本追加: blog-beikoku-chukan-senkyo-202611（米中間選挙）・blog-ai-kabu-geraku-202611（AI・ハイテク株の急落と米中AI競争）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新 |
| 2026-11-02 | ブログ記事追加: blog-nichigin-2percent-202610（日銀10/30会合「物価2%到達」と預金・住宅ローン・給料）。blog/index.html カード・sitemap.xml・BLOG-REVIEW.md・OGP画像を同時更新 |
| 2026-10-21 | 6系統セキュリティ監査と修正（詳細は SECURITY.md）。Cookie同意のGA4計測バグ、CSPによるAdSenseブロック、ブログ23本のJS露出などを解消 |
| 2026-07-02 | 初版作成。深刻度「高」14件を全件修正（禁止ワード5件・GA4/cookie-consent 1件・チェッカー誤検知調整） |
| 2026-07-02 | シミュレーター計算ロジック監査（4ツール完了）。furusato/tedori/nisa-ideco の重大バグ修正・souzoku免責追記 |
| 2026-07-02 | 監査9グループ完了。couples-sim クラッシュ・lifeplan 収支バグ・loan-check 軽減型/控除・insurance-check 税計算・retirement-gap 年金開始・education-sim データ更新の「高」12件を修正 |
| 2026-07-02 | 学生シミュレーターJS「高」3件修正。最終監査グループ（診断・子ども・紹介）完了 — 無料強調の言い換え・ツール数統一・メタ文修正 |
| 2026-07-02 | 中優先度バックログ一巡: couples-sim(iDeCo/育休/FIRE)・fire-sim(感度分析)・asset-sim(NISA枠/4%表現)・nisa-ideco-sim(枠ゲージ)・lifeplan(児童手当/NISA枠)・insurance-check(遺族年金/国民年金)・rent-vs-buy(敷金/控除)・prepayment-sim(端数)を修正 |
| 2026-07-02 | 低優先度一巡: favicon/OGP補完11ページ・nav{}→.topnav 54ファイル・補助ページnoindex整理。site-check.py 問題ゼロ達成 |
| 2026-07-07 | **AdSense「有用性の低いコンテンツ」対策**: 本文が薄いシミュレーター8ページ（fire/education/tedori/prepayment/asset/loan-check/souzoku/insurance）に「できること・使い方3ステップ・結果の見方・FAQ5問・関連リンク」を追加し、可視テキストを約1,200〜1,500字→2,600〜3,200字に底上げ。各ページに schema.org FAQPage 構造化データ（5問）を付与。計算例は検算済み・禁止ワードなし・site-check問題ゼロ |
| 2026-07-07 | **AdSense対策・第2弾**: ①孤立した旧版・重複ページ5件（fire/nisa/loan/advisor/future-plans）を削除しsitemap・被リンク整理（91ファイルに）。②到達可能な薄い5ページ（student-sim/kakei-diagnosis/life-game/kids-money/kids-stock）に解説・使い方・FAQ5問・構造化データを追加し約400〜750字→1,300〜1,750字に底上げ（子ども向けページは「遊び方・学べること・保護者の方へ」構成）。student-simのmeta「無料」強調を除去 |
