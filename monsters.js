// @ts-check

/**
 * 系統の型定義
 * @typedef {"ドラゴン" | "悪魔" | "魔獣" | "スライム" | "物質" | "自然" | "ゾンビ" | "???" | "超魔王" | "超伝説"} Race
 */

/**
 * サブ系統の型定義
 * @typedef {"系統の王" | "サマー" | "レジェンド" | "FFBE" | "ダイの大冒険" | "ブレイク" | "神獣王" | "魔王" | "DQMAS" | "深淵の魔王" | "討伐" | "神獣" | "七幻神" | "魔童子" | "ロトの紋章"} SubRace
 */

/**
 * モンスターの基本ステータス
 * @typedef {Object} MonsterStatus
 * @property {number} HP
 * @property {number} MP
 * @property {number} atk
 * @property {number} def
 * @property {number} spd
 * @property {number} int
 */

/**
 * スキルのたね振り設定
 * @typedef {Object} MonsterSeed
 * @property {number} atk
 * @property {number} def
 * @property {number} spd
 * @property {number} int
 */

/**
 * リーダー特性の補正倍率
 * @typedef {Object} MonsterLeaderSkill
 * @property {number} [HP]
 * @property {number} [MP]
 * @property {number} [atk]
 * @property {number} [def]
 * @property {number} [spd]
 * @property {number} [int]
 */

/**
 * リーダー特性の適用対象
 * @typedef {Race | "all" | "break"} LeaderSkillTarget
 */

/**
 * 属性・状態異常耐性値
 * @typedef {Object} MonsterResistance
 * @property {-1 | 0 | 0.5 | 1 | 1.5} fire - メラ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} ice - ヒャド耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} thunder - ギラ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} wind - バギ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} io - イオ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} light - デイン耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} dark - ドルマ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} poisoned - 毒耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} asleep - 眠り耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} confused - 混乱耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} paralyzed - マヒ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} zaki - ザキ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} dazzle - マヌーサ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} spellSeal - 呪文封じ耐性
 * @property {-1 | 0 | 0.5 | 1 | 1.5} breathSeal - 息封じ耐性
 */

/**
 * モンスターデータ定義
 * @typedef {Object} Monsters
 * @property {string} name - モンスター名
 * @property {string} id - モンスター識別ID
 * @property {boolean} [isCustom] - 原作にないオリジナルモンスターか否か
 * @property {10 | 9 | 8 | 7 | 6} rank - ランク (SS: 10, S: 9, A: 8, B: 7, C: 6)
 * @property {Race[]} race - 系統
 * @property {SubRace[]} subRace - サブ系統
 * @property {40 | 35 | 32 | 30 | 28 | 27 | 25 | 23 | 21 | 20 | 18 | 16 | 14 | 8 | 6 | 3} weight - ウェイト
 * @property {MonsterStatus} status - ステータス
 * @property {string[]} initialSkill - デフォルト所持とくぎ
 * @property {string[]} [initialAIDisabledSkills] - AI使用をデフォルトで無効化するとくぎ
 * @property {string[]} [anotherSkills] - カスタム・転生・選択候補とくぎ
 * @property {string} [defaultGear] - デフォルト装備ID
 * @property {MonsterSeed} seed - デフォルトのタネ振り設定
 * @property {150} [seedLimit] - スキルのたねの上限数（省略時120、一部モンスターのみ150等）
 * @property {MonsterLeaderSkill} ls - リーダー特性
 * @property {LeaderSkillTarget} lsTarget - リーダー特性の対象
 * @property {Race} [excludeLsTarget] - リーダー特性の除外対象系統
 * @property {number[]} [AINormalAttack] - AI通常攻撃回数の候補（例: [2, 3]）
 * @property {MonsterResistance} resistance - 属性・状態異常耐性
 * @property {"いのちだいじに"} [defaultAiType] - デフォルトの作戦設定
 */

/** @type {Monsters[]} */
const monsters = [
  {
    name: "マスタードラゴン", //44
    id: "masudora",
    rank: 10, // SSが10でそこから下げる
    race: ["ドラゴン"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 886, MP: 398, atk: 474, def: 521, spd: 500, int: 259 },
    initialSkill: ["天空竜の息吹", "エンドブレス", "テンペストブレス", "煉獄火炎"],
    initialAIDisabledSkills: ["煉獄火炎"],
    anotherSkills: ["グランブレス", "天地雷鳴", "いてつくはどう"],
    defaultGear: "familyNailRadiantWave",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1.15, spd: 1.3 },
    lsTarget: "ドラゴン",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 1, thunder: -1, wind: 1, io: 0.5, light: 0, dark: 1, poisoned: 0, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "宵の華シンリ", //44
    id: "summerShinri",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["サマー"],
    weight: 25,
    status: { HP: 796, MP: 376, atk: 303, def: 352, spd: 542, int: 498 },
    initialSkill: ["涼風一陣", "神楽の術", "昇天斬り", "タップダンス"],
    anotherSkills: ["神速メラガイアー", "メダパニバリア", "圧縮イオナズン", "ベホマズン"],
    defaultGear: "metalNail",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1 }, // ドラゴン系呪文息耐性+1
    lsTarget: "ドラゴン",
    resistance: { fire: 0, ice: 0, thunder: 1, wind: 1, io: 1, light: 0.5, dark: 1, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0.5 },
  },
  {
    name: "魔夏姫アンルシア", //44
    id: "summerAnlucia",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["サマー"],
    weight: 28,
    status: { HP: 809, MP: 328, atk: 614, def: 460, spd: 559, int: 304 },
    initialSkill: ["氷華大繚乱", "フローズンシャワー", "おぞましいおたけび", "スパークふんしゃ"],
    anotherSkills: ["サンダーボルト", "偽りの秘剣"],
    defaultGear: "familyNailTyoma",
    seed: { atk: 45, def: 0, spd: 75, int: 0 },
    ls: { HP: 1 },
    lsTarget: "ドラゴン",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0, thunder: 0, wind: 1, io: 1, light: 1, dark: 0.5, poisoned: 1, asleep: 1, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "怪竜やまたのおろち", //4
    id: "orochi",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 909, MP: 368, atk: 449, def: 675, spd: 296, int: 286 },
    initialSkill: ["むらくもの息吹", "テンペストブレス", "ほとばしる暗闇", "獄炎の息吹"],
    initialAIDisabledSkills: ["ほとばしる暗闇"],
    anotherSkills: ["五連竜牙弾", "オーロラブレス", "大蛇の構え"],
    defaultGear: "kudaki",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "ドラゴン",
    AINormalAttack: [2, 3],
    resistance: { fire: -1, ice: 1.5, thunder: 0.5, wind: 1, io: 1, light: 1, dark: 0.5, poisoned: 0.5, asleep: 1, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 0.5 },
  },
  {
    name: "ヴォルカドラゴン", //44
    id: "voruka",
    rank: 10,
    race: ["ドラゴン"],
    subRace: [],
    weight: 25,
    status: { HP: 1025, MP: 569, atk: 297, def: 532, spd: 146, int: 317 },
    initialSkill: ["ラヴァフレア", "におうだち", "大樹の守り", "テンペストブレス"],
    anotherSkills: ["みがわり", "かえんりゅう", "ハッピーブレス"],
    defaultGear: "flute",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.3 },
    lsTarget: "ドラゴン",
    resistance: { fire: -1, ice: 1.5, thunder: 0.5, wind: 0.5, io: 1.5, light: 1, dark: 1, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "降臨しんりゅう", //44
    id: "shinryu",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["FFBE"],
    weight: 28,
    status: { HP: 842, MP: 346, atk: 341, def: 482, spd: 510, int: 550 },
    initialSkill: ["アルマゲスト", "しのルーレット", "タイダルウェイブ", "ほのお"],
    anotherSkills: ["ミールストーム"],
    defaultGear: "metalNail",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { spd: 1.18 },
    lsTarget: "ドラゴン",
    resistance: { fire: 0, ice: 0.5, thunder: 0.5, wind: 1, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "陸戦騎ラーハルト", //44
    id: "haruto",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["ダイの大冒険"],
    weight: 25,
    status: { HP: 742, MP: 278, atk: 569, def: 410, spd: 562, int: 337 },
    initialSkill: ["真・ハーケンディストール", "真・閃光さみだれ突き", "スパークふんしゃ", "いやしの光"],
    initialAIDisabledSkills: ["真・ハーケンディストール"],
    defaultGear: "metalNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.15, spd: 1.15 },
    lsTarget: "ドラゴン",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 1, thunder: 0.5, wind: 1, io: 0.5, light: 0, dark: 0.5, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "竜の騎士ダイ", //44
    id: "dai",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["ダイの大冒険"],
    weight: 30,
    status: { HP: 690, MP: 300, atk: 620, def: 527, spd: 563, int: 381 },
    initialSkill: ["アバンストラッシュ", "空裂斬", "海波斬", "テンペストブレス"],
    anotherSkills: ["大地斬"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 0.5, wind: 1, io: 0.5, light: -1, dark: 1, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "アバンの使徒ダイ", //4
    id: "daiS",
    rank: 9,
    race: ["ドラゴン"],
    subRace: ["ダイの大冒険"],
    weight: 21,
    status: { HP: 628, MP: 271, atk: 575, def: 492, spd: 518, int: 348 },
    initialSkill: ["大地斬", "海波斬", "空裂斬", "防刃の守り"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.15 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 0.5, wind: 1, io: 0.5, light: 0, dark: 1, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶スカルゴン", //4??
    id: "cursedSkull",
    rank: 8,
    race: ["ドラゴン"],
    subRace: ["ブレイク"],
    weight: 8,
    status: { HP: 649, MP: 182, atk: 463, def: 379, spd: 293, int: 189 },
    initialSkill: ["アンカーナックル", "みがわり", "精霊の守り・強", "防刃の守り"],
    defaultGear: "windCharm",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 1, thunder: 0.5, wind: 1, io: 1, light: 1, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "神獣王WORLD", //最強
    id: "world",
    rank: 10,
    race: ["???"],
    subRace: ["神獣王"],
    weight: 30,
    status: { HP: 810, MP: 334, atk: 661, def: 473, spd: 470, int: 325 },
    initialSkill: ["超魔滅光", "真・ゆうきの斬舞", "神獣の封印", "斬撃よそく"],
    anotherSkills: ["ミナデイン"],
    defaultGear: "kudaki",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1.13, spd: 1.13, atk: 1.05 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 1, thunder: 0.5, wind: 0.5, io: 1, light: -1, dark: 1, poisoned: 1.5, asleep: 0.5, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "死を統べる者ネルゲル", //44
    id: "choNerugeru",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 921, MP: 379, atk: 666, def: 573, spd: 587, int: 372 },
    initialSkill: ["ソウルハーベスト", "黄泉の封印", "暗黒閃", "冥王の奪命鎌"],
    anotherSkills: ["冥王の構え"],
    defaultGear: "kudaki",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0.5, ice: 0, thunder: 0, wind: 0.5, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "憎悪のエルギオス", //44
    id: "choErugi",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 897, MP: 425, atk: 620, def: 619, spd: 564, int: 366 },
    initialSkill: ["失望の光舞", "パニッシュスパーク", "堕天使の理", "光速の連打"],
    initialAIDisabledSkills: ["光速の連打"],
    defaultGear: "lightCharm",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 1, ice: 0, thunder: 0.5, wind: 0.5, io: 0, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "氷炎の化身", //44
    id: "ifShiva",
    rank: 10,
    race: ["???"],
    subRace: ["FFBE"],
    weight: 25,
    status: { HP: 760, MP: 305, atk: 547, def: 392, spd: 467, int: 422 },
    initialSkill: ["ヘルバーナー", "氷魔のダイヤモンド", "炎獣の爪", "真・氷魔の力"],
    anotherSkills: ["アイスエイジ", "地獄の火炎"],
    defaultGear: "genjiNail",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: -1, ice: -1, thunder: 1, wind: 1, io: 0.5, light: 1, dark: 0.5, poisoned: 0.5, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0.5, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "そして伝説へ",
    id: "soshiden",
    rank: 10,
    race: ["超伝説"],
    subRace: [],
    weight: 35,
    status: { HP: 877, MP: 315, atk: 609, def: 495, spd: 505, int: 389 },
    initialSkill: ["でんせつのギガデイン", "いてつくマヒャド", "閃光ジゴデイン", "ロトの剣技"],
    initialAIDisabledSkills: ["でんせつのギガデイン", "ロトの剣技"],
    anotherSkills: ["おうじゃのけん"],
    defaultGear: "shoten",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 0, thunder: 0.5, wind: 1, io: 0, light: 0, dark: 1, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔神ダークドレアム",
    id: "dream",
    rank: 10,
    race: ["???"],
    subRace: ["魔王"],
    weight: 32,
    status: { HP: 909, MP: 317, atk: 742, def: 525, spd: 504, int: 408 },
    initialSkill: ["真・魔神の絶技", "すさまじいオーラ", "魔神の構え", "斬撃よそく"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1.2, atk: 1.2 },
    lsTarget: "???",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 0.5, thunder: 1, wind: 1, io: 1, light: 0, dark: 0, poisoned: 1, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "DARK", //4
    id: "dark",
    rank: 10,
    race: ["???"],
    subRace: ["神獣王", "DQMAS"],
    weight: 30,
    status: { HP: 774, MP: 307, atk: 634, def: 480, spd: 483, int: 291 },
    initialSkill: ["魔手黒闇", "ダークミナデイン", "無情な連撃", "神獣の氷縛"],
    defaultGear: "funkiNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { spd: 1.15, atk: 1.1, def: 0.75 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: 1, io: 0.5, light: 1, dark: -1, poisoned: 0, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "マジェス・ドレアム", //4
    id: "majesu",
    rank: 10,
    race: ["???"],
    subRace: ["神獣王", "DQMAS"],
    weight: 30,
    status: { HP: 813, MP: 312, atk: 644, def: 427, spd: 490, int: 277 },
    initialSkill: ["光芒の絶技", "轟雷滅殺剣", "天雷の舞い", "斬撃よそく"],
    anotherSkills: ["テンペストエッジ"],
    defaultGear: "metalNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 1, thunder: 0, wind: 1, io: -1, light: 0, dark: 1, poisoned: 1.5, asleep: 1, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "新生転生マジェス・ドレアム", //4
    id: "majesuCustom",
    isCustom: true,
    rank: 10,
    race: ["悪魔"], // why？
    subRace: ["神獣王", "DQMAS"],
    weight: 30,
    status: { HP: 813, MP: 312, atk: 644, def: 427, spd: 540, int: 277 }, // S+50
    initialSkill: ["究極の構え", "真・天雷の舞い", "真・轟雷滅殺剣", "光芒の絶技"],
    anotherSkills: ["轟雷滅殺剣", "天雷の舞い", "テンペストエッジ"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 1, thunder: 0, wind: 1, io: -1, light: 0, dark: 1, poisoned: 1.5, asleep: 1, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "闇竜シャムダ",
    id: "shamu",
    rank: 10,
    race: ["???"],
    subRace: ["魔王"],
    weight: 32,
    status: { HP: 831, MP: 329, atk: 622, def: 653, spd: 505, int: 203 },
    initialSkill: ["魔壊裂き", "闇竜の構え", "崩壊裂き", "闇の天地"],
    defaultGear: "kudaki",
    seed: { atk: 75, def: 0, spd: 45, int: 0 },
    ls: { HP: 1.25 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0, io: 1, light: 1.5, dark: -1, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ゴア・サイコピサロ",
    id: "goaPsychoPisaro",
    rank: 10,
    race: ["???"],
    subRace: ["深淵の魔王"],
    weight: 32,
    status: { HP: 839, MP: 400, atk: 634, def: 582, spd: 527, int: 245 },
    initialSkill: ["深淵の儀式", "暴風の儀式", "斬撃よそく", "踊りよそく"],
    anotherSkills: ["禁忌の左腕", "防壁反転"],
    defaultGear: "metalNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: -1, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ゴア・しんりゅうおう", //44
    id: "goashin",
    rank: 10,
    race: ["???"],
    subRace: ["深淵の魔王"],
    weight: 32,
    status: { HP: 852, MP: 349, atk: 676, def: 504, spd: 532, int: 194 },
    initialSkill: ["焦熱の儀式", "昏睡のカギ爪", "虚無の剛拳", "体技よそく"],
    anotherSkills: ["灼熱の息吹"],
    defaultGear: "kudaki",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: -1, ice: 1, thunder: 1, wind: 1, io: 0.5, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ゴア・アスラゾーマ",
    id: "goaAsuraZoma",
    rank: 10,
    race: ["???"],
    subRace: ["深淵の魔王"],
    weight: 32,
    status: { HP: 860, MP: 342, atk: 629, def: 570, spd: 505, int: 204 },
    initialSkill: ["氷華の儀式", "修羅の闘技", "ブリザーウォール", "斬撃よそく"],
    anotherSkills: ["リベンジアーツ"],
    defaultGear: "cursedNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: -1, thunder: 0, wind: 1, io: 0.5, light: 1, dark: 0, poisoned: 1, asleep: 1, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "アレフガルドの伝説", //44
    id: "alefgard",
    rank: 10,
    race: ["超伝説"],
    subRace: [],
    weight: 35,
    status: { HP: 880, MP: 391, atk: 615, def: 555, spd: 469, int: 279 },
    initialSkill: ["勇者の一撃", "竜王の息吹", "ベギラマの剣", "勇者のきらめき"],
    defaultGear: "shoten",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 1, thunder: 0, wind: 1, io: 1, light: 0.5, dark: 0, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "剛拳の姫と獅子王", //44
    id: "arina",
    rank: 10,
    race: ["超伝説"],
    subRace: [],
    weight: 35,
    status: { HP: 871, MP: 375, atk: 624, def: 514, spd: 483, int: 321 },
    initialSkill: ["閃光裂衝拳", "ホワイトアウト", "マヒャドブロウ", "鉄拳の構え"],
    defaultGear: "shoten",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 0, thunder: 1, wind: 0.5, io: 1, light: 1, dark: 1, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "天空竜と夢の魔女", //44
    id: "babara",
    rank: 10,
    race: ["超伝説"],
    subRace: [],
    weight: 35,
    status: { HP: 887, MP: 507, atk: 279, def: 506, spd: 441, int: 568 },
    initialSkill: ["究極呪文マダンテ", "黄金の息吹", "メラゾスペル", "もえさかる業火"],
    anotherSkills: ["圧縮マダンテ"],
    defaultGear: "shoten",
    seed: { atk: 0, def: 10, spd: 80, int: 30 },
    ls: { MP: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 1, thunder: 0.5, wind: 1, io: 1, light: 0, dark: 0.5, poisoned: 1, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "暗黒神と呪われし魔女", //44
    id: "zesika",
    rank: 10,
    race: ["超伝説"],
    subRace: [],
    weight: 35,
    status: { HP: 908, MP: 472, atk: 252, def: 538, spd: 445, int: 571 },
    initialSkill: ["爆炎の流星", "呪いのつえ", "苦悶の魔弾", "ドルマズン"],
    defaultGear: "shoten",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 1, thunder: 1, wind: 0, io: 0, light: 1, dark: 0, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "大勇者と超魔の武人", //44
    id: "aban",
    rank: 10,
    race: ["超伝説"],
    subRace: ["ダイの大冒険"],
    weight: 35,
    status: { HP: 819, MP: 312, atk: 629, def: 450, spd: 453, int: 523 },
    initialSkill: ["破邪のベギラゴン", "クロスレジェンド", "ゴールドフェザー", "無刀陣"],
    anotherSkills: ["灼熱剣舞", "アバンストラッシュ"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 1, thunder: 1, wind: 1, io: 0.5, light: 0, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "闇の覇者りゅうおう", //44
    id: "choRyuou",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 935, MP: 361, atk: 558, def: 658, spd: 447, int: 521 },
    initialSkill: ["邪悪なともしび", "正体をあらわす", "蘇生封じの術", "覇者の怒り"],
    defaultGear: "choRyuouHeart",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.25 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: -1, ice: 1, thunder: 0.5, wind: 0, io: 1, light: 0.5, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 0, breathSeal: 0 },
  },
  {
    name: "剣神ピサロ", //44
    id: "choPisaro",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 886, MP: 401, atk: 651, def: 604, spd: 592, int: 360 },
    initialSkill: ["裂空の一撃", "葬送の剣技", "いてつく乱舞", "ソウルブレイカー"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 1, ice: 0, thunder: 1, wind: -1, io: 0, light: 0.5, dark: 0.5, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔界の神バーン", //44
    id: "choVearn",
    rank: 10,
    race: ["超魔王"],
    subRace: ["ダイの大冒険"],
    weight: 40,
    status: { HP: 924, MP: 507, atk: 433, def: 538, spd: 501, int: 596 },
    initialSkill: ["真・カラミティウォール", "イオラの嵐", "真・カイザーフェニックス", "第三の瞳"],
    anotherSkills: ["大魔王のメラ"],
    defaultGear: "dragonCaneWithoutSpd",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0, ice: 0.5, thunder: 0.5, wind: 1, io: 0, light: 1, dark: 0, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "聖獣ムンババ",
    id: "munbaba",
    rank: 10,
    race: ["自然"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 848, MP: 344, atk: 602, def: 550, spd: 414, int: 226 },
    initialSkill: ["ホーリーナックル", "かばう", "いてつくゆきだま", "ムフォムフォダンス"],
    defaultGear: "familyNail",
    seed: { atk: 30, def: 55, spd: 35, int: 0 },
    ls: { HP: 1.3 },
    lsTarget: "all",
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0.5, io: 1, light: -1, dark: 1, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "神獣王ケトス", //最強 (最強増分320421)
    id: "ketosu",
    rank: 10,
    race: ["???"],
    subRace: ["神獣王"],
    weight: 30,
    status: { HP: 964, MP: 340, atk: 258, def: 641, spd: 392, int: 379 },
    initialSkill: ["神獣王の防壁", "空中ふゆう", "みかわしのひやく", "体技よそく"],
    anotherSkills: ["聖なる流星"],
    defaultGear: "thunderCharm",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.3 },
    lsTarget: "all",
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 1, io: 0.5, light: 0, dark: 1.5, poisoned: 1.5, asleep: 0, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "大地の精霊ルビス", //4
    id: "rubis",
    rank: 10,
    race: ["???"],
    subRace: ["神獣王"],
    weight: 30,
    status: { HP: 840, MP: 406, atk: 247, def: 484, spd: 448, int: 543 },
    initialSkill: ["創世の光陰", "ルビスビーム", "精霊の愛", "神獣王の防壁"],
    defaultGear: "dragonCaneWithoutSpd",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0, thunder: 0.5, wind: 1, io: 1, light: -1, dark: 1, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "支配王レゾム・レザーム", //44
    id: "rezamu",
    rank: 10,
    race: ["???"],
    subRace: ["魔王", "DQMAS"],
    weight: 32,
    status: { HP: 831, MP: 418, atk: 353, def: 509, spd: 465, int: 539 },
    initialSkill: ["怨念ノ凶風", "しはいのさくせん", "傀儡ノ調ベ", "カオスストーム"],
    initialAIDisabledSkills: ["カオスストーム"],
    anotherSkills: ["苛烈な暴風"],
    defaultGear: "lightCharm",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 0, thunder: 1, wind: -1, io: 0.5, light: 1, dark: 0, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0 },
  },
  {
    name: "降臨オメガ", //44 新生防御+50
    id: "omega",
    rank: 10,
    race: ["???"],
    subRace: ["FFBE"],
    weight: 25,
    status: { HP: 930, MP: 369, atk: 335, def: 610, spd: 441, int: 307 },
    initialSkill: ["超はどうほう", "アトミックレイ", "カウンター", "アレイズ"],
    anotherSkills: ["はどうほう"],
    defaultGear: "genjiShield",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0, thunder: 1, wind: 0, io: 0, light: 1, dark: 0, poisoned: 0, asleep: 0, confused: 1, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "暗黒の魔人", //44
    id: "ankoku",
    rank: 10,
    race: ["物質"],
    subRace: ["討伐"],
    weight: 30,
    status: { HP: 969, MP: 279, atk: 427, def: 724, spd: 348, int: 287 },
    initialSkill: ["暗黒しょうへき", "おおいかくす", "ザオリク", "息よそく"],
    anotherSkills: ["体技よそく", "踊りよそく", "だいぼうぎょ"],
    defaultGear: "megaton",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.3 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 1, io: 0.5, light: 1, dark: -1, poisoned: 1.5, asleep: 0, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "真夏の女神クシャラミ", //44
    id: "summerKushalami",
    rank: 10,
    race: ["???"],
    subRace: ["サマー"],
    weight: 25,
    status: { HP: 775, MP: 422, atk: 409, def: 404, spd: 516, int: 408 },
    initialSkill: ["真夏の誘惑", "まどいの風", "マホターン", "ぎゃくふう"],
    defaultGear: "swimSuit",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { MP: 1.2 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0.5, thunder: 0, wind: 1, io: 0, light: 0.5, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "虚空の神ナドラガ", //4
    id: "nadoragaS",
    rank: 9,
    race: ["???"],
    subRace: ["魔王"],
    weight: 23,
    status: { HP: 827, MP: 274, atk: 463, def: 574, spd: 416, int: 328 },
    initialSkill: ["虚空神の福音", "ザオリク", "スパークふんしゃ", "体技よそく"],
    defaultGear: "dragonCaneWithoutSpd",
    defaultAiType: "いのちだいじに",
    seed: { atk: 40, def: 5, spd: 75, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: 1, io: 1, light: 1.5, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0 },
  },
  {
    name: "ディアノーグ", //最強? a45 s75振り
    id: "dianog",
    rank: 9,
    race: ["???"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 603, MP: 272, atk: 474, def: 290, spd: 535, int: 268 },
    initialSkill: ["かがやく息", "スパークふんしゃ", "おぞましいおたけび", "おいかぜ"],
    defaultGear: "lightCharm",
    seed: { atk: 0, def: 0, spd: 0, int: 0 },
    ls: { MP: 1.1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 1.5, ice: 0, thunder: 0.5, wind: 1, io: 1, light: 1, dark: 1, poisoned: 1, asleep: 1, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スライダーキッズ", //最強
    id: "kids",
    rank: 9,
    race: ["スライム"],
    subRace: ["討伐", "DQMAS"],
    weight: 14,
    status: { HP: 743, MP: 196, atk: 434, def: 391, spd: 459, int: 277 },
    initialSkill: ["みがわり・マインドバリア", "竜の眼光", "ザオリク", "カオスストーム"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 20, def: 25, spd: 75, int: 0 },
    ls: { atk: 1.1, def: 1.1 },
    lsTarget: "スライム",
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 0, dark: 1, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 1, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スカルナイト",
    id: "skullKnight",
    rank: 8,
    race: ["ゾンビ"],
    subRace: ["討伐"],
    weight: 8,
    status: { HP: 483, MP: 226, atk: 434, def: 304, spd: 387, int: 281 },
    initialSkill: ["ルカナン", "みがわり", "ザオリク", "防刃の守り"],
    initialAIDisabledSkills: ["ルカナン"],
    anotherSkills: ["ヘルスピア"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 20, def: 5, spd: 95, int: 0 },
    ls: { spd: 1.08 },
    lsTarget: "ゾンビ",
    resistance: { fire: 1.5, ice: 1, thunder: 1, wind: 0.5, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0.5, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "まものテリー&ミレーユ", //最強
    id: "terimire",
    rank: 9,
    race: ["???"],
    subRace: ["討伐", "DQMAS"],
    weight: 6,
    status: { HP: 604, MP: 285, atk: 327, def: 351, spd: 456, int: 453 },
    initialSkill: ["しもふりおとし", "防刃の守り", "カオスストーム", "竜の眼光"],
    defaultGear: "fireCharm",
    seed: { atk: 20, def: 5, spd: 95, int: 0 },
    ls: { MP: 1.15 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0.5, thunder: 0, wind: 1, io: 1, light: -1, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 1, zaki: 0.5, dazzle: 1, spellSeal: 0, breathSeal: 0.5 },
  },
  {
    name: "ルバンカ", //4?
    id: "rubanka",
    rank: 7,
    race: ["物質"],
    subRace: [],
    weight: 6,
    status: { HP: 486, MP: 335, atk: 175, def: 335, spd: 286, int: 240 },
    initialSkill: ["はげしい炎", "みがわり", "みがわり", "みがわり"],
    defaultGear: "familyNail",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.08 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0.5, thunder: 1, wind: 1, io: 0, light: 1, dark: 0, poisoned: 0, asleep: 0.5, confused: 1, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔扉の災禍オムド・レクス", //44
    id: "choOmudo",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 965, MP: 475, atk: 544, def: 684, spd: 272, int: 554 },
    initialSkill: ["タイムストーム", "零時の儀式", "エレメントエラー", "かくせいリバース"],
    anotherSkills: ["閃光雷弾"],
    defaultGear: "dragonCane",
    seed: { atk: 60, def: 60, spd: 0, int: 0 },
    ls: { HP: 1.4, spd: 0.8 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 1, ice: 1, thunder: 0, wind: 0, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "新たなる神ラプソーン", //44
    id: "choRapu",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 1108, MP: 470, atk: 392, def: 529, spd: 418, int: 576 },
    initialSkill: ["呪いの儀式", "はめつの流星", "暗黒神の連撃", "真・闇の結界"],
    initialAIDisabledSkills: ["はめつの流星"],
    anotherSkills: ["絶望の爆炎"],
    defaultGear: "funkiNail",
    seed: { atk: 70, def: 25, spd: 10, int: 15 },
    ls: { HP: 1.35, int: 1.15 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0, ice: 1, thunder: 1, wind: 1, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "万物の王オルゴ・デミーラ",
    id: "choOrugo",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 1040, MP: 424, atk: 660, def: 507, spd: 497, int: 354 },
    initialSkill: ["もえさかるほむら", "無比なる覇気", "破鏡の円舞", "魔空の一撃"],
    defaultGear: "kanazuchi",
    seed: { atk: 95, def: 25, spd: 0, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0, ice: 0, thunder: 1, wind: 1, io: 1, light: 0, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "地獄の帝王エスターク", //最速?
    id: "esta",
    rank: 10,
    race: ["???"],
    subRace: ["魔王"],
    weight: 32,
    status: { HP: 862, MP: 305, atk: 653, def: 609, spd: 546, int: 439 },
    initialSkill: ["必殺の双撃", "帝王のかまえ", "体砕きの斬舞", "ザオリク"],
    initialAIDisabledSkills: ["体砕きの斬舞"],
    anotherSkills: ["いてつくはどう", "真・完全覚醒"],
    defaultGear: "estaSword",
    seed: { atk: 95, def: 15, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3, 4],
    resistance: { fire: 0, ice: 0.5, thunder: 1, wind: 0.5, io: 1, light: 1, dark: 0.5, poisoned: 1, asleep: 1.5, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "邪竜神ナドラガ",
    id: "nadoraga",
    rank: 10,
    race: ["???"],
    subRace: ["魔王"],
    weight: 32,
    status: { HP: 906, MP: 304, atk: 500, def: 619, spd: 454, int: 355 },
    initialSkill: ["翠嵐の息吹", "竜の波濤", "冥闇の息吹", "ザオリク"],
    initialAIDisabledSkills: ["竜の波濤"],
    anotherSkills: ["虚空神の福音", "業炎の息吹"],
    defaultGear: "clubOrb",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0.5, thunder: 0, wind: 1, io: 1, light: 1.5, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0 },
  },
  {
    name: "ダグジャガルマ",
    id: "daguja",
    rank: 10,
    race: ["???"],
    subRace: ["魔王"],
    weight: 32,
    status: { HP: 874, MP: 388, atk: 384, def: 644, spd: 298, int: 522 },
    initialSkill: ["クラックストーム", "属性断罪の刻印", "光のはどう", "ザオリク"],
    defaultGear: "lightCharm",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.15, def: 1.15 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 1, dark: 1, poisoned: 0.5, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 0, breathSeal: 0 },
  },
  {
    name: "闇の大魔王ゾーマ", //44 全ステ20 スキルライン: HP50 def100込み
    id: "zoma",
    rank: 10,
    race: ["???"],
    subRace: ["魔王"],
    weight: 32,
    status: { HP: 794, MP: 404, atk: 518, def: 632, spd: 502, int: 560 },
    initialSkill: ["サイコストーム", "絶対零度", "真・いてつくはどう", "ザオリク"],
    defaultGear: "zomaRobe",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 1, io: 0.5, light: 0, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "竜王", //44 スキルライン: HP100 atk50込み
    id: "ryuou",
    rank: 10,
    race: ["???"],
    subRace: ["魔王"],
    weight: 32,
    status: { HP: 925, MP: 503, atk: 631, def: 445, spd: 425, int: 479 },
    initialSkill: ["くいちぎる", "咆哮", "スパークふんしゃ", "防刃の守り"],
    initialAIDisabledSkills: ["くいちぎる"],
    defaultGear: "dragonCaneWithoutSpd",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 1, io: -1, light: 0, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "かみさま", //多分4
    id: "kamisama",
    rank: 10,
    race: ["???"],
    subRace: ["神獣"],
    weight: 27,
    status: { HP: 763, MP: 397, atk: 389, def: 522, spd: 389, int: 498 },
    initialSkill: ["天界の守り", "神のはどう", "ザオリーマ", "ザオリク"],
    anotherSkills: ["ステテコダンス"],
    defaultGear: "kudaki",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.2, spd: 1.08 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 0.5, thunder: 0.5, wind: 1, io: 1, light: -1, dark: 1, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1.5, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "聖地竜オリハルゴン", //44
    id: "oriharu",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["神獣"],
    weight: 27,
    status: { HP: 820, MP: 324, atk: 558, def: 560, spd: 392, int: 307 },
    initialSkill: ["地殻変動", "アストロン", "テンペストブレス", "天の裁き"],
    initialAIDisabledSkills: ["地殻変動", "天の裁き"],
    anotherSkills: ["大地の守り"],
    defaultGear: "familyNailRadiantWave",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0.5, thunder: 0.5, wind: 1, io: 1, light: 0, dark: 1, poisoned: 1.5, asleep: 1, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "パラディノス", //最強
    id: "paradinos",
    rank: 9,
    race: ["ドラゴン"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 704, MP: 260, atk: 499, def: 481, spd: 237, int: 226 },
    initialSkill: ["超魔神斬り", "聖騎士の守護", "スパークふんしゃ", "防刃の守り"],
    defaultGear: "kanazuchi",
    seed: { atk: 95, def: 25, spd: 0, int: 0 },
    ls: { atk: 1.1, def: 1.1 },
    lsTarget: "ドラゴン",
    resistance: { fire: 0.5, ice: 1, thunder: 0, wind: 0.5, io: 0, light: 0, dark: 1, poisoned: 1.5, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 0.5, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ミステリドール",
    id: "dogu",
    rank: 9,
    race: ["物質"],
    subRace: [],
    weight: 16,
    status: { HP: 854, MP: 305, atk: 568, def: 588, spd: 215, int: 358 },
    initialSkill: ["アストロンゼロ", "衝撃波", "みがわり", "防刃の守り"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 40, def: 80, spd: 0, int: 0 },
    ls: { HP: 1.15 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 1, thunder: 0, wind: 1.5, io: 0, light: 1.5, dark: 1, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "闇魔ティトス",
    id: "titus",
    rank: 9,
    race: ["???"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 837, MP: 236, atk: 250, def: 485, spd: 303, int: 290 },
    initialSkill: ["おおいかくす", "闇の紋章", "防刃の守り", "タップダンス"],
    defaultGear: "thunderCharm",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 1, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "氷魔フィルグレア",
    id: "filgrea",
    rank: 9,
    race: ["???"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 837, MP: 236, atk: 250, def: 485, spd: 303, int: 290 },
    initialSkill: ["おおいかくす", "氷の紋章", "防刃の守り", "ザオリク"],
    defaultGear: "lightCharm",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0, thunder: 1, wind: 1, io: 1, light: 1, dark: 1, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 1, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "宵闇の魔人",
    id: "yoiyami",
    rank: 9,
    race: ["物質"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 864, MP: 264, atk: 367, def: 589, spd: 305, int: 170 },
    initialSkill: ["封印の光", "におうだち", "ザオリク", "防刃の守り"],
    anotherSkills: ["息よそく"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 30, def: 80, spd: 10, int: 0 },
    ls: { HP: 1.15 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 1, dark: -1, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "タイタニス",
    id: "tanisu",
    rank: 10,
    race: ["悪魔"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 772, MP: 458, atk: 329, def: 495, spd: 462, int: 501 },
    initialSkill: ["邪悪なこだま", "絶氷の嵐", "禁忌のかくせい", "邪道のかくせい"],
    anotherSkills: ["呪縛の氷撃", "バギムーチョ"],
    defaultGear: "platinumShield",
    seed: { atk: 0, def: 0, spd: 75, int: 45 },
    ls: { HP: 1.3, spd: 1.25 },
    lsTarget: "悪魔",
    resistance: { fire: 1, ice: 0, thunder: 0.5, wind: 0.5, io: 0.5, light: 1, dark: 0, poisoned: 0.5, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "デュラン",
    id: "dhuran",
    rank: 10,
    race: ["悪魔"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 845, MP: 315, atk: 689, def: 502, spd: 483, int: 255 },
    initialSkill: ["無双のつるぎ", "瞬撃", "昇天斬り", "光のはどう"],
    anotherSkills: ["滅竜の絶技", "誇りのつるぎ"],
    defaultGear: "shoten",
    seed: { atk: 35, def: 0, spd: 85, int: 0 },
    ls: { atk: 1.12, spd: 1.18 },
    lsTarget: "悪魔",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 1, thunder: 0, wind: 0.5, io: 1, light: 0.5, dark: 0, poisoned: 1, asleep: 0, confused: 0, paralyzed: 1, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ディアロゴス",
    id: "rogos",
    rank: 10,
    race: ["悪魔"],
    subRace: ["七幻神"],
    weight: 32,
    status: { HP: 823, MP: 314, atk: 504, def: 383, spd: 486, int: 535 },
    initialSkill: ["カタストロフ", "らいてい弾", "ラストストーム", "イオナルーン"],
    initialAIDisabledSkills: ["イオナルーン"],
    anotherSkills: ["陰惨な暗闇"],
    defaultGear: "familyNail",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.15, spd: 1.15 },
    lsTarget: "悪魔",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 0, thunder: 0, wind: 0, io: 1, light: 1, dark: -1, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "涼風の魔女グレイツェル",
    id: "summerGraytzel",
    rank: 10,
    race: ["悪魔"],
    subRace: ["サマー"],
    weight: 25,
    status: { HP: 852, MP: 314, atk: 258, def: 422, spd: 519, int: 503 },
    initialSkill: ["蠱惑の舞い", "宵の暴風", "悪魔の息見切り", "スパークふんしゃ"],
    anotherSkills: ["妖艶イオマータ"],
    defaultGear: "swimSuit",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { spd: 1.2 },
    lsTarget: "悪魔",
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 0, io: 1, light: 0.5, dark: 0.5, poisoned: 0.5, asleep: 1, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔性の道化ドルマゲス",
    id: "magesu",
    rank: 10,
    race: ["悪魔"],
    subRace: [],
    weight: 25,
    status: { HP: 743, MP: 379, atk: 470, def: 421, spd: 506, int: 483 },
    initialSkill: ["秘術イオマータ", "狂気のいあつ", "マインドバリア", "あんこくのはばたき"],
    anotherSkills: ["絶望の爆炎"],
    defaultGear: "devilSpdHeart",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { spd: 1.18 },
    lsTarget: "悪魔",
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: 1, io: 1, light: 0.5, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "幻惑のムドー",
    id: "mudo",
    rank: 10,
    race: ["悪魔"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 799, MP: 408, atk: 260, def: 589, spd: 435, int: 492 },
    initialSkill: ["催眠の邪弾", "夢の世界", "ギラマータ", "幻術のひとみ"],
    defaultGear: "lightCharm",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.15, def: 1.15 },
    lsTarget: "all",
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 0.5, io: 0, light: 1, dark: 1, poisoned: 1, asleep: 0, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "ズイカク&ショウカク",
    id: "zuisho",
    rank: 10,
    race: ["悪魔"],
    subRace: ["討伐"],
    weight: 25,
    status: { HP: 844, MP: 328, atk: 502, def: 613, spd: 399, int: 158 },
    initialSkill: ["におうだち", "だいぼうぎょ", "昇天斬り", "精霊の守り・強"],
    anotherSkills: ["みがわり", "会心撃"],
    defaultGear: "heavenlyClothes",
    seed: { atk: 55, def: 0, spd: 65, int: 0 },
    ls: { HP: 1.3 },
    lsTarget: "悪魔",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 1, thunder: 0.5, wind: 0.5, io: 0.5, light: 0.5, dark: 0, poisoned: 0.5, asleep: 0.5, confused: 1.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ジャハガロス",
    id: "jaha",
    rank: 10,
    race: ["悪魔"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 810, MP: 403, atk: 256, def: 588, spd: 445, int: 483 },
    initialSkill: ["巨岩投げ", "苛烈な暴風", "魔の忠臣", "精霊の守り・強"],
    anotherSkills: ["超息よそく"],
    defaultGear: "heavenlyClothes",
    seed: { atk: 30, def: 55, spd: 35, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0.5, thunder: 1, wind: 0, io: 0.5, light: 1, dark: 0, poisoned: 0.5, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "リーズレット",
    id: "rizu",
    rank: 10,
    race: ["悪魔"],
    subRace: [],
    weight: 25,
    status: { HP: 780, MP: 375, atk: 326, def: 398, spd: 492, int: 509 },
    initialSkill: ["フローズンスペル", "氷の王国", "雪だるま", "メゾラゴン"],
    anotherSkills: ["吹雪よび"],
    defaultGear: "devilSpdHeart",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { spd: 1.15, int: 1.15 },
    lsTarget: "悪魔",
    resistance: { fire: 1, ice: -1, thunder: 1, wind: 0, io: 1, light: 0.5, dark: 0.5, poisoned: 1, asleep: 1, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "イブール", //4
    id: "iburu",
    rank: 10,
    race: ["悪魔"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 815, MP: 414, atk: 292, def: 511, spd: 449, int: 496 },
    initialSkill: ["イオナスペル", "神のはどう", "イブールの誘い", "メゾラゴン"],
    anotherSkills: ["悪夢の雷鳴"],
    defaultGear: "devilSpdHeart",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.15, int: 1.15 },
    lsTarget: "悪魔",
    resistance: { fire: 0.5, ice: -1, thunder: 1, wind: 0.5, io: 1, light: 1.5, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "新生イブール", //4 S+50
    id: "iburuCustom",
    isCustom: true,
    rank: 10,
    race: ["悪魔"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 815, MP: 414, atk: 292, def: 511, spd: 499, int: 496 },
    initialSkill: ["光速イオナスペル", "教祖のはどう", "スパークふんしゃ", "タップダンス"],
    anotherSkills: ["イオナスペル", "神のはどう", "イブールの誘い", "悪夢の雷鳴"],
    defaultGear: "devilSpdHeart",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.15, int: 1.15 },
    lsTarget: "悪魔",
    resistance: { fire: 0.5, ice: -1, thunder: 1, wind: 0.5, io: 1, light: 1.5, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "妖魔軍王ブギー", //4
    id: "boogie",
    rank: 10,
    race: ["悪魔"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 810, MP: 382, atk: 389, def: 499, spd: 438, int: 466 },
    initialSkill: ["ブギウギステップ", "ひれつなさくせん", "スパークふんしゃ", "イオナルーン"],
    anotherSkills: ["たつまき", "ギガ・マホトラ"],
    defaultGear: "ryujinNail",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 0.5, thunder: 1, wind: 0, io: 1, light: 1.5, dark: -1, poisoned: 0.5, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "フォロボシータ", //最強 (最強増分213022)
    id: "foroboshita",
    rank: 10,
    race: ["悪魔"],
    subRace: ["神獣"],
    weight: 27,
    status: { HP: 840, MP: 484, atk: 354, def: 364, spd: 395, int: 501 },
    initialSkill: ["メガントマータ", "ばくえんの秘術", "呪縛の氷撃", "サイコバースト"],
    defaultGear: "ryujinNail",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.4 },
    lsTarget: "悪魔",
    resistance: { fire: 1.5, ice: 0, thunder: 1, wind: 1, io: 1, light: 1.5, dark: 0, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶ライオネック",
    id: "cursedRaio",
    rank: 10,
    race: ["悪魔"],
    subRace: ["ブレイク"],
    weight: 25,
    status: { HP: 740, MP: 375, atk: 397, def: 380, spd: 480, int: 498 },
    initialSkill: ["マガデイン", "メラゾロス", "イオナルーン", "キャンセルステップ"],
    anotherSkills: ["けがれた狂風", "マインドブレス", "結晶の魔弾"],
    defaultGear: "windCane",
    seed: { atk: 0, def: 0, spd: 55, int: 65 },
    ls: { spd: 1.18 },
    lsTarget: "悪魔",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 1, wind: 0, io: 1, light: 0.5, dark: 1, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "ビッグフェイス", //多分44
    id: "bigFace",
    rank: 8,
    race: ["悪魔"],
    subRace: [],
    weight: 8,
    status: { HP: 550, MP: 211, atk: 464, def: 491, spd: 351, int: 234 },
    initialSkill: ["はやぶさ斬り", "みがわり", "精霊の守り・強", "マインドバリア"],
    defaultGear: "lightCharm",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { def: 1.1 },
    lsTarget: "all",
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0.5, io: 1, light: 1, dark: 1, poisoned: 0, asleep: 1, confused: 0.5, paralyzed: 1.5, zaki: 1, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "キングアズライル",
    id: "kingAzurail",
    rank: 10,
    race: ["魔獣"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 967, MP: 293, atk: 267, def: 531, spd: 534, int: 419 },
    initialSkill: ["ヘブンリーブレス", "裁きの極光", "昇天斬り", "光のはどう"],
    anotherSkills: ["黄金の息吹"],
    defaultGear: "cursedNail",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { spd: 1.45 },
    lsTarget: "魔獣",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 0, thunder: 1, wind: 0.5, io: 1, light: 0, dark: 1, poisoned: 0.5, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0 },
  },
  {
    name: "ヘルゴラゴ",
    id: "gorago",
    rank: 10,
    race: ["魔獣"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 692, MP: 406, atk: 609, def: 455, spd: 577, int: 366 },
    initialSkill: ["獣王の猛撃", "波状裂き", "スパークふんしゃ", "キャンセルステップ"],
    initialAIDisabledSkills: ["波状裂き"],
    anotherSkills: ["ハリケーン"],
    defaultGear: "familyNailBeast",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.1, spd: 1.3 },
    lsTarget: "魔獣",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0.5, io: 0.5, light: 1, dark: 0.5, poisoned: 0, asleep: 1, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "てんかいじゅう",
    id: "tenkai",
    rank: 10,
    race: ["魔獣"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 865, MP: 396, atk: 506, def: 428, spd: 513, int: 275 },
    initialSkill: ["ツイスター", "浄化の風", "天翔の舞い", "タップダンス"],
    defaultGear: "ryujinNail",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 1, thunder: 0.5, wind: 0.5, io: 1, light: 0, dark: 0, poisoned: 1, asleep: 1, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔犬レオパルド",
    id: "reopa",
    rank: 10,
    race: ["魔獣"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 791, MP: 333, atk: 590, def: 436, spd: 533, int: 295 },
    initialSkill: ["狂乱のやつざき", "火葬のツメ", "暗黒の誘い", "スパークふんしゃ"],
    anotherSkills: ["いてつくはどう"],
    defaultGear: "kanazuchi",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 0.5, thunder: 1, wind: 0.5, io: 1, light: 1.5, dark: -1, poisoned: 1, asleep: 0, confused: 0, paralyzed: 1, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "百獣の王キングレオ",
    id: "kingReo",
    rank: 10,
    race: ["魔獣"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 780, MP: 305, atk: 579, def: 530, spd: 487, int: 309 },
    initialSkill: ["ビーストアイ", "無慈悲なきりさき", "スパークふんしゃ", "防刃の守り"],
    anotherSkills: ["超こうねつガス", "昇天のこぶし"],
    defaultGear: "funkiNail",
    seed: { atk: 85, def: 0, spd: 35, int: 0 },
    ls: { HP: 1.18, atk: 1.15 },
    lsTarget: "魔獣",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 1, thunder: -1, wind: 0.5, io: 0, light: 1.5, dark: 1, poisoned: 0.5, asleep: 1, confused: 0.5, paralyzed: 0.5, zaki: 0.5, dazzle: 0, spellSeal: 1, breathSeal: 0.5 },
  },
  {
    name: "極彩鳥にじくじゃく", //4
    id: "nijiku",
    rank: 10,
    race: ["魔獣"],
    subRace: ["レジェンド", "DQMAS"],
    weight: 28,
    status: { HP: 862, MP: 289, atk: 316, def: 523, spd: 515, int: 473 },
    initialSkill: ["レインマダンテ", "かえんりゅう", "天雷の息吹", "防刃の守り"],
    anotherSkills: ["極彩鳥のはどう"],
    defaultGear: "ryujinNail",
    seed: { atk: 0, def: 10, spd: 80, int: 30 },
    ls: { HP: 1.2, MP: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 0.5, thunder: 0, wind: 1, io: 1, light: 0.5, dark: 0.5, poisoned: 0.5, asleep: 1, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0.5 },
  },
  {
    name: "ドラ猫親分ドラジ",
    id: "summerDoraji",
    rank: 10,
    race: ["魔獣"],
    subRace: ["サマー"],
    weight: 25,
    status: { HP: 745, MP: 291, atk: 593, def: 444, spd: 541, int: 256 },
    initialSkill: ["抜刀魔獣刃", "閃く短刀", "スパークふんしゃ", "防刃の守り"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1.15, atk: 1.15 },
    lsTarget: "魔獣",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 1.5, thunder: 0, wind: 1, io: 0.5, light: 0.5, dark: 1, poisoned: 1, asleep: 1, confused: 0, paralyzed: 0, zaki: 0.5, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "強新生アウルート", //44 防早50
    id: "aurutoCustom",
    isCustom: true,
    rank: 10,
    race: ["魔獣"],
    subRace: [],
    weight: 25,
    status: { HP: 727, MP: 363, atk: 394, def: 491, spd: 541, int: 488 },
    initialSkill: ["マヒャドストーム", "あんこくのはばたき", "醜悪な暴風", "スパークふんしゃ"],
    defaultGear: "ryujinNail",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { int: 1.15 },
    lsTarget: "魔獣",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1.5, wind: 0, io: 1, light: 1, dark: 0.5, poisoned: 1, asleep: 1, confused: 0, paralyzed: 1.5, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 }, // 混乱バギ無効化
  },
  {
    name: "獣王クロコダイン", //44 新生HP+50
    id: "kurokoS",
    rank: 9,
    race: ["魔獣"],
    subRace: ["ダイの大冒険", "討伐"],
    weight: 14,
    status: { HP: 802, MP: 252, atk: 454, def: 506, spd: 345, int: 222 },
    initialSkill: ["かばう", "ザオリク", "防刃の守り", "いやしの光"],
    defaultGear: "lightCharm",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.18, atk: 1.03 },
    lsTarget: "魔獣",
    resistance: { fire: 0, ice: 1.5, thunder: 0.5, wind: 0, io: 1, light: 0.5, dark: 1, poisoned: 0.5, asleep: 1, confused: 1, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "アントベア",
    id: "antBear",
    rank: 8,
    race: ["魔獣"],
    subRace: [],
    weight: 8,
    status: { HP: 550, MP: 151, atk: 522, def: 234, spd: 495, int: 108 },
    initialSkill: ["ラピッドショット", "しっぷうづき", "スパークふんしゃ", "防刃の守り"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { spd: 1.1 },
    lsTarget: "魔獣",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1.5, thunder: 1, wind: 0.5, io: 1, light: 1, dark: 1, poisoned: 1, asleep: 1, confused: 0.5, paralyzed: 0.5, zaki: 1, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "メタルゴッデス", //44
    id: "goddess",
    rank: 10,
    race: ["スライム"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 208, MP: 490, atk: 601, def: 775, spd: 461, int: 492 },
    initialSkill: ["クアトロマダンテ", "アイアンスラッシュ", "ベホマラー", "ザオリク"],
    anotherSkills: ["女神のはばたき"],
    defaultGear: "slimePaladinHeart",
    defaultAiType: "いのちだいじに",
    seed: { atk: 40, def: 5, spd: 75, int: 0 },
    ls: { HP: 1.2, def: 1.2, spd: 1.2 },
    lsTarget: "スライム",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スライダーヒーロー", //4
    id: "suraHero",
    rank: 10,
    race: ["スライム"],
    subRace: ["レジェンド", "DQMAS"],
    weight: 28,
    status: { HP: 721, MP: 281, atk: 421, def: 649, spd: 510, int: 381 },
    initialSkill: ["アイアンロンド", "ヒーロースパーク", "神のはどう", "息よそく"],
    anotherSkills: ["スキルターン"],
    defaultGear: "familyNailSlime",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { atk: 1.15, def: 1.15 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 0.5, thunder: 0.5, wind: 1, io: -1, light: 0, dark: 1, poisoned: 1.5, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スライダーガール", //4
    id: "suraGirl",
    rank: 10,
    race: ["スライム"],
    subRace: ["レジェンド", "DQMAS"],
    weight: 28,
    status: { HP: 758, MP: 287, atk: 538, def: 615, spd: 494, int: 275 },
    initialSkill: ["ばくれつドライブ", "スパークふんしゃ", "カオスストーム", "息よそく"],
    anotherSkills: ["ミラーステップ"],
    defaultGear: "kudaki",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { spd: 1.2 },
    lsTarget: "スライム",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 1, thunder: -1, wind: 0.5, io: 0, light: 0, dark: 1.5, poisoned: 1.5, asleep: 1, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スラ・ブラスター", //4
    id: "suraBlaster",
    rank: 10,
    race: ["スライム"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 796, MP: 434, atk: 368, def: 608, spd: 468, int: 315 },
    initialSkill: ["S・ブラスター", "インパクトキャノン", "アイアンゲイザー", "ザオリク"],
    defaultGear: "slimePaladinHeart",
    defaultAiType: "いのちだいじに",
    seed: { atk: 20, def: 5, spd: 95, int: 0 },
    ls: { HP: 1.3 },
    lsTarget: "スライム",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 1, io: 1, light: 0.5, dark: 1, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "はぐれロイヤルキング", //44 +HP50
    id: "haguki",
    rank: 10,
    race: ["スライム"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 298, MP: 521, atk: 325, def: 889, spd: 502, int: 542 },
    initialSkill: ["キングストーム", "メタ・マダンテ", "ベホマラー", "ダメージバリア"],
    anotherSkills: ["ブレードターン", "クラウンスパーク", "苛烈な暴風", "みがわり"],
    defaultGear: "familyNailCriticalGuard",
    defaultAiType: "いのちだいじに",
    seed: { atk: 40, def: 5, spd: 75, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ドラゴメタル", //最強 HP100
    id: "dorameta",
    rank: 9,
    race: ["スライム"],
    subRace: [],
    weight: 16,
    status: { HP: 648, MP: 318, atk: 413, def: 619, spd: 466, int: 412 },
    initialSkill: ["チアフルダンス", "みがわり", "光のはどう", "ザオリク"],
    defaultGear: "slimePaladinHeart",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "スラキャンサー", //4?? HP50防御50
    id: "suraCancer",
    rank: 9,
    race: ["スライム"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 674, MP: 207, atk: 350, def: 563, spd: 383, int: 275 },
    initialSkill: ["におうだち", "みがわり", "精霊の守り・強", "マインドバリア"],
    defaultGear: "thunderCharm",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 0.5, ice: 0.5, thunder: 0.5, wind: 1, io: 0.5, light: 0, dark: 1, poisoned: 0, asleep: 0, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ボーグ", //最強??
    id: "bogu",
    rank: 8,
    race: ["スライム"],
    subRace: ["討伐"],
    weight: 8,
    status: { HP: 591, MP: 251, atk: 226, def: 477, spd: 353, int: 304 },
    initialSkill: ["やいばのまもり", "みがわり", "防刃の守り", "タップダンス"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 1, thunder: 0.5, wind: 1.5, io: 1, light: 1, dark: 1, poisoned: 0.5, asleep: 0.5, confused: 1, paralyzed: 1, zaki: 1, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ダークマター", //44
    id: "matter",
    rank: 10,
    race: ["物質"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 913, MP: 307, atk: 394, def: 516, spd: 478, int: 406 },
    initialSkill: ["オーバーホール", "グレネードボム", "防衛指令", "リーサルウェポン"],
    anotherSkills: ["アイアンクロー"],
    defaultGear: "familyNail",
    seed: { atk: 30, def: 40, spd: 15, int: 35 },
    ls: { HP: 1.6, spd: 1.15 },
    lsTarget: "物質",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0.5, io: 0.5, light: 1, dark: 0.5, poisoned: 0, asleep: 1, confused: 1, paralyzed: 1, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ファイナルウェポン", //44
    id: "finalWeapon",
    rank: 10,
    race: ["物質"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 797, MP: 308, atk: 691, def: 431, spd: 492, int: 309 },
    initialSkill: ["羅刹斬", "デッドリースパーク", "破滅プロトコル", "スパークふんしゃ"],
    anotherSkills: ["一刀両断"],
    defaultGear: "kudaki",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.25, spd: 1.15 },
    lsTarget: "物質",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 0.5, thunder: 0.5, wind: 1, io: 1, light: 0, dark: 1, poisoned: 0, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魂の継承者ヒム", //4
    id: "him",
    rank: 10,
    race: ["物質"],
    subRace: ["ダイの大冒険"],
    weight: 25,
    status: { HP: 650, MP: 247, atk: 601, def: 573, spd: 504, int: 234 },
    initialSkill: ["真・闘気拳", "真・グランドクルス", "スパークふんしゃ", "息よそく"],
    anotherSkills: ["ぶちのめす"],
    defaultGear: "funkiNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0, ice: 1, thunder: 1, wind: 1, io: 1, light: 0, dark: 1, poisoned: 0, asleep: 0, confused: 1.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "恐怖の風ヘルクラウダー", //4
    id: "hellClouder",
    rank: 10,
    race: ["物質"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 793, MP: 308, atk: 280, def: 610, spd: 508, int: 491 },
    initialSkill: ["真空の凶嵐", "きょうふのはもん", "フロストガスト", "奈落の風"],
    defaultGear: "funkiNail",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 0, thunder: 1, wind: 0, io: 1, light: 0.5, dark: 1, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ヘルクラウド", //4
    id: "castle",
    rank: 10,
    race: ["物質"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 864, MP: 340, atk: 216, def: 620, spd: 462, int: 483 },
    initialSkill: ["ろうじょうのかまえ", "報復の大嵐", "スパークプレス", "スパークふんしゃ"],
    anotherSkills: ["苛烈な暴風"],
    defaultGear: "waveNail",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.2 },
    lsTarget: "物質",
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0.5, io: 0.5, light: 0, dark: 1, poisoned: 0, asleep: 0.5, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "守護神ゴーレム", //4 HP+200
    id: "golem",
    rank: 10,
    race: ["物質"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 1130, MP: 256, atk: 458, def: 677, spd: 393, int: 268 },
    initialSkill: ["マテリアルガード", "おおいかくす", "アースクラッシュ", "ザオリク"],
    anotherSkills: ["アンカースパーク", "メルキドの守護神"],
    defaultGear: "heavenlyClothes",
    defaultAiType: "いのちだいじに",
    seed: { atk: 0, def: 65, spd: 55, int: 0 },
    ls: { atk: 1.2, spd: 0.9 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 1, io: 0.5, light: 0, dark: 1, poisoned: 0, asleep: 1.5, confused: 0, paralyzed: 0, zaki: 0.5, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "キングミミック", //44
    id: "kinmimi",
    rank: 10,
    race: ["物質"],
    subRace: [],
    weight: 25,
    status: { HP: 744, MP: 280, atk: 568, def: 621, spd: 364, int: 327 },
    initialSkill: ["トラウマトラップ", "アンカーラッシュ", "ギガ・マホヘル", "スパークふんしゃ"],
    defaultGear: "kudaki",
    seed: { atk: 95, def: 25, spd: 0, int: 0 },
    ls: { HP: 1.25 },
    lsTarget: "物質",
    AINormalAttack: [1, 3],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0, io: 1, light: 1, dark: 0.5, poisoned: 0, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "タイプG", //99
    id: "typeG",
    rank: 10,
    race: ["物質"],
    subRace: ["討伐"],
    weight: 25,
    status: { HP: 730, MP: 362, atk: 435, def: 487, spd: 751, int: 311 },
    initialSkill: ["流星斬り", "パイロビーム", "ラピッドショット", "ピオリーマ"],
    defaultGear: "falconClaw",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { MP: 1.15, spd: 1.15 },
    lsTarget: "物質",
    AINormalAttack: [1, 3],
    resistance: { fire: 0, ice: 1, thunder: 1, wind: 0.5, io: 0, light: 1, dark: 1, poisoned: 0, asleep: 0, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ダーティードール", //444 新生全ステ20
    id: "dirtyDoll",
    rank: 9,
    race: ["物質"],
    subRace: [],
    weight: 16,
    status: { HP: 672, MP: 291, atk: 562, def: 536, spd: 526, int: 319 },
    initialSkill: ["オカルトソード", "ダーティーショット", "おぞましいおたけび", "スパークふんしゃ"],
    defaultGear: "ryujinNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { spd: 1.15 },
    lsTarget: "物質",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 1, thunder: 0.5, wind: 1, io: 0.5, light: 1, dark: 0.5, poisoned: 0, asleep: 1, confused: 1.5, paralyzed: 0.5, zaki: 0.5, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ポセイドン", //44
    id: "poseidon",
    rank: 10,
    race: ["自然"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 932, MP: 472, atk: 272, def: 625, spd: 306, int: 381 },
    initialSkill: ["太古の舞踏", "深海のソーマ", "ガイアシールド", "体技よそく"],
    anotherSkills: ["聖なる防壁"],
    defaultGear: "holyKingShield",
    defaultAiType: "いのちだいじに",
    seed: { atk: 20, def: 65, spd: 35, int: 0 }, //アマカムより速く
    ls: { HP: 1.4, def: 1.2 },
    lsTarget: "自然",
    resistance: { fire: 0.5, ice: -1, thunder: 1, wind: 0, io: 1, light: 1, dark: 1, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "カシャル", //4
    id: "kashal",
    rank: 10,
    race: ["自然"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 817, MP: 376, atk: 270, def: 554, spd: 464, int: 504 },
    initialSkill: ["サンゴの牢獄", "ためらいの水泡", "メゾラゴン", "ザオリク"],
    anotherSkills: ["ミジカルウェイブ", "テイルフィニッシュ"],
    defaultGear: "platinumShield",
    defaultAiType: "いのちだいじに",
    seed: { atk: 0, def: 25, spd: 30, int: 65 },
    ls: { HP: 1.2, def: 1.2 },
    lsTarget: "自然",
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 1, io: 1, light: 0.5, dark: 1, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "常夏少女ジェマ", //44
    id: "summerGemma",
    rank: 10,
    race: ["自然"],
    subRace: ["サマー", "魔童子"],
    weight: 20,
    status: { HP: 829, MP: 349, atk: 258, def: 423, spd: 470, int: 469 },
    initialSkill: ["グレイシャルサマー", "とこなつの守護", "とこなつのひやく", "斬撃よそく"],
    anotherSkills: ["やすらぎのひざし", "とこなつのワルツ", "タップダンス", "マジックバリア", "フバーハ"],
    defaultGear: "familyNailRadiantWave",
    defaultAiType: "いのちだいじに",
    seed: { atk: 30, def: 25, spd: 10, int: 55 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0, thunder: 0.5, wind: 1, io: 1, light: 0.5, dark: 1, poisoned: 1, asleep: 0, confused: 1, paralyzed: 1, zaki: 1, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "アマカムシカ", //4
    id: "amakamu",
    rank: 10,
    race: ["自然"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 845, MP: 385, atk: 275, def: 618, spd: 383, int: 476 },
    initialSkill: ["雷鳴の舞踏", "天風の陣", "スパークふんしゃ", "ザオリク"],
    anotherSkills: ["鮮烈な稲妻"],
    defaultGear: "mirudraasRobeSpdMinus",
    defaultAiType: "いのちだいじに",
    seed: { atk: 40, def: 80, spd: 0, int: 0 }, //S20%減でポセより遅くするためspd0（HPは損）
    ls: { HP: 1.35 },
    lsTarget: "自然",
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: 0, io: 1, light: -1, dark: 1, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0.5, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "神鳥ラーミア", //4
    id: "ramia",
    rank: 10,
    race: ["自然"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 788, MP: 467, atk: 308, def: 577, spd: 341, int: 502 },
    initialSkill: ["神秘のはごろも", "大空の守り", "ジゴデイン", "神鳥の蘇生"],
    anotherSkills: ["いやしの雨", "聖なる息吹"],
    defaultGear: "lightCane",
    defaultAiType: "いのちだいじに",
    seed: { atk: 0, def: 0, spd: 45, int: 75 }, // 奮起ラプ365抜きのためS383.7必要
    ls: { HP: 1.18, def: 1.15 },
    lsTarget: "自然",
    resistance: { fire: 1, ice: 0.5, thunder: 1, wind: 0.5, io: 0.5, light: -1, dark: 1.5, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "オーシャンボーン", //最強 新生HP+50
    id: "oshabo",
    rank: 10,
    race: ["自然"],
    subRace: [],
    weight: 25,
    status: { HP: 929, MP: 379, atk: 521, def: 449, spd: 418, int: 282 },
    initialSkill: ["におうだち", "だいぼうぎょ", "スパークふんしゃ", "ザオリク"],
    anotherSkills: ["みがわり", "しゃくねつ", "白くかがやく光"],
    defaultGear: "dragonCaneWithoutSpd", //回復20%・体技10%・斬撃10%が適用、におうだち効果アップは非適用
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 }, // やすらぎの光用に30,45,10,35もありか?
    ls: { HP: 1.15, def: 1.15 },
    lsTarget: "自然",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: -1, thunder: 1, wind: 0, io: 0.5, light: 0.5, dark: 1, poisoned: 1, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0.5, dazzle: 1, spellSeal: 1.5, breathSeal: 0 },
  },
  {
    name: "スカルスパイダー",
    id: "skullSpider",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 927, MP: 280, atk: 385, def: 646, spd: 495, int: 283 },
    initialSkill: ["ヴェノムパニック", "ドレッドダンス", "劇毒のきり", "スパークふんしゃ"],
    anotherSkills: ["毒性深化"],
    defaultGear: "funkiNail",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { spd: 1.18 },
    lsTarget: "ゾンビ",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 0, thunder: 1, wind: 0.5, io: 0.5, light: 1, dark: 0, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ラザマナス",
    id: "razama",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 1055, MP: 373, atk: 558, def: 517, spd: 412, int: 253 },
    initialSkill: ["黄金のカギ爪", "紫電の瘴気", "ホラーブレス", "防壁反転"],
    anotherSkills: ["黄泉がえりの舞い"],
    defaultGear: "familyNailBeast",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { spd: 1.18 },
    lsTarget: "ゾンビ",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 0, thunder: 1, wind: 0.5, io: 0.5, light: 1, dark: 0, poisoned: 0, asleep: 1, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "怨恨の骸バラモスゾンビ",
    id: "barazon",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 881, MP: 290, atk: 703, def: 311, spd: 393, int: 403 },
    initialSkill: ["ネクロゴンドの衝撃", "イオナフィスト", "ジェノサイドストーム", "漆黒の儀式"],
    initialAIDisabledSkills: ["漆黒の儀式"],
    defaultGear: "kanazuchi",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.2 },
    lsTarget: "ゾンビ",
    AINormalAttack: [2, 3],
    resistance: { fire: 1.5, ice: 1, thunder: 0.5, wind: 1, io: 0, light: 1.5, dark: 0, poisoned: 0, asleep: 1, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔炎鳥",
    id: "maencho",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 708, MP: 484, atk: 491, def: 386, spd: 433, int: 487 },
    initialSkill: ["れんごくの翼", "プロミネンス", "時ゆがめる暗霧", "ヴェレマータ"],
    initialAIDisabledSkills: ["れんごくの翼"],
    defaultGear: "pharaohBracelet",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.3 },
    lsTarget: "ゾンビ",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 0.5, wind: 1, io: 1, light: 1.5, dark: -1, poisoned: 0, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "くさったまじゅう", //44
    id: "kusamaju",
    rank: 10,
    race: ["ゾンビ"],
    subRace: [],
    weight: 25,
    status: { HP: 812, MP: 286, atk: 561, def: 283, spd: 531, int: 407 },
    initialSkill: ["ヒートヴェノム", "腐乱の波動", "仁王溶かしの息", "スパークふんしゃ"],
    defaultGear: "metalNail",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { spd: 1.18 },
    lsTarget: "ゾンビ",
    resistance: { fire: 1.5, ice: 1, thunder: 1, wind: 0.5, io: 1, light: 0.5, dark: 1, poisoned: 0, asleep: 1, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "デスソシスト",
    id: "desuso",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["七幻神"],
    weight: 27,
    status: { HP: 812, MP: 304, atk: 393, def: 625, spd: 325, int: 504 },
    initialSkill: ["メガントマータ", "防壁反転", "亡者の儀式", "鮮烈な稲妻"],
    defaultGear: "lightCharm",
    seed: { atk: 0, def: 65, spd: 0, int: 55 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1.5, ice: 0.5, thunder: 0, wind: 1, io: 0.5, light: 1, dark: 0, poisoned: 0.5, asleep: 0, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "真・冥王ゴルゴナ", //44 全ステ20
    id: "gorugona",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["ロトの紋章"],
    weight: 25,
    status: { HP: 839, MP: 311, atk: 292, def: 643, spd: 384, int: 519 },
    initialSkill: ["冥府の邪法", "六芒魔法陣", "ザオリク", "斬撃よそく"],
    defaultGear: "silverFeather",
    defaultAiType: "いのちだいじに",
    seed: { atk: 0, def: 50, spd: 0, int: 70 },
    ls: { atk: 1.2, def: 0.95 },
    lsTarget: "ゾンビ",
    resistance: { fire: 1.5, ice: 1, thunder: 1, wind: 1, io: 1, light: 1.5, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "非道兵器超魔ゾンビ", //4
    id: "chomaZombie",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["レジェンド", "ダイの大冒険"],
    weight: 28,
    status: { HP: 869, MP: 265, atk: 638, def: 625, spd: 316, int: 270 },
    initialSkill: ["ボーンスキュル", "超魔改良", "ザオラル", "スパークふんしゃ"],
    defaultGear: "silverFeather",
    defaultAiType: "いのちだいじに",
    seed: { atk: 40, def: 10, spd: 0, int: 70 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 1.5, dark: 0, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ファラオ・カーメン",
    id: "pharaoh",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["討伐"],
    weight: 25,
    status: { HP: 747, MP: 253, atk: 565, def: 504, spd: 450, int: 225 },
    initialSkill: ["太陽神の鉄槌", "氷獄斬り", "ファラオの幻刃", "ファラオの召喚"],
    defaultGear: "kudaki",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 0, thunder: 1, wind: 1, io: 1, light: 1.5, dark: 0.5, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "邪教の使徒ゲマ", //4 新生S+50
    id: "gema",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 784, MP: 333, atk: 528, def: 411, spd: 443, int: 528 },
    initialSkill: ["業火のロンド", "非道の儀式", "闇討ちの魔弾", "石化の呪い"],
    anotherSkills: ["メラゾストーム", "死神の大鎌"],
    defaultGear: "ryujinNail",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.15 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0, thunder: 0.5, wind: 0.5, io: 1, light: 1.5, dark: 0, poisoned: 0.5, asleep: 0.5, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "けがれの渦", //最強？
    id: "kegareUzu",
    rank: 9,
    race: ["ゾンビ"],
    subRace: [],
    weight: 16,
    status: { HP: 627, MP: 381, atk: 367, def: 448, spd: 477, int: 503 },
    initialSkill: ["けがれの封印", "毒滅の稲妻", "みがわり", "ザラキーマ"],
    defaultGear: "ryujinNail",
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1.5, ice: 1, thunder: 1, wind: 0.5, io: 1, light: 1.5, dark: 0.5, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "かげのきし", //444lv70 どく・ほね
    id: "kagekishi",
    rank: 6, //C
    race: ["ゾンビ"],
    subRace: [],
    weight: 3,
    status: { HP: 333, MP: 130, atk: 258, def: 224, spd: 370, int: 119 },
    initialSkill: ["ルカナン", "ルカナン", "ピオリム", "ヘルスピア"],
    defaultGear: "lightCharm",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { def: 1.05 },
    lsTarget: "ゾンビ",
    resistance: { fire: 1.5, ice: 0.5, thunder: 1, wind: 1, io: 1, light: 1, dark: 0.5, poisoned: 0.5, asleep: 0.5, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 0.5, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "名もなき闇の王", //44
    id: "hazama",
    rank: 10,
    race: ["超魔王", "スライム", "ドラゴン", "自然", "魔獣", "物質", "悪魔", "ゾンビ"],
    subRace: ["討伐"],
    weight: 40,
    status: { HP: 744, MP: 523, atk: 619, def: 713, spd: 459, int: 440 },
    initialSkill: ["グランドアビス", "再召喚の儀", "修羅の闇", "殺りくのツメ"],
    anotherSkills: ["混沌のキバ"],
    defaultGear: "kanazuchi",
    seed: { atk: 0, def: 45, spd: 75, int: 0 },
    ls: { HP: 1.35, MP: 1.35 },
    lsTarget: "all",
    excludeLsTarget: "???",
    AINormalAttack: [3],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 1, io: 0, light: 1, dark: -1, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ガルマザード", //44 防御+100 A100 S50
    id: "garumazard",
    rank: 10,
    race: ["???"],
    subRace: ["魔王", "ブレイク"],
    weight: 32,
    status: { HP: 884, MP: 356, atk: 648, def: 633, spd: 477, int: 362 },
    initialSkill: ["マ素侵食", "ハザードウェポン", "ダークハザード", "ギガ・マホトラ"],
    defaultGear: "dragonCaneWithoutSpd",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1.2, atk: 1.1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: 0.5, io: 0.5, light: 1, dark: -1, poisoned: 0, asleep: 0.5, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ガルマッゾ", //44
    id: "garumazzo",
    rank: 10,
    race: ["???"],
    subRace: ["ブレイク", "魔王"],
    weight: 32,
    status: { HP: 884, MP: 356, atk: 548, def: 533, spd: 427, int: 362 },
    initialSkill: ["災禍のマ瘴", "レベル4ハザード", "ダークハザード", "マ素汚染"],
    anotherSkills: ["ギガ・マホトラ"],
    defaultGear: "holyKingShield",
    seed: { atk: 30, def: 25, spd: 95, int: 0 },
    seedLimit: 150,
    ls: { HP: 1.3 },
    lsTarget: "break",
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: 0.5, io: 0.5, light: 1, dark: -1, poisoned: 0, asleep: 0.5, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶ブオーン", //44
    id: "cursedBuon",
    rank: 10,
    race: ["魔獣"],
    subRace: ["ブレイク"],
    weight: 25,
    status: { HP: 937, MP: 294, atk: 561, def: 507, spd: 451, int: 135 },
    initialSkill: ["あらしの乱舞", "マ素のはどう", "こうせきおとし", "ピオリム"],
    anotherSkills: ["マデュライトナックル"],
    defaultGear: "kudaki",
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 0, wind: 1.5, io: 1, light: 1, dark: 0.5, poisoned: 0, asleep: 1, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶帝王エスターク", //44
    id: "cursedEsta",
    rank: 10,
    race: ["???"],
    subRace: ["ブレイク", "魔王"],
    weight: 32,
    status: { HP: 748, MP: 329, atk: 571, def: 561, spd: 499, int: 415 },
    initialSkill: ["凶帝王の双閃", "爆炎の絶技", "凶帝王のかまえ", "スパークふんしゃ"],
    anotherSkills: ["イオマータ"],
    defaultGear: "cursedEstaSword",
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.18 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 0.5, io: 1, light: 0, dark: 0.5, poisoned: 1, asleep: 1, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "凶ウルトラメタキン", //44
    id: "cursedUltraMetakin",
    rank: 10,
    race: ["スライム"],
    subRace: ["ブレイク"],
    weight: 25,
    status: { HP: 227, MP: 469, atk: 522, def: 906, spd: 476, int: 302 },
    initialSkill: ["プチマダンテ・凶", "マ瘴の爆発", "みがわり", "光のはどう"],
    anotherSkills: ["バイオスタンプ"],
    defaultGear: "familyNailRadiantWave",
    seed: { atk: 40, def: 5, spd: 75, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "break",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶メタルキング", //4
    id: "cursedMetakin",
    rank: 9,
    race: ["スライム"],
    subRace: ["ブレイク"],
    weight: 18,
    status: { HP: 205, MP: 424, atk: 494, def: 856, spd: 439, int: 271 },
    initialSkill: ["みがわり", "バイオスタンプ", "防刃の守り", "ザオリク"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.15 },
    lsTarget: "break",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶グレートオーラス", //444
    id: "cursedGreatWalrus",
    rank: 9,
    race: ["魔獣"],
    subRace: ["ブレイク"],
    weight: 16,
    status: { HP: 840, MP: 369, atk: 438, def: 540, spd: 242, int: 354 },
    initialSkill: ["におうだち", "結晶拳・終", "みがわり", "結晶拳・疾風"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "魔獣",
    resistance: { fire: 1.5, ice: 0, thunder: 1, wind: 0.5, io: 1, light: 0.5, dark: 1, poisoned: 0.5, asleep: 1, confused: 0.5, paralyzed: 0, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶シーライオン", //44
    id: "cursedSeaLion",
    rank: 8,
    race: ["魔獣"],
    subRace: ["ブレイク"],
    weight: 8,
    status: { HP: 656, MP: 320, atk: 380, def: 427, spd: 221, int: 327 },
    initialSkill: ["みがわり", "結晶拳・疾風", "防刃の守り", "タップダンス"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.15 },
    lsTarget: "魔獣",
    resistance: { fire: 1.5, ice: 0, thunder: 1, wind: 0.5, io: 1, light: 0.5, dark: 1, poisoned: 0.5, asleep: 1, confused: 0.5, paralyzed: 0.5, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "殺りくの神ダークドレアム", //4
    id: "choDream",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 858, MP: 361, atk: 715, def: 647, spd: 501, int: 312 },
    initialSkill: ["滅びの妙技", "魔神のはやわざ", "秘技グランドクロス", "殺りくの雷刃"],
    defaultGear: "kudaki",
    seed: { atk: 55, def: 0, spd: 65, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0, ice: 0.5, thunder: 0, wind: 0.5, io: 1, light: 0, dark: 0, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "やきとり",
    id: "yakitori",
    isCustom: true,
    rank: 10,
    race: ["ゾンビ"],
    subRace: [],
    weight: 25,
    status: { HP: 300000, MP: 999, atk: 600, def: 450, spd: 300, int: 600 },
    initialSkill: ["終の流星", "溶熱の儀式", "debugbreath", "神のはどう"],
    anotherSkills: ["ベホマラー"],
    defaultGear: "ryujinNail",
    defaultAiType: "いのちだいじに",
    seed: { atk: 55, def: 0, spd: 65, int: 0 },
    ls: { HP: 1 },
    lsTarget: "ゾンビ",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 1, dark: 0, poisoned: 0.5, asleep: 0.5, confused: 1.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
];

const monsterMap = new Map(monsters.map((m) => [m.id, m]));

/**
 * @param {string} monsterId
 */
function findMonsterById(monsterId) {
  return monsterMap.get(monsterId);
}

/**
 * 特性の発動タイミング
 * @typedef {(
 *   "initial" |
 *   "initialAttack" |
 *   "turnStart" |
 *   "support" |
 *   "attack" |
 *   "afterAction" |
 *   "afterActionHeal" |
 *   "following" |
 *   "counter" |
 *   "death" |
 *   "tagTransformation" |
 *   "zombify" |
 *   "reviveNextTurn"
 * )} AbilityTiming
 */

/**
 * 特性によるバフ・特性付与の対象範囲
 * @typedef {"self" | "allies" | "enemies" | "all" | "randomAlly" | "randomEnemy" | "counterTarget"} AbilityTargetScope
 */

/**
 * 特性によるバフ付与設定
 * @typedef {Object} AbilityGrantBuff
 * @property {AbilityTargetScope} targetScope - 付与対象の範囲
 * @property {(target: any, caster?: any) => boolean} [targetCondition] - 対象の絞り込み条件
 * @property {number | ((caster: any) => number)} [randomCount] - ランダム付与時の対象数
 * @property {boolean} [resolveSubstitute] - みがわり先へ対象を移すか
 * @property {AppliedEffect | ((caster?: any) => AppliedEffect)} buffs - 付与するバフ・デバフ（またはそれを返す関数）
 */

/**
 * 特性による別特性の付与設定
 * @typedef {Object} AbilityGrantAbility
 * @property {AbilityTargetScope} targetScope - 付与対象の範囲
 * @property {(target: any, caster?: any) => boolean} [targetCondition] - 対象の絞り込み条件
 * @property {boolean} [excludeSelf] - 自身を対象から除外するか
 * @property {AppliedEffect} [buffs] - 特性と同時に付与するアイコン・持続ターン管理用バフ（例: deathAbility など）
 * @property {Ability} ability - 付与する特性オブジェクト
 */

/**
 * モンスター特性・装備特性・付与特性の定義
 * @typedef {Object} Ability
 *
 * --- 基本情報・発動条件 ---
 * @property {string} [name] - 特性名（識別名）
 * @property {AbilityTiming} timing - 発動タイミング
 * @property {string} [triggerName] - タッグ変身・執念・次ターン蘇生などのトリガー識別名
 * @property {number[]} [turns] - 発動するターン番号のリスト (例: [1, 2])
 * @property {"even" | "odd"} [turnType] - 偶数・奇数ターン限定指定
 * @property {number} [fromTurn] - このターン以降に発動
 * @property {number} [priority] - 同一タイミング内での実行優先度
 *
 * --- フラグ・制御 ---
 * @property {boolean} [isOneTimeUse] - 戦闘中1回のみ発動するか
 * @property {boolean} [removeAfterExecute] - 実行後にこの特性を削除するか（主に grantedAbilities 用）
 * @property {boolean} [disableMessage] - 発動メッセージを非表示にするか
 * @property {boolean} [ignoreSkipDeathAbilityFlag] - 死亡時特性スキップフラグを無視するか
 *
 * --- 判定・実行処理 ---
 * @property {(skillUser: any) => void} [message] - 発動時のカスタムメッセージ出力処理
 * @property {(skillUser: any, arg2?: any, arg3?: any) => boolean} [unavailableIf] - 発動不可条件 (arg2: executingSkill / counterTarget, arg3: receivedSkill)
 * @property {AbilityGrantBuff} [grantBuff] - バフ・デバフ付与設定
 * @property {AbilityGrantAbility} [grantAbility] - 味方・敵への特性付与設定
 * @property {(skillUser: any, arg2?: any, arg3?: any) => Promise<void> | void} [act] - カスタム実行処理 (arg2: executingSkill / counterTarget, arg3: skillsToExecute / receivedSkill)
 */

/** @type {Object.<string, Ability[]>} */
const monsterAbilities = {
  masudora: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          breathEnhancement: { keepOnDeath: true },
          mindAndSealBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: { targetScope: "self", buffs: { breathCharge: { strength: 1.2 } } },
    },
    {
      timing: "support",
      turns: [2],
      grantBuff: { targetScope: "self", buffs: { breathCharge: { strength: 1.5 } } },
    },
    {
      timing: "support",
      turns: [3],
      grantBuff: { targetScope: "self", buffs: { breathCharge: { strength: 2 } } },
    },
    {
      name: "全能の加護",
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("ドラゴン"),
        buffs: { allElementalBoost: { strength: 0.2, duration: 4 } },
      },
    },
    {
      name: "天の竜気上昇付与",
      timing: "initial",
      grantAbility: {
        targetScope: "allies",
        targetCondition: (monster) => monster.race.includes("ドラゴン"),
        ability: {
          name: "天の竜気上昇",
          timing: "afterAction",
          disableMessage: true,
          unavailableIf: (skillUser, executingSkill) => {
            if (getActiveAllies(skillUser, { id: "masudora" }).length < 1 || !executingSkill) return true;
            if (executingSkill.name === "涼風一陣" || executingSkill.type === "breath") return false;
            if (executingSkill.type === "martial") return Math.random() < 0.576;
            return true;
          },
          act: async function (skillUser, executingSkill) {
            await applyDragonPreemptiveAction(skillUser, executingSkill);
          },
        },
      },
    },
    {
      name: "一族の息吹",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("ドラゴン"),
        buffs: { allElementalBreak: { strength: 1, duration: 4, divineDispellable: true } },
      },
    },
    {
      name: "天の竜気発動",
      timing: "attack",
      isOneTimeUse: true,
      message: function () {
        displayMessage("天の竜気の", "効果が発動！");
      },
      unavailableIf: (skillUser) => !skillUser.buffs.dragonPreemptiveAction || skillUser.buffs.dragonPreemptiveAction.strength < 3,
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("ドラゴン"),
        buffs: { preemptiveAction: {} },
      },
    },
  ],
  summerShinri: [
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true } },
      },
    },
    {
      name: "祭の名残",
      timing: "initial",
      grantAbility: {
        targetScope: "allies",
        targetCondition: (monster) => monster.race.includes("ドラゴン"),
        ability: {
          name: "祭の名残付与",
          timing: "afterAction",
          disableMessage: true,
          grantBuff: {
            targetScope: "self",
            buffs: { shinriReduction: { duration: 1, durationPolicy: "roundLimited", unDispellable: true } },
          },
        },
      },
    },
    {
      name: "竜衆の鎮魂",
      timing: "attack",
      turns: [1],
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 5),
      grantBuff: {
        targetScope: "enemies",
        buffs: { reviveBlock: { name: "竜衆の鎮魂", duration: 1 } },
      },
    },
  ],
  world: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          lightBreak: { keepOnDeath: true, strength: 2 },
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
          mindBarrier: { divineDispellable: true, duration: 3 },
          martialReflection: { divineDispellable: true, strength: 1.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      fromTurn: 2,
      grantBuff: { targetScope: "self", buffs: { lightBreakBoost: { strength: 1, maxStrength: 2 } } },
    },
    {
      name: "反撃ののろし",
      timing: "initial",
      grantAbility: {
        targetScope: "allies",
        buffs: { deathAbility: { keepOnDeath: true } },
        ability: {
          name: "反撃ののろしダメージバフ",
          timing: "death",
          message: function (skillUser) {
            displayMessage(`${skillUser.name} がチカラつき`, "反撃ののろし の効果が発動！");
          },
          grantBuff: {
            targetScope: "allies",
            buffs: { worldBuff: { keepOnDeath: true, strength: 0.05, zombieBuffable: true } },
          },
        },
      },
    },
    {
      name: "反撃ののろし回復",
      timing: "death",
      isOneTimeUse: true,
      message: function (skillUser) {
        displayMessage(`${skillUser.name}が チカラつき`, "反撃ののろしがあがった！");
      },
      grantBuff: {
        targetScope: "allies",
        buffs: { continuousHealing: { strength: 275 } },
      },
    },
  ],
  ifShiva: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          tagTransformation: { keepOnDeath: true, act: "幻獣のタッグ" },
          fireBreak: { keepOnDeath: true, strength: 2 },
          iceBreak: { keepOnDeath: true, strength: 2 },
          mindBarrier: { duration: 3 },
        },
      },
    },
    {
      name: "幻獣のタッグ",
      timing: "tagTransformation",
      triggerName: "幻獣のタッグ",
      act: async function (monster) {
        if (Math.random() < 0.5) {
          applyBuff(monster, { slashReflection: { strength: 1, durationPolicy: "roundLimited", duration: 1, skipReflectionEffect: true } });
        } else {
          applyBuff(monster, { spellReflection: { strength: 1, durationPolicy: "roundLimited", duration: 1, skipReflectionEffect: true } });
        }
      },
    },
    {
      name: "双璧の幻獣・改",
      timing: "following",
      unavailableIf: (skillUser, executingSkill) => executingSkill.type === "notskill" || (executingSkill.element !== "fire" && executingSkill.element !== "ice"),
      act: function (skillUser, executingSkill, skillsToExecute) {
        const skillName = executingSkill.element === "fire" ? "アイスエイジ" : "地獄の火炎";
        skillsToExecute.push({ skillInfo: findSkillByName(skillName), firstMessage: `${skillUser.name}の特性により`, lastMessage: `${skillName} が発動！` });
      },
    },
  ],
  soshiden: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          tagTransformation: { keepOnDeath: true, act: "伝説のタッグ3" },
          iceBreak: { unDispellable: true, strength: 2 },
          lightBreak: { keepOnDeath: true, strength: 2 },
          lightSuperBreak: { keepOnDeath: true },
          mindAndSealBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      name: "伝説のタッグ3",
      timing: "tagTransformation",
      triggerName: "伝説のタッグ3",
      act: async function (monster) {
        monster.skill[1] = "ひかりのたま";
        monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
        updateBattleIcons(monster);
        await sleep(150);
        applyHeal(monster, monster.defaultStatus.MP, true);
        await sleep(250);
        delete monster.buffs.lightSuperBreak;
      },
      grantBuff: {
        targetScope: "self",
        buffs: {
          lightUltraBreak: { keepOnDeath: true },
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
          martialReflection: {
            strength: 1.5,
            duration: 2,
            durationPolicy: "roundLimited",
            unDispellable: true,
            skipReflectionEffect: true,
            dispellableByAbnormality: true,
            dispellableBySpecificAbnormality: true,
          },
          soshidenBarrier: { duration: 2, durationPolicy: "roundLimited", divineDispellable: true },
          demonKingBarrier: { duration: 2, durationPolicy: "roundLimited", divineDispellable: true, iconSrc: "none" },
        },
      },
    },
  ],
  alefgard: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          tagTransformation: { keepOnDeath: true, act: "伝説のタッグ1" },
          fireBreak: { keepOnDeath: true, strength: 2 },
          thunderBreak: { keepOnDeath: true, strength: 2 },
          thunderSuperBreak: { keepOnDeath: true },
          mindBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          breathBarrier: { strength: 1 },
        },
      },
    },
    {
      name: "伝説のタッグ1",
      timing: "tagTransformation",
      triggerName: "伝説のタッグ1",
      act: async function (monster) {
        monster.skill[1] = "王女の愛";
        await sleep(150);
        applyHeal(monster, monster.defaultStatus.MP, true);
        await sleep(250);
        delete monster.buffs.fireBreak;
        delete monster.buffs.thunderSuperBreak;
      },
      grantBuff: {
        targetScope: "self",
        buffs: {
          thunderUltraBreak: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.7, duration: 3, iconSrc: "protectiondivineDispellablestr0.7" },
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
  ],
  arina: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          tagTransformation: { keepOnDeath: true, act: "伝説のタッグ4" },
          iceBreak: { keepOnDeath: true, strength: 2 },
          iceSuperBreak: { keepOnDeath: true },
          mindAndSealBarrier: { keepOnDeath: true },
          baiki: { strength: 2 },
          spdUp: { strength: 2 },
        },
      },
    },
    {
      name: "伝説のタッグ4",
      timing: "tagTransformation",
      triggerName: "伝説のタッグ4",
      act: async function (monster) {
        monster.skill[1] = "ひしょうきゃく";
        monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
        updateBattleIcons(monster);
        await sleep(150);
        applyHeal(monster, monster.defaultStatus.MP, true);
        await sleep(250);
        delete monster.buffs.iceSuperBreak;
      },
      grantBuff: {
        targetScope: "self",
        buffs: {
          iceUltraBreak: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
          dodgeBuff: { strength: 0.7, duration: 3 },
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
  ],
  babara: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          tagTransformation: { keepOnDeath: true, act: "伝説のタッグ6" },
          fireBreak: { keepOnDeath: true, strength: 2 },
          lightBreak: { keepOnDeath: true, strength: 1 },
          fireSuperBreak: { keepOnDeath: true },
          lightSuperBreak: { keepOnDeath: true },
          mindAndSealBarrier: { keepOnDeath: true },
          breathReflection: { unDispellable: true, strength: 1.5 },
        },
      },
    },
    {
      name: "伝説のタッグ6",
      timing: "tagTransformation",
      triggerName: "伝説のタッグ6",
      act: async function (monster) {
        monster.skill[1] = "至高の閃光";
        monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
        updateBattleIcons(monster);
        await sleep(150);
        applyHeal(monster, monster.defaultStatus.MP, true);
        await sleep(250);
        delete monster.buffs.fireSuperBreak;
        delete monster.buffs.lightSuperBreak;
      },
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireUltraBreak: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "自動MP超回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP * 0.15, true);
      },
    },
  ],
  zesika: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          tagTransformation: { keepOnDeath: true, act: "伝説のタッグ8" },
          ioBreak: { keepOnDeath: true, strength: 2 },
          darkBreak: { keepOnDeath: true, strength: 2 },
          ioSuperBreak: { keepOnDeath: true },
          darkSuperBreak: { keepOnDeath: true },
          mindAndSealBarrier: { keepOnDeath: true },
          martialReflection: { strength: 1.5, duration: 1, durationPolicy: "roundLimited", unDispellable: true, dispellableByAbnormality: true },
        },
      },
    },
    {
      timing: "support",
      fromTurn: 2,
      grantBuff: {
        targetScope: "self",
        buffs: {
          martialReflection: { strength: 1.5, duration: 1, durationPolicy: "roundLimited", unDispellable: true, dispellableByAbnormality: true, probability: 0.2, noMissDisplay: true },
        },
      },
    },
    {
      name: "伝説のタッグ8",
      timing: "tagTransformation",
      triggerName: "伝説のタッグ8",
      act: async function (monster) {
        monster.skill[1] = "セクシービーム";
        monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
        updateBattleIcons(monster);
        await sleep(150);
        applyHeal(monster, monster.defaultStatus.MP, true);
        await sleep(250);
        delete monster.buffs.ioSuperBreak;
        delete monster.buffs.darkSuperBreak;
        monster.buffs.darkBreak.strength = 1;
      },
      grantBuff: {
        targetScope: "self",
        buffs: {
          ioUltraBreak: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
  ],
  aban: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          tagTransformation: { keepOnDeath: true, act: "因縁のタッグ" },
          fireBreak: { keepOnDeath: true, strength: 1 },
          thunderBreak: { keepOnDeath: true, strength: 1 },
          ioBreak: { keepOnDeath: true, strength: 1 },
          fireSuperBreak: { keepOnDeath: true },
          mindAndSealBarrier: { keepOnDeath: true },
          countDown: { unDispellableByRadiantWave: true, count: 1, wait1Turn: true },
        },
      },
    },
    {
      name: "因縁のタッグ",
      timing: "tagTransformation",
      triggerName: "因縁のタッグ",
      act: async function (monster) {
        monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
        updateBattleIcons(monster);
        await sleep(150);
        applyHeal(monster, monster.defaultStatus.MP, true);
        await sleep(250);
        if (fieldState.turnNum === 2) {
          monster.skill[1] = "火竜変化呪文先制";
          displayMessage("火竜変化呪文が", "【先制】に なった！");
          applyBuff(monster, { abanPreemptive: { keepOnDeath: true } });
        } else {
          monster.skill[1] = "火竜変化呪文";
        }
        delete monster.buffs.thunderBreak;
        delete monster.buffs.ioBreak;
        delete monster.buffs.fireSuperBreak;
        monster.buffs.fireBreak = { keepOnDeath: true, strength: 2, iconSrc: "fireBreakBoost" };
      },
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireUltraBreak: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.4, duration: 3, iconSrc: "protectiondivineDispellablestr0.4" },
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "赤い鱗",
      timing: "support",
      unavailableIf: (skillUser) => !skillUser.flags.abanTransformed,
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.currentStatus.HP * 0.1);
      },
    },
  ],
  choPisaro: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          skillEvasion: { keepOnDeath: true, strength: 0.3 },
          windBreak: { keepOnDeath: true, strength: 2 },
          mindBarrier: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "疾風の化身",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "黄金の秘法",
      timing: "attack",
      disableMessage: true,
      isOneTimeUse: true,
      unavailableIf: (skillUser) => fieldState.turnNum < 3 || skillUser.flags.hasTransformed,
      act: async function (skillUser) {
        await transformTyoma(skillUser);
      },
    },
    {
      name: "剣聖",
      timing: "afterAction",
      disableMessage: true,
      unavailableIf: (skillUser, executingSkill) => !executingSkill || executingSkill.type !== "slash" || (skillUser.flags.hasTransformed && !skillUser.flags.hasTransformedSword),
      act: async function (skillUser) {
        await sleep(100);
        if (fieldState.turnNum === 2 && !skillUser.flags.hasTransformed) {
          displayMessage(`${skillUser.name}は`, "覚醒した！");
          skillUser.iconSrc = `images/icons/${skillUser.id}TransformedSword.jpeg`;
          updateBattleIcons(skillUser);
          skillUser.flags.hasTransformed = true;
          skillUser.flags.hasTransformedSword = true;
          await executeRadiantWave(skillUser, false, false, true);
          skillUser.skill[0] = "剣聖刃";
          skillUser.skill[1] = "貴公子の円舞";
          grantAbility(skillUser, grantedAbilities.choPisaroAwakenedHeal, {
            overrides: { turns: [fieldState.turnNum + 1] },
          });
          grantAbility(skillUser, grantedAbilities.choPisaroAwakenedPreemptive);
          await sleep(400);
          applyBuff(skillUser, { demonKingBarrier: { divineDispellable: true } });
          await sleep(150);
          applyBuff(skillUser, { nonElementalResistance: {} });
          await sleep(150);
          applyBuff(skillUser, { protection: { divineDispellable: true, strength: 0.5, duration: 3 } });
          await sleep(150);
        }
        applyBuff(skillUser, {
          slashReflection: { unDispellable: true, dispellableByAbnormality: true, strength: 1, durationPolicy: "roundLimited", duration: 1, isKanta: true, skipReflectionEffect: true },
        });
        displayMessage(`${skillUser.name}は`, "みがまえた！");
      },
    },
    {
      name: "自動MP大回復",
      timing: "afterActionHeal",
      unavailableIf: (skillUser) => !skillUser.flags.hasTransformed || skillUser.flags.hasTransformedSword,
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP * 0.1, true);
      },
    },
    {
      name: "異形の再生",
      timing: "counter",
      unavailableIf: (skillUser) => !skillUser.flags.hasTransformed || skillUser.flags.hasTransformedSword,
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
      },
    },
  ],
  choVearn: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireBreak: { keepOnDeath: true, strength: 3 },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
          mindBarrier: { keepOnDeath: true },
          slashReflection: { strength: 1, duration: 2, divineDispellable: true, durationPolicy: "roundLimited", isKanta: true, name: "光魔の杖" }, // 混乱でも解除不可
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "若さと力との融合",
      timing: "turnStart",
      disableMessage: true,
      unavailableIf: (skillUser) => !(!skillUser.flags.hasTransformed && !skillUser.buffs.stoned && (skillUser.currentStatus.HP / skillUser.defaultStatus.HP <= 0.5 || fieldState.turnNum > 2)),
      act: async function (skillUser) {
        await transformTyoma(skillUser);
      },
    },
    {
      name: "鬼眼の解放",
      timing: "turnStart",
      disableMessage: true,
      unavailableIf: (skillUser) => !(skillUser.flags.hasTransformed && !skillUser.buffs.stoned && !skillUser.buffs.vearnBarrier && skillUser.currentStatus.HP / skillUser.defaultStatus.HP <= 0.5),
      act: async function (monster) {
        await sleep(200);
        monster.iconSrc = "images/icons/choVearnTransformedBeast.jpeg";
        updateBattleIcons(monster);
        monster.currentStatus.MP = 0;
        updateMonsterBar(monster);
        await executeRadiantWave(monster, false, false, true);
        monster.skill[0] = "うちくだく";
        monster.skill[1] = "鬼眼砲";
        removeAbility(monster, grantedAbilities.vearnTransformedBarriers);
        displayMessage("＊「お前に勝つことが", "  今の余の全てなのだッ！！！");
        applyBuff(monster, { vearnBarrier: { keepOnDeath: true, strength: 0.75 } });
        await sleep(150);
        displayMessage(`${monster.name}の特性`, "魔獣化 が発動！");
        await sleep(150);
        applyBuff(monster, { nonElementalResistance: {} });
        await sleep(400);
        applyDamage(monster, monster.defaultStatus.HP, -1);
        await sleep(400);
      },
    },
    {
      name: "光魔の杖",
      timing: "support",
      turns: [1, 2],
      unavailableIf: (skillUser) => skillUser.flags.hasTransformed,
      act: async function (skillUser) {
        applyDamage(skillUser, 60, 1, true);
      },
      grantBuff: {
        targetScope: "self",
        buffs: {
          manaBoost: { strength: 1.2, name: "光魔の杖" },
          powerCharge: { strength: 1.2, name: "光魔の杖" },
        },
      },
    },
    {
      name: "大魔王の魔力",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "鬼眼のチカラ",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      unavailableIf: (skillUser) => !skillUser.flags.hasTransformed,
      act: async function (skillUser) {
        applyHeal(skillUser, 45, true);
      },
    },
    {
      name: "瞳化",
      timing: "attack",
      unavailableIf: (skillUser) => !skillUser.flags.hasTransformed || skillUser.buffs.vearnBarrier,
      act: async function (skillUser) {
        for (const monster of skillUser.enemies) {
          if (monster.buffs.kiganLevel && monster.buffs.kiganLevel.strength === 3) {
            delete monster.buffs.kiganLevel;
            applyBuff(monster, { sealed: {} });
          }
        }
      },
    },
  ],
  dream: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          dreamBuff: { keepOnDeath: true },
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
          demonKingBarrier: { divineDispellable: true },
        },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: {
          powerCharge: { strength: 1.1 },
          slashEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
          spellEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
          breathEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "魔神のチカラ",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      act: async function (skillUser) {
        applyHeal(skillUser, 45, true);
      },
    },
    {
      name: "魔神のいげん",
      timing: "afterAction",
      unavailableIf: (skillUser) => !skillUser.flags.thisTurn.applyDreamEvasion,
      act: async function (skillUser) {
        delete skillUser.flags.thisTurn.applyDreamEvasion;
        grantAbility(skillUser, grantedAbilities.dreamMajinNoIgenNextTurn, {
          overrides: { turns: [fieldState.turnNum + 1] },
        });
      },
      grantBuff: {
        targetScope: "self",
        buffs: { spdUp: { strength: 1 } },
      },
    },
  ],
  goaPsychoPisaro: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, left: 3, name: "ラストスタンド" },
          windBreak: { keepOnDeath: true, strength: 2, iconSrc: "windBreakBoost" },
          mindBarrier: { duration: 3 },
          ritualReflection: { strength: 1.5, duration: 3, unDispellable: true, dispellableByAbnormality: true },
        },
      },
    },
    {
      name: "いきなり冥界の霧",
      timing: "initialAttack",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性により`, "冥界の霧 が発動！");
      },
      grantBuff: {
        targetScope: "all",
        buffs: { healBlock: {} },
      },
    },
    {
      name: "魔族の痕跡風の使い手付与",
      timing: "support",
      turns: [1],
      disableMessage: true,
      grantBuff: {
        targetScope: "allies",
        buffs: { windBreak: { divineDispellable: true, durationPolicy: "roundLimited", duration: 2, strength: 1, iconSrc: "windBreakBoost" } },
      },
    },
    {
      name: "サイコ・ワールド",
      timing: "support",
      turns: [1, 2],
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性`, "サイコ・ワールド が発動！");
      },
      act: async function () {
        await changeField("psychoField", 1);
      },
    },
  ],
  goashin: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          breathReflection: { strength: 1, duration: 4, durationPolicy: "turnBased" }, // いては解除可能
          danceReflection: { strength: 1, duration: 3, durationPolicy: "turnBased" }, // いては解除可能
          autoRevive: {
            keepOnDeath: true,
            divineDispellable: true,
            strength: 1,
            reapplyProbability: 0.72,
            reviveFlags: { revivedByDestructiveImpulse: true },
            reviveBuffs: {
              baiki: { strength: 1 },
              defUp: { strength: 1 },
              spdUp: { strength: 1 },
              intUp: { strength: 1 },
            },
          },
          fireBreak: { keepOnDeath: true, strength: 2, iconSrc: "fireBreakBoost" },
          mindBarrier: { duration: 3 },
          ritualReflection: { strength: 1.5, duration: 3, unDispellable: true, dispellableByAbnormality: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: { targetScope: "self", buffs: { powerCharge: { strength: 2 } } },
    },
    {
      name: "竜王の痕跡炎の使い手付与",
      timing: "support",
      turns: [1],
      disableMessage: true,
      grantBuff: {
        targetScope: "allies",
        buffs: { fireBreak: { divineDispellable: true, durationPolicy: "roundLimited", duration: 2, strength: 1, iconSrc: "fireBreakBoost" } },
      },
    },
  ],
  choOrugo: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          mindBarrier: { keepOnDeath: true },
          fireBreak: { keepOnDeath: true, strength: 2 },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "偽りの化身",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "オルゴ変身第2形態",
      timing: "attack",
      fromTurn: 2,
      disableMessage: true,
      isOneTimeUse: true,
      unavailableIf: (skillUser) => skillUser.buffs.stoned || skillUser.flags.hasTransformed,
      act: async function (skillUser) {
        await transformTyoma(skillUser);
      },
    },
    {
      name: "不滅の美",
      timing: "zombify",
      triggerName: "不滅の美",
      act: async function (monster) {
        monster.iconSrc = "images/icons/choOrugoZombified.jpeg";
        updateBattleIcons(monster);
        displayMessage("＊「ぐははははっ！", "  おうじょうぎわの悪い やつらめ！");
        monster.flags.orugoDeleteUnbreakableAttack = true;
        await sleep(150);
        applyDamage(monster, monster.defaultStatus.MP, -1, true);
      },
    },
    {
      name: "怨嗟のうめき",
      timing: "reviveNextTurn",
      triggerName: "怨嗟のうめき",
      act: async function (monster) {
        monster.skill[0] = "溶熱の儀式";
        delete monster.flags.zombieProbability;
        delete monster.flags.isUnAscensionable;
        delete monster.flags.zombifyActName;
        monster.iconSrc = "images/icons/choOrugoRevived.jpeg";
        updateBattleIcons(monster);
        displayMessage("＊「グゲゴゴゴゴゴ……。", "  許さぬ… 許さぬぞ……。");
        applyBuff(monster, { reviveBlock: { unDispellableByRadiantWave: true } });
        await sleep(150);
        applyDamage(monster, monster.defaultStatus.MP, -1, true);
        applyBuff(monster, { countDown: { unDispellableByRadiantWave: true, count: 1, wait1Turn: true } });
      },
    },
  ],
  paradinos: [
    {
      name: "聖騎士のよろい",
      timing: "initial",
      unavailableIf: (skillUser) => hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 2),
      grantBuff: {
        targetScope: "self",
        buffs: { defUp: { strength: 1 } },
      },
    },
    {
      name: "斬撃で魔神斬り",
      timing: "following",
      unavailableIf: (skillUser, executingSkill) => !isDamageExistingSkill(executingSkill) || executingSkill.type !== "slash",
      act: function (skillUser, executingSkill, skillsToExecute) {
        skillsToExecute.push({ skillInfo: findSkillByName("魔神斬り"), firstMessage: `${skillUser.name}の特性により`, lastMessage: "魔神斬り が発動！" });
      },
    },
  ],
  tanisu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          iceBreak: { keepOnDeath: true, strength: 1 },
          mindAndSealBarrier: { keepOnDeath: true },
          protection: { strength: 0.5, duration: 3, noCrimsonMist: true },
        },
      },
    },
    {
      name: "一族のいかり",
      timing: "support",
      turns: [1],
      grantAbility: {
        targetScope: "allies",
        targetCondition: (monster) => monster.race.includes("悪魔"),
        buffs: { deathAbility: { keepOnDeath: true } },
        ability: {
          name: "一族のいかり",
          timing: "death",
          ignoreSkipDeathAbilityFlag: true,
          message: function (skillUser) {
            displayMessage(`${skillUser.name} がチカラつき`, "一族のいかり の効果が発動！");
          },
          grantBuff: {
            targetScope: "allies",
            targetCondition: (target) => target.race.includes("悪魔"),
            buffs: {
              baiki: { strength: 1 },
              defUp: { strength: 1 },
              spdUp: { strength: 1 },
              intUp: { strength: 1 },
            },
          },
        },
      },
    },
    {
      name: "禁忌の封印",
      timing: "attack",
      turns: [1],
      message: function () {
        displayMessage("特性により", "禁忌の封印 が発動！");
      },
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: {
          tabooSeal: { keepOnDeath: true, strength: -0.5 },
          internalSpdUp: { keepOnDeath: true, strength: 0.5 },
        },
      },
    },
    {
      name: "魔の心臓",
      timing: "afterAction",
      isOneTimeUse: true,
      unavailableIf: (skillUser, executingSkill) => !executingSkill || executingSkill.type !== "martial",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: { autoRevive: { keepOnDeath: true, strength: 0.5 } },
      },
    },
    {
      name: "超回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
      },
    },
  ],
  rogos: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          thunderBreak: { keepOnDeath: true, strength: 2 },
          windBreak: { keepOnDeath: true, strength: 2 },
          darkBreak: { keepOnDeath: true, strength: 2 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          thunderBreakBoost: { strength: 1, maxStrength: 3 },
          windBreakBoost: { strength: 1, maxStrength: 3 },
          darkBreakBoost: { strength: 1, maxStrength: 3 },
        },
      },
    },
    {
      name: "偽神の威光付与",
      timing: "initial",
      grantAbility: {
        targetScope: "allies",
        targetCondition: (monster) => monster.race.includes("悪魔"),
        buffs: { autoRadiantWave: { durationPolicy: "roundLimited", duration: 3 } },
        ability: {
          name: "偽神の威光実行",
          timing: "support",
          priority: 1, // 奈落の衣より先に実行
          message: function () {
            displayMessage("偽神の威光の", "効果が発動！");
          },
          unavailableIf: (skillUser) => !skillUser.buffs.hasOwnProperty("autoRadiantWave"),
          act: async function (skillUser) {
            await executeRadiantWave(skillUser);
          },
        },
      },
    },
    {
      name: "奈落の衣",
      timing: "support",
      grantBuff: {
        targetScope: "self",
        targetCondition: (target) => !hasAbnormality(target),
        buffs: { protection: { divineDispellable: true, strength: 0.5, durationPolicy: "roundLimited", duration: 1 } },
      },
    },
  ],
  summerGraytzel: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { windBreak: { keepOnDeath: true, strength: 1 } },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true } },
      },
    },
    {
      name: "魔女のベール",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: {
          slashBarrier: { strength: 1 },
          paralyzeBarrier: { duration: 3 },
        },
      },
    },
    {
      name: "悪魔衆の踊り",
      timing: "following",
      unavailableIf: (skillUser, executingSkill) => !isDamageExistingSkill(executingSkill) || executingSkill.type !== "dance" || !hasEnoughMonstersOfType(skillUser.allies, "悪魔", 4),
      act: function (skillUser, executingSkill, skillsToExecute) {
        skillsToExecute.push({ skillInfo: findSkillByName("ディバインフェザー"), firstMessage: `${skillUser.name}の特性により`, lastMessage: "ディバインフェザー が発動！" });
      },
    },
  ],
  iburu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { breathEvasion: { duration: 3, divineDispellable: true } },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "悪夢の再生",
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: {
          autoRevive: {
            keepOnDeath: true,
            divineDispellable: true,
            strength: 0.5,
            reviveBuffs: { iburuSpdUp: { strength: 0.5 } },
          },
        },
      },
    },
  ],
  iburuCustom: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { breathEvasion: { duration: 3, divineDispellable: true } },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "悪夢の再生",
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: {
          autoRevive: {
            keepOnDeath: true,
            divineDispellable: true,
            strength: 0.5,
            reviveBuffs: { iburuSpdUp: { strength: 0.5 } },
          },
        },
      },
    },
    {
      name: "いきなり悪魔系にマインドバリア",
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: { mindBarrier: { duration: 3 } },
      },
    },
    {
      name: "悪魔衆の誘い",
      timing: "following",
      unavailableIf: (skillUser, executingSkill) => Boolean(executingSkill.order) || executingSkill.type !== "martial" || !hasEnoughMonstersOfType(skillUser.allies, "悪魔", 5),
      act: function (skillUser, executingSkill, skillsToExecute) {
        skillsToExecute.push({ skillInfo: findSkillByName("イブールの誘い"), firstMessage: `${skillUser.name}の特性により`, lastMessage: "イブールの誘い が発動！" });
      },
    },
  ],
  boogie: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          mindBarrier: { keepOnDeath: true },
          spellReflection: { strength: 1, duration: 4, durationPolicy: "turnBased" },
          spdUp: { strength: 2 },
        },
      },
    },
  ],
  foroboshita: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.5 },
          mpCostMultiplier: { strength: 2, keepOnDeath: true },
          iceBreak: { keepOnDeath: true, strength: 1 },
          ioBreak: { keepOnDeath: true, strength: 1 },
          breathReflection: { keepOnDeath: true, strength: 1 },
          manaBoost: { strength: 2 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
  ],
  munbaba: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          iceBreak: { keepOnDeath: true, strength: 1 },
          lightBreak: { keepOnDeath: true, strength: 1 },
          autoRevive: {
            keepOnDeath: true,
            divineDispellable: true,
            strength: 1,
            reapplyProbability: 0.72,
            reviveBuffs: {
              baiki: { strength: 1 },
              defUp: { strength: 1 },
              spellBarrier: { strength: 1 },
            },
          },
          protection: { strength: 0.34, duration: 3, noCrimsonMist: true },
        },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        buffs: { lightResistance: { strength: 3 } },
      },
    },
    {
      name: "はんげきのゆきだま",
      timing: "counter",
      act: async function (skillUser, counterTarget) {
        await executeSkill(skillUser, findSkillByName("はんげきのゆきだま1発目"), counterTarget, true, false);
      },
    },
  ],
  gorago: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { mindBarrier: { keepOnDeath: true } },
      },
    },
    {
      name: "一族のほこり",
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("魔獣"),
        buffs: {
          goragoAtk: { strength: 0.15 },
          goragoSpd: { strength: 0.15 },
        },
      },
    },
    {
      name: "孤高の獣",
      timing: "support",
      turns: [1],
      grantAbility: {
        targetScope: "allies",
        excludeSelf: true,
        targetCondition: (monster) => monster.race.includes("魔獣"),
        buffs: { deathAbility: { keepOnDeath: true } },
        ability: {
          name: "孤高の獣発動",
          timing: "death",
          isOneTimeUse: true,
          ignoreSkipDeathAbilityFlag: true,
          message: function (skillUser) {
            displayMessage(`${skillUser.name} がチカラつき`, "孤高の獣 の効果が発動！");
          },
          unavailableIf: (skillUser) => getActiveAllies(skillUser, { name: "ヘルゴラゴ" }).length === 0,
          act: async function (skillUser) {
            const targetMonsters = getActiveAllies(skillUser, { name: "ヘルゴラゴ" });
            for (const helgorago of targetMonsters) {
              const currentStrength = helgorago.buffs.powerCharge?.strength;
              let newStrength = 1.5;
              if (currentStrength === 1.5) {
                newStrength = 2;
              } else if (currentStrength >= 2) {
                newStrength = 3;
              }
              applyBuff(helgorago, { powerCharge: { strength: newStrength, duration: 1, durationPolicy: "afterAction" } }); // 行動後にデクリメント
            }
          },
        },
      },
    },
    {
      name: "孤高の獣光の洗礼部分",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
  ],
  antBear: [
    {
      name: "体技攻撃でなめまわし",
      timing: "following",
      unavailableIf: (skillUser, executingSkill) => !isDamageExistingSkill(executingSkill) || executingSkill.type !== "martial",
      act: function (skillUser, executingSkill, skillsToExecute) {
        skillsToExecute.push({ skillInfo: findSkillByName("なめまわし"), firstMessage: `${skillUser.name}の特性により`, lastMessage: "なめまわし が発動！" });
      },
    },
  ],
  matter: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { ioBreak: { keepOnDeath: true, strength: 2 } },
      },
    },
    {
      name: "起爆装置",
      timing: "support",
      turns: [1],
      grantAbility: {
        targetScope: "allies",
        targetCondition: (monster) => monster.race.includes("物質"),
        buffs: { deathAbility: { keepOnDeath: true } },
        ability: {
          name: "起爆装置爆発",
          timing: "death",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}は`, "爆発した！");
          },
          act: async function (skillUser) {
            await executeSkill(skillUser, findSkillByName("起爆装置"), null, true, true);
          },
        },
      },
    },
    {
      name: "いきなり斬撃よそく",
      timing: "support",
      turns: [1],
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の`, "斬撃よそく！");
      },
      grantBuff: {
        targetScope: "self",
        buffs: { slashReflection: { strength: 1.5, duration: 1, durationPolicy: "roundLimited", unDispellable: true, dispellableByAbnormality: true } },
      },
    },
    {
      name: "せん滅指令",
      timing: "support",
      turns: [3, 6, 9],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("物質"),
        buffs: { powerCharge: { strength: 2 } },
      },
    },
    {
      name: "ハイパーチャージ",
      timing: "support",
      turns: [3],
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP, true);
      },
    },
    {
      name: "一族のまもり",
      timing: "support",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("物質"),
        buffs: {
          sacredBarrier: { duration: 1, durationPolicy: "roundLimited" },
          protection: { strength: 0.2, durationPolicy: "roundLimited", duration: 1, noCrimsonMist: true },
        },
      },
    },
    {
      name: "超回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
      },
    },
  ],
  kinmimi: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { mindBarrier: { keepOnDeath: true } },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { slashReflection: { strength: 1, duration: 1, unDispellable: true, isKanta: true, dispellableByAbnormality: true } },
      },
    },
    {
      name: "ふくしゅうの呪い",
      timing: "death",
      priority: -1,
      isOneTimeUse: true,
      unavailableIf: (skillUser) => isPartyWipedOut(skillUser.allies),
      act: async function (skillUser) {
        for (const monster of skillUser.allies) {
          if (Math.random() < 0.23) {
            await reviveMonster(monster, 0.25, false, true);
          } else {
            displayMiss(monster);
          }
        }
        await sleep(440);
      },
    },
  ],
  dirtyDoll: [
    {
      timing: "support",
      turns: [1],
      grantBuff: { targetScope: "self", buffs: { dodgeBuff: { strength: 0.5, duration: 3 } } },
    },
    {
      name: "ふくしゅうの呪い",
      timing: "death",
      priority: -1,
      isOneTimeUse: true,
      unavailableIf: (skillUser) => isPartyWipedOut(skillUser.allies),
      act: async function (skillUser) {
        for (const monster of skillUser.allies) {
          if (Math.random() < 0.23) {
            await reviveMonster(monster, 0.25, false, true);
          } else {
            displayMiss(monster);
          }
        }
        await sleep(440);
      },
    },
  ],
  poseidon: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { mindAndSealBarrier: { keepOnDeath: true } },
      },
    },
    {
      name: "原始の活力",
      timing: "support",
      turns: [1],
      disableMessage: true,
      grantAbility: {
        targetScope: "allies",
        targetCondition: (monster) => monster.race.includes("自然"),
        ability: {
          name: "原始の活力発動",
          timing: "afterAction",
          message: function () {
            displayMessage("原始の活力の 効果が発動！");
          },
          unavailableIf: (skillUser, executingSkill) => {
            if (!executingSkill) return true;
            return !(executingSkill.targetType === "dead" || executingSkill.isHealSkill);
          },
          grantBuff: {
            targetScope: "allies",
            buffs: { defUp: { strength: 1 } },
          },
        },
      },
    },
    {
      name: "わだつみの庇護",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("自然"),
        buffs: { poseidonProtection: { keepOnDeath: true, strength: 0.1, durationPolicy: "roundLimited", duration: 1, iconSrc: "protectiondivineDispellablestr0.1" } },
      },
    },
    {
      name: "わだつみの庇護",
      timing: "support",
      turns: [2],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("自然"),
        buffs: { poseidonProtection: { keepOnDeath: true, strength: 0.2, durationPolicy: "roundLimited", duration: 1, iconSrc: "protectiondivineDispellablestr0.2" } },
      },
    },
    {
      name: "一族のめぐみ",
      timing: "support",
      act: async function (skillUser) {
        for (const monster of skillUser.allies) {
          if (monster.race.includes("自然")) {
            const buffStrength = { 1: 0.05, 2: 0.1, 3: 0.2 }[fieldState.turnNum] || 1;
            applyBuff(monster, { poseidonDefUp: { strength: buffStrength } });
          }
        }
      },
    },
    {
      name: "あまつゆのカーテン",
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("自然"),
        buffs: {
          slashBarrier: { strength: 1 },
          continuousMPHealing: { strength: 0.15, durationPolicy: "roundLimited", duration: 1 },
        },
      },
    },
    {
      name: "原始の嵐",
      timing: "attack",
      fromTurn: 4,
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "自然", 5),
      act: async function (skillUser) {
        await executeSkill(skillUser, findSkillByName("原始の嵐"), null, true, true);
      },
    },
  ],
  kashal: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          iceBreak: { keepOnDeath: true, strength: 1 },
          paralyzedBreak: { keepOnDeath: true, strength: 1 },
          protection: { strength: 0.5, duration: 3, noCrimsonMist: true },
          sacredBarrier: { duration: 1, durationPolicy: "roundLimited" },
        },
      },
    },
    {
      name: "やすらぎの潮付与",
      timing: "initialAttack",
      disableMessage: true,
      grantAbility: {
        targetScope: "enemies",
        ability: {
          name: "やすらぎの潮",
          timing: "death",
          message: function (skillUser) {
            displayMessage(`${skillUser.name} がチカラつき`, "やすらぎの潮 の効果が発動！");
          },
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              if (monster.race.includes("自然") && !monster.flags.isDead) {
                await executeRadiantWave(monster, true);
              }
            }
          },
          grantBuff: {
            targetScope: "enemies",
            targetCondition: (target) => target.race.includes("自然"),
            buffs: { zakiResistance: { strength: 1, probability: 0.598 } },
          },
        },
      },
    },
    {
      name: "自然衆の神速",
      timing: "support",
      turns: [1],
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "自然", 5),
      grantBuff: {
        targetScope: "self",
        buffs: { preemptiveAction: { duration: 2 } },
      },
    },
  ],
  amakamu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { thunderBreak: { keepOnDeath: true, strength: 1 } },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        buffs: {
          confusionBarrier: { duration: 4 },
          mindBarrier: { duration: 4 },
        },
      },
    },
    {
      name: "天風のたづな",
      timing: "initial",
      grantAbility: {
        targetScope: "allies",
        targetCondition: (monster) => monster.race.includes("自然"),
        ability: {
          name: "天風のたづな",
          timing: "counter",
          message: function () {
            displayMessage("天風のたづなの 効果が発動！");
          },
          act: async function (skillUser) {
            await removeSpecificDebuffs(skillUser, ["slashSeal", "martialSeal", "spellSeal", "breathSeal", "reviveBlock", "healBlock", "fear", "tempted"]);
          },
        },
      },
    },
    {
      name: "慈愛の声",
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "randomAlly",
        buffs: { autoRevive: { keepOnDeath: true, strength: 0.5 } },
      },
    },
  ],
  ramia: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          lightBreak: { keepOnDeath: true, strength: 2 },
          healEnhancement: { keepOnDeath: true },
          autoRevive: {
            keepOnDeath: true,
            divineDispellable: true,
            strength: 1,
            reviveBuffs: { protection: { strength: 1, durationPolicy: "roundLimited", duration: 1 } },
          },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          spellBarrier: { strength: 1 },
        },
      },
    },
    {
      name: "不滅のたましい",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("自然"),
        buffs: {
          sacredBarrier: { duration: 1, durationPolicy: "roundLimited" },
          sealBarrier: { duration: 1, durationPolicy: "roundLimited" },
          reviveBlockBarrier: { duration: 1, durationPolicy: "roundLimited" },
        },
      },
    },
    {
      name: "目覚めの聖印",
      timing: "attack",
      turns: [1],
      message: function () {
        displayMessage("特性により", "目覚めの聖印 が発動！");
      },
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("自然"),
        buffs: {
          ramiaElementalGuard: { keepOnDeath: true, strength: 0.34 },
          ramiaElementalGuardSuppression: { keepOnDeath: true, strength: -0.34 },
        },
      },
    },
  ],
  oshabo: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75 },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
          breathReflection: { strength: 1, keepOnDeath: true },
        },
      },
    },
  ],
  skullSpider: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { poisonedBreak: { keepOnDeath: true, strength: 2 } },
      },
    },
    {
      name: "亡者の怨嗟・鏡",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.flags.zombieProbability = 1;
        skillUser.flags.zombifyActName = "亡者の怨嗟・鏡";
      },
    },
    {
      name: "汚毒の巣",
      timing: "initialAttack",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性`, "汚毒の巣 が発動！");
      },
      grantBuff: {
        targetScope: "enemies",
        buffs: {
          poisoned: { isLight: true },
          poisonDepth: { keepOnDeath: true, strength: 3 },
        },
      },
    },
    {
      name: "亡者の怨嗟・鏡",
      timing: "zombify",
      triggerName: "亡者の怨嗟・鏡",
      grantBuff: {
        targetScope: "self",
        buffs: { slashReflection: { strength: 1, durationPolicy: "roundLimited", duration: 1, isKanta: true, skipReflectionEffect: true, zombieBuffable: true } },
      },
    },
  ],
  razama: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          protection: { strength: 0.5, duration: 3 },
          mindBarrier: { duration: 3 },
        },
      },
    },
    {
      name: "不滅の王",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.flags.reviveNextTurn = "不滅の王";
      },
    },
    {
      name: "一族のうらみ",
      timing: "support",
      turns: [1, 2],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("ゾンビ") && target.name !== "ラザマナス" && !target.flags.isUnAscensionable,
        buffs: { zombification: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1, iconSrc: "deathAbility" } },
      },
    },
    {
      name: "死者の解放",
      timing: "support",
      turns: [1],
      grantAbility: {
        targetScope: "allies",
        excludeSelf: true,
        targetCondition: (monster) => monster.race.includes("ゾンビ") && monster.name !== "ラザマナス", // 味方の他のラザマも対象外
        ability: {
          name: "死者の解放",
          timing: "death",
          message: function (skillUser) {
            displayMessage(`${skillUser.name} がチカラつき`, "死者の解放 の効果が発動！");
          },
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("ゾンビ") && !monster.flags.isDead) {
                await removeSpecificDebuffs(monster, ["slashSeal", "martialSeal", "spellSeal", "breathSeal", "reviveBlock", "healBlock"]);
              } else {
                displayMiss(monster);
              }
            }
          },
        },
      },
    },
  ],
  kusamaju: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { fireBreak: { keepOnDeath: true, strength: 1 } },
      },
    },
    {
      name: "屍獣の執念執念部分",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.flags.zombieProbability = 1;
      },
    },
    {
      name: "毒素拡散",
      timing: "initialAttack",
      grantAbility: {
        targetScope: "enemies",
        buffs: { deathAbility: { keepOnDeath: true } },
        ability: {
          name: "毒素拡散",
          timing: "death",
          ignoreSkipDeathAbilityFlag: true,
          message: function (skillUser) {
            displayMessage(`${skillUser.name} がチカラつき`, "毒素拡散 の効果が発動！");
          },
          grantBuff: {
            targetScope: "allies",
            buffs: { poisoned: { probability: 1 } },
          },
        },
      },
    },
    {
      name: "屍獣の執念",
      timing: "death",
      grantBuff: {
        targetScope: "all",
        buffs: {
          defUp: { strength: -1 },
          spellBarrier: { strength: -1 },
          breathBarrier: { strength: -1 },
        },
      },
    },
  ],
  chomaZombie: [
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { anchorAction: { probability: 0.2, noMissDisplay: true } },
      },
    },
    {
      name: "死肉の怨嗟",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.flags.zombieProbability = 1;
        skillUser.flags.zombifyActName = "死肉の怨嗟";
      },
    },
    {
      name: "死肉の怨嗟",
      timing: "zombify",
      triggerName: "死肉の怨嗟",
      grantBuff: {
        targetScope: "self",
        buffs: { baiki: { strength: 2, keepOnDeath: true, zombieBuffable: true } },
      },
    },
    {
      name: "超魔の再生力",
      timing: "afterAction",
      unavailableIf: (skillUser, executingSkill) => executingSkill === null || executingSkill.type === "notskill" || fieldState.turnNum > 5,
      act: async function (skillUser) {
        ascension(skillUser);
        skillUser.currentStatus.MP = Math.max(0, skillUser.currentStatus.MP - 50);
        updateMonsterBar(skillUser);
        await reviveMonster(skillUser, 0.5);
      },
    },
  ],
  pharaoh: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { pharaohPower: { keepOnDeath: true } },
      },
      act: function (skillUser) {
        grantAbility(skillUser, grantedAbilities.pharaohEvenTurnBuffs);
      },
    },
  ],
  gema: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireBreak: { keepOnDeath: true, strength: 1 },
          mindBarrier: { duration: 3 },
          spellReflection: { divineDispellable: true, strength: 1.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          powerCharge: { strength: 1.5 },
          manaBoost: { strength: 1.5 },
        },
      },
    },
    {
      name: "憎悪の怨嗟",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.flags.zombieProbability = 1;
        skillUser.flags.zombifyActName = "憎悪の怨嗟";
      },
    },
    {
      name: "憎悪の怨嗟",
      timing: "zombify",
      triggerName: "憎悪の怨嗟",
      grantBuff: {
        targetScope: "self",
        buffs: { paralyzedBreak: { strength: 2, keepOnDeath: true, zombieBuffable: true } },
      },
    },
    {
      name: "部下呼び",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "教団の光",
      timing: "following",
      unavailableIf: (skillUser, executingSkill) => executingSkill.type !== "ritual" || !hasEnoughMonstersOfType(skillUser.allies, "ゾンビ", 2),
      act: function (skillUser, executingSkill, skillsToExecute) {
        skillsToExecute.push({ skillInfo: findSkillByName("光のはどう体技封じ無視"), firstMessage: `${skillUser.name}の特性により`, lastMessage: "光のはどう体技封じ無視 が発動！" });
      },
    },
  ],
  garumazzo: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          mindAndSealBarrier: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
          martialEvasion: { duration: 3, divineDispellable: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "バイオドレイン付与",
      timing: "initial",
      grantAbility: {
        targetScope: "enemies",
        ability: {
          name: "バイオドレイン",
          timing: "death",
          priority: -1,
          message: function (skillUser) {
            displayMessage(`${skillUser.name} がチカラつき`, "バイオドレイン の効果が発動！");
          },
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              if (isBreakMonster(monster)) {
                const randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95;
                applyHeal(monster, 105 * randomMultiplier, false, false);
              }
            }
          },
        },
      },
    },
    {
      name: "魔界の門",
      timing: "attack",
      act: async function (skillUser) {
        for (const monster of skillUser.enemies) {
          if (monster.buffs.maso) {
            if (monster.buffs.maso.strength === 4) {
              applyBuff(monster, { maso: { strength: 5, maxDepth: 5 }, sealed: {} });
            } else if (monster.buffs.maso.strength < 3) {
              applyBuff(monster, { maso: { maxDepth: 3 } });
            }
          }
        }
      },
    },
  ],
  summerAnlucia: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          iceBreak: { keepOnDeath: true, strength: 1 },
          mindBarrier: { keepOnDeath: true },
          demonKingBarrier: { divineDispellable: true },
          spdUp: { strength: 1 },
        },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: {
          powerCharge: { strength: 2 },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        },
      },
    },
    {
      name: "サンセットビーチ",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "all",
        targetCondition: (target, caster) => !hasEnoughMonstersOfType(caster.allies, "ドラゴン", 5) || target.teamID === caster.teamID,
        buffs: { fireGuard: { strength: 0.5, duration: 4 } },
      },
    },
  ],
  orochi: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireBreak: { keepOnDeath: true, strength: 2 },
          breathEnhancement: { keepOnDeath: true },
          mindBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: { targetScope: "self", buffs: { slashBarrier: { strength: 1 } } },
    },
    {
      name: "竜衆の先鋒",
      timing: "support",
      turns: [1],
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 3),
      grantBuff: {
        targetScope: "self",
        buffs: { preemptiveAction: {} },
      },
    },
    {
      name: "怪竜の竜鱗",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "紅蓮の炎熱",
      timing: "attack",
      grantBuff: {
        targetScope: "enemies",
        buffs: { fireResistance: { strength: -1 } },
      },
    },
  ],
  voruka: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75 },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        },
      },
    },
    {
      name: "竜衆の防魔",
      timing: "support",
      turns: [1],
      act: async function (skillUser) {
        if (hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 5)) {
          for (const monster of skillUser.allies) {
            applyBuff(monster, { spellBarrier: { strength: 1 } });
            await sleep(150);
          }
        } else {
          applyBuff(skillUser, { spellBarrier: { strength: 2 } });
        }
      },
    },
    {
      name: "竜衆の溶鉄",
      timing: "support",
      turns: [1],
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 3),
      act: async function () {
        await changeField("stonedBlock", 3);
      },
    },
    {
      name: "最後に祝福",
      timing: "death",
      isOneTimeUse: true,
      grantBuff: {
        targetScope: "allies",
        buffs: { continuousHealing: { strength: 275 } },
      },
    },
  ],
  shinryu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          iceBreak: { keepOnDeath: true, strength: 2 },
          demonKingBarrier: { divineDispellable: true },
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        },
      },
    },
    {
      name: "自動MP超回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP * 0.15, true);
      },
    },
  ],
  haruto: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 2 },
          spdUp: { strength: 2 },
          spellReflection: { strength: 1, duration: 4, durationPolicy: "turnBased" }, // 混乱でも保持
          mindBarrier: { duration: 2 },
          autoRevive: {
            keepOnDeath: true,
            divineDispellable: true,
            strength: 0.5,
            reviveBuffs: { spdUp: { strength: 2 } },
          },
        },
      },
    },
  ],
  dai: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          lightBreak: { keepOnDeath: true, strength: 2 },
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
          mindAndSealBarrier: { divineDispellable: true, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: { targetScope: "self", buffs: { powerCharge: { strength: 2 } } },
    },
  ],
  cursedSkull: [
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 2 },
          intUp: { strength: 2 },
          defUp: { strength: -1 },
          spellBarrier: { strength: -1 },
        },
      },
    },
    {
      name: "亡者の恨み",
      timing: "initial",
      act: function (skillUser) {
        skillUser.flags.zombieProbability = 0.5;
      },
    },
  ],
  choNerugeru: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          darkBreak: { keepOnDeath: true, strength: 2 },
          mindBarrier: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "闇の供犠",
      timing: "initial",
      act: function (skillUser) {
        for (const monster of skillUser.allies) {
          if (monster.name !== "死を統べる者ネルゲル" && monster.skill[3] !== "プチ神のはどう" && monster.rank > 7) {
            monster.skill[3] = "供物をささげる";
          }
        }
      },
    },
    {
      name: "死の化身",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "冥王の構え付与",
      timing: "afterAction",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性により`, "冥王の構え が発動！");
      },
      unavailableIf: (skillUser, executingSkill) => !executingSkill || executingSkill.type !== "slash",
      act: async function (skillUser) {
        await executeSkill(skillUser, findSkillByName("冥王の構え"));
      },
    },
  ],
  choErugi: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          lightBreak: { keepOnDeath: true, strength: 2 },
          mindBarrier: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "天使のしるし付与",
      timing: "initialAttack",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性`, "天使のしるし が発動！");
      },
      grantBuff: {
        targetScope: "enemies",
        buffs: { angelMark: { keepOnDeath: true } },
      },
    },
    {
      name: "堕天の化身",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
        if (skillUser.flags.hasTransformed) {
          skillUser.skill[0] = "絶望の天舞";
        }
      },
    },
  ],
  choRyuou: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireBreak: { keepOnDeath: true, strength: 2 },
          allElementalBarrier: { strength: 0.5, unDispellable: true, duration: 1 },
          demonKingBarrier: { divineDispellable: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "闇の炎の化身",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "闇の闘気",
      timing: "support",
      unavailableIf: (skillUser) => skillUser.flags.hasTransformed,
      act: async function (skillUser) {
        if (!skillUser.buffs.choRyuouLevel) {
          applyBuff(skillUser, { choRyuouLevel: { unDispellable: true, strength: 1 } });
        } else {
          const newStrength = Math.min(3, skillUser.buffs.choRyuouLevel.strength + 1);
          skillUser.buffs.choRyuouLevel.strength = newStrength;
          updateMonsterBuffsDisplay(skillUser);
        }
      },
    },
    {
      name: "超竜王変身",
      timing: "attack",
      disableMessage: true,
      isOneTimeUse: true,
      unavailableIf: (skillUser) => skillUser.buffs.choRyuouLevel?.strength < 3 || skillUser.flags.hasTransformed,
      act: async function (skillUser) {
        await transformTyoma(skillUser);
      },
    },
  ],
  choDream: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          mindBarrier: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "悪夢の覚醒累計ダメージカウンター付与",
      timing: "initial",
      act: function (skillUser) {
        skillUser.flags.damageDealt = 0;
      },
    },
    {
      name: "無常の衣",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "魔神のチカラ",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      act: async function (skillUser) {
        applyHeal(skillUser, 45, true);
      },
    },
    {
      name: "悪夢の覚醒",
      timing: "afterAction",
      disableMessage: true,
      unavailableIf: (skillUser, executingSkill) => !executingSkill || skillUser.flags.hasTransformed || !skillUser.flags.hasOwnProperty("damageDealt"),
      act: async function (skillUser) {
        await sleep(200);
        displayMessage(`${skillUser.name}は`, `累計${skillUser.flags.damageDealt}ダメージを与えた！`);
        if (skillUser.flags.damageDealt >= 3000) {
          await sleep(200);
          displayMessage(`${skillUser.name}は`, "覚醒した！");
          await transformTyoma(skillUser);
        }
      },
    },
    {
      name: "無に帰すチカラ",
      timing: "counter",
      unavailableIf: (skillUser, counterTarget, receivedSkill) => {
        for (const skillInfo of receivedSkill) {
          if (["slash", "spell", "breath"].includes(skillInfo.type)) return false;
        }
        return true;
      },
      act: async function (skillUser, counterTarget, receivedSkill) {
        const receivedTypes = new Set();
        for (const skillInfo of receivedSkill) {
          receivedTypes.add(skillInfo.type);
        }
        const evasionOption = /** @type {const} */ ({ duration: 1, durationPolicy: "roundLimited", divineDispellable: true });
        if (receivedTypes.has("slash")) {
          applyBuff(skillUser, { slashEvasion: { ...evasionOption } });
          await sleep(100);
        }
        if (receivedTypes.has("spell")) {
          applyBuff(skillUser, { spellEvasion: { ...evasionOption } });
          await sleep(100);
        }
        if (receivedTypes.has("breath")) {
          applyBuff(skillUser, { breathEvasion: { ...evasionOption } });
          await sleep(100);
        }
      },
    },
  ],
  yakitori: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireBreak: { keepOnDeath: true, strength: 1 },
          mindBarrier: { duration: 3 },
          sealed: { duration: 999 },
          elementalShield: { targetElement: "all", remain: 3000, unDispellable: true, iconSrc: "elementalShieldAll" },
        },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: {
          elementalShield: { targetElement: "all", remain: 3000, unDispellable: true, iconSrc: "elementalShieldAll" },
        },
      },
    },
  ],
  majesu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          thunderBreak: { keepOnDeath: true, strength: 2 },
          ioBreak: { keepOnDeath: true, strength: 2 },
          lightBreak: { keepOnDeath: true, strength: 2 },
          mindBarrier: { duration: 3 },
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        },
      },
    },
    {
      timing: "support",
      turns: [2],
      grantBuff: {
        targetScope: "self",
        buffs: {
          slashEvasion: { unDispellable: true, duration: 4 },
          spellEvasion: { unDispellable: true, duration: 4 },
          breathEvasion: { unDispellable: true, duration: 4 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
          thunderBreakBoost: { strength: 1, maxStrength: 3 },
          ioBreakBoost: { strength: 1, maxStrength: 3 },
          lightBreakBoost: { strength: 1, maxStrength: 3 },
        },
      },
    },
    {
      name: "魔神のチカラ",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      act: async function (skillUser) {
        applyHeal(skillUser, 45, true);
      },
    },
  ],
  majesuCustom: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          thunderBreak: { keepOnDeath: true, strength: 2 },
          ioBreak: { keepOnDeath: true, strength: 2 },
          lightBreak: { keepOnDeath: true, strength: 2 },
          mindBarrier: { keepOnDeath: true },
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        },
      },
    },
    {
      timing: "support",
      turns: [2],
      grantBuff: {
        targetScope: "self",
        buffs: {
          demonKingBarrier: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
          slashEvasion: { unDispellable: true, duration: 4 },
          spellEvasion: { unDispellable: true, duration: 4 },
          breathEvasion: { unDispellable: true, duration: 4 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
          thunderBreakBoost: { strength: 1, maxStrength: 3 },
          ioBreakBoost: { strength: 1, maxStrength: 3 },
          lightBreakBoost: { strength: 1, maxStrength: 3 },
        },
      },
    },
    {
      name: "魔神のチカラ",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      act: async function (skillUser) {
        applyHeal(skillUser, 45, true);
      },
    },
    {
      name: "魂喰らい",
      timing: "attack",
      isOneTimeUse: true,
      unavailableIf: (skillUser) => skillUser.buffs.stoned || skillUser.currentStatus.HP / skillUser.defaultStatus.HP > 0.25,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
        await executeSkill(skillUser, findSkillByName("魂喰らい"), null, true, true); // 状態異常check無視 封じcheck無視
      },
    },
  ],
  dark: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          darkBreak: { keepOnDeath: true, strength: 2 },
          isUnbreakable: { keepOnDeath: true, left: 3, name: "ラストスタンド" },
          demonKingBarrier: { divineDispellable: true },
          protection: { divineDispellable: true, strength: 0.4, duration: 3, crimsonMistTarget: true, iconSrc: "protectiondivineDispellablestr0.4" },
        },
      },
    },
    {
      timing: "support",
      fromTurn: 2,
      grantBuff: { targetScope: "self", buffs: { darkBreakBoost: { strength: 1, maxStrength: 2 } } },
    },
    {
      name: "闇の増幅",
      timing: "support",
      act: async function (skillUser) {
        const newStrength = Math.min(0.2 * fieldState.turnNum, 0.6);
        applyBuff(skillUser, { darkBuff: { keepOnDeath: true, strength: newStrength } });
      },
    },
  ],
  shamu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          spellReflection: { strength: 1, keepOnDeath: true },
          mindAndSealBarrier: { keepOnDeath: true },
          darkBreak: { keepOnDeath: true, strength: 2 },
        },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: {
          shamuAtk: { strength: 0.2 },
          shamuDef: { strength: 0.2 },
          shamuSpd: { strength: 0.5 },
        },
      },
    },
    {
      name: "自動MP回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP * 0.05, true);
      },
    },
  ],
  goaAsuraZoma: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, left: 3, name: "ラストスタンド" },
          iceBreak: { keepOnDeath: true, strength: 2 },
          dodgeBuff: { strength: 0.5, duration: 99 },
          spdUp: { strength: 2 },
          mindBarrier: { duration: 3 },
          ritualReflection: { strength: 1.5, duration: 3, unDispellable: true, dispellableByAbnormality: true },
        },
      },
    },
    {
      name: "大魔王の痕跡氷の使い手付与",
      timing: "support",
      turns: [1],
      disableMessage: true,
      grantBuff: {
        targetScope: "allies",
        buffs: { iceBreak: { divineDispellable: true, durationPolicy: "roundLimited", duration: 2, strength: 1 } },
      },
    },
  ],
  nadoragaS: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.33 },
          specialHealBlock: { keepOnDeath: true },
        },
      },
    },
  ],
  dianog: [
    {
      timing: "support",
      turns: [1],
      grantBuff: { targetScope: "self", buffs: { preemptiveAction: {} } },
    },
    {
      name: "最後の息吹",
      timing: "death",
      isOneTimeUse: true,
      grantBuff: {
        targetScope: "randomAlly",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
  ],
  kids: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { damageLimit: { keepOnDeath: true, strength: 250, iconSrc: "none" } },
      },
    },
    {
      name: "自動HP大回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.15);
      },
    },
  ],
  terimire: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { mpCostMultiplier: { strength: 2, keepOnDeath: true } },
      },
    },
  ],
  rubanka: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        },
      },
    },
  ],
  skullKnight: [
    {
      name: "亡者の執念",
      timing: "initial",
      act: function (skillUser) {
        skillUser.flags.zombieProbability = 1;
      },
    },
  ],
  choOmudo: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          mindBarrier: { keepOnDeath: true },
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          intUp: { strength: 1 },
          defUp: { strength: 1 },
          spellBarrier: { strength: 1 },
        },
      },
    },
    {
      name: "遡る時回復",
      timing: "support",
      turns: [2],
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の`, "まわりの時間が巻き戻る！");
      },
      act: function (skillUser) {
        applyDamage(skillUser, skillUser.defaultStatus.HP, -1);
      },
    },
    {
      name: "遡る時",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "偶数ラウンドリバース",
      timing: "support",
      turnType: "even",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性により`, "リバースが 発動！");
      },
      act: async function () {
        await changeField("isReverse", 1);
      },
    },
    {
      name: "オムド変身",
      timing: "attack",
      disableMessage: true,
      isOneTimeUse: true,
      unavailableIf: (skillUser) => !skillUser.flags.willTransformOmudo || skillUser.flags.hasTransformed,
      act: async function (skillUser) {
        delete skillUser.flags.willTransformOmudo;
        await transformTyoma(skillUser);
      },
    },
  ],
  choRapu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          protection: { divineDispellable: true, strength: 0.5, duration: 3 },
          mindBarrier: { keepOnDeath: true },
          ioBreak: { keepOnDeath: true, strength: 2 },
        },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: {
          slashReflection: { strength: 1, duration: 1, unDispellable: true, isKanta: true, dispellableByAbnormality: true },
          martialReflection: { strength: 1, duration: 1, unDispellable: true, dispellableByAbnormality: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          intUp: { strength: 1 },
          defUp: { strength: 1 },
          spellBarrier: { strength: 1 },
        },
      },
    },
    {
      name: "混沌の化身",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "あんこくのたましい",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      act: async function (skillUser) {
        applyHeal(skillUser, 45, true);
      },
    },
    {
      name: "ラプ変身",
      timing: "attack",
      disableMessage: true,
      unavailableIf: (skillUser) => !(!skillUser.flags.hasTransformed && skillUser.flags.rapuTransformTurn === fieldState.turnNum),
      act: async function (skillUser) {
        await transformTyoma(skillUser);
      },
    },
    {
      name: "暗黒神の支配",
      timing: "attack",
      grantBuff: {
        targetScope: "randomEnemy",
        buffs: { controlOfRapu: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1 } },
      },
    },
  ],
  esta: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          demonKingBarrier: { divineDispellable: true },
          protection: { strength: 0.5, duration: 3, noCrimsonMist: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "偶数ラウンドHP・MP回復",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.4);
        await sleep(400);
        applyHeal(skillUser, 45, true);
      },
    },
  ],
  nadoraga: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.33 },
          specialHealBlock: { keepOnDeath: true },
          breathEnhancement: { keepOnDeath: true },
          mindBarrier: { duration: 3 },
        },
      },
    },
    {
      name: "領界召喚",
      timing: "afterAction",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性`, "領界召喚 が発動！");
      },
      unavailableIf: (skillUser, executingSkill) => !executingSkill || !executingSkill.domainElement,
      act: async function (skillUser, executingSkill) {
        await sleep(200);
        const buffMap = {
          iceDomain: { iceDomain: { keepOnDeath: true } },
          thunderDomain: { thunderDomain: { keepOnDeath: true } },
          darkDomain: { darkDomain: { keepOnDeath: true } },
          fireDomain: { fireDomain: { keepOnDeath: true } },
        };
        const buffToApply = buffMap[/** @type {keyof typeof buffMap} */ (executingSkill.domainElement)];
        if (!buffToApply) return;
        for (const monster of skillUser.allies) {
          for (const key of Object.keys(buffMap)) {
            delete monster.buffs[key];
          }
          applyBuff(monster, buffToApply);
          await sleep(100);
        }
      },
    },
  ],
  daguja: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          slashBarrier: { strength: 1 },
          mindBarrier: { keepOnDeath: true },
          confusedBreak: { keepOnDeath: true, strength: 2 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          slashBarrier: { strength: 1 },
        },
      },
    },
    {
      name: "亡者の怨嗟",
      timing: "initial",
      act: function (skillUser) {
        skillUser.flags.zombieProbability = 1;
      },
    },
  ],
  zoma: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          demonKingBarrier: { divineDispellable: true },
          protection: { strength: 0.3, duration: 3, noCrimsonMist: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "偶数ラウンドMP大回復",
      timing: "support",
      turnType: "even",
      disableMessage: true,
      act: async function (skillUser) {
        applyHeal(skillUser, 60, true);
      },
    },
    {
      name: "偶数ラウンド真いてつくはどう",
      timing: "attack",
      turnType: "even",
      unavailableIf: (skillUser) => !skillUser.gear || skillUser.gear.name !== "ゾーマのローブ",
      message: function () {
        displayMessage("そうびの特性により", "真・いてつくはどう が発動！");
      },
      act: async function (skillUser) {
        await executeSkill(skillUser, findSkillByName("真・いてつくはどう"), null, true, true); // 状態異常check無視 封じcheck無視
      },
    },
  ],
  ryuou: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
          demonKingBarrier: { divineDispellable: true },
          protection: { strength: 0.3, duration: 3, noCrimsonMist: true },
        },
      },
    },
    {
      timing: "support",
      grantBuff: { targetScope: "self", buffs: { powerCharge: { strength: 1.2 } } },
    },
  ],
  kamisama: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          healEnhancement: { keepOnDeath: true },
          demonKingBarrier: { divineDispellable: true },
          protection: { strength: 0.34, duration: 3 },
          autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1 },
        },
      },
    },
  ],
  oriharu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
          baiki: { strength: 2 },
          mindBarrier: { keepOnDeath: true },
        },
      },
    },
  ],
  dogu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { mindBarrier: { duration: 3 } },
      },
    },
    {
      timing: "support",
      grantBuff: { targetScope: "self", buffs: { anchorAction: {} } },
    },
    {
      timing: "support",
      turns: [2],
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          spellBarrier: { strength: 1 },
          breathBarrier: { strength: 1 },
        },
      },
    },
  ],
  titus: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
          damageLimit: { unDispellable: true, strength: 250 },
        },
      },
    },
    {
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        buffs: {
          elementalShield: { targetElement: "dark", remain: 250, unDispellable: true, iconSrc: "elementalShieldDark" },
        },
      },
    },
  ],
  filgrea: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        },
      },
    },
    {
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        buffs: {
          elementalShield: { targetElement: "ice", remain: 250, unDispellable: true, iconSrc: "elementalShieldIce" },
        },
      },
    },
    {
      name: "氷晶の加護",
      timing: "counter",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
        await sleep(300);
        await executeRadiantWave(skillUser);
      },
    },
  ],
  yoiyami: [
    {
      name: "毎回マインドバリア",
      timing: "support",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性により`, "マインドバリア が発動！");
      },
      grantBuff: {
        targetScope: "allies",
        buffs: { mindBarrier: { duration: 4 } },
      },
    },
    {
      name: "封印の光",
      timing: "death",
      isOneTimeUse: true,
      unavailableIf: (skillUser) => !skillUser.flags.perpetrator,
      act: async function (skillUser) {
        await executeWave(skillUser.flags.perpetrator, true, true);
      },
      grantBuff: {
        targetScope: "enemies",
        targetCondition: (target, caster) => target === caster.flags.perpetrator,
        buffs: { statusLock: {} },
      },
    },
  ],
  dhuran: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" } },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: { targetScope: "self", buffs: { powerCharge: { strength: 2 } } },
    },
    {
      name: "強者のいげん",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: {
          martialBarrier: { strength: 1 },
          slashBarrier: { strength: 1 },
        },
      },
    },
  ],
  magesu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { spdUp: { strength: 2 } },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: { targetScope: "self", buffs: { manaBoost: { strength: 1.5 } } },
    },
    {
      name: "道化の舞踏",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: {
          lightResistance: { strength: 1 },
          dodgeBuff: { strength: 0.5 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "デビルバーハ",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("悪魔"),
        buffs: { breathBarrier: { strength: 2 } },
      },
    },
    {
      name: "道化のさいご",
      timing: "death",
      isOneTimeUse: true,
      grantBuff: {
        targetScope: "enemies",
        buffs: { spellBarrier: { strength: -1, probability: 0.55 } },
      },
    },
  ],
  mudo: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          thunderBreak: { keepOnDeath: true, strength: 1 },
          asleepBreak: { keepOnDeath: true, strength: 1 },
          mindBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          slashBarrier: { strength: 1 },
        },
      },
    },
    {
      name: "ねむりボディ",
      timing: "counter",
      grantBuff: {
        targetScope: "counterTarget",
        buffs: { asleep: { probability: 0.562 } },
      },
    },
  ],
  zuisho: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
          breathReflection: { strength: 1, keepOnDeath: true },
        },
      },
    },
  ],
  jaha: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          protection: { strength: 0.34, duration: 3, noCrimsonMist: true },
          intUp: { strength: 1 },
          autoRevive: {
            keepOnDeath: true,
            divineDispellable: true,
            strength: 1,
            reapplyProbability: 0.72,
            reviveBuffs: {
              baiki: { strength: 1 },
              defUp: { strength: 1 },
              spdUp: { strength: 1 },
              intUp: { strength: 1 },
            },
          },
          spellBarrier: { strength: 2 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
  ],
  cursedRaio: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          windBreak: { keepOnDeath: true, strength: 2 },
          manaBoost: { strength: 1.2 },
          dodgeBuff: { strength: 1 },
          crimsonMist: { strength: 0.1, durationPolicy: "roundLimited", duration: 1 },
        },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: { targetScope: "self", buffs: { preemptiveAction: {} } },
    },
    {
      name: "ラストハザード",
      timing: "death",
      isOneTimeUse: true,
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の`, "ラストハザード！");
      },
      grantBuff: {
        targetScope: "enemies",
        resolveSubstitute: true,
        buffs: { maso: { maxDepth: 3 } },
      },
    },
  ],
  cursedGreatWalrus: [
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          spellBarrier: { strength: 1 },
          baiki: { strength: -1 },
          intUp: { strength: -1 },
        },
      },
    },
    {
      name: "ラストハザード",
      timing: "death",
      isOneTimeUse: true,
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の`, "ラストハザード！");
      },
      grantBuff: {
        targetScope: "enemies",
        resolveSubstitute: true,
        buffs: { maso: { maxDepth: 3 } },
      },
    },
  ],
  cursedSeaLion: [
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          spellBarrier: { strength: 1 },
          baiki: { strength: -1 },
          intUp: { strength: -1 },
        },
      },
    },
  ],
  ketosu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75 },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
          mindAndSealBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      name: "光の覚醒",
      timing: "support",
      turns: [4],
      grantBuff: {
        targetScope: "self",
        buffs: {
          internalDefUp: { keepOnDeath: true, strength: 2 },
          lightBreak: { keepOnDeath: true, strength: 1, iconSrc: "lightBreakBoost" },
        },
      },
    },
    {
      name: "おおぞらの加護",
      timing: "support",
      turnType: "even",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP, true);
      },
    },
  ],
  rubis: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          lightBreak: { keepOnDeath: true, strength: 2, iconSrc: "lightBreakBoost" },
          mindBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      name: "光の痕跡",
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        buffs: { lightBreak: { divineDispellable: true, durationPolicy: "roundLimited", duration: 2, strength: 1, iconSrc: "lightBreakBoost" } },
      },
    },
    {
      name: "せいなるまもり",
      timing: "initial",
      unavailableIf: (skillUser) => countRubisTarget(skillUser.allies) < 3,
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => Boolean(isRubisTarget(target)),
        buffs: { protection: { strength: 0.3, duration: 100000, noCrimsonMist: true } },
      },
    },
    {
      name: "せいなるまもりくじけぬ心付与",
      timing: "initial",
      unavailableIf: (skillUser) => countRubisTarget(skillUser.allies) <= 4,
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => Boolean(isRubisTarget(target)),
        buffs: { isUnbreakable: { keepOnDeath: true, name: "くじけぬ心" } },
      },
    },
    {
      name: "ルビスの加護",
      timing: "support",
      grantBuff: {
        targetScope: "randomAlly",
        randomCount: (caster) => (countRubisTarget(caster.allies) > 4 ? 3 : 1),
        buffs: {
          powerCharge: { strength: 1.3 },
          manaBoost: { strength: 1.3 },
        },
      },
    },
    {
      name: "自動MP超回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP * 0.15, true);
      },
    },
  ],
  rezamu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          windBreak: { keepOnDeath: true, strength: 2 },
          mindBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: { targetScope: "self", buffs: { preemptiveAction: { duration: 2 } } },
    },
    {
      timing: "support",
      fromTurn: 2,
      grantBuff: { targetScope: "self", buffs: { windBreakBoost: { strength: 1, maxStrength: 2 } } },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
  ],
  omega: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75 },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: {
          spellReflection: { strength: 1.5, duration: 1, unDispellable: true, isKanta: true, dispellableByAbnormality: true },
          danceReflection: { strength: 1.5, duration: 1, unDispellable: true, dispellableByAbnormality: true },
          mindAndSealBarrier: { divineDispellable: true, duration: 1 }, // 上位波動で解除可
        },
      },
    },
    {
      name: "古代兵器",
      timing: "attack",
      unavailableIf: (skillUser) => fieldState.turnNum < 3 || Math.random() < 0.34,
      act: async function (skillUser) {
        await executeSkill(skillUser, findSkillByName("はどうほう"), null, true, false); // 状態異常check無視 封じcheck有効
      },
    },
  ],
  ankoku: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { mindBarrier: { duration: 3 } },
      },
    },
    {
      name: "暗黒しょうへき変化",
      timing: "support",
      turns: [3],
      disableMessage: true,
      act: async function (skillUser) {
        replaceMonsterSkill(skillUser, "暗黒しょうへき", "グランドショット");
      },
    },
    {
      name: "毎回リビルド",
      timing: "support",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.5);
      },
      grantBuff: {
        targetScope: "self",
        buffs: { defUp: { strength: 2, probability: 0.5 } },
      },
    },
    {
      name: "ビルドアーマー",
      timing: "support",
      unavailableIf: (skillUser) => skillUser.buffs.internalDefUp && skillUser.buffs.internalDefUp.strength === 1.8,
      act: async function (skillUser) {
        let newStrength;
        if (fieldState.turnNum < 3) {
          newStrength = 0.3;
        } else if (fieldState.turnNum > 4) {
          newStrength = 1.8;
        } else {
          newStrength = 0.8;
        }
        applyBuff(skillUser, { internalDefUp: { keepOnDeath: true, strength: newStrength } });
      },
    },
    {
      name: "防魔の鼓動",
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "allies",
        buffs: { spellBarrier: { strength: 1 } },
      },
    },
  ],
  summerKushalami: [
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true } },
      },
    },
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: {
          dodgeBuff: { strength: 0.5, duration: 3 },
          martialReflection: { divineDispellable: true, strength: 1.5, duration: 3 },
          preemptiveAction: {},
        },
      },
    },
    {
      name: "自動MP回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP * 0.05, true);
      },
    },
  ],
  rizu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          breathReflection: { keepOnDeath: true, strength: 1 },
          dodgeBuff: { keepOnDeath: true, strength: 0.5 },
        },
      },
    },
    {
      name: "悪魔衆の氷雪",
      timing: "initial",
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "悪魔", 4),
      grantBuff: {
        targetScope: "self",
        buffs: {
          iceBreak: { keepOnDeath: true, strength: 1 },
          rizuIceBuff: { duration: 3 },
        },
      },
    },
    {
      name: "自動MP大回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP * 0.1, true);
      },
    },
  ],
  bigFace: [
    {
      name: "自動HP回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.05);
      },
    },
  ],
  kingAzurail: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { breathReflection: { strength: 1, keepOnDeath: true } },
      },
    },
    {
      name: "獣衆の進撃",
      timing: "initial",
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "魔獣", 5),
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("魔獣"),
        buffs: { aiExtraAttacks: { keepOnDeath: true, strength: 1 } },
      },
    },
    {
      name: "一族の爪牙",
      timing: "support",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("魔獣"),
        buffs: { speedBasedAttack: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1 } },
      },
    },
  ],
  tenkai: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          breathEnhancement: { keepOnDeath: true },
          windBreak: { keepOnDeath: true, strength: 1 },
        },
      },
    },
    {
      name: "獣衆の保護踊り",
      timing: "initial",
      grantAbility: {
        targetScope: "allies",
        targetCondition: (monster) => monster.race.includes("魔獣"),
        ability: {
          timing: "support",
          grantBuff: {
            targetScope: "self",
            buffs: { danceEvasion: { unDispellable: true, duration: 0 } },
          },
        },
      },
    },
    {
      name: "獣衆の速攻・天",
      timing: "support",
      turns: [1],
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "魔獣", 5),
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("魔獣"),
        buffs: { spdUp: { keepOnDeath: true, strength: 1 } },
      },
    },
  ],
  reopa: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { isUnbreakable: { keepOnDeath: true, name: "くじけぬ心" } },
      },
    },
    {
      name: "自然治癒",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "群れのチカラ",
      timing: "support",
      turnType: "even",
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "魔獣", 4),
      grantBuff: {
        targetScope: "self",
        buffs: { alwaysCrit: { unDispellable: true, durationPolicy: "roundLimited", duration: 1 } },
      },
    },
  ],
  kingReo: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 2, keepOnDeath: true },
          spdUp: { strength: 2 },
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          breathBarrier: { strength: 1 },
        },
      },
    },
  ],
  nijiku: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { fireBreak: { keepOnDeath: true, strength: 2 } },
      },
    },
    {
      name: "獣衆の速攻",
      timing: "support",
      turns: [1],
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "魔獣", 5),
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("魔獣"),
        buffs: { spdUp: { strength: 1 } },
      },
    },
    {
      name: "虹のベール",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: { spdUp: { strength: 1 } },
      },
    },
    {
      name: "虹のベール",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        buffs: { confusionBarrier: { duration: 3 } },
      },
    },
    {
      name: "七色の魔力",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "七色の魔力",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, 100, true);
      },
    },
  ],
  summerDoraji: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { baiki: { strength: 2 } },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true } },
      },
    },
  ],
  aurutoCustom: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          intUp: { keepOnDeath: true, strength: 2 },
          mindBarrier: { duration: 3 },
          spellReflection: { divineDispellable: true, strength: 1.5, duration: 3 },
        },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { confusedBreak: { divineDispellable: true, strength: 1, durationPolicy: "roundLimited", duration: 2, probability: 0.25, noMissDisplay: true } },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "allies",
        buffs: { spellBarrier: { strength: 1 } },
      },
    },
  ],
  kurokoS: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" },
          slashBarrier: { strength: 1 },
        },
      },
    },
  ],
  goddess: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.25, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 2.5, keepOnDeath: true },
          mindBarrier: { duration: 3 },
        },
      },
    },
    {
      name: "スラ・ライトメタルガード",
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("スライム"),
        buffs: {
          goddessLightMetal: { keepOnDeath: true, strength: 0.75 },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        },
      },
    },
    {
      name: "一族のきずな",
      timing: "support",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("スライム"),
        buffs: {
          goddessDefUp: { strength: 0.4 },
          continuousMPHealing: { strength: 0.2, durationPolicy: "roundLimited", duration: 3 },
        },
      },
    },
    {
      name: "あふれる光",
      timing: "support",
      turnType: "even",
      act: async function (skillUser) {
        applyHeal(skillUser, 45, true);
      },
    },
  ],
  suraHero: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          lightBreak: { keepOnDeath: true, strength: 2 },
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        },
      },
    },
    {
      name: "スライムの守り手",
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "allies",
        buffs: { defUp: { strength: 1 } },
      },
    },
    {
      name: "スライムの守り手",
      timing: "support",
      turns: [1],
      disableMessage: true, // 重複表示防止
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "スライム", 5),
      grantBuff: {
        targetScope: "allies",
        buffs: { martialBarrier: { strength: 1 } },
      },
    },
    {
      name: "孤高の使命",
      timing: "support",
      turns: [1],
      unavailableIf: (skillUser) => hasEnoughMonstersOfType(skillUser.allies, "スライム", 3),
      grantBuff: {
        targetScope: "self",
        buffs: { goddessDefUp: { strength: 0.2, iconSrc: "heroDefUp" } },
      },
    },
  ],
  suraGirl: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          ioBreak: { keepOnDeath: true, strength: 1 },
          thunderBreak: { keepOnDeath: true, strength: 1 },
          damageLimit: { keepOnDeath: true, strength: 250, iconSrc: "none" },
        },
      },
    },
    {
      name: "スライダーヒール",
      timing: "initial",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("スライム"),
        buffs: { continuousHealing: { strength: 275 } },
      },
    },
    {
      name: "オートリペア",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
  ],
  suraBlaster: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.33, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 2, keepOnDeath: true },
          ioBreak: { keepOnDeath: true, strength: 1 },
        },
      },
    },
    {
      name: "空の要塞",
      timing: "initial",
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "スライム", 3),
      grantBuff: {
        targetScope: "self",
        buffs: { spellReflection: { strength: 1, duration: 3, unDispellable: true, durationPolicy: "roundLimited" } },
      },
    },
    {
      name: "スライムのとばり",
      timing: "support",
      turns: [1],
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "スライム", 3),
      act: async function (skillUser) {
        if (hasEnoughMonstersOfType(skillUser.allies, "スライム", 5)) {
          for (const monster of skillUser.allies) {
            if (monster.race.includes("スライム")) {
              applyBuff(monster, { spellBarrier: { strength: 2 } });
              await sleep(150);
            }
          }
        } else {
          for (const monster of skillUser.allies) {
            if (monster.race.includes("スライム")) {
              applyBuff(monster, { spellBarrier: { strength: 1 } });
              await sleep(150);
            }
          }
        }
      },
    },
    {
      name: "ハイパーチャージ",
      timing: "support",
      turns: [3],
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP, true);
      },
    },
  ],
  haguki: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.25, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 2.5, keepOnDeath: true },
        },
      },
    },
    {
      name: "ロイヤルのかがやき",
      timing: "support",
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "スライム", 5),
      grantBuff: {
        targetScope: "allies",
        buffs: {
          confusionBarrier: { duration: 4 },
          mindBarrier: { duration: 4 },
        },
      },
    },
    {
      name: "あふれる光",
      timing: "support",
      turnType: "even",
      act: async function (skillUser) {
        applyHeal(skillUser, 45, true);
      },
    },
    {
      name: "一族のいしん",
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("スライム"),
        buffs: {
          powerCharge: { strength: 1.2 },
          manaBoost: { strength: 1.2 },
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "王のつとめ",
      timing: "afterAction",
      unavailableIf: (skillUser, executingSkill) => !executingSkill || executingSkill.type !== "spell" || !hasEnoughMonstersOfType(skillUser.allies, "スライム", 5),
      act: async function (skillUser) {
        applySubstitute(skillUser, null, true);
      },
    },
  ],
  dorameta: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
          autoRevive: { keepOnDeath: true, strength: 0.5 },
        },
      },
    },
    {
      name: "自動MP回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.MP * 0.05, true);
      },
    },
  ],
  suraCancer: [
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { mindBarrier: { duration: 3, probability: 0.25, noMissDisplay: true } },
      },
    },
  ],
  bogu: [
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: { slashReflection: { strength: 1.5, duration: 1, durationPolicy: "roundLimited" } },
      },
    },
  ],
  finalWeapon: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" } },
      },
    },
    {
      name: "ブーストアップ",
      timing: "support",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("物質"),
        buffs: { spdUp: { strength: 1 } },
      },
    },
    {
      name: "一族のつるぎ",
      timing: "support",
      act: async function (skillUser) {
        const buffStrength = fieldState.turnNum > 2 ? 0.4 : 0.2;
        for (const monster of skillUser.allies) {
          if (monster.race.includes("物質")) {
            applyBuff(monster, { weaponBuff: { strength: buffStrength, unDispellable: true, durationPolicy: "roundLimited", duration: 1 } });
          }
        }
      },
    },
  ],
  him: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireBreak: { keepOnDeath: true, strength: 1 },
          mindBarrier: { duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turns: [2],
      grantBuff: { targetScope: "self", buffs: { preemptiveAction: {} } },
    },
  ],
  hellClouder: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          windBreak: { keepOnDeath: true, strength: 2 },
          dodgeBuff: { strength: 0.7, duration: 2, durationPolicy: "roundLimited" },
        },
      },
    },
    {
      name: "退廃のかぜ",
      timing: "initialAttack",
      disableMessage: true,
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "物質", 5),
      grantBuff: {
        targetScope: "enemies",
        buffs: { hellClouderDebuff: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1 } },
      },
    },
    {
      name: "ウェザーアーマー",
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("物質"),
        buffs: {
          spellBarrier: { strength: 1 },
          martialBarrier: { strength: 1 },
        },
      },
    },
  ],
  castle: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          windBreak: { keepOnDeath: true, strength: 1 },
          dodgeBuff: { strength: 1, duration: 99 },
          mindBarrier: { keepOnDeath: true },
          spdUp: { strength: 2 },
        },
      },
    },
    {
      timing: "support",
      turns: [2],
      grantBuff: { targetScope: "self", buffs: { intUp: { strength: 2 } } },
    },
    {
      timing: "support",
      turns: [3],
      grantBuff: { targetScope: "self", buffs: { manaBoost: { strength: 2 } } },
    },
    {
      name: "物質衆のよろい",
      timing: "support",
      unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "物質", 3),
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => target.race.includes("物質"),
        buffs: { castleDefUp: { strength: 0.3 } },
      },
    },
  ],
  golem: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { defUp: { strength: 2, keepOnDeath: true } },
      },
    },
    {
      name: "物質衆のまもり",
      timing: "initial",
      act: async function (skillUser) {
        if (hasEnoughMonstersOfType(skillUser.allies, "物質", 4)) {
          applyBuff(skillUser, { martialBarrier: { strength: 2 } });
        } else {
          applyBuff(skillUser, { martialBarrier: { strength: 1 } });
        }
      },
    },
    {
      name: "超回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
      },
    },
  ],
  typeG: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { spdUp: { strength: 2 } },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { mindBarrier: { duration: 3, probability: 0.25, noMissDisplay: true } },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: { matterBuffSpd: { strength: 0.5 } },
      },
    },
  ],
  summerGemma: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { spellBarrier: { strength: 2 } },
      },
    },
    {
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true } },
      },
    },
    {
      name: "夕涼み",
      timing: "support",
      turnType: "even",
      act: async function (skillUser) {
        applyHeal(skillUser, 55, true);
      },
      grantBuff: {
        targetScope: "self",
        buffs: { intUp: { strength: 1 } },
      },
    },
    {
      name: "自然系のみんなにベホイミ",
      timing: "support",
      act: async function (skillUser) {
        for (const monster of skillUser.allies) {
          if (monster.race.includes("自然")) {
            executeHealSkill(skillUser, monster, 1, 90, 400, 248, 1); // ベホイミ+0相当
          }
        }
      },
    },
  ],
  barazon: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { ioBreak: { keepOnDeath: true, strength: 1 } },
      },
    },
    {
      name: "屍衆の怨霊",
      timing: "initial",
      act: async function (skillUser) {
        if (hasEnoughMonstersOfType(skillUser.allies, "ゾンビ", 5)) {
          skillUser.flags.zombieProbability = 1;
          skillUser.flags.isUnAscensionable = true;
        }
      },
    },
    {
      name: "ネクロゴンド変更",
      timing: "initial",
      act: async function (skillUser) {
        if (!hasEnoughMonstersOfType(skillUser.allies, "ゾンビ", 5)) {
          replaceMonsterSkill(skillUser, "ネクロゴンドの衝撃", "ネクロゴンドの衝撃下位");
        }
      },
    },
    {
      name: "死への誘い",
      timing: "death",
      isOneTimeUse: true,
      unavailableIf: (skillUser) => !skillUser.flags.perpetrator,
      grantBuff: {
        targetScope: "enemies",
        targetCondition: (target, caster) => target === caster.flags.perpetrator,
        buffs: { countDown: { count: 2 } },
      },
    },
  ],
  maencho: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          fireBreak: { keepOnDeath: true, strength: 1 },
          darkBreak: { keepOnDeath: true, strength: 1 },
        },
      },
    },
    {
      name: "魔炎のきせき",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.flags.reviveNextTurn = "魔炎のきせき";
      },
    },
    {
      name: "邪悪な残り火",
      timing: "death",
      isOneTimeUse: true,
      act: async function (skillUser) {
        executeSkill(skillUser, findSkillByName("邪悪な残り火"), null, true, true); // 一応状態異常・封じ両方無視
      },
    },
  ],
  desuso: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
          spellBarrier: { strength: 2 },
          mindBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          defUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "死者のまねき",
      timing: "attack",
      grantBuff: {
        targetScope: "enemies",
        buffs: { zakiResistance: { strength: -1 } },
      },
    },
  ],
  gorugona: [
    {
      name: "冥王の瘴気",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.flags.zombieProbability = 1;
      },
    },
    {
      name: "大蜘蛛のあがき",
      timing: "death",
      isOneTimeUse: true,
      grantBuff: {
        targetScope: "enemies",
        buffs: {
          poisoned: { probability: 0.9 },
          spellSeal: { probability: 0.8 },
        },
      },
    },
    {
      name: "自動HP大回復",
      timing: "afterActionHeal",
      act: async function (skillUser) {
        applyHeal(skillUser, skillUser.defaultStatus.HP * 0.15);
      },
    },
  ],
  kegareUzu: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { poisonedBreak: { keepOnDeath: true, strength: 2 } },
      },
    },
    {
      name: "どくどくボディ",
      timing: "counter",
      grantBuff: {
        targetScope: "enemies",
        buffs: { poisoned: {} },
      },
    },
    {
      name: "ラストポイズン強",
      timing: "death",
      isOneTimeUse: true,
      act: async function (skillUser) {
        for (const tempTarget of skillUser.enemies) {
          const skillTarget = getSubstituteTarget(tempTarget);
          const poisonBuff = hasEnoughMonstersOfType(skillUser.allies, "ゾンビ", 5) ? { poisoned: { unDispellableByRadiantWave: true } } : { poisoned: {} };
          applyBuff(skillTarget, poisonBuff, skillUser);
        }
      },
    },
  ],
  hazama: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          darkBreak: { keepOnDeath: true, strength: 3 },
          mindBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "狭間変身条件flag付与",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.flags.hazamaNeverKilled = true;
      },
    },
    {
      name: "光をうばうもの",
      timing: "initialAttack",
      disableMessage: true,
      act: function () {
        for (const party of parties) {
          for (const monster of party) {
            if (monster.buffs.autoRevive) {
              delete monster.buffs.autoRevive;
              updateMonsterBuffsDisplay(monster);
            }
          }
        }
      },
    },
    {
      name: "名もなき化身",
      timing: "support",
      disableMessage: true,
      act: async function (skillUser) {
        await executeRadiantWave(skillUser);
      },
    },
    {
      name: "深淵の衣",
      timing: "support",
      act: async function (skillUser) {
        const targetBuffs = ["baiki", "defUp", "spdUp", "intUp", "slashBarrier", "spellBarrier", "martialBarrier", "breathBarrier"];
        for (const key of targetBuffs) {
          const buffData = skillUser.buffs[key];
          if (buffData && !buffData.keepOnDeath && buffData.strength === 1) {
            buffData.strength = 2;
          }
        }
        updateMonsterBuffsDisplay(skillUser);
      },
    },
    {
      name: "狭間変身",
      timing: "attack",
      disableMessage: true,
      isOneTimeUse: true,
      unavailableIf: (skillUser) => skillUser.flags.hazamaNeverKilled || skillUser.flags.hasTransformed,
      act: async function (skillUser) {
        await transformTyoma(skillUser);
      },
    },
  ],
  garumazard: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          darkBreak: { keepOnDeath: true, strength: 2, iconSrc: "darkBreakBoost" },
          mindAndSealBarrier: { keepOnDeath: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 1 },
          defUp: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        },
      },
    },
    {
      name: "新たなる神眠り無効",
      timing: "initial",
      unavailableIf: (skillUser) => countBreakMonster(skillUser.allies) < 5,
      grantBuff: {
        targetScope: "allies",
        buffs: {
          garumaBarrier: { keepOnDeath: true },
          sleepBarrier: { duration: 3 },
        },
      },
    },
    {
      name: "新たなる神デバフ付与",
      timing: "initialAttack",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性`, "新たなる神 の効果が敵に発動！");
      },
      unavailableIf: (skillUser) => countBreakMonster(skillUser.allies) < 5,
      grantBuff: {
        targetScope: "enemies",
        buffs: {
          baiki: { strength: -1 },
          intUp: { strength: -1 },
          spellBarrier: { strength: -1 },
        },
      },
    },
    {
      name: "星のオーラ",
      timing: "support",
      turns: [1],
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の特性により`, "MP継続回復効果 が発動！");
      },
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => isBreakMonster(target),
        buffs: { continuousMPHealing: { durationPolicy: "roundLimited", duration: 5 } },
      },
    },
    {
      name: "ブレイクシステム",
      timing: "attack",
      turnType: "even",
      act: async function (skillUser) {
        await executeSkill(skillUser, findSkillByName("ブレイクシステム"), null, true, true); // 状態異常check無視 封じcheck無視
      },
    },
  ],
  cursedBuon: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, name: "くじけぬ心" },
          mindBarrier: { duration: 3 },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 2 },
          intUp: { strength: 2 },
          defUp: { strength: -1, probability: 0.8, noMissDisplay: true },
          spellBarrier: { strength: -1, probability: 0.8, noMissDisplay: true },
        },
      },
    },
    {
      name: "ブレイクアーマー",
      timing: "support",
      grantBuff: {
        targetScope: "allies",
        targetCondition: (target) => isBreakMonster(target),
        buffs: {
          slashBarrier: { strength: 1 },
          spellBarrier: { strength: 1 },
        },
      },
    },
  ],
  cursedEsta: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          ioBreak: { keepOnDeath: true, strength: 2 },
          demonKingBarrier: { divineDispellable: true },
          protection: { strength: 0.5, duration: 3, noCrimsonMist: true },
        },
      },
    },
    {
      timing: "support",
      turnType: "even",
      grantBuff: {
        targetScope: "self",
        buffs: {
          baiki: { strength: 2 },
          intUp: { strength: 2 },
          defUp: { strength: -1 },
          aiExtraAttacks: { keepOnDeath: true, strength: 1 },
        },
      },
    },
  ],
  cursedUltraMetakin: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.33, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 2, keepOnDeath: true },
          ioBreak: { keepOnDeath: true, strength: 1 },
          mindBarrier: { duration: 3 },
        },
      },
    },
    {
      name: "マ素供給",
      timing: "support",
      turnType: "even",
      act: async function (skillUser) {
        for (const monster of skillUser.allies) {
          if (isBreakMonster(monster)) {
            const randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95;
            applyHeal(monster, 110 * randomMultiplier, false, false); // 錬金無視
          }
        }
      },
    },
    {
      name: "凶メタルボディ",
      timing: "counter",
      grantBuff: {
        targetScope: "counterTarget",
        buffs: { spdUp: { strength: -1 } },
      },
    },
  ],
  cursedMetakin: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          metal: { keepOnDeath: true, strength: 0.33, isMetalKillerTarget: true },
          mpCostMultiplier: { strength: 2, keepOnDeath: true },
        },
      },
    },
    {
      name: "凶メタルボディ",
      timing: "counter",
      grantBuff: {
        targetScope: "counterTarget",
        buffs: { spdUp: { strength: -1 } },
      },
    },
  ],
};

/** @type {Object.<string, Ability>} */
const grantedAbilities = {
  nerugeruTransformedBarriers: {
    timing: "support",
    grantBuff: {
      targetScope: "self",
      buffs: {
        spellBarrier: { unDispellable: true, strength: 2, duration: 0 },
        breathBarrier: { unDispellable: true, strength: 2, duration: 0 },
      },
    },
  },
  vearnTransformedBarriers: {
    timing: "support",
    grantBuff: {
      targetScope: "self",
      buffs: {
        slashBarrier: { unDispellable: true, strength: 2, duration: 0 },
        martialBarrier: { unDispellable: true, strength: 2, duration: 0 },
      },
    },
  },
  choPisaroAwakenedPreemptive: {
    timing: "support",
    grantBuff: {
      targetScope: "self",
      buffs: { preemptiveAction: {} },
    },
  },
  pharaohEvenTurnBuffs: {
    timing: "support",
    turnType: "even",
    grantBuff: {
      targetScope: "self",
      buffs: {
        baiki: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
  },
  // エルギオス変身後：次ターン堕天使の理
  erugiFallenAngelLogic: {
    name: "堕天使の理発動",
    timing: "attack",
    removeAfterExecute: true,
    disableMessage: true,
    act: async function (skillUser) {
      await executeSkill(skillUser, findSkillByName("堕天使の理"), null, true, true); // 状態異常check無視 封じcheck無視
    },
  },
  // 超ピサロ剣聖覚醒時：次ターン全回復
  choPisaroAwakenedHeal: {
    name: "剣聖覚醒回復",
    timing: "support",
    removeAfterExecute: true,
    disableMessage: true,
    act: async function (user) {
      applyDamage(user, user.defaultStatus.HP, -1);
      await sleep(500);
      applyDamage(user, user.defaultStatus.MP, -1, true);
    },
  },
  // ダークドレアム：魔神のいげん（次ターン回避＆ちからため）
  dreamMajinNoIgenNextTurn: {
    name: "魔神のいげん",
    timing: "support",
    removeAfterExecute: true,
    grantBuff: {
      targetScope: "self",
      buffs: {
        powerCharge: { strength: 1.1 },
        slashEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
        spellEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
        breathEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
      },
    },
  },
  // ひれつ・しはい共通
  boogieSubstitute: {
    name: "ひれつ・しはいみがわり実行",
    timing: "attack",
    removeAfterExecute: true,
    disableMessage: true,
    unavailableIf: (skillUser) => !skillUser.buffs.boogieCurse,
    act: async function (skillUser) {
      delete skillUser.buffs.boogieCurse;
      const aliveEnemies = skillUser.aliveEnemies;
      if (!hasAbnormality(skillUser) && aliveEnemies.length > 0) {
        const randomTarget = aliveEnemies[Math.floor(Math.random() * aliveEnemies.length)];
        displayMessage(`${skillUser.name}は`, "敵の みがわりに なった！");
        await sleep(200);
        applySubstitute(skillUser, randomTarget, false, false, true);
      } else {
        displayMiss(skillUser);
      }
    },
    grantBuff: {
      // みがわり実行の成否やみがわり先被りによる失敗にかかわらず行動停止を付与 hasAbnormalityに引っかからないようにみがわり判定後に付与
      targetScope: "self",
      buffs: { boogieCurseSubstituting: { dispellableByRadiantWave: true, duration: 1, durationPolicy: "roundLimited" } },
    },
  },
  // しはいのさくせん：死亡時転移
  shihaiTransfer: {
    name: "しはいのさくせん転移",
    timing: "death",
    message: function (skillUser) {
      displayMessage(`${skillUser.name} がチカラつき`, "しはいのさくせん の効果が発動！");
    },
    unavailableIf: (skillUser) => !skillUser.flags.buffKeysOnDeath.includes("boogieCurseSubstituting"),
    act: async function (skillUser) {
      const aliveAllies = getActiveAllies(skillUser, { excludeSelf: true });
      if (aliveAllies.length > 0) {
        const randomTarget = aliveAllies[Math.floor(Math.random() * aliveAllies.length)];
        await sleep(130);
        applyBoogieStrategy(randomTarget, { withTransfer: true, originalTarget: skillUser });
      }
    },
  },
  kyukyokuDamageBoost: {
    name: "究極の構えダメージ上昇",
    timing: "support",
    removeAfterExecute: true,
    disableMessage: true,
    grantBuff: {
      targetScope: "self",
      buffs: {
        powerCharge: { strength: 1.5 },
        manaBoost: { strength: 1.5 },
        breathCharge: { strength: 1.5 },
      },
    },
  },
  kanzenKakuseiPreemptive: {
    name: "真・完全覚醒先制",
    timing: "support",
    removeAfterExecute: true,
    disableMessage: true,
    grantBuff: {
      targetScope: "self",
      buffs: { preemptiveAction: {} },
    },
  },
  astronZeroWave: {
    name: "アストロンゼロいては",
    timing: "attack",
    removeAfterExecute: true,
    disableMessage: true,
    act: async function (skillUser) {
      displayMessage(`${skillUser.name}は 全身から`, `いてつくはどうを はなった！`);
      await sleep(100);
      await executeSkill(skillUser, findSkillByName("いてつくはどう"), null, true, true); // 状態異常check無視 封じcheck無視
    },
  },
  defenseOrderSubstitute: {
    name: "防衛指令におうだち",
    timing: "support",
    removeAfterExecute: true,
    disableMessage: true,
    act: async function (skillUser) {
      await executeSkill(skillUser, findSkillByName("特性発動用におうだち"), null, false, true); // 状態異常check有効? 封じcheck無視
    },
  },
  jadoKakuseiBuff: {
    name: "邪道のかくせい発動",
    timing: "support",
    removeAfterExecute: true,
    disableMessage: true,
    grantBuff: {
      targetScope: "self",
      buffs: {
        powerCharge: { strength: 3 },
        manaBoost: { strength: 3 },
        anchorAction: {},
      },
    },
  },
  // しのルーレット：次ターン即死効果発動
  deathRouletteTrigger: {
    name: "しのルーレット",
    timing: "attack",
    removeAfterExecute: true,
    message: function () {
      displayMessage("しのルーレットの 効果が発動！");
    },
    unavailableIf: (skillUser) => skillUser.buffs.martialSeal || !skillUser.buffs.deathRoulette,
    act: async function (skillUser) {
      const aliveEnemies = skillUser.aliveEnemies;
      if (aliveEnemies.length > 0) {
        const zakiTarget = aliveEnemies[Math.floor(Math.random() * aliveEnemies.length)];
        if (!zakiTarget.flags.isZombie) {
          handleDeath(zakiTarget, false, true, null, true); // isCountDownをtrue
          displayMessage(`${zakiTarget.name}の`, "いきのねをとめた!!");
          await checkRecentlyKilledFlagForPoison(zakiTarget);
        }
      }
    },
  },
  meiouCounter: {
    name: "冥王の構え反撃状態",
    timing: "counter",
    message: (skillUser) => displayMessage(`${skillUser.name}の 反撃！`),
    unavailableIf: (skillUser) => skillUser.buffs.counterAttack?.counterId !== "meiouCounter",
    act: async (skillUser, counterTarget) => {
      await executeSkill(skillUser, findSkillByName("冥王の構え反撃"), counterTarget);
    },
  },
  revengeArtsCounter: {
    name: "リベンジアーツ反撃状態",
    timing: "counter",
    message: (skillUser) => displayMessage(`${skillUser.name}の 反撃！`),
    unavailableIf: (skillUser) => skillUser.buffs.counterAttack?.counterId !== "revengeArtsCounter",
    act: async (skillUser, counterTarget) => {
      await executeSkill(skillUser, findSkillByName("リベンジアーツ反撃"), counterTarget);
    },
  },
  mutojinCounter: {
    name: "無刀陣反撃状態",
    timing: "counter",
    message: (skillUser) => displayMessage(`${skillUser.name}の 反撃！`),
    unavailableIf: (skillUser) => skillUser.buffs.counterAttack?.counterId !== "mutojinCounter",
    act: async (skillUser, counterTarget) => {
      await executeSkill(skillUser, findSkillByName("アバンストラッシュ反撃"), counterTarget);
    },
  },
  gokutenchiCounter: {
    name: "極・天地魔闘の構え反撃状態",
    timing: "counter",
    removeAfterExecute: true, // 発動は1回限り
    message: (skillUser) => displayMessage(`${skillUser.name}は`, `真・カラミティエンドを はなった！`),
    unavailableIf: (skillUser) => skillUser.buffs.counterAttack?.counterId !== "gokutenchiCounter" || skillUser.buffs.slashSeal || skillUser.buffs.spellSeal,
    act: async (skillUser, counterTarget) => {
      delete skillUser.buffs.counterAttack;
      await executeSkill(skillUser, findSkillByName("真・カラミティエンド"), counterTarget);
      await sleep(200);
      await executeSkill(skillUser, findSkillByName("真・カイザーフェニックス反撃用みがわり無視"), counterTarget);
    },
  },
  traumaTrapExplosion: {
    name: "トラウマトラップ爆発",
    timing: "death",
    isOneTimeUse: true,
    message: (skillUser) => displayMessage(`${skillUser.name} がチカラつき`, "トラウマトラップ の効果が発動！"),
    unavailableIf: (skillUser) => !skillUser.buffs.traumaTrap,
    act: async (skillUser) => {
      await executeSkill(skillUser, findSkillByName("トラウマトラップ爆発"), null, true, true); // 一応状態異常・封じ両方無視
    },
  },
};
