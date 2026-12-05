// ==========================================
// 1. ドラムパーツ定義（GM MIDI配列基準）
// ==========================================
const DRUM_PARTS = [
  // 上段（シンバル・タム系）
  { id: 'crash',     name: 'クラッシュ',     en: 'Crash Cymbal',  midi: [49, 57], key: 'R', role: '曲の頭やサビの入りで強調するシンバル' },
  { id: 'tom_high',  name: 'ハイタム',       en: 'High Tom',      midi: [48, 50], key: 'T', role: 'フィルイン（おかず）で使う高音タム' },
  { id: 'tom_mid',   name: 'ロータム',       en: 'Mid Tom',       midi: [45, 47], key: 'Y', role: 'フィルインで使う中音タム' },
  { id: 'ride',      name: 'ライド',         en: 'Ride Cymbal',   midi: [51, 59], key: 'U', role: 'サビやジャズで刻む大型シンバル' },

  // 中段（ハイハット・フロアタム・パーカッション）
  { id: 'hh_open',   name: 'OPEN HH',     en: 'Open Hi-Hat',   midi: [46],     key: 'F', role: '「チー」と余韻を残すハイハット（裏拍など）' },
  { id: 'tom_low',   name: 'フロア',     en: 'Floor Tom',     midi: [41, 43], key: 'G', role: '重厚な低音タム。ジャングルビートにも使用' },
  { id: 'clap',      name: 'クラップ', en: 'Hand Clap',     midi: [39],     key: 'H', role: '四つ打ちやトラップでスネアに重ねる手拍子音' },
  { id: 'cowbell',   name: 'ベル',  en: 'Cowbell / Bell',midi: [56, 53], key: 'J', role: 'ラテンやアクセントで使う金属パーカッション' },

  // 下段（リズムの核：キック・スネア・クローズHH・リム）
  { id: 'kick',      name: 'キック',     en: 'Kick / BD',     midi: [35, 36], key: 'V', role: '低音の土台。「ドン」と心臓の鼓動を作る' },
  { id: 'snare',     name: 'スネア',   en: 'Snare / SD',    midi: [38, 40], key: 'B', role: 'リズムの要。「タン」と2・4拍目のバックビートを作る' },
  { id: 'hh_closed', name: 'CLOSE HH',     en: 'Closed Hi-Hat', midi: [42, 44], key: 'N', role: '「チッ」と歯切れよくビートを細かく刻む' },
  { id: 'rim',       name: 'リム',   en: 'Side Stick',    midi: [37],     key: 'M', role: '縁を叩く「カッ」という音。ボサノバやバラードの主役' }
];

const MIDI_TO_PART = {};
const KEY_TO_PART = {};
DRUM_PARTS.forEach(part => {
  part.midi.forEach(note => { MIDI_TO_PART[note] = part.id; });
  KEY_TO_PART[part.key.toLowerCase()] = part.id;
});

// ==========================================
// 2. リズムパターン網羅データ（16ステップ = 1小節）
// ステップ番号: 0=1拍目頭, 4=2拍目頭, 8=3拍目頭, 12=4拍目頭
// ==========================================
const PATTERNS = [
  {
    id: '2beat',
    name: '2ビート（カントリー / パンク基礎）',
    desc: '1拍目にバスドラム、2拍目にスネアが交互に来る最もシンプルな縦ノリリズム（倍速パンクの原型）。',
    tracks: {
      hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
      snare:     [4, 12],
      kick:      [0, 8]
    }
  },
  {
    id: '4onfloor',
    name: '四つ打ち（ダンス / ハウス / EDM）',
    desc: '1・2・3・4拍すべての頭にバスドラムが入るリズム。裏拍（2,6,10,14）のオープンHHが疾走感を生みます。',
    tracks: {
      hh_open:   [2, 6, 10, 14],
      hh_closed: [0, 4, 8, 12],
      snare:     [4, 12],
      clap:      [4, 12],
      kick:      [0, 4, 8, 12]
    }
  },
  {
    id: '8beat',
    name: '8ビート（ロック / ポップス基本）',
    desc: 'ハイハットが8分音符（2マスごと）を刻み、1・3拍目にキック、2・4拍目にスネアが入る王道パターン。',
    tracks: {
      hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
      snare:     [4, 12],
      kick:      [0, 8, 10]
    }
  },
  {
    id: '16beat',
    name: '16ビート（ファンク / R&B / J-POP）',
    desc: 'ハイハットを16分音符（全マス）で細かく刻み、キックがシンコペーション（裏拍食い）するグルーヴィーなビート。',
    tracks: {
      hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
      hh_open:   [14],
      snare:     [4, 12],
      kick:      [0, 3, 7, 10]
    }
  },
  {
    id: 'bossanova',
    name: 'ボサノバ（Bossa Nova）',
    desc: 'スネアの代わりにリムショット（クラーベのリズム）を使い、キックは「ドン・ドドン・ドン」と反復します。',
    tracks: {
      hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
      rim:       [0, 3, 6, 10, 12],
      kick:      [0, 3, 4, 7, 8, 11, 12, 15]
    }
  },
  {
    id: 'trap',
    name: 'トラップ（Trap / 現代ヒップホップ）',
    desc: '3拍目（ステップ8）にスネア（ハーフタイム感）を置き、ハイハットの高速連打（ロール）と重厚なキックを組み合わせます。',
    tracks: {
      hh_closed: [0, 2, 4, 6, 7, 8, 9, 10, 12, 13, 14, 15],
      snare:     [8],
      clap:      [8],
      kick:      [0, 6, 11, 14]
    }
  },
  {
    id: 'shuffle',
    name: 'シャッフル / 3連ハネ系（ブルース / ロックンロール）',
    desc: '1拍を3つに分けた「タッカ・タッカ」と跳ねるリズム（16ステップ近似表現）。',
    tracks: {
      ride:      [0, 3, 4, 7, 8, 11, 12, 15],
      snare:     [4, 12],
      kick:      [0, 8]
    }
  },
  {
    id: 'reggaeton',
    name: 'レゲトン / デンボウ（ラテンポップス）',
    desc: '四つ打ちのキックに対し、スネアが「チ・トン・チ・トン」と独特の位置（3, 6, 11, 14）に入る中毒性の高いビート。',
    tracks: {
      hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
      snare:     [3, 6, 11, 14],
      kick:      [0, 4, 8, 12]
    }
  }
];


// 追加ジャンル別パターン集
PATTERNS.push(
  {
    id: "rock_basic_alt",
    name: "ロック：基本バックビート",
    desc: "8分ハイハットと2・4拍目のスネア。キックの配置違いを覚える基礎形。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 6, 8, 10]
    }
  },
  {
    id: "rock_drive",
    name: "ロック：ドライビング",
    desc: "8分の刻みに連続キックを加えた前進感の強いロック。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 2, 6, 8, 10, 14]
    }
  },
  {
    id: "rock_16hat",
    name: "ロック：16分ハイハット",
    desc: "バックビートを保ちながらハイハットを16分で刻む練習。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [4, 12],
        kick: [0, 7, 8, 10]
    }
  },
  {
    id: "rock_openhat",
    name: "ロック：オープンハット",
    desc: "4拍目裏のオープンハットで次の小節へ勢いを作る。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12],
        hh_open: [14],
        snare: [4, 12],
        kick: [0, 8, 10]
    }
  },
  {
    id: "rock_tom",
    name: "ロック：タムグルーヴ",
    desc: "ハイハットの代わりにタムを使う重いリズム。",
    tracks: {
        tom_high: [0, 4, 8, 12],
        tom_mid: [2, 6, 10, 14],
        snare: [4, 12],
        kick: [0, 8]
    }
  },
  {
    id: "pop_clean",
    name: "ポップ：クリーン8ビート",
    desc: "歌に合わせやすいシンプルなポップスの基本。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 7, 8, 10]
    }
  },
  {
    id: "pop_push",
    name: "ポップ：プッシュキック",
    desc: "3拍目裏のキックで4拍目へ押し出すポップパターン。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 8, 10, 15]
    }
  },
  {
    id: "pop_clap",
    name: "ポップ：クラップレイヤー",
    desc: "スネアとクラップを重ねた明るいバックビート。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        clap: [4, 12],
        kick: [0, 7, 8, 10]
    }
  },
  {
    id: "ballad",
    name: "バラード：ゆったり8ビート",
    desc: "余白を残したキックとリムで静かな曲を支える。",
    tracks: {
        hh_closed: [0, 4, 8, 12],
        rim: [4, 12],
        kick: [0, 8, 10]
    }
  },
  {
    id: "power_ballad",
    name: "パワーバラード",
    desc: "大きなスネアとクラッシュを使う壮大なバラード。",
    tracks: {
        crash: [0],
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 2, 8, 10, 14]
    }
  },
  {
    id: "funk_basic",
    name: "ファンク：基本16ビート",
    desc: "16分ハットとシンコペーションするキックの基礎。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [4, 12],
        kick: [0, 3, 7, 10, 14]
    }
  },
  {
    id: "funk_sync",
    name: "ファンク：シンコペーション",
    desc: "裏拍のキックとゴースト位置のスネアで跳ねる。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [3, 4, 11, 12],
        kick: [0, 6, 9, 14]
    }
  },
  {
    id: "funk_open",
    name: "ファンク：オープンハット",
    desc: "短いオープンハットをアクセントにした16ビート。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15],
        hh_open: [7, 14],
        snare: [4, 12],
        kick: [0, 3, 8, 11]
    }
  },
  {
    id: "funk_cowbell",
    name: "ファンク：カウベル",
    desc: "カウベルの反復と16分ハットを合わせる協調練習。",
    tracks: {
        cowbell: [0, 3, 6, 8, 11, 14],
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 7, 10]
    }
  },
  {
    id: "soul",
    name: "ソウル：レイドバック",
    desc: "少ないキックと8分ハットで後ろに重心を置く。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 10]
    }
  },
  {
    id: "neo_soul",
    name: "ネオソウル",
    desc: "細かいハットとずれたキックで柔らかいグルーヴを作る。",
    tracks: {
        hh_closed: [0, 1, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15],
        snare: [4, 12],
        kick: [0, 5, 9, 11, 15]
    }
  },
  {
    id: "rnb_slow",
    name: "R&B：スロージャム",
    desc: "ハーフタイム気味のスネアと間を活かすキック。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [8],
        clap: [8],
        kick: [0, 6, 11, 14]
    }
  },
  {
    id: "rnb_modern",
    name: "R&B：モダン16",
    desc: "16分ハットと控えめなキックを組み合わせる。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [8],
        kick: [0, 3, 10, 15]
    }
  },
  {
    id: "boom_bap",
    name: "ヒップホップ：ブーンバップ",
    desc: "2・4拍目のスネアと跳ねるキックの定番。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 6, 10]
    }
  },
  {
    id: "boom_bap_busy",
    name: "ヒップホップ：ブーンバップ変形",
    desc: "キックを増やした忙しいブーンバップ。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12, 15],
        kick: [0, 3, 6, 10, 14]
    }
  },
  {
    id: "lofi",
    name: "ローファイ：レイドバック",
    desc: "疎らなハットとキックで落ち着いた隙間を作る。",
    tracks: {
        hh_closed: [0, 3, 6, 9, 12, 15],
        snare: [4, 12],
        kick: [0, 10]
    }
  },
  {
    id: "oldschool",
    name: "ヒップホップ：オールドスクール",
    desc: "素直な8分ハットと強いバックビート。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        clap: [4, 12],
        kick: [0, 7, 8, 14]
    }
  },
  {
    id: "trap_dark",
    name: "トラップ：ダーク",
    desc: "少ないキックとハーフタイムスネアで空間を作る。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [8],
        kick: [0, 10]
    }
  },
  {
    id: "trap_roll",
    name: "トラップ：ハットロール",
    desc: "終盤に密集するハットでロール感を練習。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 13, 14, 15],
        snare: [8],
        kick: [0, 7, 10]
    }
  },
  {
    id: "trap_triplet",
    name: "トラップ：3連風",
    desc: "3+3+2のハット配置で3連系の錯覚を作る。",
    tracks: {
        hh_closed: [0, 3, 6, 8, 11, 14],
        snare: [8],
        kick: [0, 6, 11, 14]
    }
  },
  {
    id: "drill_uk",
    name: "UKドリル",
    desc: "移動感のあるキックとハーフタイムスネア。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [8],
        kick: [0, 3, 6, 11, 14]
    }
  },
  {
    id: "drill_sparse",
    name: "ドリル：スペース",
    desc: "キックを減らし、ハットとスネアの間を強調する。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14, 15],
        snare: [8],
        kick: [0, 7, 13]
    }
  },
  {
    id: "jersey",
    name: "ジャージークラブ",
    desc: "細かく反復するキックで跳ねるクラブリズム。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        clap: [4, 12],
        kick: [0, 3, 6, 8, 11, 14]
    }
  },
  {
    id: "phonk",
    name: "フォンク",
    desc: "カウベルとハーフタイムスネアを組み合わせる。",
    tracks: {
        cowbell: [0, 3, 6, 10, 13],
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [8],
        kick: [0, 7, 11, 14]
    }
  },
  {
    id: "house_classic",
    name: "ハウス：クラシック",
    desc: "四つ打ちキック、2・4拍のクラップ、裏拍ハット。",
    tracks: {
        hh_open: [2, 6, 10, 14],
        clap: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "deep_house",
    name: "ディープハウス",
    desc: "四つ打ちに控えめなクローズハットを加える。",
    tracks: {
        hh_closed: [2, 6, 10, 14],
        snare: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "tech_house",
    name: "テックハウス",
    desc: "四つ打ちと16分パーカッションの反復。",
    tracks: {
        hh_closed: [2, 6, 10, 14],
        clap: [4, 12],
        cowbell: [3, 7, 11, 15],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "techno",
    name: "テクノ：ストレート",
    desc: "四つ打ち、裏拍オープンハット、一定のライド。",
    tracks: {
        ride: [0, 2, 4, 6, 8, 10, 12, 14],
        hh_open: [2, 6, 10, 14],
        clap: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "minimal_techno",
    name: "ミニマルテクノ",
    desc: "音数を絞った機械的な四つ打ち。",
    tracks: {
        hh_closed: [2, 6, 10, 14],
        rim: [3, 11],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "electro",
    name: "エレクトロ",
    desc: "スネアのバックビートとシンコペーションキック。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [4, 12],
        kick: [0, 3, 8, 10, 15]
    }
  },
  {
    id: "disco",
    name: "ディスコ",
    desc: "四つ打ちと裏拍オープンハットを明るく刻む。",
    tracks: {
        hh_closed: [0, 4, 8, 12],
        hh_open: [2, 6, 10, 14],
        snare: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "nu_disco",
    name: "ニューディスコ",
    desc: "四つ打ちに16分ハットとクラップを加える。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        clap: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "synthwave",
    name: "シンセウェーブ",
    desc: "四つ打ちとゲート感のあるスネア、裏拍ハット。",
    tracks: {
        hh_open: [2, 6, 10, 14],
        snare: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "edm_build",
    name: "EDM：ビルドアップ",
    desc: "16分スネアが増えていくような密度を1小節で表現。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 8, 10, 12, 13, 14, 15],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "edm_drop",
    name: "EDM：ドロップ",
    desc: "クラッシュ、四つ打ち、クラップを重ねた強いパターン。",
    tracks: {
        crash: [0],
        hh_open: [2, 6, 10, 14],
        clap: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "trance",
    name: "トランス",
    desc: "四つ打ちと裏拍ベース感を強調するハット。",
    tracks: {
        hh_closed: [0, 4, 8, 12],
        hh_open: [2, 6, 10, 14],
        clap: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "hardstyle",
    name: "ハードスタイル",
    desc: "全拍キックと細かなクラップアクセント。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        clap: [4, 6, 12, 14],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "breakbeat",
    name: "ブレイクビーツ",
    desc: "直線的でないキックと2・4拍スネアのブレイク。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [4, 12],
        kick: [0, 3, 7, 10, 14]
    }
  },
  {
    id: "dnb_two_step",
    name: "ドラムンベース：2ステップ",
    desc: "1・3拍周辺のキックと2・4拍スネアの高速定番。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [4, 12],
        kick: [0, 6, 10]
    }
  },
  {
    id: "dnb_roller",
    name: "ドラムンベース：ローラー",
    desc: "連続ハットと追加スネアで流れる高速グルーヴ。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [4, 12, 14],
        kick: [0, 6, 10, 15]
    }
  },
  {
    id: "jungle",
    name: "ジャングル",
    desc: "複雑なキックとスネアの分断でブレイク感を作る。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        snare: [4, 7, 12, 14],
        kick: [0, 3, 6, 10, 15]
    }
  },
  {
    id: "dubstep",
    name: "ダブステップ：ハーフタイム",
    desc: "3拍目スネアと疎らなキックの重いハーフタイム。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [8],
        kick: [0, 6, 13]
    }
  },
  {
    id: "garage_2step",
    name: "UKガラージ：2ステップ",
    desc: "四つ打ちからキックを抜き、跳ねるリムを加える。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [3, 11, 15],
        snare: [4, 12],
        kick: [0, 7, 10]
    }
  },
  {
    id: "grime",
    name: "グライム",
    desc: "ハーフタイムスネアと角張ったキック配置。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [8],
        kick: [0, 3, 11, 14]
    }
  },
  {
    id: "samba",
    name: "サンバ",
    desc: "連続したキックとリムで推進するブラジル系リズム。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [3, 6, 10, 13],
        kick: [0, 3, 4, 7, 8, 11, 12, 15]
    }
  },
  {
    id: "baião",
    name: "バイアォン",
    desc: "低音の反復と裏拍アクセントを持つブラジル系パターン。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [4, 12],
        kick: [0, 3, 8, 11]
    }
  },
  {
    id: "mambo",
    name: "マンボ",
    desc: "カウベルとクラーベ風リムを組み合わせる。",
    tracks: {
        cowbell: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [0, 3, 6, 10, 12],
        kick: [0, 8]
    }
  },
  {
    id: "salsa",
    name: "サルサ",
    desc: "クラーベとカウベルの交差を覚えるラテン練習。",
    tracks: {
        cowbell: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [0, 3, 6, 10, 12],
        kick: [0, 7, 8, 15]
    }
  },
  {
    id: "cha_cha",
    name: "チャチャチャ",
    desc: "一定のカウベルと後半の細かなキックが特徴。",
    tracks: {
        cowbell: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [4, 12],
        kick: [0, 8, 10, 11]
    }
  },
  {
    id: "rumba",
    name: "ルンバ：クラーベ",
    desc: "3-2クラーベ風のリム配置を中心にしたパターン。",
    tracks: {
        rim: [0, 3, 6, 10, 12],
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        kick: [0, 8]
    }
  },
  {
    id: "afrobeat",
    name: "アフロビーツ",
    desc: "3+3+2のキックとリムの会話を作る。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        rim: [4, 11, 14],
        kick: [0, 3, 6, 8, 11, 14]
    }
  },
  {
    id: "amapiano",
    name: "アマピアノ",
    desc: "四つ打ちを崩したキックとクラップ、細かなハット。",
    tracks: {
        hh_closed: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15],
        clap: [4, 12],
        kick: [0, 6, 8, 11, 14]
    }
  },
  {
    id: "dancehall",
    name: "ダンスホール",
    desc: "間を空けたキックとスネアで強い裏拍を作る。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [3, 10],
        kick: [0, 7, 12]
    }
  },
  {
    id: "soca",
    name: "ソカ",
    desc: "四つ打ちと細かなスネアで高速の祝祭感を作る。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [3, 6, 11, 14],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "calypso",
    name: "カリプソ",
    desc: "カウベルと裏拍スネアを組み合わせる軽快なパターン。",
    tracks: {
        cowbell: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [3, 6, 11, 14],
        kick: [0, 8, 12]
    }
  },
  {
    id: "reggae_one_drop",
    name: "レゲエ：ワンドロップ",
    desc: "3拍目にキックとリムを重ね、他を空ける。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [8],
        kick: [8]
    }
  },
  {
    id: "reggae_steppers",
    name: "レゲエ：ステッパーズ",
    desc: "四つ打ちキックと3拍目リムの組み合わせ。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [8],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "reggae_rockers",
    name: "レゲエ：ロッカーズ",
    desc: "1・3拍のキックと3拍目リムで揺れを作る。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [8],
        kick: [0, 8]
    }
  },
  {
    id: "jazz_ride",
    name: "ジャズ：ライド基本",
    desc: "ライドと2・4拍ハイハットを16ステップで近似。",
    tracks: {
        ride: [0, 3, 4, 7, 8, 11, 12, 15],
        hh_closed: [4, 12],
        kick: [0, 8]
    }
  },
  {
    id: "jazz_comp",
    name: "ジャズ：コンピング",
    desc: "ライドの流れにスネアとキックの会話を加える。",
    tracks: {
        ride: [0, 3, 4, 7, 8, 11, 12, 15],
        snare: [6, 13],
        kick: [0, 10]
    }
  },
  {
    id: "swing_bigband",
    name: "ビッグバンド：スイング",
    desc: "ライド、強いバックビート、キックで大きく刻む。",
    tracks: {
        ride: [0, 3, 4, 7, 8, 11, 12, 15],
        snare: [4, 12],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "jazz_waltz_approx",
    name: "ジャズワルツ風",
    desc: "16ステップ内で3拍子のアクセント感を近似する練習。",
    tracks: {
        ride: [0, 5, 10, 15],
        hh_closed: [5, 15],
        kick: [0, 10]
    }
  },
  {
    id: "bossa_light",
    name: "ボサノバ：ライト",
    desc: "リムのクラーベと控えめなキックを合わせる。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        rim: [0, 3, 6, 10, 12],
        kick: [0, 7, 8, 15]
    }
  },
  {
    id: "punk_fast",
    name: "パンク：高速8ビート",
    desc: "連続キックと強いスネアで疾走する。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 2, 6, 8, 10, 14]
    }
  },
  {
    id: "punk_dbeat",
    name: "パンク：Dビート",
    desc: "キックとスネアが交差する攻撃的なパターン。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [2, 6, 10, 14],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "metal_double",
    name: "メタル：ダブルキック風",
    desc: "16分キックの連打をフィンガードラムで練習。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
    }
  },
  {
    id: "metal_gallop",
    name: "メタル：ギャロップ",
    desc: "長短短の反復をキックで表現する。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [4, 12],
        kick: [0, 2, 3, 4, 6, 7, 8, 10, 11, 12, 14, 15]
    }
  },
  {
    id: "metal_half",
    name: "メタル：ハーフタイム",
    desc: "重い3拍目スネアと連続キックを組み合わせる。",
    tracks: {
        ride: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [8],
        kick: [0, 2, 3, 6, 10, 11, 14]
    }
  },
  {
    id: "country_train",
    name: "カントリー：トレインビート",
    desc: "細かいスネアと交互のキックで列車のように進む。",
    tracks: {
        hh_closed: [0, 2, 4, 6, 8, 10, 12, 14],
        snare: [1, 3, 5, 7, 9, 11, 13, 15],
        kick: [0, 4, 8, 12]
    }
  },
  {
    id: "country_shuffle",
    name: "カントリー：シャッフル風",
    desc: "ライドの跳ねとシンプルなバックビート。",
    tracks: {
        ride: [0, 3, 4, 7, 8, 11, 12, 15],
        snare: [4, 12],
        kick: [0, 8]
    }
  }
);

// ==========================================
// 3. Web Audio API ドラム音源シンセサイザー
// ==========================================
class DrumSynth {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  play(partId, velocity = 1.0) {
    this.init();
    const now = this.ctx.currentTime;

    switch (partId) {
      case 'kick':      this.triggerKick(now, velocity); break;
      case 'snare':     this.triggerSnare(now, velocity); break;
      case 'hh_closed': this.triggerHiHat(now, 0.06, velocity * 0.7); break;
      case 'hh_open':   this.triggerHiHat(now, 0.35, velocity * 0.75); break;
      case 'rim':       this.triggerRim(now, velocity); break;
      case 'clap':      this.triggerClap(now, velocity); break;
      case 'tom_high':  this.triggerTom(now, 210, velocity); break;
      case 'tom_mid':   this.triggerTom(now, 150, velocity); break;
      case 'tom_low':   this.triggerTom(now, 100, velocity); break;
      case 'crash':     this.triggerCymbal(now, 0.9, 320, velocity * 0.8); break;
      case 'ride':      this.triggerCymbal(now, 0.6, 520, velocity * 0.7); break;
      case 'cowbell':   this.triggerCowbell(now, velocity); break;
    }
  }

  triggerKick(time, vel) {
    // Body: keep enough upper bass for phone speakers while retaining the low thump.
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(170, time);
    osc.frequency.exponentialRampToValueAtTime(52, time + 0.09);
    gain.gain.setValueAtTime(Math.max(0.001, vel * 1.18), time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.34);
    osc.connect(gain);gain.connect(this.ctx.destination);osc.start(time);osc.stop(time + 0.35);

    // Beater click: makes Kick audible on small speakers for both players.
    const click = this.ctx.createOscillator();
    const clickGain = this.ctx.createGain();
    click.type = 'triangle';
    click.frequency.setValueAtTime(980, time);
    click.frequency.exponentialRampToValueAtTime(180, time + 0.035);
    clickGain.gain.setValueAtTime(Math.max(0.001, vel * 0.22), time);
    clickGain.gain.exponentialRampToValueAtTime(0.001, time + 0.055);
    click.connect(clickGain);clickGain.connect(this.ctx.destination);click.start(time);click.stop(time + 0.06);
  }

  triggerSnare(time, vel) {
    // 胴鳴り
    const osc = this.ctx.createOscillator();
    const oscGain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, time);
    osc.frequency.exponentialRampToValueAtTime(85, time + 0.1);
    oscGain.gain.setValueAtTime(vel * 0.6, time);
    oscGain.gain.exponentialRampToValueAtTime(0.01, time + 0.15);
    osc.connect(oscGain);
    oscGain.connect(this.ctx.destination);
    osc.start(time);
    osc.stop(time + 0.16);

    // スナッピー（ノイズ）
    this.triggerNoise(time, 0.22, 1200, 'highpass', vel * 0.85);
  }

  triggerHiHat(time, duration, vel) {
    this.triggerNoise(time, duration, 7000, 'highpass', vel);
  }

  triggerCymbal(time, duration, freq, vel) {
    this.triggerNoise(time, duration, 4500, 'bandpass', vel);
  }

  triggerRim(time, vel) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(480, time);
    osc.frequency.exponentialRampToValueAtTime(220, time + 0.04);
    gain.gain.setValueAtTime(vel * 0.85, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.06);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(time);
    osc.stop(time + 0.07);
  }

  triggerClap(time, vel) {
    [0, 0.012, 0.024].forEach(offset => {
      this.triggerNoise(time + offset, 0.15, 1500, 'bandpass', vel * 0.65);
    });
  }

  triggerTom(time, baseFreq, vel) {
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(baseFreq * 1.4, time);
    osc.frequency.exponentialRampToValueAtTime(baseFreq * 0.6, time + 0.22);
    gain.gain.setValueAtTime(vel * 0.9, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + 0.28);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(time);
    osc.stop(time + 0.3);
  }

  triggerCowbell(time, vel) {
    [540, 800].forEach(freq => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'square';
      osc.frequency.setValueAtTime(freq, time);
      gain.gain.setValueAtTime(vel * 0.25, time);
      gain.gain.exponentialRampToValueAtTime(0.001, time + 0.18);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(time);
      osc.stop(time + 0.19);
    });
  }

  triggerNoise(time, duration, filterFreq, filterType, vel) {
    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, time);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(vel, time);
    gain.gain.exponentialRampToValueAtTime(0.001, time + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);
    noise.start(time);
    noise.stop(time + duration);
  }
}


// ==========================================
// 4. Simultaneous one/two-player game
// ==========================================
const synth = new DrumSynth();
const BASIC_GENRES=['8ビート','16ビート','四つ打ち','ファンク','シャッフル','ボサノバ','トラップ','レゲトン','ロック','R&B','ヒップホップ'];
function classifyBasicGenre(name){return BASIC_GENRES.find(g=>name.includes(g))||'その他';}
PATTERNS.forEach(pattern=>{pattern.element=pattern.element||'basic';pattern.genre=classifyBasicGenre(pattern.name);});
const GAME_ELEMENT_PATTERNS=[
{id:'variation_openhat',name:'バリエーション：オープンHH展開',element:'variation',genre:'8ビート',desc:'基本8ビートの終盤をオープンハイハットで展開。',tracks:{hh_closed:[0,2,4,6,8,10,12],hh_open:[14],snare:[4,12],kick:[0,7,8,10]}},
{id:'variation_ride',name:'バリエーション：ライド移行',element:'variation',genre:'ロック',desc:'ハイハットからライドへ移るセクション変化。',tracks:{ride:[0,2,4,6,8,10,12,14],snare:[4,12],kick:[0,6,8,10]}},
{id:'fill_toms',name:'フィルイン：タム下降',element:'fill',genre:'ロック',desc:'スネアからタムへ移動し、次の頭へ着地する1小節フィル。',tracks:{snare:[0,1,2,3],tom_high:[4,5,6,7],tom_mid:[8,9,10,11],tom_low:[12,13,14],crash:[15]}},
{id:'fill_linear',name:'フィルイン：キック＆スネア',element:'fill',genre:'ファンク',desc:'キックとスネアを交互に配置したリニアフィル。',tracks:{kick:[0,3,6,9,12,15],snare:[1,4,7,10,13],tom_high:[2,5,8,11,14]}},
{id:'ornament_short',name:'オカズ：4拍目アクセント',element:'ornament',genre:'8ビート',desc:'基本グルーヴを保ち、4拍目だけ短い装飾を追加。',tracks:{hh_closed:[0,2,4,6,8,10,12],snare:[4,12,14],tom_high:[15],kick:[0,8,10]}},
{id:'ornament_bell',name:'オカズ：カウベル応答',element:'ornament',genre:'ファンク',desc:'カウベルの短い応答フレーズを加えたグルーヴ。',tracks:{hh_closed:[0,2,4,6,8,10,12,14],cowbell:[3,7,11,15],snare:[4,12],kick:[0,6,10]}},
{id:'intro_count',name:'イントロ：ハイハットカウント',element:'intro',genre:'ロック',desc:'ハイハットのカウントからクラッシュへ入るイントロ。',tracks:{hh_closed:[0,4,8,12],snare:[14],crash:[15],kick:[15]}},
{id:'intro_toms',name:'イントロ：タムビルド',element:'intro',genre:'ロック',desc:'タムを段階的に増やして本編へ導くイントロ。',tracks:{tom_low:[0,4],tom_mid:[6,8,10],tom_high:[12,13,14],crash:[15],kick:[15]}},
{id:'break_space',name:'ブレイク：空間と復帰',element:'break',genre:'ファンク',desc:'前半を休み、後半の合図からグルーヴへ復帰。',tracks:{rim:[8],snare:[12],kick:[12],crash:[15]}},
{id:'break_kick',name:'ブレイク：キックのみ',element:'break',genre:'ヒップホップ',desc:'キックだけで拍を保つブレイク練習。',tracks:{kick:[0,6,10,14]}},
{id:'ghost_funk',name:'ゴーストノート：スネア16分',element:'ghost',genre:'ファンク',desc:'バックビートの間に弱いスネアを配置したファンク。',tracks:{hh_closed:[0,2,4,6,8,10,12,14],snare:[3,4,7,11,12,15],kick:[0,6,9,14]},velocityTypes:{snare:{3:'ghost',7:'ghost',11:'ghost',15:'ghost',4:'accent',12:'accent'}}},
{id:'ghost_rnb',name:'ゴーストノート：R&Bポケット',element:'ghost',genre:'R&B',desc:'疎らなゴーストノートでポケットを作るR&B。',tracks:{hh_closed:[0,2,4,6,8,10,12,14],snare:[3,4,10,12,15],kick:[0,7,10]},velocityTypes:{snare:{3:'ghost',10:'ghost',15:'ghost',4:'accent',12:'accent'}}},
{id:'halftime',name:'ハーフタイム：3拍目バックビート',element:'timefeel',genre:'ヒップホップ',desc:'BPMを保ったままスネアを3拍目へ移し、広い体感を作る。',tracks:{hh_closed:[0,2,4,6,8,10,12,14],snare:[8],kick:[0,6,11]}},
{id:'doubletime',name:'ダブルタイム：高速バックビート',element:'timefeel',genre:'ロック',desc:'BPMを保ったままバックビート密度を倍にする。',tracks:{hh_closed:[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],snare:[2,6,10,14],kick:[0,4,8,12]}}
];
PATTERNS.push(...GAME_ELEMENT_PATTERNS);
let GAME_BARS = 4;
const SOLO_PASS_ACCURACY = 80;
const SOLO_NEAR_ACCURACY = 70;
let TOTAL_STEPS = GAME_BARS * 16;
const JUDGE_POINTS = { perfect: 100, great: 70, good: 40, miss: 0 };
const APP_STATE = Object.freeze({ TITLE:'title', MEMORIZE:'memorize', COUNTDOWN:'countdown', PLAYING:'playing', RESULT:'result', PAUSED:'paused', PRACTICE:'practice', PRACTICE_PAUSED:'practice-paused', STAGE_PREVIEW:'stage-preview' });
const PLAYER_KEYS = {
  p1: ['a','s','d','f','g'],
  p2: ['j','k','l',';','\'']
};
const ALTERNATE_KEYS = { p1:{r:2}, p2:{} };
const KEY_SETTINGS_STORAGE='fingerDrumKeyBindingsV1';
const MIDI_SETTINGS_STORAGE='fingerDrumMidiBindingsV1';
const PLAYER_MIDI_NOTES={p1:[null,null,null,null,null],p2:[null,null,null,null,null]};
function loadMidiSettings(){try{const saved=JSON.parse(localStorage.getItem(MIDI_SETTINGS_STORAGE)||'null');for(const pid of ['p1','p2'])if(Array.isArray(saved?.[pid]))PLAYER_MIDI_NOTES[pid].splice(0,5,...saved[pid].slice(0,5).map(note=>Number.isInteger(note)?note:null));}catch(error){console.warn('MIDI settings load failed',error);}}
function saveMidiSettings(){localStorage.setItem(MIDI_SETTINGS_STORAGE,JSON.stringify({p1:[...PLAYER_MIDI_NOTES.p1],p2:[...PLAYER_MIDI_NOTES.p2]}));}
function resolveMidiPart(pid,note){const index=PLAYER_MIDI_NOTES[pid]?.indexOf(note)??-1;return index>=0?activeParts[index]:(MIDI_TO_PART[note]||null);}
loadMidiSettings();
const DEFAULT_PLAYER_KEYS=Object.freeze({p1:['a','s','d','f','g'],p2:['j','k','l',';','\'']});
const KEY_FUNCTION_DATABASE=Object.freeze([
 {scope:'gameplay',id:'p1-kick',label:'P1 キック',player:'p1',part:'kick',index:0},
 {scope:'gameplay',id:'p1-snare',label:'P1 スネア',player:'p1',part:'snare',index:1},
 {scope:'gameplay',id:'p1-hh-closed',label:'P1 クローズHH',player:'p1',part:'hh_closed',index:2},
 {scope:'gameplay',id:'p1-hh-open',label:'P1 オープンHH',player:'p1',part:'hh_open',index:3},
 {scope:'gameplay',id:'p1-crash',label:'P1 クラッシュ',player:'p1',part:'crash',index:4},
 {scope:'gameplay',id:'p2-kick',label:'P2 キック',player:'p2',part:'kick',index:0},
 {scope:'gameplay',id:'p2-snare',label:'P2 スネア',player:'p2',part:'snare',index:1},
 {scope:'gameplay',id:'p2-hh-closed',label:'P2 クローズHH',player:'p2',part:'hh_closed',index:2},
 {scope:'gameplay',id:'p2-hh-open',label:'P2 オープンHH',player:'p2',part:'hh_open',index:3},
 {scope:'gameplay',id:'p2-crash',label:'P2 クラッシュ',player:'p2',part:'crash',index:4},
 {scope:'global',id:'game-menu',label:'ゲームメニュー',key:'Escape'},
 {scope:'global',id:'confirm',label:'決定・再開・本番開始',key:'Space'},
 {scope:'practice',id:'rhythm-prev',label:'前のリズム',key:'ArrowUp'},
 {scope:'practice',id:'rhythm-next',label:'次のリズム',key:'ArrowDown'},
 {scope:'result',id:'retry',label:'リトライ',key:'r'},
 {scope:'result',id:'replay',label:'リプレイ',key:'e'},
 {scope:'result',id:'preview',label:'プレビュー',key:'p'},
 {scope:'title',id:'level-guide',label:'ガイド',key:'1'},
 {scope:'title',id:'level-challenge',label:'チャレンジ',key:'2'},
 {scope:'title',id:'level-memory',label:'メモリー',key:'3'}
]);
const RESERVED_GAME_KEYS=new Set(['escape',' ','arrowup','arrowdown','arrowleft','arrowright','enter','tab']);
function normalizeBindingKey(key){return key==='Spacebar'?' ':String(key||'').toLowerCase();}
function displayBindingKey(key){return key===' '?'Space':key.length===1?key.toUpperCase():key;}
function loadKeySettings(){
 try{const saved=JSON.parse(localStorage.getItem(KEY_SETTINGS_STORAGE)||'null');if(saved?.p1?.length===5&&saved?.p2?.length===5){PLAYER_KEYS.p1.splice(0,5,...saved.p1.map(normalizeBindingKey));PLAYER_KEYS.p2.splice(0,5,...saved.p2.map(normalizeBindingKey));}}
 catch(error){console.warn('Key settings load failed',error);}
}
function saveKeySettings(){localStorage.setItem(KEY_SETTINGS_STORAGE,JSON.stringify({p1:[...PLAYER_KEYS.p1],p2:[...PLAYER_KEYS.p2]}));}
loadKeySettings();
const TITLE_DRUM_KEY_CODES={
  p1:['KeyQ','KeyW','KeyE','KeyR','KeyT','KeyA','KeyS','KeyD','KeyF','KeyG','KeyZ','KeyX'],
  p2:['KeyY','KeyU','KeyI','KeyP','BracketLeft','BracketRight','KeyH','KeyJ','KeyK','KeyL','Semicolon','Quote']
};
const TITLE_DRUM_KEY_LABELS={
  p1:['Q','W','E','R','T','A','S','D','F','G','Z','X'],
  p2:['Y','U','I','P','[',']','H','J','K','L',';',"'"]
};
const DUPLICATE_HIT_GUARD_MS = 45;
const lastPartInputTime = {p1:new Map(),p2:new Map()};
const PAD_PART_ORDER = [
  // Core five: the normal game deck fills with Crash before optional percussion.
  'kick', 'snare', 'hh_closed', 'hh_open', 'crash',
  'clap', 'rim', 'tom_high', 'tom_mid', 'tom_low',
  'cowbell', 'ride'
];
const MAX_PLAY_PARTS = Math.min(PLAYER_KEYS.p1.length,PLAYER_KEYS.p2.length);
function buildMaxActiveParts(patterns){
  const used=[...new Set(patterns.flatMap(pattern=>Object.keys(pattern.tracks||{})))].sort((a,b)=>PAD_PART_ORDER.indexOf(a)-PAD_PART_ORDER.indexOf(b));
  const filled=[...used];
  for(const partId of PAD_PART_ORDER){if(filled.length>=MAX_PLAY_PARTS)break;if(!filled.includes(partId))filled.push(partId);}
  return filled.slice(0,MAX_PLAY_PARTS);
}
let appState = APP_STATE.TITLE;
let currentPatternIndex = 2;
let bpm = 90;
let activeLearningLevel = 'guide';
let sequenceStartTime = 0;
let phrasePlan=[];
let displayedPhraseBar=-1;
let absoluteStep = 0;
let timerId = null;
let normalEndWatchdog = null;
let normalGameDeadline = 0;
const activePadPointers=new Map();
const padPointerCounts=new Map();
let gameSessionId = 0;
let inputOffsetMs = 0;
let twoPlayerMode = false;
let activeParts = [];
let rollDefinitions = [];
let players = {};
let pauseStartedAt = 0;
let pauseResumeStep = 0;
let pauseCount = 0;
let endlessMode = false;
let endlessSoloRequested = false;
let endlessRound = 1;
let endlessTotalSteps = 0;
let endlessWinner = null;
let endlessFinishing = false;
let duoRallyWarmup = false;
let duoRallyOfficialQueued = false;
let duoRallyWarmupMatch = 1;
let duoRallyRestartTimer = null;
let duoRallyPatternCount = 1;
let skipNextGameCountdown=false;
let resultAutoScrollFrame = null;
let resultAutoScrollPaused = false;
// Runtime state used by Result and Practice launch paths.
// These must be declared before any start button can invoke their handlers.
let gameFinalizing = false;
let soloProgressionActive = false;
let resultNextIndex = null;
let stagePreviewMode=false,stagePreviewBypass=false,stagePracticeStep=0,stagePracticeBar=0,stagePracticeRemaining={p1:new Set(),p2:new Set()};
let resultMenuIndex=1,resultPreviewTimers=[],resultPreviewPlaying=false,resultStaticStep=0,resultStaticRemaining=new Set(),resultInputDevice='keyboard';
let practiceSessionId = 0;
let practiceTimer = null;
let practiceKickPulse=null;
function stopPracticeKickPulse(){clearInterval(practiceKickPulse);practiceKickPulse=null;}
function startPracticeKickPulse(){
 stopPracticeKickPulse();synth.init();if(synth.ctx?.state==='suspended')synth.ctx.resume().catch(()=>{});
 const pulse=()=>{if(appState!==APP_STATE.PRACTICE||!practiceWaitingForFirstHit){stopPracticeKickPulse();return;}playWaitingKick();};
 pulse();practiceKickPulse=setInterval(pulse,60000/bpm);
}

let gameWaitingForFirstHit=false;
let gameFirstHitResolve=null;
let gameFirstHitPulse=null;
function stopGameFirstHitPulse(){clearInterval(gameFirstHitPulse);gameFirstHitPulse=null;}
function playWaitingKick(){
 synth.init();const ctx=synth.ctx;if(!ctx)return;
 const now=ctx.currentTime,osc=ctx.createOscillator(),gain=ctx.createGain();
 osc.type='sine';osc.frequency.setValueAtTime(115,now);osc.frequency.exponentialRampToValueAtTime(48,now+.11);
 gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.48,now+.008);gain.gain.exponentialRampToValueAtTime(.001,now+.24);
 osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+.26);
}
function cancelGameFirstHitWait(){gameWaitingForFirstHit=false;gameFirstHitResolve=null;stopGameFirstHitPulse();}
async function waitForGameFirstHit(session){
 gameWaitingForFirstHit=true;stopGameFirstHitPulse();
 synth.init();if(synth.ctx?.state==='suspended')await synth.ctx.resume();
 const pulse=()=>{if(session!==gameSessionId||!gameWaitingForFirstHit){stopGameFirstHitPulse();return;}playWaitingKick();};
 pulse();gameFirstHitPulse=setInterval(pulse,60000/bpm);
 stepCounter.textContent=`BPM ${bpm}｜いつでも始められます｜パッドを叩くと本番開始`;$('judge-p1').textContent='HIT TO START';if(twoPlayerMode)$('judge-p2').textContent='HIT TO START';
 return new Promise(resolve=>{gameFirstHitResolve=resolve;});
}
let practiceWaitingForFirstHit=false;
let practiceStarted=false;
let practiceCountInActive=false;
let staticPracticeStep=0;
let pausePracticeStep=0,pausePracticeBar=0,pausePracticeRemaining={p1:new Set(),p2:new Set()};
let staticPracticeRemaining={p1:new Set(),p2:new Set()};
let titleWizardPane=0,titlePreviewTimers=[],titlePreviewPlaying=false,titlePreviewStart=0,titlePreviewStep=0,wizardStartChoice=1;
let wizardSettingIndex=0;
const WIZARD_SETTINGS=['guide','bpm-mid','bpm-advanced'];
let selectedBaseBpm=bpm,wizardGameMode="normal",wizardModeChoiceIndex=0,wizardConfigChoice='pattern-1';
let stepRaceRhythmCount=5;
let duoStepSettingIndex=1;
let duoStepRace={active:false,phase:'idle',round:0,total:5,patternIndex:0,scores:{p1:0,p2:0},players:{p1:null,p2:null},locked:true,token:0};
let resultGameType='normal';
let duoStepTrial={active:false,remaining:0,timer:null};
let duoStepPracticeLoop=false;
let duoStepPracticeOfficialQueued=false;
let duoStepPracticeMatch=1;
let replayLog=null,replayStartTime=0,replayTimers=[],replayPlaybackActive=false,replayPlaybackToken=0;
let mobileBattleLayout=localStorage.getItem('fingerDrumMobileBattleLayout')||'face';
const WIZARD_PLAY_STYLES=['solo-normal','solo-connect','duo-normal','duo-connect','duo-step','duo-endless'];
const VISIBLE_WIZARD_PLAY_STYLES=['solo-normal','duo-normal','duo-endless','duo-step'];
let titleAudioUnlocked=false;
let titleRollSoundEnabled=false;
const ENDLESS_BPM_MAX = 180;
const ENDLESS_BPM_RISE = 5;
const WARNING_SMALL_STREAK = 3;
const WARNING_BIG_STREAK = 6;
const ENDLESS_KO_STREAK = 9;
const ENDLESS_DUO_MIN_STEPS = 32;
const ENDLESS_DUO_SCORE_GAP = 3000;

const $ = id => document.getElementById(id);
const patternSelect = $('pattern-select');
const gameElementSelect=$('game-element-select');
const phraseBarsSelect=$('phrase-bars');
const modeSelect = $('mode-select');
const bpmSlider = $('bpm-slider');
const bpmDisplay = $('bpm-display');
const sequencerGrid = $('sequencer-grid');
const glossaryGrid = $('glossary-grid');
const glossaryPanel = $('glossary-panel');
const stepCounter = $('step-counter');
const offsetSlider = $('offset-slider');
const offsetDisplay = $('offset-display');
const learningLevel = $('learning-level');
const learningLevelHelp = $('learning-level-help');
const learningBanner = $('learning-banner');
const practiceBanner = document.createElement('div');

const learningPhase = $('learning-phase');
const learningInstruction = $('learning-instruction');
const heroStart = $('hero-start');
const endlessStart = $('endless-start');
const endlessSoloStart = $('endless-solo-start');
const wizardPatternName=$('wizard-pattern-name');
const wizardRollGrid=$('wizard-roll-grid');
const countdownToggle = $('countdown-toggle');
const twoPlayerToggle = $('two-player-toggle');

const CATCHPHRASES=['指で、叩け！','Think different.','覚えて、叩こう','やればできる、知らんけど。','昨日の晩ごはん、何食べた？','ふだんから本番のように　本番はふだんのように','Knowledge is power.（知は力なり）','Stay hungry. Stay foolish.','この世で変わらないのは、「変わる」ということだけだ。','No pain, No gain.（痛みなくして得るものなし）','打たないシュートは、100％外れる','失敗を恐れているなら、おそらく君は失敗するだろう','夢を見るから、人生は輝く。'];
const SEASONAL_CATCHPHRASES=[
  {months:[11,12],text:'気がついたら今年ももう終わり'},
  {months:[1],text:'今年もよろしくお願いします'},
  {months:[1],text:'ハッピーニュードラマー'},
  {months:[3,4],text:'桜の季節ですね'},
  {months:[7,8,9],text:'暑いですね'},
  {months:[11,12],text:'寒くなってきましたね'}
];
function getAvailableCatchphrases(date=new Date()){const month=date.getMonth()+1;return [...CATCHPHRASES,...SEASONAL_CATCHPHRASES.filter(item=>item.months.includes(month)).map(item=>item.text)];}
let lastCatchphrase='リズムを記憶して、叩こう';
let hasLeftInitialTitle=false;
function pickCatchphrase(){const available=getAvailableCatchphrases(),choices=available.filter(text=>text!==lastCatchphrase),text=choices[Math.floor(Math.random()*choices.length)]||available[0];lastCatchphrase=text;return text;}
function updateTitleCatchphrase(){const heading=$('title-catchphrase');if(heading)heading.textContent=pickCatchphrase();}
function updateResultCatchphrase(){const phrase=$('result-catchphrase');if(phrase)phrase.textContent=pickCatchphrase();}
function createPlayerState(id) {
  return { id, score:0, combo:0, maxCombo:0, perfect:0, great:0, good:0, miss:0, wrong:0, judged:0, notes:[], history:[], rollResults:[], missStreak:0, warningLevel:0, active:true };
}
function resetPlayers(){
  players = { p1:createPlayerState('p1'), p2:createPlayerState('p2') };
}
function isBusy(){ return [APP_STATE.MEMORIZE, APP_STATE.COUNTDOWN, APP_STATE.PLAYING, APP_STATE.PAUSED, APP_STATE.PRACTICE, APP_STATE.PRACTICE_PAUSED].includes(appState); }
const UI_SYSTEM={
 theme:'classic',
 judgeStyle:'text',
 judges:{
  perfect:{text:'PERFECT',emoji:'🐰',image:''},great:{text:'GREAT',emoji:'🐱',image:''},good:{text:'GOOD',emoji:'🐥',image:''},
  miss:{text:'MISS',emoji:'💤',image:''},wrong:{text:'WRONG',emoji:'⚠️',image:''},
  'roll-perfect':{text:'ROLL PERFECT',emoji:'🐰',image:''},'roll-great':{text:'ROLL GREAT',emoji:'🐱',image:''},
  'roll-good':{text:'ROLL GOOD',emoji:'🐥',image:''},'roll-miss':{text:'ROLL MISS',emoji:'💤',image:''}
 }
};
function applyUiSystem({theme=UI_SYSTEM.theme,judgeStyle=UI_SYSTEM.judgeStyle}={}){
 UI_SYSTEM.theme=theme;UI_SYSTEM.judgeStyle=judgeStyle;
 document.body.dataset.uiTheme=theme;document.body.dataset.judgeStyle=judgeStyle;
}
function renderJudgeVisual(element,result){
 const config=UI_SYSTEM.judges[result]||{text:String(result).toUpperCase(),emoji:'●',image:''};
 element.replaceChildren();
 if(UI_SYSTEM.judgeStyle==='image'&&config.image){const image=new Image();image.src=config.image;image.alt=config.text;image.className='judge-visual-image';element.appendChild(image);return;}
 element.textContent=UI_SYSTEM.judgeStyle==='emoji'?config.emoji:config.text;
}
function openSharedPause(){
 $('practice-pause-dialog').hidden=true;$('pause-overlay').hidden=true;updateGameMenuBar();
}
function closeSharedPause(){$('pause-overlay').hidden=true;updateGameMenuBar();}
function updateSessionStatus(){
 const badge=$('session-status');if(!badge)return;
 const stepPractice=duoStepRace.active&&duoStepRace.phase==='practice';
 const practice=[APP_STATE.PRACTICE,APP_STATE.PRACTICE_PAUSED,APP_STATE.STAGE_PREVIEW].includes(appState)||stepPractice;
 const active=[APP_STATE.PLAYING,APP_STATE.PAUSED,APP_STATE.PRACTICE,APP_STATE.PRACTICE_PAUSED,APP_STATE.STAGE_PREVIEW].includes(appState);
 badge.hidden=!active;if(!active)return;
 const people=(twoPlayerMode||duoStepRace.active)?'ふたり':'ひとり';
 const paused=appState===APP_STATE.PAUSED||appState===APP_STATE.PRACTICE_PAUSED;
 const label=`${paused?'一時停止':practice?'練習中':'本番中'}｜${people}`;
 badge.textContent=label;badge.dataset.phase=practice?'practice':'official';badge.setAttribute('aria-label',label);
 const mode=$('mode-display');if(mode)mode.textContent=label;
}
function setAppState(next){
  const previousState=appState;
  appState=next;
  if(previousState===APP_STATE.TITLE&&next!==APP_STATE.TITLE)hasLeftInitialTitle=true;
  if(next===APP_STATE.TITLE&&previousState!==APP_STATE.TITLE&&hasLeftInitialTitle)updateTitleCatchphrase();
  if(next===APP_STATE.RESULT&&previousState!==APP_STATE.RESULT)updateResultCatchphrase();
  document.body.dataset.appState=next;if([APP_STATE.TITLE,APP_STATE.RESULT].includes(next))releasePlayViewport();else if(!isLockedPlayState()||!lockedPlayViewportHeight)lockPlayViewport();if(next===APP_STATE.TITLE||next===APP_STATE.RESULT)setTimeout(()=>window.scrollTo(0,0),0);
  document.body.classList.remove('app-state-title','app-state-memorize','app-state-countdown','app-state-playing','app-state-result','app-state-paused','app-state-practice','app-state-practice-paused','app-state-stage-preview');
  document.body.classList.add(`app-state-${next}`);
  if(next===APP_STATE.TITLE||next===APP_STATE.RESULT){cancelGameFirstHitWait();closeSharedPause();closeRhythmContextMenu();const practicePause=$('practice-pause-dialog');if(practicePause)practicePause.hidden=true;}
  if(next===APP_STATE.TITLE)document.body.classList.remove('duo-step-mode','duo-step-racing');
  document.body.classList.toggle('play-session', next===APP_STATE.PLAYING || next===APP_STATE.MEMORIZE || next===APP_STATE.COUNTDOWN || next===APP_STATE.PAUSED || next===APP_STATE.PRACTICE || next===APP_STATE.PRACTICE_PAUSED || next===APP_STATE.STAGE_PREVIEW);
  $('countdown-overlay').hidden = next!==APP_STATE.COUNTDOWN;
  const mp=$('mobile-pause');if(mp)mp.textContent=(next===APP_STATE.PAUSED||next===APP_STATE.PRACTICE_PAUSED)?'▶ 再開':'⏸ 一時停止';updateGameMenuBar();updateSessionStatus();
}
function getStepMs(){ return 60000 / bpm / 4; }
function getJudgeWindows(){ const s=getStepMs(); return {perfect:Math.max(55,Math.min(85,s*.38)),great:Math.max(95,Math.min(140,s*.68)),good:Math.max(140,Math.min(210,s*.95))}; }
function wait(ms){ return new Promise(r=>setTimeout(r,ms)); }

function renderPatternOptions(element='basic'){
 patternSelect.innerHTML='';const groups=new Map();PATTERNS.forEach((pat,i)=>{if((pat.element||'basic')!==element)return;const genre=pat.genre||'その他';if(!groups.has(genre))groups.set(genre,[]);groups.get(genre).push({pat,i});});
 groups.forEach((items,genre)=>{const group=document.createElement('optgroup');group.label=genre;items.forEach(({pat,i})=>{const option=document.createElement('option');option.value=i;option.textContent=pat.sameScoreAs?`${pat.name}　（譜面同一: ${pat.sameScoreAs}）`:pat.name;group.appendChild(option);});patternSelect.appendChild(group);});
 const first=patternSelect.querySelector('option');if(first){currentPatternIndex=Number(first.value);patternSelect.value=first.value;}
}
function setTitleSoundboardOpen(open){const board=$('title-drum-soundboard');if(!board)return;board.hidden=!open;document.body.classList.toggle('title-soundboard-open',open);if(open)board.querySelector('.title-sound-pad')?.focus();else document.body.focus();}
function toggleTitleSoundboard(){const board=$('title-drum-soundboard');if(!board||appState!==APP_STATE.TITLE)return false;setTitleSoundboardOpen(board.hidden);return true;}
function syncTwinRoll(){
  const source=$('sequencer-grid'),target=$('sequencer-grid-p2');if(!source||!target)return;
  target.innerHTML=source.innerHTML;target.dataset.structure=source.dataset.structure||'';
  [...source.querySelectorAll('.seq-row')].forEach((row,index)=>{
    const guide=row.querySelector('.seq-key-guide');
    if(!guide)return;
    const key=PLAYER_KEYS.p1[index],label=index===2?'D/R':(key?.toUpperCase()||'');
    guide.innerHTML=label?`<span class="seq-key p1-key">${label}</span>`:'';
  });
  [...target.querySelectorAll('.seq-row')].forEach((row,index)=>{
    const guide=row.querySelector('.seq-key-guide');
    if(!guide)return;
    const label=PLAYER_KEYS.p2[index]?.toUpperCase()||'';
    guide.innerHTML=label?`<span class="seq-key p2-key">${label}</span>`:'';
  });
  const p2Title=$('current-pattern-title-p2'),p1Title=$('current-pattern-title');if(p2Title&&p1Title)p2Title.textContent=`P2｜${p1Title.textContent}`;
}
function syncTwinRollClasses(){const source=$('sequencer-grid'),target=$('sequencer-grid-p2');if(!source||!target)return;const src=[...source.querySelectorAll('.seq-cell')],dst=[...target.querySelectorAll('.seq-cell')];if(src.length!==dst.length){syncTwinRoll();return;}src.forEach((cell,i)=>dst[i].className=cell.className);}
function setMobileBattleLayout(layout){mobileBattleLayout=layout==='side'?'side':'face';localStorage.setItem('fingerDrumMobileBattleLayout',mobileBattleLayout);document.body.classList.toggle('mobile-layout-side',mobileBattleLayout==='side');const button=$('mobile-layout-toggle');if(button)button.textContent=mobileBattleLayout==='side'?'↔ 横並び':'↕ 対面';}
function mobilePauseAction(){if(appState===APP_STATE.PLAYING)emergencyPause();else if(appState===APP_STATE.PAUSED)resumeGame().catch(handleError);else if(appState===APP_STATE.PRACTICE)pausePractice();else if(appState===APP_STATE.PRACTICE_PAUSED)resumePractice();}
function mobileExitAction(){if(replayPlaybackActive){confirmStopReplayThen(()=>stopGame());return;}if(appState===APP_STATE.PAUSED)abortPausedGame();else if(appState===APP_STATE.PRACTICE_PAUSED)exitPausedPractice();else if(appState===APP_STATE.STAGE_PREVIEW)exitStagePreview();else if([APP_STATE.PLAYING,APP_STATE.COUNTDOWN,APP_STATE.MEMORIZE,APP_STATE.PRACTICE].includes(appState))stopGame();}
function beginReplayCapture(){replayLog={version:1,patternIndex:currentPatternIndex,bpm,twoPlayer:twoPlayerMode,events:[],duration:0};replayStartTime=performance.now();}
function captureReplayHit(pid,partId,velocity){if(!replayLog||appState!==APP_STATE.PLAYING)return;replayLog.events.push({t:Math.max(0,Math.round(performance.now()-replayStartTime)),pid,partId,velocity:Number(velocity.toFixed(2))});}
function captureReplayJudgment(pid,partId,result,timingMs=null){if(!replayLog?.events?.length)return;for(let i=replayLog.events.length-1;i>=0;i--){const event=replayLog.events[i];if(event.pid===pid&&event.partId===partId&&event.result===undefined){event.result=result;if(Number.isFinite(timingMs))event.timingMs=Math.round(timingMs);return;}}}
function saveReplayCapture(){if(!replayLog)return;replayLog.duration=Math.max(0,Math.round(performance.now()-replayStartTime));try{localStorage.setItem('fingerDrumLastReplay',JSON.stringify(replayLog));}catch(_){}const b=$('btn-replay');if(b)b.hidden=!replayLog.events.length;}
function stopReplayPlayback(options={}){replayPlaybackToken++;replayTimers.forEach(clearTimeout);replayTimers=[];replayPlaybackActive=false;const replayBanner=$('replay-status-banner');if(replayBanner)replayBanner.hidden=true;document.body.classList.remove('replay-active');document.querySelectorAll('.current-step,.current-target-row,.practice-target-pad').forEach(e=>e.classList.remove('current-step','current-target-row','practice-target-pad'));document.querySelectorAll('.drum-pad.hit').forEach(p=>p.classList.remove('hit'));if(options.hideResult){$('result-modal').hidden=true;$('result-pass-panel').hidden=true;}}
function confirmStopReplayThen(action){if(!replayPlaybackActive){action?.();return true;}if(!window.confirm('リプレイをやめますか？'))return false;stopReplayPlayback({hideResult:true});action?.();return true;}
function exitReplayToResult(){
 if(!replayPlaybackActive)return;
 confirmStopReplayThen(()=>{setAppState(APP_STATE.RESULT);$('result-modal').hidden=false;});
}
function playLastReplay(){
 let data;try{data=JSON.parse(localStorage.getItem('fingerDrumLastReplay')||'null');}catch(_){return;}if(!data?.events?.length)return;
 stopReplayPlayback();replayPlaybackActive=true;const token=++replayPlaybackToken;$('result-modal').hidden=true;$('result-pass-panel').hidden=true;
 currentPatternIndex=data.patternIndex??currentPatternIndex;patternSelect.value=String(currentPatternIndex);bpm=data.bpm||bpm;twoPlayerMode=!!data.twoPlayer;twoPlayerToggle.checked=twoPlayerMode;
 loadPattern(currentPatternIndex);refreshPhrasePlan();displayedPhraseBar=-1;renderPlayerPads();renderSequencer(PATTERNS[currentPatternIndex]);syncTwinRoll();
 setAppState(APP_STATE.PLAYING);document.body.classList.remove('memory-hidden','level-hide-pattern-name');document.body.classList.add('replay-active');const replayBanner=$('replay-status-banner');if(replayBanner)replayBanner.hidden=false;activeLearningLevel='guide';
 // Render again after the play layout is active. This avoids stale/empty roll structure from Result.
 requestAnimationFrame(()=>{if(!replayPlaybackActive||token!==replayPlaybackToken)return;renderSequencer(PATTERNS[currentPatternIndex]);syncTwinRoll();});
 $('mode-display').textContent='リプレイ中｜E:終了';$('live-bpm-display').textContent=bpm;$('bars-display').textContent=twoPlayerMode?'P1 + P2 リプレイ':'P1 リプレイ';
 const replayStepMs=60000/bpm/4,replayDuration=Math.max(data.duration||0,...data.events.map(x=>x.t));
 for(let t=0;t<=replayDuration;t+=replayStepMs){const step=Math.floor(t/replayStepMs)%16;replayTimers.push(setTimeout(()=>{if(!replayPlaybackActive||token!==replayPlaybackToken)return;highlightSequencerTargets(step);syncTwinRollClasses();},t));}
 data.events.forEach(event=>replayTimers.push(setTimeout(()=>{if(!replayPlaybackActive||token!==replayPlaybackToken)return;playPlayerSound(event.pid,event.partId,event.velocity||1);if(event.result)showJudgeCharacter(event.pid,event.result,Number.isFinite(event.timingMs)?event.timingMs:null);const pad=$(`pads-${event.pid}`)?.querySelector(`[data-id="${event.partId}"]`);if(pad){pad.classList.add('hit');setTimeout(()=>pad.classList.remove('hit'),100);}},event.t)));
 const duration=replayDuration;replayTimers.push(setTimeout(()=>{if(!replayPlaybackActive||token!==replayPlaybackToken)return;stopReplayPlayback();setAppState(APP_STATE.RESULT);$('result-modal').hidden=false;},duration+700));
}
function unlockAudioFromGesture(){synth.init();if(synth.ctx?.state==='suspended')synth.ctx.resume().catch(()=>{});}
document.addEventListener('pointerdown',unlockAudioFromGesture,{capture:true,passive:true});
document.addEventListener('keydown',unlockAudioFromGesture,{capture:true});
function initApp(){
  annotateDuplicateScores();
  renderPatternOptions('basic');
  renderGlossary();
  renderTitleSoundboard();
  loadPattern(currentPatternIndex);
  // Keep the practice dialog outside transformed/rotated DAW rolls. iPad Safari otherwise paints it behind P2.
  const rhythmContextMenu=$('rhythm-context-menu');if(rhythmContextMenu&&rhythmContextMenu.parentElement!==document.body)document.body.appendChild(rhythmContextMenu);
  bindEvents();
  initTrainingRecords();
  setupMIDI();
  setupGamepads();
  const saved=localStorage.getItem('fingerDrumCountdown');
  if(saved!==null) countdownToggle.checked=saved==='true';
  updateStartSummary();
  resetPlayers();
  applyNameVisibility();
  applyUiSystem();setMobileBattleLayout(mobileBattleLayout);setAppState(APP_STATE.TITLE);const wp=$('wizard-practice'),ws=$('wizard-start');if(wp)wp.disabled=false;if(ws)ws.disabled=false;updateWizardStartChoice();
}
const DRUM_PART_ICONS={crash:'💥',tom_high:'🔵',tom_mid:'🟣',ride:'✨',hh_open:'◯',tom_low:'🟤',clap:'👏',cowbell:'🔔',kick:'🦶',snare:'🥁',hh_closed:'◉',rim:'⭕'};
function renderTitleSoundboard(){
  ['p1','p2'].forEach(pid=>{const container=$(`title-soundboard-${pid}`);if(!container)return;container.innerHTML='';DRUM_PARTS.forEach(part=>{const button=document.createElement('button');button.type='button';button.className=`title-sound-pad ${pid}`;button.dataset.part=part.id;button.dataset.player=pid;const partIndex=PAD_PART_ORDER.indexOf(part.id),keyLabel=TITLE_DRUM_KEY_LABELS[pid][partIndex]||'';button.innerHTML=`<kbd class="title-sound-key">${keyLabel}</kbd><span class="title-sound-icon" aria-hidden="true">${DRUM_PART_ICONS[part.id]||'🥁'}</span><strong>${part.name}</strong><small>${part.en}</small>`;button.setAttribute('aria-label',`${pid==='p1'?'PLAYER 1':'PLAYER 2'} ${part.name}を試奏`);button.addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation();playTitlePlayerSound(pid,part.id,1,button);});container.appendChild(button);});});
}
function playTitlePlayerSound(pid,partId,velocity=1,button=null){if(appState!==APP_STATE.TITLE)return;playPlayerSound(pid,partId,velocity);showTitlePartVisual(pid,partId);if(button){button.classList.remove('is-playing');void button.offsetWidth;button.classList.add('is-playing');setTimeout(()=>button.classList.remove('is-playing'),150);}}
function renderGlossary(){
  glossaryGrid.innerHTML='';
  DRUM_PARTS.forEach(p=>{ const d=document.createElement('div'); d.className='glossary-item'; d.innerHTML=`<strong>${p.name} (${p.en})</strong><span>${p.role}</span>`; glossaryGrid.appendChild(d); });
}
function patternSignature(pattern){return JSON.stringify(Object.entries(pattern.tracks).sort(([a],[b])=>a.localeCompare(b)).map(([part,steps])=>[part,[...steps].sort((a,b)=>a-b)]));}
function annotateDuplicateScores(){
  const firstBySignature=new Map();PATTERNS.forEach(pattern=>{const signature=patternSignature(pattern);if(firstBySignature.has(signature))pattern.sameScoreAs=firstBySignature.get(signature).name;else firstBySignature.set(signature,pattern);});
}
function getBasicPatternFor(pattern){
  return PATTERNS.find(candidate=>(candidate.element||'basic')==='basic'&&candidate.genre===pattern.genre)||PATTERNS.find(candidate=>(candidate.element||'basic')==='basic')||pattern;
}
function getNextConnectPattern(selectedPattern){
  const element=selectedPattern.element||'basic';
  const candidates=PATTERNS.filter(pattern=>(pattern.element||'basic')===element);
  const position=candidates.indexOf(selectedPattern);
  return candidates[(position+1+candidates.length)%candidates.length]||selectedPattern;
}
function buildPhrasePlan(selectedPattern,bars=GAME_BARS){
  if(soloProgressionActive||(endlessMode&&twoPlayerMode&&duoRallyPatternCount===2)){
    const nextPattern=getNextConnectPattern(selectedPattern);
    return Array.from({length:bars},(_,bar)=>Math.floor(bar/2)%2===0?selectedPattern:nextPattern);
  }
  const basic=getBasicPatternFor(selectedPattern),element=selectedPattern.element||'basic';
  if(bars<=1||element==='basic')return Array.from({length:bars},()=>selectedPattern);
  const plan=Array.from({length:bars},()=>basic);
  if(element==='intro'){plan[0]=selectedPattern;return plan;}
  if(element==='break'){plan[Math.max(0,bars-2)]=selectedPattern;return plan;}
  if(element==='timefeel'||element==='ghost'){for(let i=Math.floor(bars/2);i<bars;i++)plan[i]=selectedPattern;return plan;}
  plan[bars-1]=selectedPattern;return plan;
}
function refreshPhrasePlan(){
  const selected=PATTERNS[currentPatternIndex];phrasePlan=buildPhrasePlan(selected,GAME_BARS);displayedPhraseBar=-1;
  activeParts=buildMaxActiveParts(phrasePlan);renderPlayerPads();renderNextBarPreview(-1);
}
function buildPhraseSchedule(startTime,absoluteBase=0){
  const notes=[];phrasePlan.forEach((pattern,bar)=>Object.entries(pattern.tracks).forEach(([partId,steps])=>steps.forEach(step=>{const absolute=absoluteBase+bar*16+step;notes.push({partId,step,bar:absoluteBase/16+bar,absolute,targetTime:startTime+(bar*16+step)*getStepMs(),judged:false,result:null,delta:null,phrasePatternId:pattern.id,rollId:null});})));
  return notes.sort((a,b)=>a.targetTime-b.targetTime);
}
function renderNextBarPreview(currentBar){
  const name=$('next-bar-name'),nameP2=$('next-bar-name-p2');if(!name)return;
  const syncP2NextBar=()=>{if(nameP2)nameP2.textContent=name.textContent;document.querySelectorAll('[data-next-inline]').forEach(el=>el.textContent=name.textContent);};
  const practiceLoop=appState===APP_STATE.PRACTICE||appState===APP_STATE.PRACTICE_PAUSED;
  if(practiceLoop){
    const nextIndex=(currentPatternIndex+1)%PATTERNS.length,nextPattern=PATTERNS[nextIndex];
    name.dataset.currentBar=String(currentPatternIndex);name.dataset.nextBar=String(nextIndex);
    name.textContent=`${nextPattern.genre||'その他'}｜${nextPattern.name}`;syncP2NextBar();
    return;
  }
  const nextIndex=currentBar+1,nextPattern=phrasePlan[nextIndex],currentPattern=currentBar>=0?phrasePlan[currentBar]:null;
  name.dataset.currentBar=String(Math.max(0,currentBar));name.dataset.nextBar=String(nextIndex);
  if(!nextPattern){name.textContent='END';syncP2NextBar();return;}
  const sameAsCurrent=!!currentPattern&&patternSignature(currentPattern)===patternSignature(nextPattern);
  name.textContent=sameAsCurrent
    ?`次も同じリズム`
    :`${nextPattern.genre||'その他'}｜${nextPattern.name}`;
  syncP2NextBar();
}
function showPhraseBar(barIndex){
  if(displayedPhraseBar===barIndex)return;
  const pattern=phrasePlan[barIndex]||PATTERNS[currentPatternIndex];
  displayedPhraseBar=barIndex;
  renderSequencer(pattern);
  rollDefinitions=detectRolls(pattern);
  $('current-pattern-title').textContent=`${pattern.genre||'その他'}｜${pattern.name}`;const p2Title=$('current-pattern-title-p2');if(p2Title)p2Title.textContent=`P2｜${pattern.genre||'その他'}｜${pattern.name}`;
  $('current-pattern-desc').textContent=pattern.desc;
  renderNextBarPreview(barIndex);
}
function getPatternVelocityType(pattern,partId,step){return pattern.velocityTypes?.[partId]?.[step]||null;}
function loadPattern(index){
  currentPatternIndex=Number(index); patternSelect.value=String(index);
  const pattern=PATTERNS[currentPatternIndex];
  $('current-pattern-title').textContent=`${pattern.name}　[${GAME_BARS}小節]`;
  $('current-pattern-desc').textContent=pattern.desc;
  phrasePlan=buildPhrasePlan(pattern,GAME_BARS);
  activeParts=buildMaxActiveParts(phrasePlan);
  rollDefinitions=detectRolls(pattern);
  renderSequencer(pattern);
  renderPlayerPads();renderNextBarPreview(-1);
  updateStartSummary();
}
function detectRolls(pattern){
  const rolls=[];
  Object.entries(pattern.tracks).forEach(([partId,steps])=>{
    const sorted=[...steps].sort((a,b)=>a-b); let run=[];
    const flush=()=>{ if(run.length>=3) rolls.push({partId,start:run[0],end:run.at(-1),length:run.length,id:`${partId}-${run[0]}-${run.at(-1)}`}); run=[]; };
    sorted.forEach(step=>{ if(!run.length || step===run.at(-1)+1) run.push(step); else {flush(); run=[step];} }); flush();
  });
  return rolls;
}
function getSequencerKeyLabel(partId){
  const index=activeParts.indexOf(partId);
  if(index<0)return '';
  const p1=PLAYER_KEYS.p1[index],p2=PLAYER_KEYS.p2[index];
  const p1Label=p1?(index===2?'D/R':p1.toUpperCase()):'';
  const p2Label=p2?p2.toUpperCase():'';
  return twoPlayerMode&&p2Label?`<span class="seq-key p1-key">P1 ${p1Label}</span><span class="seq-key p2-key">P2 ${p2Label}</span>`:`<span class="seq-key p1-key">${p1Label}</span>`;
}
function ensureSequencerStructure(){
  const signature=activeParts.join('|');
  if(sequencerGrid.dataset.structure===signature&&sequencerGrid.children.length===activeParts.length)return;
  sequencerGrid.innerHTML='';sequencerGrid.dataset.structure=signature;
  activeParts.forEach(partId=>{
    const part=DRUM_PARTS.find(p=>p.id===partId),row=document.createElement('div');row.className='seq-row';row.dataset.part=partId;
    row.innerHTML=`<div class="seq-label"><span class="seq-part-name">${part?.name||partId}</span><span class="seq-key-guide">${getSequencerKeyLabel(partId)}</span></div>`;
    for(let step=0;step<16;step++){const cell=document.createElement('div');cell.className='seq-cell';cell.dataset.step=step;cell.dataset.part=partId;row.appendChild(cell);}
    sequencerGrid.appendChild(row);
  });
}
function renderSequencer(pattern){
  ensureSequencerStructure();
  activeParts.forEach(partId=>{
    const row=sequencerGrid.querySelector(`.seq-row[data-part="${partId}"]`),steps=pattern.tracks[partId]||[],velocityTypes=pattern.velocityTypes?.[partId]||{};
    if(!row)return;
    row.classList.toggle('part-unused',steps.length===0);
    const keyGuide=row.querySelector('.seq-key-guide');if(keyGuide)keyGuide.innerHTML=getSequencerKeyLabel(partId);
    row.querySelectorAll('.seq-cell').forEach(cell=>{
      const step=Number(cell.dataset.step),hasNote=steps.includes(step),velocityType=velocityTypes[step]||null;
      cell.classList.toggle('has-note',hasNote);cell.classList.remove('ghost-note','accent-note','current-step','static-correct');
      if(hasNote&&velocityType==='ghost')cell.classList.add('ghost-note');if(hasNote&&velocityType==='accent')cell.classList.add('accent-note');
    });
  });
  syncTwinRoll();
}
function highlightSequencerTargets(step){
  document.querySelectorAll('.current-step').forEach(element=>element.classList.remove('current-step'));
  document.querySelectorAll('.current-target-row').forEach(element=>element.classList.remove('current-target-row'));
  document.querySelectorAll('.practice-target-pad').forEach(element=>element.classList.remove('practice-target-pad'));
  const targets=[...document.querySelectorAll(`.seq-cell.has-note[data-step="${step}"]`)];
  const targetParts=new Set();
  targets.forEach(cell=>{
    cell.classList.add('current-step');
    const partId=cell.dataset.part;targetParts.add(partId);
    document.querySelectorAll(`.player-pad[data-id="${partId}"]`).forEach(pad=>pad.classList.add('practice-target-pad'));
  });
  targetParts.forEach(partId=>document.querySelectorAll(`.seq-row[data-part="${partId}"]`).forEach(row=>row.classList.add('current-target-row')));
  syncTwinRollClasses();
  return targets;
}
function detectUiDeviceClass(){
 const platform=String(navigator.platform||''),ua=String(navigator.userAgent||'');
 const isIPhone=/iPhone|iPod/i.test(ua);
 const isIPad=/iPad/i.test(ua)||(platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const isFacingTouch=isIPad||isIPhone;
 document.body.classList.toggle('device-ipad',isIPad);document.body.classList.toggle('device-iphone',isIPhone);
 document.body.classList.toggle('device-facing-touch',isFacingTouch);document.body.classList.toggle('device-desktop',!isFacingTouch);
 return {isIPad,isIPhone,isFacingTouch};
}
function syncResponsiveDuoLayout(){
 const {isIPad,isIPhone,isFacingTouch}=detectUiDeviceClass();
 document.body.classList.toggle('desktop-duo-adjacent',twoPlayerMode&&!isFacingTouch&&window.innerWidth>=901);
 document.body.classList.toggle('ipad-duo-facing',twoPlayerMode&&isIPad);document.body.classList.toggle('iphone-duo-facing',twoPlayerMode&&isIPhone);
 const p2Rotation=twoPlayerMode&&isFacingTouch?'rotate(180deg)':'none';
 ['player-panel-p2','mobile-roll-p2','step-race-roll-p2'].forEach(id=>{const element=$(id);if(!element)return;element.style.setProperty('transform',p2Rotation,'important');element.style.setProperty('transform-origin','center','important');});
}
function renderPlayerPads(){
  syncResponsiveDuoLayout();
  ['p1','p2'].forEach(pid=>{
    const container=$(`pads-${pid}`); container.innerHTML='';
    activeParts.forEach((partId,index)=>{
      const part=DRUM_PARTS.find(p=>p.id===partId); const key=PLAYER_KEYS[pid][index]; const keyLabel=displayBindingKey(key);
      const b=document.createElement('button'); b.type='button'; b.className=`drum-pad player-pad ${pid}`; b.dataset.id=partId;b.setAttribute('aria-label',`${pid==='p1'?'PLAYER 1':'PLAYER 2'} ${part.name} ${keyLabel}キー`);
      b.innerHTML=`<kbd>${keyLabel}</kbd><strong>${part.name}</strong><small>${part.en}</small>`;
      container.appendChild(b);
    });
  });
  setupMultitouchPads();
  $('player-panel-p2').hidden=appState===APP_STATE.TITLE?false:!twoPlayerMode; $('hud-p2').hidden=!twoPlayerMode;
  const keyText=pid=>activeParts.slice(0,PLAYER_KEYS[pid].length).map((partId,index)=>{const label=displayBindingKey(PLAYER_KEYS[pid][index]);return `<span class="status-key-circle ${label==='D/R'?'wide':''}">${label}</span><span class="status-key-part">${DRUM_PARTS.find(p=>p.id===partId)?.name||partId}</span>`;}).join('<span class="status-key-separator">/</span>');
  const p1KeyStatus=document.getElementById('p1-key-status'),p2KeyStatus=document.getElementById('p2-key-status');if(p1KeyStatus)p1KeyStatus.innerHTML=`<b>P1</b> ${keyText('p1')}`;if(p2KeyStatus)p2KeyStatus.innerHTML=`<b>P2${twoPlayerMode?'':' / SOUND'}</b> ${keyText('p2')}`;
  document.body.classList.toggle('two-player-live',twoPlayerMode);document.body.classList.toggle('solo-player-live',!twoPlayerMode);document.body.classList.toggle('face-to-face-ready',twoPlayerMode);const p2Next=$('next-bar-preview-p2');if(p2Next)p2Next.hidden=!twoPlayerMode;
}
function playPlayerSound(pid,partId,velocity=1){
  synth.play(partId, pid==='p1'?velocity:velocity*.82);
  synth.init();
  const now=synth.ctx.currentTime, osc=synth.ctx.createOscillator(), gain=synth.ctx.createGain();
  osc.type='sine'; osc.frequency.value=pid==='p1'?125:760; gain.gain.setValueAtTime(.035*velocity,now); gain.gain.exponentialRampToValueAtTime(.001,now+.055);
  if(synth.ctx.createStereoPanner){ const pan=synth.ctx.createStereoPanner(); pan.pan.value=pid==='p1'?-.65:.65; osc.connect(gain); gain.connect(pan); pan.connect(synth.ctx.destination); }
  else { osc.connect(gain); gain.connect(synth.ctx.destination); }
  osc.start(now); osc.stop(now+.06);
}
function beginPracticeOnFirstHit(){
 if(appState!==APP_STATE.PRACTICE||!practiceWaitingForFirstHit||practiceStarted)return false;
 practiceWaitingForFirstHit=false;practiceStarted=true;practiceCountInActive=false;stopPracticeKickPulse();
 const session=practiceSessionId,start=performance.now()+36;resetPracticeLoop(start);
 if(practiceBanner){practiceBanner.hidden=false;practiceBanner.classList.add('practice-running');}
 stepCounter.textContent='練習中｜最初のパッド入力から開始　Space：本番開始';
 const title=$('practice-banner-title'),text=$('practice-banner-text'),button=$('practice-space-start');
 if(title)title.textContent='練習中';if(text)text.textContent='↑↓：リズム変更　Space：本番開始　Esc：設定へ戻る';
 if(button){button.hidden=false;button.disabled=false;button.innerHTML='<kbd>Space</kbd> 本番開始';button.classList.add('practice-official-start');}
 updateSessionStatus();practiceTimer=setTimeout(()=>practiceTick(session),Math.max(0,start-performance.now()));return true;
}
function consumeGameFirstHit(pid,partId,velocity){if(!gameWaitingForFirstHit||!gameFirstHitResolve)return false;const resolve=gameFirstHitResolve;gameWaitingForFirstHit=false;gameFirstHitResolve=null;stopGameFirstHitPulse();resolve({pid,partId,velocity});return true;}
function hitPad(pid,partId,velocity=1){beginPracticeOnFirstHit();
  if(consumeGameFirstHit(pid,partId,velocity)){playPlayerSound(pid,partId,velocity);const triggerPad=$(`pads-${pid}`)?.querySelector(`[data-id="${partId}"]`);if(triggerPad){triggerPad.classList.add('hit');setTimeout(()=>triggerPad.classList.remove('hit'),100);}return;}
  if(handleDuoStepRaceHit(pid,partId))return;
  if(appState===APP_STATE.RESULT&&handleResultStepHit(partId))return;
  if(appState===APP_STATE.STAGE_PREVIEW&&handleStagePracticeHit(pid,partId))return;
  if(appState===APP_STATE.PAUSED&&handlePausePracticeHit(pid,partId))return;
  const inputNow=performance.now();const previous=lastPartInputTime[pid].get(partId)||-Infinity;lastPartInputTime[pid].set(partId,inputNow);
  if(partId==='hh_closed'&&inputNow-previous<DUPLICATE_HIT_GUARD_MS)return;
  playPlayerSound(pid,partId,velocity);captureReplayHit(pid,partId,velocity);
  const pad=$(`pads-${pid}`).querySelector(`[data-id="${partId}"]`); if(pad){pad.classList.add('hit');setTimeout(()=>pad.classList.remove('hit'),100);}
  if(handleStaticPracticeHit(pid,partId))return;
  if((appState===APP_STATE.PLAYING&&(pid==='p1'||twoPlayerMode))||appState===APP_STATE.PRACTICE)judgeHit(pid,partId);
}
function buildNoteSchedule(pattern,startTime,absoluteBase=0){
  const notes=[];
  for(let bar=0;bar<GAME_BARS;bar++) Object.entries(pattern.tracks).forEach(([partId,steps])=>steps.forEach(step=>{
    const roll=rollDefinitions.find(r=>r.partId===partId && step>=r.start && step<=r.end);
    const absolute=absoluteBase+bar*16+step;
    notes.push({partId,step,bar:Math.floor(absolute/16),absolute,targetTime:startTime+(bar*16+step)*getStepMs(),judged:false,result:null,delta:null,rollId:roll?`${Math.floor(absolute/16)}-${roll.id}`:null});
  }));
  return notes.sort((a,b)=>a.targetTime-b.targetTime);
}
function judgeHit(pid,partId){
  const player=players[pid], inputTime=performance.now()-inputOffsetMs, w=getJudgeWindows(); let nearest=null;
  for(const note of player.notes){
    if(note.judged||note.partId!==partId)continue;
    const signedDelta=inputTime-note.targetTime, distance=Math.abs(signedDelta);
    if(!nearest||distance<nearest.distance)nearest={note,signedDelta,distance};
  }
  if(!nearest||nearest.distance>w.good){captureReplayJudgment(pid,partId,'wrong');player.combo=0;player.wrong++;pushHistory(pid,'wrong');updatePlayerHud(pid);updateEndlessWarning(pid,'wrong');return;}
  const result=nearest.distance<=w.perfect?'perfect':nearest.distance<=w.great?'great':'good';
  nearest.note.judged=true;nearest.note.result=result;nearest.note.delta=nearest.signedDelta;captureReplayJudgment(pid,partId,result,nearest.signedDelta);applyJudge(pid,result,nearest.note);
}
function playWarningSound(level,volumeScale=1){
  synth.init();
  const ctx=synth.ctx;
  const now=ctx.currentTime;
  const duration=level===1?.7:1.55;
  const master=ctx.createGain();
  master.gain.setValueAtTime((level===1?.028:.09)*volumeScale,now);
  master.gain.setValueAtTime((level===1?.028:.09)*volumeScale,now+duration-.12);
  master.gain.exponentialRampToValueAtTime(.001,now+duration);
  master.connect(ctx.destination);

  const siren=ctx.createOscillator();
  const sirenGain=ctx.createGain();
  siren.type=level===1?'sine':'sawtooth';
  siren.frequency.setValueAtTime(level===1?620:430,now);
  const cycles=level===1?2:5;
  const cycleDuration=duration/cycles;
  for(let i=0;i<cycles;i++){
    const t=now+i*cycleDuration;
    siren.frequency.linearRampToValueAtTime(level===1?780:960,t+cycleDuration*.5);
    siren.frequency.linearRampToValueAtTime(level===1?620:430,t+cycleDuration);
  }
  sirenGain.gain.setValueAtTime(1,now);
  siren.connect(sirenGain); sirenGain.connect(master);
  siren.start(now); siren.stop(now+duration);

  if(level===2){
    const second=ctx.createOscillator();
    const secondGain=ctx.createGain();
    second.type='square';
    second.frequency.setValueAtTime(215,now);
    secondGain.gain.setValueAtTime(.22*volumeScale,now);
    second.connect(secondGain); secondGain.connect(master);
    second.start(now); second.stop(now+duration);
  }
}
function playResultGong(){
  synth.init();
  const ctx=synth.ctx;
  const strike=(time,level=1)=>{
    const master=ctx.createGain();
    const filter=ctx.createBiquadFilter();
    filter.type='highpass';
    filter.frequency.setValueAtTime(650,time);
    master.gain.setValueAtTime(.0001,time);
    master.gain.exponentialRampToValueAtTime(.25*level,time+.008);
    master.gain.exponentialRampToValueAtTime(.001,time+1.15);
    filter.connect(master); master.connect(ctx.destination);

    const reverbGain=ctx.createGain();
    reverbGain.gain.setValueAtTime(.16*level,time);
    reverbGain.gain.exponentialRampToValueAtTime(.001,time+2.10);
    reverbGain.connect(ctx.destination);
    [0.075,0.145,0.235,0.36,0.52].forEach((delayTime,index)=>{
      const delay=ctx.createDelay(.7);
      const echoGain=ctx.createGain();
      delay.delayTime.setValueAtTime(delayTime,time);
      echoGain.gain.setValueAtTime([.32,.22,.15,.09,.055][index],time);
      filter.connect(delay); delay.connect(echoGain); echoGain.connect(reverbGain);
    });

    [1320,1980,2640,3520].forEach((frequency,index)=>{
      const osc=ctx.createOscillator();
      const partial=ctx.createGain();
      osc.type=index<2?'sine':'triangle';
      osc.frequency.setValueAtTime(frequency,time);
      osc.frequency.exponentialRampToValueAtTime(frequency*.992,time+.9);
      partial.gain.setValueAtTime((index===0?.8:.36/(index+1))*level,time);
      partial.gain.exponentialRampToValueAtTime(.001,time+.95-index*.08);
      osc.connect(partial); partial.connect(filter);
      osc.start(time); osc.stop(time+1.2);
    });

    const hammer=ctx.createBufferSource();
    const buffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.025),ctx.sampleRate);
    const data=buffer.getChannelData(0);
    for(let i=0;i<data.length;i++) data[i]=(Math.random()*2-1)*Math.pow(1-i/data.length,3);
    hammer.buffer=buffer;
    const hammerGain=ctx.createGain();
    hammerGain.gain.setValueAtTime(.22*level,time);
    hammerGain.gain.exponentialRampToValueAtTime(.001,time+.035);
    hammer.connect(hammerGain); hammerGain.connect(ctx.destination);
    hammer.start(time);
  };
  const now=ctx.currentTime;
  strike(now,1);
  strike(now+.20,.88);
}
function evaluateEndlessDuoGap(){
  if(!endlessMode||!twoPlayerMode||endlessFinishing||endlessTotalSteps<ENDLESS_DUO_MIN_STEPS)return;
  const gap=Math.abs(players.p1.score-players.p2.score);
  const leader=players.p1.score===players.p2.score?null:(players.p1.score>players.p2.score?'p1':'p2');
  const trailing=leader==='p1'?'p2':leader==='p2'?'p1':null;
  for(const pid of ['p1','p2']){
    const warning=$(`warning-${pid}`);if(!warning)continue;
    if(gap>=ENDLESS_DUO_SCORE_GAP*.7){warning.textContent=pid===leader?`LEAD +${gap}`:`DANGER −${gap}`;warning.className=`player-warning ${pid===leader?'caution':'danger'}`;}
    else if(gap>=ENDLESS_DUO_SCORE_GAP*.4){warning.textContent=pid===leader?`LEAD +${gap}`:`CHASE −${gap}`;warning.className='player-warning caution';}
    else{warning.textContent='';warning.className='player-warning';}
  }
  if(leader&&trailing&&gap>=ENDLESS_DUO_SCORE_GAP){
    endlessFinishing=true;endlessWinner=leader==='p1'?'PLAYER 1 WIN':'PLAYER 2 WIN';
    $(`warning-${leader}`).textContent='WIN!';$(`warning-${leader}`).className='player-warning caution';
    $(`warning-${trailing}`).textContent='K.O.';$(`warning-${trailing}`).className='player-warning danger';
    playWarningSound(2,duoRallyWarmup?.35:1);setTimeout(()=>finishGame(),650);
  }
}
function updateEndlessWarning(pid,result){
  if(!endlessMode||endlessFinishing)return;
  const player=players[pid];
  if(result==='miss'||result==='wrong')player.missStreak++;else player.missStreak=0;
  if(twoPlayerMode){evaluateEndlessDuoGap();return;}
  const warning=$(`warning-${pid}`);
  if(player.missStreak>=ENDLESS_KO_STREAK){
    warning.textContent='GAME OVER';warning.className='player-warning danger';playWarningSound(2);
    endlessFinishing=true;endlessWinner='GAME OVER';playWarningSound(2,duoRallyWarmup?.35:1);setTimeout(()=>finishGame(),550);return;
  }
  if(player.missStreak>=WARNING_BIG_STREAK){if(player.warningLevel<2)playWarningSound(2);player.warningLevel=2;warning.textContent=`WARNING ×${player.missStreak}`;warning.className='player-warning danger';}
  else if(player.missStreak>=WARNING_SMALL_STREAK){if(player.warningLevel<1)playWarningSound(1);player.warningLevel=1;warning.textContent=`CAUTION ×${player.missStreak}`;warning.className='player-warning caution';}
  else{player.warningLevel=0;warning.textContent='';warning.className='player-warning';}
}
function applyJudge(pid,result,note,{popup=true}={}){
  const p=players[pid];
  if(result==='miss') p.combo=0; else {p.combo++;p.maxCombo=Math.max(p.maxCombo,p.combo);p.score+=JUDGE_POINTS[result]+Math.min(p.combo,50)*2;}
  p[result]++;p.judged++; pushHistory(pid,result,{popup,timingMs:popup&&note&&Number.isFinite(note.delta)?note.delta:null}); updatePlayerHud(pid); updateNoteComparison(note); updateEndlessWarning(pid,result);
}
function showJudgeCharacter(pid,result,timingMs=null){
  const area=$(`judge-character-${pid}`);
  if(!area||result==='miss')return;
  renderJudgeVisual(area,result);
  area.className=`judge-character-pop ${result}`;
  area.classList.remove('is-popping');
  void area.offsetWidth;
  area.classList.add('is-popping');
  const timing=$(`timing-${pid}`);
  if(timing){
    clearTimeout(timing._hideTimer);
    if(Number.isFinite(timingMs)&&result!=='wrong'&&result!=='miss'){
      const abs=Math.round(Math.abs(timingMs));
      if(abs<=8){timing.textContent='JUST';timing.className='timing-feedback just';}
      else{const early=timingMs<0;timing.textContent=`${early?'FAST':'SLOW'} ${abs}ms`;timing.className=`timing-feedback ${early?'fast':'slow'}`;}
      timing.classList.add('is-visible');
      timing._hideTimer=setTimeout(()=>timing.classList.remove('is-visible'),900);
    }else{timing.textContent='';timing.className='timing-feedback';}
  }
  clearTimeout(area._hideTimer);
  area._hideTimer=setTimeout(()=>{
    area.classList.remove('is-popping');
    area.textContent='';
    if(timing){clearTimeout(timing._hideTimer);timing.textContent='';timing.className='timing-feedback';}
  },900);
}
function pushHistory(pid,result,{popup=true,timingMs=null}={}){
  if(popup)showJudgeCharacter(pid,result,timingMs);
  const p=players[pid]; p.history.push(result); if(p.history.length>8)p.history.shift();
  const rollCharacters={
    'roll-perfect':'🐰', 'roll-great':'🐱', 'roll-good':'🐥', 'roll-miss':'💤'
  };
  const h=$(`history-${pid}`);
  h.innerHTML=p.history.map((x,index)=>rollCharacters[x]
    ? `<span class="${x} roll-character" data-history-index="${index}" title="${x.toUpperCase()}">${rollCharacters[x]}</span>`
    : `<span class="${x}">${x.toUpperCase()}</span>`).join('');
  const newest=h.lastElementChild;
  if(newest?.classList.contains('roll-character')){
    newest.classList.remove('roll-pop');
    void newest.offsetWidth;
    newest.classList.add('roll-pop');
  }
  const j=$(`judge-${pid}`); if(j){j.textContent='';j.className='player-judge';}
}
function updatePlayerHud(pid){
  const missDisplay=$(`miss-${pid}`);if(missDisplay)missDisplay.textContent=players[pid].miss;
  const p=players[pid], weighted=p.perfect+p.great*.7+p.good*.4, attempts=p.judged+p.wrong, accuracy=attempts?Math.round(weighted/attempts*100):100;
  $(`score-${pid}`).textContent=p.score.toLocaleString(); $(`combo-${pid}`).textContent=p.combo; $(`accuracy-${pid}`).textContent=`${accuracy}%`;
}
function updateNoteComparison(note){
  const selector=`.seq-cell[data-part="${note.partId}"][data-step="${note.step}"]`; document.querySelectorAll(selector).forEach(c=>c.classList.add(`judged-${note.result}`));syncTwinRollClasses();
}
function markExpired(now){
  const limit=getJudgeWindows().good;
  Object.values(players).forEach(p=>{ if(p.id==='p2'&&!twoPlayerMode)return; p.notes.forEach(n=>{if(!n.judged&&now>n.targetTime+limit){n.judged=true;n.result='miss';applyJudge(p.id,'miss',n,{popup:false});}}); });
}
function evaluateCompletedRolls(now){
  Object.values(players).forEach(p=>{ if(p.id==='p2'&&!twoPlayerMode)return;
    const ids=[...new Set(p.notes.filter(n=>n.rollId&&n.targetTime+getJudgeWindows().good<now).map(n=>n.rollId))];
    ids.forEach(id=>{ if(p.rollResults.some(r=>r.id===id))return; const ns=p.notes.filter(n=>n.rollId===id); if(ns.some(n=>!n.judged))return;
      const score=ns.reduce((s,n)=>s+({perfect:1,great:.75,good:.45,miss:0}[n.result]||0),0)/ns.length;
      const result=score>=.9?'perfect':score>=.7?'great':score>=.45?'good':'miss'; p.rollResults.push({id,result}); pushHistory(p.id,`roll-${result}`,{popup:result!=='miss'});
    });
  });
}
function appendEndlessBlock(startTime,absoluteBase){
  const pattern=PATTERNS[currentPatternIndex];
  players.p1.notes.push(...buildNoteSchedule(pattern,startTime,absoluteBase));
  players.p2.notes.push(...buildNoteSchedule(pattern,startTime,absoluteBase));
}
function completeNormalGame(){
  if(endlessMode||gameFinalizing||appState!==APP_STATE.PLAYING)return;
  gameFinalizing=true;clearTimeout(timerId);clearInterval(normalEndWatchdog);normalEndWatchdog=null;
  // Show Result first. Even if aggregation later fails, the game can no longer remain frozen on the play screen.
  setAppState(APP_STATE.RESULT);document.body.classList.remove('memory-hidden','play-session');
  $('result-modal').hidden=false;$('result-pass-panel').hidden=true;$('btn-next-rhythm').hidden=true;if($('btn-preview-next'))$('btn-preview-next').hidden=true;
  $('result-kicker').textContent='集計中';$('result-rank').textContent='RESULT';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    try{markAllRemaining();}catch(error){console.error('Final note cleanup failed',error);}
    try{finishGame(true);}catch(error){
      console.error('Forced Result transition failed',error);
      $('result-kicker').textContent='CHALLENGE RESULT';$('result-rank').textContent='RESULT';
      setControlsLocked(false);gameFinalizing=false;
    }
  }));
}
function tick(){
  if(appState!==APP_STATE.PLAYING||endlessFinishing)return;
  const now=performance.now(); markExpired(now); evaluateCompletedRolls(now);
  const current=absoluteStep%16,barInBlock=Math.floor(absoluteStep/16),pattern=phrasePlan[barInBlock]||PATTERNS[currentPatternIndex];if(current===0)showPhraseBar(barInBlock);
  stepCounter.textContent=endlessMode?`ENDLESS ${endlessRound} | ${barInBlock+1}小節目 | BPM ${bpm}`:`${barInBlock+1}小節目 | ${Math.floor(current/4)+1}拍目`;
  document.querySelectorAll('.current-step').forEach(e=>e.classList.remove('current-step'));document.querySelectorAll('.current-target-row').forEach(e=>e.classList.remove('current-target-row'));document.querySelectorAll('.practice-target-pad').forEach(e=>e.classList.remove('practice-target-pad'));
  if(activeLearningLevel==='guide')highlightSequencerTargets(current);
  if(!duoStepPracticeLoop&&activeLearningLevel==='guide'&&$('guide-sound-toggle').checked) Object.entries(pattern.tracks).forEach(([part,steps])=>{if(steps.includes(current))synth.play(part,.45);});
  absoluteStep++; endlessTotalSteps++; updateProgress();

  if(absoluteStep>=TOTAL_STEPS){
    if(!endlessMode){timerId=setTimeout(completeNormalGame,Math.max(350,getJudgeWindows().good+180));return;}
    const oldStepMs=getStepMs();
    const nextBlockStart=sequenceStartTime+TOTAL_STEPS*oldStepMs;
    bpm=Math.min(ENDLESS_BPM_MAX,bpm+ENDLESS_BPM_RISE);
    bpmDisplay.textContent=bpm; $('live-bpm-display').textContent=bpm;
    endlessRound++;absoluteStep=0;sequenceStartTime=nextBlockStart;refreshPhrasePlan();showPhraseBar(0);
    appendEndlessBlock(nextBlockStart,endlessTotalSteps);
    timerId=setTimeout(tick,Math.max(0,nextBlockStart-performance.now()));
    return;
  }
  timerId=setTimeout(tick,Math.max(0,sequenceStartTime+absoluteStep*getStepMs()-performance.now()));
}
function updateProgress(){
  const pct=Math.min(100,absoluteStep/TOTAL_STEPS*100);
  $('game-progress-fill').style.width=`${pct}%`; $('game-progress-playhead').style.left=`${pct}%`;
  document.querySelector('.game-progress').setAttribute('aria-valuenow',String(absoluteStep));
  $('bars-display').textContent=endlessMode?`${Math.floor(absoluteStep/16)} / 4　ROUND ${endlessRound}`:`${Math.min(GAME_BARS,Math.floor(absoluteStep/16))} / ${GAME_BARS}`;
  $('mode-display').textContent=endlessMode?'RALLY':'TIME'; $('live-bpm-display').textContent=bpm;
}
function markAllRemaining(){ Object.values(players).forEach(p=>{if(p.id==='p2'&&!twoPlayerMode)return;p.notes.forEach(n=>{if(!n.judged){n.judged=true;n.result='miss';applyJudge(p.id,'miss',n,{popup:false});}});}); }

function setCountInMessage(message){
 const label=$('count-in-label');if(label)label.textContent=message;
}
async function runCountdown(session){
  if(session!==gameSessionId)return null;
  $('countdown-overlay').hidden=true;
  stepCounter.textContent='いつでも始められます';
  return performance.now()+40;
}
function getPausePattern(bar=pausePracticeBar){return phrasePlan[bar]||PATTERNS[currentPatternIndex];}
function getPausePartsAtStep(step,bar=pausePracticeBar){return Object.entries(getPausePattern(bar).tracks).filter(([,steps])=>steps.includes(step)).map(([part])=>part);}
function findNextPauseNotePosition(fromBar,fromStep,includeCurrent=false){const totalBars=Math.max(1,phrasePlan.length||GAME_BARS),startAbsolute=fromBar*16+fromStep;for(let offset=includeCurrent?0:1;offset<=totalBars*16;offset++){const absolute=(startAbsolute+offset)%(totalBars*16),bar=Math.floor(absolute/16),step=absolute%16;if(getPausePartsAtStep(step,bar).length)return {bar,step};}return {bar:0,step:0};}
function showPausePracticeStep(position){pausePracticeBar=position.bar;pausePracticeStep=position.step;if(displayedPhraseBar!==pausePracticeBar)showPhraseBar(pausePracticeBar);const parts=getPausePartsAtStep(pausePracticeStep,pausePracticeBar);pausePracticeRemaining.p1=new Set(parts);pausePracticeRemaining.p2=new Set(twoPlayerMode?parts:[]);highlightSequencerTargets(pausePracticeStep);$('pause-count-display').textContent=`一時停止 ${pausePracticeBar+1}/${GAME_BARS}小節　STEP ${pausePracticeStep+1}　${getPausePattern().name}　${parts.map(getResultPartLabel).join(' + ')}`;}
function handlePausePracticeHit(pid,partId){if(appState!==APP_STATE.PAUSED)return false;if(pid==='p2'&&!twoPlayerMode)return true;playPlayerSound(pid,partId,1);const remaining=pausePracticeRemaining[pid];if(!remaining.has(partId)){const pad=$(`pads-${pid}`)?.querySelector(`[data-id="${partId}"]`);if(pad){pad.classList.add('static-wrong');setTimeout(()=>pad.classList.remove('static-wrong'),180);}return true;}remaining.delete(partId);const pad=$(`pads-${pid}`)?.querySelector(`[data-id="${partId}"]`);if(pad)pad.classList.remove('practice-target-pad');const active=twoPlayerMode?['p1','p2']:['p1'];if(active.every(id=>pausePracticeRemaining[id].size===0)){document.querySelectorAll('.current-step').forEach(cell=>cell.classList.add('static-correct'));const next=findNextPauseNotePosition(pausePracticeBar,pausePracticeStep);setTimeout(()=>{document.querySelectorAll('.static-correct').forEach(cell=>cell.classList.remove('static-correct'));showPausePracticeStep(next);},150);}return true;}
function clearPausePractice(){document.querySelectorAll('.current-step,.practice-target-pad,.static-correct,.static-wrong').forEach(el=>el.classList.remove('current-step','practice-target-pad','static-correct','static-wrong'));}
function rebuildPlayerAfterRewind(player,rewindStep,resumeTime){
  const wrongCount=player.wrong;
  player.notes.forEach(note=>{
    if(note.absolute>=rewindStep){note.judged=false;note.result=null;note.delta=null;}
    note.targetTime=resumeTime+(note.absolute-rewindStep)*getStepMs();
  });
  player.score=0;player.combo=0;player.maxCombo=0;player.perfect=0;player.great=0;player.good=0;player.miss=0;player.judged=0;player.wrong=wrongCount;player.history=[];player.missStreak=0;player.warningLevel=0;
  player.notes.filter(note=>note.absolute<rewindStep&&note.judged&&note.result).sort((a,b)=>a.absolute-b.absolute).forEach(note=>{
    const result=note.result;
    if(result==='miss')player.combo=0;
    else{player.combo++;player.maxCombo=Math.max(player.maxCombo,player.combo);player.score+=JUDGE_POINTS[result]+Math.min(player.combo,50)*2;}
    player[result]++;player.judged++;player.history.push(result);if(player.history.length>8)player.history.shift();
  });
  player.combo=0;
  player.rollResults=player.rollResults.filter(result=>{const bar=Number(String(result.id).split('-')[0]);return Number.isFinite(bar)&&bar*16<rewindStep;});
  updatePlayerHud(player.id);
  const history=$(`history-${player.id}`);if(history)history.innerHTML='';
  const warning=$(`warning-${player.id}`);if(warning){warning.textContent='';warning.className='player-warning';}
}
function prepareBarStartResume(resumeTime){
  const interruptedBar=Math.min(GAME_BARS-1,Math.floor(absoluteStep/16));
  pauseResumeStep=interruptedBar*16;
  absoluteStep=pauseResumeStep;
  sequenceStartTime=resumeTime-pauseResumeStep*getStepMs();
  normalGameDeadline=sequenceStartTime+TOTAL_STEPS*getStepMs()+1000;
  Object.values(players).forEach(player=>rebuildPlayerAfterRewind(player,pauseResumeStep,resumeTime));
  displayedPhraseBar=-1;showPhraseBar(interruptedBar);updateProgress();
  $('pause-count-display').textContent=`復帰先 ${interruptedBar+1}/${GAME_BARS}小節の先頭`;
}
let tapTempoTimes=[];
function resetTapTempo(){tapTempoTimes=[];const n=$('tap-tempo-count');if(n)n.textContent='0/4';}
function isStepGame(){return duoStepRace.active||isDuoStepStyleSelected();}
function canChangeTapTempo(){return !isStepGame()&&(appState===APP_STATE.PRACTICE||appState===APP_STATE.PRACTICE_PAUSED||appState===APP_STATE.PAUSED||gameWaitingForFirstHit||duoRallyWarmup);}
function restartWaitingKickAtCurrentBpm(){if(gameWaitingForFirstHit){stopGameFirstHitPulse();const pulse=()=>{if(!gameWaitingForFirstHit){stopGameFirstHitPulse();return;}playWaitingKick();};pulse();gameFirstHitPulse=setInterval(pulse,60000/bpm);}if(practiceWaitingForFirstHit)startPracticeKickPulse();}
function handleTapTempo(){if(!canChangeTapTempo())return;const now=performance.now();if(tapTempoTimes.length&&now-tapTempoTimes.at(-1)>2000)tapTempoTimes=[];tapTempoTimes.push(now);const n=$('tap-tempo-count');if(n)n.textContent=`${tapTempoTimes.length}/4`;if(tapTempoTimes.length<4)return;const d=tapTempoTimes.slice(1).map((t,i)=>t-tapTempoTimes[i]),m=60000/(d.reduce((a,b)=>a+b,0)/d.length),preset=m<97?75:m<135?120:150;setBaseBpm(preset);bpm=preset;restartWaitingKickAtCurrentBpm();const out=$('tap-tempo-bpm');if(out)out.textContent=`${preset} BPM`;const live=$('live-bpm-display');if(live)live.textContent=preset;showShortcutFeedback(`タップテンポ：${preset} BPM`);tapTempoTimes=[];if(n)n.textContent='✓';setTimeout(resetTapTempo,900);}
function canChangeStepRhythmCount(){return isStepGame()&&(!duoStepRace.active||duoStepRace.phase==='practice');}
function cycleStepRhythmCount(){
 if(!canChangeStepRhythmCount())return;
 const values=[3,5,8],current=values.indexOf(stepRaceRhythmCount),next=values[(Math.max(0,current)+1)%values.length];
 stepRaceRhythmCount=next;duoStepSettingIndex=values.indexOf(next);
 if(duoStepRace.active)duoStepRace.total=next;
 const label=$('step-rhythm-count-label');if(label)label.textContent=`${next}リズム`;
 showShortcutFeedback(`ステップ：${next}リズム`);
}
function updateGameMenuBar(){
 const stepGame=isStepGame(),tap=$('tap-tempo'),tapBpm=$('tap-tempo-bpm');if(tap){tap.hidden=stepGame;tap.disabled=!canChangeTapTempo();}if(tapBpm){tapBpm.hidden=stepGame;tapBpm.textContent=`${bpm} BPM`;}const stepCount=$('step-rhythm-count'),stepLabel=$('step-rhythm-count-label');if(stepCount){stepCount.hidden=!stepGame;stepCount.disabled=!canChangeStepRhythmCount();}if(stepLabel)stepLabel.textContent=`${stepRaceRhythmCount}リズム`;
 const paused=appState===APP_STATE.PAUSED||appState===APP_STATE.PRACTICE_PAUSED;
 const practicing=appState===APP_STATE.PRACTICE||(duoStepRace.active&&duoStepRace.phase==='practice');
 const esc=$('touch-esc'),space=$('touch-space'),rhythmControl=$('rhythm-change-control');
 if(esc)esc.innerHTML=paused?'<kbd>Esc</kbd> タイトルへ':'<kbd>Esc</kbd> 一時停止';
 if(space){const stepMode=duoStepRace.active||isDuoStepStyleSelected();space.innerHTML=paused?'<kbd>Space</kbd> 再開':(practicing||stepMode)?'<kbd>Space</kbd> 本番開始':'<kbd>Space</kbd> いつでも開始';}
 updateSessionStatus();
 if(rhythmControl){const enabled=practicing;rhythmControl.classList.toggle('is-disabled',false);rhythmControl.querySelectorAll('[data-rhythm-change]').forEach(button=>button.disabled=!enabled);const opener=$('game-rhythm-list-open');if(opener)opener.disabled=false;}
}
function emergencyPause(){
  if(appState!==APP_STATE.PLAYING)return;
  clearTimeout(timerId);
  if(duoStepRace.active){duoStepRace.phase='paused';duoStepRace.locked=true;}
  pauseStartedAt=performance.now();pauseCount++;
  clearPausePractice();
  $('pause-count-display').textContent='一時停止';
  setAppState(APP_STATE.PAUSED);
  openSharedPause();updateGameMenuBar();
}
async function resumeGame(){
  if(appState!==APP_STATE.PAUSED) return;
  if(duoStepPracticeLoop){clearPausePractice();$('pause-overlay').hidden=true;$('countdown-overlay').hidden=true;setAppState(APP_STATE.PLAYING);updateGameMenuBar();duoStepRace.locked=false;return;}
  if(duoStepRace.active){clearPausePractice();const token=duoStepRace.token;$('pause-overlay').hidden=true;if(await runDuoStepCountIn(token,'RESUME')){setAppState(APP_STATE.PLAYING);updateGameMenuBar();setDuoStepArenaVisible(true);paintDuoStepPlayer('p1');paintDuoStepPlayer('p2');duoStepRace.phase='playing';duoStepRace.locked=false;renderDuoStepStatus();}return;}
  clearPausePractice();
  displayedPhraseBar=-1;showPhraseBar(Math.min(GAME_BARS-1,Math.floor(absoluteStep/16)));
  const session=gameSessionId;
  const beatMs=60000/bpm;
  const text=$('countdown-text');
  const dots=[...document.querySelectorAll('[data-count-beat]')];
  $('pause-overlay').hidden=true;
  $('countdown-overlay').hidden=false;
  dots.forEach(d=>d.className='');

  const countStart=performance.now()+120;
  const resumeTime=countStart+beatMs*4;
  for(let beat=1;beat<=4;beat++){
    if(session!==gameSessionId || appState!==APP_STATE.PAUSED) return;
    await wait(Math.max(0,countStart+(beat-1)*beatMs-performance.now()));
    if(session!==gameSessionId || appState!==APP_STATE.PAUSED) return;
    text.textContent=beat;
    dots.forEach((d,i)=>{
      d.classList.toggle('active',i===beat-1);
      d.classList.toggle('passed',i<beat-1);
    });
    synth.play(beat===1?'cowbell':'rim',.65);
  }
  await wait(Math.max(0,resumeTime-performance.now()));
  if(session!==gameSessionId || appState!==APP_STATE.PAUSED) return;

  prepareBarStartResume(resumeTime);
  $('countdown-overlay').hidden=true;
  setAppState(APP_STATE.PLAYING);updateGameMenuBar();
  timerId=setTimeout(tick,0);
}
function abortPausedGame(){
  closeSharedPause();clearPausePractice();
  stopGame();
  window.scrollTo(0,0);
}
function clearPractice(){
  practiceWaitingForFirstHit=false;practiceStarted=false;practiceCountInActive=false;stopPracticeKickPulse();practiceSessionId++;clearTimeout(practiceTimer);practiceTimer=null;if(practiceBanner)practiceBanner.hidden=true;if($('practice-pause-dialog'))$('practice-pause-dialog').hidden=true;
}
function resetPracticeLoop(start){
  absoluteStep=0;sequenceStartTime=start;
  players.p1.notes=buildNoteSchedule(PATTERNS[currentPatternIndex],start,0).filter(n=>n.bar===0);
  players.p2.notes=buildNoteSchedule(PATTERNS[currentPatternIndex],start,0).filter(n=>n.bar===0);
}
function practiceTick(session){
  if(session!==practiceSessionId||appState!==APP_STATE.PRACTICE)return;
  const now=performance.now();markExpired(now);evaluateCompletedRolls(now);
  const current=absoluteStep%16,pattern=PATTERNS[currentPatternIndex];
  stepCounter.textContent=`練習 | ${Math.floor(current/4)+1}拍目`;
  highlightSequencerTargets(current);
  if($('guide-sound-toggle').checked)Object.entries(pattern.tracks).forEach(([part,steps])=>{if(steps.includes(current))synth.play(part,.38);});
  absoluteStep++;$('game-progress-fill').style.width=`${absoluteStep/16*100}%`;$('game-progress-playhead').style.left=`${absoluteStep/16*100}%`;
  if(absoluteStep>=16){
    const nextStart=sequenceStartTime+16*getStepMs();
    if(isConnectStyleSelected())loadPattern((currentPatternIndex+1)%PATTERNS.length);
    renderNextBarPreview(0);resetPlayers();resetPracticeLoop(nextStart);renderPlayerPads();
  }
  practiceTimer=setTimeout(()=>practiceTick(session),Math.max(0,sequenceStartTime+absoluteStep*getStepMs()-performance.now()));
}
function startPractice(){
  if(document.activeElement instanceof HTMLElement)document.activeElement.blur();
  clearTimeout(timerId);clearInterval(normalEndWatchdog);normalEndWatchdog=null;closeSharedPause();clearPractice();setControlsLocked(false);setAppState(APP_STATE.TITLE);stopTitlePreview();clearResultAdvance();const session=++practiceSessionId;
  bpm=selectedBaseBpm;bpmSlider.value=bpm;bpmDisplay.textContent=bpm;endlessMode=false;modeSelect.value='game';twoPlayerMode=twoPlayerToggle.checked;
  resetPlayers();lastPartInputTime.p1.clear();lastPartInputTime.p2.clear();activeLearningLevel='guide';
  setAppState(APP_STATE.PRACTICE);renderPlayerPads();renderNextBarPreview(0);setControlsLocked(true);practiceBanner.hidden=false;practiceBanner.classList.remove('practice-running');learningBanner.hidden=true;
  $('result-modal').hidden=true;$('mode-display').textContent='PRACTICE';$('live-bpm-display').textContent=bpm;$('bars-display').textContent='1小節ループ';
  const start=performance.now()+180;resetPracticeLoop(start);window.scrollTo(0,0);
  practiceWaitingForFirstHit=true;practiceStarted=false;practiceCountInActive=false;stepCounter.textContent=`BPM ${bpm}｜いつでも始められます｜パッドを叩くと練習開始`;
  const practiceTitle=$('practice-banner-title'),practiceText=$('practice-banner-text'),practiceStart=$('practice-space-start');if(practiceTitle)practiceTitle.textContent='パッドを叩くと練習開始';if(practiceText)practiceText.textContent='キック音に合わせ、好きなタイミングでパッドを叩いてください。　Esc：設定へ戻る';if(practiceStart){practiceStart.hidden=true;practiceStart.disabled=false;practiceStart.classList.remove('practice-official-start');}
  practiceTimer=null;startPracticeKickPulse();updateSessionStatus();
}
function changePracticePattern(direction){
  if(appState!==APP_STATE.PRACTICE)return;
  ++practiceSessionId;clearTimeout(practiceTimer);practiceTimer=null;practiceCountInActive=false;
  const nextIndex=(currentPatternIndex+direction+PATTERNS.length)%PATTERNS.length;
  loadPattern(nextIndex);resetPlayers();lastPartInputTime.p1.clear();lastPartInputTime.p2.clear();renderPlayerPads();renderNextBarPreview(0);
  absoluteStep=0;practiceStarted=false;practiceWaitingForFirstHit=true;
  const countdown=$('countdown-overlay');if(countdown)countdown.hidden=true;
  stepCounter.textContent=`BPM ${bpm}｜いつでも始められます｜パッドを叩くと練習開始`;
  $('bars-display').textContent=`開始待ち / ${PATTERNS[currentPatternIndex].name}`;
  $('game-progress-fill').style.width='0%';$('game-progress-playhead').style.left='0%';
  highlightSequencerTargets(0);startPracticeKickPulse();updateGameMenuBar();
  showShortcutFeedback(`リズム選択：${PATTERNS[currentPatternIndex].name}｜パッドを叩くまで開始しません`);
}
function getPracticePartsAtStep(step){
  const pattern=PATTERNS[currentPatternIndex];
  return Object.entries(pattern.tracks).filter(([,steps])=>steps.includes(step)).map(([partId])=>partId);
}
function findNextPracticeNoteStep(fromStep,includeCurrent=false){
  for(let offset=includeCurrent?0:1;offset<=16;offset++){
    const step=(fromStep+offset)%16;
    if(getPracticePartsAtStep(step).length)return step;
  }
  return 0;
}
function showStaticPracticeStep(step){
  staticPracticeStep=findNextPracticeNoteStep(step,true);
  const parts=getPracticePartsAtStep(staticPracticeStep);
  staticPracticeRemaining.p1=new Set(parts);
  staticPracticeRemaining.p2=new Set(twoPlayerMode?parts:[]);
  highlightSequencerTargets(staticPracticeStep);
  stepCounter.textContent=`静的練習 | ${Math.floor(staticPracticeStep/4)+1}拍目`;
  $('bars-display').textContent=`正解すると次へ | STEP ${staticPracticeStep+1}`;
  const instruction=parts.map(partId=>DRUM_PARTS.find(part=>part.id===partId)?.name||partId).join(' + ');
  ['p1','p2'].forEach(pid=>{const judge=$(`judge-${pid}`);if(judge){judge.textContent=(pid==='p2'&&!twoPlayerMode)?'':instruction;judge.className='player-judge static-practice-instruction';}});
}
function handleStaticPracticeHit(pid,partId){
  if(appState!==APP_STATE.PRACTICE_PAUSED)return false;
  if(pid==='p2'&&!twoPlayerMode)return true;
  const remaining=staticPracticeRemaining[pid];
  if(!remaining.has(partId)){
    const pad=$(`pads-${pid}`)?.querySelector(`[data-id="${partId}"]`);
    if(pad){pad.classList.add('static-wrong');setTimeout(()=>pad.classList.remove('static-wrong'),180);}
    return true;
  }
  remaining.delete(partId);
  const pad=$(`pads-${pid}`)?.querySelector(`[data-id="${partId}"]`);
  if(pad)pad.classList.remove('practice-target-pad');
  const activePlayers=twoPlayerMode?['p1','p2']:['p1'];
  if(activePlayers.every(id=>staticPracticeRemaining[id].size===0)){
    document.querySelectorAll('.current-step').forEach(cell=>cell.classList.add('static-correct'));
    setTimeout(()=>{
      document.querySelectorAll('.static-correct').forEach(cell=>cell.classList.remove('static-correct'));
      showStaticPracticeStep(findNextPracticeNoteStep(staticPracticeStep));
    },150);
  }
  return true;
}
function pausePractice(){
  if(appState!==APP_STATE.PRACTICE)return;
  practiceSessionId++;clearTimeout(practiceTimer);practiceTimer=null;
  document.querySelectorAll('.current-step,.practice-target-pad').forEach(element=>element.classList.remove('current-step','practice-target-pad'));
  setAppState(APP_STATE.PRACTICE_PAUSED);updateGameMenuBar();
  practiceBanner.hidden=false;document.querySelectorAll('.current-step,.practice-target-pad').forEach(element=>element.classList.remove('current-step','practice-target-pad'));openSharedPause();
  ['p1','p2'].forEach(pid=>{const history=$(`history-${pid}`),warning=$(`warning-${pid}`),character=$(`judge-character-${pid}`);if(history)history.innerHTML='';if(warning)warning.textContent='';if(character){character.innerHTML='';character.className='judge-character-pop';}});
}
function resumePractice(){
  if(appState!==APP_STATE.PRACTICE_PAUSED)return;
  closeSharedPause();$('practice-pause-dialog').hidden=true;setAppState(APP_STATE.PRACTICE);updateGameMenuBar();renderNextBarPreview(0);practiceBanner.hidden=false;
  resetPlayers();lastPartInputTime.p1.clear();lastPartInputTime.p2.clear();renderPlayerPads();
  const session=++practiceSessionId,start=performance.now()+180;
  resetPracticeLoop(start);
  practiceTimer=setTimeout(()=>practiceTick(session),Math.max(0,start-performance.now()));
}
function exitPausedPractice(){
  if(appState!==APP_STATE.PRACTICE_PAUSED)return;
  closeSharedPause();clearPractice();setControlsLocked(false);setAppState(APP_STATE.TITLE);renderPlayerPads();updateWizardStartChoice();window.scrollTo(0,0);
}
function changePracticePattern(direction){
  if(appState!==APP_STATE.PRACTICE)return;
  ++practiceSessionId;clearTimeout(practiceTimer);practiceTimer=null;practiceCountInActive=false;
  const nextIndex=(currentPatternIndex+direction+PATTERNS.length)%PATTERNS.length;
  loadPattern(nextIndex);resetPlayers();lastPartInputTime.p1.clear();lastPartInputTime.p2.clear();renderPlayerPads();renderNextBarPreview(0);
  absoluteStep=0;practiceStarted=false;practiceWaitingForFirstHit=true;
  const countdown=$('countdown-overlay');if(countdown)countdown.hidden=true;
  stepCounter.textContent=`BPM ${bpm}｜いつでも始められます｜パッドを叩くと練習開始`;
  $('bars-display').textContent=`開始待ち / ${PATTERNS[currentPatternIndex].name}`;
  $('game-progress-fill').style.width='0%';$('game-progress-playhead').style.left='0%';
  highlightSequencerTargets(0);startPracticeKickPulse();updateGameMenuBar();
  showShortcutFeedback(`リズム選択：${PATTERNS[currentPatternIndex].name}｜パッドを叩くまで開始しません`);
}
function leavePracticeToTitle(){
  if(appState!==APP_STATE.PRACTICE)return;clearPractice();setControlsLocked(false);setAppState(APP_STATE.TITLE);renderPlayerPads();window.scrollTo(0,0);
}
async function startPracticeWithCountdown(){
  if(appState!==APP_STATE.PRACTICE||practiceStarted||practiceCountInActive)return;
  beginPracticeOnFirstHit();return;
  practiceCountInActive=true;practiceWaitingForFirstHit=false;
  setCountInMessage('練習開始');
  const session=practiceSessionId,overlay=$('countdown-overlay'),text=$('countdown-text'),dots=[...document.querySelectorAll('[data-count-beat]')],beatMs=60000/bpm;
  const practiceStart=$('practice-space-start');if(practiceStart)practiceStart.disabled=true;
  // The countdown temporarily owns the foreground; do not leave the practice dialog visible beneath it.
  if(practiceBanner)practiceBanner.hidden=true;
  if(overlay)overlay.hidden=false;dots.forEach(d=>d.className='');
  for(let beat=1;beat<=4;beat++){
    if(session!==practiceSessionId)return;
    if(text)text.textContent=beat;
    dots.forEach((d,i)=>{d.classList.toggle('active',i===beat-1);d.classList.toggle('passed',i<beat-1);});
    synth.play(beat===1?'cowbell':'rim',.65);
    await wait(beatMs);
  }
  if(session!==practiceSessionId)return;
  if(overlay)overlay.hidden=true;
  const style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal';
  if(style==='duo-step'){
    duoStepPracticeLoop=true;duoStepPracticeOfficialQueued=false;duoStepPracticeMatch=1;document.body.classList.add('duo-step-practice-active');
    clearPractice();setControlsLocked(false);setAppState(APP_STATE.TITLE);
    setTimeout(()=>startDuoStepRace(),80);return;
  }
  if(style==='duo-endless'){
    duoRallyWarmup=true;duoRallyOfficialQueued=false;duoRallyWarmupMatch=1;skipNextGameCountdown=true;document.body.classList.add('duo-rally-practice-active');
    clearPractice();setControlsLocked(false);
    wizardGameMode='endless';modeSelect.value='endless';endlessMode=true;endlessSoloRequested=false;twoPlayerToggle.checked=true;twoPlayerMode=true;
    startGame({allowPracticeTransition:true}).catch(handleError);return;
  }
  practiceCountInActive=false;practiceStarted=true;if(practiceBanner){practiceBanner.hidden=false;practiceBanner.classList.add('practice-running');}
  const start=performance.now()+40;resetPracticeLoop(start);
  stepCounter.textContent='練習中｜Space：本番開始　Esc：設定へ';
  const practiceTitle=$('practice-banner-title'),practiceText=$('practice-banner-text');if(practiceTitle)practiceTitle.textContent='練習中';if(practiceText)practiceText.textContent='↑↓：リズム変更　Esc：設定へ戻る';if(practiceStart){practiceStart.hidden=false;practiceStart.disabled=false;practiceStart.innerHTML='<kbd>Space</kbd> 本番開始';practiceStart.classList.add('practice-official-start');}
  practiceTimer=setTimeout(()=>practiceTick(session),Math.max(0,start-performance.now()));
}
function startGameFromPractice(){
  if(appState!==APP_STATE.PRACTICE)return;
  const style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal';
  clearPractice();setControlsLocked(false);renderPlayerPads();
  if(style==='duo-step'){
    setAppState(APP_STATE.TITLE);setTimeout(()=>startDuoStepRace(),0);return;
  }
  if(style==='duo-endless'){
    duoRallyWarmup=false;duoRallyOfficialQueued=false;duoRallyWarmupMatch=1;
    wizardGameMode='endless';modeSelect.value='endless';endlessMode=true;endlessSoloRequested=false;twoPlayerToggle.checked=true;twoPlayerMode=true;
    startGame({allowPracticeTransition:true}).catch(handleError);return;
  }
  wizardGameMode='normal';modeSelect.value='game';endlessMode=false;
  startGame({allowPracticeTransition:true}).catch(handleError);
}

function isDuoStepStyleSelected(){return (WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal')==='duo-step';}
function syncDuoStepModeClass(){const selected=isDuoStepStyleSelected();document.body.classList.toggle('duo-step-selected',selected);if(appState===APP_STATE.TITLE)document.body.classList.remove('duo-step-mode','duo-step-racing');}
function isConnectStyleSelected(){return (WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal').endsWith('-connect');}
function applyLearningLevelVisibility(){
  const connect=isConnectStyleSelected();
  document.body.classList.toggle('level-hide-pattern-name',connect&&activeLearningLevel==='challenge');
  document.body.classList.toggle('level-pattern-name-only',connect&&activeLearningLevel==='memory');
  document.body.classList.toggle('level-one-bar-ahead',connect&&activeLearningLevel==='guide');
}
function updateLevelChoicesForPlayStyle(){
  const connect=isConnectStyleSelected(),stepMode=isDuoStepStyleSelected();
  if(stepMode){const defs={guide:['すくなめ　3リズム','短めの3リズムで対戦'],challenge:['ふつう　5リズム','標準の5リズムで対戦'],memory:['おおめ　8リズム','たっぷり8リズムで対戦']};document.querySelectorAll('[data-wizard-level]').forEach(button=>{const d=defs[button.dataset.wizardLevel];button.querySelector('strong').textContent=d[0];button.querySelector('small').textContent=d[1];});chooseWizardLevel(learningLevel.value);return; }
  const defs=connect?{guide:['LEVEL 1　1小節前に表示','次の小節のリズムを1小節前から確認して叩く'],challenge:['LEVEL 2　パターン名なし','パターン名を隠し、譜面を見て叩く'],memory:['LEVEL 3　パターン名のみ','譜面を隠し、パターン名だけを手掛かりに叩く']}:{guide:['LEVEL 1　見て聴いて','譜面を見て、お手本音を聴きながら叩く'],challenge:['LEVEL 2　ガイド音なし','譜面を見て、お手本音なしで叩く'],memory:['LEVEL 3　記憶のみ','5秒で譜面を覚え、その後は記憶だけで叩く']};
  document.querySelectorAll('[data-wizard-level]').forEach(button=>{const d=defs[button.dataset.wizardLevel];button.querySelector('strong').textContent=d[0];button.querySelector('small').textContent=d[1];});
  chooseWizardLevel(learningLevel.value);
}
async function startGame(options={}){if(document.activeElement instanceof HTMLElement)document.activeElement.blur();clearPractice();stopTitlePreview();bpm=selectedBaseBpm;bpmSlider.value=bpm;bpmDisplay.textContent=bpm;
  if(isBusy()&&!((options.allowPracticeTransition&&appState===APP_STATE.PRACTICE)||(options.allowCompetitiveTransition&&appState===APP_STATE.PLAYING)))return; const session=++gameSessionId; pauseCount=0; pauseStartedAt=0; endlessMode=modeSelect.value==='endless'; endlessRound=1; endlessTotalSteps=0; endlessWinner=null; endlessFinishing=false;gameFinalizing=false; resetPlayers();lastPartInputTime.p1.clear();lastPartInputTime.p2.clear(); absoluteStep=0; ['p1','p2'].forEach(pid=>{ $(`score-${pid}`).textContent='0'; $(`combo-${pid}`).textContent='0'; $(`accuracy-${pid}`).textContent='100%'; const missDisplay=$(`miss-${pid}`);if(missDisplay)missDisplay.textContent='0'; $(`judge-${pid}`).textContent='READY'; $(`judge-${pid}`).className='player-judge'; $(`history-${pid}`).innerHTML=''; $(`judge-character-${pid}`).innerHTML=''; $(`judge-character-${pid}`).className='judge-character-pop'; $(`warning-${pid}`).textContent=''; $(`warning-${pid}`).className='player-warning'; }); $('game-progress-fill').style.width='0%'; $('game-progress-playhead').style.left='0%'; $('bars-display').textContent='0 / 4'; $('live-bpm-display').textContent=bpm; $('mode-display').textContent=endlessMode?'RALLY':'TIME'; twoPlayerMode=endlessMode?!endlessSoloRequested:twoPlayerToggle.checked; if(endlessMode)twoPlayerToggle.checked=twoPlayerMode; updateSessionStatus(); activeLearningLevel=learningLevel.value; const connectLevelMode=isConnectStyleSelected(); $('guide-sound-toggle').checked=activeLearningLevel==='guide'; applyLearningLevelVisibility(); renderPlayerPads(); setControlsLocked(true); heroStart.disabled=true; endlessSoloStart.disabled=true; endlessStart.disabled=true; heroStart.textContent='準備中...'; $('result-modal').hidden=true; learningBanner.hidden=false; document.body.classList.remove('memory-hidden');
  refreshPhrasePlan();displayedPhraseBar=-1;showPhraseBar(0);
  if(!connectLevelMode&&activeLearningLevel==='memory'){setAppState(APP_STATE.MEMORIZE);learningPhase.textContent='記憶タイム';learningInstruction.textContent='必要なパッドと譜面を5秒で覚えよう';for(let s=5;s>=1;s--){if(session!==gameSessionId)return;$('judge-p1').textContent=`MEMORIZE ${s}`;$('judge-p2').textContent=`MEMORIZE ${s}`;await wait(1000);}}
  if(session!==gameSessionId)return;
  skipNextGameCountdown=false;setAppState(APP_STATE.PLAYING);
  learningPhase.textContent='開始待機中';learningInstruction.textContent='いつでも始められます。ドラムパッドを叩くと本番開始です。';window.scrollTo(0,0);
  const firstHit=await waitForGameFirstHit(session);if(!firstHit||session!==gameSessionId)return;
  const start=performance.now()+40;sequenceStartTime=start;showPhraseBar(0);
  players.p1.notes=buildPhraseSchedule(start,0);players.p2.notes=buildPhraseSchedule(start,0);
  document.body.classList.toggle('memory-hidden',!connectLevelMode&&activeLearningLevel==='memory');
  if(connectLevelMode){learningPhase.textContent=activeLearningLevel==='guide'?'1小節前に表示':activeLearningLevel==='challenge'?'パターン名なし':'パターン名のみ';learningInstruction.textContent=activeLearningLevel==='guide'?'次の小節を予告します。':activeLearningLevel==='challenge'?'譜面を見て叩こう。':'パターン名からリズムを思い出して叩こう。';}
  else{learningPhase.textContent=activeLearningLevel==='guide'?'見て聴いて':activeLearningLevel==='challenge'?'ガイド音なし':'記憶のみ';learningInstruction.textContent=activeLearningLevel==='guide'?'譜面とお手本音を使って叩こう。':activeLearningLevel==='challenge'?'譜面だけを頼りに叩こう。':'覚えたリズムを記憶だけで叩こう。';}
  beginReplayCapture();
  heroStart.textContent='チャレンジ中...';
  judgeHit(firstHit.pid,firstHit.partId);
  window.scrollTo(0,0);
  timerId=setTimeout(tick,Math.max(0,start-performance.now()));
  clearInterval(normalEndWatchdog);normalEndWatchdog=null;
  if(!endlessMode){
    normalGameDeadline=start+TOTAL_STEPS*getStepMs()+Math.max(700,getJudgeWindows().good+350);
    normalEndWatchdog=setInterval(()=>{
      if(session!==gameSessionId||endlessMode){clearInterval(normalEndWatchdog);normalEndWatchdog=null;return;}
      if(appState===APP_STATE.PLAYING&&performance.now()>=normalGameDeadline)completeNormalGame();
    },150);
  }
}

function getResultTrophy(accuracy){
 if(accuracy>=90)return {tier:'gold',icon:'🏆',name:'GOLD TROPHY'};
 if(accuracy>=80)return {tier:'silver',icon:'🏆',name:'SILVER TROPHY'};
 if(accuracy>=70)return {tier:'bronze',icon:'🏆',name:'BRONZE TROPHY'};
 return {tier:'none',icon:'☆',name:'KEEP TRYING'};
}
function renderSharedResultOverview(summaries){
 const representative=summaries.length>1?summaries.reduce((best,item)=>item.score>best.score?item:best,summaries[0]):summaries[0];
 const trophy=getResultTrophy(representative.accuracy),node=$('result-trophy');
 node.className=`result-trophy ${trophy.tier}`;node.querySelector('.result-trophy-icon').textContent=trophy.icon;$('result-trophy-name').textContent=trophy.name;
 $('result-overview-combo').textContent=representative.maxCombo;
 $('result-overview').hidden=false;$('result-detail-panel').hidden=true;$('btn-result-detail').textContent='詳しいスコア';
}
function setResultDetailOpen(open){
 const overview=$('result-overview'),detail=$('result-detail-panel');if(!overview||!detail)return;
 overview.hidden=!!open;detail.hidden=!open;$('btn-result-detail').textContent=open?'概要へ戻る':'詳しいスコア';
 if(open)stopResultAutoScroll();else setTimeout(startResultAutoScroll,100);
}
function toggleResultDetail(){setResultDetailOpen(!$('result-overview').hidden);}

function resultSummary(pid){ const p=players[pid], weighted=p.perfect+p.great*.7+p.good*.4, attempts=p.judged+p.wrong; return {...p,accuracy:attempts?Math.round(weighted/attempts*100):0}; }
function getResultPartLabel(partId){
  const labels={
    hh_closed:'CLOSE HH', kick:'キック', snare:'スネア',
    hh_open:'OPEN HH', clap:'クラップ', rim:'リム',
    tom_high:'ハイタム', tom_mid:'ロータム', tom_low:'フロア',
    cowbell:'ベル', crash:'クラッシュ', ride:'ライド'
  };
  return labels[partId]||partId;
}
function formatResultNote(note){
  const result=note.result||'miss';
  return `<span class="result-note"><b>${getResultPartLabel(note.partId)}</b> <em class="result-label ${result}">${result.toUpperCase()}</em></span>`;
}
function summarizeRoundNotes(notes){
  const stats={perfect:0,great:0,good:0,miss:0,wrong:0,total:0,accuracy:0};
  notes.forEach(note=>{
    const result=note.result||'miss';
    if(Object.hasOwn(stats,result)) stats[result]++;
    stats.total++;
  });
  const weighted=stats.perfect+stats.great*.7+stats.good*.4;
  stats.accuracy=stats.total?Math.round(weighted/stats.total*100):0;
  return stats;
}
function renderRoundPlayerStats(playerLabel,stats){
  return `<div class="round-player-stats" aria-label="${playerLabel}のラウンド成績"><b>${playerLabel}</b><span class="result-value perfect" title="PERFECT">${stats.perfect}</span><span class="result-value great" title="GREAT">${stats.great}</span><span class="result-value good" title="GOOD">${stats.good}</span><span class="result-value miss" title="MISS">${stats.miss}</span><strong title="ACCURACY">${stats.accuracy}%</strong></div>`;
}
function buildComparison(){
  const p1=resultSummary('p1'), p2=resultSummary('p2'); const active=twoPlayerMode?[p1,p2]:[p1];
  const rows=[]; for(let absolute=0;absolute<TOTAL_STEPS;absolute++){const details=active.map(p=>p.notes.filter(n=>n.absolute===absolute)); if(details.some(ns=>ns.some(n=>n.result==='miss'||n.result==='good'))||details.some(ns=>ns.some(n=>n.result==='perfect'))){rows.push({absolute,details});}}
  const best=active.map(p=>p.notes.filter(n=>n.result==='perfect').length); const misses=active.map(p=>p.notes.filter(n=>n.result==='miss').length);
  const winner=endlessWinner||(twoPlayerMode?(p1.score===p2.score?'引き分け':p1.score>p2.score?'PLAYER 1 WIN':'PLAYER 2 WIN'):'RESULT');
  $('result-rank').textContent=winner; $('result-score').textContent=p1.score.toLocaleString(); $('result-accuracy').textContent=`${p1.accuracy}%`;
  ['perfect','great','good','miss'].forEach(k=>$(`result-${k}`).textContent=p1[k]); $('result-combo').textContent=p1.maxCombo;
  $('result-player-name').textContent='P1'; $('versus-result').hidden=false; $('versus-result').innerHTML=`${twoPlayerMode?`<div class="result-player-overview">${active.map((p,i)=>`<div><b class="result-player-label">P${i+1}</b><span><small>SCORE</small><strong>${p.score.toLocaleString()}</strong></span><em>${p.accuracy}%</em></div>`).join('')}</div>`:''}${endlessMode?`<div class="endless-result-meta">RALLY ${endlessRound} / BPM ${bpm}</div>`:''}<div class="comparison-list"><div class="round-table-header"><span title="ROUND">R</span><span title="PLAYER">PL</span><span title="PERFECT">PF</span><span title="GREAT">GR</span><span title="GOOD">GD</span><span title="MISS">MS</span><span title="ACCURACY">ACC</span></div>${[...new Set(rows.map(r=>Math.floor(r.absolute/16)+1))].map(round=>{
    const roundRows=rows.filter(r=>Math.floor(r.absolute/16)+1===round);
    const roundIndex=round-1;
    const p1RoundNotes=p1.notes.filter(note=>Math.floor(note.absolute/16)===roundIndex);
    const p2RoundNotes=p2.notes.filter(note=>Math.floor(note.absolute/16)===roundIndex);
    const p1Stats=summarizeRoundNotes(p1RoundNotes);
    const p2Stats=summarizeRoundNotes(p2RoundNotes);
    return `<section class="result-round"><div class="result-round-heading"><strong>R${round}</strong></div><div class="round-stat-grid">${renderRoundPlayerStats('P1',p1Stats)}${twoPlayerMode?renderRoundPlayerStats('P2',p2Stats):''}</div></section>`;
  }).join('')}</div>`;
}
function stopResultAutoScroll(){
  if(resultAutoScrollFrame!==null) clearInterval(resultAutoScrollFrame);
  resultAutoScrollFrame=null;
  resultAutoScrollPaused=false;
}
function startResultAutoScroll(){
  stopResultAutoScroll();
  const list=document.querySelector('.comparison-list');
  if(!list) return;
  list.scrollTop=0;
  const maxScroll=Math.max(0,list.scrollHeight-list.clientHeight);
  list.classList.toggle('can-auto-scroll',maxScroll>2);
  if(maxScroll<=2) return;
  let position=0;
  let waiting=true;
  setTimeout(()=>{if(appState===APP_STATE.RESULT&&document.body.contains(list))waiting=false;},2600);
  resultAutoScrollFrame=setInterval(()=>{
    if(appState!==APP_STATE.RESULT||!document.body.contains(list)){
      stopResultAutoScroll();
      return;
    }
    if(resultAutoScrollPaused||waiting) return;
    position+=0.7;
    list.scrollTop=Math.floor(position);
    if(list.scrollTop>=maxScroll-1){
      waiting=true;
      setTimeout(()=>{
        if(appState===APP_STATE.RESULT&&document.body.contains(list)){
          position=0;
          list.scrollTop=0;
          waiting=false;
        }
      },1600);
    }
  },50);
  const pauseTemporarily=()=>{
    resultAutoScrollPaused=true;
    position=list.scrollTop;
    clearTimeout(list._resumeTimer);
    list._resumeTimer=setTimeout(()=>{resultAutoScrollPaused=false;},2200);
  };
  list.addEventListener('wheel',pauseTemporarily,{passive:true});
  list.addEventListener('touchstart',pauseTemporarily,{passive:true});
  list.addEventListener('pointerdown',pauseTemporarily,{passive:true});
}
function closeResultToTitle(){
  if(appState!==APP_STATE.RESULT) return;
  stagePreviewMode=false;stagePreviewBypass=false;document.body.classList.remove('stage-preview-mode');$('btn-retry').hidden=false;
  clearResultAdvance();
  stopResultAutoScroll();
  $('result-modal').hidden=true;
  stopGame();
  window.scrollTo(0,0);
}
function isNormalProgression(){const style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal';return !endlessMode&&modeSelect.value==='game'&&(style==='solo-normal'||style==='solo-connect');}
function getResultInputLabel(partId,index){
  if(resultInputDevice==='midi'){const part=DRUM_PARTS.find(p=>p.id===partId);return `MIDI ${part?.midi?.[0]??'-'}`;}
  if(resultInputDevice==='gamepad')return `PAD ${GAMEPAD_DRUM_BUTTONS[index]??index}`;
  const key=PLAYER_KEYS.p1[index]?.toUpperCase()||'-';return index===2?'D / R':key;
}
function setResultInputDevice(device){resultInputDevice=device;const badge=$('result-input-device');if(badge)badge.textContent=`INPUT: ${device==='midi'?'MIDI':device==='gamepad'?'GAMEPAD':'KEYBOARD'}`;document.querySelectorAll('.result-next-row').forEach((row,index)=>{const key=row.querySelector('.result-part-key');if(key)key.textContent=getResultInputLabel(row.dataset.part,index);});}
function getResultNextParts(){if(resultNextIndex===null)return [];return Object.keys(PATTERNS[resultNextIndex].tracks).sort((a,b)=>PAD_PART_ORDER.indexOf(a)-PAD_PART_ORDER.indexOf(b));}
function findNextResultNoteStep(fromStep,includeCurrent=false){if(resultNextIndex===null)return 0;const tracks=PATTERNS[resultNextIndex].tracks;for(let offset=includeCurrent?0:1;offset<=16;offset++){const step=(fromStep+offset)%16;if(Object.values(tracks).some(steps=>steps.includes(step)))return step;}return 0;}
function showResultStaticStep(step){if(resultNextIndex===null)return;const pattern=PATTERNS[resultNextIndex];resultStaticStep=findNextResultNoteStep(step,true);resultStaticRemaining=new Set(Object.entries(pattern.tracks).filter(([,steps])=>steps.includes(resultStaticStep)).map(([part])=>part));document.querySelectorAll('.result-next-row i').forEach(cell=>{cell.classList.toggle('static-target',+cell.dataset.step===resultStaticStep&&cell.classList.contains('on'));cell.classList.remove('static-correct','static-wrong');});$('result-next-count').textContent=`ステップ試打 STEP ${resultStaticStep+1}　↑↓で選択　→ / Spaceで決定`;}
function handleResultStepHit(partId){if(appState!==APP_STATE.RESULT||resultNextIndex===null||$('result-pass-panel').hidden)return false;synth.play(partId,.55);const selector=`.result-next-row[data-part="${partId}"] i[data-step="${resultStaticStep}"]`,cell=document.querySelector(selector);if(!resultStaticRemaining.has(partId)){if(cell){cell.classList.add('static-wrong');setTimeout(()=>cell.classList.remove('static-wrong'),180);}return true;}resultStaticRemaining.delete(partId);if(cell){cell.classList.remove('static-target');cell.classList.add('static-correct');}if(resultStaticRemaining.size===0)setTimeout(()=>showResultStaticStep(findNextResultNoteStep(resultStaticStep)),150);return true;}
function stopResultPreview(){resultPreviewTimers.forEach(clearTimeout);resultPreviewTimers=[];resultPreviewPlaying=false;const b=$('btn-preview-next');if(b)b.innerHTML='<kbd>P</kbd> 次のリズムを試聴';}
function renderResultNextRoll(pattern){const grid=$('result-next-roll');if(!grid)return;grid.innerHTML='';Object.keys(pattern.tracks).sort((a,b)=>PAD_PART_ORDER.indexOf(a)-PAD_PART_ORDER.indexOf(b)).forEach(partId=>{const row=document.createElement('div');row.className='result-next-row';row.dataset.part=partId;const label=document.createElement('span');label.className='result-part-label';label.textContent=getResultPartLabel(partId);const key=document.createElement('kbd');key.className='result-part-key';key.textContent=getResultInputLabel(partId,Object.keys(pattern.tracks).sort((a,b)=>PAD_PART_ORDER.indexOf(a)-PAD_PART_ORDER.indexOf(b)).indexOf(partId));label.appendChild(key);row.appendChild(label);for(let step=0;step<16;step++){const cell=document.createElement('i');cell.dataset.step=step;cell.dataset.part=partId;if((pattern.tracks[partId]||[]).includes(step))cell.classList.add('on');if(step%4===0)cell.classList.add('beat');row.appendChild(cell);}grid.appendChild(row);});}
function toggleResultPreview(){if(resultNextIndex===null)return;if(resultPreviewPlaying){stopResultPreview();return;}stopResultPreview();resultPreviewPlaying=true;$('btn-preview-next').innerHTML='<kbd>P</kbd> 試聴を停止';const pattern=PATTERNS[resultNextIndex],stepMs=60000/selectedBaseBpm/4;for(let step=0;step<16;step++){resultPreviewTimers.push(setTimeout(()=>{if(!resultPreviewPlaying)return;document.querySelectorAll('.result-next-row i').forEach(x=>x.classList.toggle('play',+x.dataset.step===step));Object.entries(pattern.tracks).forEach(([part,steps])=>{if(steps.includes(step))synth.play(part,.5);});},step*stepMs));document.querySelectorAll('.result-next-row').forEach(row=>{const cells=[...row.querySelectorAll('i')];cells.forEach((cell,i)=>cell.dataset.step=i);});}resultPreviewTimers.push(setTimeout(()=>stopResultPreview(),16*stepMs));}
function getResultMenuButtons(){return [$('btn-result-detail'),$('btn-preview-next'),$('btn-next-rhythm'),$('btn-retry'),$('btn-close-result')].filter(b=>b&&!b.hidden);}
function setResultMenuIndex(index){const buttons=getResultMenuButtons();if(!buttons.length)return;resultMenuIndex=(index+buttons.length)%buttons.length;buttons.forEach((b,i)=>{b.classList.toggle('result-selected',i===resultMenuIndex);b.setAttribute('aria-selected',String(i===resultMenuIndex));});buttons[resultMenuIndex].scrollIntoView({block:'nearest'});}
function activateResultMenu(){const buttons=getResultMenuButtons();buttons[resultMenuIndex]?.click();}
function clearResultAdvance(){stopResultPreview();resultNextIndex=null;}
function getStagePreviewPattern(bar=stagePracticeBar){return phrasePlan[bar]||PATTERNS[currentPatternIndex];}
function getStagePartsAtStep(step,bar=stagePracticeBar){return Object.entries(getStagePreviewPattern(bar).tracks).filter(([,steps])=>steps.includes(step)).map(([part])=>part);}
function findNextStageNotePosition(fromBar,fromStep,includeCurrent=false){const totalBars=Math.max(1,phrasePlan.length||GAME_BARS),startAbsolute=fromBar*16+fromStep;for(let offset=includeCurrent?0:1;offset<=totalBars*16;offset++){const absolute=(startAbsolute+offset)%(totalBars*16),bar=Math.floor(absolute/16),step=absolute%16;if(getStagePartsAtStep(step,bar).length)return {bar,step};}return {bar:0,step:0};}
function showStagePracticeStep(position){const next=typeof position==='number'?findNextStageNotePosition(stagePracticeBar,position,true):position;stagePracticeBar=next.bar;stagePracticeStep=next.step;if(displayedPhraseBar!==stagePracticeBar)showPhraseBar(stagePracticeBar);const parts=getStagePartsAtStep(stagePracticeStep,stagePracticeBar);stagePracticeRemaining.p1=new Set(parts);stagePracticeRemaining.p2=new Set(twoPlayerToggle.checked?parts:[]);highlightSequencerTargets(stagePracticeStep);$('stage-preview-dialog-name').textContent=`${getStagePreviewPattern().name}　${stagePracticeBar+1}/${GAME_BARS}小節　STEP ${stagePracticeStep+1}　${parts.map(getResultPartLabel).join(' + ')}`;}

function getDuoStepGroups(pattern){
  const groups=[];
  for(let step=0;step<16;step++){
    const parts=Object.entries(pattern.tracks).filter(([,steps])=>steps.includes(step)).map(([part])=>part);
    if(parts.length)groups.push({step,parts});
  }
  return groups;
}
function buildDuoStepRoll(pid,pattern){
  const grid=$(`step-race-grid-${pid}`);if(!grid)return;
  grid.innerHTML='';
  activeParts.forEach(partId=>{
    const row=document.createElement('div');row.className='step-race-row';row.dataset.part=partId;
    const label=document.createElement('span'),partName=document.createElement('b'),keyBadge=document.createElement('kbd');
    const partIndex=activeParts.indexOf(partId),key=PLAYER_KEYS[pid]?.[partIndex]||'';
    partName.textContent=getResultPartLabel(partId);keyBadge.textContent=pid==='p1'&&partIndex===2?'D/R':key.toUpperCase();
    label.appendChild(partName);label.appendChild(keyBadge);row.appendChild(label);
    const steps=pattern.tracks[partId]||[];
    for(let step=0;step<16;step++){const cell=document.createElement('i');cell.dataset.part=partId;cell.dataset.step=step;if(steps.includes(step))cell.classList.add('note');if(step%4===0)cell.classList.add('beat');row.appendChild(cell);}
    grid.appendChild(row);
  });
}
function paintDuoStepPlayer(pid){
  const state=duoStepRace.players[pid],grid=$(`step-race-grid-${pid}`);if(!state||!grid)return;
  grid.querySelectorAll('.step-race-row i').forEach(cell=>cell.classList.remove('done','current','wrong'));
  state.groups.forEach((group,index)=>group.parts.forEach(part=>{const cell=grid.querySelector(`[data-part="${part}"][data-step="${group.step}"]`);if(!cell)return;if(index<state.index)cell.classList.add('done');else if(index===state.index&&!state.finished)cell.classList.add('current');}));
  const total=state.groups.length;$(`step-race-progress-${pid}`).textContent=`${Math.min(state.index,total)} / ${total}`;
}
function clearDuoStepTrial(){
  const panel=$('duo-step-trial');
  if(panel){panel.hidden=true;panel.style.display='none';}
  document.body.classList.remove('duo-step-trial-active','duo-step-trial-overlay','duo-step-practice-active');
}
function createDuoStepPlayer(groups){return {groups,index:0,remaining:new Set(groups[0]?.parts||[]),finished:groups.length===0};}
function setDuoStepArenaVisible(visible){
  document.body.classList.toggle('duo-step-mode',visible);
  document.body.classList.toggle('duo-step-racing',visible);
  ['p1','p2'].forEach(pid=>{const roll=$(`step-race-roll-${pid}`);if(roll)roll.hidden=!visible;});
  const normalNext=$('next-bar-preview');if(normalNext)normalNext.hidden=visible;
}
function renderDuoStepStatus(message=''){
  const status=$('step-race-status');if(!status)return;
  status.hidden=false;
  status.textContent=message||`${Math.min(duoStepRace.round+1,duoStepRace.total)} / ${duoStepRace.total}　P1 ${duoStepRace.scores.p1}｜${duoStepRace.scores.p2} P2`;
}
function changeDuoStepPattern(direction){
 if(!duoStepRace.active||duoStepRace.phase!=='practice')return;
 const element=gameElementSelect.value,available=PATTERNS.map((p,i)=>({p,i})).filter(x=>(x.p.element||'basic')===element).map(x=>x.i);if(!available.length)return;
 let pos=available.indexOf(duoStepRace.patternIndex);if(pos<0)pos=0;duoStepRace.patternIndex=available[(pos+direction+available.length)%available.length];loadDuoStepRound();
}
function loadDuoStepRound(){
  if(!duoStepRace.active)return;
  const patternIndex=duoStepRace.patternIndex%PATTERNS.length,pattern=PATTERNS[patternIndex],groups=getDuoStepGroups(pattern);
  currentPatternIndex=patternIndex;patternSelect.value=String(patternIndex);activeParts=buildMaxActiveParts([pattern]);renderPlayerPads();
  ['p1','p2'].forEach(pid=>{duoStepRace.players[pid]=createDuoStepPlayer(groups);buildDuoStepRoll(pid,pattern);$(`step-race-title-${pid}`).textContent=`${pid.toUpperCase()}｜${pattern.genre||'その他'}｜${pattern.name}`;paintDuoStepPlayer(pid);});
  renderDuoStepStatus();
}
async function runDuoStepCountIn(token,label='START'){
  if(token!==duoStepRace.token||!duoStepRace.active)return false;
  $('countdown-overlay').hidden=true;
  renderDuoStepStatus('いつでも始められます');
  return true;
}
async function startDuoStepRace(options={}){
  const official=!!options.official;
  clearPractice();clearTimeout(timerId);clearInterval(normalEndWatchdog);normalEndWatchdog=null;stopTitlePreview();clearDuoStepTrial();clearPausePractice();
  gameSessionId++;twoPlayerMode=true;twoPlayerToggle.checked=true;endlessMode=false;modeSelect.value='game';bpm=selectedBaseBpm;bpmSlider.value=bpm;bpmDisplay.textContent=bpm;
  const token=(duoStepRace.token||0)+1;
  duoStepRace={active:true,phase:'setup',round:0,total:stepRaceRhythmCount,patternIndex:currentPatternIndex,scores:{p1:0,p2:0},players:{p1:null,p2:null},locked:true,token};
  resetPlayers();['p1','p2'].forEach(pid=>{const judge=$(`judge-${pid}`),timing=$(`timing-${pid}`),character=$(`judge-character-${pid}`),history=$(`history-${pid}`),warning=$(`warning-${pid}`);if(judge){judge.textContent='';judge.className='player-judge';}if(timing){timing.textContent='';timing.className='timing-feedback';}if(character){character.textContent='';character.className='judge-character-pop';}if(history)history.textContent='';if(warning)warning.textContent='';});setControlsLocked(true);setAppState(APP_STATE.PLAYING);$('result-modal').hidden=true;setDuoStepArenaVisible(true);loadDuoStepRound();window.scrollTo(0,0);
  if(!official){duoStepPracticeLoop=true;document.body.classList.add('duo-step-practice-active');duoStepRace.phase='practice';duoStepRace.locked=false;updateSessionStatus();updateGameMenuBar();renderDuoStepStatus('練習中｜↑↓：リズム選択｜Space：本番へ');return;}
  duoStepPracticeLoop=false;document.body.classList.remove('duo-step-practice-active');updateSessionStatus();
  if(await runDuoStepCountIn(token)){duoStepRace.phase='playing';duoStepRace.locked=false;renderDuoStepStatus();}
}
function retryFromResult(){
  if(appState!==APP_STATE.RESULT)return;
  clearResultAdvance();$('result-modal').hidden=true;$('result-pass-panel').hidden=true;
  if(resultGameType==='duo-step'||isDuoStepStyleSelected()){startDuoStepRace().catch(handleError);return;}
  resultGameType='normal';setAppState(APP_STATE.TITLE);startGame().catch(handleError);
}
function finishDuoStepRace(){
  if(!duoStepRace.active)return;duoStepRace.active=false;duoStepRace.phase='finished';duoStepRace.locked=true;duoStepRace.token++;setDuoStepArenaVisible(false);
  const status=$('step-race-status');if(status)status.hidden=true;
  resultGameType='duo-step';setAppState(APP_STATE.RESULT);$('result-modal').hidden=false;$('result-pass-panel').hidden=true;$('btn-next-rhythm').hidden=true;$('btn-preview-next').hidden=true;
  $('result-kicker').textContent='STEP RESULT';$('result-rank').textContent=duoStepRace.scores.p1===duoStepRace.scores.p2?'DRAW':duoStepRace.scores.p1>duoStepRace.scores.p2?'P1 WIN':'P2 WIN';
  $('result-score').textContent=`${duoStepRace.scores.p1} - ${duoStepRace.scores.p2}`;$('result-accuracy').textContent=`${duoStepRace.total} RHYTHMS`;$('versus-result').hidden=false;$('versus-result').innerHTML=`<div class="result-player-overview"><div><b class="result-player-label">P1</b><span><small>WIN</small><strong>${duoStepRace.scores.p1}</strong></span></div><div><b class="result-player-label">P2</b><span><small>WIN</small><strong>${duoStepRace.scores.p2}</strong></span></div></div>`;
}
function playDuoStepGoalSound(){
  synth.init();
  const ctx=synth.ctx,now=ctx.currentTime;
  [523.25,659.25,783.99,1046.5].forEach((frequency,index)=>{
    const osc=ctx.createOscillator(),gain=ctx.createGain(),start=now+index*.085;
    osc.type=index===3?'triangle':'sine';osc.frequency.setValueAtTime(frequency,start);
    gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(.18,start+.015);gain.gain.exponentialRampToValueAtTime(.001,start+.28);
    osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+.3);
  });
}
function winDuoStepRound(pid){
  if(!duoStepRace.active||!['playing','practice'].includes(duoStepRace.phase)||duoStepRace.locked)return;
  if(duoStepRace.phase==='practice'){duoStepRace.locked=true;playDuoStepGoalSound();renderDuoStepStatus(`${pid.toUpperCase()} CLEAR｜練習中｜Space：本番へ`);setTimeout(()=>{if(!duoStepRace.active||duoStepRace.phase!=='practice')return;loadDuoStepRound();duoStepRace.locked=false;},650);return;}
  duoStepRace.locked=true;duoStepRace.phase='round-result';duoStepRace.scores[pid]++;playDuoStepGoalSound();renderDuoStepStatus(`${pid.toUpperCase()} WIN　${duoStepRace.scores.p1} - ${duoStepRace.scores.p2}`);
  const token=duoStepRace.token;
  setTimeout(()=>{if(!duoStepRace.active||token!==duoStepRace.token)return;duoStepRace.round++;if(duoStepRace.round>=duoStepRace.total){finishDuoStepRace();return;}duoStepRace.patternIndex=(duoStepRace.patternIndex+1)%PATTERNS.length;loadDuoStepRound();duoStepRace.phase='playing';duoStepRace.locked=false;},750);
}
function handleDuoStepRaceHit(pid,partId){
  if(!duoStepRace.active)return false;playPlayerSound(pid,partId,1);
  if(!['playing','practice'].includes(duoStepRace.phase)||duoStepRace.locked)return true;
  const state=duoStepRace.players[pid];if(!state||state.finished)return true;
  if(!state.remaining.has(partId)){const current=$(`step-race-grid-${pid}`)?.querySelector('.current');if(current){current.classList.add('wrong');setTimeout(()=>current.classList.remove('wrong'),160);}return true;}
  state.remaining.delete(partId);
  if(state.remaining.size===0){state.index++;if(state.index>=state.groups.length){state.finished=true;paintDuoStepPlayer(pid);winDuoStepRound(pid);return true;}state.remaining=new Set(state.groups[state.index].parts);}
  paintDuoStepPlayer(pid);return true;
}
function beginDuoStepRacePlay(){startDuoStepRace();}
function handleStagePracticeHit(pid,partId){if(appState!==APP_STATE.STAGE_PREVIEW)return false;if(pid==='p2'&&!twoPlayerToggle.checked)return true;playPlayerSound(pid,partId,1);const remaining=stagePracticeRemaining[pid];if(!remaining.has(partId)){const pad=$(`pads-${pid}`)?.querySelector(`[data-id="${partId}"]`);if(pad){pad.classList.add('static-wrong');setTimeout(()=>pad.classList.remove('static-wrong'),180);}return true;}remaining.delete(partId);const pad=$(`pads-${pid}`)?.querySelector(`[data-id="${partId}"]`);if(pad)pad.classList.remove('practice-target-pad');const active=twoPlayerToggle.checked?['p1','p2']:['p1'];if(active.every(id=>stagePracticeRemaining[id].size===0)){document.querySelectorAll('.current-step').forEach(cell=>cell.classList.add('static-correct'));const next=findNextStageNotePosition(stagePracticeBar,stagePracticeStep),wrapped=next.bar*16+next.step<=stagePracticeBar*16+stagePracticeStep;setTimeout(()=>{document.querySelectorAll('.static-correct').forEach(cell=>cell.classList.remove('static-correct'));if(wrapped){currentPatternIndex=(currentPatternIndex+1)%PATTERNS.length;patternSelect.value=String(currentPatternIndex);loadPattern(currentPatternIndex);refreshPhrasePlan();displayedPhraseBar=-1;stagePracticeBar=0;showPhraseBar(0);renderPlayerPads();showStagePracticeStep(findNextStageNotePosition(0,0,true));}else showStagePracticeStep(next);},150);}return true;}
function changeStagePreviewPattern(direction){const indices=PATTERNS.map((p,i)=>({p,i})).filter(x=>(x.p.element||'basic')===gameElementSelect.value).map(x=>x.i);let pos=indices.indexOf(currentPatternIndex);if(pos<0)pos=0;currentPatternIndex=indices[(pos+direction+indices.length)%indices.length];patternSelect.value=String(currentPatternIndex);loadPattern(currentPatternIndex);refreshPhrasePlan();displayedPhraseBar=-1;stagePracticeBar=0;showPhraseBar(0);renderPlayerPads();showStagePracticeStep(findNextStageNotePosition(0,0,true));updateStartSummary();}
function showStagePreview(){stagePreviewMode=true;stopTitlePreview();bpm=selectedBaseBpm;twoPlayerMode=twoPlayerToggle.checked;refreshPhrasePlan();displayedPhraseBar=-1;stagePracticeBar=0;showPhraseBar(0);renderPlayerPads();setAppState(APP_STATE.STAGE_PREVIEW);$('stage-preview-dialog').hidden=false;$('result-modal').hidden=true;showStagePracticeStep(findNextStageNotePosition(0,0,true));window.scrollTo(0,0);}
function startFromStagePreview(){if(appState!==APP_STATE.STAGE_PREVIEW)return;document.querySelectorAll('.current-step,.practice-target-pad').forEach(el=>el.classList.remove('current-step','practice-target-pad'));$('stage-preview-dialog').hidden=true;stagePreviewMode=false;stagePreviewBypass=true;startWizardGame();}
function exitStagePreview(){if(appState!==APP_STATE.STAGE_PREVIEW)return;$('stage-preview-dialog').hidden=true;stagePreviewMode=false;stagePreviewBypass=false;stopGame();window.scrollTo(0,0);}
function preparePassedResult(summaries){
  stagePreviewMode=false;document.body.classList.remove('stage-preview-mode');$('btn-next-rhythm').innerHTML='<kbd>Space / →</kbd> 次のリズムへ';$('btn-retry').hidden=false;
  clearResultAdvance();
  resultNextIndex=(currentPatternIndex+1)%PATTERNS.length;
  const nextPattern=PATTERNS[resultNextIndex];
  const passed=summaries.map((summary,index)=>summary.accuracy>=SOLO_PASS_ACCURACY?`P${index+1} 合格 ${summary.accuracy}%`:null).filter(Boolean).join(' / ');
  $('result-kicker').textContent=`合格ライン ${SOLO_PASS_ACCURACY}%`;$('result-rank').textContent='合格！';
  $('result-pass-panel').hidden=false;$('btn-preview-next').hidden=false;$('btn-next-rhythm').hidden=false;
  $('result-next-message').textContent=`${passed}　次のリズムを試聴してから進めます`;
  $('result-next-name').textContent=`NEXT: ${nextPattern.name}`;
  $('result-next-count').textContent='↑↓で選択　→ / Spaceで決定';
  resultInputDevice='keyboard';renderResultNextRoll(nextPattern);setResultInputDevice('keyboard');showResultStaticStep(0);resultMenuIndex=1;setTimeout(()=>setResultMenuIndex(1),0);
}
function advanceFromResult(nextIndex=resultNextIndex){
  if(appState!==APP_STATE.RESULT||nextIndex===null)return;
  clearResultAdvance();stopResultAutoScroll();$('result-modal').hidden=true;$('result-pass-panel').hidden=true;$('btn-next-rhythm').hidden=true;if($('btn-preview-next'))$('btn-preview-next').hidden=true;
  currentPatternIndex=nextIndex;patternSelect.value=String(nextIndex);loadPattern(nextIndex);updateStartSummary();
  setAppState(APP_STATE.TITLE);setTimeout(()=>startGame().catch(handleError),80);
}
function setNormalResultVerdict(summaries){const best=Math.max(...summaries.map(s=>s.accuracy));
  $('result-kicker').textContent=`合格ライン ${SOLO_PASS_ACCURACY}%`;
  $('result-rank').textContent=best>=SOLO_NEAR_ACCURACY?'惜しい':'不合格';
}
function restartDuoRallyAfterDecision(winnerText){
  clearTimeout(duoRallyRestartTimer);
  clearTimeout(timerId);clearInterval(normalEndWatchdog);normalEndWatchdog=null;
  setControlsLocked(false);
  // Keep the finished rally visible, announce its winner, then begin the next count.
  setAppState(APP_STATE.PLAYING);
  const countdownText=$('countdown-text');if(countdownText)countdownText.textContent='';
  const winnerBanner=$('rally-winner-banner');
  if(winnerBanner){winnerBanner.textContent=winnerText||'ラリー決着';winnerBanner.hidden=false;}
  endlessFinishing=false;endlessWinner=null;gameFinalizing=false;
  bpm=selectedBaseBpm;bpmSlider.value=bpm;bpmDisplay.textContent=bpm;
  modeSelect.value='endless';twoPlayerToggle.checked=true;twoPlayerMode=true;
  skipNextGameCountdown=false;
  duoRallyRestartTimer=setTimeout(()=>{
    duoRallyRestartTimer=null;
    if(winnerBanner)winnerBanner.hidden=true;
    startGame({allowCompetitiveTransition:true}).catch(handleError);
  },1000);
}
function startOfficialFromCompetitivePractice(){
  if(duoStepPracticeLoop){clearDuoStepTrial();duoStepRace.active=false;duoStepRace.locked=true;duoStepPracticeLoop=false;duoStepPracticeOfficialQueued=false;document.body.classList.remove('duo-step-practice-active');setControlsLocked(false);setTimeout(()=>startDuoStepRace({official:true}),0);return;}
  if(duoRallyWarmup){clearTimeout(duoRallyRestartTimer);duoRallyRestartTimer=null;clearTimeout(timerId);clearInterval(normalEndWatchdog);normalEndWatchdog=null;duoRallyWarmup=false;duoRallyOfficialQueued=false;document.body.classList.remove('duo-rally-practice-active');endlessFinishing=false;endlessWinner=null;gameFinalizing=false;gameSessionId++;setControlsLocked(false);modeSelect.value='endless';endlessMode=true;endlessSoloRequested=false;twoPlayerToggle.checked=true;twoPlayerMode=true;startGame({allowCompetitiveTransition:true}).catch(handleError);}
}
function queueDuoRallyOfficial(){
  if(!duoRallyWarmup||duoRallyOfficialQueued)return;
  duoRallyOfficialQueued=true;
  stepCounter.textContent='練習中｜Space：本番へ（このラリー終了後）';
  ['p1','p2'].forEach(pid=>{const w=$(`warning-${pid}`);if(w){w.textContent='NEXT: 本番';w.className='player-warning caution';}});
}
function finishGame(forced=false){
  clearInterval(normalEndWatchdog);normalEndWatchdog=null;
  if(!forced&&appState!==APP_STATE.PLAYING)return;
  clearTimeout(timerId);clearResultAdvance();
  if(endlessMode&&twoPlayerMode&&duoRallyWarmup){
    const winner=endlessWinner||'ラリー決着';
    if(duoRallyOfficialQueued){
      duoRallyWarmup=false;duoRallyOfficialQueued=false;document.body.classList.remove('duo-rally-practice-active');
      stepCounter.textContent=`${winner}｜次は本番`;
    }else{
      stepCounter.textContent=`ためし ${duoRallyWarmupMatch}戦目 ${winner}｜リセット`;
      duoRallyWarmupMatch++;
    }
    restartDuoRallyAfterDecision(winner);return;
  }
  const summaries=twoPlayerMode?[resultSummary('p1'),resultSummary('p2')]:[resultSummary('p1')];
  saveReplayCapture();
  recordTrainingResult();
  const passed=isNormalProgression()&&summaries.some(s=>s.accuracy>=SOLO_PASS_ACCURACY);
  setAppState(APP_STATE.RESULT);document.body.classList.remove('memory-hidden','play-session');$('result-modal').hidden=false;
  $('result-pass-panel').hidden=true;$('btn-next-rhythm').hidden=true;if($('btn-preview-next'))$('btn-preview-next').hidden=true;
  try{
    playResultGong();buildComparison();renderSharedResultOverview(summaries);
    if(passed)preparePassedResult(summaries);
    else if(isNormalProgression()&&!twoPlayerMode){setNormalResultVerdict(summaries);preparePassedResult(summaries);$('result-rank').textContent='未達';$('result-kicker').textContent=`合格ライン ${SOLO_PASS_ACCURACY}%（次へ進めます）`;$('result-next-message').textContent='今回は不合格でも、次のリズムを選択できます。';}
    else if(isNormalProgression())setNormalResultVerdict(summaries);
    else $('result-kicker').textContent='CHALLENGE RESULT';
  }catch(error){
    console.error('Result rendering failed',error);renderSharedResultOverview(summaries);$('result-kicker').textContent='CHALLENGE RESULT';$('result-rank').textContent=passed?'合格！':'RESULT';$('result-score').textContent=summaries[0].score.toLocaleString();$('result-accuracy').textContent=`${summaries[0].accuracy}%`;
    if(passed)preparePassedResult(summaries);
  }
  $('result-modal').hidden=false;setTimeout(startResultAutoScroll,350);setControlsLocked(false);heroStart.disabled=false;endlessSoloStart.disabled=false;endlessStart.disabled=false;heroStart.textContent='▶ 通常チャレンジ';gameFinalizing=false;
}
function stopGame(){stopReplayPlayback({hideResult:true});const rallyWinnerBanner=$('rally-winner-banner');if(rallyWinnerBanner)rallyWinnerBanner.hidden=true;skipNextGameCountdown=false;document.body.classList.remove('duo-step-practice-active','duo-rally-practice-active');duoStepPracticeLoop=false;duoStepPracticeOfficialQueued=false;duoStepPracticeMatch=1;clearTimeout(duoRallyRestartTimer);duoRallyRestartTimer=null;duoRallyWarmup=false;duoRallyOfficialQueued=false;duoRallyWarmupMatch=1;clearDuoStepTrial();duoStepRace.active=false;duoStepRace.phase='idle';duoStepRace.locked=true;duoStepRace.token++;document.body.classList.remove('duo-step-racing','duo-step-mode');['p1','p2'].forEach(pid=>{const el=$(`step-race-roll-${pid}`);if(el)el.hidden=true;});const srs=$('step-race-status');if(srs)srs.hidden=true;const nb=$('next-bar-preview');if(nb)nb.hidden=false;clearPractice();clearResultAdvance();clearInterval(normalEndWatchdog);normalEndWatchdog=null;normalGameDeadline=0;gameFinalizing=false;soloProgressionActive=false;stopResultAutoScroll();bpm=selectedBaseBpm;bpmSlider.value=bpm;bpmDisplay.textContent=bpm;gameSessionId++;$('pause-overlay').hidden=true;clearTimeout(timerId);setControlsLocked(false);heroStart.disabled=false;endlessSoloStart.disabled=false;endlessStart.disabled=false;heroStart.textContent='▶ 通常チャレンジ';document.body.classList.remove('memory-hidden');setAppState(APP_STATE.TITLE);}
function setControlsLocked(v){patternSelect.disabled=v;modeSelect.disabled=v;bpmSlider.disabled=v;countdownToggle.disabled=v;twoPlayerToggle.disabled=v;document.querySelectorAll('.bpm-preset').forEach(b=>b.disabled=v);}
function getTitlePatternName(pattern){
 const full=String(pattern?.name||'リズム');
 const withoutDetail=full.replace(/（[^）]*）/g,'').trim();
 const separator=withoutDetail.indexOf('：');
 return (separator>=0?withoutDetail.slice(separator+1):withoutDetail).trim()||withoutDetail;
}
function updateStartSummary(){const pat=PATTERNS[currentPatternIndex];if(wizardPatternName){wizardPatternName.textContent=getTitlePatternName(pat);wizardPatternName.title=pat.name;wizardPatternName.setAttribute('aria-label',pat.name);} if($('wizard-bpm-value'))$('wizard-bpm-value').textContent=selectedBaseBpm;renderWizardRoll();updateSelectionStatus();document.querySelectorAll('.level-card').forEach(c=>c.classList.toggle('active',c.dataset.level===learningLevel.value));}
const GAMEPAD_DRUM_BUTTONS=[0,1,2,3,4,5,6,7];
let gamepadFrame=null;
const gamepadPrevious=new Map();
function emitControllerKey(key,code=key){window.dispatchEvent(new KeyboardEvent('keydown',{key,code,bubbles:true}));}
function controllerDrumHit(pid,buttonIndex,value=1){
  const resultParts=appState===APP_STATE.RESULT?getResultNextParts():activeParts;if(!resultParts.length)return;
  const partId=resultParts[GAMEPAD_DRUM_BUTTONS.indexOf(buttonIndex)%resultParts.length];
  if(appState===APP_STATE.RESULT)setResultInputDevice('gamepad');
  if(!partId)return;
  if(appState===APP_STATE.TITLE){const icon=$(`title-soundboard-${pid}`)?.querySelector(`[data-part="${partId}"]`);playTitlePlayerSound(pid,partId,value,icon);}
  else hitPad(pid,partId,value);
}
function handleGamepadPress(pid,index,value){
  if(GAMEPAD_DRUM_BUTTONS.includes(index)){controllerDrumHit(pid,index,value);return;}
  if(index===12){emitControllerKey('ArrowUp');return;} if(index===13){emitControllerKey('ArrowDown');return;}
  if(index===14){emitControllerKey('ArrowLeft');return;} if(index===15){emitControllerKey('ArrowRight');return;}
  if(index===9){emitControllerKey(' ','Space');return;}
  if(index===8){emitControllerKey('Escape','Escape');return;}
}
function pollGamepads(){
  const pads=[...(navigator.getGamepads?.()||[])].filter(Boolean);
  const status=$('gamepad-status');
  if(status){status.textContent=pads.length?`PAD: ${pads.length}台 接続済`:'PAD: 未接続';status.classList.toggle('connected',pads.length>0);status.classList.toggle('disconnected',!pads.length);}
  pads.forEach((pad,order)=>{const pid=order===0?'p1':'p2',previous=gamepadPrevious.get(pad.index)||[];pad.buttons.forEach((button,index)=>{const down=button.pressed||button.value>.55;if(down&&!previous[index])handleGamepadPress(pid,index,Math.max(.5,button.value||1));previous[index]=down;});gamepadPrevious.set(pad.index,previous);});
  gamepadFrame=requestAnimationFrame(pollGamepads);
}
function setupGamepads(){
  const status=$('gamepad-status');
  if(!navigator.getGamepads){if(status)status.textContent='PAD: ブラウザ非対応';return;}
  window.addEventListener('gamepadconnected',event=>{gamepadPrevious.set(event.gamepad.index,[]);if(status){status.textContent='PAD: 接続済';status.className='status-badge connected';}});
  window.addEventListener('gamepaddisconnected',event=>gamepadPrevious.delete(event.gamepad.index));
  if(gamepadFrame===null)gamepadFrame=requestAnimationFrame(pollGamepads);
}
function setupMIDI(){
  const status=$('midi-status');
  if(!navigator.requestMIDIAccess){status.textContent='MIDI: ブラウザ非対応';return;}
  navigator.requestMIDIAccess().then(access=>{
    const playerByInputId=new Map();
    const handleMessage=(devicePid,event)=>{
      const [st,n,v]=event.data;
      if((st&0xf0)!==144||v<=0)return;
      if(captureMidiBinding(n))return;
      const assigned=[];
      for(const pid of ['p1','p2']){
        const index=PLAYER_MIDI_NOTES[pid]?.indexOf(n)??-1;
        if(index>=0&&activeParts[index])assigned.push({pid,partId:activeParts[index]});
      }
      if(!assigned.length){const partId=MIDI_TO_PART[n];if(partId)assigned.push({pid:devicePid,partId});}
      for(const {pid,partId} of assigned){
        if(appState===APP_STATE.RESULT)setResultInputDevice('midi');
        if(appState===APP_STATE.TITLE){const icon=$(`title-soundboard-${pid}`)?.querySelector(`[data-part="${partId}"]`);playTitlePlayerSound(pid,partId,v/127,icon);}
        else hitPad(pid,partId,v/127);
      }
    };
    const bind=()=>{
      const inputs=[...access.inputs.values()].filter(input=>input.state!=='disconnected');
      for(const input of access.inputs.values())input.onmidimessage=null;
      const connectedIds=new Set(inputs.map(input=>input.id));
      for(const id of [...playerByInputId.keys()])if(!connectedIds.has(id))playerByInputId.delete(id);
      const usedPlayers=new Set(playerByInputId.values());
      for(const input of inputs){if(playerByInputId.has(input.id))continue;const pid=!usedPlayers.has('p1')?'p1':!usedPlayers.has('p2')?'p2':null;if(!pid)continue;playerByInputId.set(input.id,pid);usedPlayers.add(pid);}
      const assigned=inputs.map(input=>({input,pid:playerByInputId.get(input.id)})).filter(item=>item.pid);
      assigned.forEach(({input,pid})=>{input.onmidimessage=event=>handleMessage(pid,event);});
      status.textContent=assigned.length?assigned.map(({input,pid})=>`${pid.toUpperCase()}: ${input.name||'MIDI機器'}`).join(' / '):'MIDI: 未接続';
      status.title=assigned.map(({input,pid})=>`${pid.toUpperCase()} = ${input.manufacturer||''} ${input.name||'MIDI機器'}`.trim()).join('\n');
      status.classList.toggle('connected',assigned.length>0);status.classList.toggle('disconnected',assigned.length===0);
    };
    bind();access.onstatechange=bind;
  }).catch(()=>{status.textContent='MIDI: アクセス拒否';status.classList.add('disconnected');});
}
let shortcutFeedbackTimer=null;
function showShortcutFeedback(message){
  const feedback=$('shortcut-feedback');if(!feedback)return;
  clearTimeout(shortcutFeedbackTimer);feedback.dataset.busy='true';feedback.textContent=message;
  feedback.classList.remove('flash');void feedback.offsetWidth;feedback.classList.add('flash');
  shortcutFeedbackTimer=setTimeout(()=>{feedback.dataset.busy='false';updateSelectionStatus();},2400);
}
function setLearningLevelByShortcut(level){
  if(appState!==APP_STATE.TITLE) return;
  learningLevel.value=level;
  learningLevel.dispatchEvent(new Event('change'));
  const label=learningLevel.options[learningLevel.selectedIndex]?.textContent||level;
  showShortcutFeedback(`レベル選択：${label}`);
}
function toggleCountdownShortcut(){
  if(appState!==APP_STATE.TITLE) return;
  countdownToggle.checked=!countdownToggle.checked;
  countdownToggle.dispatchEvent(new Event('change'));
  showShortcutFeedback(`開始前カウント：${countdownToggle.checked?'ON':'OFF'}`);
}
function toggleGuideShortcut(){
  const guide=$('guide-sound-toggle');
  if(guide.disabled) return;
  guide.checked=!guide.checked;
  guide.dispatchEvent(new Event('change'));
  showShortcutFeedback(`お手本ガイド音：${guide.checked?'ON':'OFF'}`);
}
function toggleNamesShortcut(){
  const names=$('name-display-toggle');
  names.checked=!names.checked;
  names.dispatchEvent(new Event('change'));
  showShortcutFeedback(`ドラム名称・役割：${names.checked?'ON':'OFF'}`);
}
function applyNameVisibility(){
  const visible=$('name-display-toggle').checked;
  document.body.classList.toggle('hide-drum-names',!visible);
  glossaryPanel.hidden=!visible;
}
function renderWizardRoll(){if(!wizardRollGrid)return;const p=PATTERNS[currentPatternIndex],parts=buildMaxActiveParts([p]);wizardRollGrid.innerHTML='';parts.forEach(id=>{const steps=p.tracks[id]||[],r=document.createElement('div');r.className='wizard-roll-row';if(!steps.length)r.classList.add('part-unused');r.innerHTML=`<span>${(DRUM_PARTS.find(part=>part.id===id)?.en||id).replace('Closed Hi-Hat','CLOSE HH').replace('Open Hi-Hat','OPEN HH').replace('Crash Cymbal','CRASH').replace('Kick / BD','KICK').replace('Snare / SD','SNARE').replace('Side Stick','RIM').toUpperCase()}</span>`;for(let s=0;s<16;s++){const i=document.createElement('i');i.dataset.step=s;i.dataset.part=id;if(steps.includes(s))i.classList.add('on');if(s%4===0)i.classList.add('beat');r.appendChild(i);}wizardRollGrid.appendChild(r);});}
function getSelectedPlayStyleLabel(){
  const active=document.querySelector('[data-play-style].active');return active?.textContent.trim().replace(/^🎮🎮?\s*/,'')||'ひとりで通常';
}
function getSelectedLevelLabel(){
  const active=document.querySelector('[data-wizard-level].active');return active?.textContent.trim().replace(/^LEVEL\s*/,'LEVEL ')||'LEVEL 1 見ながら';
}
function updateSelectionStatus(){
  const pattern=PATTERNS[currentPatternIndex],el=$('shortcut-feedback');if(el&&el.dataset.busy!=='true')el.textContent=`${pattern.name} - ${selectedBaseBpm} BPM - ${getSelectedPlayStyleLabel()} - ${getSelectedLevelLabel()}`;
}
function buildRhythmContextMenu(){
  const list=$('rhythm-context-list');if(!list)return;list.innerHTML='';
  PATTERNS.forEach((pattern,index)=>{if((pattern.element||'basic')!==gameElementSelect.value)return;const button=document.createElement('button');button.type='button';button.textContent=pattern.name;button.className=index===currentPatternIndex?'active':'';button.addEventListener('click',()=>{stopTitlePreview();loadPattern(index);refreshPhrasePlan();displayedPhraseBar=-1;if(appState===APP_STATE.STAGE_PREVIEW){stagePracticeBar=0;showPhraseBar(0);renderPlayerPads();showStagePracticeStep(findNextStageNotePosition(0,0,true));}else if(appState===APP_STATE.PRACTICE||appState===APP_STATE.PRACTICE_PAUSED){showPhraseBar(0);renderPlayerPads();}else if(appState===APP_STATE.TITLE&&titleRollSoundEnabled)previewSelectedPattern();updateStartSummary();updateGameMenuBar();closeRhythmContextMenu();});list.appendChild(button);});
}
function openRhythmContextMenu(){buildRhythmContextMenu();$('rhythm-context-menu').hidden=false;$('rhythm-context-list').querySelector('.active')?.scrollIntoView({block:'center'});}
function closeRhythmContextMenu(){$('rhythm-context-menu').hidden=true;}
function stopTitlePreview(){titlePreviewTimers.forEach(clearTimeout);titlePreviewTimers=[];titlePreviewPlaying=false;if(wizardRollGrid)wizardRollGrid.querySelectorAll('.is-hit').forEach(cell=>cell.classList.remove('is-hit'));document.querySelector('.wizard-pane')?.classList.add('preview-stopped');}
function animateTitleRollStep(step){
  if(!wizardRollGrid)return;
  wizardRollGrid.querySelectorAll('.is-hit').forEach(cell=>cell.classList.remove('is-hit'));
  wizardRollGrid.querySelectorAll(`.wizard-roll-row i.on[data-step="${step}"]`).forEach(cell=>cell.classList.add('is-hit'));
}
function scheduleTitlePreviewStep(){
  if(!titlePreviewPlaying||appState!==APP_STATE.TITLE)return;
  const pattern=PATTERNS[currentPatternIndex],stepMs=60000/selectedBaseBpm/4;
  const step=titlePreviewStep%16;
  animateTitleRollStep(step);
  Object.entries(pattern.tracks).forEach(([partId,steps])=>{if(steps.includes(step))synth.play(partId,.62);});
  titlePreviewStep++;
  const target=titlePreviewStart+titlePreviewStep*stepMs;
  titlePreviewTimers=[setTimeout(scheduleTitlePreviewStep,Math.max(0,target-performance.now()))];
}
function previewSelectedPattern(){
  if(appState!==APP_STATE.TITLE)return;
  stopTitlePreview();document.querySelector('.wizard-pane')?.classList.remove('preview-stopped');synth.init();titlePreviewPlaying=true;titlePreviewStep=0;titlePreviewStart=performance.now()+80;
  titlePreviewTimers=[setTimeout(scheduleTitlePreviewStep,80)];
}
function updateWizardStartChoice(){
  const practice=$('wizard-practice'),start=$('wizard-start'),style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal';
  if(practice){practice.hidden=true;practice.disabled=true;practice.setAttribute('aria-hidden','true');}
  wizardStartChoice=1;
  if(start){
    const warmupFirst=['solo-normal','solo-connect','duo-normal','duo-connect'].includes(style);
    start.innerHTML='<span class="start-label-desktop">準備OK</span><span class="start-label-mobile">準備<br>OK</span>';
    start.disabled=false;start.classList.add('keyboard-selected');start.setAttribute('aria-pressed','true');
  }
}
let wizardStartActivating=false;
function activateWizardStart(source='unknown'){
  const start=$('wizard-start');
  if(appState!==APP_STATE.TITLE||wizardStartActivating)return false;
  if(start){start.disabled=false;start.dataset.lastActivation=source;}
  wizardStartActivating=true;
  Promise.resolve(startWizardGame()).catch(handleError).finally(()=>{wizardStartActivating=false;});
  return true;
}
function runWizardStartChoice(source='legacy'){return activateWizardStart(source);}
function setWizardPane(i){titleWizardPane=Math.max(0,Math.min(2,i));document.querySelectorAll('.wizard-pane').forEach((p,n)=>p.classList.toggle('active',n===titleWizardPane));const wizardHelp=$('wizard-help');if(wizardHelp)wizardHelp.textContent=['↑↓ リズム選択　← 音を停止　→ 遊び方へ','↑↓ 遊び方を選択　→ スタートへ','Space または → で準備OK'][titleWizardPane];updateWizardStartChoice();}
function chooseWizardPlayers(n){twoPlayerToggle.checked=n===2;twoPlayerToggle.dispatchEvent(new Event('change'));document.querySelectorAll('[data-player-count]').forEach(b=>b.classList.toggle('active',+b.dataset.playerCount===n));}
function getVisiblePlayStyle(style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal'){
 if(style.startsWith('solo-'))return 'solo-normal';
 if(style==='duo-step'||style==='duo-endless')return style;
 return 'duo-normal';
}
function choosePlayStyle(v){
 const requestedVisible=getVisiblePlayStyle(v),duo=requestedVisible.startsWith('duo-');
 wizardGameMode=requestedVisible.endsWith('-endless')?'endless':'normal';chooseWizardPlayers(duo?2:1);
 const count=(WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal').endsWith('-connect')?2:1;
 if(['solo-normal','duo-normal'].includes(requestedVisible))v=`${duo?'duo':'solo'}-${count===2?'connect':'normal'}`;else v=requestedVisible;
 document.querySelectorAll('[data-play-style]').forEach(b=>b.classList.toggle('active',b.dataset.playStyle===requestedVisible));
 wizardModeChoiceIndex=Math.max(0,WIZARD_PLAY_STYLES.indexOf(v));
 const pc=$('pattern-count-choices');if(pc)pc.hidden=['duo-step','duo-endless'].includes(v);
 syncDuoStepModeClass();refreshSettingsCards();updateWizardStartChoice();updateSelectionStatus();
}
const WIZARD_CONFIG_STATES=['beginner-1','beginner-2','intermediate-2','advanced-2'];
function getWizardConfigState(){
 const currentStyle=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal',count=currentStyle==='duo-endless'?duoRallyPatternCount:(currentStyle.endsWith('-connect')?2:1),setting=WIZARD_SETTINGS[wizardSettingIndex]||'guide';
 if(setting==='bpm-advanced')return 'advanced-2';if(setting==='bpm-mid')return 'intermediate-2';return count===2?'beginner-2':'beginner-1';
}
function renderWizardConfigState(state=getWizardConfigState()){
 document.querySelectorAll('[data-config-state]').forEach(b=>b.classList.toggle('active',b.dataset.configState===state));
 const count=state.endsWith('-2')?2:1;
 document.querySelectorAll('[data-pattern-indicator]').forEach(el=>{const on=Number(el.dataset.patternIndicator)===count;el.classList.toggle('active',on);el.classList.toggle('inactive',!on);});
 wizardConfigChoice=state;
}
function setWizardPatternCount(count,{silent=false,preserveCursor=false}={}){
 const style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal';if(style==='duo-step')return;
 if(style==='duo-endless'){duoRallyPatternCount=count;if(!preserveCursor)renderWizardConfigState();return;}
 const base=style.startsWith('duo-')?'duo':'solo',next=count===2?`${base}-connect`:`${base}-normal`;wizardModeChoiceIndex=WIZARD_PLAY_STYLES.indexOf(next);
 if(count===1&&wizardSettingIndex>0){wizardSettingIndex=0;learningLevel.value='guide';selectedBaseBpm=75;bpm=75;bpmSlider.value=75;bpmDisplay.textContent=75;}
 syncDuoStepModeClass();updateWizardStartChoice();updateSelectionStatus();if(!preserveCursor)renderWizardConfigState();
 if(!silent)showShortcutFeedback(count===2?'2パターン：ふたつのリズムを接続':'1パターン：ひとつのリズムを練習');
}
const DUO_STEP_SETTINGS=[{label:'すくなめ',count:3},{label:'ふつう',count:5},{label:'おおめ',count:8}];
function applyDuoStepSetting(index){
 duoStepSettingIndex=(Number(index)+DUO_STEP_SETTINGS.length)%DUO_STEP_SETTINGS.length;
 const selected=DUO_STEP_SETTINGS[duoStepSettingIndex];stepRaceRhythmCount=selected.count;
 document.querySelectorAll('[data-config-state]').forEach((button,i)=>button.classList.toggle('active',i===duoStepSettingIndex));
 updateSelectionStatus();
}
function applyWizardSetting(setting,{preserveCursor=false}={}){
 const wasPreviewing=titlePreviewPlaying;stopTitlePreview();let style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal';
 if(!['duo-step','duo-endless'].includes(style)&&['bpm-mid','bpm-advanced'].includes(setting)){setWizardPatternCount(2,{silent:true,preserveCursor:true});style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||style;}
 if(style==='duo-step'){const map={guide:3,'bpm-mid':5,'bpm-advanced':8};stepRaceRhythmCount=map[setting]||3;selectedBaseBpm=90;bpm=90;learningLevel.value=setting==='guide'?'guide':setting==='bpm-mid'?'challenge':'memory';}
 else{learningLevel.value='guide';selectedBaseBpm=setting==='bpm-mid'?120:setting==='bpm-advanced'?150:75;bpm=selectedBaseBpm;}
 bpmSlider.value=selectedBaseBpm;bpmDisplay.textContent=selectedBaseBpm;wizardSettingIndex=Math.max(0,WIZARD_SETTINGS.indexOf(setting));applyLearningLevelVisibility();updateStartSummary();if(!preserveCursor)renderWizardConfigState();if(wasPreviewing)setTimeout(()=>previewSelectedPattern(),80);
}
function applyWizardConfigState(state){
 if(!WIZARD_CONFIG_STATES.includes(state))return;const count=state.endsWith('-2')?2:1,setting=state==='advanced-2'?'bpm-advanced':state==='intermediate-2'?'bpm-mid':'guide';
 setWizardPatternCount(count,{silent:true,preserveCursor:true});applyWizardSetting(setting,{preserveCursor:true});renderWizardConfigState(state);
}
function refreshSettingsCards(){
 const style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal',buttons=[...document.querySelectorAll('[data-config-state]')],pc=$('pattern-count-choices'),special=['duo-step','duo-endless'].includes(style);if(pc)pc.hidden=special;
 if(style==='duo-step'){const defs=[['すくなめ','3リズム'],['ふつう','5リズム'],['おおめ','8リズム']];buttons.forEach((b,i)=>{b.hidden=i>2;b.querySelector('.config-bpm')?.remove();b.classList.toggle('active',i===duoStepSettingIndex);if(defs[i]){b.querySelector('strong').textContent=defs[i][0];let small=b.querySelector('small');if(!small){small=document.createElement('small');b.appendChild(small);}small.textContent=defs[i][1];}});return;}
 if(style==='duo-endless'){buttons.forEach(b=>b.hidden=false);}
 const defs=[['ゆっくり1','75 BPM'],['ゆっくり2','75 BPM'],['中くらい2','120 BPM'],['高速2','150 BPM']];buttons.forEach((b,i)=>{b.hidden=false;b.querySelector('strong').textContent=defs[i][0];const small=b.querySelector('small');if(small)small.remove();let badge=b.querySelector('.config-bpm');if(!badge){badge=document.createElement('span');badge.className='config-bpm';b.appendChild(badge);}badge.textContent=defs[i][1];});renderWizardConfigState();
}
function chooseWizardLevel(v){if(isDuoStepStyleSelected())stepRaceRhythmCount=({guide:3,challenge:5,memory:8})[v]||5;
  learningLevel.value=v;
  document.querySelectorAll('[data-wizard-level]').forEach(b=>b.classList.toggle('active',b.dataset.wizardLevel===v));
  const sets=isConnectStyleSelected()?{guide:['LEVEL 1　1小節前に表示','次の小節のリズムを1小節前から確認して叩きます。','次の小節を予告'],challenge:['LEVEL 2　パターン名なし','パターン名を隠し、譜面を見て叩きます。','名前を隠す'],memory:['LEVEL 3　パターン名のみ','譜面を隠し、パターン名だけを手掛かりに叩きます。','名前だけ表示']}:{guide:['LEVEL 1　見て聴いて','譜面を見て、お手本音を聴きながら叩きます。','譜面＋光＋音'],challenge:['LEVEL 2　ガイド音なし','譜面を見て、お手本音なしで叩きます。','譜面＋光'],memory:['LEVEL 3　記憶のみ','5秒で譜面を覚え、その後は記憶だけで叩きます。','記憶だけ']};
  const x=sets[v];const previewTitle=$('level-preview-title'),previewText=$('level-preview-text'),shot=$('level-shot');if(previewTitle)previewTitle.textContent=x[0];if(previewText)previewText.textContent=x[1];if(shot){shot.className='level-shot '+v;shot.querySelector('.level-shot-status').textContent=x[2];}if(learningLevelHelp)learningLevelHelp.textContent=x[1];updateStartSummary();
}
function setBaseBpm(v){const wasPreviewing=titlePreviewPlaying;selectedBaseBpm=Math.max(50,Math.min(180,v));bpm=selectedBaseBpm;bpmSlider.value=bpm;bpmDisplay.textContent=bpm;updateStartSummary();if(wasPreviewing)previewSelectedPattern();}
function moveWizardSelection(d){if(titleWizardPane===0){stopTitlePreview();loadPattern((currentPatternIndex+d+PATTERNS.length)%PATTERNS.length);previewSelectedPattern();return;}if(titleWizardPane===1){const current=getVisiblePlayStyle(),pos=VISIBLE_WIZARD_PLAY_STYLES.indexOf(current),next=(pos+d+VISIBLE_WIZARD_PLAY_STYLES.length)%VISIBLE_WIZARD_PLAY_STYLES.length;choosePlayStyle(VISIBLE_WIZARD_PLAY_STYLES[next]);return;}if(titleWizardPane===2){wizardStartChoice=1;updateWizardStartChoice();return;}}
function startWizardGame(){const selectedStyle=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal';if(selectedStyle==='duo-step'){startDuoStepRace().catch(handleError);return;}if(['solo-normal','solo-connect','duo-normal','duo-connect','duo-endless'].includes(selectedStyle)){startPractice();return;}
clearPractice();clearTimeout(timerId);clearInterval(normalEndWatchdog);normalEndWatchdog=null;setControlsLocked(false);if(!stagePreviewBypass)setAppState(APP_STATE.TITLE);stopTitlePreview();bpm=selectedBaseBpm;const style=WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal',connect=style.endsWith('-connect'),en=wizardGameMode==='endless';if(style==='duo-endless'&&!duoRallyWarmup&&!duoRallyOfficialQueued){duoRallyWarmup=true;duoRallyOfficialQueued=false;duoRallyWarmupMatch=1;}soloProgressionActive=connect;if(connect&&GAME_BARS<4){GAME_BARS=4;TOTAL_STEPS=64;phraseBarsSelect.value='4';}endlessSoloRequested=en&&!twoPlayerToggle.checked;modeSelect.value=en?'endless':'game';endlessMode=en;const preview=$('stage-preview-toggle');if(preview&&!stagePreviewBypass&&preview.checked){showStagePreview();return;}stagePreviewBypass=false;startGame().catch(handleError);}
function updateTitleRollSoundUI(){const panel=$('wizard-roll-preview'),state=$('wizard-roll-sound-state');if(!panel)return;panel.classList.toggle('sound-on',titleRollSoundEnabled);panel.classList.toggle('sound-off',!titleRollSoundEnabled);panel.setAttribute('aria-pressed',String(titleRollSoundEnabled));if(state)state.textContent=titleRollSoundEnabled?'SOUND ON':'SOUND OFF';}
function toggleTitleRollSound(){if(appState!==APP_STATE.TITLE)return;titleRollSoundEnabled=!titleRollSoundEnabled;titleAudioUnlocked=titleRollSoundEnabled;if(titleRollSoundEnabled)previewSelectedPattern();else stopTitlePreview();updateTitleRollSoundUI();}
function unlockInitialTitlePreview(){/* 起動後の最初の操作では自動再生しない。DAWロールのタップで明示的に切り替える。 */}
function showTitlePartVisual(pid,partId){
  if(appState!==APP_STATE.TITLE)return;
  const part=DRUM_PARTS.find(item=>item.id===partId);
  if(!part)return;
  const item=document.createElement('div');item.className=`floating-drum-visual ${pid}`;
  item.style.left=`${8+Math.random()*76}%`;item.style.top=`${14+Math.random()*68}%`;
  const cymbalParts=new Set(['crash','ride','hh_open','hh_closed']);
  const icon=cymbalParts.has(partId)?'<span class="floating-cymbals"><i></i><i></i></span>':`<span class="floating-emoji">${DRUM_PART_ICONS[partId]||'🥁'}</span>`;
  item.innerHTML=`<span class="floating-player-mark">${pid==='p1'?'P1':'P2'}</span>${icon}<strong>${part.name}</strong>`;
  document.body.appendChild(item);item.addEventListener('animationend',()=>item.remove(),{once:true});setTimeout(()=>item.remove(),1100);
}
let lockedPlayViewportHeight=0;
function isLockedPlayState(){return [APP_STATE.MEMORIZE,APP_STATE.COUNTDOWN,APP_STATE.PLAYING,APP_STATE.PAUSED,APP_STATE.PRACTICE,APP_STATE.PRACTICE_PAUSED,APP_STATE.STAGE_PREVIEW].includes(appState);}
function syncFixedViewport(force=false){
  if(isLockedPlayState()&&!force&&lockedPlayViewportHeight)return;
  const height=Math.round(window.visualViewport?.height||window.innerHeight||document.documentElement.clientHeight);
  if(!height)return;
  if(isLockedPlayState())lockedPlayViewportHeight=height;else lockedPlayViewportHeight=0;
  document.documentElement.style.setProperty('--app-height',`${height}px`);
}
function lockPlayViewport(){lockedPlayViewportHeight=0;syncFixedViewport(true);}
function releasePlayViewport(){lockedPlayViewportHeight=0;document.documentElement.style.setProperty('--app-height','100svh');}
function padFromPoint(x,y){return document.elementFromPoint(x,y)?.closest('.player-pad')||null;}
function pressPadPointer(pointerId,pad,velocity=1){
  if(!pad||activePadPointers.has(pointerId))return;
  const pid=pad.classList.contains('p2')?'p2':'p1',partId=pad.dataset.id;
  activePadPointers.set(pointerId,pad);padPointerCounts.set(pad,(padPointerCounts.get(pad)||0)+1);pad.classList.add('pointer-pressed');
  if(appState===APP_STATE.TITLE){playTitlePlayerSound(pid,partId,velocity,pad);}else if(pid==='p1'||twoPlayerMode)hitPad(pid,partId,velocity);
}
function releasePadPointer(pointerId){
  const pad=activePadPointers.get(pointerId);if(!pad)return;
  activePadPointers.delete(pointerId);const remaining=Math.max(0,(padPointerCounts.get(pad)||1)-1);
  if(remaining){padPointerCounts.set(pad,remaining);}else{padPointerCounts.delete(pad);pad.classList.remove('pointer-pressed');}
}
function setupMultitouchPads(){
  document.querySelectorAll('.player-pad').forEach(pad=>{
    if(pad.dataset.touchBound==='1')return;
    pad.dataset.touchBound='1';
    pad.addEventListener('pointerdown',event=>{
      if(event.pointerType==='mouse'&&event.button!==0)return;
      event.preventDefault();event.stopPropagation();
      const pid=pad.classList.contains('p2')?'p2':'p1',partId=pad.dataset.id;
      if(!partId)return;
      pad.classList.add('pointer-pressed');
      const velocity=event.pressure>0?Math.max(.45,event.pressure):1;
      hitPad(pid,partId,velocity);
      clearTimeout(pad._pointerReleaseTimer);
      pad._pointerReleaseTimer=setTimeout(()=>pad.classList.remove('pointer-pressed'),90);
    },{passive:false});
    const release=()=>pad.classList.remove('pointer-pressed');
    pad.addEventListener('pointerup',release,{passive:true});
    pad.addEventListener('pointercancel',release,{passive:true});
    pad.addEventListener('lostpointercapture',release,{passive:true});
    pad.addEventListener('contextmenu',event=>event.preventDefault());
  });
}
function handleTouchEscape(){
  if(appState===APP_STATE.PLAYING){emergencyPause();return;}
  if(appState===APP_STATE.PAUSED){stopGame();window.scrollTo(0,0);return;}
  if(appState===APP_STATE.PRACTICE){pausePractice();return;}
  if(appState===APP_STATE.PRACTICE_PAUSED){exitPausedPractice();return;}
  if(appState===APP_STATE.STAGE_PREVIEW){exitStagePreview();return;}
  if(appState===APP_STATE.COUNTDOWN||appState===APP_STATE.MEMORIZE){stopGame();window.scrollTo(0,0);return;}
  if(appState===APP_STATE.RESULT){closeResultToTitle();return;}
  if(appState===APP_STATE.TITLE&&!$('rhythm-context-menu').hidden)closeRhythmContextMenu();
}
function handleTouchSpace(){
  if(appState===APP_STATE.PLAYING&&(duoStepPracticeLoop||duoRallyWarmup)){startOfficialFromCompetitivePractice();return;}
  if(appState===APP_STATE.PLAYING){emergencyPause();return;}
  if(appState===APP_STATE.PAUSED){resumeGame();return;}
  if(appState===APP_STATE.PRACTICE){startGameFromPractice();return;}
  if(appState===APP_STATE.PRACTICE_PAUSED){resumePractice();return;}
  if(appState===APP_STATE.STAGE_PREVIEW){startFromStagePreview();return;}
}
let keySettingsDraft=null,midiSettingsDraft=null;
function midiBindingLabel(pid,index){const note=midiSettingsDraft?.[pid]?.[index];return Number.isInteger(note)?`MIDI ${note}`:'MIDI 未設定';}
function renderKeySettings(){
 const grid=$('key-settings-grid');if(!grid)return;
 grid.innerHTML='';
 for(const pid of ['p1','p2']){
  const section=document.createElement('section');section.className=`key-player-group ${pid}`;
  section.innerHTML=`<h3>${pid.toUpperCase()}</h3>`;
  activeParts.slice(0,5).forEach((partId,index)=>{
   const part=DRUM_PARTS.find(item=>item.id===partId)||{name:partId};
   const row=document.createElement('label');row.innerHTML=`<span>${part.name}</span><input readonly data-key-player="${pid}" data-key-index="${index}" value="${displayBindingKey(keySettingsDraft[pid][index])} / ${midiBindingLabel(pid,index)}" aria-label="${pid.toUpperCase()} ${part.name}のキーまたはMIDIノート">`;
   section.appendChild(row);
  });grid.appendChild(section);
 }
}
function openKeySettings(){
 keySettingsDraft={p1:[...PLAYER_KEYS.p1],p2:[...PLAYER_KEYS.p2]};midiSettingsDraft={p1:[...PLAYER_MIDI_NOTES.p1],p2:[...PLAYER_MIDI_NOTES.p2]};renderKeySettings();$('key-settings-status').textContent='変更する欄を選び、PCキーまたは割り当てるMIDIキーを押してください。';$('key-settings-overlay').hidden=false;
}
function closeKeySettings(){$('key-settings-overlay').hidden=true;keySettingsDraft=null;midiSettingsDraft=null;}
function applyKeySettings(){
 PLAYER_KEYS.p1.splice(0,5,...keySettingsDraft.p1);PLAYER_KEYS.p2.splice(0,5,...keySettingsDraft.p2);PLAYER_MIDI_NOTES.p1.splice(0,5,...midiSettingsDraft.p1);PLAYER_MIDI_NOTES.p2.splice(0,5,...midiSettingsDraft.p2);saveKeySettings();saveMidiSettings();renderPlayerPads();renderTitleSoundboard();closeKeySettings();
}
function captureMidiBinding(note){
 const overlay=$('key-settings-overlay');if(!overlay||overlay.hidden||!midiSettingsDraft)return false;
 const input=document.activeElement?.closest?.('input[data-key-player]');
 const status=$('key-settings-status');
 if(!input){status.textContent='先に割り当てたい欄を選択してからMIDIキーを押してください。';return true;}
 const pid=input.dataset.keyPlayer,index=Number(input.dataset.keyIndex);
 const conflict=midiSettingsDraft[pid].findIndex((value,i)=>value===note&&i!==index);
 if(conflict>=0){status.textContent=`MIDI ${note} は${pid.toUpperCase()}の別のパーツに使用中です。`;return true;}
 midiSettingsDraft[pid][index]=note;renderKeySettings();const renewed=$(`#key-settings-grid input[data-key-player="${pid}"][data-key-index="${index}"]`);renewed?.focus();status.textContent=`${pid.toUpperCase()} ${activeParts[index]} に MIDI ${note} を設定しました。同じMIDI機器をP1・P2で分割できます。`;return true;
}
function captureBinding(event,input){
 event.preventDefault();event.stopPropagation();
 const key=normalizeBindingKey(event.key),pid=input.dataset.keyPlayer,index=Number(input.dataset.keyIndex),status=$('key-settings-status');
 if(RESERVED_GAME_KEYS.has(key)){status.textContent=`${displayBindingKey(key)} はゲーム操作で使用中です。`;return;}
 if(key.length!==1){status.textContent='文字・数字・記号のキーを指定してください。';return;}
 const conflict=[...keySettingsDraft.p1,...keySettingsDraft.p2].findIndex((value,flatIndex)=>normalizeBindingKey(value)===key&&flatIndex!==(pid==='p1'?index:index+5));
 if(conflict>=0){status.textContent=`${displayBindingKey(key)} は演奏キーとして使用中です。`;return;}
 keySettingsDraft[pid][index]=key;input.value=displayBindingKey(key);status.textContent=`${pid.toUpperCase()}のキーを ${displayBindingKey(key)} に変更します。保存してください。`;
}
function bindEvents(){

  $('tap-tempo')?.addEventListener('click',handleTapTempo);$('step-rhythm-count')?.addEventListener('click',cycleStepRhythmCount);
  syncFixedViewport(true);setupMultitouchPads();
  $('open-key-settings')?.addEventListener('click',openKeySettings);$('close-key-settings')?.addEventListener('click',closeKeySettings);$('save-key-settings')?.addEventListener('click',applyKeySettings);
  $('reset-key-settings')?.addEventListener('click',()=>{keySettingsDraft={p1:[...DEFAULT_PLAYER_KEYS.p1],p2:[...DEFAULT_PLAYER_KEYS.p2]};renderKeySettings();$('key-settings-status').textContent='初期設定を読み込みました。保存してください。';});
  $('key-settings-grid')?.addEventListener('keydown',event=>{const input=event.target.closest('input[data-key-player]');if(input)captureBinding(event,input);});
  $('key-settings-overlay')?.addEventListener('pointerdown',event=>{if(event.target.id==='key-settings-overlay')closeKeySettings();});
  const touchEsc=$('touch-esc'),touchSpace=$('touch-space'),rhythmButtons=[...document.querySelectorAll('[data-rhythm-change]')];
  if(touchEsc)touchEsc.addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation();handleTouchEscape();},{passive:false});
  if(touchSpace)touchSpace.addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation();handleTouchSpace();},{passive:false});
  rhythmButtons.forEach(button=>button.addEventListener('pointerdown',event=>{event.preventDefault();event.stopPropagation();if(appState===APP_STATE.PRACTICE)changePracticePattern(Number(button.dataset.rhythmChange));},{passive:false}));
  [touchEsc,touchSpace,...rhythmButtons].filter(Boolean).forEach(button=>button.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();}));
  updateGameMenuBar();window.addEventListener('resize',()=>{if(!isLockedPlayState())syncFixedViewport(true);},{passive:true});window.addEventListener('orientationchange',()=>setTimeout(()=>{lockedPlayViewportHeight=0;syncFixedViewport(true);},320),{passive:true});
  document.querySelectorAll('.wizard-pane').forEach((pane,index)=>pane.addEventListener('pointerdown',event=>{if(event.target.closest('button'))return;setWizardPane(index);}));
  document.querySelectorAll('[data-rhythm-step]').forEach(button=>button.addEventListener('click',()=>{setWizardPane(0);moveWizardSelection(Number(button.dataset.rhythmStep));}));
  document.querySelectorAll('[data-bpm-step]').forEach(button=>button.addEventListener('click',()=>{setWizardPane(1);setBaseBpm(selectedBaseBpm+Number(button.dataset.bpmStep));}));
  const titleRollPanel=$('wizard-roll-preview');if(titleRollPanel){titleRollPanel.addEventListener('click',toggleTitleRollSound);titleRollPanel.addEventListener('keydown',e=>{if(e.key==='Enter'||e.code==='Space'){e.preventDefault();toggleTitleRollSound();}});updateTitleRollSoundUI();}
  $('wizard-pattern-choice').addEventListener('click',event=>{event.stopPropagation();setWizardPane(0);openRhythmContextMenu();});$('game-rhythm-list-open')?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();const menu=$('rhythm-context-menu');if(menu&&!menu.hidden){closeRhythmContextMenu();return;}if(appState===APP_STATE.PLAYING&&!gameWaitingForFirstHit){emergencyPause();closeSharedPause();}openRhythmContextMenu();});$('rhythm-context-close').addEventListener('click',closeRhythmContextMenu);document.querySelectorAll('[data-play-style]').forEach(button=>{
 button.addEventListener('click',()=>{setWizardPane(1);choosePlayStyle(button.dataset.playStyle);});
 let lastTap=0;
 button.addEventListener('pointerup',event=>{
   if(event.pointerType==='mouse')return;
   const now=performance.now();
   if(now-lastTap<=360){event.preventDefault();choosePlayStyle(button.dataset.playStyle);activateWizardStart('double-tap');lastTap=0;return;}
   lastTap=now;
 });
 button.addEventListener('dblclick',event=>{event.preventDefault();choosePlayStyle(button.dataset.playStyle);activateWizardStart('double-click');});
});document.querySelectorAll('[data-config-state]').forEach((b,index)=>b.addEventListener('click',()=>{setWizardPane(2);if((WIZARD_PLAY_STYLES[wizardModeChoiceIndex]||'solo-normal')==='duo-step')applyDuoStepSetting(index);else applyWizardConfigState(b.dataset.configState);}));document.querySelectorAll('[data-wizard-level]').forEach(b=>b.addEventListener('click',()=>{setWizardPane(2);chooseWizardLevel(b.dataset.wizardLevel);}));$('wizard-start').addEventListener('click',event=>{event.preventDefault();event.stopPropagation();wizardStartChoice=1;updateWizardStartChoice();activateWizardStart('button');});
  gameElementSelect.addEventListener('change',()=>{stopTitlePreview();renderPatternOptions(gameElementSelect.value);loadPattern(currentPatternIndex);previewSelectedPattern();});phraseBarsSelect.addEventListener('change',()=>{GAME_BARS=Number(phraseBarsSelect.value);TOTAL_STEPS=GAME_BARS*16;loadPattern(currentPatternIndex);showShortcutFeedback(`${GAME_BARS}小節構造に変更`);});patternSelect.addEventListener('change',e=>loadPattern(e.target.value)); modeSelect.addEventListener('change',()=>showShortcutFeedback(modeSelect.value==='endless'?'エンドレス対戦：4小節ごとにBPM上昇':'通常4小節モード')); bpmSlider.addEventListener('input',e=>setBaseBpm(+e.target.value));
  document.querySelectorAll('.bpm-preset').forEach(b=>b.addEventListener('click',()=>{setBaseBpm(+b.dataset.bpm);}));
  learningLevel.addEventListener('change',()=>{updateStartSummary();learningLevelHelp.textContent=learningLevel.value==='memory'?'譜面を隠し、パターン名だけを手掛かりに叩きます。':learningLevel.value==='challenge'?'パターン名を隠し、譜面を見て叩きます。':'次の小節のリズムを1小節前から表示します。';});
  twoPlayerToggle.addEventListener('change',()=>{twoPlayerMode=twoPlayerToggle.checked;renderPlayerPads();updateSessionStatus();});
  countdownToggle.addEventListener('change',()=>localStorage.setItem('fingerDrumCountdown',String(countdownToggle.checked)));const stagePreviewToggle=$('stage-preview-toggle');if(stagePreviewToggle){stagePreviewToggle.checked=localStorage.getItem('fingerDrumStagePreview')!=='false';stagePreviewToggle.addEventListener('change',()=>localStorage.setItem('fingerDrumStagePreview',String(stagePreviewToggle.checked)));}
  $('guide-sound-toggle').addEventListener('change',()=>showShortcutFeedback(`お手本ガイド音：${$('guide-sound-toggle').checked?'ON':'OFF'}`));
  $('name-display-toggle').addEventListener('change',applyNameVisibility);
  offsetSlider.addEventListener('input',e=>{inputOffsetMs=+e.target.value;offsetDisplay.textContent=inputOffsetMs;});
  $('practice-start')?.addEventListener('click',()=>{if(!isDuoStepStyleSelected())startPractice();});$('wizard-practice')?.addEventListener('click',event=>{event.preventDefault();event.stopPropagation();if(isDuoStepStyleSelected())return;wizardStartChoice=0;updateWizardStartChoice();runWizardStartChoice();});heroStart.addEventListener('click',()=>{soloProgressionActive=false;endlessSoloRequested=false;modeSelect.value='game';startGame().catch(handleError);});
  endlessSoloStart.addEventListener('click',()=>{
    soloProgressionActive=false;
    endlessSoloRequested=true;
    modeSelect.value='endless';
    twoPlayerToggle.checked=false;
    twoPlayerToggle.dispatchEvent(new Event('change'));
    showShortcutFeedback('🎮 1人エンドレスを開始します');
    startGame().catch(handleError);
  });
  endlessStart.addEventListener('click',()=>{
    soloProgressionActive=false;
    endlessSoloRequested=false;
    modeSelect.value='endless';
    twoPlayerToggle.checked=true;
    twoPlayerToggle.dispatchEvent(new Event('change'));
    showShortcutFeedback('🎮🎮 2人エンドレスを開始します');
    startGame().catch(handleError);
  }); $('btn-play').addEventListener('click',()=>{soloProgressionActive=false;startGame().catch(handleError);}); $('btn-stop').addEventListener('click',stopGame);
  document.querySelectorAll('.level-card').forEach(c=>c.addEventListener('click',()=>{learningLevel.value=c.dataset.level;updateStartSummary();}));
  $('btn-practice-resume').addEventListener('click',resumePractice);$('btn-practice-exit').addEventListener('click',exitPausedPractice);$('btn-resume').addEventListener('click',()=>{if(appState===APP_STATE.PRACTICE_PAUSED)resumePractice();else resumeGame().catch(handleError);});$('btn-abort').addEventListener('click',()=>{if(appState===APP_STATE.PRACTICE_PAUSED)exitPausedPractice();else abortPausedGame();});
  $('mobile-pause')?.addEventListener('click',mobilePauseAction);$('mobile-exit')?.addEventListener('click',mobileExitAction);$('mobile-layout-toggle')?.addEventListener('click',()=>setMobileBattleLayout(mobileBattleLayout==='face'?'side':'face'));$('btn-replay')?.addEventListener('click',playLastReplay);
  const replayExit=$('replay-status-banner');if(replayExit){replayExit.addEventListener('click',exitReplayToResult);replayExit.addEventListener('keydown',event=>{if(event.key==='Enter'||event.code==='Space'){event.preventDefault();exitReplayToResult();}});}$('btn-result-detail').addEventListener('click',toggleResultDetail);$('btn-result-detail-back').addEventListener('click',()=>setResultDetailOpen(false));$('btn-stage-start').addEventListener('click',startFromStagePreview);$('btn-stage-exit').addEventListener('click',exitStagePreview);$('btn-preview-next').addEventListener('click',toggleResultPreview);$('btn-next-rhythm').addEventListener('click',()=>advanceFromResult());$('btn-retry').addEventListener('click',retryFromResult); $('btn-close-result').addEventListener('click',closeResultToTitle);
  $('title-soundboard-close')?.addEventListener('click',()=>setTitleSoundboardOpen(false));
  window.addEventListener('resize',syncResponsiveDuoLayout);
  window.addEventListener('keydown',e=>{const target=e.target instanceof Element?e.target:null;if(e.repeat||target?.closest('input,select,textarea'))return;if(e.key.toLowerCase()==='t'&&[APP_STATE.PRACTICE,APP_STATE.PRACTICE_PAUSED,APP_STATE.PLAYING,APP_STATE.PAUSED].includes(appState)){e.preventDefault();if(isStepGame())cycleStepRhythmCount();else handleTapTempo();return;}if(replayPlaybackActive){if(e.key==='Escape'){e.preventDefault();confirmStopReplayThen(()=>stopGame());return;}if(e.key.toLowerCase()==='e'){e.preventDefault();exitReplayToResult();return;}}if(appState===APP_STATE.RESULT&&e.key.toLowerCase()==='e'){e.preventDefault();playLastReplay();return;}if(appState===APP_STATE.TITLE&&e.key.toLowerCase()==='c'){e.preventDefault();toggleTitleSoundboard();return;}if(appState===APP_STATE.TITLE&&!$('title-drum-soundboard').hidden&&e.key==='Escape'){e.preventDefault();setTitleSoundboardOpen(false);return;}if(appState===APP_STATE.STAGE_PREVIEW&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();changeStagePreviewPattern(e.key==='ArrowUp'?-1:1);return;}if(appState===APP_STATE.STAGE_PREVIEW&&(e.code==='Space'||e.key==='ArrowRight')){e.preventDefault();startFromStagePreview();return;}if(appState===APP_STATE.STAGE_PREVIEW&&e.key==='Escape'){e.preventDefault();exitStagePreview();return;}if(appState===APP_STATE.PLAYING&&duoStepRace.active&&duoStepRace.phase==='practice'&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();changeDuoStepPattern(e.key==='ArrowUp'?-1:1);return;}if(appState===APP_STATE.PRACTICE&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();changePracticePattern(e.key==='ArrowUp'?-1:1);return;}if(appState===APP_STATE.PRACTICE&&e.code==='Space'){e.preventDefault();startGameFromPractice();return;}if(appState===APP_STATE.PRACTICE&&e.key==='Escape'){e.preventDefault();pausePractice();return;}if(appState===APP_STATE.PRACTICE_PAUSED&&e.code==='Space'){e.preventDefault();resumePractice();return;}if(appState===APP_STATE.PRACTICE_PAUSED&&e.key==='Escape'){e.preventDefault();exitPausedPractice();return;}if(e.key==='Escape'&&(appState===APP_STATE.COUNTDOWN||appState===APP_STATE.MEMORIZE)){e.preventDefault();stopGame();window.scrollTo(0,0);return;}if(e.key==='Escape'&&appState===APP_STATE.TITLE&&!$('rhythm-context-menu').hidden){e.preventDefault();closeRhythmContextMenu();return;}if(appState===APP_STATE.RESULT){for(const pid of ['p1','p2']){let ri=PLAYER_KEYS[pid].indexOf(e.key.toLowerCase());if(ri<0&&Object.hasOwn(ALTERNATE_KEYS[pid],e.key.toLowerCase()))ri=ALTERNATE_KEYS[pid][e.key.toLowerCase()];const parts=getResultNextParts();if(ri>=0&&parts[ri]){e.preventDefault();setResultInputDevice('keyboard');handleResultStepHit(parts[ri]);return;}}}if(appState===APP_STATE.RESULT&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();setResultMenuIndex(resultMenuIndex+(e.key==='ArrowUp'?-1:1));return;}if(appState===APP_STATE.RESULT&&(e.key==='ArrowRight'||e.code==='Space')){e.preventDefault();activateResultMenu();return;}if(appState===APP_STATE.RESULT&&e.key.toLowerCase()==='p'&&!$('btn-preview-next').hidden){e.preventDefault();toggleResultPreview();return;}if(e.key==='Escape'&&appState===APP_STATE.RESULT){e.preventDefault();closeResultToTitle();return;}if(appState===APP_STATE.RESULT&&e.key.toLowerCase()==='r'){e.preventDefault();retryFromResult();return;}if(appState===APP_STATE.PRACTICE&&(e.key==='ArrowUp'||e.key==='ArrowDown')){e.preventDefault();changePracticePattern(e.key==='ArrowUp'?-1:1);return;}if(appState===APP_STATE.PLAYING&&e.code==='Space'&&duoStepPracticeLoop){e.preventDefault();startOfficialFromCompetitivePractice();return;}if(appState===APP_STATE.PLAYING&&e.code==='Space'&&endlessMode&&twoPlayerMode&&duoRallyWarmup){e.preventDefault();startOfficialFromCompetitivePractice();return;}if(e.key==='Escape'&&appState===APP_STATE.PLAYING){e.preventDefault();emergencyPause();return;}
    if(e.key==='Escape'&&appState===APP_STATE.PAUSED){e.preventDefault();abortPausedGame();return;}
    if(e.code==='Space'&&appState===APP_STATE.PAUSED){e.preventDefault();resumeGame();return;}
    if(appState===APP_STATE.TITLE&&['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();if(e.key==='ArrowLeft'){if(titleWizardPane===0){stopTitlePreview();showShortcutFeedback('リズム試聴を停止しました');}else setWizardPane(titleWizardPane-1);}else if(e.key==='ArrowRight'){if(titleWizardPane===2)runWizardStartChoice();else setWizardPane(titleWizardPane+1);}else moveWizardSelection(e.key==='ArrowUp'?-1:1);return;}
    const key=e.key.toLowerCase();
    if(appState===APP_STATE.TITLE){
      for(const pid of ['p1','p2']){
        const titlePartIndex=TITLE_DRUM_KEY_CODES[pid].indexOf(e.code);
        if(titlePartIndex>=0){
          const partId=PAD_PART_ORDER[titlePartIndex],icon=$(`title-soundboard-${pid}`)?.querySelector(`[data-part="${partId}"]`),pad=$(`pads-${pid}`)?.querySelector(`[data-id="${partId}"]`);
          e.preventDefault();playTitlePlayerSound(pid,partId,1,icon||pad);if(pad){pad.classList.add('hit');setTimeout(()=>pad.classList.remove('hit'),110);}return;
        }
      }
      if(e.code==='Space'){e.preventDefault();if(titleWizardPane===2)activateWizardStart('space');else setWizardPane(titleWizardPane+1);return;}
      if(key==='1'){e.preventDefault();setLearningLevelByShortcut('guide');return;}
      if(key==='2'){e.preventDefault();setLearningLevelByShortcut('challenge');return;}
      if(key==='3'){e.preventDefault();setLearningLevelByShortcut('memory');return;}
      if(key==='c'){e.preventDefault();toggleCountdownShortcut();return;}
      if(key==='n'){e.preventDefault();toggleNamesShortcut();return;}
      if(e.key==='Enter'){e.preventDefault();titleWizardPane===2?activateWizardStart('enter'):startWizardGame();return;}
    }
    if(key==='o'&&(appState===APP_STATE.TITLE||appState===APP_STATE.PLAYING)){
      e.preventDefault();toggleGuideShortcut();return;
    }
    for(const pid of ['p1','p2']){let i=PLAYER_KEYS[pid].indexOf(key);if(i<0&&Object.hasOwn(ALTERNATE_KEYS[pid],key))i=ALTERNATE_KEYS[pid][key];if(i>=0&&activeParts[i]){e.preventDefault();if(appState===APP_STATE.TITLE){const pad=$(`pads-${pid}`)?.querySelector(`[data-id="${activeParts[i]}"]`);playTitlePlayerSound(pid,activeParts[i],1,pad);if(pad){pad.classList.add('hit');setTimeout(()=>pad.classList.remove('hit'),110);}return;}hitPad(pid,activeParts[i],1);return;}}if(e.code==='Space'){e.preventDefault();return;}});
}

// ==========================================
// Training records / local profiles
// ==========================================
const TRAINING_RECORDS_STORAGE='fingerDrumTrainingRecordsV1';
const TRAINING_PROFILE_STORAGE='fingerDrumTrainingProfileV1';
function loadTrainingDatabase(){try{return JSON.parse(localStorage.getItem(TRAINING_RECORDS_STORAGE)||'{}')||{};}catch(_){return {};}}
function saveTrainingDatabase(data){localStorage.setItem(TRAINING_RECORDS_STORAGE,JSON.stringify(data));}
function getTrainingProfile(){return localStorage.getItem(TRAINING_PROFILE_STORAGE)||'PLAYER 1';}
function setTrainingStatus(message){const node=$('training-status');if(node)node.textContent=message;}
function trainingPatternStats(profile=getTrainingProfile()){
 const db=loadTrainingDatabase(),records=db[profile]||[];
 const byPattern=new Map();
 records.forEach(record=>{const current=byPattern.get(record.patternId)||{patternId:record.patternId,name:record.patternName,plays:0,accuracyTotal:0,misses:0,wrong:0};current.plays++;current.accuracyTotal+=record.accuracy;current.misses+=record.miss;current.wrong+=record.wrong;byPattern.set(record.patternId,current);});
 return [...byPattern.values()].map(item=>({...item,accuracy:Math.round(item.accuracyTotal/item.plays)})).sort((a,b)=>a.accuracy-b.accuracy||(b.misses+b.wrong)-(a.misses+a.wrong));
}
function recordTrainingResult(){
 if(endlessMode||resultGameType==='duo-step')return;
 const profile=getTrainingProfile(),summary=resultSummary('p1'),db=loadTrainingDatabase();
 const list=db[profile]||(db[profile]=[]),pattern=PATTERNS[currentPatternIndex];
 list.push({version:1,at:new Date().toISOString(),patternId:pattern.id,patternName:pattern.name,bpm,accuracy:summary.accuracy,perfect:summary.perfect,great:summary.great,good:summary.good,miss:summary.miss,wrong:summary.wrong,maxCombo:summary.maxCombo});
 if(list.length>300)list.splice(0,list.length-300);saveTrainingDatabase(db);
}
function renderTrainingSummary(){
 const profile=getTrainingProfile(),db=loadTrainingDatabase(),records=db[profile]||[],stats=trainingPatternStats(profile),node=$('training-summary');if(!node)return;
 const average=records.length?Math.round(records.reduce((sum,item)=>sum+item.accuracy,0)/records.length):0,weak=stats[0];
 node.innerHTML=`<div><small>プレイ回数</small><strong>${records.length}</strong></div><div><small>平均精度</small><strong>${average}%</strong></div><div class="training-weak"><small>苦手リズム</small><strong>${weak?weak.name:'記録なし'}</strong>${weak?`<span>${weak.accuracy}% / MISS ${weak.misses+weak.wrong}</span>`:''}</div>`;
}
function openTrainingRecords(){const overlay=$('training-overlay');if(!overlay)return;$('training-profile-name').value=getTrainingProfile();renderTrainingSummary();setTrainingStatus('');overlay.hidden=false;}
function closeTrainingRecords(){$('training-overlay').hidden=true;}
function chooseWeakTrainingPattern(){const weak=trainingPatternStats()[0];if(!weak){setTrainingStatus('まだ練習記録がありません。');return;}const index=PATTERNS.findIndex(pattern=>pattern.id===weak.patternId);if(index<0){setTrainingStatus('対象リズムが見つかりません。');return;}loadPattern(index);updateStartSummary();closeTrainingRecords();showShortcutFeedback(`苦手リズムを選択：${PATTERNS[index].name}`);}
function exportTrainingRecords(){const payload={version:1,exportedAt:new Date().toISOString(),profile:getTrainingProfile(),records:loadTrainingDatabase()};const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`finger-drum-training-${Date.now()}.json`;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setTrainingStatus('練習記録を書き出しました。');}
function importTrainingRecords(file){if(!file)return;const reader=new FileReader();reader.onload=()=>{try{const payload=JSON.parse(String(reader.result||'')),records=payload.records||payload;if(!records||typeof records!=='object'||Array.isArray(records))throw new Error('invalid');saveTrainingDatabase(records);if(payload.profile)localStorage.setItem(TRAINING_PROFILE_STORAGE,String(payload.profile).slice(0,24));$('training-profile-name').value=getTrainingProfile();renderTrainingSummary();setTrainingStatus('練習記録を読み込みました。');}catch(_){setTrainingStatus('JSONを読み込めませんでした。');}};reader.readAsText(file);}
function initTrainingRecords(){
 $('open-training-records')?.addEventListener('click',openTrainingRecords);$('close-training-records')?.addEventListener('click',closeTrainingRecords);$('training-overlay')?.addEventListener('pointerdown',event=>{if(event.target.id==='training-overlay')closeTrainingRecords();});
 $('save-training-profile')?.addEventListener('click',()=>{const name=$('training-profile-name').value.trim().slice(0,24)||'PLAYER 1';localStorage.setItem(TRAINING_PROFILE_STORAGE,name);renderTrainingSummary();setTrainingStatus(`プロフィール「${name}」を使用します。`);});
 $('training-weak-pattern')?.addEventListener('click',chooseWeakTrainingPattern);$('training-export')?.addEventListener('click',exportTrainingRecords);$('training-import')?.addEventListener('change',event=>{importTrainingRecords(event.target.files?.[0]);event.target.value='';});
 $('training-clear')?.addEventListener('click',()=>{if(!confirm('現在のプロフィールの練習記録を消去しますか？'))return;const profile=getTrainingProfile(),db=loadTrainingDatabase();delete db[profile];saveTrainingDatabase(db);renderTrainingSummary();setTrainingStatus('練習記録を消去しました。');});
}

function handleError(err){console.error(err);$('result-modal').hidden=true;setControlsLocked(false);heroStart.disabled=false;endlessSoloStart.disabled=false;endlessStart.disabled=false;heroStart.textContent='▶ 通常チャレンジ';setAppState(APP_STATE.TITLE);}
initApp();
