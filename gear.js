// @ts-check

/**
 * 装備ステータス参照・補正対象キー
 * @typedef {"HP" | "MP" | "atk" | "def" | "spd" | "int"} GearStatusKey
 */

/**
 * 装備によるステータス倍率補正（リーダー特性等と加算）
 * @typedef {Object} GearStatusMultiplier
 * @property {number} [HP]
 * @property {number} [MP]
 * @property {number} [atk]
 * @property {number} [def]
 * @property {number} [spd]
 * @property {number} [int]
 */

/**
 * 条件付きステータス倍率補正（ハート・ブレイク錬金など）
 * @typedef {Object} GearConditionalMultiplier
 * @property {GearStatusKey} stat - 対象ステータス
 * @property {number} value - 加算倍率（例: 0.05 = +5%）
 * @property {Race} [targetRace] - 対象系統
 * @property {boolean} [checkBreak] - ブレイク系統を対象とするか
 */

/**
 * 条件付きステータス固定値加算（パラディンハート等）
 * @typedef {Object} GearConditionalIncrement
 * @property {GearStatusKey} stat - 対象ステータス
 * @property {number} value - 固定加算値
 * @property {Race} targetRace - 対象系統
 */

/**
 * 装備データ定義
 * @typedef {Object} Gear
 * @property {string} name - 装備名
 * @property {string} id - 装備識別ID
 * @property {number} weight - ウェイト
 * @property {string[]} [noWeightMonsters] - ウェイト0対象モンスター名リスト
 * @property {SubRace} [noWeightSubRace] - ウェイト0対象サブ系統
 * @property {MonsterStatus} status - 固定ステータス上昇値
 * @property {GearStatusMultiplier} [statusMultiplier] - ステータス倍率補正（LSと加算）
 * @property {boolean} [alchemy] - 特定4系統（魔獣・ドラゴン・ゾンビ・物質）の素早さ+5%錬金
 * @property {number} [healBoost] - 回復量倍率錬金
 * @property {string} [skillAlchemy] - 特技ダメージアップ錬金の対象特技名
 * @property {number} [skillAlchemyStrength] - 特技ダメージアップ錬金の加算値
 * @property {number} [fireGearResistance] - メラ耐性ランク補正
 * @property {number} [iceGearResistance] - ヒャド耐性ランク補正
 * @property {number} [thunderGearResistance] - ギラ耐性ランク補正
 * @property {number} [windGearResistance] - バギ耐性ランク補正
 * @property {number} [ioGearResistance] - イオ耐性ランク補正
 * @property {number} [lightGearResistance] - デイン耐性ランク補正
 * @property {number} [darkGearResistance] - ドルマ耐性ランク補正
 * @property {GearConditionalMultiplier[]} [conditionalMultipliers] - 条件付き倍率補正リスト
 * @property {GearConditionalIncrement[]} [conditionalIncrements] - 条件付き固定値加算リスト
 */

/** @type {Gear[]} */
const gear = [
  {
    name: "系統爪パニバリ",
    id: "familyNail",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
  },
  {
    name: "系統爪暗夜",
    id: "familyNailBeast",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
  },
  {
    name: "系統爪ザキ",
    id: "familyNailZaki",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
  },
  {
    name: "系統爪光の洗礼",
    id: "familyNailRadiantWave",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
  },
  {
    name: "系統爪会心完全ガード",
    id: "familyNailCriticalGuard",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
  },
  {
    name: "系統爪超魔王錬金",
    id: "familyNailTyoma",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
  },
  {
    name: "系統爪ザキ&防御力20%",
    id: "familyNailSlime",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
    statusMultiplier: { def: 0.2 },
  },
  {
    name: "エビルクロー",
    id: "evilClaw",
    weight: 500,
    status: { HP: 0, MP: 0, atk: 20, def: 0, spd: 55, int: 0 },
    statusMultiplier: { spd: 0.05 }, // 系統条件なし
  },
  {
    name: "おうごんのツメ", //+10
    id: "goldenNail",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 53, int: 0 },
  },
  {
    name: "源氏の小手", //+10
    id: "genjiNail",
    weight: 5,
    noWeightSubRace: "FFBE",
    status: { HP: 0, MP: 0, atk: 0, def: 10, spd: 55, int: 0 },
  },
  {
    name: "メタルキングの爪", //+10
    id: "metalNail",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 15, def: 0, spd: 56, int: 0 },
    alchemy: true,
  },
  {
    name: "竜神のツメ", //+10
    id: "ryujinNail",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 42, int: 0 },
    alchemy: true,
  },
  {
    name: "ドラゴンクロー", //+10
    id: "dragonClaw",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 42, int: 0 },
    alchemy: true,
  },
  {
    name: "ファルコンクロー", //+10
    id: "falconClaw",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 42, int: 0 },
    alchemy: true,
  },
  {
    name: "呪われし爪", //+10
    id: "cursedNail",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 42, int: 0 },
    statusMultiplier: { def: -0.2 },
    alchemy: true,
  },
  {
    name: "はどうのツメ", //+10
    id: "waveNail",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 34, int: 0 },
    alchemy: true,
  },
  {
    name: "奮起のツメ", //+2
    id: "funkiNail",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 34, int: 0 },
    alchemy: true,
  },
  {
    name: "大剣豪のつるぎ", //+10
    id: "daikengou",
    weight: 20,
    status: { HP: 0, MP: 0, atk: 90, def: 30, spd: 0, int: 0 },
  },
  {
    name: "かがやく魔神剣", //+10 絶技8
    id: "dreamSword",
    weight: 5,
    noWeightMonsters: ["魔神ダークドレアム"],
    status: { HP: 0, MP: 0, atk: 60, def: 0, spd: 15, int: 0 },
    skillAlchemy: "真・魔神の絶技",
    skillAlchemyStrength: 0.08,
  },
  {
    name: "帝王のつるぎ", //+10
    id: "estaSword",
    weight: 5,
    noWeightMonsters: ["地獄の帝王エスターク"],
    status: { HP: 0, MP: 0, atk: 65, def: 0, spd: 0, int: 0 },
    statusMultiplier: { atk: 0.08, spd: -0.1 },
    skillAlchemy: "必殺の双撃",
    skillAlchemyStrength: 0.3,
  },
  {
    name: "トリリオンダガー", //+7 斬撃3%
    id: "trillionDagger",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 17, def: 0, spd: 30, int: 0 },
  },
  {
    name: "ロトのつるぎ", //+10
    id: "rotoSword",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 45, def: 0, spd: 20, int: 0 },
  },
  {
    name: "勇者のつるぎ", //+10 会心5はない
    id: "yuushaken",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 45, def: 0, spd: 20, int: 0 },
    statusMultiplier: { atk: 0.08 },
  },
  {
    name: "キラーピアス", //+10
    id: "killerPierce",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 40, def: 0, spd: 10, int: 0 },
    alchemy: true,
  },
  {
    name: "心砕きのヤリ", //+2
    id: "kudaki",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 22, def: 0, spd: 15, int: 0 },
  },
  {
    name: "昇天のヤリ", //+2
    id: "shoten",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 23, def: 0, spd: 0, int: 28 },
  },
  {
    name: "りゅうおうの杖", //+15
    id: "dragonCane",
    weight: 5,
    noWeightMonsters: ["りゅうおう", "竜王"],
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 116 },
    statusMultiplier: { spd: -0.2 },
    skillAlchemy: "咆哮",
    skillAlchemyStrength: 0.25,
  },
  {
    name: "りゅうおうの杖非素早さ錬金", //+15
    id: "dragonCaneWithoutSpd",
    weight: 5,
    noWeightMonsters: ["りゅうおう", "竜王"],
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 116 },
    skillAlchemy: "咆哮",
    skillAlchemyStrength: 0.25,
    healBoost: 1.2,
  },
  {
    name: "しゅくふくの杖", //+10
    id: "shukufukuCane",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 84 },
    healBoost: 1.32,
  },
  {
    name: "いかずちの杖", //+10
    id: "thunderCane",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 84 },
  },
  {
    name: "賢者の杖", //+10
    id: "ioCane",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 84 },
  },
  {
    name: "まがんの杖", //+10
    id: "darkCane",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 84 },
  },
  {
    name: "にちりんのこん", //+10
    id: "nichirinRod",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 38, def: 0, spd: 0, int: 24 },
  },
  {
    name: "ようせいの杖", //+10
    id: "lightCane",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 68 },
  },
  {
    name: "マグマの杖", //+10
    id: "fireCane",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 68 },
  },
  {
    name: "うみなりの杖", //+10
    id: "iceCane",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 68 },
  },
  {
    name: "さばきの杖", //+10
    id: "windCane",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 68 },
  },
  {
    name: "獣王グレイトアックス", //+10
    id: "greatAxe",
    weight: 5,
    noWeightMonsters: ["獣王クロコダイン"],
    status: { HP: 0, MP: 0, atk: 45, def: 40, spd: 0, int: 0 },
  },
  {
    name: "メガトンハンマー", //+10 回復錬金
    id: "megaton",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 34, def: 32, spd: 0, int: 0 },
    healBoost: 1.12,
  },
  {
    name: "魔神のかなづち", //+10
    id: "kanazuchi",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 34, def: 32, spd: 0, int: 0 },
  },
  {
    name: "ボーンクラッシャー", //+10
    id: "boneCrusher",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 28, def: 24, spd: 0, int: 0 },
  },
  {
    name: "源氏の盾", //+10 錬金なし
    id: "genjiShield",
    weight: 5,
    noWeightMonsters: ["氷炎の化身", "降臨しんりゅう", "狂える賢者ベヒーモス", "幻獣バハムート", "幻獣オーディン", "降臨オメガ"],
    status: { HP: 0, MP: 0, atk: 0, def: 105, spd: 0, int: 0 },
  },
  {
    name: "聖王の大盾", //+10 デイン5軽減
    id: "holyKingShield",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 0, def: 105, spd: 0, int: 0 },
    lightGearResistance: 2,
  },
  {
    name: "プラチナシールド", //+10 メラ息10軽減
    id: "platinumShield",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 84, spd: 0, int: 0 },
    fireGearResistance: 1,
  },
  {
    name: "オーガシールド", //+10 錬金なし
    id: "thunderShield",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 0, def: 84, spd: 0, int: 0 },
    thunderGearResistance: 2,
  },
  {
    name: "こおりの盾", //+10 錬金なし
    id: "iceShield",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 68, spd: 0, int: 0 },
    iceGearResistance: 2,
  },
  {
    name: "呪われし盾", //+10 体技5軽減
    id: "cursedShield",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 84, spd: 0, int: 0 },
    statusMultiplier: { spd: -0.2 },
  },
  {
    name: "狭間の闇の大剣", //+10 35%軽減
    id: "hazamaSword",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 50, def: 15, spd: 0, int: 0 },
  },
  {
    name: "狭間の闇のヤリ", //+10 35%軽減
    id: "hazamaSpear",
    weight: 5,
    status: { HP: 40, MP: 0, atk: 40, def: 0, spd: 0, int: 0 },
  },
  {
    name: "狭間の闇の盾", //+10 35%軽減
    id: "hazamaShield",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 0, def: 95, spd: 0, int: 0 },
  },
  {
    name: "狭間の闇のうでわ", //+10 35%軽減
    id: "hazamaBracelet",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 0, def: 20, spd: 30, int: 0 },
  },
  {
    name: "天空のフルート", //+10
    id: "flute",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 30, def: 60, spd: 0, int: 0 },
  },
  {
    name: "天空の衣", //+10
    id: "heavenlyClothes",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 0, def: 105, spd: 0, int: 0 },
  },
  {
    name: "あぶない水着", //+10
    id: "swimSuit",
    weight: 5,
    noWeightSubRace: "サマー",
    status: { HP: 0, MP: 0, atk: 0, def: 1, spd: 45, int: 0 },
  },
  {
    name: "ミルドラースのローブ体技錬金", //+10 体技5%
    id: "mirudraasRobeMartial",
    weight: 5,
    noWeightMonsters: ["大魔王ミルドラース"],
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 24, int: 53 },
  },
  {
    name: "ミルドラースのローブ素早さ20%減錬金", //+10 S-20%
    id: "mirudraasRobeSpdMinus",
    weight: 5,
    noWeightMonsters: ["大魔王ミルドラース"],
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 24, int: 53 },
    statusMultiplier: { spd: -0.2 },
  },
  {
    name: "輝石のベルト", //+7
    id: "pharaohBelt",
    weight: 5,
    status: { HP: 17, MP: 0, atk: 0, def: 0, spd: 0, int: 0 },
  },
  {
    name: "狭間の闇のはごろも", //+10
    id: "hazamaClothes",
    weight: 10,
    status: { HP: 0, MP: 0, atk: 0, def: 95, spd: 0, int: 0 },
  },
  {
    name: "ピエロの帽子", //+10
    id: "clownHat",
    weight: 2,
    status: { HP: 20, MP: 0, atk: 0, def: 0, spd: 0, int: 0 },
  },
  {
    name: "ファラオの腕輪",
    id: "pharaohBracelet",
    weight: 2,
    status: { HP: 0, MP: 0, atk: 37, def: 0, spd: 10, int: 0 },
  },
  {
    name: "炎よけのおまもり", //+10
    id: "fireCharm",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 20, int: 0 },
    fireGearResistance: 2,
  },
  {
    name: "氷よけのおまもり",
    id: "iceCharm",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 20, int: 0 },
    iceGearResistance: 2,
  },
  {
    name: "雷よけのおまもり",
    id: "thunderCharm",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 20, int: 0 },
    thunderGearResistance: 2,
  },
  {
    name: "風よけのおまもり",
    id: "windCharm",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 20, int: 0 },
    windGearResistance: 2,
  },
  {
    name: "爆発よけのおまもり",
    id: "ioCharm",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 20, int: 0 },
    ioGearResistance: 2,
  },
  {
    name: "光よけのおまもり",
    id: "lightCharm",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 20, int: 0 },
    lightGearResistance: 2,
  },
  {
    name: "闇よけのおまもり",
    id: "darkCharm",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 20, int: 0 },
    darkGearResistance: 2,
  },
  {
    name: "強戦士ハート・闇",
    id: "devilSpellHeart",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 0 },
  },
  {
    name: "武闘家ハート・鋼",
    id: "materialMartialHeart",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 15, int: 0 },
  },
  {
    name: "武闘家ハート・竜",
    id: "dragonMartialHeart",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 15, int: 0 },
  },
  {
    name: "闇の覇者ハート",
    id: "choRyuouHeart",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 10, int: 0 },
  },
  {
    name: "竜のうろこ",
    id: "dragonScale",
    weight: 0,
    status: { HP: 8, MP: 0, atk: 0, def: 0, spd: 0, int: 0 },
    fireGearResistance: 1,
  },
  {
    name: "シルバーフェザー",
    id: "silverFeather",
    weight: 0,
    status: { HP: 0, MP: 8, atk: 0, def: 0, spd: 0, int: 0 },
  },
  {
    name: "りせいのサンダル",
    id: "sandals",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 8, int: 0 },
  },
  {
    name: "クラブオーブ",
    id: "clubOrb",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 15, int: 0 },
  },
  {
    name: "ハートオーブ",
    id: "heartOrb",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 15, int: 0 },
  },
  {
    name: "うみなりの杖悪魔錬金", //+10
    id: "iceCaneDevil",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 68 },
    conditionalMultipliers: [{ targetRace: "悪魔", stat: "spd", value: 0.05 }],
  },
  {
    name: "盗賊ハート・闇", //+5
    id: "devilSpdHeart",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 15, int: 0 },
    conditionalMultipliers: [{ targetRace: "悪魔", stat: "spd", value: 0.05 }],
  },
  {
    name: "盗賊ハート・獣", //+5
    id: "beastSpdHeart",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 15, int: 0 },
    conditionalMultipliers: [{ targetRace: "魔獣", stat: "spd", value: 0.05 }],
  },
  {
    name: "ハザードネイル", //+15
    id: "hazardNail",
    weight: 5,
    noWeightSubRace: "ブレイク",
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
    // ブレイクモンスターなら素早さ +8%
    conditionalMultipliers: [{ checkBreak: true, stat: "spd", value: 0.08 }],
  },
  {
    name: "凶帝王のつるぎ", //+15 イオ25% 双閃追加
    id: "cursedEstaSword",
    weight: 5,
    noWeightMonsters: ["凶帝王エスターク"],
    status: { HP: 0, MP: 0, atk: 70, def: 0, spd: 0, int: 0 },
    // ブレイクモンスターなら素早さ +8%
    conditionalMultipliers: [{ checkBreak: true, stat: "spd", value: 0.08 }],
  },
  {
    name: "ゾーマのローブ", //+15 偶数真いては ダメージ半減
    id: "zomaRobe",
    weight: 5,
    noWeightMonsters: ["闇の大魔王ゾーマ"],
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 24, int: 58 },
    // ???系ならHP +10%
    conditionalMultipliers: [{ targetRace: "???", stat: "HP", value: 0.1 }],
  },
  {
    name: "パラディンハート・蒼",
    id: "slimePaladinHeart",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 0 },
    // 固定値加算+30
    conditionalIncrements: [{ targetRace: "スライム", stat: "HP", value: 30 }],
  },
];

const gearMap = new Map(gear.map((g) => [g.id, g]));

/**
 * @param {string} gearId
 */
function findGearById(gearId) {
  return gearMap.get(gearId);
}

/** @type {Object.<string, Ability[]>} */
const gearAbilities = {
  familyNail: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" },
          confusionBarrier: { duration: 3 },
          mindBarrier: { duration: 3 },
        },
      },
    },
  ],
  familyNailBeast: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" },
          sleepBarrier: { duration: 3 },
          mindBarrier: { duration: 3 },
        },
      },
    },
  ],
  familyNailZaki: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" } },
      },
    },
  ],
  familyNailRadiantWave: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" } },
      },
    },
    {
      name: "光の洗礼",
      timing: "support",
      turnType: "even",
      message: function () {
        displayMessage("そうびの特性により", "光の洗礼 が発動！");
      },
      act: async function (skillUser) {
        await executeRadiantWave(skillUser, false, true); // マソも解除
      },
    },
  ],
  familyNailCriticalGuard: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" },
          criticalGuard: { unDispellable: true, duration: 3 },
        },
      },
    },
  ],
  familyNailTyoma: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" } },
      },
    },
  ],
  metalNail: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { metalKiller: { keepOnDeath: true, strength: 1.5 } },
      },
    },
  ],
  daikengou: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { slashReflection: { unDispellable: true, strength: 1, durationPolicy: "roundLimited", duration: 3, isKanta: true } }, // 解除:"monster.nameは かまえをといた！"
      },
    },
  ],
  trillionDagger: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { spdUp: { keepOnDeath: true, strength: 1 } },
      },
    },
  ],
  rotoSword: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: {
          autoRevive: {
            keepOnDeath: true,
            unDispellable: true,
            strength: 0.05,
            iconSrc: "autoRevivedivineDispellable",
            reviveBuffs: {
              baiki: { strength: 1 },
              defUp: { strength: 1 },
              spdUp: { strength: 1 },
              intUp: { strength: 1 },
            },
          },
        },
      },
    },
  ],
  yuushaken: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { lightBreak: { keepOnDeath: true, strength: 1, durationPolicy: "roundLimited", duration: 3, iconSrc: "lightBreakBoost" } },
      },
    },
  ],
  dragonCane: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { autoRevive: { strength: 1, keepOnDeath: true, unDispellable: true, iconSrc: "autoRevivedivineDispellable" } },
      },
    },
  ],
  dragonCaneWithoutSpd: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { autoRevive: { strength: 1, keepOnDeath: true, unDispellable: true, iconSrc: "autoRevivedivineDispellable" } },
      },
    },
  ],
  genjiShield: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { spellBarrier: { strength: 2 } },
      },
    },
  ],
  hazamaClothes: [
    {
      timing: "initial",
      grantBuff: {
        targetScope: "self",
        buffs: { allElementalBreak: { strength: 1, keepOnDeath: true, iconSrc: "none" } },
      },
    },
  ],
  funkiNail: [
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: { powerCharge: { strength: 1.1 } },
      },
    },
  ],
  flute: [
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: { dodgeBuff: { strength: 1 } },
      },
    },
  ],
  heavenlyClothes: [
    {
      timing: "support",
      turns: [1],
      grantBuff: {
        targetScope: "self",
        buffs: { danceEvasion: { unDispellable: true, duration: 1, durationPolicy: "roundLimited" } },
      },
    },
  ],
  pharaohBracelet: [
    {
      name: "ファラオの腕輪",
      timing: "initial",
      unavailableIf: (skillUser) => !skillUser.race.includes("ゾンビ"),
      act: async function (skillUser) {
        skillUser.buffs.pharaohPower = { keepOnDeath: true };
        grantAbility(skillUser, grantedAbilities.pharaohEvenTurnBuffs);
      },
    },
  ],
  pharaohBelt: [
    {
      name: "ファラオのベルト",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.buffs.pharaohPower = { keepOnDeath: true };
        grantAbility(skillUser, grantedAbilities.pharaohEvenTurnBuffs);
      },
    },
  ],
  sandals: [
    {
      name: "りせいのサンダル",
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { dodgeBuff: { strength: 1, probability: 0.05, noMissDisplay: true } },
      },
    },
  ],
  clubOrb: [
    {
      name: "クラブオーブ",
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { martialBarrier: { strength: 1, probability: 0.25, noMissDisplay: true } },
      },
    },
  ],
  heartOrb: [
    {
      name: "ハートのオーブ",
      timing: "support",
      grantBuff: {
        targetScope: "self",
        buffs: { autoRevive: { keepOnDeath: true, strength: 0.5, probability: 0.1, noMissDisplay: true } },
      },
    },
  ],
  waveNail: [
    {
      name: "プチ神のはどう",
      timing: "initial",
      act: async function (skillUser) {
        skillUser.skill[3] = "プチ神のはどう";
      },
    },
  ],
  clownHat: [
    {
      name: "帽子反撃",
      timing: "counter",
      message: function () {
        displayMessage("そうびの特性が 発動！");
      },
      act: async function (skillUser, counterTarget) {
        await executeWave(skillUser);
        await executeWave(counterTarget);
      },
    },
  ],
  greatAxe: [
    {
      name: "グレイトアックス反撃",
      timing: "counter",
      message: function (skillUser) {
        displayMessage(`${skillUser.name}の 反撃！`);
      },
      act: async function (skillUser, counterTarget) {
        await executeSkill(skillUser, findSkillByName("グレイトアックス反撃"), counterTarget, true, false); // 状態異常check無視 封じcheck有効
      },
    },
  ],
  silverFeather: [
    {
      name: "シルバーフェザー",
      timing: "support",
      turns: [3],
      message: function () {
        displayMessage("そうびの特性が発動！");
      },
      act: async function (skillUser) {
        applyHeal(skillUser, 60, true);
      },
    },
  ],
};
