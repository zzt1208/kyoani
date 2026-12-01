/* Site language and theme preferences. Loaded after data.js and app.js. */
(() => {
  "use strict";

  const LANG_KEY = "kyoani-language";
  const THEME_KEY = "kyoani-theme";
  const supportedLanguages = ["zh", "en", "ja"];
  let currentLang = "zh";
  try {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (supportedLanguages.includes(saved)) currentLang = saved;
  } catch { /* Use Chinese when storage is unavailable. */ }

  const UI = {
    en: {
      "跳到主要内容": "Skip to content", "主导航": "Main navigation", "移动端主导航": "Mobile navigation",
      "京都动画概念页，返回顶部": "Kyoto Animation concept archive, back to top", "写下你想分享的一句台词。": "Write a quote you'd like to share.",
      "京都动画为宇治市制作的动画短片《うじには物語がある》中的宇治街景": "Uji street scenery from Uji ni wa Monogatari ga Aru, a Kyoto Animation short for Uji City",
      "SCENE / ヴァイオレット・エヴァーガーデン — © KYOTO ANIMATION": "SCENE / VIOLET EVERGARDEN — © KYOTO ANIMATION", "京都アニメーション": "KYOTO ANIMATION",
      "京都・宇治 / UJI, KYOTO": "UJI, KYOTO", "うじには物語がある — SHORT ANIME": "Uji ni wa Monogatari ga Aru — SHORT ANIME",
      "作品": "Works", "系列": "Series", "人物": "Characters", "年表": "Timeline", "关于": "Studio",
      "显示偏好": "Display preferences", "界面语言": "Interface language", "打开导航菜单": "Open navigation", "关闭导航菜单": "Close navigation",
      "Menu / 京都动画": "Menu / Kyoto Animation", "62 部动画、115 位人物、14 个系列，一份关于京都动画的非官方档案。": "62 works, 115 characters and 14 series: an unofficial archive of Kyoto Animation.",
      "京都动画": "Kyoto Animation", "把日常，": "Everyday life,", "画成永远。": "made eternal.",
      "京都动画的 62 部作品、115 位人物与 14 个系列，都收在这一页。从熟悉的一部看起，或者让随机替你翻开第一页。": "Sixty-two works, 115 characters and 14 series from Kyoto Animation, gathered on one page. Begin with an old favourite, or let chance open the first page for you.",
      "翻开档案": "Explore the archive", "随便看看": "Surprise me", "京都动画全作品档案": "Kyoto Animation complete works archive",
      "1981 年创立于京都，1985 年正式成立公司。四十余年，工作室始终留在宇治——河川、坡道、校舍与餐桌，一一被收进画里。": "Founded in Kyoto in 1981 and incorporated in 1985, the studio has remained in Uji for more than four decades. Rivers, slopes, school buildings and dinner tables have all found their way into its frames.",
      "62 部作品": "62 works", "TV 动画": "TV anime", "剧场版": "Films", "115 位人物": "115 characters",
      "档案关键词": "Archive keywords", "京都府宇治市 · 非官方粉丝概念页": "Uji, Kyoto · Unofficial fan concept", "慢慢往下翻": "Scroll gently",
      "宇治，一切开始的地方。": "Uji, where it all began.", "四十余年，未曾离开。": "More than forty years, always here.",
      "档案之外，也想记下那些细微的光。": "Beyond the archive, we keep note of the smallest glimmers of light.",
      "京都动画始于 1981 年。它没有搬去东京，也没有搬往别处——四十余年，始终留在京都南边的宇治。": "Kyoto Animation began in 1981. It never moved to Tokyo, or anywhere else—for more than four decades, it has remained in Uji, just south of Kyoto.",
      "最初只是替别的公司上色、画中间帧。作画、背景、演出，这些手艺是一门一门攒下来的，攒了很多年。": "In the beginning, the studio coloured and drew in-between frames for other companies. Animation, backgrounds and direction were crafts built patiently, one at a time, over many years.",
      "后来，镜头愿意停在很小的地方：一双鞋走上坡道，一只手放下茶杯，一个人抬头看云。这些画面未必推动故事，却让看的人一直记得。": "Later, the camera learned to linger on small things: shoes climbing a slope, a hand setting down a teacup, someone looking up at the clouds. These moments may not move the plot forward, but they stay with the viewer.",
      "SOS 团在教室里闹，轻音部在放学后喝茶，北宇治的乐声从河堤上传来，薇尔莉特替人写下说不出口的话。人与人之间总隔着一点什么——年龄、误解，或者沉默。故事要讲的，往往是他们怎样走近。": "The SOS Brigade makes a racket in the classroom; the Light Music Club shares tea after school; Kitauji's music drifts from the riverbank; Violet writes the words others cannot say aloud. People are separated by age, misunderstanding, or silence. The story is often about how they find their way closer.",
      "2019 年的那场火，带走了很多人。花束与信从世界各地寄到宇治。今天，工作室仍在原处，继续画那些细小的动作与停顿。": "The fire in 2019 took many lives. Flowers and letters arrived in Uji from around the world. Today, the studio remains where it was, still drawing those small movements and pauses.",
      "工作室基本数据": "Studio facts", "创业于京都": "Founded in Kyoto", "法人设立": "Incorporated", "京都府宇治市 · 本社": "Uji, Kyoto · Head office", "全作品档案": "Works archived",
      "成立年份、法人设立与所在地依据 ": "Founding, incorporation and location follow the ", "京都动画官方公司概要": "official Kyoto Animation corporate profile",
      "；“62”为本页收录的官方已公开动画数量（截至 2025 年），完整清单仍以京都动画官方作品页为准。": ". “62” counts the officially released works archived here as of 2025; the official works page remains the definitive list.",
      "六十二种日常。": "Sixty-two everyday stories.", "62 部官方公开作品，按年份由新到旧排列，也可按评分排序；每页数量可在列表底部调整。": "All 62 officially released works, newest first by default. Sort by rating or adjust the page size below.",
      "按作品类型筛选": "Filter by work type", "全部": "All", "短篇": "Shorts", "搜索作品、人物或关键词": "Search works, characters or keywords",
      "搜索作品、人物、导演或年份…": "Search works, people, directors or years…", "进度": "Progress", "按观看进度筛选": "Filter by watch progress",
      "想看": "Plan to watch", "在看": "Watching", "看过": "Watched", "排序 / SORT": "Sort", "作品排序": "Sort works",
      "发行年份": "Release year", "评分": "Rating", "按发行年份排序，默认新→旧": "Sort by release year, newest first", "按评分排序，默认高→低": "Sort by rating, highest first",
      "降序": "Descending", "升序": "Ascending", "切换为升序": "Switch to ascending", "切换为降序": "Switch to descending",
      "当前降序，点击切换为升序": "Descending; activate for ascending", "当前升序，点击切换为降序": "Ascending; activate for descending",
      "没有找到对应的作品。": "No works found.", "换个关键词试试，或清除筛选后重新翻翻。": "Try another keyword, or clear the filters and browse again.", "清除筛选与搜索": "Clear filters and search",
      "作品分页": "Works pagination", "每页": "Per page", "每页显示作品数量": "Works per page", "部": "works", "上一页": "Previous page", "下一页": "Next page",
      "评分来自 ": "Ratings from ", "，保留一位小数，统计截至 2026 年 10 月，仅供社区参考。作品清单以京都动画官方作品页为准；2026 年后的新作请查阅 ": ", shown to one decimal place as of October 2026, for community reference only. The official catalogue is definitive; for works released after 2026, visit the ",
      "官方页面": "official website", "。海报与人物画像版权归各权利人所有。": ". Posters and character artwork remain the property of their respective rights holders.",
      "故事未完，依次展开。": "The story continues, one chapter at a time.",
      " 个系列、": " series and ", " 部作品，按剧情与发行顺序整理；总集篇、前传与衍生作标为可选。": " works, arranged by story and release order. Recaps, prequels and spin-offs are marked optional.",
      "系列列表": "Series list", "观看顺序按剧情连贯性推荐整理，并非官方顺序。": "Watch orders are suggested for story continuity and are not official.",
      "Character Index / 人物图鉴": "Character Index", "每一个名字，": "Every name,", "都还记得。": "remembered.",
      "从 62 部作品里收下的 ": "", " 位主要人物，来自 62 部作品。按作品筛选，或直接搜索名字。": " main characters from 62 works. Filter by work or search by name.",
      "搜索人物或作品": "Search characters or works", "搜索人物、作品…": "Search characters or works…", "全部作品": "All works", "按作品筛选角色": "Filter characters by work",
      "没有找到这位人物。": "No character found.", "换个名字试试，或把作品筛选切回“全部作品”。": "Try another name, or reset the work filter to “All works”.", "清除筛选": "Clear filters",
      "角色分页": "Character pagination", "每页显示角色数量": "Characters per page", "位": "people", "上一页角色": "Previous characters", "下一页角色": "Next characters",
      "人物范围为 Bangumi 标注的“主角”，同一角色跨季、剧场版重复出现时只计一次。画像来自 AniList / Bangumi，资料参考 Bangumi，版权归原权利人。": "Characters marked as “main characters” on Bangumi are included once, even across seasons and films. Images come from AniList / Bangumi; information references Bangumi. Rights remain with their respective holders.",
      "一路走来的刻度。": "Markers along the way.", "不是完整年谱，只记下一些重要的节点。": "Not a complete chronology—just a few moments worth remembering.",
      "SCROLL HORIZONTALLY / 横向浏览": "SCROLL HORIZONTALLY", "京都动画代表作品年表，可横向滚动浏览": "Kyoto Animation timeline; scroll horizontally to explore",
      "年表条目为本站按公开资料整理的代表性节点；作品播出与上映年份以日本首播／首映为准。": "Timeline entries are selected from public sources. Broadcast and release years follow their original Japanese dates.",
      "返回页面顶部": "Back to top", "把日常，画成永远。": "Everyday life, made eternal.",
      "本站为非官方网站，仅用于学习与作品展示。": "This is an unofficial website for study and showcase purposes only.", "页面为粉丝概念设计，与京都动画官方无隶属、合作或授权关系。": "A fan-made concept, not affiliated with, partnered with, or endorsed by Kyoto Animation.",
      "Explore / 探索": "Explore", "页脚导航": "Footer navigation", "Sources / 资料": "Sources", "Credits / 影像说明": "Credits",
      "京都动画 — 官方作品页 ↗": "Kyoto Animation — Official works ↗", "Bangumi 番组计划 — 作品资料与参考评分 ↗": "Bangumi — Work information and ratings ↗",
      "作品清单、公开年份与制作人员依据京都动画官方作品页整理；海报、角色资料与评分参考 Bangumi 番组计划。评分统计口径截至 2026 年 10 月，为社区参考值，非官方或实时数据。若有疏漏欢迎指正。": "The catalogue, release years and staff follow Kyoto Animation's official works pages. Posters, character information and ratings reference Bangumi. Ratings are community reference values as of October 2026, not official or live data. Corrections are welcome.",
      "首屏轮播使用《紫罗兰永恒花园》官方场景壁纸（来自 ": "The hero carousel uses official Violet Evergarden scenery (from the ", "作品官网": "official website",
      "），版权归京都动画所有；关于区《うじには物語がある》动画视觉图（宇治市 × 京都动画，经 ": "). Rights belong to Kyoto Animation. The studio section uses artwork from Uji ni wa Monogatari ga Aru (Uji City × Kyoto Animation, via ",
      "AniList 公开资料": "AniList public information", "引用），版权归各权利人所有。作品海报来自各作品官方页面 / Bangumi，角色画像来自 AniList / Bangumi，版权归京都动画及各权利人所有。": "). Rights belong to their respective holders. Work posters come from official pages / Bangumi; character portraits come from AniList / Bangumi.",
      "本页不使用自行绘制或 AI 生成的角色图、海报或风景插画；所有图片已内嵌，离线打开也可正常显示。": "No self-drawn or AI-generated characters, posters or scenery are used. All images are embedded locally and available offline.",
      "© 2026 京都动画非官方概念页 · 本页仅用于学习与作品展示。Kyoto Animation and all related titles, characters, and marks are trademarks of their respective owners. 非官方粉丝作品，无商业用途。": "© 2026 Unofficial Kyoto Animation concept archive · For study and showcase only. Kyoto Animation and all related titles, characters, and marks are trademarks of their respective owners. Non-commercial fan project.",
      "动画纪念日": "Animation anniversary", "关闭动画纪念日": "Dismiss anniversary", "再去看一眼": "Revisit", "上一个纪念日": "Previous anniversary", "下一个纪念日": "Next anniversary",
      "关闭作品详情": "Close work details", "关闭角色介绍": "Close character details", "关闭台词卡": "Close quote card",
      "CHARACTER / 人物": "CHARACTER", "登场作品": "Appearances", "Bangumi 角色资料 ↗": "Bangumi character profile ↗", "制作台词卡": "Create quote card", "复制角色链接": "Copy character link",
      "角色画像：AniList / Bangumi · 版权归原权利人": "Portrait: AniList / Bangumi · Rights belong to the original holders",
      "QUOTE CARD / 台词卡": "QUOTE CARD", "台词卡预览": "Quote card preview", "台词": "Quote", "输入一句台词…": "Write a quote…",
      "可在上方修改台词，保存为 PNG 分享。": "Edit the quote above and save it as a PNG to share.", "输入一句台词后即可保存。": "Enter a quote to save your card.", "暂未收录这位角色的台词，可以写一句你喜欢的台词。": "No quote is archived for this character yet—add one you love.", "当前环境无法导出图片，请部署后重试。": "Image export is unavailable here. Please try again on the deployed site.",
      "保存图片": "Save image", "复制文字": "Copy text", "已复制": "Copied", "复制失败": "Copy failed", "链接已复制": "Link copied",
      "想看": "Plan to watch", "在看": "Watching", "看过": "Watched", "我的进度": "My progress", "观看进度标记": "Watch progress",
      "再点一次可取消 · 仅保存在这台设备上": "Select again to clear · Stored only on this device",
      "发行 / 放送": "Release / Broadcast", "话数 / 片长": "Episodes / Runtime", "原作": "Original work", "导演 / 监督": "Director", "编剧 / 系列构成": "Series composition", "制作公司": "Studio", "音乐": "Music",
      "Archive / 作品档案": "Archive", "作品信息": "Work information", "制作": "Production", "主题歌": "Theme songs", "Synopsis / 故事": "Synopsis", "Characters / 主要人物": "Main characters",
      "Series / 同系列作品": "Same series", "Related / 相关作品": "Related works", "Locations / 取景地": "Locations",
      "同监督或同编剧的其他作品，点击可直接切换。": "Other works by the same director or writer. Select one to open it.",
      "原型取景地整理自公开巡礼资料，非官方认定；点击可在地图中查看。": "Real-world inspirations compiled from public pilgrimage guides; not officially designated. Select a location to view it on a map.",
      "同监督": "Same director", "同编剧": "Same writer", "可选": "Optional", "总集篇": "Recap", "前传": "Prequel", "衍生": "Spin-off", "观看顺序 / WATCH ORDER": "WATCH ORDER", " · 横向滑动": " · Scroll horizontally",
      "Bangumi 作品页 ↗": "Bangumi work page ↗", "官方作品页 ↗": "Official work page ↗", "复制作品链接": "Copy work link", "人物资料仍在整理中。": "Character notes are still being prepared.",
      "OVA 动画": "OVA", "网络短篇": "Web short", "TV": "TV", "话": "episodes",
      "书信": "Letters", "京都": "Kyoto", "催泪": "Emotional", "原创": "Original", "友情": "Friendship", "喜剧": "Comedy", "奇幻": "Fantasy", "家庭": "Family", "小说改": "Novel adaptation", "恋爱": "Romance", "成长": "Coming of age", "战斗": "Action", "推理": "Mystery", "搞笑": "Comedy", "日常": "Slice of life", "校园": "School", "治愈": "Healing", "游戏改": "Game adaptation", "漫画改": "Manga adaptation", "电波": "Absurdist", "百合": "Yuri", "科幻": "Sci-fi", "群像": "Ensemble", "轻改": "Light novel adaptation", "运动": "Sports", "青春": "Youth",
      "宇治桥": "Uji Bridge", "宇治川河川敷": "Uji River riverbank", "大吉山展望台": "Daikichiyama Observatory", "宇治神社": "Uji Shrine", "出町桝形商店街": "Demachi Masugata Shopping Street", "鸭川三角洲": "Kamo River Delta", "丰乡小学旧校舍": "Former Toyosato Elementary School", "大本钟与威斯敏斯特": "Big Ben & Westminster", "伦敦眼": "London Eye", "西宫北口站": "Nishinomiya-Kitaguchi Station", "夙川": "Shukugawa River", "浦富海岸": "Uradome Coast", "岩美町街区": "Iwami Town", "高山市古街": "Takayama Old Town", "宫川沿岸": "Miyagawa River", "大垣市街区": "Ogaki City", "鹫宫神社": "Washinomiya Shrine"
    },
    ja: {
      "跳到主要内容": "本文へ移動", "主导航": "メインナビゲーション", "移动端主导航": "モバイルナビゲーション",
      "京都动画概念页，返回顶部": "京都アニメーションのコンセプトアーカイブ。ページ上部へ戻る", "写下你想分享的一句台词。": "共有したい台詞を書いてください。",
      "京都动画为宇治市制作的动画短片《うじには物語がある》中的宇治街景": "京都アニメーションが宇治市のために制作した短編アニメ『うじには物語がある』の宇治の街並み",
      "SCENE / ヴァイオレット・エヴァーガーデン — © KYOTO ANIMATION": "SCENE / ヴァイオレット・エヴァーガーデン — © KYOTO ANIMATION", "京都アニメーション": "京都アニメーション",
      "京都・宇治 / UJI, KYOTO": "京都・宇治", "うじには物語がある — SHORT ANIME": "うじには物語がある — SHORT ANIME",
      "作品": "作品", "系列": "シリーズ", "人物": "人物", "年表": "年表", "关于": "スタジオ",
      "显示偏好": "表示設定", "界面语言": "表示言語", "打开导航菜单": "メニューを開く", "关闭导航菜单": "メニューを閉じる",
      "Menu / 京都动画": "Menu / 京都アニメーション", "62 部动画、115 位人物、14 个系列，一份关于京都动画的非官方档案。": "62作品、115人の登場人物、14シリーズ。京都アニメーションの非公式アーカイブ。",
      "京都动画": "京都アニメーション", "把日常，": "いつもの日常を、", "画成永远。": "永遠に描く。",
      "京都动画的 62 部作品、115 位人物与 14 个系列，都收在这一页。从熟悉的一部看起，或者让随机替你翻开第一页。": "京都アニメーションの62作品、115人の登場人物、14シリーズをこのページに。懐かしい一作から、あるいは偶然に最初の一ページを開いてみてください。",
      "翻开档案": "アーカイブを開く", "随便看看": "おまかせで開く", "京都动画全作品档案": "京都アニメーション全作品アーカイブ",
      "1981 年创立于京都，1985 年正式成立公司。四十余年，工作室始终留在宇治——河川、坡道、校舍与餐桌，一一被收进画里。": "1981年に京都で創業し、1985年に法人設立。四十余年、スタジオは宇治にあり続けてきました。川、坂道、校舎、食卓。そのすべてが、丁寧に絵の中へ収められてきました。",
      "62 部作品": "62作品", "TV 动画": "TVアニメ", "剧场版": "劇場版", "115 位人物": "115人の人物",
      "档案关键词": "アーカイブのキーワード", "京都府宇治市 · 非官方粉丝概念页": "京都府宇治市 · 非公式ファンコンセプト", "慢慢往下翻": "ゆっくり下へ",
      "宇治，一切开始的地方。": "宇治、すべての始まり。", "四十余年，未曾离开。": "四十余年、ここにあり続ける。",
      "档案之外，也想记下那些细微的光。": "アーカイブの外側にある、小さな光も記録したい。",
      "京都动画始于 1981 年。它没有搬去东京，也没有搬往别处——四十余年，始终留在京都南边的宇治。": "京都アニメーションは1981年に始まりました。東京へ移ることも、ほかの地へ移ることもなく、四十余年、京都の南・宇治にあり続けています。",
      "最初只是替别的公司上色、画中间帧。作画、背景、演出，这些手艺是一门一门攒下来的，攒了很多年。": "最初はほかの会社の彩色や動画を手伝っていました。作画、背景、演出。その技術はひとつずつ、長い年月をかけて積み上げられてきました。",
      "后来，镜头愿意停在很小的地方：一双鞋走上坡道，一只手放下茶杯，一个人抬头看云。这些画面未必推动故事，却让看的人一直记得。": "やがてカメラは、小さな場面に留まるようになりました。坂道を上る靴、湯呑みを置く手、雲を見上げる人。物語を進めなくても、その一コマは見る人の心に残ります。",
      "SOS 团在教室里闹，轻音部在放学后喝茶，北宇治的乐声从河堤上传来，薇尔莉特替人写下说不出口的话。人与人之间总隔着一点什么——年龄、误解，或者沉默。故事要讲的，往往是他们怎样走近。": "教室で騒ぐSOS団、放課後にお茶をする軽音部、土手に響く北宇治の音色、言えない言葉を代筆するヴァイオレット。人と人の間には、年齢や誤解、沈黙がある。物語が描くのは、彼らがどう近づくかということです。",
      "2019 年的那场火，带走了很多人。花束与信从世界各地寄到宇治。今天，工作室仍在原处，继续画那些细小的动作与停顿。": "2019年の火災で、多くの人が逝きました。世界中から宇治へ花と手紙が届けられました。今もスタジオは同じ場所で、小さな動きと間を描き続けています。",
      "工作室基本数据": "スタジオ基本データ", "创业于京都": "京都で創業", "法人设立": "法人設立", "京都府宇治市 · 本社": "京都府宇治市 · 本社", "全作品档案": "収録作品数",
      "成立年份、法人设立与所在地依据 ": "創業年・法人設立・所在地は", "京都动画官方公司概要": "京都アニメーション公式会社概要",
      "；“62”为本页收录的官方已公开动画数量（截至 2025 年），完整清单仍以京都动画官方作品页为准。": "に基づきます。「62」は2025年時点でこのページに収録された公開作品数です。完全な一覧は公式作品ページをご確認ください。",
      "六十二种日常。": "六十二の日常。", "62 部官方公开作品，按年份由新到旧排列，也可按评分排序；每页数量可在列表底部调整。": "公開された62作品を新しい順に掲載。評価順への並び替えや、ページごとの表示数の変更もできます。",
      "按作品类型筛选": "作品種別で絞り込み", "全部": "すべて", "短篇": "短編", "搜索作品、人物或关键词": "作品・人物・キーワードを検索",
      "搜索作品、人物、导演或年份…": "作品・人物・監督・年で検索…", "进度": "視聴記録", "按观看进度筛选": "視聴状況で絞り込み",
      "想看": "見たい", "在看": "視聴中", "看过": "見た", "排序 / SORT": "並び順", "作品排序": "作品の並び順",
      "发行年份": "公開年", "评分": "評価", "按发行年份排序，默认新→旧": "公開年順（初期設定は新しい順）", "按评分排序，默认高→低": "評価順（初期設定は高い順）",
      "降序": "降順", "升序": "昇順", "切换为升序": "昇順に切り替える", "切换为降序": "降順に切り替える",
      "当前降序，点击切换为升序": "現在は降順。昇順に切り替える", "当前升序，点击切换为降序": "現在は昇順。降順に切り替える",
      "没有找到对应的作品。": "作品が見つかりませんでした。", "换个关键词试试，或清除筛选后重新翻翻。": "別のキーワードを試すか、絞り込みを解除してください。", "清除筛选与搜索": "絞り込みと検索を解除",
      "作品分页": "作品ページネーション", "每页": "表示数", "每页显示作品数量": "1ページの作品数", "部": "作品", "上一页": "前のページ", "下一页": "次のページ",
      "评分来自 ": "評価は", "，保留一位小数，统计截至 2026 年 10 月，仅供社区参考。作品清单以京都动画官方作品页为准；2026 年后的新作请查阅 ": "より。小数点第一位まで、2026年10月時点のコミュニティ参考値です。作品一覧は公式ページに準じ、2026年以降の新作は", "官方页面": "公式ページ", "。海报与人物画像版权归各权利人所有。": "をご覧ください。ポスターと人物画像の著作権は各権利者に帰属します。",
      "故事未完，依次展开。": "物語はまだ、続いていく。",
      " 个系列、": "シリーズ・", " 部作品，按剧情与发行顺序整理；总集篇、前传与衍生作标为可选。": "作品を物語と公開順に整理。総集編・前日譚・スピンオフは任意としています。",
      "系列列表": "シリーズ一覧", "观看顺序按剧情连贯性推荐整理，并非官方顺序。": "視聴順は物語のつながりをもとにしたおすすめで、公式の順序ではありません。",
      "Character Index / 人物图鉴": "Character Index / 人物図鑑", "每一个名字，": "ひとつひとつの名前を、", "都还记得。": "覚えている。",
      "从 62 部作品里收下的 ": "62作品から", " 位主要人物，来自 62 部作品。按作品筛选，或直接搜索名字。": "人の主な登場人物を収録。作品で絞り込み、名前で検索できます。",
      "搜索人物或作品": "人物・作品を検索", "搜索人物、作品…": "人物・作品を検索…", "全部作品": "すべての作品", "按作品筛选角色": "作品で人物を絞り込み",
      "没有找到这位人物。": "人物が見つかりませんでした。", "换个名字试试，或把作品筛选切回“全部作品”。": "別の名前を試すか、作品絞り込みを「すべての作品」に戻してください。", "清除筛选": "絞り込みを解除",
      "角色分页": "人物ページネーション", "每页显示角色数量": "1ページの人物数", "位": "人", "上一页角色": "前の人物ページ", "下一页角色": "次の人物ページ",
      "人物范围为 Bangumi 标注的“主角”，同一角色跨季、剧场版重复出现时只计一次。画像来自 AniList / Bangumi，资料参考 Bangumi，版权归原权利人。": "Bangumiで「メインキャラクター」とされた人物を対象とし、シーズンや劇場版をまたぐ同一人物は一度だけ収録。画像はAniList / Bangumi、資料はBangumiを参照しています。著作権は各権利者に帰属します。",
      "一路走来的刻度。": "歩んできた道の記憶。", "不是完整年谱，只记下一些重要的节点。": "完全な年表ではなく、覚えておきたい節目だけを記しています。",
      "SCROLL HORIZONTALLY / 横向浏览": "横にスクロール", "京都动画代表作品年表，可横向滚动浏览": "京都アニメーション代表作品年表。横にスクロールして閲覧",
      "年表条目为本站按公开资料整理的代表性节点；作品播出与上映年份以日本首播／首映为准。": "年表は公開資料をもとにした代表的な節目です。放送・公開年は日本での初放送・初公開に準じます。",
      "返回页面顶部": "ページ上部へ戻る", "把日常，画成永远。": "いつもの日常を、永遠に描く。",
      "本站为非官方网站，仅用于学习与作品展示。": "当サイトは非公式で、学習と作品紹介のみを目的としています。", "页面为粉丝概念设计，与京都动画官方无隶属、合作或授权关系。": "ファンによるコンセプトデザインで、京都アニメーションとの所属・提携・許諾関係はありません。",
      "Explore / 探索": "Explore / 探索", "页脚导航": "フッターナビゲーション", "Sources / 资料": "Sources / 資料", "Credits / 影像说明": "Credits / 画像クレジット",
      "京都动画 — 官方作品页 ↗": "京都アニメーション — 公式作品ページ ↗", "Bangumi 番组计划 — 作品资料与参考评分 ↗": "Bangumi — 作品資料と参考評価 ↗",
      "作品清单、公开年份与制作人员依据京都动画官方作品页整理；海报、角色资料与评分参考 Bangumi 番组计划。评分统计口径截至 2026 年 10 月，为社区参考值，非官方或实时数据。若有疏漏欢迎指正。": "作品一覧・公開年・制作スタッフは公式作品ページに基づき、ポスター・人物資料・評価はBangumiを参照しています。評価は2026年10月時点のコミュニティ参考値で、公式またはリアルタイムの数値ではありません。",
      "首屏轮播使用《紫罗兰永恒花园》官方场景壁纸（来自 ": "ヒーローには『ヴァイオレット・エヴァーガーデン』公式背景画像を使用（", "作品官网": "作品公式サイト",
      "），版权归京都动画所有；关于区《うじには物語がある》动画视觉图（宇治市 × 京都动画，经 ": "より）。著作権は京都アニメーションに帰属します。スタジオ紹介には『うじには物語がある』のビジュアル（宇治市 × 京都アニメーション、", "AniList 公开资料": "AniList公開資料", "引用），版权归各权利人所有。作品海报来自各作品官方页面 / Bangumi，角色画像来自 AniList / Bangumi，版权归京都动画及各权利人所有。": "より引用）を使用しています。作品ポスターは公式ページ / Bangumi、人物画像はAniList / Bangumiより。著作権は各権利者に帰属します。",
      "本页不使用自行绘制或 AI 生成的角色图、海报或风景插画；所有图片已内嵌，离线打开也可正常显示。": "自作またはAI生成の人物・ポスター・風景画像は使用していません。画像はすべてローカルに保存され、オフラインでも表示できます。",
      "© 2026 京都动画非官方概念页 · 本页仅用于学习与作品展示。Kyoto Animation and all related titles, characters, and marks are trademarks of their respective owners. 非官方粉丝作品，无商业用途。": "© 2026 京都アニメーション非公式コンセプトページ · 学習と作品紹介のみを目的とします。Kyoto Animation and all related titles, characters, and marks are trademarks of their respective owners. 非公式・非営利のファンプロジェクトです。",
      "动画纪念日": "アニメ記念日", "关闭动画纪念日": "記念日カードを閉じる", "再去看一眼": "もう一度見る", "上一个纪念日": "前の記念日", "下一个纪念日": "次の記念日",
      "关闭作品详情": "作品詳細を閉じる", "关闭角色介绍": "人物紹介を閉じる", "关闭台词卡": "台詞カードを閉じる",
      "CHARACTER / 人物": "CHARACTER / 人物", "登场作品": "登場作品", "Bangumi 角色资料 ↗": "Bangumi人物資料 ↗", "制作台词卡": "台詞カードを作る", "复制角色链接": "人物リンクをコピー",
      "角色画像：AniList / Bangumi · 版权归原权利人": "人物画像：AniList / Bangumi · 著作権は各権利者に帰属",
      "QUOTE CARD / 台词卡": "QUOTE CARD / 台詞カード", "台词卡预览": "台詞カードのプレビュー", "台词": "台詞", "输入一句台词…": "台詞を入力…",
      "可在上方修改台词，保存为 PNG 分享。": "上の台詞を編集し、PNGとして保存・共有できます。", "输入一句台词后即可保存。": "台詞を入力すると保存できます。", "暂未收录这位角色的台词，可以写一句你喜欢的台词。": "この人物の台詞は未収録です。お気に入りの一句を入力してください。", "当前环境无法导出图片，请部署后重试。": "この環境では画像を書き出せません。公開ページでお試しください。",
      "保存图片": "画像を保存", "复制文字": "テキストをコピー", "已复制": "コピーしました", "复制失败": "コピーできませんでした", "链接已复制": "リンクをコピーしました",
      "我的进度": "視聴記録", "观看进度标记": "視聴状況の記録", "再点一次可取消 · 仅保存在这台设备上": "もう一度押すと解除 · この端末にのみ保存",
      "发行 / 放送": "公開 / 放送", "话数 / 片长": "話数 / 上映時間", "原作": "原作", "导演 / 监督": "監督", "编剧 / 系列构成": "シリーズ構成", "制作公司": "制作会社", "音乐": "音楽",
      "Archive / 作品档案": "Archive / 作品データ", "作品信息": "作品情報", "制作": "制作", "主题歌": "主題歌", "Synopsis / 故事": "Synopsis / あらすじ", "Characters / 主要人物": "Characters / 主な登場人物",
      "Series / 同系列作品": "Series / 同じシリーズ", "Related / 相关作品": "Related / 関連作品", "Locations / 取景地": "Locations / ロケ地",
      "同监督或同编剧的其他作品，点击可直接切换。": "同じ監督・シリーズ構成によるほかの作品。クリックで開けます。",
      "原型取景地整理自公开巡礼资料，非官方认定；点击可在地图中查看。": "公開されている聖地巡礼資料をもとにしたモデル地で、公式認定ではありません。クリックすると地図で確認できます。",
      "同监督": "同監督", "同编剧": "同シリーズ構成", "可选": "任意", "总集篇": "総集編", "前传": "前日譚", "衍生": "スピンオフ", "观看顺序 / WATCH ORDER": "視聴順 / WATCH ORDER", " · 横向滑动": " · 横にスクロール",
      "Bangumi 作品页 ↗": "Bangumi作品ページ ↗", "官方作品页 ↗": "公式作品ページ ↗", "复制作品链接": "作品リンクをコピー", "人物资料仍在整理中。": "人物資料は準備中です。",
      "OVA 动画": "OVA", "网络短篇": "Web短編", "TV": "TV", "话": "話",
      "书信": "手紙", "京都": "京都", "催泪": "感動", "原创": "オリジナル", "友情": "友情", "喜剧": "コメディ", "奇幻": "ファンタジー", "家庭": "家族", "小说改": "小説原作", "恋爱": "恋愛", "成长": "成長", "战斗": "バトル", "推理": "ミステリー", "搞笑": "コメディ", "日常": "日常", "校园": "学園", "治愈": "癒やし", "游戏改": "ゲーム原作", "漫画改": "漫画原作", "电波": "不条理", "百合": "百合", "科幻": "SF", "群像": "群像劇", "轻改": "ラノベ原作", "运动": "スポーツ", "青春": "青春", "音乐": "音楽",
      "宇治桥": "宇治橋", "宇治川河川敷": "宇治川河川敷", "大吉山展望台": "大吉山展望台", "宇治神社": "宇治神社", "出町桝形商店街": "出町桝形商店街", "鸭川三角洲": "鴨川デルタ", "丰乡小学旧校舍": "豊郷小学校旧校舎", "大本钟与威斯敏斯特": "ビッグ・ベンとウェストミンスター", "伦敦眼": "ロンドン・アイ", "西宫北口站": "西宮北口駅", "夙川": "夙川", "浦富海岸": "浦富海岸", "岩美町街区": "岩美町の町並み", "高山市古街": "高山市の古い町並み", "宫川沿岸": "宮川沿岸", "大垣市街区": "大垣市の街並み", "鹫宫神社": "鷲宮神社"
    }
  };

  const WORK_TITLE_EN = {
    city: "CITY THE ANIMATION", maidragon03: "Miss Kobayashi's Dragon Maid: A Lonely Dragon Wants to Be Loved", eupho06: "Sound! Euphonium 3",
    eupho05: "Sound! Euphonium: Ensemble Contest", tsurune03: "Tsurune: The Linking Shot", tsurune02: "Tsurune: The First Shot",
    freeFinal02: "Free! –the Final Stroke– Part 2", freeFinal01: "Free! –the Final Stroke– Part 1", maidragonS: "Miss Kobayashi's Dragon Maid S",
    violetM: "Violet Evergarden: The Movie", baja2: "Baja's Studio: Baja and the Sea", violetG: "Violet Evergarden: Eternity and the Auto Memory Doll",
    freeRW: "Free! Road to the World – the Dream", euphoniumCF: "Sound! Euphonium: Our Promise: A Brand New Day", tsurune: "Tsurune",
    freeDF: "Free! Dive to the Future", liz: "Liz and the Blue Bird", VioletEvergarden: "Violet Evergarden",
    chuniTOM: "Love, Chunibyo & Other Delusions! Take On Me", freeTYM: "Free! Take Your Marks", baja: "Baja's Studio",
    euphoniumTM: "Sound! Euphonium: May the Melody Reach You!", freeTMy: "Free! Timeless Medley – The Promise", freeTMk: "Free! Timeless Medley – The Bond",
    maidragon: "Miss Kobayashi's Dragon Maid", euphonium2: "Sound! Euphonium 2", koeM: "A Silent Voice",
    euphoniumM: "Sound! Euphonium: Welcome to the Kitauji High School Concert Band", phantom: "Myriad Colors Phantom World",
    highspeed: "High Speed! Free! Starting Days", euphonium: "Sound! Euphonium", kyokaiMovie: "Beyond the Boundary: I'll Be Here",
    amaburi: "Amagi Brilliant Park", freeES: "Free! Eternal Summer", tamakoMovie: "Tamako Love Story",
    chuni02: "Love, Chunibyo & Other Delusions! -Heart Throb-", kyokai: "Beyond the Boundary", chuniMovie: "Love, Chunibyo & Other Delusions! Rikka Version",
    free: "Free!", tamako: "Tamako Market", chuni: "Love, Chunibyo & Other Delusions!", hyouka: "Hyouka",
    "k-onMovie": "K-On! The Movie", nichijou: "Nichijou – My Ordinary Life", "k-on02": "K-On!!",
    haruhiDMovie: "The Disappearance of Haruhi Suzumiya", muntoMovie: "Munto: The Last Battle of Heaven and Earth",
    haruhiM02: "The Melancholy of Haruhi Suzumiya (2009)", "k-on": "K-On!", haruhiHaruhichan: "The Melancholy of Haruhi-chan Suzumiya",
    haruhiChuruyasan: "Nyoron Churuya-san", muntoTV: "The World Reflected in the Eyes of a Girl Looking Up at the Sky",
    clannadAS: "CLANNAD ~After Story~", clannad: "CLANNAD", luckystar: "Lucky Star", kanon: "Kanon",
    haruhiM: "The Melancholy of Haruhi Suzumiya", fullmetalTSR: "Full Metal Panic! The Second Raid", munto02: "MUNTO: Beyond the Walls of Time",
    air: "AIR", fullmetalFumoffu: "Full Metal Panic? Fumoffu", munto: "MUNTO"
  };
  const SERIES_EN = {
    tsurune: "Tsurune", violet: "Violet Evergarden", maidragon: "Miss Kobayashi's Dragon Maid", baja: "Baja's Studio", eupho: "Sound! Euphonium",
    free: "Free!", tamako: "Tamako Market", kyokai: "Beyond the Boundary", chuni: "Love, Chunibyo & Other Delusions!", "k-on": "K-On!",
    clannad: "CLANNAD", haruhi: "Haruhi Suzumiya", munto: "MUNTO", fmp: "Full Metal Panic!"
  };

  const CONTENT = window.CONTENT_TEXT_I18N || { en: {}, ja: {} };
  const workByTitle = new Map();
  const characterJa = new Map();
  const characterEn = new Map(Object.entries(window.CHARACTER_NAME_EN || {}));
  const seriesByTitle = new Map();
  works.forEach((work) => workByTitle.set(work.title, work));
  works.forEach((work) => (work.characters || []).forEach((character) => {
    if (character.cn && character.jp) characterJa.set(character.cn, character.jp);
  }));
  SERIES.forEach((series) => seriesByTitle.set(series.title, series));

  function localizeWorkTitle(title, lang = currentLang, quoteJa = false) {
    const work = workByTitle.get(title);
    if (!work || lang === "zh") return title;
    const localized = lang === "ja" ? (work.jp || title) : (WORK_TITLE_EN[work.id] || title);
    return quoteJa && lang === "ja" && !localized.includes("『") ? `『${localized}』` : localized;
  }
  function localizeSeriesTitle(title, lang = currentLang) {
    const series = seriesByTitle.get(title);
    if (!series || lang === "zh") return title;
    return lang === "ja" ? (series.jp || title) : (SERIES_EN[series.id] || title);
  }
  function localizeCharacterName(name, lang = currentLang) {
    if (lang === "en") return characterEn.get(name) || name;
    if (lang === "ja") return characterJa.get(name) || name;
    return name;
  }
  function localizeCharacterList(value, lang = currentLang) {
    let result = value;
    characterJa.forEach((jp, cn) => {
      if (result.includes(cn)) result = result.split(cn).join(localizeCharacterName(cn, lang));
    });
    return result;
  }

  function translateCore(value, lang = currentLang) {
    if (lang === "zh" || !value) return value;
    let result = Object.prototype.hasOwnProperty.call(UI[lang], value) ? UI[lang][value] : value;
    if (result === value && Object.prototype.hasOwnProperty.call(CONTENT[lang] || {}, value)) result = CONTENT[lang][value];
    if (workByTitle.has(result)) return localizeWorkTitle(result, lang);
    if (seriesByTitle.has(result)) return localizeSeriesTitle(result, lang);
    if (characterJa.has(result)) return localizeCharacterName(result, lang);

    let match;
    match = result.match(/^(\d+) 部作品$/); if (match) return lang === "en" ? `${match[1]} works` : `${match[1]}作品`;
    match = result.match(/^(\d+) 位人物$/); if (match) return lang === "en" ? `${match[1]} characters` : `${match[1]}人の人物`;
    match = result.match(/^(\d+) 话$/); if (match) return lang === "en" ? `${match[1]} episodes` : `全${match[1]}話`;
    match = result.match(/^(\d+) 部 · 横向滑动$/); if (match) return lang === "en" ? `${match[1]} works · Scroll horizontally` : `${match[1]}作品 · 横にスクロール`;
    match = result.match(/^(\d+) 部$/); if (match) return lang === "en" ? `${match[1]} works` : `${match[1]}作品`;
    match = result.match(/^(\d+) 部 · (\d{4}(?:–\d{4})?)$/); if (match) return lang === "en" ? `${match[1]} works · ${match[2]}` : `${match[1]}作品 · ${match[2]}`;
    match = result.match(/^第 (\d+) 页$/); if (match) return lang === "en" ? `Page ${match[1]}` : `${match[1]}ページ`;
    match = result.match(/^角色第 (\d+) 页$/); if (match) return lang === "en" ? `Characters page ${match[1]}` : `人物 ${match[1]}ページ`;
    match = result.match(/^ \/ (\d+) 页 · 共 $/); if (match) return lang === "en" ? ` / ${match[1]} · ` : ` / ${match[1]}ページ · 全`;
    if (result === "第 ") return lang === "en" ? "Page " : "";
    if (result === " 部") return lang === "en" ? " works" : "作品";
    if (result === " 部作品") return lang === "en" ? " works" : "作品";
    if (result === " 位") return lang === "en" ? " characters" : "人";
    if (result === " 位人物") return lang === "en" ? " characters" : "人";
    match = result.match(/^当前显示 (\d+) 部作品，共 (\d+) 部$/); if (match) return lang === "en" ? `Showing ${match[1]} of ${match[2]} works` : `${match[2]}作品中 ${match[1]}作品を表示`;
    match = result.match(/^(\d{4}年\d{1,2}月\d{1,2}日)\s*[—–]\s*(\d{4}年\d{1,2}月\d{1,2}日)$/);
    if (match) return `${translateCore(match[1], lang)} — ${translateCore(match[2], lang)}`;
    match = result.match(/^(\d{4})年(\d{1,2})月(\d{1,2})日$/); if (match) {
      if (lang === "ja") return `${Number(match[1])}年${Number(match[2])}月${Number(match[3])}日`;
      const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
      return `${months[Number(match[2]) - 1]} ${Number(match[3])}, ${match[1]}`;
    }
    match = result.match(/^(\d+)\s*分钟$/); if (match) return lang === "en" ? `${match[1]} min` : `${match[1]}分`;
    match = result.match(/^(\d{4}) · (.+)$/); if (match && workByTitle.has(match[2])) return `${match[1]} · ${localizeWorkTitle(match[2], lang)}`;
    match = result.match(/^主要人物 · (\d+) 人$/); if (match) return lang === "en" ? `Main characters · ${match[1]}` : `主な登場人物 · ${match[1]}人`;
    match = result.match(/^主要人物共 (\d+) 人：(.+)$/); if (match) return (lang === "en" ? `${match[1]} main characters: ` : `主な登場人物 ${match[1]}人：`) + localizeCharacterList(match[2], lang);
    match = result.match(/^主要人物：(.+)$/); if (match) return (lang === "en" ? "Main characters: " : "主な登場人物：") + localizeCharacterList(match[1], lang);
    match = result.match(/^我的进度：(.+)$/); if (match) return (lang === "en" ? "My progress: " : "視聴記録：") + translateCore(match[1], lang);
    match = result.match(/^打开《(.+)》作品详情$/); if (match) return lang === "en" ? `Open ${localizeWorkTitle(match[1], lang)}` : `${localizeWorkTitle(match[1], lang, true)}の作品詳細を開く`;
    match = result.match(/^打开《(.+)》详情$/); if (match) return lang === "en" ? `Open ${localizeWorkTitle(match[1], lang)}` : `${localizeWorkTitle(match[1], lang, true)}の詳細を開く`;
    match = result.match(/^查看《(.+)》的作品详情与人物$/); if (match) return lang === "en" ? `View ${localizeWorkTitle(match[1], lang)} details and characters` : `${localizeWorkTitle(match[1], lang, true)}の詳細と人物を見る`;
    match = result.match(/^查看《(.+)》的动画详情$/); if (match) return lang === "en" ? `View ${localizeWorkTitle(match[1], lang)} details` : `${localizeWorkTitle(match[1], lang, true)}の作品詳細を見る`;
    match = result.match(/^查看(.+)的角色介绍$/); if (match) return (lang === "en" ? "View character: " : "") + localizeCharacterName(match[1], lang) + (lang === "ja" ? "の人物紹介を見る" : "");
    match = result.match(/^(.+)，来自《(.+)》的角色画像$/); if (match) return lang === "en" ? `${localizeCharacterName(match[1], lang)}, character artwork from ${localizeWorkTitle(match[2], lang)}` : `${localizeCharacterName(match[1], lang)}、${localizeWorkTitle(match[2], lang, true)}の人物画像`;
    match = result.match(/^(.+)的角色画像$/); if (match) return lang === "en" ? `${localizeCharacterName(match[1], lang)} character artwork` : `${localizeCharacterName(match[1], lang)}の人物画像`;
    match = result.match(/^《(.+)》作品海报，来自公开资料$/); if (match) return lang === "en" ? `${localizeWorkTitle(match[1], lang)} poster, from public material` : `${localizeWorkTitle(match[1], lang, true)}のポスター（公開資料より）`;
    match = result.match(/^(.+)观看顺序$/); if (match) return (lang === "en" ? `${localizeSeriesTitle(match[1], lang)} watch order` : `${localizeSeriesTitle(match[1], lang)}の視聴順`);
    match = result.match(/^「(.+)」系列的其他作品，点击可直接切换。$/); if (match) return lang === "en" ? `Other works in ${localizeSeriesTitle(match[1], lang)}. Select one to open it.` : `「${localizeSeriesTitle(match[1], lang)}」シリーズのほかの作品。クリックで開けます。`;
    match = result.match(/^(\d+) 月 (\d+) 日 · (首播|上映|公开)纪念日$/); if (match) {
      if (lang === "ja") return `${match[1]}月${match[2]}日 · ${match[3] === "首播" ? "初放送" : match[3] === "上映" ? "初公開" : "公開"}記念日`;
      return `${Number(match[1])}/${Number(match[2])} · ${match[3] === "首播" ? "Broadcast" : match[3] === "上映" ? "Release" : "Debut"} anniversary`;
    }
    match = result.match(/^(\d{4}) 年的今天，它第一次与观众见面。到今天，已经 (\d+) 年了。$/); if (match) return lang === "en" ? `It first met audiences on this day in ${match[1]}—${match[2]} years ago today.` : `${match[1]}年の今日、初めて観客と出会いました。今日で${match[2]}年です。`;
    match = result.match(/^统计 (.+) · 参考$/); if (match) return lang === "en" ? `As of ${match[1]} · Reference` : `${match[1]}時点 · 参考値`;
    match = result.match(/^统计 (.+) · 暂无公开评分$/); if (match) return lang === "en" ? `As of ${match[1]} · No public rating` : `${match[1]}時点 · 公開評価なし`;
    match = result.match(/^(.+) 暂无公开评分$/); if (match) return lang === "en" ? `${match[1]}: no public rating` : `${match[1]} 公開評価なし`;
    match = result.match(/^(.+) 参考评分 (.+) \/ 10，统计时间 (.+)$/); if (match) return lang === "en" ? `${match[1]} reference rating ${match[2]} / 10, as of ${match[3]}` : `${match[1]} 参考評価 ${match[2]} / 10、${match[3]}時点`;
    match = result.match(/^评分平台：(.+) · 统计时间：(.+) · 参考值，非官方实时评分。$/); if (match) return lang === "en" ? `Ratings: ${match[1]} · As of ${match[2]} · Community reference, not official or live.` : `評価：${match[1]} · ${match[2]}時点 · コミュニティ参考値で、公式・リアルタイムの評価ではありません。`;
    if (result === "作品海报来自各作品公开资料 / Bangumi，角色画像来自 AniList / Bangumi，版权归原权利人所有。") return lang === "en" ? "Posters come from public work material / Bangumi; character portraits from AniList / Bangumi. Rights belong to their respective holders." : "作品ポスターは公開資料 / Bangumi、人物画像はAniList / Bangumiより。著作権は各権利者に帰属します。";

    const preview = result.match(/^(.+?)( …)?$/);
    if (preview) {
      const names = preview[1].split(" · ");
      if (names.length > 1 && names.every((name) => characterJa.has(name))) return names.map((name) => localizeCharacterName(name, lang)).join(" · ") + (preview[2] || "");
    }
    const uiList = result.split(" / ");
    if (uiList.length > 1 && uiList.every((part) => Object.prototype.hasOwnProperty.call(UI[lang], part))) {
      return uiList.map((part) => UI[lang][part]).join(" / ");
    }
    const workList = result.split(" / ");
    if (workList.length > 1 && workList.every((title) => workByTitle.has(title))) return workList.map((title) => localizeWorkTitle(title, lang)).join(" / ");

    result = result.replace(/《([^》]+)》/g, (whole, title) => {
      if (workByTitle.has(title)) return lang === "ja" ? localizeWorkTitle(title, lang, true) : localizeWorkTitle(title, lang);
      return whole;
    });
    return result;
  }

  function translateValue(value) {
    if (!value || !value.trim()) return value;
    /* Text split by inline elements often relies on leading/trailing spaces. */
    const direct = translateCore(value);
    if (direct !== value) return direct;
    const trimmed = value.trim();
    return value.replace(trimmed, translateCore(trimmed));
  }

  const textOriginal = new WeakMap();
  const textApplied = new WeakMap();
  const attrOriginal = new WeakMap();
  const attrApplied = new WeakMap();
  const ATTRS = ["placeholder", "title", "aria-label", "alt"];
  const WORK_TITLE_NODES = ".work-card__title, #modalTitle";
  const TIMELINE_TAGS_JA = {
    "KYOTO, UJI": "京都・宇治",
    "HARUHI SUZUMIYA": "涼宮ハルヒ",
    "CLANNAD / AFTER STORY": "CLANNAD 〜AFTER STORY〜",
    "K-ON!": "けいおん！",
    "THE DISAPPEARANCE": "涼宮ハルヒの消失",
    "NICHIJOU / K-ON!": "日常 / けいおん！",
    "HYOUKA": "氷菓",
    "FREE!": "Free!",
    "TAMAKO LOVE STORY": "たまこラブストーリー",
    "SOUND! EUPHONIUM": "響け！ユーフォニアム",
    "A SILENT VOICE": "聲の形",
    "DRAGON MAID": "小林さんちのメイドラゴン",
    "VIOLET / LIZ": "ヴァイオレット / リズ",
    "VIOLET EVERGARDEN": "ヴァイオレット・エヴァーガーデン",
    "SOUND! EUPHONIUM 3": "響け！ユーフォニアム３",
    "CITY / DRAGON MAID": "CITY / メイドラゴン"
  };
  const EXCLUDED = "script, style, canvas, select#languageSelect, [data-no-i18n], .brand, .section-watermark, .footer-watermark, .hero-title-en, .hero-card__jp, .hero-card__en, .nav-en, .m-en, .work-card__jp, .spotlight__jp, .series-detail__jp, .atlas-card__jp, .character-modal__jp, .modal-char__jp, .modal-hero__title .jp";
  const ATTR_EXCLUDED = "script, style, canvas, [data-no-i18n]";

  function processText(node, fromObserver = false) {
    const value = node.nodeValue;
    /* An intentionally untranslated/omitted fragment may be empty; keep it restorable. */
    if ((!value || !value.trim()) && !textOriginal.has(node)) return;
    const parent = node.parentElement;
    if (!parent || parent.closest(EXCLUDED)) return;
    if (fromObserver && textApplied.has(node) && textApplied.get(node) === value) return;
    if (fromObserver && textOriginal.has(node) && textApplied.get(node) !== value) textOriginal.set(node, value);
    if (!textOriginal.has(node)) textOriginal.set(node, value);
    const original = textOriginal.get(node);
    const isWorkTitle = parent.matches(WORK_TITLE_NODES) && workByTitle.has(original);
    const timelineTag = parent.matches(".timeline-tag") && currentLang === "ja" ? TIMELINE_TAGS_JA[original] : "";
    const next = currentLang === "zh" ? original : timelineTag || (isWorkTitle ? localizeWorkTitle(original) : translateValue(original));
    if (value !== next) node.nodeValue = next;
    textApplied.set(node, next);
  }

  function processAttribute(element, attr, fromObserver = false) {
    if (element.closest(ATTR_EXCLUDED)) return;
    const value = element.getAttribute(attr);
    if (!value || !value.trim()) return;
    if (!attrOriginal.has(element)) attrOriginal.set(element, new Map());
    if (!attrApplied.has(element)) attrApplied.set(element, new Map());
    const originals = attrOriginal.get(element);
    const applied = attrApplied.get(element);
    if (fromObserver && applied.get(attr) === value) return;
    if (fromObserver && originals.has(attr) && applied.get(attr) !== value) originals.set(attr, value);
    if (!originals.has(attr)) originals.set(attr, value);
    const original = originals.get(attr);
    const next = currentLang === "zh" ? original : translateValue(original);
    if (value !== next) element.setAttribute(attr, next);
    applied.set(attr, next);
  }

  function processTree(root, fromObserver = false) {
    if (root.nodeType === Node.TEXT_NODE) {
      processText(root, fromObserver);
      return;
    }
    if (root.nodeType !== Node.ELEMENT_NODE && root !== document.body) return;
    const scope = root.nodeType === Node.ELEMENT_NODE ? root : document.body;
    if (scope.nodeType === Node.ELEMENT_NODE) ATTRS.forEach((attr) => processAttribute(scope, attr, fromObserver));
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((node) => processText(node, fromObserver));
    scope.querySelectorAll("*").forEach((element) => ATTRS.forEach((attr) => processAttribute(element, attr, fromObserver)));
  }

  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.type === "characterData") processText(mutation.target, true);
      else if (mutation.type === "attributes") processAttribute(mutation.target, mutation.attributeName, true);
      else mutation.addedNodes.forEach((node) => processTree(node, true));
    });
  });

  const PAGE_META = {
    zh: { title: "京都动画 · 把日常，画成永远", description: "一份关于京都动画的非官方档案：62 部作品、115 位人物、14 个系列与观看顺序，支持筛选、搜索与深链接。", lang: "zh-CN" },
    en: { title: "Kyoto Animation · Everyday life, made eternal", description: "An unofficial Kyoto Animation archive: 62 works, 115 characters and 14 series with watch orders, filters, search and deep links.", lang: "en" },
    ja: { title: "京都アニメーション · いつもの日常を、永遠に描く", description: "京都アニメーションの非公式アーカイブ。62作品、115人の人物、14シリーズと視聴順を収録。検索・絞り込み・共有リンクに対応。", lang: "ja" }
  };

  function applyLanguage(lang) {
    currentLang = supportedLanguages.includes(lang) ? lang : "zh";
    observer.disconnect();
    document.documentElement.lang = PAGE_META[currentLang].lang;
    document.documentElement.dataset.lang = currentLang;
    document.title = PAGE_META[currentLang].title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", PAGE_META[currentLang].description);
    processTree(document.body, false);
    const select = document.getElementById("languageSelect");
    if (select) select.value = currentLang;
    observer.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
    try { window.localStorage.setItem(LANG_KEY, currentLang); } catch { /* Keep the in-memory choice. */ }
    updateThemeControl();
    if (typeof quoteOpen !== "undefined" && quoteOpen && typeof updateQuoteCard === "function") updateQuoteCard();
  }

  const themeToggle = document.getElementById("themeToggle");
  function currentTheme() {
    return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
  }
  function updateThemeControl() {
    if (!themeToggle) return;
    const dark = currentTheme() === "dark";
    const labels = currentLang === "en"
      ? (dark ? "Switch to light mode" : "Switch to dark mode")
      : currentLang === "ja"
        ? (dark ? "ライトモードに切り替える" : "ダークモードに切り替える")
        : (dark ? "切换至浅色模式" : "切换至深色模式");
    themeToggle.setAttribute("aria-label", labels);
    themeToggle.setAttribute("title", labels);
    themeToggle.setAttribute("aria-pressed", String(dark));
  }
  function applyTheme(theme, persist = true) {
    const dark = theme === "dark";
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    document.documentElement.style.colorScheme = dark ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", dark ? "#20272d" : "#f3eee4");
    if (persist) {
      try { window.localStorage.setItem(THEME_KEY, dark ? "dark" : "light"); } catch { /* Keep the in-memory choice. */ }
    }
    updateThemeControl();
  }

  document.getElementById("languageSelect")?.addEventListener("change", (event) => applyLanguage(event.target.value));
  themeToggle?.addEventListener("click", () => applyTheme(currentTheme() === "dark" ? "light" : "dark"));

  let initialTheme = "light";
  try {
    const saved = window.localStorage.getItem(THEME_KEY);
    if (saved === "dark" || saved === "light") initialTheme = saved;
  } catch { /* Keep the original light theme. */ }
  applyTheme(initialTheme, false);
  applyLanguage(currentLang);
  window.SitePreferences = {
    setLanguage: applyLanguage,
    setTheme: applyTheme,
    translate: (value) => translateCore(value),
    localizeCharacter: (character) => localizeCharacterName(character?.cn || character?.jp || ""),
    localizeWork: (work) => localizeWorkTitle(work?.title || ""),
    get language() { return currentLang; },
    get theme() { return currentTheme(); }
  };
})();
