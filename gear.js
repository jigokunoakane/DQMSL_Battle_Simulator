const gear = [
  {
    name: "hoge",
    id: "hoge",
    weight: 5,
    noWeightMonsters: ["地獄の帝王エスターク"],
    noWeightSubRace: "サマー",
    status: { HP: 0, MP: 0, atk: 60, def: 0, spd: 15, int: 0 },
    statusMultiplier: { atk: 0.08, spd: -0.1 }, // lsと加算
    initialBuffs: { isUnbreakable: { keepOnDeath: true } }, // 戦闘開始時 演出なし
    turn1buffs: { dodgeBuff: { strength: 1 } }, // 演出あり
    alchemy: true, // 特定4系統の場合5%増加
    healBoost: 1.2, // 回復錬金
    skillAlchemy: "必殺の双撃", // 双撃は追撃の後半部分にも無理やり反映
    skillAlchemyStrength: 0.3, // 加算
    iceGearResistance: 2,
  },
  {
    name: "系統爪パニバリ",
    id: "familyNail",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
    initialBuffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" }, confusionBarrier: { duration: 3 }, mindBarrier: { duration: 3 } },
  },
  {
    name: "系統爪暗夜",
    id: "familyNailBeast",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
    initialBuffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" }, sleepBarrier: { duration: 3 }, mindBarrier: { duration: 3 } },
  },
  {
    name: "系統爪ザキ",
    id: "familyNailZaki",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
    initialBuffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" } },
  },
  {
    name: "系統爪光の洗礼",
    id: "familyNailRadiantWave",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
    initialBuffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" } },
  },
  {
    name: "系統爪会心完全ガード",
    id: "familyNailCriticalGuard",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
    initialBuffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" }, criticalGuard: { unDispellable: true, duration: 3 } },
  },
  {
    name: "系統爪超魔王錬金",
    id: "familyNailTyoma",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 15, spd: 50, int: 0 },
    initialBuffs: { isUnbreakable: { keepOnDeath: true, left: 3, isToukon: true, name: "とうこん" } },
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
    initialBuffs: { metalKiller: { keepOnDeath: true, strength: 1.5 } },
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
    id: "hunkiNail",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 34, int: 0 },
    turn1buffs: { powerCharge: { strength: 1.1 } },
    alchemy: true,
  },
  {
    name: "大剣豪のつるぎ", //+10
    id: "daikengou",
    weight: 20,
    status: { HP: 0, MP: 0, atk: 90, def: 30, spd: 0, int: 0 },
    initialBuffs: { slashReflection: { unDispellable: true, strength: 1, durationPolicy: "roundLimited", duration: 3, isKanta: true } },
    //"hoge.nameは かまえをといた！"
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
    id: "tririon",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 17, def: 0, spd: 30, int: 0 },
    initialBuffs: { spdUp: { keepOnDeath: true, strength: 1 } },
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
    initialBuffs: { lightBreak: { keepOnDeath: true, strength: 1, durationPolicy: "roundLimited", duration: 3, iconSrc: "lightBreakBoost" } },
  },
  {
    name: "キラーピアス", //+10
    id: "killerEarrings",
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
    initialBuffs: { autoRevive: { strength: 1, keepOnDeath: true, unDispellable: true, iconSrc: "autoRevivedivineDispellable" } },
    skillAlchemy: "咆哮",
    skillAlchemyStrength: 0.25,
  },
  {
    name: "りゅうおうの杖非素早さ錬金", //+15
    id: "dragonCaneWithoutSpd",
    weight: 5,
    noWeightMonsters: ["りゅうおう", "竜王"],
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 116 },
    initialBuffs: { autoRevive: { strength: 1, keepOnDeath: true, unDispellable: true, iconSrc: "autoRevivedivineDispellable" } },
    skillAlchemy: "咆哮",
    skillAlchemyStrength: 0.25,
    healBoost: 1.2,
  },
  {
    name: "しゅくふくの杖", //+10
    id: "shukuhuku",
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
    id: "nitirin",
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
    id: "ioCounter",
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
    id: "bonecrasher",
    weight: 1,
    status: { HP: 0, MP: 0, atk: 28, def: 24, spd: 0, int: 0 },
  },
  {
    name: "源氏の盾", //+10 錬金なし
    id: "genjiShield",
    weight: 5,
    noWeightMonsters: ["氷炎の化身", "降臨しんりゅう", "狂える賢者ベヒーモス", "幻獣バハムート", "幻獣オーディン", "降臨オメガ"],
    status: { HP: 0, MP: 0, atk: 0, def: 105, spd: 0, int: 0 },
    initialBuffs: { spellBarrier: { strength: 2 } },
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
    turn1buffs: { dodgeBuff: { strength: 1 } },
  },
  {
    name: "天空の衣", //+10
    id: "heavenlyClothes",
    weight: 5,
    status: { HP: 0, MP: 0, atk: 0, def: 105, spd: 0, int: 0 },
    turn1buffs: { danceEvasion: { unDispellable: true, duration: 1, durationPolicy: "roundLimited" } },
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
    initialBuffs: { allElementalBreak: { strength: 1, keepOnDeath: true, iconSrc: "none" } },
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
    id: "tyoryuHeart",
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
    id: "cursedestaSword",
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
    id: "slimeHeart",
    weight: 0,
    status: { HP: 0, MP: 0, atk: 0, def: 0, spd: 0, int: 0 },
    // 固定値加算+30
    conditionalIncrements: [{ targetRace: "スライム", stat: "HP", value: 30 }],
  },
];

const gearAbilities = {
  waveNail: {
    initialAbilities: async function (skillUser) {
      skillUser.skill[3] = "プチ神のはどう";
    },
  },
  rotoSword: {
    initialAbilities: async function (skillUser) {
      if (!skillUser.abilities.reviveAct) {
        applyBuff(skillUser, { autoRevive: { keepOnDeath: true, unDispellable: true, strength: 0.05, act: "ロトの加護", iconSrc: "autoRevivedivineDispellable" } });
        skillUser.abilities.reviveAct = async function (monster, buffName) {
          if (buffName === "ロトの加護") {
            applyBuff(monster, { baiki: { strength: 1 }, defUp: { strength: 1 }, spdUp: { strength: 1 }, intUp: { strength: 1 } });
          }
        };
      }
    },
  },
  clownHat: {
    initialAbilities: async function (skillUser) {
      // 装備で上書き
      skillUser.abilities.counterAbilities = [
        {
          name: "帽子反撃",
          message: function (skillUser) {
            displayMessage("そうびの特性が 発動！");
          },
          act: async function (skillUser, counterTarget) {
            await executeWave(skillUser);
            await executeWave(counterTarget);
          },
        },
      ];
    },
  },
  ioCounter: {
    initialAbilities: async function (skillUser) {
      // 装備で上書き
      skillUser.abilities.counterAbilities = [
        {
          name: "グレイトアックス反撃",
          message: function (skillUser) {
            displayMessage(`${skillUser.name}の 反撃！`);
          },
          act: async function (skillUser, counterTarget) {
            await executeSkill(skillUser, findSkillByName("グレイトアックス反撃"), counterTarget, true, false); // 状態異常check無視 封じcheck有効
          },
        },
      ];
    },
  },
  pharaohBracelet: {
    initialAbilities: async function (skillUser) {
      if (skillUser.race.includes("ゾンビ")) {
        skillUser.buffs.pharaohPower = { keepOnDeath: true }; //直接挿入
        skillUser.attribute.additionalEvenTurnBuffs = {
          ...skillUser.attribute.additionalEvenTurnBuffs,
          baiki: { strength: 1 },
          spdUp: { strength: 1 },
          intUp: { strength: 1 },
        };
      }
    },
  },
  pharaohBelt: {
    initialAbilities: async function (skillUser) {
      skillUser.buffs.pharaohPower = { keepOnDeath: true }; //直接挿入
      skillUser.attribute.additionalEvenTurnBuffs = {
        ...skillUser.attribute.additionalEvenTurnBuffs,
        baiki: { strength: 1 },
        spdUp: { strength: 1 },
        intUp: { strength: 1 },
      };
    },
  },
  familyNailRadiantWave: {
    // 直接挿入で良いのか 存在しない場合生成
    initialAbilities: async function (skillUser) {
      if (!skillUser.abilities.supportAbilities.evenTurnAbilities) {
        skillUser.abilities.supportAbilities.evenTurnAbilities = [];
      }
      skillUser.abilities.supportAbilities.evenTurnAbilities.push({
        name: "光の洗礼",
        message: function (skillUser) {
          displayMessage("そうびの特性により", "光の洗礼 が発動！");
        },
        act: async function (skillUser) {
          await executeRadiantWave(skillUser, false, true); // マソも解除
        },
      });
    },
  },
  silverFeather: {
    initialAbilities: async function (skillUser) {
      if (!skillUser.abilities.supportAbilities[3]) {
        skillUser.abilities.supportAbilities[3] = [];
      }
      skillUser.abilities.supportAbilities[3].push({
        name: "シルバーフェザー",
        message: function (skillUser) {
          displayMessage("そうびの特性が発動！");
        },
        act: async function (skillUser) {
          applyHeal(skillUser, 60, true);
        },
      });
    },
  },
  sandals: {
    initialAbilities: async function (skillUser) {
      skillUser.attribute.additionalPermanentBuffs.dodgeBuff = { strength: 1, probability: 0.05, noMissDisplay: true };
    },
  },
  clubOrb: {
    initialAbilities: async function (skillUser) {
      skillUser.attribute.additionalPermanentBuffs.martialBarrier = { strength: 1, probability: 0.25, noMissDisplay: true };
    },
  },
  heartOrb: {
    initialAbilities: async function (skillUser) {
      skillUser.attribute.additionalPermanentBuffs.autoRevive = { keepOnDeath: true, strength: 0.5, probability: 0.1, noMissDisplay: true };
    },
  },
};
