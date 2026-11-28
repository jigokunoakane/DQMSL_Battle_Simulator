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
 * モンスターの自動発動特性・バフ設定
 * @typedef {Object} BaseMonsterAttribute
 * @property {AppliedEffect} [initialBuffs] - 戦闘開始時発動バフ
 * @property {AppliedEffect} [permanentBuffs] - 永続・常時発動バフ
 * @property {AppliedEffect} [evenTurnBuffs] - 偶数ターン開始時バフ
 * @property {AppliedEffect} [oddTurnBuffs] - 奇数ターン開始時バフ
 * @property {AppliedEffect} [buffsFromTurn2] - 2ターン目以降発動バフ
 */

/**
 * @typedef {BaseMonsterAttribute & {
 *   1?: AppliedEffect,
 *   2?: AppliedEffect,
 *   3?: AppliedEffect,
 *   4?: AppliedEffect,
 *   5?: AppliedEffect,
 *   6?: AppliedEffect,
 *   7?: AppliedEffect,
 *   8?: AppliedEffect,
 *   9?: AppliedEffect,
 *   10?: AppliedEffect,
 * }} MonsterAttribute
 */

/**
 * モンスターデータ定義
 * @typedef {Object} Monsters
 * @property {string} name - モンスター名
 * @property {string} id - モンスター識別ID
 * @property {10 | 9 | 8 | 7 | 6} rank - ランク (SS: 10, S: 9, A: 8, B: 7, C: 6)
 * @property {Race[]} race - 系統
 * @property {SubRace[]} subRace - サブ系統
 * @property {40 | 35 | 32 | 30 | 28 | 27 | 25 | 23 | 21 | 20 | 18 | 16 | 14 | 8 | 6 | 3} weight - ウェイト
 * @property {MonsterStatus} status - ステータス
 * @property {string[]} initialSkill - デフォルト所持とくぎ
 * @property {string[]} [initialAIDisabledSkills] - AI使用をデフォルトで無効化するとくぎ
 * @property {string[]} [anotherSkills] - カスタム・転生・選択候補とくぎ
 * @property {string} [defaultGear] - デフォルト装備ID
 * @property {MonsterAttribute} attribute - 特性・自動付与バフ設定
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
    attribute: {
      initialBuffs: {
        breathEnhancement: { keepOnDeath: true },
        mindAndSealBarrier: { keepOnDeath: true },
      },
      1: { breathCharge: { strength: 1.2 } },
      2: { breathCharge: { strength: 1.5 } },
      3: { breathCharge: { strength: 2 } },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1.15, spd: 1.3 },
    lsTarget: "ドラゴン",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 1, thunder: -1, wind: 1, io: 0.5, light: 0, dark: 1, poisoned: 0, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "宵の華シンリ", //44
    id: "sinri",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["サマー"],
    weight: 25,
    status: { HP: 796, MP: 376, atk: 303, def: 352, spd: 542, int: 498 },
    initialSkill: ["涼風一陣", "神楽の術", "昇天斬り", "タップダンス"],
    anotherSkills: ["神速メラガイアー", "メダパニバリア", "圧縮イオナズン", "ベホマズン"],
    defaultGear: "metalNail",
    attribute: {
      permanentBuffs: {
        mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true },
      },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1 }, // ドラゴン系呪文息耐性+1
    lsTarget: "ドラゴン",
    resistance: { fire: 0, ice: 0, thunder: 1, wind: 1, io: 1, light: 0.5, dark: 1, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0.5 },
  },
  {
    name: "魔夏姫アンルシア", //44
    id: "rusia",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["サマー"],
    weight: 28,
    status: { HP: 809, MP: 328, atk: 614, def: 460, spd: 559, int: 304 },
    initialSkill: ["氷華大繚乱", "フローズンシャワー", "おぞましいおたけび", "スパークふんしゃ"],
    anotherSkills: ["サンダーボルト", "偽りの秘剣"],
    defaultGear: "familyNailTyoma",
    attribute: {
      initialBuffs: {
        iceBreak: { keepOnDeath: true, strength: 1 },
        mindBarrier: { keepOnDeath: true },
        demonKingBarrier: { divineDispellable: true },
        spdUp: { strength: 1 },
      },
      1: {
        powerCharge: { strength: 2 },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
      },
    },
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
    initialSkill: ["むらくもの息吹", "獄炎の息吹", "ほとばしる暗闇", "防刃の守り"],
    anotherSkills: ["五連竜牙弾", "オーロラブレス", "大蛇の構え"],
    defaultGear: "kudaki",
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 2 },
        breathEnhancement: { keepOnDeath: true },
        mindBarrier: { keepOnDeath: true },
      },
      evenTurnBuffs: { slashBarrier: { strength: 1 } },
    },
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
    initialSkill: ["ラヴァフレア", "におうだち", "大樹の守り", "みがわり"],
    anotherSkills: ["かえんりゅう", "ハッピーブレス"],
    defaultGear: "flute",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75 },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.3 },
    lsTarget: "ドラゴン",
    resistance: { fire: -1, ice: 1.5, thunder: 0.5, wind: 0.5, io: 1.5, light: 1, dark: 1, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "降臨しんりゅう", //44
    id: "sinryu",
    rank: 10,
    race: ["ドラゴン"],
    subRace: ["FFBE"],
    weight: 28,
    status: { HP: 842, MP: 346, atk: 341, def: 482, spd: 510, int: 550 },
    initialSkill: ["アルマゲスト", "しのルーレット", "タイダルウェイブ", "ほのお"],
    defaultGear: "metalNail",
    attribute: {
      initialBuffs: {
        iceBreak: { keepOnDeath: true, strength: 2 },
        demonKingBarrier: { divineDispellable: true },
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
      },
    },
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
    attribute: {
      initialBuffs: {
        baiki: { strength: 2 },
        spdUp: { strength: 2 },
        spellReflection: { strength: 1, duration: 4, durationPolicy: "turnBased" }, // 混乱でも保持
        mindBarrier: { duration: 2 },
        autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 0.5, act: "竜の血に選ばれし者" },
      },
    },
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
    attribute: {
      initialBuffs: {
        lightBreak: { keepOnDeath: true, strength: 2 },
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        mindAndSealBarrier: { divineDispellable: true, duration: 3 },
      },
      evenTurnBuffs: {
        powerCharge: { strength: 2 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 0.5, wind: 1, io: 0.5, light: -1, dark: 1, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "アバンの使徒ダイ", //4
    id: "sdai",
    rank: 9,
    race: ["ドラゴン"],
    subRace: ["ダイの大冒険"],
    weight: 21,
    status: { HP: 628, MP: 271, atk: 575, def: 492, spd: 518, int: 348 },
    initialSkill: ["大地斬", "海波斬", "空裂斬", "防刃の守り"],
    defaultGear: "ryujinNail",
    attribute: {},
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.15 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 0.5, wind: 1, io: 0.5, light: 0, dark: 1, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶スカルゴン", //4??
    id: "cursedskull",
    rank: 8,
    race: ["ドラゴン"],
    subRace: ["ブレイク"],
    weight: 8,
    status: { HP: 649, MP: 182, atk: 463, def: 379, spd: 293, int: 189 },
    initialSkill: ["アンカーナックル", "みがわり", "精霊の守り・強", "防刃の守り"],
    defaultGear: "windCharm",
    defaultAiType: "いのちだいじに",
    attribute: {
      evenTurnBuffs: {
        baiki: { strength: 2 },
        intUp: { strength: 2 },
        defUp: { strength: -1 },
        spellBarrier: { strength: -1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        lightBreak: { keepOnDeath: true, strength: 2 },
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        mindBarrier: { divineDispellable: true, duration: 3 },
        martialReflection: { divineDispellable: true, strength: 1.5, duration: 3 },
      },
      buffsFromTurn2: {
        lightBreakBoost: { strength: 1, maxStrength: 2 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1.13, spd: 1.13, atk: 1.05 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 1, thunder: 0.5, wind: 0.5, io: 1, light: -1, dark: 1, poisoned: 1.5, asleep: 0.5, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "死を統べる者ネルゲル", //44
    id: "nerugeru",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 921, MP: 379, atk: 666, def: 573, spd: 587, int: 372 },
    initialSkill: ["ソウルハーベスト", "黄泉の封印", "暗黒閃", "冥王の奪命鎌"],
    anotherSkills: ["冥王の構え"],
    defaultGear: "hunkiNail",
    attribute: {
      initialBuffs: {
        darkBreak: { keepOnDeath: true, strength: 2 },
        mindBarrier: { keepOnDeath: true },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0.5, ice: 0, thunder: 0, wind: 0.5, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "憎悪のエルギオス", //44
    id: "erugi",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 897, MP: 425, atk: 620, def: 619, spd: 564, int: 366 },
    initialSkill: ["失望の光舞", "パニッシュスパーク", "堕天使の理", "光速の連打"],
    initialAIDisabledSkills: ["光速の連打"],
    defaultGear: "lightCharm",
    attribute: {
      initialBuffs: {
        lightBreak: { keepOnDeath: true, strength: 2 },
        mindBarrier: { keepOnDeath: true },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 1, ice: 0, thunder: 0.5, wind: 0.5, io: 0, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "氷炎の化身", //44
    id: "ifshiba",
    rank: 10,
    race: ["???"],
    subRace: ["FFBE"],
    weight: 25,
    status: { HP: 760, MP: 305, atk: 547, def: 392, spd: 467, int: 422 },
    initialSkill: ["ヘルバーナー", "氷魔のダイヤモンド", "炎獣の爪", "プリズムヴェール"],
    anotherSkills: ["真・氷魔の力", "アイスエイジ", "地獄の火炎"],
    defaultGear: "genjiNail",
    attribute: {
      initialBuffs: {
        tagTransformation: { keepOnDeath: true, act: "幻獣のタッグ" },
        fireBreak: { keepOnDeath: true, strength: 2 },
        iceBreak: { keepOnDeath: true, strength: 2 },
        mindBarrier: { duration: 3 },
      },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: -1, ice: -1, thunder: 1, wind: 1, io: 0.5, light: 1, dark: 0.5, poisoned: 0.5, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0.5, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "そして伝説へ",
    id: "sosiden",
    rank: 10,
    race: ["超伝説"],
    subRace: [],
    weight: 35,
    status: { HP: 877, MP: 315, atk: 609, def: 495, spd: 505, int: 389 },
    initialSkill: ["でんせつのギガデイン", "いてつくマヒャド", "閃光ジゴデイン", "ロトの剣技"],
    initialAIDisabledSkills: ["でんせつのギガデイン", "ロトの剣技"],
    anotherSkills: ["おうじゃのけん"],
    defaultGear: "shoten",
    attribute: {
      initialBuffs: {
        tagTransformation: { keepOnDeath: true, act: "伝説のタッグ3" },
        iceBreak: { unDispellable: true, strength: 2 },
        lightBreak: { keepOnDeath: true, strength: 2 },
        lightSuperBreak: { keepOnDeath: true },
        mindAndSealBarrier: { keepOnDeath: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        dreamBuff: { keepOnDeath: true },
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        demonKingBarrier: { divineDispellable: true },
      },
      1: {
        powerCharge: { strength: 1.1 },
        slashEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
        spellEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
        breathEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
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
    defaultGear: "hunkiNail",
    attribute: {
      initialBuffs: {
        darkBreak: { keepOnDeath: true, strength: 2 },
        isUnbreakable: { keepOnDeath: true, left: 3, name: "ラストスタンド" },
        demonKingBarrier: { divineDispellable: true },
        protection: { divineDispellable: true, strength: 0.4, duration: 3, crimsonMistTarget: true, iconSrc: "protectiondivineDispellablestr0.4" },
      },
      buffsFromTurn2: {
        darkBreakBoost: { strength: 1, maxStrength: 2 },
      },
    },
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
    attribute: {
      initialBuffs: {
        thunderBreak: { keepOnDeath: true, strength: 2 },
        ioBreak: { keepOnDeath: true, strength: 2 },
        lightBreak: { keepOnDeath: true, strength: 2 },
        mindBarrier: { duration: 3 },
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
      },
      2: {
        slashEvasion: { unDispellable: true, duration: 4 },
        spellEvasion: { unDispellable: true, duration: 4 },
        breathEvasion: { unDispellable: true, duration: 4 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
        thunderBreakBoost: { strength: 1, maxStrength: 3 },
        ioBreakBoost: { strength: 1, maxStrength: 3 },
        lightBreakBoost: { strength: 1, maxStrength: 3 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 1, thunder: 0, wind: 1, io: -1, light: 0, dark: 1, poisoned: 1.5, asleep: 1, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "新生転生マジェス・ドレアム", //4
    id: "newMajesu",
    rank: 10,
    race: ["悪魔"], // why？
    subRace: ["神獣王", "DQMAS"],
    weight: 30,
    status: { HP: 813, MP: 312, atk: 644, def: 427, spd: 540, int: 277 }, // S+50
    initialSkill: ["究極の構え", "真・天雷の舞い", "真・轟雷滅殺剣", "光芒の絶技"],
    anotherSkills: ["轟雷滅殺剣", "天雷の舞い", "テンペストエッジ"],
    defaultGear: "ryujinNail",
    attribute: {
      initialBuffs: {
        thunderBreak: { keepOnDeath: true, strength: 2 },
        ioBreak: { keepOnDeath: true, strength: 2 },
        lightBreak: { keepOnDeath: true, strength: 2 },
        mindBarrier: { keepOnDeath: true },
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
      },
      2: {
        demonKingBarrier: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
        slashEvasion: { unDispellable: true, duration: 4 },
        spellEvasion: { unDispellable: true, duration: 4 },
        breathEvasion: { unDispellable: true, duration: 4 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
        thunderBreakBoost: { strength: 1, maxStrength: 3 },
        ioBreakBoost: { strength: 1, maxStrength: 3 },
        lightBreakBoost: { strength: 1, maxStrength: 3 },
      },
    },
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
    attribute: {
      initialBuffs: {
        spellReflection: { strength: 1, keepOnDeath: true },
        mindAndSealBarrier: { keepOnDeath: true },
        darkBreak: { keepOnDeath: true, strength: 2 },
      },
      1: {
        shamuAtk: { strength: 0.2 },
        shamuDef: { strength: 0.2 },
        shamuSpd: { strength: 0.5 },
      },
    },
    seed: { atk: 75, def: 0, spd: 45, int: 0 },
    ls: { HP: 1.25 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0, io: 1, light: 1.5, dark: -1, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ゴア・サイコピサロ",
    id: "asahaka",
    rank: 10,
    race: ["???"],
    subRace: ["深淵の魔王"],
    weight: 32,
    status: { HP: 839, MP: 400, atk: 634, def: 582, spd: 527, int: 245 },
    initialSkill: ["深淵の儀式", "暴風の儀式", "禁忌の左腕", "防壁反転"],
    initialAIDisabledSkills: ["禁忌の左腕"],
    defaultGear: "metalNail",
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, left: 3, name: "ラストスタンド" },
        windBreak: { keepOnDeath: true, strength: 2, iconSrc: "windBreakBoost" },
        mindBarrier: { duration: 3 },
        ritualReflection: { strength: 1.5, duration: 3, unDispellable: true, dispellableByAbnormality: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        breathReflection: { strength: 1, duration: 4, durationPolicy: "turnBased" }, //いては解除可能
        danceReflection: { strength: 1, duration: 3, durationPolicy: "turnBased" }, //いては解除可能
        autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1, act: "破壊衝動" },
        fireBreak: { keepOnDeath: true, strength: 2, iconSrc: "fireBreakBoost" },
        mindBarrier: { duration: 3 },
        ritualReflection: { strength: 1.5, duration: 3, unDispellable: true, dispellableByAbnormality: true },
      },
      evenTurnBuffs: {
        powerCharge: { strength: 2 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: -1, ice: 1, thunder: 1, wind: 1, io: 0.5, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ゴア・アスラゾーマ",
    id: "kibunga",
    rank: 10,
    race: ["???"],
    subRace: ["深淵の魔王"],
    weight: 32,
    status: { HP: 860, MP: 342, atk: 629, def: 570, spd: 505, int: 204 },
    initialSkill: ["氷華の儀式", "修羅の闘技", "ブリザーウォール", "リベンジアーツ"],
    defaultGear: "cursedNail",
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, left: 3, name: "ラストスタンド" },
        iceBreak: { keepOnDeath: true, strength: 2 },
        dodgeBuff: { strength: 0.5, duration: 99 },
        spdUp: { strength: 2 },
        mindBarrier: { duration: 3 },
        ritualReflection: { strength: 1.5, duration: 3, unDispellable: true, dispellableByAbnormality: true },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: -1, thunder: 0, wind: 1, io: 0.5, light: 1, dark: 0, poisoned: 1, asleep: 1, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "アレフガルドの伝説", //44
    id: "arehu",
    rank: 10,
    race: ["超伝説"],
    subRace: [],
    weight: 35,
    status: { HP: 880, MP: 391, atk: 615, def: 555, spd: 469, int: 279 },
    initialSkill: ["勇者の一撃", "竜王の息吹", "ベギラマの剣", "勇者のきらめき"],
    defaultGear: "shoten",
    attribute: {
      initialBuffs: {
        tagTransformation: { keepOnDeath: true, act: "伝説のタッグ1" },
        fireBreak: { keepOnDeath: true, strength: 2 },
        thunderBreak: { keepOnDeath: true, strength: 2 },
        thunderSuperBreak: { keepOnDeath: true },
        mindBarrier: { keepOnDeath: true },
      },
      evenTurnBuffs: {
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        breathBarrier: { strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        tagTransformation: { keepOnDeath: true, act: "伝説のタッグ4" },
        iceBreak: { keepOnDeath: true, strength: 2 },
        iceSuperBreak: { keepOnDeath: true },
        mindAndSealBarrier: { keepOnDeath: true },
        baiki: { strength: 2 },
        spdUp: { strength: 2 },
      },
    },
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
    attribute: {
      initialBuffs: {
        tagTransformation: { keepOnDeath: true, act: "伝説のタッグ6" },
        fireBreak: { keepOnDeath: true, strength: 2 },
        lightBreak: { keepOnDeath: true, strength: 1 },
        fireSuperBreak: { keepOnDeath: true },
        lightSuperBreak: { keepOnDeath: true },
        mindAndSealBarrier: { keepOnDeath: true },
        breathReflection: { unDispellable: true, strength: 1.5 },
      },
    },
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
    attribute: {
      initialBuffs: {
        tagTransformation: { keepOnDeath: true, act: "伝説のタッグ8" },
        ioBreak: { keepOnDeath: true, strength: 2 },
        darkBreak: { keepOnDeath: true, strength: 2 },
        ioSuperBreak: { keepOnDeath: true },
        darkSuperBreak: { keepOnDeath: true },
        mindAndSealBarrier: { keepOnDeath: true },
        martialReflection: { strength: 1.5, duration: 1, durationPolicy: "roundLimited", unDispellable: true, dispellableByAbnormality: true },
      },
      buffsFromTurn2: {
        martialReflection: { strength: 1.5, duration: 1, durationPolicy: "roundLimited", unDispellable: true, dispellableByAbnormality: true, probability: 0.2, noMissDisplay: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        tagTransformation: { keepOnDeath: true, act: "因縁のタッグ" },
        fireBreak: { keepOnDeath: true, strength: 1 },
        thunderBreak: { keepOnDeath: true, strength: 1 },
        ioBreak: { keepOnDeath: true, strength: 1 },
        fireSuperBreak: { keepOnDeath: true },
        mindAndSealBarrier: { keepOnDeath: true },
        countDown: { unDispellableByRadiantWave: true, count: 1, wait1Turn: true },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 1, thunder: 1, wind: 1, io: 0.5, light: 0, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "闇の覇者りゅうおう", //44
    id: "tyoryu",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 935, MP: 361, atk: 558, def: 658, spd: 447, int: 521 },
    initialSkill: ["邪悪なともしび", "正体をあらわす", "蘇生封じの術", "覇者の怒り"],
    defaultGear: "tyoryuHeart",
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 2 },
        allElementalBarrier: { strength: 0.5, unDispellable: true, duration: 1 },
        demonKingBarrier: { divineDispellable: true },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.25 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: -1, ice: 1, thunder: 0.5, wind: 0, io: 1, light: 0.5, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 0, breathSeal: 0 },
  },
  {
    name: "剣神ピサロ", //44
    id: "tyopi",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 886, MP: 401, atk: 651, def: 604, spd: 592, int: 360 },
    initialSkill: ["裂空の一撃", "葬送の剣技", "いてつく乱舞", "ソウルブレイカー"],
    defaultGear: "ryujinNail",
    attribute: {
      initialBuffs: {
        skillEvasion: { keepOnDeath: true, strength: 0.3 },
        windBreak: { keepOnDeath: true, strength: 2 },
        mindBarrier: { keepOnDeath: true },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 1, ice: 0, thunder: 1, wind: -1, io: 0, light: 0.5, dark: 0.5, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔界の神バーン", //44
    id: "vearn",
    rank: 10,
    race: ["超魔王"],
    subRace: ["ダイの大冒険"],
    weight: 40,
    status: { HP: 924, MP: 507, atk: 433, def: 538, spd: 501, int: 596 },
    initialSkill: ["真・カラミティウォール", "イオラの嵐", "真・カイザーフェニックス", "第三の瞳"],
    anotherSkills: ["大魔王のメラ"],
    defaultGear: "dragonCaneWithoutSpd",
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 3 },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        mindBarrier: { keepOnDeath: true },
        slashReflection: { strength: 1, duration: 2, divineDispellable: true, durationPolicy: "roundLimited", isKanta: true, name: "光魔の杖" }, // 混乱でも解除不可
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        iceBreak: { keepOnDeath: true, strength: 1 },
        lightBreak: { keepOnDeath: true, strength: 1 },
        autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1, act: "神授のチカラ" },
        protection: { strength: 0.34, duration: 3, noCrimsonMist: true },
      },
      1: { lightResistance: { strength: 3, targetType: "ally" } },
    },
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
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75 },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        mindAndSealBarrier: { keepOnDeath: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        lightBreak: { keepOnDeath: true, strength: 2, iconSrc: "lightBreakBoost" },
        mindBarrier: { keepOnDeath: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        windBreak: { keepOnDeath: true, strength: 2 },
        mindBarrier: { keepOnDeath: true },
      },
      1: {
        preemptiveAction: { duration: 2 },
      },
      buffsFromTurn2: {
        windBreakBoost: { strength: 1, maxStrength: 2 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75 },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
      },
      permanentBuffs: {
        spellReflection: { strength: 1.5, duration: 1, unDispellable: true, isKanta: true, dispellableByAbnormality: true },
        danceReflection: { strength: 1.5, duration: 1, unDispellable: true, dispellableByAbnormality: true },
        mindAndSealBarrier: { divineDispellable: true, duration: 1 }, // 上位解除可
      },
    },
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
    initialSkill: ["暗黒しょうへき", "おおいかくす", "ザオリク", "だいぼうぎょ"],
    anotherSkills: ["体技よそく", "息よそく", "踊りよそく"],
    defaultGear: "megaton",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        mindBarrier: { duration: 3 },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.3 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 1, io: 0.5, light: 1, dark: -1, poisoned: 1.5, asleep: 0, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "真夏の女神クシャラミ", //44
    id: "natsukusha",
    rank: 10,
    race: ["???"],
    subRace: ["サマー"],
    weight: 25,
    status: { HP: 775, MP: 422, atk: 409, def: 404, spd: 516, int: 408 },
    initialSkill: ["真夏の誘惑", "まどいの風", "マホターン", "ぎゃくふう"],
    defaultGear: "swimSuit",
    attribute: {
      permanentBuffs: {
        mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true },
      },
      1: {
        dodgeBuff: { strength: 0.5, duration: 3 },
        martialReflection: { divineDispellable: true, strength: 1.5, duration: 3 },
        preemptiveAction: {},
      },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { MP: 1.2 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0.5, thunder: 0, wind: 1, io: 0, light: 0.5, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "虚空の神ナドラガ", //4
    id: "snadoraga",
    rank: 9,
    race: ["???"],
    subRace: ["魔王"],
    weight: 23,
    status: { HP: 827, MP: 274, atk: 463, def: 574, spd: 416, int: 328 },
    initialSkill: ["虚空神の福音", "ザオリク", "スパークふんしゃ", "体技よそく"],
    defaultGear: "dragonCaneWithoutSpd",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.33 },
        specialHealBlock: { keepOnDeath: true },
      },
    },
    seed: { atk: 40, def: 5, spd: 75, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: 1, io: 1, light: 1.5, dark: 0, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0 },
  },
  {
    name: "ディアノーグ", //最強? a45 s75振り
    id: "snogu",
    rank: 9,
    race: ["???"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 603, MP: 272, atk: 474, def: 290, spd: 535, int: 268 },
    initialSkill: ["かがやく息", "スパークふんしゃ", "おぞましいおたけび", "おいかぜ"],
    defaultGear: "lightCharm",
    attribute: {
      1: {
        preemptiveAction: {},
      },
    },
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
    attribute: {
      initialBuffs: {
        damageLimit: { keepOnDeath: true, strength: 250, iconSrc: "none" },
      },
    },
    seed: { atk: 20, def: 25, spd: 75, int: 0 },
    ls: { atk: 1.1, def: 1.1 },
    lsTarget: "スライム",
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 0, dark: 1, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 1, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スカルナイト",
    id: "skull",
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
    attribute: {},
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
    attribute: {
      initialBuffs: {
        mpCostMultiplier: { strength: 2, keepOnDeath: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.08 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0.5, thunder: 1, wind: 1, io: 0, light: 1, dark: 0, poisoned: 0, asleep: 0.5, confused: 1, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔扉の災禍オムド・レクス", //44
    id: "omudo",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 965, MP: 475, atk: 544, def: 684, spd: 272, int: 554 },
    initialSkill: ["タイムストーム", "零時の儀式", "エレメントエラー", "かくせいリバース"],
    anotherSkills: ["閃光雷弾"],
    defaultGear: "dragonCane",
    attribute: {
      initialBuffs: {
        mindBarrier: { keepOnDeath: true },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
      },
      evenTurnBuffs: {
        intUp: { strength: 1 },
        defUp: { strength: 1 },
        spellBarrier: { strength: 1 },
      },
    },
    seed: { atk: 60, def: 60, spd: 0, int: 0 },
    ls: { HP: 1.4, spd: 0.8 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 1, ice: 1, thunder: 0, wind: 0, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "新たなる神ラプソーン", //44
    id: "rapu",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 1108, MP: 470, atk: 392, def: 529, spd: 418, int: 576 },
    initialSkill: ["呪いの儀式", "はめつの流星", "暗黒神の連撃", "真・闇の結界"],
    initialAIDisabledSkills: ["はめつの流星"],
    anotherSkills: ["絶望の爆炎"],
    defaultGear: "hunkiNail",
    attribute: {
      initialBuffs: {
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        mindBarrier: { keepOnDeath: true },
        ioBreak: { keepOnDeath: true, strength: 2 },
      },
      evenTurnBuffs: {
        intUp: { strength: 1 },
        defUp: { strength: 1 },
        spellBarrier: { strength: 1 },
      },
      permanentBuffs: {
        slashReflection: { strength: 1, duration: 1, unDispellable: true, isKanta: true, dispellableByAbnormality: true },
        martialReflection: { strength: 1, duration: 1, unDispellable: true, dispellableByAbnormality: true },
      },
    },
    seed: { atk: 70, def: 25, spd: 10, int: 15 },
    ls: { HP: 1.35, int: 1.15 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0, ice: 1, thunder: 1, wind: 1, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "万物の王オルゴ・デミーラ",
    id: "orugo",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 1040, MP: 424, atk: 660, def: 507, spd: 497, int: 354 },
    initialSkill: ["もえさかるほむら", "無比なる覇気", "破鏡の円舞", "魔空の一撃"],
    defaultGear: "kanazuchi",
    attribute: {
      initialBuffs: {
        mindBarrier: { keepOnDeath: true },
        fireBreak: { keepOnDeath: true, strength: 2 },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        demonKingBarrier: { divineDispellable: true },
        protection: { strength: 0.5, duration: 3, noCrimsonMist: true },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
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
    initialSkill: ["翠嵐の息吹", "竜の波濤", "冥闇の息吹", "虚空神の福音"],
    initialAIDisabledSkills: ["竜の波濤"],
    anotherSkills: ["業炎の息吹"],
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.33 },
        specialHealBlock: { keepOnDeath: true },
        breathEnhancement: { keepOnDeath: true },
        mindBarrier: { duration: 3 },
      },
    },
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
    attribute: {
      initialBuffs: {
        defUp: { strength: 1 },
        slashBarrier: { strength: 1 },
        mindBarrier: { keepOnDeath: true },
        confusedBreak: { keepOnDeath: true, strength: 2 },
      },
      evenTurnBuffs: {
        defUp: { strength: 1 },
        slashBarrier: { strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        demonKingBarrier: { divineDispellable: true },
        protection: { strength: 0.3, duration: 3, noCrimsonMist: true },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        demonKingBarrier: { divineDispellable: true },
        protection: { strength: 0.3, duration: 3, noCrimsonMist: true },
      },
      permanentBuffs: {
        powerCharge: { strength: 1.2 },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 1, io: -1, light: 0, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "かみさま", //多分4
    id: "god",
    rank: 10,
    race: ["???"],
    subRace: ["神獣"],
    weight: 27,
    status: { HP: 763, MP: 397, atk: 389, def: 522, spd: 389, int: 498 },
    initialSkill: ["天界の守り", "神のはどう", "ザオリーマ", "ザオリク"],
    anotherSkills: ["ステテコダンス"],
    defaultGear: "kudaki",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        healEnhancement: { keepOnDeath: true },
        demonKingBarrier: { divineDispellable: true },
        protection: { strength: 0.34, duration: 3 },
        autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        baiki: { strength: 2 },
        mindBarrier: { keepOnDeath: true },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0.5, thunder: 0.5, wind: 1, io: 1, light: 0, dark: 1, poisoned: 1.5, asleep: 1, confused: 1, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "パラディノス", //最強
    id: "paradhi",
    rank: 9,
    race: ["ドラゴン"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 704, MP: 260, atk: 499, def: 481, spd: 237, int: 226 },
    initialSkill: ["超魔神斬り", "聖騎士の守護", "スパークふんしゃ", "防刃の守り"],
    defaultGear: "kanazuchi",
    attribute: {},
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
    attribute: {
      initialBuffs: {
        mindBarrier: { duration: 3 },
      },
      2: {
        defUp: { strength: 1 },
        spellBarrier: { strength: 1 },
        breathBarrier: { strength: 1 },
      },
      permanentBuffs: {
        anchorAction: {},
      },
    },
    seed: { atk: 40, def: 80, spd: 0, int: 0 },
    ls: { HP: 1.15 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 1, thunder: 0, wind: 1.5, io: 0, light: 1.5, dark: 1, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "闇魔ティトス",
    id: "dorunisu",
    rank: 9,
    race: ["???"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 837, MP: 236, atk: 250, def: 485, spd: 303, int: 290 },
    initialSkill: ["おおいかくす", "闇の紋章", "防刃の守り", "タップダンス"],
    defaultGear: "dragonScale",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        elementalShield: { targetElement: "dark", remain: 250, unDispellable: true, targetType: "ally", iconSrc: "elementalShieldDark" },
        damageLimit: { unDispellable: true, strength: 250 },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 1, dark: 0, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 1, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "氷魔フィルグレア",
    id: "hyadonisu",
    rank: 9,
    race: ["???"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 837, MP: 236, atk: 250, def: 485, spd: 303, int: 290 },
    initialSkill: ["おおいかくす", "氷の紋章", "防刃の守り", "ザオリク"],
    defaultGear: "lightCharm",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        elementalShield: { targetElement: "ice", remain: 250, unDispellable: true, targetType: "ally", iconSrc: "elementalShieldIce" },
      },
    },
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
    attribute: {},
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
    attribute: {
      initialBuffs: {
        iceBreak: { keepOnDeath: true, strength: 1 },
        mindAndSealBarrier: { keepOnDeath: true },
        protection: { strength: 0.5, duration: 3, noCrimsonMist: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
      },
      evenTurnBuffs: {
        powerCharge: { strength: 2 },
      },
    },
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
    attribute: {
      initialBuffs: {
        thunderBreak: { keepOnDeath: true, strength: 2 },
        windBreak: { keepOnDeath: true, strength: 2 },
        darkBreak: { keepOnDeath: true, strength: 2 },
      },
      evenTurnBuffs: {
        thunderBreakBoost: { strength: 1, maxStrength: 3 },
        windBreakBoost: { strength: 1, maxStrength: 3 },
        darkBreakBoost: { strength: 1, maxStrength: 3 },
      },
    },
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.15, spd: 1.15 },
    lsTarget: "悪魔",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 0, thunder: 0, wind: 0, io: 1, light: 1, dark: -1, poisoned: 1, asleep: 0.5, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "涼風の魔女グレイツェル",
    id: "tseru",
    rank: 10,
    race: ["悪魔"],
    subRace: ["サマー"],
    weight: 25,
    status: { HP: 852, MP: 314, atk: 258, def: 422, spd: 519, int: 503 },
    initialSkill: ["蠱惑の舞い", "宵の暴風", "悪魔の息見切り", "スパークふんしゃ"],
    anotherSkills: ["妖艶イオマータ"],
    defaultGear: "swimSuit",
    attribute: {
      initialBuffs: {
        windBreak: { keepOnDeath: true, strength: 1 },
      },
      permanentBuffs: {
        mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        spdUp: { strength: 2 },
      },
      evenTurnBuffs: {
        manaBoost: { strength: 1.5 },
      },
    },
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
    defaultGear: "ryujinNail",
    attribute: {
      initialBuffs: {
        thunderBreak: { keepOnDeath: true, strength: 1 },
        asleepBreak: { keepOnDeath: true, strength: 1 },
        mindBarrier: { keepOnDeath: true },
      },
      evenTurnBuffs: { defUp: { strength: 1 }, slashBarrier: { strength: 1 } },
    },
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
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        breathReflection: { strength: 1, keepOnDeath: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        protection: { strength: 0.34, duration: 3, noCrimsonMist: true },
        intUp: { strength: 1 },
        autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1, act: "復讐の闘志" },
        spellBarrier: { strength: 2 },
      },
      evenTurnBuffs: { defUp: { strength: 1 }, intUp: { strength: 1 } },
    },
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
    attribute: {
      initialBuffs: {
        breathReflection: { keepOnDeath: true, strength: 1 },
        dodgeBuff: { keepOnDeath: true, strength: 0.5 },
      },
    },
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
    attribute: {
      initialBuffs: {
        breathEvasion: { duration: 3, divineDispellable: true },
      },
      evenTurnBuffs: { defUp: { strength: 1 }, intUp: { strength: 1 } },
    },
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.15, int: 1.15 },
    lsTarget: "悪魔",
    resistance: { fire: 0.5, ice: -1, thunder: 1, wind: 0.5, io: 1, light: 1.5, dark: 0.5, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "新生イブール", //4 S+50
    id: "iburuNew",
    rank: 10,
    race: ["悪魔"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 815, MP: 414, atk: 292, def: 511, spd: 499, int: 496 },
    initialSkill: ["光速イオナスペル", "教祖のはどう", "スパークふんしゃ", "タップダンス"],
    anotherSkills: ["イオナスペル", "神のはどう", "イブールの誘い", "悪夢の雷鳴"],
    defaultGear: "devilSpdHeart",
    attribute: {
      initialBuffs: {
        breathEvasion: { duration: 3, divineDispellable: true },
      },
      evenTurnBuffs: { defUp: { strength: 1 }, intUp: { strength: 1 } },
    },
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
    initialSkill: ["ブギウギステップ", "ひれつなさくせん", "スパークふんしゃ", "ギガ・マホトラ"],
    anotherSkills: ["たつまき"],
    defaultGear: "ryujinNail",
    attribute: {
      initialBuffs: {
        mindBarrier: { keepOnDeath: true },
        spellReflection: { strength: 1, duration: 4, durationPolicy: "turnBased" },
        spdUp: { strength: 2 },
      },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 0.5, thunder: 1, wind: 0, io: 1, light: 1.5, dark: -1, poisoned: 0.5, asleep: 0.5, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "フォロボシータ", //最強 (最強増分213022)
    id: "sita",
    rank: 10,
    race: ["悪魔"],
    subRace: ["神獣"],
    weight: 27,
    status: { HP: 840, MP: 484, atk: 354, def: 364, spd: 395, int: 501 },
    initialSkill: ["メガントマータ", "ばくえんの秘術", "呪縛の氷撃", "サイコバースト"],
    defaultGear: "ryujinNail",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.5 },
        mpCostMultiplier: { strength: 2, keepOnDeath: true },
        iceBreak: { keepOnDeath: true, strength: 1 },
        ioBreak: { keepOnDeath: true, strength: 1 },
        breathReflection: { keepOnDeath: true, strength: 1 },
        manaBoost: { strength: 2 },
      },
      evenTurnBuffs: { defUp: { strength: 1 }, intUp: { strength: 1 } },
    },
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.4 },
    lsTarget: "悪魔",
    resistance: { fire: 1.5, ice: 0, thunder: 1, wind: 1, io: 1, light: 1.5, dark: 0, poisoned: 1, asleep: 0.5, confused: 1, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶ライオネック",
    id: "raio",
    rank: 10,
    race: ["悪魔"],
    subRace: ["ブレイク"],
    weight: 25,
    status: { HP: 740, MP: 375, atk: 397, def: 380, spd: 480, int: 498 },
    initialSkill: ["マガデイン", "メラゾロス", "イオナルーン", "キャンセルステップ"],
    anotherSkills: ["けがれた狂風", "マインドブレス"],
    defaultGear: "windCane",
    attribute: {
      initialBuffs: {
        windBreak: { keepOnDeath: true, strength: 2 },
        manaBoost: { strength: 1.2 },
        dodgeBuff: { strength: 1 },
        crimsonMist: { strength: 0.1, durationPolicy: "roundLimited", duration: 1 },
      },
      1: {
        preemptiveAction: {},
      },
    },
    seed: { atk: 0, def: 0, spd: 55, int: 65 },
    ls: { spd: 1.18 },
    lsTarget: "悪魔",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 1, wind: 0, io: 1, light: 0.5, dark: 1, poisoned: 1, asleep: 0, confused: 0.5, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 0.5, breathSeal: 1 },
  },
  {
    name: "ビッグフェイス", //多分44
    id: "bigface",
    rank: 8,
    race: ["悪魔"],
    subRace: [],
    weight: 8,
    status: { HP: 550, MP: 211, atk: 464, def: 491, spd: 351, int: 234 },
    initialSkill: ["はやぶさ斬り", "みがわり", "精霊の守り・強", "マインドバリア"],
    defaultGear: "lightCharm",
    attribute: {},
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { def: 1.1 },
    lsTarget: "all",
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0.5, io: 1, light: 1, dark: 1, poisoned: 0, asleep: 1, confused: 0.5, paralyzed: 1.5, zaki: 1, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "キングアズライル",
    id: "azu",
    rank: 10,
    race: ["魔獣"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 967, MP: 293, atk: 267, def: 531, spd: 534, int: 419 },
    initialSkill: ["ヘブンリーブレス", "裁きの極光", "昇天斬り", "光のはどう"],
    anotherSkills: ["黄金の息吹"],
    defaultGear: "cursedNail",
    attribute: {
      initialBuffs: {
        breathReflection: { strength: 1, keepOnDeath: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        mindBarrier: { keepOnDeath: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        breathEnhancement: { keepOnDeath: true },
        windBreak: { keepOnDeath: true, strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, name: "くじけぬ心" },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 0.5, thunder: 1, wind: 0.5, io: 1, light: 1.5, dark: -1, poisoned: 1, asleep: 0, confused: 0, paralyzed: 1, zaki: 0, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "百獣の王キングレオ",
    id: "kingreo",
    rank: 10,
    race: ["魔獣"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 780, MP: 305, atk: 579, def: 530, spd: 487, int: 309 },
    initialSkill: ["ビーストアイ", "無慈悲なきりさき", "スパークふんしゃ", "防刃の守り"],
    anotherSkills: ["超こうねつガス", "昇天のこぶし"],
    defaultGear: "hunkiNail",
    attribute: {
      initialBuffs: {
        baiki: { strength: 2, keepOnDeath: true },
        spdUp: { strength: 2 },
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
      },
      evenTurnBuffs: { defUp: { strength: 1 }, spdUp: { strength: 1 }, breathBarrier: { strength: 1 } },
    },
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
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 2 },
      },
    },
    seed: { atk: 0, def: 10, spd: 80, int: 30 },
    ls: { HP: 1.2, MP: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 0.5, thunder: 0, wind: 1, io: 1, light: 0.5, dark: 0.5, poisoned: 0.5, asleep: 1, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 0.5 },
  },
  {
    name: "ドラ猫親分ドラジ",
    id: "doraji",
    rank: 10,
    race: ["魔獣"],
    subRace: ["サマー"],
    weight: 25,
    status: { HP: 745, MP: 291, atk: 593, def: 444, spd: 541, int: 256 },
    initialSkill: ["抜刀魔獣刃", "閃く短刀", "スパークふんしゃ", "防刃の守り"],
    defaultGear: "ryujinNail",
    attribute: {
      initialBuffs: {
        baiki: { strength: 2 },
      },
      permanentBuffs: {
        mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1.15, atk: 1.15 },
    lsTarget: "魔獣",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 1.5, thunder: 0, wind: 1, io: 0.5, light: 0.5, dark: 1, poisoned: 1, asleep: 1, confused: 0, paralyzed: 0, zaki: 0.5, dazzle: 0.5, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "強新生アウルート", //44 防早50
    id: "aurutoNew",
    rank: 10,
    race: ["魔獣"],
    subRace: [],
    weight: 25,
    status: { HP: 727, MP: 363, atk: 394, def: 491, spd: 541, int: 488 },
    initialSkill: ["マヒャドストーム", "あんこくのはばたき", "醜悪な暴風", "スパークふんしゃ"],
    defaultGear: "ryujinNail",
    attribute: {
      initialBuffs: {
        intUp: { keepOnDeath: true, strength: 2 },
        mindBarrier: { duration: 3 },
        spellReflection: { divineDispellable: true, strength: 1.5, duration: 3 },
      },
      permanentBuffs: {
        confusedBreak: { divineDispellable: true, strength: 1, durationPolicy: "roundLimited", duration: 2, probability: 0.25, noMissDisplay: true },
      },
      evenTurnBuffs: {
        spellBarrier: { strength: 1, targetType: "ally" },
      },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { int: 1.15 },
    lsTarget: "魔獣",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1.5, wind: 0, io: 1, light: 1, dark: 0.5, poisoned: 1, asleep: 1, confused: 0, paralyzed: 1.5, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 }, // 混乱バギ無効化
  },
  {
    name: "獣王クロコダイン", //44 新生HP+50
    id: "skuroko",
    rank: 9,
    race: ["魔獣"],
    subRace: ["ダイの大冒険", "討伐"],
    weight: 14,
    status: { HP: 802, MP: 252, atk: 454, def: 506, spd: 345, int: 222 },
    initialSkill: ["かばう", "ザオリク", "防刃の守り", "いやしの光"],
    defaultGear: "lightCharm",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" },
        slashBarrier: { strength: 1 },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.18, atk: 1.03 },
    lsTarget: "魔獣",
    resistance: { fire: 0, ice: 1.5, thunder: 0.5, wind: 0, io: 1, light: 0.5, dark: 1, poisoned: 0.5, asleep: 1, confused: 1, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "アントベア",
    id: "antbear",
    rank: 8,
    race: ["魔獣"],
    subRace: [],
    weight: 8,
    status: { HP: 550, MP: 151, atk: 522, def: 234, spd: 495, int: 108 },
    initialSkill: ["ラピッドショット", "しっぷうづき", "スパークふんしゃ", "防刃の守り"],
    defaultGear: "ryujinNail",
    attribute: {},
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
    defaultGear: "slimeHeart",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.25, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 2.5, keepOnDeath: true },
        mindBarrier: { duration: 3 },
      },
    },
    seed: { atk: 40, def: 5, spd: 75, int: 0 },
    ls: { HP: 1.2, def: 1.2, spd: 1.2 },
    lsTarget: "スライム",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スライダーヒーロー", //4
    id: "surahero",
    rank: 10,
    race: ["スライム"],
    subRace: ["レジェンド", "DQMAS"],
    weight: 28,
    status: { HP: 721, MP: 281, atk: 421, def: 649, spd: 510, int: 381 },
    initialSkill: ["アイアンロンド", "ヒーロースパーク", "神のはどう", "息よそく"],
    anotherSkills: ["スキルターン"],
    defaultGear: "familyNailSlime",
    attribute: {
      initialBuffs: {
        lightBreak: { keepOnDeath: true, strength: 2 },
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
      },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { atk: 1.15, def: 1.15 },
    lsTarget: "all",
    AINormalAttack: [2, 3],
    resistance: { fire: 0, ice: 0.5, thunder: 0.5, wind: 1, io: -1, light: 0, dark: 1, poisoned: 1.5, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スライダーガール", //4
    id: "suragirl",
    rank: 10,
    race: ["スライム"],
    subRace: ["レジェンド", "DQMAS"],
    weight: 28,
    status: { HP: 758, MP: 287, atk: 538, def: 615, spd: 494, int: 275 },
    initialSkill: ["ばくれつドライブ", "スパークふんしゃ", "カオスストーム", "息よそく"],
    anotherSkills: ["ミラーステップ"],
    defaultGear: "kudaki",
    attribute: {
      initialBuffs: {
        ioBreak: { keepOnDeath: true, strength: 1 },
        thunderBreak: { keepOnDeath: true, strength: 1 },
        damageLimit: { keepOnDeath: true, strength: 250, iconSrc: "none" },
      },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { spd: 1.2 },
    lsTarget: "スライム",
    AINormalAttack: [2, 3],
    resistance: { fire: 1, ice: 1, thunder: -1, wind: 0.5, io: 0, light: 0, dark: 1.5, poisoned: 1.5, asleep: 1, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "スラ・ブラスター", //4
    id: "surabura",
    rank: 10,
    race: ["スライム"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 796, MP: 434, atk: 368, def: 608, spd: 468, int: 315 },
    initialSkill: ["S・ブラスター", "インパクトキャノン", "ザオリク", "アイアンゲイザー"],
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.33, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 2, keepOnDeath: true },
        ioBreak: { keepOnDeath: true, strength: 1 },
      },
    },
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
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.25, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 2.5, keepOnDeath: true },
      },
    },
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
    defaultGear: "slimeHeart",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        autoRevive: { keepOnDeath: true, strength: 0.5 },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "スラキャンサー", //4?? HP50防御50
    id: "surakyan",
    rank: 9,
    race: ["スライム"],
    subRace: ["討伐"],
    weight: 14,
    status: { HP: 674, MP: 207, atk: 350, def: 563, spd: 383, int: 275 },
    initialSkill: ["におうだち", "みがわり", "精霊の守り・強", "マインドバリア"],
    defaultGear: "thunderCharm",
    defaultAiType: "いのちだいじに",
    attribute: {
      permanentBuffs: {
        mindBarrier: { duration: 3, probability: 0.25, noMissDisplay: true },
      },
    },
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
    attribute: {
      1: {
        slashReflection: { strength: 1.5, duration: 1, durationPolicy: "roundLimited" },
      },
    },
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
    attribute: {
      initialBuffs: {
        ioBreak: { keepOnDeath: true, strength: 2 },
      },
    },
    seed: { atk: 30, def: 40, spd: 15, int: 35 },
    ls: { HP: 1.6, spd: 1.15 },
    lsTarget: "物質",
    AINormalAttack: [2, 3],
    resistance: { fire: 0.5, ice: 0.5, thunder: 1, wind: 0.5, io: 0.5, light: 1, dark: 0.5, poisoned: 0, asleep: 1, confused: 1, paralyzed: 1, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ファイナルウェポン", //44
    id: "weapon",
    rank: 10,
    race: ["物質"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 797, MP: 308, atk: 691, def: 431, spd: 492, int: 309 },
    initialSkill: ["羅刹斬", "デッドリースパーク", "破滅プロトコル", "スパークふんしゃ"],
    anotherSkills: ["一刀両断"],
    defaultGear: "kudaki",
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
      },
    },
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
    defaultGear: "hunkiNail",
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 1 },
        mindBarrier: { duration: 3 },
      },
      2: {
        preemptiveAction: {},
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0, ice: 1, thunder: 1, wind: 1, io: 1, light: 0, dark: 1, poisoned: 0, asleep: 0, confused: 1.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "恐怖の風ヘルクラウダー", //4
    id: "hellclouder",
    rank: 10,
    race: ["物質"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 793, MP: 308, atk: 280, def: 610, spd: 508, int: 491 },
    initialSkill: ["真空の凶嵐", "きょうふのはもん", "フロストガスト", "奈落の風"],
    defaultGear: "hunkiNail",
    attribute: {
      initialBuffs: {
        windBreak: { keepOnDeath: true, strength: 2 },
        dodgeBuff: { strength: 0.7, duration: 2, durationPolicy: "roundLimited" },
      },
    },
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
    initialSkill: ["ろうじょうのかまえ", "報復の大嵐", "スパークプレス", "苛烈な暴風"],
    defaultGear: "waveNail",
    attribute: {
      initialBuffs: {
        windBreak: { keepOnDeath: true, strength: 1 },
        dodgeBuff: { strength: 1, duration: 99 },
        mindBarrier: { keepOnDeath: true },
        spdUp: { strength: 2 },
      },
      2: {
        intUp: { strength: 2 },
      },
      3: {
        manaBoost: { strength: 2 },
      },
    },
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
    attribute: {
      initialBuffs: {
        defUp: { strength: 2, keepOnDeath: true },
      },
    },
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
    initialSkill: ["トラウマトラップ", "アンカーラッシュ", "ギガ・マホヘル", "体砕きの斬舞"],
    defaultGear: "kudaki",
    attribute: {
      initialBuffs: {
        mindBarrier: { keepOnDeath: true },
      },
      permanentBuffs: {
        slashReflection: { strength: 1, duration: 1, unDispellable: true, isKanta: true, dispellableByAbnormality: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        spdUp: { strength: 2 },
      },
      evenTurnBuffs: {
        matterBuffSpd: { strength: 0.5 }, // オバホのspd30%より強力だが、画像がないためアイコン共用
      },
      permanentBuffs: {
        mindBarrier: { duration: 3, probability: 0.25, noMissDisplay: true },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { MP: 1.15, spd: 1.15 },
    lsTarget: "物質",
    AINormalAttack: [1, 3],
    resistance: { fire: 0, ice: 1, thunder: 1, wind: 0.5, io: 0, light: 1, dark: 1, poisoned: 0, asleep: 0, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "ダーティードール", //444 新生全ステ20
    id: "dirtydoll",
    rank: 9,
    race: ["物質"],
    subRace: [],
    weight: 16,
    status: { HP: 672, MP: 291, atk: 562, def: 536, spd: 526, int: 319 },
    initialSkill: ["オカルトソード", "ダーティーショット", "おぞましいおたけび", "スパークふんしゃ"],
    defaultGear: "ryujinNail",
    attribute: {
      1: {
        dodgeBuff: { strength: 0.5, duration: 3 },
      },
    },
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
    attribute: {
      initialBuffs: {
        mindAndSealBarrier: { keepOnDeath: true },
      },
    },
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
    attribute: {
      initialBuffs: {
        iceBreak: { keepOnDeath: true, strength: 1 },
        paralyzedBreak: { keepOnDeath: true, strength: 1 },
        protection: { strength: 0.5, duration: 3, noCrimsonMist: true },
        sacredBarrier: { duration: 1, durationPolicy: "roundLimited" },
      },
    },
    seed: { atk: 0, def: 25, spd: 30, int: 65 },
    ls: { HP: 1.2, def: 1.2 },
    lsTarget: "自然",
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 1, io: 1, light: 0.5, dark: 1, poisoned: 1, asleep: 0.5, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "常夏少女ジェマ", //44
    id: "summergemma",
    rank: 10,
    race: ["自然"],
    subRace: ["サマー", "魔童子"],
    weight: 20,
    status: { HP: 829, MP: 349, atk: 258, def: 423, spd: 470, int: 469 },
    initialSkill: ["グレイシャルサマー", "とこなつの守護", "とこなつのひやく", "斬撃よそく"],
    anotherSkills: ["やすらぎのひざし", "とこなつのワルツ", "タップダンス", "マジックバリア", "フバーハ"],
    defaultGear: "familyNailRadiantWave",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        spellBarrier: { strength: 2 },
      },
      permanentBuffs: {
        mindAndSealBarrier: { divineDispellable: true, duration: 3, probability: 0.25, noMissDisplay: true },
      },
    },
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
    initialSkill: ["雷鳴の舞踏", "天風の陣", "アイアンゲイザー", "ザオリク"],
    anotherSkills: ["鮮烈な稲妻"],
    defaultGear: "mirudraasRobeSpdMinus",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        thunderBreak: { keepOnDeath: true, strength: 1 },
      },
      1: {
        confusionBarrier: { duration: 4, targetType: "ally" },
        mindBarrier: { duration: 4, targetType: "ally" },
      },
    },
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
    attribute: {
      initialBuffs: {
        lightBreak: { keepOnDeath: true, strength: 2 },
        healEnhancement: { keepOnDeath: true },
        autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1, act: "不滅のたましい" },
      },
      evenTurnBuffs: {
        defUp: { strength: 1 },
        spellBarrier: { strength: 1 },
      },
    },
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
    initialSkill: ["におうだち", "だいぼうぎょ", "やすらぎの光", "ザオリク"],
    anotherSkills: ["みがわり", "しゃくねつ", "白くかがやく光"],
    defaultGear: "dragonCaneWithoutSpd", //回復20%・体技10%・斬撃10%が適用、におうだち効果アップは非適用
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.75 },
        mpCostMultiplier: { strength: 1.2, keepOnDeath: true },
        breathReflection: { strength: 1, keepOnDeath: true },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 }, // やすらぎの光用に30,45,10,35もありか?
    ls: { HP: 1.15, def: 1.15 },
    lsTarget: "自然",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: -1, thunder: 1, wind: 0, io: 0.5, light: 0.5, dark: 1, poisoned: 1, asleep: 0, confused: 1, paralyzed: 0.5, zaki: 0.5, dazzle: 1, spellSeal: 1.5, breathSeal: 0 },
  },
  {
    name: "スカルスパイダー",
    id: "skullspider",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["系統の王"],
    weight: 30,
    status: { HP: 927, MP: 280, atk: 385, def: 646, spd: 495, int: 283 },
    initialSkill: ["ヴェノムパニック", "ドレッドダンス", "劇毒のきり", "スパークふんしゃ"],
    anotherSkills: ["毒性深化"],
    attribute: {
      initialBuffs: {
        poisonedBreak: { keepOnDeath: true, strength: 2 },
      },
    },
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
    attribute: {
      initialBuffs: {
        protection: { strength: 0.5, duration: 3 },
        mindBarrier: { duration: 3 },
      },
    },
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
    attribute: {
      initialBuffs: {
        ioBreak: { keepOnDeath: true, strength: 1 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.2 },
    lsTarget: "ゾンビ",
    AINormalAttack: [2, 3],
    resistance: { fire: 1.5, ice: 1, thunder: 0.5, wind: 1, io: 0, light: 1.5, dark: 0, poisoned: 0, asleep: 1, confused: 0, paralyzed: 1, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "魔炎鳥",
    id: "maentyo",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["レジェンド"],
    weight: 28,
    status: { HP: 708, MP: 484, atk: 491, def: 386, spd: 433, int: 487 },
    initialSkill: ["れんごくの翼", "プロミネンス", "時ゆがめる暗霧", "ヴェレマータ"],
    initialAIDisabledSkills: ["れんごくの翼"],
    defaultGear: "pharaohBracelet",
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 1 },
        darkBreak: { keepOnDeath: true, strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, left: 1, name: "不屈の闘志" },
        spellBarrier: { strength: 2 },
        mindBarrier: { keepOnDeath: true },
      },
      evenTurnBuffs: { defUp: { strength: 1 }, intUp: { strength: 1 } },
    },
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
    attribute: {},
    seed: { atk: 0, def: 50, spd: 0, int: 70 },
    ls: { atk: 1.2, def: 0.95 },
    lsTarget: "ゾンビ",
    resistance: { fire: 1.5, ice: 1, thunder: 1, wind: 1, io: 1, light: 1.5, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "非道兵器超魔ゾンビ", //4
    id: "tyomazombie",
    rank: 10,
    race: ["ゾンビ"],
    subRace: ["レジェンド", "ダイの大冒険"],
    weight: 28,
    status: { HP: 869, MP: 265, atk: 638, def: 625, spd: 316, int: 270 },
    initialSkill: ["ボーンスキュル", "超魔改良", "ザオラル", "スパークふんしゃ"],
    defaultGear: "silverFeather",
    defaultAiType: "いのちだいじに",
    attribute: {
      permanentBuffs: {
        anchorAction: { probability: 0.2, noMissDisplay: true },
      },
    },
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
    attribute: {
      initialBuffs: { pharaohPower: { keepOnDeath: true } },
      evenTurnBuffs: { baiki: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } },
    },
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
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 1 },
        mindBarrier: { duration: 3 },
        spellReflection: { divineDispellable: true, strength: 1.5, duration: 3 },
      },
      evenTurnBuffs: { powerCharge: { strength: 1.5 }, manaBoost: { strength: 1.5 } },
    },
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1.15 },
    lsTarget: "all",
    resistance: { fire: 1, ice: 0, thunder: 0.5, wind: 0.5, io: 1, light: 1.5, dark: 0, poisoned: 0.5, asleep: 0.5, confused: 0, paralyzed: 0.5, zaki: 0, dazzle: 1, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "けがれの渦", //最強？
    id: "dokutama",
    rank: 9,
    race: ["ゾンビ"],
    subRace: [],
    weight: 16,
    status: { HP: 627, MP: 381, atk: 367, def: 448, spd: 477, int: 503 },
    initialSkill: ["けがれの封印", "毒滅の稲妻", "みがわり", "ザラキーマ"],
    defaultGear: "ryujinNail",
    attribute: {
      initialBuffs: {
        poisonedBreak: { keepOnDeath: true, strength: 2 },
      },
    },
    seed: { atk: 0, def: 0, spd: 95, int: 25 },
    ls: { HP: 1 },
    lsTarget: "all",
    resistance: { fire: 1.5, ice: 1, thunder: 1, wind: 0.5, io: 1, light: 1.5, dark: 0.5, poisoned: 0, asleep: 0, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "かげのきし", //444lv70 どく・ほね
    id: "kagekisi",
    rank: 6, //C
    race: ["ゾンビ"],
    subRace: [],
    weight: 3,
    status: { HP: 333, MP: 130, atk: 258, def: 224, spd: 370, int: 119 },
    initialSkill: ["ルカナン", "ルカナン", "ピオリム", "ヘルスピア"],
    defaultGear: "lightCharm",
    attribute: {},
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
    attribute: {
      initialBuffs: {
        darkBreak: { keepOnDeath: true, strength: 3 },
        mindBarrier: { keepOnDeath: true },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        darkBreak: { keepOnDeath: true, strength: 2, iconSrc: "darkBreakBoost" },
        mindAndSealBarrier: { keepOnDeath: true },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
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
    attribute: {
      initialBuffs: {
        mindAndSealBarrier: { keepOnDeath: true },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
        martialEvasion: { duration: 3, divineDispellable: true },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
    seed: { atk: 30, def: 25, spd: 95, int: 0 },
    seedLimit: 150,
    ls: { HP: 1.3 },
    lsTarget: "break",
    resistance: { fire: 1, ice: 0.5, thunder: 0.5, wind: 0.5, io: 0.5, light: 1, dark: -1, poisoned: 0, asleep: 0.5, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶ブオーン", //44
    id: "buon",
    rank: 10,
    race: ["魔獣"],
    subRace: ["ブレイク"],
    weight: 25,
    status: { HP: 937, MP: 294, atk: 561, def: 507, spd: 451, int: 135 },
    initialSkill: ["あらしの乱舞", "マ素のはどう", "こうせきおとし", "ピオリム"],
    anotherSkills: ["マデュライトナックル"],
    defaultGear: "kudaki",
    attribute: {
      initialBuffs: {
        isUnbreakable: { keepOnDeath: true, name: "くじけぬ心" },
        mindBarrier: { duration: 3 },
      },
      evenTurnBuffs: {
        baiki: { strength: 2 },
        intUp: { strength: 2 },
        defUp: { strength: -1, probability: 0.8, noMissDisplay: true },
        spellBarrier: { strength: -1, probability: 0.8, noMissDisplay: true },
      },
    },
    seed: { atk: 0, def: 25, spd: 95, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 1, thunder: 0, wind: 1.5, io: 1, light: 1, dark: 0.5, poisoned: 0, asleep: 1, confused: 0.5, paralyzed: 0.5, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶帝王エスターク", //44
    id: "cursedesta",
    rank: 10,
    race: ["???"],
    subRace: ["ブレイク", "魔王"],
    weight: 32,
    status: { HP: 748, MP: 329, atk: 571, def: 561, spd: 499, int: 415 },
    initialSkill: ["凶帝王の双閃", "爆炎の絶技", "凶帝王のかまえ", "スパークふんしゃ"],
    anotherSkills: ["イオマータ"],
    defaultGear: "cursedestaSword",
    attribute: {
      initialBuffs: {
        ioBreak: { keepOnDeath: true, strength: 2 },
        demonKingBarrier: { divineDispellable: true },
        protection: { strength: 0.5, duration: 3, noCrimsonMist: true },
      },
      evenTurnBuffs: {
        baiki: { strength: 2 },
        intUp: { strength: 2 },
        defUp: { strength: -1 },
        aiExtraAttacks: { keepOnDeath: true, strength: 1 },
      },
    },
    seed: { atk: 25, def: 0, spd: 95, int: 0 },
    ls: { atk: 1.18 },
    lsTarget: "all",
    AINormalAttack: [2],
    resistance: { fire: 0.5, ice: 0, thunder: 1, wind: 0.5, io: 1, light: 0, dark: 0.5, poisoned: 1, asleep: 1, confused: 0.5, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 0, breathSeal: 1 },
  },
  {
    name: "凶ウルトラメタキン", //44
    id: "ultrametakin",
    rank: 10,
    race: ["スライム"],
    subRace: ["ブレイク"],
    weight: 25,
    status: { HP: 227, MP: 469, atk: 522, def: 906, spd: 476, int: 302 },
    initialSkill: ["プチマダンテ・凶", "マ瘴の爆発", "みがわり", "光のはどう"],
    anotherSkills: ["バイオスタンプ"],
    defaultGear: "familyNailRadiantWave",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.33, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 2, keepOnDeath: true },
        ioBreak: { keepOnDeath: true, strength: 1 },
        mindBarrier: { duration: 3 },
      },
    },
    seed: { atk: 40, def: 5, spd: 75, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "break",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶メタルキング", //4
    id: "smetakin",
    rank: 9,
    race: ["スライム"],
    subRace: ["ブレイク"],
    weight: 18,
    status: { HP: 205, MP: 424, atk: 494, def: 856, spd: 439, int: 271 },
    initialSkill: ["みがわり", "バイオスタンプ", "防刃の守り", "ザオリク"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        metal: { keepOnDeath: true, strength: 0.33, isMetalKillerTarget: true },
        mpCostMultiplier: { strength: 2, keepOnDeath: true },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.15 },
    lsTarget: "break",
    resistance: { fire: 0, ice: 0, thunder: 0, wind: 0, io: 0, light: 0, dark: 0, poisoned: 0, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶グレートオーラス", //444
    id: "cursedgreatwalrus",
    rank: 9,
    race: ["魔獣"],
    subRace: ["ブレイク"],
    weight: 16,
    status: { HP: 840, MP: 369, atk: 438, def: 540, spd: 242, int: 354 },
    initialSkill: ["におうだち", "結晶拳・終", "みがわり", "結晶拳・疾風"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    attribute: {
      evenTurnBuffs: {
        defUp: { strength: 1 },
        spellBarrier: { strength: 1 },
        baiki: { strength: -1 },
        intUp: { strength: -1 },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.2 },
    lsTarget: "魔獣",
    resistance: { fire: 1.5, ice: 0, thunder: 1, wind: 0.5, io: 1, light: 0.5, dark: 1, poisoned: 0.5, asleep: 1, confused: 0.5, paralyzed: 0, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "凶シーライオン", //44
    id: "cursedsealion",
    rank: 8,
    race: ["魔獣"],
    subRace: ["ブレイク"],
    weight: 8,
    status: { HP: 656, MP: 320, atk: 380, def: 427, spd: 221, int: 327 },
    initialSkill: ["みがわり", "結晶拳・疾風", "防刃の守り", "タップダンス"],
    defaultGear: "familyNail",
    defaultAiType: "いのちだいじに",
    attribute: {
      evenTurnBuffs: {
        defUp: { strength: 1 },
        spellBarrier: { strength: 1 },
        baiki: { strength: -1 },
        intUp: { strength: -1 },
      },
    },
    seed: { atk: 50, def: 60, spd: 10, int: 0 },
    ls: { HP: 1.15 },
    lsTarget: "魔獣",
    resistance: { fire: 1.5, ice: 0, thunder: 1, wind: 0.5, io: 1, light: 0.5, dark: 1, poisoned: 0.5, asleep: 1, confused: 0.5, paralyzed: 0.5, zaki: 0.5, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "殺りくの神ダークドレアム", //4
    id: "tyodream",
    rank: 10,
    race: ["超魔王"],
    subRace: [],
    weight: 40,
    status: { HP: 858, MP: 361, atk: 715, def: 647, spd: 501, int: 312 },
    initialSkill: ["滅びの妙技", "魔神のはやわざ", "秘技グランドクロス", "殺りくの雷刃"],
    defaultGear: "kudaki",
    attribute: {
      initialBuffs: {
        mindBarrier: { keepOnDeath: true },
        protection: { divineDispellable: true, strength: 0.5, duration: 3 },
      },
      evenTurnBuffs: {
        baiki: { strength: 1 },
        defUp: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      },
    },
    seed: { atk: 55, def: 0, spd: 65, int: 0 },
    ls: { HP: 1 },
    lsTarget: "all",
    AINormalAttack: [3],
    resistance: { fire: 0, ice: 0.5, thunder: 0, wind: 0.5, io: 1, light: 0, dark: 0, poisoned: 1, asleep: 0, confused: 0, paralyzed: 0, zaki: 0, dazzle: 0, spellSeal: 1, breathSeal: 1 },
  },
  {
    name: "やきとり",
    id: "bossmaen",
    rank: 10,
    race: ["ゾンビ"],
    subRace: [],
    weight: 25,
    status: { HP: 300000, MP: 999, atk: 600, def: 450, spd: 300, int: 600 },
    initialSkill: ["終の流星", "溶熱の儀式", "debugbreath", "神のはどう"],
    anotherSkills: ["ベホマラー"],
    defaultGear: "ryujinNail",
    defaultAiType: "いのちだいじに",
    attribute: {
      initialBuffs: {
        fireBreak: { keepOnDeath: true, strength: 1 },
        mindBarrier: { duration: 3 },
        sealed: { duration: 999 },
        elementalShield: { targetElement: "all", remain: 3000, unDispellable: true, iconSrc: "elementalShieldAll" },
      },
      permanentBuffs: {
        elementalShield: { targetElement: "all", remain: 3000, unDispellable: true, iconSrc: "elementalShieldAll" },
      },
    },
    seed: { atk: 55, def: 0, spd: 65, int: 0 },
    ls: { HP: 1 },
    lsTarget: "ゾンビ",
    AINormalAttack: [2],
    resistance: { fire: 1, ice: 1, thunder: 1, wind: 1, io: 1, light: 1, dark: 0, poisoned: 0.5, asleep: 0.5, confused: 1.5, paralyzed: 0, zaki: 0, dazzle: 1, spellSeal: 1, breathSeal: 1 },
  },
];

function getMonsterAbilities(monsterId) {
  const monsterAbilities = {
    masudora: {
      initialAbilities: [
        {
          name: "全能の加護",
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("ドラゴン")) {
                applyBuff(monster, { allElementalBoost: { strength: 0.2, duration: 4 } });
              }
            }
          },
        },
        {
          name: "天の竜気上昇付与",
          disableMessage: true,
          unavailableIf: (skillUser) => skillUser.abilities.additionalAfterActionAbilities.some((ability) => ability.name === "天の竜気上昇"),
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("ドラゴン")) {
                monster.abilities.additionalAfterActionAbilities.push({
                  name: "天の竜気上昇",
                  disableMessage: true,
                  unavailableIf: (skillUser, executingSkill, executedSkills) => {
                    const aliveMasudora = skillUser.aliveAllies.filter((member) => member.id === "masudora");
                    // 生存しているマスドラがいない または skillが実行されてない時はunavailable
                    if (aliveMasudora.length < 1 || !executingSkill) {
                      return true;
                    } else {
                      if (executingSkill.name === "涼風一陣") {
                        return false;
                      } else if (executingSkill.type === "breath") {
                        return false;
                      } else if (executingSkill.type === "martial") {
                        return Math.random() < 0.576; //0.424
                      } else {
                        return true;
                      }
                    }
                  },
                  act: async function (skillUser, executingSkill) {
                    await applyDragonPreemptiveAction(skillUser, executingSkill);
                  },
                });
              }
            }
          },
        },
      ],
      supportAbilities: {
        1: [
          {
            name: "一族の息吹",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("ドラゴン")) {
                  applyBuff(monster, { allElementalBreak: { strength: 1, duration: 4, divineDispellable: true } });
                  await sleep(150);
                }
              }
            },
          },
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "天の竜気発動",
            disableMessage: true,
            isOneTimeUse: true,
            unavailableIf: (skillUser) => !skillUser.buffs.dragonPreemptiveAction || skillUser.buffs.dragonPreemptiveAction.strength < 3,
            act: async function (skillUser) {
              const aliveDragons = skillUser.aliveAllies.filter((member) => member.race.includes("ドラゴン"));
              for (const member of aliveDragons) {
                displayMessage("天の竜気の", "効果が発動！");
                applyBuff(member, { preemptiveAction: {} });
                await sleep(150);
              }
            },
          },
        ],
      },
    },
    rusia: {
      supportAbilities: {
        1: [
          {
            name: "サンセットビーチ",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                applyBuff(monster, { fireGuard: { strength: 0.5, duration: 4 } });
                await sleep(150);
              }
              if (!hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 5)) {
                for (const monster of skillUser.enemies) {
                  applyBuff(monster, { fireGuard: { strength: 0.5, duration: 4 } });
                  await sleep(150);
                }
              }
            },
          },
        ],
      },
    },
    sinri: {
      initialAbilities: [
        {
          name: "祭の名残",
          unavailableIf: (skillUser) => skillUser.abilities.additionalAfterActionAbilities.some((ability) => ability.name === "祭の名残付与"),
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("ドラゴン")) {
                monster.abilities.additionalAfterActionAbilities.push({
                  name: "祭の名残付与",
                  disableMessage: true,
                  act: async function (skillUser, executingSkill) {
                    applyBuff(skillUser, { sinriReduction: { duration: 1, durationPolicy: "roundLimited", unDispellable: true } });
                  },
                });
              }
            }
          },
        },
      ],
      attackAbilities: {
        1: [
          {
            name: "竜衆の鎮魂",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 5),
            act: async function (skillUser) {
              for (const monster of skillUser.enemies) {
                applyBuff(monster, { reviveBlock: { name: "竜衆の鎮魂", duration: 1 } });
              }
            },
          },
        ],
      },
    },
    orochi: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "怪竜の竜鱗",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
        1: [
          {
            name: "竜衆の先鋒",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 3),
            act: function (skillUser) {
              applyBuff(skillUser, { preemptiveAction: {} });
            },
          },
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "紅蓮の炎熱",
            act: function (skillUser) {
              for (const monster of skillUser.enemies) {
                applyBuff(monster, { fireResistance: { strength: -1 } });
              }
            },
          },
        ],
      },
    },
    voruka: {
      supportAbilities: {
        1: [
          {
            name: "竜衆の防魔",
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
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 3),
            act: async function (skillUser) {
              await changeField("stonedBlock", 3);
            },
          },
        ],
      },
      deathAbilities: [
        {
          name: "最後に祝福",
          isOneTimeUse: true,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              applyBuff(monster, { continuousHealing: { strength: 275 } });
            }
          },
        },
      ],
    },
    sinryu: {
      afterActionHealAbilities: [
        {
          name: "自動MP超回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.MP * 0.15, true);
          },
        },
      ],
    },
    haruto: {
      reviveAct: async function (monster, buffName) {
        if (buffName === "竜の血に選ばれし者") {
          applyBuff(monster, { spdUp: { strength: 2 } });
        }
      },
    },
    cursedskull: {
      initialAbilities: [
        {
          name: "亡者の恨み",
          act: function (skillUser) {
            skillUser.flags.zombieProbability = 0.5;
          },
        },
      ],
    },
    world: {
      initialAbilities: [
        {
          name: "反撃ののろし",
          unavailableIf: (skillUser) => skillUser.abilities.additionalDeathAbilities.some((ability) => ability.name === "反撃ののろしダメージバフ"),
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              applyBuff(monster, { deathAbility: { keepOnDeath: true } });
              monster.abilities.additionalDeathAbilities.push({
                name: "反撃ののろしダメージバフ", // 毒供物カウントリザオカンダタ1回目は発動せず 2回目は発動 死者に付与せず亡者は自己含め付与 発動回数制限なし
                message: function (skillUser) {
                  displayMessage(`${skillUser.name} がチカラつき`, "反撃ののろし の効果が発動！");
                },
                act: async function (skillUser) {
                  for (const monster of skillUser.allies) {
                    if (!monster.flags.isDead) {
                      applyBuff(monster, { worldBuff: { keepOnDeath: true, strength: 0.05, zombieBuffable: true } });
                      await sleep(100);
                    }
                  }
                },
              });
            }
          },
        },
      ],
      deathAbilities: [
        {
          name: "反撃ののろし回復",
          isOneTimeUse: true,
          message: function (skillUser) {
            displayMessage(`${skillUser.name}が チカラつき`, "反撃ののろしがあがった！");
          },
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              applyBuff(monster, { continuousHealing: { strength: 275 } });
            }
          },
        },
      ],
    },
    nerugeru: {
      initialAbilities: [
        {
          act: function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.name !== "死を統べる者ネルゲル" && monster.skill[3] !== "プチ神のはどう" && monster.rank > 7) {
                monster.skill[3] = "供物をささげる";
              }
            }
          },
        },
      ],
      supportAbilities: {
        permanentAbilities: [
          {
            name: "死の化身",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
      },
      afterActionAbilities: [
        {
          name: "冥王の構え付与",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の特性により`, "冥王の構え が発動！");
          },
          unavailableIf: (skillUser, executingSkill, executedSkills) => !executingSkill || executingSkill.type !== "slash",
          act: async function (skillUser, executingSkill) {
            await executeSkill(skillUser, findSkillByName("冥王の構え"));
          },
        },
      ],
    },
    erugi: {
      initialAttackAbilities: [
        {
          name: "天使のしるし付与",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の特性`, "天使のしるし が発動！");
          },
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { angelMark: { keepOnDeath: true } });
            }
          },
        },
      ],
      supportAbilities: {
        permanentAbilities: [
          {
            name: "堕天の化身",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
              if (skillUser.flags.hasTransformed) {
                skillUser.skill[0] = "絶望の天舞";
              }
            },
          },
        ],
      },
    },
    ifshiba: {
      tagTransformationAct: async function (monster, buffName) {
        if (buffName === "幻獣のタッグ") {
          if (Math.random() < 0.5) {
            applyBuff(monster, { slashReflection: { strength: 1, durationPolicy: "roundLimited", duration: 1, skipReflectionEffect: true } });
          } else {
            applyBuff(monster, { spellReflection: { strength: 1, durationPolicy: "roundLimited", duration: 1, skipReflectionEffect: true } });
          }
        }
      },
      followingAbilities: {
        name: "双璧の幻獣・改",
        availableIf: (skillUser, executingSkill) => executingSkill.type !== "notskill" && (executingSkill.element === "fire" || executingSkill.element === "ice"),
        getFollowingSkillName: (executingSkill) => {
          if (executingSkill.element === "fire") return "アイスエイジ";
          if (executingSkill.element === "ice") return "地獄の火炎";
        },
      },
    },
    sosiden: {
      tagTransformationAct: async function (monster, buffName) {
        if (buffName === "伝説のタッグ3") {
          monster.skill[1] = "ひかりのたま";
          monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
          updateBattleIcons(monster);
          await sleep(150);
          applyHeal(monster, monster.defaultStatus.MP, true);
          await sleep(250);
          delete monster.buffs.lightSuperBreak;
          applyBuff(monster, { lightUltraBreak: { keepOnDeath: true } });
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
          applyBuff(monster, {
            martialReflection: {
              strength: 1.5,
              duration: 2,
              durationPolicy: "roundLimited",
              unDispellable: true,
              skipReflectionEffect: true,
              dispellableByAbnormality: true,
              dispellableBySpecificAbnormality: true,
            },
          });
          applyBuff(monster, { sosidenBarrier: { duration: 2, durationPolicy: "roundLimited", divineDispellable: true } });
          applyBuff(monster, { demonKingBarrier: { duration: 2, durationPolicy: "roundLimited", divineDispellable: true, iconSrc: "none" } });
        }
      },
    },
    arehu: {
      tagTransformationAct: async function (monster, buffName) {
        if (buffName === "伝説のタッグ1") {
          monster.skill[1] = "王女の愛";
          //monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
          //updateBattleIcons(monster);
          await sleep(150);
          applyHeal(monster, monster.defaultStatus.MP, true);
          await sleep(250);
          delete monster.buffs.fireBreak;
          delete monster.buffs.thunderSuperBreak;
          applyBuff(monster, { thunderUltraBreak: { keepOnDeath: true } });
          applyBuff(monster, { protection: { divineDispellable: true, strength: 0.7, duration: 3, iconSrc: "protectiondivineDispellablestr0.7" } });
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
        }
      },
    },
    arina: {
      tagTransformationAct: async function (monster, buffName) {
        if (buffName === "伝説のタッグ4") {
          monster.skill[1] = "ひしょうきゃく";
          monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
          updateBattleIcons(monster);
          await sleep(150);
          applyHeal(monster, monster.defaultStatus.MP, true);
          await sleep(250);
          delete monster.buffs.iceSuperBreak;
          applyBuff(monster, { iceUltraBreak: { keepOnDeath: true } });
          applyBuff(monster, { protection: { divineDispellable: true, strength: 0.5, duration: 3 } });
          applyBuff(monster, { dodgeBuff: { strength: 0.7, duration: 3 } });
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
        }
      },
    },
    babara: {
      tagTransformationAct: async function (monster, buffName) {
        if (buffName === "伝説のタッグ6") {
          monster.skill[1] = "至高の閃光";
          monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
          updateBattleIcons(monster);
          await sleep(150);
          applyHeal(monster, monster.defaultStatus.MP, true);
          await sleep(250);
          delete monster.buffs.fireSuperBreak;
          delete monster.buffs.lightSuperBreak;
          applyBuff(monster, { fireUltraBreak: { keepOnDeath: true } });
          applyBuff(monster, { protection: { divineDispellable: true, strength: 0.5, duration: 3 } });
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
        }
      },
      afterActionHealAbilities: [
        {
          name: "自動MP超回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.MP * 0.15, true);
          },
        },
      ],
    },
    zesika: {
      tagTransformationAct: async function (monster, buffName) {
        if (buffName === "伝説のタッグ8") {
          monster.skill[1] = "セクシービーム";
          monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
          updateBattleIcons(monster);
          await sleep(150);
          applyHeal(monster, monster.defaultStatus.MP, true);
          await sleep(250);
          delete monster.buffs.ioSuperBreak;
          delete monster.buffs.darkSuperBreak;
          monster.buffs.darkBreak.strength = 1;
          applyBuff(monster, { ioUltraBreak: { keepOnDeath: true } });
          applyBuff(monster, { protection: { divineDispellable: true, strength: 0.5, duration: 3 } });
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
        }
      },
    },
    aban: {
      tagTransformationAct: async function (monster, buffName) {
        if (buffName === "因縁のタッグ") {
          monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
          updateBattleIcons(monster);
          await sleep(150);
          applyHeal(monster, monster.defaultStatus.MP, true);
          await sleep(250);
          // カウント死の場合先制化
          if (fieldState.turnNum === 2) {
            monster.skill[1] = "火竜変化呪文先制";
            displayMessage("火竜変化呪文が", "【先制】に なった！");
            applyBuff(monster, { abanPreemptive: { keepOnDeath: true } });
          } else {
            monster.skill[1] = "火竜変化呪文";
          }
          delete monster.buffs.thunderBreak;
          delete monster.buffs.ioBreak;
          monster.buffs.fireBreak = { keepOnDeath: true, strength: 2, iconSrc: "fireBreakBoost" };
          delete monster.buffs.fireSuperBreak;
          applyBuff(monster, { fireUltraBreak: { keepOnDeath: true } });
          applyBuff(monster, { protection: { divineDispellable: true, strength: 0.4, duration: 3, iconSrc: "protectiondivineDispellablestr0.4" } });
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
        }
      },
      supportAbilities: {
        permanentAbilities: [
          {
            name: "赤い鱗",
            unavailableIf: (skillUser) => !skillUser.flags.abanTransformed,
            act: async function (skillUser) {
              applyHeal(skillUser, skillUser.currentStatus.HP * 0.1);
            },
          },
        ],
      },
    },
    tyoryu: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "闇の炎の化身",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
          {
            name: "闇の闘気",
            unavailableIf: (skillUser) => skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              if (!skillUser.buffs.tyoryuLevel) {
                applyBuff(skillUser, { tyoryuLevel: { unDispellable: true, strength: 1 } });
              } else {
                const newStrength = Math.min(3, skillUser.buffs.tyoryuLevel.strength + 1);
                skillUser.buffs.tyoryuLevel.strength = newStrength;
                updateMonsterBuffsDisplay(skillUser);
              }
            },
          },
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "超竜王変身",
            disableMessage: true,
            isOneTimeUse: true,
            unavailableIf: (skillUser) => skillUser.buffs.tyoryuLevel?.strength < 3 || skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              await transformTyoma(skillUser);
            },
          },
        ],
      },
    },
    tyopi: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "疾風の化身",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "黄金の秘法",
            disableMessage: true,
            isOneTimeUse: true,
            unavailableIf: (skillUser) => fieldState.turnNum < 3 || skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              await transformTyoma(skillUser);
            },
          },
        ],
      },
      afterActionAbilities: [
        {
          name: "剣聖",
          disableMessage: true,
          unavailableIf: (skillUser, executingSkill, executedSkills) => !executingSkill || executingSkill.type !== "slash" || (skillUser.flags.hasTransformed && !skillUser.flags.hasTransformedSword),
          act: async function (skillUser, executingSkill) {
            await sleep(100);
            // 変身処理
            if (fieldState.turnNum === 2 && !skillUser.flags.hasTransformed) {
              displayMessage(`${skillUser.name}は`, "覚醒した！");
              skillUser.iconSrc = `images/icons/${skillUser.id}TransformedSword.jpeg`;
              updateBattleIcons(skillUser);
              skillUser.flags.hasTransformed = true;
              skillUser.flags.hasTransformedSword = true;
              await executeRadiantWave(skillUser, false, false, true); // 封印は共通で解除
              // skill変更
              skillUser.skill[0] = "剣聖刃";
              skillUser.skill[1] = "貴公子の円舞";
              // 次ターン回復を付与
              skillUser.abilities.supportAbilities.nextTurnAbilities.push({
                disableMessage: true,
                act: async function (skillUser) {
                  applyDamage(skillUser, skillUser.defaultStatus.HP, -1);
                  await sleep(500);
                  applyDamage(skillUser, skillUser.defaultStatus.MP, -1, true);
                },
              });
              // つねにこうどうはやい
              skillUser.attribute.additionalPermanentBuffs.preemptiveAction = {};
              await sleep(400);
              // 共通バフ
              applyBuff(skillUser, { demonKingBarrier: { divineDispellable: true } });
              await sleep(150);
              applyBuff(skillUser, { nonElementalResistance: {} });
              await sleep(150);
              applyBuff(skillUser, { protection: { divineDispellable: true, strength: 0.5, duration: 3 } });
              await sleep(150);
            }
            // 反射処理
            applyBuff(skillUser, {
              slashReflection: { unDispellable: true, dispellableByAbnormality: true, strength: 1, durationPolicy: "roundLimited", duration: 1, isKanta: true, skipReflectionEffect: true },
            });
            displayMessage(`${skillUser.name}は`, "みがまえた！");
          },
        },
      ],
      afterActionHealAbilities: [
        {
          name: "自動MP大回復",
          unavailableIf: (skillUser) => !skillUser.flags.hasTransformed || skillUser.flags.hasTransformedSword,
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.MP * 0.1, true);
          },
        },
      ],
      counterAbilities: [
        {
          name: "異形の再生",
          unavailableIf: (skillUser) => !skillUser.flags.hasTransformed || skillUser.flags.hasTransformedSword,
          act: async function (skillUser, counterTarget) {
            applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2); //20%
          },
        },
      ],
    },
    vearn: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "大魔王の魔力",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
        evenTurnAbilities: [
          {
            name: "鬼眼のチカラ",
            disableMessage: true,
            unavailableIf: (skillUser) => !skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              applyHeal(skillUser, 45, true);
            },
          },
        ],
        1: [
          {
            name: "光魔の杖",
            unavailableIf: (skillUser) => skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              applyDamage(skillUser, 60, 1, true);
              applyBuff(skillUser, { manaBoost: { strength: 1.2, name: "光魔の杖" } });
              await sleep(100);
              applyBuff(skillUser, { powerCharge: { strength: 1.2, name: "光魔の杖" } });
            },
          },
        ],
        2: [
          {
            name: "光魔の杖",
            unavailableIf: (skillUser) => skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              applyDamage(skillUser, 60, 1, true);
              applyBuff(skillUser, { manaBoost: { strength: 1.2, name: "光魔の杖" } });
              await sleep(100);
              applyBuff(skillUser, { powerCharge: { strength: 1.2, name: "光魔の杖" } });
            },
          },
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "瞳化",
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
      },
      turnStartAbilities: [
        {
          name: "若さと力との融合",
          disableMessage: true,
          unavailableIf: (skillUser) => !(!skillUser.flags.hasTransformed && !skillUser.buffs.stoned && (skillUser.currentStatus.HP / skillUser.defaultStatus.HP <= 0.5 || fieldState.turnNum > 2)),
          act: async function (skillUser) {
            await transformTyoma(skillUser);
          },
        },
        {
          name: "鬼眼の解放",
          disableMessage: true,
          unavailableIf: (skillUser) => !(skillUser.flags.hasTransformed && !skillUser.buffs.stoned && !skillUser.buffs.vearnBarrier && skillUser.currentStatus.HP / skillUser.defaultStatus.HP <= 0.5),
          act: async function (monster) {
            // 2回目変身
            await sleep(200);
            monster.iconSrc = "images/icons/vearnTransformedBeast.jpeg";
            updateBattleIcons(monster);
            monster.currentStatus.MP = 0;
            updateMonsterBar(monster);
            await executeRadiantWave(monster, false, false, true); // 封印は共通で解除
            monster.skill[0] = "うちくだく";
            monster.skill[1] = "鬼眼砲";
            delete monster.attribute.additionalPermanentBuffs.slashBarrier;
            delete monster.attribute.additionalPermanentBuffs.martialBarrier;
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
      ],
    },
    dream: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            act: async function (skillUser) {
              applyHeal(skillUser, 45, true);
            },
          },
        ],
      },
      afterActionAbilities: [
        {
          name: "魔神のいげん",
          unavailableIf: (skillUser, executingSkill, executedSkills) => !skillUser.flags.thisTurn.applyDreamEvasion,
          act: async function (skillUser, executingSkill) {
            delete skillUser.flags.thisTurn.applyDreamEvasion;
            applyBuff(skillUser, { spdUp: { strength: 1 } });
            skillUser.abilities.supportAbilities.nextTurnAbilities.push({
              name: "魔神のいげん",
              act: async function (skillUser) {
                applyBuff(skillUser, {
                  powerCharge: { strength: 1.1 },
                  slashEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
                  spellEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
                  breathEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true },
                });
              },
            });
          },
        },
      ],
    },
    tyodream: {
      initialAbilities: [
        {
          name: "悪夢の覚醒累計ダメージカウンター付与",
          act: function (skillUser) {
            skillUser.flags.damageDealt = 0;
          },
        },
      ],
      supportAbilities: {
        permanentAbilities: [
          {
            name: "無常の衣",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
        evenTurnAbilities: [
          {
            act: async function (skillUser) {
              applyHeal(skillUser, 45, true);
            },
          },
        ],
      },
      afterActionAbilities: [
        {
          name: "悪夢の覚醒",
          disableMessage: true,
          unavailableIf: (skillUser, executingSkill, executedSkills) => !executingSkill || skillUser.flags.hasTransformed || !skillUser.flags.hasOwnProperty("damageDealt"),
          act: async function (skillUser, executingSkill) {
            await sleep(200);
            displayMessage(`${skillUser.name}は`, `累計${skillUser.flags.damageDealt}ダメージを与えた！`);
            if (skillUser.flags.damageDealt >= 3000) {
              await sleep(200);
              displayMessage(`${skillUser.name}は`, "覚醒した！");
              await transformTyoma(skillUser);
            }
          },
        },
      ],
      counterAbilities: [
        {
          name: "無に帰すチカラ",
          unavailableIf: (skillUser, receivedSkill) => !receivedSkill.some((skillInfo) => ["slash", "spell", "breath"].includes(skillInfo.type)),
          act: async function (skillUser, counterTarget, receivedSkill) {
            if (receivedSkill.some((skillInfo) => skillInfo.type === "slash")) {
              applyBuff(skillUser, { slashEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true } });
              await sleep(100);
            }
            if (receivedSkill.some((skillInfo) => skillInfo.type === "spell")) {
              applyBuff(skillUser, { spellEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true } });
              await sleep(100);
            }
            if (receivedSkill.some((skillInfo) => skillInfo.type === "breath")) {
              applyBuff(skillUser, { breathEvasion: { duration: 1, durationPolicy: "roundLimited", divineDispellable: true } });
              await sleep(100);
            }
          },
        },
      ],
    },
    majesu: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            act: async function (skillUser) {
              applyHeal(skillUser, 45, true);
            },
          },
        ],
      },
    },
    newMajesu: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            act: async function (skillUser) {
              applyHeal(skillUser, 45, true);
            },
          },
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "魂喰らい",
            isOneTimeUse: true,
            unavailableIf: (skillUser) => skillUser.buffs.stoned || skillUser.currentStatus.HP / skillUser.defaultStatus.HP > 0.25,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
              await executeSkill(skillUser, findSkillByName("魂喰らい"), null, true, true); // 状態異常check無視 封じcheck無視
            },
          },
        ],
      },
    },
    dark: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "闇の増幅",
            act: async function (skillUser) {
              const newStrength = Math.min(0.2 * fieldState.turnNum, 0.6);
              applyBuff(skillUser, { darkBuff: { keepOnDeath: true, strength: newStrength } });
            },
          },
        ],
      },
    },
    shamu: {
      afterActionHealAbilities: [
        {
          name: "自動MP回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.MP * 0.05, true);
          },
        },
      ],
    },
    asahaka: {
      initialAttackAbilities: [
        {
          name: "いきなり冥界の霧",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の特性により`, "冥界の霧 が発動！");
          },
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              applyBuff(monster, { healBlock: {} });
              await sleep(150);
            }
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { healBlock: {} });
              await sleep(150);
            }
          },
        },
      ],
      supportAbilities: {
        1: [
          {
            name: "魔族の痕跡風の使い手付与",
            disableMessage: true,
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                applyBuff(monster, { windBreak: { divineDispellable: true, durationPolicy: "roundLimited", duration: 2, strength: 1, iconSrc: "windBreakBoost" } }); //本来は2R行動後に解除
                displayMessage(`${monster.name}は`, "風の使い手状態になった！");
                await sleep(150);
              }
            },
          },
          {
            name: "サイコ・ワールド",
            message: function (skillUser) {
              displayMessage(`${skillUser.name}の特性`, "サイコ・ワールド が発動！");
            },
            act: async function (skillUser) {
              await changeField("psychoField", 1);
            },
          },
        ],
        2: [
          {
            name: "サイコ・ワールド",
            message: function (skillUser) {
              displayMessage(`${skillUser.name}の特性`, "サイコ・ワールド が発動！");
            },
            act: async function (skillUser) {
              await changeField("psychoField", 1);
            },
          },
        ],
      },
    },
    goashin: {
      supportAbilities: {
        1: [
          {
            name: "竜王の痕跡炎の使い手付与",
            disableMessage: true,
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                applyBuff(monster, { fireBreak: { divineDispellable: true, durationPolicy: "roundLimited", duration: 2, strength: 1, iconSrc: "fireBreakBoost" } }); //本来は2R行動後に解除
                displayMessage(`${monster.name}は`, "炎の使い手状態になった！");
                await sleep(150);
              }
            },
          },
        ],
      },
      reviveAct: async function (monster, buffName) {
        if (buffName === "破壊衝動") {
          monster.flags.revivedByDestructiveImpulse = true;
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
          if (Math.random() < 0.72) {
            applyBuff(monster, { autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1, act: "破壊衝動" } });
          }
        }
      },
    },
    kibunga: {
      supportAbilities: {
        1: [
          {
            name: "大魔王の痕跡氷の使い手付与",
            disableMessage: true,
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                applyBuff(monster, { iceBreak: { divineDispellable: true, durationPolicy: "roundLimited", duration: 2, strength: 1 } }); //本来は2R行動後に解除
                displayMessage(`${monster.name}は`, "氷の使い手状態になった！");
                await sleep(150);
              }
            },
          },
        ],
      },
    },
    snogu: {
      deathAbilities: [
        {
          name: "最後の息吹",
          isOneTimeUse: true,
          act: async function (skillUser) {
            const randomAlly = getRandomLivingPartyMember(skillUser);
            if (randomAlly) {
              applyBuff(randomAlly, { baiki: { strength: 1 } });
              await sleep(150);
              applyBuff(randomAlly, { defUp: { strength: 1 } });
              await sleep(150);
              applyBuff(randomAlly, { spdUp: { strength: 1 } });
              await sleep(150);
              applyBuff(randomAlly, { intUp: { strength: 1 } });
              await sleep(150);
            }
          },
        },
      ],
    },
    kids: {
      afterActionHealAbilities: [
        {
          name: "自動HP大回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.HP * 0.15);
          },
        },
      ],
    },
    skull: {
      initialAbilities: [
        {
          name: "亡者の執念",
          act: function (skillUser) {
            skillUser.flags.zombieProbability = 1;
          },
        },
      ],
    },
    omudo: {
      supportAbilities: {
        2: [
          {
            message: function (skillUser) {
              displayMessage(`${skillUser.name}の`, "まわりの時間が巻き戻る！");
            },
            act: function (skillUser) {
              applyDamage(skillUser, skillUser.defaultStatus.HP, -1);
            },
          },
        ],
        permanentAbilities: [
          {
            name: "遡る時",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
        evenTurnAbilities: [
          {
            name: "偶数ラウンドリバース",
            message: function (skillUser) {
              displayMessage(`${skillUser.name}の特性により`, "リバースが 発動！");
            },
            act: async function (skillUser) {
              await changeField("isReverse", 1);
            },
          },
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "オムド変身",
            disableMessage: true,
            isOneTimeUse: true,
            unavailableIf: (skillUser) => !skillUser.flags.willTransformOmudo || skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              delete skillUser.flags.willTransformOmudo;
              await transformTyoma(skillUser);
            },
          },
        ],
      },
    },
    rapu: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "混沌の化身",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
        evenTurnAbilities: [
          {
            act: async function (skillUser) {
              applyHeal(skillUser, 45, true);
            },
          },
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "ラプ変身",
            disableMessage: true,
            unavailableIf: (skillUser) => {
              // turnNum管理で、直前ターンに支配対象が完全死亡してflagが付与された場合のみ変身する
              if (!skillUser.flags.hasTransformed && skillUser.flags.rapuTransformTurn === fieldState.turnNum) {
                // handleDeath内で支配所持者が完全死亡・亡者化(リザオやタッグ以外)した場合、すべての敵ラプに次ターン数を格納したrapuTransformTurn付与
                // 未変身かつターン数が正確な場合に変身
                return false;
              } else {
                return true;
              }
            },
            act: async function (skillUser) {
              await transformTyoma(skillUser);
            },
          },
          {
            name: "暗黒神の支配",
            act: async function (skillUser) {
              // 一応既存のflagをすべて削除
              for (const party of parties) {
                for (const monster of party) {
                  delete monster.flags.rapuFlag;
                }
              }
              // デバフ付与: 自動解除  flag付与: 判定される次ターンを格納
              const aliveEnemies = skillUser.enemies.filter((member) => !member.flags.isDead);
              const newTarget = aliveEnemies[Math.floor(Math.random() * aliveEnemies.length)];
              if (newTarget) {
                applyBuff(newTarget, { controlOfRapu: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1 } });
                newTarget.flags.rapuFlag = fieldState.turnNum + 1;
              }
            },
          },
        ],
      },
    },
    orugo: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "偽りの化身",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
      },
      attackAbilities: {
        abilitiesFromTurn2: [
          {
            name: "オルゴ変身第2形態",
            disableMessage: true,
            isOneTimeUse: true,
            unavailableIf: (skillUser) => skillUser.buffs.stoned || skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              await transformTyoma(skillUser);
            },
          },
        ],
      },
      zombifyAct: async function (monster, zombifyActName) {
        if (zombifyActName === "不滅の美") {
          monster.iconSrc = "images/icons/orugoZombified.jpeg";
          updateBattleIcons(monster);
          displayMessage("＊「ぐははははっ！", "  おうじょうぎわの悪い やつらめ！");
          monster.flags.orugoDeleteUnbreakableAttack = true;
          await sleep(150);
          applyDamage(monster, monster.defaultStatus.MP, -1, true); //MP
        }
      },
      reviveNextTurnAct: async function (monster, reviveNextTurnActName) {
        if (reviveNextTurnActName === "怨嗟のうめき") {
          monster.skill[0] = "溶熱の儀式";
          delete monster.flags.zombieProbability;
          delete monster.flags.isUnAscensionable;
          delete monster.flags.zombifyActName;
          monster.iconSrc = "images/icons/orugoRevived.jpeg";
          updateBattleIcons(monster);
          displayMessage("＊「グゲゴゴゴゴゴ……。", "  許さぬ… 許さぬぞ……。");
          applyBuff(monster, { reviveBlock: { unDispellableByRadiantWave: true } });
          await sleep(150);
          applyDamage(monster, monster.defaultStatus.MP, -1, true); //MP
          applyBuff(monster, { countDown: { unDispellableByRadiantWave: true, count: 1, wait1Turn: true } });
        }
      },
    },
    esta: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            act: async function (skillUser) {
              applyHeal(skillUser, skillUser.defaultStatus.HP * 0.4);
              await sleep(400);
              applyHeal(skillUser, 45, true);
            },
          },
        ],
      },
    },
    nadoraga: {
      afterActionAbilities: [
        {
          name: "領界召喚",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の特性`, "領界召喚 が発動！");
          },
          unavailableIf: (skillUser, executingSkill, executedSkills) => !executingSkill || !executingSkill.domainElement,
          act: async function (skillUser, executingSkill) {
            await sleep(200);
            const buffToApply = {};
            buffToApply[executingSkill.domainElement] = { keepOnDeath: true };
            for (const monster of skillUser.allies) {
              delete monster.buffs.iceDomain;
              delete monster.buffs.thunderDomain;
              delete monster.buffs.darkDomain;
              delete monster.buffs.fireDomain;
              applyBuff(monster, buffToApply);
              await sleep(100);
            }
          },
        },
      ],
    },
    daguja: {
      initialAbilities: [
        {
          name: "亡者の怨嗟",
          act: function (skillUser) {
            skillUser.flags.zombieProbability = 1;
          },
        },
      ],
    },
    zoma: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "偶数ラウンドMP大回復",
            disableMessage: true,
            act: async function (skillUser) {
              applyHeal(skillUser, 60, true);
            },
          },
        ],
      },
      attackAbilities: {
        evenTurnAbilities: [
          {
            name: "偶数ラウンド真いてつくはどう",
            unavailableIf: (skillUser) => !skillUser.gear || skillUser.gear.name !== "ゾーマのローブ",
            message: function (skillUser) {
              displayMessage("そうびの特性により", "真・いてつくはどう が発動！");
            },
            act: async function (skillUser) {
              await executeSkill(skillUser, findSkillByName("真・いてつくはどう"), null, true, true); // 状態異常check無視 封じcheck無視
            },
          },
        ],
      },
    },
    paradhi: {
      initialAbilities: [
        {
          name: "聖騎士のよろい",
          unavailableIf: (skillUser) => hasEnoughMonstersOfType(skillUser.allies, "ドラゴン", 2),
          act: async function (skillUser) {
            applyBuff(skillUser, { defUp: { strength: 1 } });
          },
        },
      ],
      followingAbilities: {
        name: "斬撃で魔神斬り",
        availableIf: (skillUser, executingSkill) => isDamageExistingSkill(executingSkill) && executingSkill.type === "slash",
        getFollowingSkillName: (executingSkill) => {
          return "魔神斬り";
        },
      },
    },
    hyadonisu: {
      counterAbilities: [
        {
          name: "氷晶の加護",
          act: async function (skillUser, counterTarget) {
            applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
            await sleep(300);
            await executeRadiantWave(skillUser);
          },
        },
      ],
    },
    yoiyami: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "毎回マインドバリア",
            message: function (skillUser) {
              displayMessage(`${skillUser.name}の特性により`, "マインドバリア が発動！");
            },
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                applyBuff(monster, { mindBarrier: { duration: 4 } });
              }
            },
          },
        ],
      },
      deathAbilities: [
        {
          name: "封印の光",
          isOneTimeUse: true,
          unavailableIf: (skillUser) => !skillUser.flags.perpetrator,
          act: async function (skillUser) {
            const skillTarget = skillUser.flags.perpetrator;
            await executeWave(skillTarget, true, true);
            applyBuff(skillTarget, { statusLock: {} });
          },
        },
      ],
    },
    dhuran: {
      supportAbilities: {
        1: [
          {
            name: "強者のいげん",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("悪魔")) {
                  applyBuff(monster, { martialBarrier: { strength: 1 }, slashBarrier: { strength: 1 } });
                } else {
                  displayMiss(monster);
                }
              }
            },
          },
        ],
      },
    },
    tanisu: {
      supportAbilities: {
        1: [
          {
            name: "一族のいかり",
            unavailableIf: (skillUser) => skillUser.abilities.additionalDeathAbilities.some((ability) => ability.name === "一族のいかり"),
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("悪魔")) {
                  applyBuff(monster, { deathAbility: { keepOnDeath: true } });
                  monster.abilities.additionalDeathAbilities.push({
                    name: "一族のいかり",
                    message: function (skillUser) {
                      displayMessage(`${skillUser.name} がチカラつき`, "一族のいかり の効果が発動！");
                    },
                    ignoreSkipDeathAbilityFlag: true, //毒 反射 供物でも実行
                    act: async function (skillUser) {
                      for (const monster of skillUser.allies) {
                        if (!monster.flags.isDead && monster.race.includes("悪魔")) {
                          applyBuff(monster, { baiki: { strength: 1 } });
                          await sleep(150);
                          applyBuff(monster, { defUp: { strength: 1 } });
                          await sleep(150);
                          applyBuff(monster, { spdUp: { strength: 1 } });
                          await sleep(150);
                          applyBuff(monster, { intUp: { strength: 1 } });
                          await sleep(150);
                        }
                      }
                    },
                  });
                } else {
                  displayMiss(skillUser);
                }
              }
            },
          },
        ],
      },
      attackAbilities: {
        1: [
          {
            name: "禁忌の封印",
            message: function (skillUser) {
              displayMessage("特性により", "禁忌の封印 が発動！");
            },
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("悪魔")) {
                  // damageには自動的に、spdMultiplierには+0.5  tabooSeal所持時は0.5を引いて無効化
                  applyBuff(monster, { tabooSeal: { keepOnDeath: true, strength: -0.5 }, internalSpdUp: { keepOnDeath: true, strength: 0.5 } });
                } else {
                  displayMiss(skillUser);
                }
              }
            },
          },
        ],
      },
      afterActionAbilities: [
        {
          name: "魔の心臓",
          isOneTimeUse: true,
          unavailableIf: (skillUser, executingSkill, executedSkills) => !executingSkill || executingSkill.type !== "martial",
          act: async function (skillUser, executingSkill, executedSkills) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("悪魔")) {
                applyBuff(monster, { autoRevive: { keepOnDeath: true, strength: 0.5 } });
              } else {
                displayMiss(skillUser);
              }
            }
          },
        },
      ],
      afterActionHealAbilities: [
        {
          name: "超回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
          },
        },
      ],
    },
    rogos: {
      initialAbilities: [
        {
          name: "偽神の威光付与",
          unavailableIf: (skillUser) => skillUser.abilities.supportAbilities.additionalPermanentAbilities.some((ability) => ability.name === "偽神の威光実行"),
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("悪魔")) {
                applyBuff(monster, { autoRadiantWave: { durationPolicy: "roundLimited", duration: 3 } });
                monster.abilities.supportAbilities.additionalPermanentAbilities.push({
                  name: "偽神の威光実行",
                  message: function (skillUser) {
                    displayMessage("偽神の威光の", "効果が発動！");
                  },
                  unavailableIf: (skillUser, executingSkill, executedSkills) => !skillUser.buffs.hasOwnProperty("autoRadiantWave"),
                  act: async function (skillUser) {
                    await executeRadiantWave(skillUser);
                  },
                });
              }
            }
          },
        },
      ],
      supportAbilities: {
        permanentAbilities: [
          {
            name: "奈落の衣",
            act: async function (skillUser) {
              if (hasAbnormality(skillUser)) {
                displayMiss(skillUser);
              } else {
                applyBuff(skillUser, { protection: { divineDispellable: true, strength: 0.5, durationPolicy: "roundLimited", duration: 1 } });
              }
            },
          },
        ],
      },
    },
    magesu: {
      supportAbilities: {
        1: [
          {
            name: "道化の舞踏",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("悪魔")) {
                  applyBuff(monster, { lightResistance: { strength: 1 } });
                } else {
                  displayMiss(monster);
                }
              }
              for (const monster of skillUser.allies) {
                if (monster.race.includes("悪魔")) {
                  applyBuff(monster, { dodgeBuff: { strength: 0.5 } });
                } else {
                  displayMiss(monster);
                }
              }
              for (const monster of skillUser.allies) {
                if (monster.race.includes("悪魔")) {
                  applyBuff(monster, { intUp: { strength: 1 } });
                } else {
                  displayMiss(monster);
                }
              }
            },
          },
          {
            name: "デビルバーハ",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("悪魔")) {
                  applyBuff(monster, { breathBarrier: { strength: 2 } });
                } else {
                  displayMiss(monster);
                }
              }
            },
          },
        ],
      },
      deathAbilities: [
        {
          name: "道化のさいご",
          isOneTimeUse: true,
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { spellBarrier: { strength: -1, probability: 0.55 } });
            }
          },
        },
      ],
    },
    tseru: {
      supportAbilities: {
        1: [
          {
            name: "魔女のベール",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("悪魔")) {
                  applyBuff(monster, { slashBarrier: { strength: 1 }, paralyzeBarrier: { duration: 3 } });
                } else {
                  displayMiss(monster);
                }
              }
            },
          },
        ],
      },
      followingAbilities: {
        name: "悪魔衆の踊り",
        availableIf: (skillUser, executingSkill) => isDamageExistingSkill(executingSkill) && executingSkill.type === "dance" && hasEnoughMonstersOfType(skillUser.allies, "悪魔", 4),
        getFollowingSkillName: (executingSkill) => {
          return "ディバインフェザー";
        },
      },
    },
    mudo: {
      counterAbilities: [
        {
          name: "ねむりボディ",
          act: async function (skillUser, counterTarget) {
            applyBuff(counterTarget, { asleep: { probability: 0.562 } }, skillUser);
          },
        },
      ],
    },
    jaha: {
      reviveAct: async function (monster, buffName) {
        if (buffName === "復讐の闘志") {
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
          if (Math.random() < 0.72) {
            applyBuff(monster, { autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1, act: "復讐の闘志" } });
          }
        }
      },
    },
    iburu: {
      initialAbilities: [
        {
          name: "悪夢の再生",
          disableMessage: true,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("悪魔") && !monster.abilities.reviveAct) {
                applyBuff(monster, { autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 0.5, act: "悪夢の再生" } });
                monster.abilities.reviveAct = async function (monster, buffName) {
                  if (buffName === "悪夢の再生") {
                    applyBuff(monster, { iburuSpdUp: { strength: 0.5 } });
                  }
                };
              }
            }
          },
        },
      ],
    },
    iburuNew: {
      initialAbilities: [
        {
          name: "悪夢の再生",
          disableMessage: true,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("悪魔") && !monster.abilities.reviveAct) {
                applyBuff(monster, { autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 0.5, act: "悪夢の再生" } });
                monster.abilities.reviveAct = async function (monster, buffName) {
                  if (buffName === "悪夢の再生") {
                    applyBuff(monster, { iburuSpdUp: { strength: 0.5 } });
                  }
                };
              }
            }
          },
        },
        {
          name: "いきなり悪魔系にマインドバリア",
          disableMessage: true,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("悪魔")) {
                applyBuff(monster, { mindBarrier: { duration: 3 } });
              }
            }
          },
        },
      ],
      followingAbilities: {
        name: "悪魔衆の誘い",
        availableIf: (skillUser, executingSkill) => !executingSkill.order && executingSkill.type === "martial" && hasEnoughMonstersOfType(skillUser.allies, "悪魔", 5),
        getFollowingSkillName: (executingSkill) => {
          return "イブールの誘い";
        },
      },
    },
    raio: {
      deathAbilities: [
        {
          name: "ラストハザード",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の`, "ラストハザード！");
          },
          isOneTimeUse: true,
          act: async function (skillUser) {
            for (const tempTarget of skillUser.enemies) {
              let skillTarget = tempTarget;
              if (skillTarget.flags.hasSubstitute) {
                skillTarget = parties.flat().find((monster) => monster.monsterId === skillTarget.flags.hasSubstitute.targetMonsterId);
              }
              applyBuff(skillTarget, { maso: { maxDepth: 3 } });
              await sleep(100);
            }
          },
        },
      ],
    },
    cursedgreatwalrus: {
      deathAbilities: [
        {
          name: "ラストハザード",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の`, "ラストハザード！");
          },
          isOneTimeUse: true,
          act: async function (skillUser) {
            for (const tempTarget of skillUser.enemies) {
              let skillTarget = tempTarget;
              if (skillTarget.flags.hasSubstitute) {
                skillTarget = parties.flat().find((monster) => monster.monsterId === skillTarget.flags.hasSubstitute.targetMonsterId);
              }
              applyBuff(skillTarget, { maso: { maxDepth: 3 } });
              await sleep(100);
            }
          },
        },
      ],
    },
    munbaba: {
      reviveAct: async function (monster, buffName) {
        if (buffName === "神授のチカラ") {
          applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spellBarrier: { strength: 1 } });
          if (Math.random() < 0.72) {
            applyBuff(monster, { autoRevive: { keepOnDeath: true, divineDispellable: true, strength: 1, act: "神授のチカラ" } });
          }
        }
      },
      counterAbilities: [
        {
          name: "はんげきのゆきだま",
          act: async function (skillUser, counterTarget) {
            await executeSkill(skillUser, findSkillByName("はんげきのゆきだま1発目"), counterTarget, true, false); // 状態異常check無視
          },
        },
      ],
    },
    ketosu: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "おおぞらの加護",
            act: async function (skillUser) {
              applyHeal(skillUser, skillUser.defaultStatus.MP, true);
            },
          },
        ],
        4: [
          {
            name: "光の覚醒",
            act: async function (skillUser) {
              applyBuff(skillUser, { internalDefUp: { keepOnDeath: true, strength: 2 } });
              await sleep(100);
              applyBuff(skillUser, { lightBreak: { keepOnDeath: true, strength: 1, iconSrc: "lightBreakBoost" } });
            },
          },
        ],
      },
    },
    rubis: {
      initialAbilities: [
        {
          name: "光の痕跡",
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              applyBuff(monster, { lightBreak: { divineDispellable: true, durationPolicy: "roundLimited", duration: 2, strength: 1, iconSrc: "lightBreakBoost" } }); //本来は2R行動後に解除
            }
          },
        },
        {
          name: "せいなるまもり",
          unavailableIf: (skillUser) => countRubisTarget(skillUser.allies) < 3,
          act: async function (skillUser) {
            const buff =
              countRubisTarget(skillUser.allies) > 4
                ? { protection: { strength: 0.3, duration: 100000, noCrimsonMist: true }, isUnbreakable: { keepOnDeath: true, name: "くじけぬ心" } }
                : { protection: { strength: 0.3, duration: 100000, noCrimsonMist: true } };
            for (const monster of skillUser.allies) {
              if (isRubisTarget(monster)) {
                applyBuff(monster, buff);
              }
            }
          },
        },
      ],
      supportAbilities: {
        permanentAbilities: [
          {
            name: "ルビスの加護",
            act: async function (skillUser) {
              const aliveAllies = skillUser.aliveAllies;
              if (aliveAllies.length > 0) {
                const times = countRubisTarget(skillUser.allies) > 4 ? 3 : 1;
                for (let i = 0; i < times; i++) {
                  const randomTarget = aliveAllies[Math.floor(Math.random() * aliveAllies.length)];
                  applyBuff(randomTarget, { powerCharge: { strength: 1.3 }, manaBoost: { strength: 1.3 } });
                  await sleep(100);
                }
              }
            },
          },
        ],
      },
      afterActionHealAbilities: [
        {
          name: "自動MP超回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.MP * 0.15, true);
          },
        },
      ],
    },
    omega: {
      attackAbilities: {
        permanentAbilities: [
          {
            name: "古代兵器",
            unavailableIf: (skillUser) => fieldState.turnNum < 3 || Math.random() < 0.34,
            act: async function (skillUser) {
              await executeSkill(skillUser, findSkillByName("はどうほう"), null, true, false); // 状態異常check無視 封じcheck有効
            },
          },
        ],
      },
    },
    ankoku: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "毎回リビルド",
            act: async function (skillUser) {
              applyHeal(skillUser, skillUser.defaultStatus.HP * 0.5);
              await sleep(100);
              applyBuff(skillUser, { defUp: { strength: 2, probability: 0.5 } });
            },
          },
          {
            name: "ビルドアーマー",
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
        ],
        evenTurnAbilities: [
          {
            name: "防魔の鼓動",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                applyBuff(monster, { spellBarrier: { strength: 1 } });
                await sleep(100);
              }
            },
          },
        ],
        3: [
          {
            disableMessage: true,
            act: async function (skillUser) {
              for (let i = 0; i < skillUser.skill.length; i++) {
                if (skillUser.skill[i] === "暗黒しょうへき") {
                  skillUser.skill[i] = "グランドショット";
                }
              }
            },
          },
        ],
      },
    },
    natsukusha: {
      afterActionHealAbilities: [
        {
          name: "自動MP回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.MP * 0.05, true);
          },
        },
      ],
    },
    rizu: {
      initialAbilities: [
        {
          name: "悪魔衆の氷雪",
          act: async function (skillUser) {
            if (hasEnoughMonstersOfType(skillUser.allies, "悪魔", 4)) {
              applyBuff(skillUser, { iceBreak: { keepOnDeath: true, strength: 1 }, rizuIceBuff: { duration: 3 } });
            }
          },
        },
      ],
      afterActionHealAbilities: [
        {
          name: "自動MP大回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.MP * 0.1, true);
          },
        },
      ],
    },
    bigface: {
      afterActionHealAbilities: [
        {
          name: "自動HP回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.HP * 0.05);
          },
        },
      ],
    },
    azu: {
      initialAbilities: [
        {
          name: "獣衆の進撃",
          unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "魔獣", 5),
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("魔獣") && !monster.buffs.aiExtraAttacks) {
                applyBuff(monster, { aiExtraAttacks: { keepOnDeath: true, strength: 1 } });
              }
            }
          },
        },
      ],
      supportAbilities: {
        permanentAbilities: [
          {
            name: "一族の爪牙",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("魔獣")) {
                  applyBuff(monster, { speedBasedAttack: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1 } });
                  await sleep(150);
                } else {
                  displayMiss(monster);
                }
              }
            },
          },
        ],
      },
    },
    gorago: {
      initialAbilities: [
        {
          name: "一族のほこり",
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("魔獣")) {
                applyBuff(monster, { goragoAtk: { strength: 0.15 } });
                applyBuff(monster, { goragoSpd: { strength: 0.15 } });
              }
            }
          },
        },
      ],
      supportAbilities: {
        1: [
          {
            name: "孤高の獣",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.monsterId === skillUser.monsterId) {
                  continue;
                } else if (monster.race.includes("魔獣") && !monster.abilities.additionalDeathAbilities.some((ability) => ability.name === "孤高の獣発動")) {
                  applyBuff(monster, { deathAbility: { keepOnDeath: true } });
                  monster.abilities.additionalDeathAbilities.push({
                    name: "孤高の獣発動",
                    isOneTimeUse: true,
                    ignoreSkipDeathAbilityFlag: true, //毒 反射 供物でも実行
                    message: function (skillUser) {
                      displayMessage(`${skillUser.name} がチカラつき`, "孤高の獣 の効果が発動！");
                    },
                    unavailableIf: (skillUser) => skillUser.allies.find((monster) => monster.name === "ヘルゴラゴ" && !monster.flags.isDead && !monster.flags.isZombie) === undefined,
                    act: async function (skillUser) {
                      const targetMonsters = skillUser.allies.filter((monster) => monster.name === "ヘルゴラゴ" && !monster.flags.isDead && !monster.flags.isZombie);
                      for (const helgorago of targetMonsters) {
                        if (!helgorago.buffs.powerCharge) {
                          applyBuff(helgorago, { powerCharge: { strength: 1.5 } });
                        } else {
                          const newStrength = Math.min(helgorago.buffs.powerCharge.strength + 0.5, 3);
                          applyBuff(helgorago, { powerCharge: { strength: newStrength } });
                        }
                      }
                    },
                  });
                } else {
                  displayMiss(skillUser);
                }
              }
            },
          },
        ],
        permanentAbilities: [
          {
            name: "孤高の獣光の洗礼部分",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
      },
    },
    tenkai: {
      initialAbilities: [
        {
          name: "獣衆の保護踊り",
          disableMessage: true,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("魔獣")) {
                monster.attribute.additionalPermanentBuffs.danceEvasion = { unDispellable: true, duration: 0 };
              }
            }
          },
        },
      ],
      supportAbilities: {
        1: [
          {
            name: "獣衆の速攻・天",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "魔獣", 5),
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("魔獣")) {
                  applyBuff(monster, { spdUp: { keepOnDeath: true, strength: 1 } });
                  await sleep(150);
                }
              }
            },
          },
        ],
      },
    },
    reopa: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "自然治癒",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
        evenTurnAbilities: [
          {
            name: "群れのチカラ",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "魔獣", 4),
            act: function (skillUser) {
              applyBuff(skillUser, { alwaysCrit: { unDispellable: true, durationPolicy: "roundLimited", duration: 1 } });
            },
          },
        ],
      },
    },
    nijiku: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "七色の魔力",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
        1: [
          {
            name: "獣衆の速攻",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "魔獣", 5),
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("魔獣")) {
                  applyBuff(monster, { spdUp: { strength: 1 } });
                }
              }
            },
          },
          {
            name: "虹のベール",
            act: async function (skillUser) {
              applyBuff(skillUser, { spdUp: { strength: 1 } });
              for (const monster of skillUser.allies) {
                applyBuff(monster, { confusionBarrier: { duration: 3 } });
                await sleep(150);
              }
            },
          },
        ],
      },
      afterActionHealAbilities: [
        {
          name: "七色の魔力",
          act: async function (skillUser) {
            applyHeal(skillUser, 100, true);
          },
        },
      ],
    },
    antbear: {
      followingAbilities: {
        name: "体技攻撃でなめまわし",
        availableIf: (skillUser, executingSkill) => isDamageExistingSkill(executingSkill) && executingSkill.type === "martial",
        getFollowingSkillName: (executingSkill) => {
          return "なめまわし";
        },
      },
    },
    goddess: {
      initialAbilities: [
        {
          name: "スラ・ライトメタルガード",
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("スライム")) {
                applyBuff(monster, { goddessLightMetal: { keepOnDeath: true, strength: 0.75 }, mpCostMultiplier: { strength: 1.2, keepOnDeath: true } });
              }
            }
          },
        },
      ],
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "あふれる光",
            act: async function (skillUser) {
              applyHeal(skillUser, 45, true);
            },
          },
        ],
        permanentAbilities: [
          {
            name: "一族のきずな",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("スライム")) {
                  applyBuff(monster, { goddessDefUp: { strength: 0.4 } });
                  await sleep(150);
                  applyBuff(monster, { continuousMPHealing: { strength: 0.2, durationPolicy: "roundLimited", duration: 3 } });
                }
              }
            },
          },
        ],
      },
    },
    surahero: {
      supportAbilities: {
        1: [
          {
            name: "スライムの守り手",
            act: async function (skillUser) {
              if (hasEnoughMonstersOfType(skillUser.allies, "スライム", 5)) {
                for (const monster of skillUser.allies) {
                  applyBuff(monster, { defUp: { strength: 1 } });
                  await sleep(150);
                  applyBuff(monster, { martialBarrier: { strength: 1 } });
                  await sleep(150);
                }
              } else {
                for (const monster of skillUser.allies) {
                  applyBuff(monster, { defUp: { strength: 1 } });
                  await sleep(150);
                }
              }
            },
          },
          {
            name: "孤高の使命",
            unavailableIf: (skillUser) => hasEnoughMonstersOfType(skillUser.allies, "スライム", 3),
            act: async function (skillUser) {
              applyBuff(skillUser, { goddessDefUp: { strength: 0.2, iconSrc: "heroDefUp" } });
            },
          },
        ],
      },
    },
    suragirl: {
      initialAbilities: [
        {
          name: "スライダーヒール",
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("スライム")) {
                applyBuff(monster, { continuousHealing: { strength: 275 } });
              }
            }
          },
        },
      ],
      supportAbilities: {
        permanentAbilities: [
          {
            name: "オートリペア",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
      },
    },
    surabura: {
      initialAbilities: [
        {
          name: "空の要塞",
          act: async function (skillUser) {
            if (hasEnoughMonstersOfType(skillUser.allies, "スライム", 3)) {
              applyBuff(skillUser, { spellReflection: { strength: 1, duration: 3, unDispellable: true, durationPolicy: "roundLimited" } });
            }
          },
        },
      ],
      supportAbilities: {
        1: [
          {
            name: "スライムのとばり",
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
        ],
        3: [
          {
            name: "ハイパーチャージ",
            act: async function (skillUser) {
              applyHeal(skillUser, skillUser.defaultStatus.MP, true);
            },
          },
        ],
      },
    },
    haguki: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "あふれる光",
            act: async function (skillUser) {
              applyHeal(skillUser, 45, true);
            },
          },
          {
            name: "一族のいしん",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("スライム")) {
                  applyBuff(monster, { powerCharge: { strength: 1.2 } });
                  await sleep(150);
                  applyBuff(monster, { manaBoost: { strength: 1.2 } });
                  await sleep(150);
                  applyBuff(monster, { baiki: { strength: 1 } });
                  await sleep(150);
                  applyBuff(monster, { defUp: { strength: 1 } });
                  await sleep(150);
                  applyBuff(monster, { intUp: { strength: 1 } });
                  await sleep(150);
                }
              }
            },
          },
        ],
        permanentAbilities: [
          {
            name: "ロイヤルのかがやき",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "スライム", 5),
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                applyBuff(monster, { confusionBarrier: { duration: 4 } });
                await sleep(150);
                applyBuff(monster, { mindBarrier: { duration: 4 } });
                await sleep(150);
              }
            },
          },
        ],
      },
      afterActionAbilities: [
        {
          name: "王のつとめ",
          unavailableIf: (skillUser, executingSkill, executedSkills) => !executingSkill || executingSkill.type !== "spell" || !hasEnoughMonstersOfType(skillUser.allies, "スライム", 5),
          act: async function (skillUser, executingSkill, executedSkills) {
            applySubstitute(skillUser, null, true);
          },
        },
      ],
    },
    dorameta: {
      afterActionHealAbilities: [
        {
          name: "自動MP回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.MP * 0.05, true);
          },
        },
      ],
    },
    matter: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "一族のまもり",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("物質")) {
                  applyBuff(monster, { sacredBarrier: { duration: 1, durationPolicy: "roundLimited" } });
                  await sleep(100);
                  applyBuff(monster, { protection: { strength: 0.2, durationPolicy: "roundLimited", duration: 1, noCrimsonMist: true } });
                  await sleep(100);
                }
              }
            },
          },
        ],
        1: [
          {
            name: "起爆装置",
            unavailableIf: (skillUser) => skillUser.abilities.additionalDeathAbilities.some((ability) => ability.name === "起爆装置爆発"),
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("物質")) {
                  applyBuff(monster, { deathAbility: { keepOnDeath: true } });
                  monster.abilities.additionalDeathAbilities.push({
                    name: "起爆装置爆発", //リザオ 毒 (反射供物も？)は爆発しない
                    message: function (skillUser) {
                      displayMessage(`${skillUser.name}は`, "爆発した！");
                    },
                    act: async function (skillUser) {
                      await executeSkill(skillUser, findSkillByName("起爆装置"), null, true, true); // 一応状態異常・封じ両方無視
                    },
                  });
                } else {
                  displayMiss(skillUser);
                }
              }
            },
          },
          {
            name: "いきなり斬撃よそく",
            message: function (skillUser) {
              displayMessage(`${skillUser.name}の`, "斬撃よそく！");
            },
            act: async function (skillUser) {
              applyBuff(skillUser, { slashReflection: { strength: 1.5, duration: 1, durationPolicy: "roundLimited", unDispellable: true, dispellableByAbnormality: true } });
            },
          },
        ],
        3: [
          {
            name: "せん滅指令",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("物質")) {
                  applyBuff(monster, { powerCharge: { strength: 2 } });
                  await sleep(150);
                }
              }
            },
          },
          {
            name: "ハイパーチャージ",
            act: async function (skillUser) {
              applyHeal(skillUser, skillUser.defaultStatus.MP, true);
            },
          },
        ],
        6: [
          {
            name: "せん滅指令",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("物質")) {
                  applyBuff(monster, { powerCharge: { strength: 2 } });
                  await sleep(150);
                }
              }
            },
          },
        ],
        9: [
          {
            name: "せん滅指令",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("物質")) {
                  applyBuff(monster, { powerCharge: { strength: 2 } });
                  await sleep(150);
                }
              }
            },
          },
        ],
      },
      afterActionHealAbilities: [
        {
          name: "超回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
          },
        },
      ],
    },
    weapon: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "ブーストアップ",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("物質")) {
                  applyBuff(monster, { spdUp: { strength: 1 } });
                  await sleep(150);
                }
              }
            },
          },
          {
            name: "一族のつるぎ",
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
      },
    },
    hellclouder: {
      initialAttackAbilities: [
        {
          name: "退廃のかぜ",
          disableMessage: true,
          unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "物質", 5),
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { hellclouderDebuff: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1 } }); // タッグ・リザオ等でも解除不可 亡者にも有効
              await sleep(150);
            }
          },
        },
      ],
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "ウェザーアーマー",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("物質")) {
                  applyBuff(monster, { spellBarrier: { strength: 1 } });
                  await sleep(100);
                  applyBuff(monster, { martialBarrier: { strength: 1 } });
                  await sleep(100);
                }
              }
            },
          },
        ],
      },
    },
    castle: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "物質衆のよろい",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "物質", 3),
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("物質")) {
                  applyBuff(monster, { castleDefUp: { strength: 0.3 } });
                  await sleep(100);
                }
              }
            },
          },
        ],
      },
    },

    golem: {
      initialAbilities: [
        {
          name: "物質衆のまもり",
          act: async function (skillUser) {
            if (hasEnoughMonstersOfType(skillUser.allies, "物質", 4)) {
              applyBuff(skillUser, { martialBarrier: { strength: 2 } });
            } else {
              applyBuff(skillUser, { martialBarrier: { strength: 1 } });
            }
          },
        },
      ],
      afterActionHealAbilities: [
        {
          name: "超回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.HP * 0.2);
          },
        },
      ],
    },
    kinmimi: {
      deathAbilities: [
        {
          name: "ふくしゅうの呪い",
          unavailableIf: (skillUser) => isPartyWipedOut(skillUser.allies),
          finalAbility: true,
          isOneTimeUse: true,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (Math.random() < 0.23) {
                await reviveMonster(monster, 0.25, false, true); // 間隔skip
              } else {
                displayMiss(monster);
              }
            }
            await sleep(440);
          },
        },
      ],
    },
    dirtydoll: {
      deathAbilities: [
        {
          name: "ふくしゅうの呪い",
          unavailableIf: (skillUser) => isPartyWipedOut(skillUser.allies),
          finalAbility: true,
          isOneTimeUse: true,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (Math.random() < 0.23) {
                await reviveMonster(monster, 0.25, false, true); // 間隔skip
              } else {
                displayMiss(monster);
              }
            }
            await sleep(440);
          },
        },
      ],
    },
    poseidon: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "あまつゆのカーテン",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("自然")) {
                  applyBuff(monster, { slashBarrier: { strength: 1 } });
                  await sleep(150);
                  applyBuff(monster, { continuousMPHealing: { strength: 0.15, durationPolicy: "roundLimited", duration: 1 } }); //Lv100: 67,69/490 61,64/432（実はLv依存・Lv20:4%前後）
                }
              }
            },
          },
        ],
        1: [
          {
            name: "原始の活力",
            disableMessage: true,
            unavailableIf: (skillUser) => skillUser.abilities.additionalAfterActionAbilities.some((ability) => ability.name === "原始の活力"),
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("自然")) {
                  monster.abilities.additionalAfterActionAbilities.push({
                    name: "原始の活力発動",
                    message: function (skillUser) {
                      displayMessage("原始の活力の 効果が発動！");
                    },
                    unavailableIf: (skillUser, executingSkill, executedSkills) => {
                      // ポセが死亡状態でも発動
                      // 対象外：供物, 正体をあらわす, MP回復, 光のはどう, 防衛指令, ひかりのたま
                      if (!executingSkill) {
                        return true;
                      } else if (executingSkill.targetType === "dead" || executingSkill.isHealSkill) {
                        return false;
                      } else {
                        return true;
                      }
                    },
                    act: async function (skillUser, executingSkill) {
                      for (const monster of skillUser.allies) {
                        applyBuff(monster, { defUp: { strength: 1 } });
                      }
                    },
                  });
                }
              }
            },
          },
          {
            name: "わだつみの庇護",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("自然")) {
                  applyBuff(monster, { poseidonProtection: { keepOnDeath: true, strength: 0.1, durationPolicy: "roundLimited", duration: 1, iconSrc: "protectiondivineDispellablestr0.1" } }); // keepOnDeath
                }
              }
            },
          },
        ],
        2: [
          {
            name: "わだつみの庇護",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("自然")) {
                  applyBuff(monster, { poseidonProtection: { keepOnDeath: true, strength: 0.2, durationPolicy: "roundLimited", duration: 1, iconSrc: "protectiondivineDispellablestr0.2" } }); // keepOnDeath
                }
              }
            },
          },
        ],
        permanentAbilities: [
          {
            name: "一族のめぐみ",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("自然")) {
                  const buffStrength =
                    {
                      1: 0.05,
                      2: 0.1,
                      3: 0.2,
                    }[fieldState.turnNum] || 1;
                  applyBuff(monster, { poseidonDefUp: { strength: buffStrength } });
                }
              }
            },
          },
        ],
      },
      attackAbilities: {
        abilitiesFromTurn4: [
          {
            name: "原始の嵐",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "自然", 5),
            act: async function (skillUser) {
              await executeSkill(skillUser, findSkillByName("原始の嵐"), null, true, true); // 状態異常check無視 封じcheck無視
            },
          },
        ],
      },
    },
    kashal: {
      supportAbilities: {
        1: [
          {
            name: "自然衆の神速",
            unavailableIf: (skillUser) => !hasEnoughMonstersOfType(skillUser.allies, "自然", 5),
            act: function (skillUser) {
              applyBuff(skillUser, { preemptiveAction: { duration: 2 } });
            },
          },
        ],
      },
      initialAttackAbilities: [
        {
          name: "やすらぎの潮付与", //発動タイミング不明、棺桶アイコンなし
          disableMessage: true,
          unavailableIf: (skillUser) => skillUser.enemies.some((monster) => monster.abilities.additionalDeathAbilities.some((ability) => ability.name === "やすらぎの潮")),
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              monster.abilities.additionalDeathAbilities.push({
                name: "やすらぎの潮", //タッグ変化・リザオは不発動、毒 反射 供物も不明であり不発動とした
                message: function (skillUser) {
                  displayMessage(`${skillUser.name} がチカラつき`, "やすらぎの潮 の効果が発動！");
                },
                act: async function (skillUser) {
                  for (const monster of skillUser.enemies) {
                    if (monster.race.includes("自然") && !monster.flags.isDead) {
                      await executeRadiantWave(monster, true); // ミス表示なし
                      applyBuff(monster, { zakiResistance: { strength: 1, probability: 0.598 } });
                      await sleep(150);
                    }
                  }
                },
              });
            }
          },
        },
      ],
    },
    summergemma: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "夕涼み",
            act: async function (skillUser) {
              applyBuff(skillUser, { intUp: { strength: 1 } });
              applyHeal(skillUser, 55, true); // maxMP395・回復20錬金状態で63 64 66 69 69から逆算
            },
          },
        ],
        permanentAbilities: [
          {
            name: "自然系のみんなにベホイミ",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("自然")) {
                  executeHealSkill(skillUser, monster, 1, 90, 400, 248, 1); //ベホイミ+0相当 星4・回復20錬金で281 285 287 291 297 299 311から逆算
                }
              }
            },
          },
        ],
      },
    },
    amakamu: {
      initialAbilities: [
        {
          name: "天風のたづな", // 本来反撃特技よりも優先されるが、現状反撃特技を使うとadditionalAbilityが上書きされてしまう
          disableMessage: true,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              if (monster.race.includes("自然")) {
                monster.abilities.additionalCounterAbilities = [
                  {
                    name: "天風のたづな",
                    message: function (skillUser) {
                      displayMessage("天風のたずなの 効果が発動！");
                    },
                    act: async function (skillUser, counterTarget) {
                      const newBuffs = {};
                      let debuffRemoved = false; // バフが削除されたかどうかを追跡するフラグ
                      const deleteKeys = ["slashSeal", "martialSeal", "spellSeal", "breathSeal", "reviveBlock", "healBlock", "fear", "tempted"];
                      for (const key in skillUser.buffs) {
                        const value = skillUser.buffs[key];
                        if (!value.unDispellableByRadiantWave && deleteKeys.includes(key)) {
                          debuffRemoved = true; // 削除フラグ
                        } else {
                          newBuffs[key] = value;
                        }
                      }
                      skillUser.buffs = newBuffs;
                      if (!debuffRemoved) {
                        displayMiss(skillUser);
                      } else {
                        await updateMonsterBuffsDisplay(skillUser);
                      }
                    },
                  },
                ];
              }
            }
          },
        },
      ],
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "慈愛の声",
            act: async function (skillUser) {
              const aliveAllies = skillUser.aliveAllies;
              if (aliveAllies.length > 0) {
                const randomTarget = aliveAllies[Math.floor(Math.random() * aliveAllies.length)];
                applyBuff(randomTarget, { autoRevive: { keepOnDeath: true, strength: 0.5 } });
                await sleep(100);
              }
            },
          },
        ],
      },
    },
    ramia: {
      supportAbilities: {
        1: [
          {
            name: "不滅のたましい",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("自然")) {
                  applyBuff(monster, {
                    sacredBarrier: { duration: 1, durationPolicy: "roundLimited" },
                    sealBarrier: { duration: 1, durationPolicy: "roundLimited" },
                    reviveBlockBarrier: { duration: 1, durationPolicy: "roundLimited" },
                  });
                }
              }
            },
          },
        ],
      },
      attackAbilities: {
        1: [
          {
            name: "目覚めの聖印",
            message: function (skillUser) {
              displayMessage("特性により", "目覚めの聖印 が発動！");
            },
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("自然")) {
                  applyBuff(monster, { ramiaElementalGuard: { keepOnDeath: true, strength: 0.34 }, ramiaElementalGuardSuppression: { keepOnDeath: true, strength: -0.34 } });
                } else {
                  displayMiss(skillUser);
                }
              }
            },
          },
        ],
      },
      reviveAct: async function (monster, buffName) {
        if (buffName === "不滅のたましい") {
          applyBuff(monster, { protection: { strength: 1, durationPolicy: "roundLimited", duration: 1 } });
        }
      },
    },
    skullspider: {
      initialAbilities: [
        {
          name: "亡者の怨嗟・鏡",
          disableMessage: true,
          act: async function (skillUser) {
            skillUser.flags.zombieProbability = 1;
            skillUser.flags.zombifyActName = "亡者の怨嗟・鏡";
          },
        },
      ],
      initialAttackAbilities: [
        {
          name: "汚毒の巣",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の特性`, "汚毒の巣 が発動！");
          },
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { poisoned: { isLight: true }, poisonDepth: { keepOnDeath: true, strength: 3 } }, skillUser);
            }
          },
        },
      ],
      zombifyAct: async function (monster, zombifyActName) {
        if (zombifyActName === "亡者の怨嗟・鏡") {
          applyBuff(monster, { slashReflection: { strength: 1, durationPolicy: "roundLimited", duration: 1, isKanta: true, skipReflectionEffect: true, zombieBuffable: true } });
        }
      },
    },
    barazon: {
      initialAbilities: [
        {
          name: "屍衆の怨霊",
          disableMessage: true,
          act: async function (skillUser) {
            if (hasEnoughMonstersOfType(skillUser.allies, "ゾンビ", 5)) {
              skillUser.flags.zombieProbability = 1;
              skillUser.flags.isUnAscensionable = true;
            }
          },
        },
        {
          name: "ネクロゴンド変更",
          disableMessage: true,
          act: async function (skillUser) {
            if (!hasEnoughMonstersOfType(skillUser.allies, "ゾンビ", 5)) {
              skillUser.skill = skillUser.skill.map((name) => {
                if (name === "ネクロゴンドの衝撃") {
                  return "ネクロゴンドの衝撃下位";
                }
                return name;
              });
            }
          },
        },
      ],
      deathAbilities: [
        {
          name: "死への誘い",
          isOneTimeUse: true,
          unavailableIf: (skillUser) => !skillUser.flags.perpetrator,
          act: async function (skillUser) {
            const skillTarget = skillUser.flags.perpetrator;
            applyBuff(skillTarget, { countDown: { count: 2 } });
          },
        },
      ],
    },
    razama: {
      initialAbilities: [
        {
          name: "不滅の王",
          disableMessage: true,
          act: async function (skillUser) {
            skillUser.flags.reviveNextTurn = "不滅の王";
          },
        },
      ],
      supportAbilities: {
        1: [
          {
            name: "一族のうらみ",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("ゾンビ") && monster.name !== "ラザマナス" && !monster.flags.isUnAscensionable) {
                  applyBuff(monster, { zombification: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1, iconSrc: "deathAbility" } });
                }
              }
            },
          },
          {
            name: "死者の解放",
            unavailableIf: (skillUser) => skillUser.allies.some((monster) => monster.abilities?.additionalDeathAbilities?.some((ability) => ability.name === "死者の解放")),
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("ゾンビ") && monster.name !== "ラザマナス") {
                  monster.abilities.additionalDeathAbilities.push({
                    name: "死者の解放",
                    message: function (skillUser) {
                      displayMessage(`${skillUser.name} がチカラつき`, "死者の解放 の効果が発動！");
                    },
                    act: async function (skillUser) {
                      for (const monster of skillUser.allies) {
                        // ラザマ以外に付与 死亡以外(生存or亡者)ならば封じ解除
                        if (monster.race.includes("ゾンビ") && !monster.flags.isDead) {
                          const newBuffs = {};
                          let debuffRemoved = false; // バフが削除されたかどうかを追跡するフラグ
                          const deleteKeys = ["slashSeal", "martialSeal", "spellSeal", "breathSeal", "reviveBlock", "healBlock"];
                          for (const key in monster.buffs) {
                            const value = monster.buffs[key];
                            if (!value.unDispellableByRadiantWave && deleteKeys.includes(key)) {
                              debuffRemoved = true; // 削除フラグ
                            } else {
                              newBuffs[key] = value;
                            }
                          }
                          monster.buffs = newBuffs;
                          if (!debuffRemoved) {
                            displayMiss(monster);
                          } else {
                            await updateMonsterBuffsDisplay(monster);
                          }
                        } else {
                          displayMiss(skillUser);
                        }
                      }
                    },
                  });
                } else {
                  displayMiss(skillUser);
                }
              }
            },
          },
        ],
        2: [
          {
            name: "一族のうらみ",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (monster.race.includes("ゾンビ") && monster.name !== "ラザマナス" && !monster.flags.isUnAscensionable) {
                  applyBuff(monster, { zombification: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1, iconSrc: "deathAbility" } });
                }
              }
            },
          },
        ],
      },
    },
    maentyo: {
      initialAbilities: [
        {
          name: "魔炎のきせき",
          disableMessage: true,
          act: async function (skillUser) {
            skillUser.flags.reviveNextTurn = "魔炎のきせき";
          },
        },
      ],
      deathAbilities: [
        {
          name: "邪悪な残り火",
          isOneTimeUse: true,
          act: async function (skillUser) {
            executeSkill(skillUser, findSkillByName("邪悪な残り火"), null, true, true); // 一応状態異常・封じ両方無視
          },
        },
      ],
    },
    kusamaju: {
      initialAbilities: [
        {
          name: "屍獣の執念執念部分",
          disableMessage: true,
          act: async function (skillUser) {
            skillUser.flags.zombieProbability = 1;
          },
        },
      ],
      initialAttackAbilities: [
        {
          name: "毒素拡散",
          unavailableIf: (skillUser) => skillUser.enemies.some((monster) => monster.abilities.additionalDeathAbilities.some((ability) => ability.name === "毒素拡散")),
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { deathAbility: { keepOnDeath: true } });
              monster.abilities.additionalDeathAbilities.push({
                name: "毒素拡散",
                message: function (skillUser) {
                  displayMessage(`${skillUser.name} がチカラつき`, "毒素拡散 の効果が発動！");
                },
                ignoreSkipDeathAbilityFlag: true, //毒 反射 供物でも実行
                act: async function (skillUser) {
                  for (const monster of skillUser.allies) {
                    if (!monster.flags.isDead) {
                      applyBuff(monster, { poisoned: { probability: 1 } });
                      await sleep(150);
                    }
                  }
                },
              });
            }
          },
        },
      ],
      deathAbilities: [
        {
          name: "屍獣の執念",
          act: async function (skillUser) {
            for (const party of parties) {
              for (const monster of party) {
                applyBuff(monster, { defUp: { strength: -1 }, spellBarrier: { strength: -1 }, breathBarrier: { strength: -1 } });
              }
            }
          },
        },
      ],
    },
    desuso: {
      attackAbilities: {
        permanentAbilities: [
          {
            name: "死者のまねき",
            act: function (skillUser) {
              for (const monster of skillUser.enemies) {
                applyBuff(monster, { zakiResistance: { strength: -1 } });
              }
            },
          },
        ],
      },
    },
    gorugona: {
      initialAbilities: [
        {
          name: "冥王の瘴気",
          disableMessage: true,
          act: async function (skillUser) {
            skillUser.flags.zombieProbability = 1;
          },
        },
      ],
      deathAbilities: [
        {
          name: "大蜘蛛のあがき",
          isOneTimeUse: true,
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { poisoned: { probability: 0.9 }, spellSeal: { probability: 0.8 } });
            }
          },
        },
      ],
      afterActionHealAbilities: [
        {
          name: "自動HP大回復",
          act: async function (skillUser) {
            applyHeal(skillUser, skillUser.defaultStatus.HP * 0.15);
          },
        },
      ],
    },
    tyomazombie: {
      initialAbilities: [
        {
          name: "死肉の怨嗟",
          disableMessage: true,
          act: async function (skillUser) {
            skillUser.flags.zombieProbability = 1;
            skillUser.flags.zombifyActName = "死肉の怨嗟";
          },
        },
      ],
      afterActionAbilities: [
        {
          name: "超魔の再生力",
          unavailableIf: (skillUser, executingSkill, executedSkills) => executingSkill === null || executingSkill.type === "notskill" || fieldState.turnNum > 5,
          act: async function (skillUser, executingSkill) {
            ascension(skillUser);
            skillUser.currentStatus.MP -= 50;
            if (skillUser.currentStatus.MP < 0) {
              skillUser.currentStatus.MP = 0;
            }
            updateMonsterBar(skillUser);
            await reviveMonster(skillUser, 0.5);
          },
        },
      ],
      zombifyAct: async function (monster, zombifyActName) {
        if (zombifyActName === "死肉の怨嗟") {
          applyBuff(monster, { baiki: { strength: 2, keepOnDeath: true, zombieBuffable: true } });
        }
      },
    },
    gema: {
      initialAbilities: [
        {
          name: "憎悪の怨嗟",
          disableMessage: true,
          act: async function (skillUser) {
            skillUser.flags.zombieProbability = 1;
            skillUser.flags.zombifyActName = "憎悪の怨嗟";
          },
        },
      ],
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "部下呼び",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
        ],
      },
      zombifyAct: async function (monster, zombifyActName) {
        if (zombifyActName === "憎悪の怨嗟") {
          applyBuff(monster, { paralyzedBreak: { strength: 2, keepOnDeath: true, zombieBuffable: true } });
        }
      },
      followingAbilities: {
        name: "教団の光",
        availableIf: (skillUser, executingSkill) => executingSkill.type === "ritual" && hasEnoughMonstersOfType(skillUser.allies, "ゾンビ", 2),
        getFollowingSkillName: (executingSkill) => {
          return "光のはどう体技封じ無視";
        },
      },
    },
    dokutama: {
      counterAbilities: [
        {
          name: "どくどくボディ",
          act: async function (skillUser, counterTarget) {
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { poisoned: {} }, skillUser);
            }
          },
        },
      ],
      deathAbilities: [
        {
          name: "ラストポイズン強",
          isOneTimeUse: true,
          act: async function (skillUser) {
            for (const tempTarget of skillUser.enemies) {
              let skillTarget = tempTarget;
              if (skillTarget.flags.hasSubstitute) {
                skillTarget = parties.flat().find((monster) => monster.monsterId === skillTarget.flags.hasSubstitute.targetMonsterId);
              }
              const poisonBuff = hasEnoughMonstersOfType(skillUser.allies, "ゾンビ", 5) ? { poisoned: { unDispellableByRadiantWave: true } } : { poisoned: {} };
              applyBuff(skillTarget, poisonBuff, skillUser);
            }
          },
        },
      ],
    },
    hazama: {
      initialAbilities: [
        {
          name: "狭間変身条件flag付与",
          disableMessage: true,
          act: async function (skillUser) {
            skillUser.flags.hazamaNeverKilled = true;
          },
        },
      ],
      initialAttackAbilities: [
        {
          name: "光をうばうもの",
          disableMessage: true,
          act: function (skillUser) {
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
      ],
      supportAbilities: {
        permanentAbilities: [
          {
            name: "名もなき化身",
            disableMessage: true,
            act: async function (skillUser) {
              await executeRadiantWave(skillUser);
            },
          },
          {
            name: "深淵の衣",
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
        ],
      },
      attackAbilities: {
        permanentAbilities: [
          {
            name: "狭間変身",
            disableMessage: true,
            isOneTimeUse: true,
            unavailableIf: (skillUser) => skillUser.flags.hazamaNeverKilled || skillUser.flags.hasTransformed,
            act: async function (skillUser) {
              await transformTyoma(skillUser);
            },
          },
        ],
      },
    },
    garumazzo: {
      initialAbilities: [
        {
          name: "バイオドレイン付与",
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              monster.abilities.additionalDeathAbilities.push({
                name: "バイオドレイン", // リザオや変身、反射死で発動しない ただしムンの2回目以降は無限回発動
                message: function (skillUser) {
                  displayMessage(`${skillUser.name} がチカラつき`, "バイオドレイン の効果が発動！");
                },
                finalAbility: true,
                act: async function (skillUser) {
                  for (const monster of skillUser.enemies) {
                    if (isBreakMonster(monster)) {
                      const randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95;
                      applyHeal(monster, 105 * randomMultiplier, false, false); //錬金無視
                    }
                  }
                },
              });
            }
          },
        },
      ],
      attackAbilities: {
        permanentAbilities: [
          {
            name: "魔界の門",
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
      },
    },
    garumazard: {
      initialAbilities: [
        {
          name: "新たなる神眠り無効",
          disableMessage: true,
          unavailableIf: (skillUser) => countBreakMonster(skillUser.allies) < 5,
          act: async function (skillUser) {
            for (const monster of skillUser.allies) {
              applyBuff(monster, { garumaBarrier: { keepOnDeath: true }, sleepBarrier: { duration: 3 } });
            }
          },
        },
      ],
      initialAttackAbilities: [
        {
          name: "新たなる神デバフ付与",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の特性`, "新たなる神 の効果が敵に発動！");
          },
          unavailableIf: (skillUser) => countBreakMonster(skillUser.allies) < 5,
          act: async function (skillUser) {
            for (const monster of skillUser.enemies) {
              applyBuff(monster, { baiki: { strength: -1 }, intUp: { strength: -1 }, spellBarrier: { strength: -1 } });
            }
          },
        },
      ],
      supportAbilities: {
        1: [
          {
            name: "星のオーラ",
            message: function (skillUser) {
              displayMessage(`${skillUser.name}の特性により`, "MP継続回復効果 が発動！");
            },
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (isBreakMonster(monster)) {
                  applyBuff(monster, { continuousMPHealing: { durationPolicy: "roundLimited", duration: 5 } }); //回復量50
                }
              }
            },
          },
        ],
      },
      attackAbilities: {
        evenTurnAbilities: [
          {
            name: "ブレイクシステム",
            act: async function (skillUser) {
              await executeSkill(skillUser, findSkillByName("ブレイクシステム"), null, true, true); // 状態異常check無視 封じcheck無視
            },
          },
        ],
      },
    },
    buon: {
      supportAbilities: {
        permanentAbilities: [
          {
            name: "ブレイクアーマー",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (isBreakMonster(monster)) {
                  applyBuff(monster, { slashBarrier: { strength: 1 } });
                  await sleep(100);
                  applyBuff(monster, { spellBarrier: { strength: 1 } });
                  await sleep(100);
                }
              }
            },
          },
        ],
      },
    },
    ultrametakin: {
      supportAbilities: {
        evenTurnAbilities: [
          {
            name: "マ素供給",
            act: async function (skillUser) {
              for (const monster of skillUser.allies) {
                if (isBreakMonster(monster)) {
                  const randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95;
                  applyHeal(monster, 110 * randomMultiplier, false, false); //錬金無視
                }
              }
            },
          },
        ],
      },
      counterAbilities: [
        {
          name: "凶メタルボディ",
          act: async function (skillUser, counterTarget) {
            applyBuff(counterTarget, { spdUp: { strength: -1 } }, skillUser);
          },
        },
      ],
    },
    smetakin: {
      counterAbilities: [
        {
          name: "凶メタルボディ",
          act: async function (skillUser, counterTarget) {
            applyBuff(counterTarget, { spdUp: { strength: -1 } }, skillUser);
          },
        },
      ],
    },
  };

  return monsterAbilities[monsterId] || {};
}
