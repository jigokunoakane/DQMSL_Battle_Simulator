// ==========================================
// MARK: グローバル状態・定数・環境設定
// ==========================================

const PARTY_SIZE = 5;
const SKILL_SLOT_COUNT = 4;
const DEFAULT_SEED_LIMIT = 120;
const ALLOWED_AI_TYPES = ["ガンガンいこうぜ", "いのちだいじに", "とくぎつかうな"];
const DEFAULT_AI_TYPE = "ガンガンいこうぜ";

const STAT_KEYS = ["HP", "MP", "atk", "def", "spd", "int"];
const SEED_KEYS = ["atk", "def", "spd", "int"];
const SEED_TABLES = {
  atkMain: [4, 0, 10, 0, 10, 0, 10, 0, 6, 0, 6, 0, 6, 0, 4, 0, 2, 0, 2, 0],
  atkHP: [0, 4, 0, 4, 0, 4, 0, 3, 0, 3, 0, 2, 0, 2, 0, 2, 0, 1, 0, 1],
  defMain: [8, 0, 20, 0, 20, 0, 20, 0, 12, 0, 12, 0, 12, 0, 8, 0, 4, 0, 4, 0],
  defHP: [0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 2],
  defMP: [0, 4, 0, 0, 0, 4, 0, 0, 0, 3, 0, 0, 0, 3, 0, 0, 0, 2, 0, 0],
};

const ELEMENTS = [
  { id: "fire", name: "メラ" },
  { id: "ice", name: "ヒャド" },
  { id: "thunder", name: "ギラ" },
  { id: "wind", name: "バギ" },
  { id: "io", name: "イオ" },
  { id: "light", name: "デイン" },
  { id: "dark", name: "ドルマ" },
];
const ALL_ELEMENTS = ELEMENTS.map((element) => element.id);
const ELEMENT_NAMES = Object.fromEntries(ELEMENTS.map(({ id, name }) => [id, name]));

const FAMILY_SKILLS = {
  ドラゴン: ["テンペストブレス", "ほとばしる暗闇", "竜の呪文見切り"],
  ゾンビ: ["ヴェレマータ", "防壁反転"],
  悪魔: ["イオナルーン", "冷酷な氷撃"],
  スライム: ["アイアンゲイザー", "ふしぎなとばり"],
  魔獣: ["ラピッドショット", "聖なる息吹"],
  自然: ["やすらぎの光", "天光の裁き"],
  物質: ["れっぱの息吹", "氷撃波", "リベンジアーツ"],
};

const FAMILY_SKILLS_RANK_S = {
  ゾンビ: ["ポイズンバースト", "ザラキーマ"],
  悪魔: ["ギラマータ"],
  魔獣: ["一刀両断"],
  物質: ["プロト・スターフレア", "ピオラ"],
};

const SUPER_SKILLS = [
  "メゾラゴン",
  "メラゾロス",
  "バギラ",
  "昇天斬り",
  "おぞましいおたけび",
  "天の裁き",
  "ダイヤモンドダスト",
  "スパークふんしゃ",
  "体技封じの息",
  "キャンセルステップ",
  "体砕きの斬舞",
  "ミラクルムーン",
  "ダメージバリア",
  "防刃の守り",
  "精霊の守り・強",
  "タップダンス",
  "マインドバリア",
  "メラシールド",
  "ピオリム",
  "バイシオン",
  "バイキルト",
  "インテラ",
  "スクルト",
  "マジックバリア",
  "フバーハ",
  "ベホマラー",
  "ベホマ",
  "ザオリク",
  "ザオラル",
  "リザオラル",
  "光のはどう",
  "斬撃よそく",
  "体技よそく",
  "踊りよそく",
  "マホカンタ",
  "おいかぜ",
  "イオナズン",
  "ジゴデイン",
  "サイコキャノン",
  "パンプキンタイフーン",
  "しゃくねつ",
  "ボイドブレス",
  "パニッシュメント",
  "ジゴスパーク",
  "スパークショット",
  "聖魔拳",
  "聖魔斬",
  "閃光斬",
  "ギガブレイク",
  "炸裂斬",
  "獄炎斬り",
  "氷獄斬り",
  "轟雷斬り",
  "暴風斬り",
  "爆砕斬り",
  "極光斬り",
  "暗獄斬り",
];

const COLLAB_SKILLS = {
  DQMAS: ["竜の眼光", "カオスストーム", "ゆうきの旋風", "ほうしの嵐", "息よそく", "クラスマダンテ", "がんせきおとし", "ステテコダンス", "ベホイマ", "封印の光"],
  ダイの大冒険: ["息よそく", "ミナカトール", "いやしの光", "黒くかがやく闇", "一刀両断", "ギラマータ", "イオマータ", "バギマータ", "極大消滅呪文", "ボイドブレス"],
  FFBE: ["メテオ", "アレイズ", "レイズ", "カウンター", "エスナガ", "プリズムヴェール", "ヘイスト", "雷電波", "ブラスター", "ホーリー", "フレア"],
};

const NO_FAMILY_SKILL_MONSTERS = ["ルバンカ", "タイプG"];
const NO_SUPER_OPT_MONSTERS = ["タイプG"];

const ABNORMALITY_MESSAGES = {
  stoned: "鉄のようになり みがまえている！",
  paralyzed: "からだがしびれて動けない！",
  asleep: "ねむっている！",
  confused: "こんらんしている！",
  fear: "動きを ふうじられている！",
  tempted: "動きを ふうじられている！",
  sealed: "動きを ふうじられている！",
  boogieCurseSubstituting: "動きを ふうじられている！",
};

const ABNORMALITY_BUFF_NAMES = {
  // powerChargeなど
  // damageLimit: `被ダメージ上限値${buffData.strength}`
  // statusLock: "状態変化を封じる",
  // familybuff
  // dodgeBuff
  spellSeal: "呪文封じ",
  breathSeal: "息封じ",
  slashSeal: "斬撃封じ",
  martialSeal: "体技封じ",
  fear: "行動停止",
  tempted: "みりょう",
  sealed: "封印",
  asleep: "眠り",
  confused: "混乱",
  paralyzed: "マヒ",
  stoned: "石化",
  dazzle: "マヌーサ",
  poisoned: "毒",
  dotDamage: "継続ダメージ",
  dotMPDamage: "継続MPダメージ",
  HPabsorption: "HP吸収",
  MPabsorption: "MP吸収",
  healBlock: "回復封じ",
  reviveBlock: "蘇生封じ",
  zombifyBlock: "執念封じ",
  murakumo: "息被ダメージ上昇",
  manaReduction: "呪文ダメージ50%減少", // 浸食 闇討ち 宵 深淵の儀式
  powerWeaken: "攻撃ダメージ50%減少", // 浸食 邪悪な灯火
  autoRevive: "自動復活",
  sacredBarrier: "状態異常無効",
  confusionBarrier: "混乱無効",
  mindBarrier: "行動停止無効",
  spellEvasion: "呪文無効",
  slashEvasion: "斬撃無効",
  martialEvasion: "体技無効",
  breathEvasion: "息無効",
  ritualEvasion: "儀式無効",
  danceEvasion: "踊り無効",
  spellReflection: "呪文反射",
  slashReflection: "斬撃反射",
  martialReflection: "体技反射",
  breathReflection: "息反射",
  ritualReflection: "儀式反射",
  danceReflection: "踊り反射",

  continuousHealing: "HP継続回復",
  continuousMPHealing: "MP継続回復",
};

const PARTY_STORAGE_KEY = "gp_simulator_parties";

function generatePartyId() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `party_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
}

function createEmptyParty() {
  return Array(PARTY_SIZE).fill(null);
}

const MAX_PARTY_NAME_LENGTH = 30;
function normalizePartyName(rawName) {
  if (typeof rawName !== "string") return "";
  return Array.from(rawName.trim()).slice(0, MAX_PARTY_NAME_LENGTH).join("");
}

function createPartyEntry(members = createEmptyParty(), name = "") {
  return {
    id: generatePartyId(),
    name: normalizePartyName(name),
    members,
  };
}

// 編成本体: Array<{ id: string, members: Array<MonsterBuildConfig | null> }>（上限なし・共通プール）
let partyPool = [createPartyEntry()];

// --- 編成画面の一時状態 ---
let currentPlayer = "A";
let selectingPartyId = partyPool[0].id;
let playerASelectedPartyId = null;
let playerBSelectedPartyId = null;
let playerASelectedPartyConfig = null;
let playerBSelectedPartyConfig = null;
// モンスター・装備選択時、選択中のmonster番号を記録
let selectingMonsterNum = 0;
let selectingGearNum = 0;
let currentTab = 0;

// --- 戦闘画面の一時状態 ---
/** @type {any[]} */
const parties = [];
let currentMonsterIndex = 0;
let currentTeamIndex = 0;
const presetCommands = [];
let gameRule = [];
/** @type {{ turnNum: number, [key: string]: any }} */
let fieldState = {};
let turnOrder = [];
let deathActionQueue = [];
let isProcessingDeathAction = false;

const imageCache = {};
// 各モンスターのバフ表示を管理するオブジェクト
const buffDisplayTimers = new Map();
// あとはmonster dataとskill dataと装備data および各種特性関数

// アクティブなsleep関数の情報を格納するSet
const sleepResolvers = new Set();
let isSkipMode = false;
// sleep関数にかける倍率
let waitMultiplier = 1;

// preloadしたかどうかのフラグ
let hasPreloadedImages = false;

let YTplayer;
// iframe要素への参照を保持
let iframe;

const gameRuleData = [
  {
    name: "毎ターン特技シャッフル",
    executeAfterAbilities: true, // supportやattackによる変身後に実行
    act: function () {
      for (const party of parties) {
        for (const monster of party) {
          const availableSkills = getAvailableSkillsForOthers();
          const selectedSkills = new Set(); // 重複を許さない集合
          // 4つ選ばれるまで繰り返す
          while (selectedSkills.size < SKILL_SLOT_COUNT) {
            const randomIndex = Math.floor(Math.random() * availableSkills.length);
            selectedSkills.add(availableSkills[randomIndex].name);
          }
          monster.skill = Array.from(selectedSkills);
        }
      }
    },
  },
  {
    name: "つねに反射封じの霧",
    turn: 1,
    act: function () {
      insertAll({ disableReflection: { keepOnDeath: true } });
    },
  },
  {
    name: "黒い霧(マホトーン)",
    turn: 1,
    act: function () {
      insertAll({ spellSeal: { keepOnDeath: true, unDispellableByRadiantWave: true } });
    },
  },
  {
    name: "白い霧(体技封じ)",
    turn: 1,
    act: function () {
      insertAll({ martialSeal: { keepOnDeath: true, unDispellableByRadiantWave: true } });
    },
  },
  {
    name: "赤い霧(斬撃封じ)",
    turn: 1,
    act: function () {
      insertAll({ slashSeal: { keepOnDeath: true, unDispellableByRadiantWave: true } });
    },
  },
  {
    name: "息封じの霧",
    turn: 1,
    act: function () {
      insertAll({ breathSeal: { keepOnDeath: true, unDispellableByRadiantWave: true } });
    },
  },
  {
    name: "踊り封じの霧",
    turn: 1,
    act: function () {
      insertAll({ danceSeal: { keepOnDeath: true, unDispellableByRadiantWave: true } });
    },
  },
  {
    name: "つねにとくぎ30%無効",
    turn: 1,
    act: function () {
      insertAll({ skillEvasion: { keepOnDeath: true, strength: 0.3 } });
    },
  },
  {
    name: "いきなりマ素深度1",
    turn: 1,
    act: function () {
      insertAll({ maso: { keepOnDeath: true, strength: 1 } });
    },
  },
  {
    name: "いきなりちからため",
    turn: 1,
    act: function () {
      insertAll({ powerCharge: { strength: 2, duration: 2, durationPolicy: "actionBased" } });
    },
  },
  {
    name: "いきなり魔力覚醒",
    turn: 1,
    act: function () {
      insertAll({ manaBoost: { strength: 2, duration: 2, durationPolicy: "actionBased" } });
    },
  },
  {
    name: "いきなり息をすいこむ",
    turn: 1,
    act: function () {
      insertAll({ breathCharge: { strength: 2, duration: 2, durationPolicy: "actionBased" } });
    },
  },
  {
    name: "いきなり全属性シールド800",
    turn: 1,
    act: function () {
      insertAll({ elementalShield: { targetElement: "all", remain: 800, unDispellable: true, iconSrc: "elementalShieldAll" } });
    },
  },
  {
    name: "いきなり1ターン無属性無効",
    turn: 1,
    act: function () {
      insertAll({ nonElementalResistance: { unDispellable: true, duration: 1, durationPolicy: "roundLimited" } });
    },
  },
  {
    name: "いきなり3ターン無属性50%軽減",
    turn: 1,
    act: function () {
      insertAll({ nonElementalReduction: { unDispellable: true, strength: 0.5, duration: 3, durationPolicy: "roundLimited" } });
    },
  },
  {
    name: "いきなり1ターンさくせん行動",
    turn: 1,
    act: function () {
      insertAll({ aiPursuitCommand: { unDispellable: true, durationPolicy: "roundLimited", duration: 1 } });
    },
  },
  {
    name: "いきなり1ターン一族のうらみ(バグ可能性あり)",
    turn: 1,
    act: function () {
      insertAll({ zombification: { keepOnDeath: true, durationPolicy: "roundLimited", duration: 1, iconSrc: "deathAbility" } });
    },
  },
];

// ==========================================
// MARK: 判定ヘルパー
// ==========================================

function getRandomIntInclusive(min, max) {
  min = Math.ceil(min);
  max = Math.floor(max);
  return Math.floor(Math.random() * (max - min + 1) + min); // The maximum is inclusive and the minimum is inclusive
}

// 系統・種別カウント・状態判定
function isDead(monster) {
  return Boolean(monster.flags?.isDead);
}

function hasAbnormality(monster) {
  for (const key in ABNORMALITY_MESSAGES) {
    if (monster.buffs[key]) return ABNORMALITY_MESSAGES[key];
  }
  return false;
}

function isBreakMonster(monster) {
  return Boolean(monster.subRace?.includes("ブレイク"));
}

function countBreakMonster(party) {
  return party.filter(isBreakMonster).length;
}

// 自分を含めた数 requiredCountが0以下の場合はtrue
function hasEnoughMonstersOfType(party, targetRace, requiredCount) {
  return requiredCount <= 0 || party.filter((m) => m?.race?.includes(targetRace)).length >= requiredCount;
}

// 自分を含め味方内の対象系統数をカウント
function countSameRaceMonsters(skillUser, targetRaceArg = null) {
  const targetRace = targetRaceArg || skillUser.race[0];
  return skillUser.allies.filter((m) => m?.race?.includes(targetRace)).length;
}

function isRubisTarget(monster) {
  const raceName = monster.race[0];
  if (monster.name === "名もなき闇の王") {
    return "hazama";
  } else if (raceName === "超魔王" || raceName === "超伝説") {
    return false;
  } else {
    return raceName;
  }
}

function countRubisTarget(party) {
  let raceSet = new Set();
  for (const teamMonster of party) {
    // 存在確認
    if (Object.keys(teamMonster).length !== 0) {
      const race = isRubisTarget(teamMonster);
      if (race) {
        raceSet.add(race);
      }
    }
  }
  return raceSet.size;
}

// 特技・スキル性質判定
function isDamageExistingSkill(skillInfo) {
  let currentSkill = skillInfo;
  while (currentSkill) {
    if (currentSkill.scalingStat !== "none") {
      return true;
    }
    // 次のスキルがあればループを継続
    if (!currentSkill.followingSkill) break;
    currentSkill = findSkillByName(currentSkill.followingSkill);
  }
  return false;
}

function hasWaveEffect(skillInfo) {
  let currentSkill = skillInfo;
  while (currentSkill) {
    if (currentSkill.waveEffect) {
      return true;
    }
    // 次のスキルがあればループを継続
    if (!currentSkill.followingSkill) break;
    currentSkill = findSkillByName(currentSkill.followingSkill);
  }
  return false;
}

function isNoDamageWaveSkill(skillInfo) {
  return skillInfo.scalingStat === "none" && skillInfo.waveEffect;
}

// みかわし処理対象か判定 賢さ物理以外のratio持ちは全て対象になっている それ以外に固定斬撃全て みかわし可能踊りも対象
function isAvertableSkill(executingSkill) {
  return (
    ["atk", "def", "spd"].includes(executingSkill.scalingStat) ||
    ["キャンセルステップ", "ステテコダンス", "スイートステップ", "魅惑のワルツ"].includes(executingSkill.name) ||
    (executingSkill.scalingStat === "fix" && executingSkill.type === "slash")
  );
}

// followingを遡らず単一の特技について判定 反射条件: 反射持ちかつ、波動系含む反射無視ではないならば
function isSkillReflected(executingSkill, skillTarget) {
  return (
    !skillTarget.buffs.disableReflection &&
    executingSkill.targetTeam === "enemy" &&
    !executingSkill.ignoreReflection &&
    !isNoDamageWaveSkill(executingSkill) &&
    (skillTarget.buffs[executingSkill.type + "Reflection"] || (skillTarget.buffs.slashReflection && skillTarget.buffs.slashReflection.isKanta && executingSkill.type === "notskill"))
  );
}

// 連鎖的に判定 反射表示するかどうかに利用
function isSomeFollowingSkillReflected(skillInfo, skillTarget) {
  if (isSkillReflected(skillInfo, skillTarget)) return true;

  let nextSkill = skillInfo.followingSkill;
  while (nextSkill) {
    const nextSkillInfo = findSkillByName(nextSkill);
    if (!nextSkillInfo) break; // スキルが見つからない場合はループを終了

    if (isSkillReflected(nextSkillInfo, skillTarget)) {
      return true;
    } else {
      nextSkill = nextSkillInfo.followingSkill;
    }
  }
  return false;
}

function getSkillTypeName(skillType) {
  return {
    spell: "呪文",
    slash: "斬撃",
    martial: "体技",
    breath: "息",
    ritual: "儀式",
    dance: "踊り",
  }[skillType];
}

function getAvailableSkillsForOthers() {
  // MP0ではないがランダム付与の対象としない特殊skill additionalVersionも注意
  const unavailableSkillsForOthers = ["神楽の術下位", "ツイスター下位", "キングストーム下位", "ネクロゴンドの衝撃下位", "火竜変化呪文先制"];
  // MP0でも付与して良いもの
  const availableMP0skills = [
    "ひかりのたま",
    "苦悶の魔弾",
    "メラゾブレス",
    "暴れまわる",
    "うちくだく",
    "鬼眼砲",
    "正体をあらわす",
    "紅蓮剣",
    "呪いの爆炎",
    "虚脱のいかずち",
    "葬送の吐息",
    "夢幻のさばき",
  ];

  const availableSkills = skill.filter((skill) => !skill.isCustom && !unavailableSkillsForOthers.includes(skill.name) && (skill.MPcost !== 0 || availableMP0skills.includes(skill.name)));
  return availableSkills;
}

// MPcostを返す スキル選択時と実行時
function calculateMPcost(skillUser, executingSkill) {
  if (executingSkill.MPcostRatio) {
    return Math.floor(skillUser.currentStatus.MP * executingSkill.MPcostRatio); // 現在MPに対する割合 切り捨て
  }
  let calcMPcost = executingSkill.MPcost;
  // メタル
  if (skillUser.buffs.mpCostMultiplier) {
    calcMPcost = Math.ceil(calcMPcost * skillUser.buffs.mpCostMultiplier.strength);
  }
  // 超伝説
  if (skillUser.race.includes("超伝説") && !skillUser.buffs.tagTransformation) {
    calcMPcost = Math.ceil(calcMPcost * 1.2);
  }
  // コツの半減 todo: メゾラにギラコツのMP半減乗ってない
  if (
    (skillUser.buffs.breathEnhancement && executingSkill.type === "breath") ||
    (skillUser.buffs.elementEnhancement && executingSkill.type === "spell" && skillUser.buffs.elementEnhancement.element === executingSkill.element) ||
    (skillUser.buffs.healEnhancement && (executingSkill.targetType === "dead" || executingSkill.isHealSkill))
  ) {
    calcMPcost = Math.floor(calcMPcost * 0.5);
  }
  return calcMPcost;
}

function hasEnoughMpForSkill(skillUser, executingSkill) {
  const mpCost = calculateMPcost(skillUser, executingSkill);
  if (skillUser.currentStatus.MP >= mpCost && !(executingSkill.MPcostRatio && skillUser.currentStatus.MP === 0)) {
    return true;
  } else {
    return false;
  }
}

// 基本的に封じは有効: AI後追加skill 自動発動skillの一部(はどうほう) 反撃系全て 竜の心臓 涼風(どちらかでも封じ状態ならば両方ミス)
// 封じ有効なもののうち、一部はskillではなくabilityのunavailableIfで指定: しのルーレット 極天地(どちらかでも封じ状態ならば両方ミス)
// 封じ無視 引数指定: 自動発動skillの一部(真いては 防衛指令 アスゼロ? 堕天使? ブレイクシステム? 原始の嵐?) 一応死亡時(起爆装置 トラウマ 邪悪な残り火?) オーブのチカラ
// 封じ無視 skipSkillSealCheckに直接指定: AI後追加skill(教団の光) 勇者の家庭教師
function isSkillSealed(skillUser, executingSkill, displaySealedMessage = false) {
  let currentSkill = executingSkill;
  while (currentSkill) {
    if (skillUser.buffs[`${currentSkill.type}Seal`] && !currentSkill.skipSkillSealCheck) {
      if (displaySealedMessage) {
        const arg = `${getSkillTypeName(currentSkill.type)}はふうじこめられている！`;
        console.log(arg);
        displayMessage(arg);
      }
      return true;
    }
    if (currentSkill.followingSkill) {
      currentSkill = findSkillByName(currentSkill.followingSkill);
    } else {
      break;
    }
  }
  return false;
}

function cannotUseSkill(skillUser, skillInfo) {
  return (
    skillUser.flags.unavailableSkills.includes(skillInfo.name) ||
    isSkillSealed(skillUser, skillInfo) ||
    !hasEnoughMpForSkill(skillUser, skillInfo) ||
    Boolean(skillInfo.substituteParams && (skillUser.flags.isSubstituting || skillUser.flags.hasSubstitute || skillUser.buffs.substituteSeal))
  );
}

function getNormalAttackName(skillUser) {
  let NormalAttackName = "通常攻撃";
  // 上から優先的に処理して当てはまったらその時点で確定
  if (skillUser.gear?.name === "心砕きのヤリ") {
    NormalAttackName = "心砕き攻撃";
  } else if (skillUser.gear?.name === "昇天のヤリ") {
    NormalAttackName = "昇天槍攻撃";
  } else if (skillUser.gear?.name === "系統爪ザキ" || skillUser.gear?.name === "系統爪ザキ&防御力20%") {
    NormalAttackName = "通常攻撃ザキ攻撃";
  } else if (skillUser.gear?.name === "キラーピアス" || skillUser.gear?.name === "源氏の小手") {
    NormalAttackName = "はやぶさ攻撃弱";
  } else if (skillUser.gear?.name === "おうごんのツメ") {
    NormalAttackName = "おうごんのツメ攻撃";
  } else if (skillUser.gear?.name === "ハザードネイル") {
    NormalAttackName = "ハザードネイル攻撃";
  } else if (skillUser.gear?.name === "ファルコンクロー") {
    NormalAttackName = "ファルコンクロー攻撃";
  } else if (skillUser.gear?.name === "メガトンハンマー") {
    NormalAttackName = "通常攻撃アイアンヒット";
  } else if (skillUser.buffs.alwaysCrit) {
    NormalAttackName = "会心通常攻撃";
  } else if (skillUser.buffs.speedBasedAttack) {
    NormalAttackName = "魔獣の追撃";
  } else if (skillUser.race.includes("ゾンビ") && skillUser.allies.some((monster) => monster.name === "スカルスパイダー")) {
    NormalAttackName = "一族のけがれ攻撃";
  } else if (skillUser.flags.orugoDeleteUnbreakableAttack) {
    NormalAttackName = "通常攻撃時くじけぬ心を解除";
  } else if (skillUser.name === "守護神ゴーレム") {
    NormalAttackName = "防御力依存攻撃";
  } else if (skillUser.name === "ファイナルウェポン") {
    NormalAttackName = "アサルトシステム";
  } else if (skillUser.name === "凶帝王エスターク") {
    NormalAttackName = "イオ系攻撃";
  } else if (skillUser.name === "魔界の神バーン" && skillUser.buffs.vearnBarrier) {
    NormalAttackName = "絶大な力";
  } else if (skillUser.flags.abanTransformed && skillUser.name === "大勇者と超魔の武人") {
    NormalAttackName = "アバン通常攻撃息";
  } else if (skillUser.name === "新生転生マジェス・ドレアム") {
    NormalAttackName = "悪夢の追撃";
  }
  return NormalAttackName;
}

function getCooperationMultiplier(count) {
  if (!count || count < 1) return 1;
  return {
    1: 1,
    2: 1.2,
    3: 1.3,
    4: 1.4,
    5: 1.5,
  }[Math.min(count, 5)];
}

/**
 * 生存している味方を取得する（デフォルトは亡者を除外）
 * @param {any} monster
 * @param {{ excludeSelf?: boolean, id?: string, name?: string, includeZombie?: boolean }} [options]
 */
function getActiveAllies(monster, options = {}) {
  const { excludeSelf = false, id, name, includeZombie = false } = options;
  return monster.allies.filter((m) => {
    if (isDead(m)) return false;
    if (!includeZombie && m.flags.isZombie) return false;
    if (excludeSelf && m === monster) return false;
    if (id !== undefined && m.id !== id) return false;
    if (name !== undefined && m.name !== name) return false;
    return true;
  });
}

/**
 * 味方から指定した名前のモンスターを検索する
 * @param {any} monster
 * @param {string} name
 */
function findAllyByName(monster, name) {
  return monster.allies.find((m) => m.name === name);
}

/**
 * モンスターの所持スキル内の特定スキル名を置換する
 * @param {any} monster
 * @param {string} targetSkillName
 * @param {string} newSkillName
 */
function replaceMonsterSkill(monster, targetSkillName, newSkillName) {
  for (let i = 0; i < monster.skill.length; i++) {
    if (monster.skill[i] === targetSkillName) {
      monster.skill[i] = newSkillName;
    }
  }
}

// isDeadもZombieも持たないランダムな味方を返す
function getRandomLivingPartyMember(skillUser) {
  const livingMembers = getActiveAllies(skillUser);

  if (livingMembers.length === 0) {
    return null; // 生きているメンバーがいない場合はnullを返す
  }

  const randomIndex = Math.floor(Math.random() * livingMembers.length);
  return livingMembers[randomIndex];
}

// 使用不可の場合true
function isSkillUnavailableForAI(skillName) {
  const skillInfo = findSkillByName(skillName);
  if (!skillInfo) return true;

  const unavailableSkillsOnAI = [
    "エンドブレス",
    "ツイスター",
    "ツイスター下位",
    "神楽の術",
    "神楽の術下位",
    "閃く短刀",
    "キングストーム",
    "キングストーム下位",
    "ミナデイン",
    "ダークミナデイン",
    "グランドショット",
    "ビッグバンバースト",
    "会心斬",
    "真・獣王会心撃",
    "けがれの封印",
    "苦悶の魔弾",
    "メドローア",
    "禁呪マダンテ",
    "クロスマダンテ",
    "圧縮マダンテ",
    "呪いのベホマズン",
    "死神の大鎌",
    "凶帝王の双閃",
    "バイオスタンプ",
    "覇者の竜牙",
    "第三の瞳",
    "ギガ・マホトラ",
    "ギガ・マホヘル",
    "究極の絶技",
    "いやしの雨",
    "きょうふのはもん",
    "超はどうほう",
    "ブラックジョーク",
    "ミールストーム",
    "たいあたり",
    "リザオラル", // isHealSkillを指定しているため、いのちだいじに使用特技に対象に選ばれることを仮防止
  ];
  const availableFollowingSkillsOnAI = ["必殺の双撃", "無双のつるぎ", "いてつくマヒャド"];
  return (
    unavailableSkillsOnAI.includes(skillName) ||
    isNoDamageWaveSkill(skillInfo) ||
    skillInfo.order !== undefined ||
    skillInfo.isOneTimeUse ||
    (skillInfo.followingSkill && !availableFollowingSkillsOnAI.includes(skillName))
  );
}

// ==========================================
// MARK: パーティ編成
// ==========================================

const MONSTERS_WITH_DESCRIPTION = ["新生イブール", "強新生アウルート", "新生転生マジェス・ドレアム", "殺りくの神ダークドレアム"];

/**
 * プリセット編成定義（すべて MonsterBuildConfig 互換オブジェクト配列で統一）
 * buttonId をそのままキーにしてイベント登録する
 */
const PARTY_PRESETS = {
  dragonParty: [{ id: "masudora" }, { id: "summerShinri" }, { id: "summerAnlucia", gear: "killerPierce" }, { id: "orochi", skills: { 3: "防刃の守り" } }, { id: "voruka" }],
  yuzupa: [{ id: "world" }, { id: "choNerugeru", gear: "funkiNail" }, { id: "choErugi", gear: "holyKingShield" }, { id: "ifShiva", skills: { 3: "プリズムヴェール" } }, { id: "skullKnight" }],
  siragapa: [
    {
      id: "world",
      gear: "funkiNail",
      skills: { 3: "防刃の守り" },
    },
    { id: "choErugi" },
    { id: "soshiden" },
    {
      id: "dream",
      skills: { 3: "体砕きの斬舞" },
    },
    {
      id: "skullKnight",
      skills: { 3: "体技封じの息" },
    },
  ],
  omuRapu: [{ id: "choOmudo" }, { id: "choRapu" }, { id: "esta" }, { id: "dogu" }, { id: "titus", gear: "clownHat" }],
  omuoru: [{ id: "choOmudo" }, { id: "choOrugo" }, { id: "nadoraga" }, { id: "dogu" }, { id: "titus" }],
  marita: [{ id: "choOmudo", gear: "hazamaSpear" }, { id: "zoma" }, { id: "ryuou" }, { id: "titus" }, { id: "oriharu" }],
  demonParty: [{ id: "tanisu" }, { id: "dhuran" }, { id: "rogos" }, { id: "summerGraytzel" }, { id: "zuisho" }],
  beastParty: [{ id: "kingAzurail" }, { id: "gorago" }, { id: "tenkai" }, { id: "reopa" }, { id: "kingReo" }],
  slimeParty: [{ id: "goddess" }, { id: "suraHero", gear: "metalNail" }, { id: "suraGirl" }, { id: "suraBlaster" }, { id: "haguki" }],
  slimehazama: [{ id: "goddess" }, { id: "suraHero" }, { id: "hazama" }, { id: "dorameta" }, { id: "haguki" }],
  materialParty: [{ id: "matter" }, { id: "him" }, { id: "finalWeapon" }, { id: "castle" }, { id: "golem" }],
  naturalParty: [{ id: "poseidon" }, { id: "kashal" }, { id: "summerGemma" }, { id: "amakamu" }, { id: "oshabo" }],
  zombieParty: [{ id: "skullSpider" }, { id: "barazon" }, { id: "razama" }, { id: "maencho" }, { id: "desuso" }],
  masoParty: [
    { id: "garumazzo" },
    { id: "garumazard" },
    { id: "cursedBuon" },
    {
      id: "cursedRaio",
      gear: "hazardNail",
      skills: { 3: "けがれた狂風" },
    },
    { id: "cursedUltraMetakin" },
  ],
};

// --- データ正規化・展開・シリアライズ ---

function getDefaultGearId(base) {
  return base.defaultGear && findGearById(base.defaultGear) ? base.defaultGear : null;
}

function getDefaultSkills(base) {
  return Array.from({ length: SKILL_SLOT_COUNT }, (_, i) => base.initialSkill[i] ?? "");
}

function getDefaultDisabledSkills(base, skills) {
  const rawDisabled = Array.isArray(base.initialAIDisabledSkills) ? base.initialAIDisabledSkills : [];
  return [...new Set(rawDisabled.filter((name) => typeof name === "string" && skills.includes(name)))];
}

function getDefaultAiType(base) {
  return ALLOWED_AI_TYPES.includes(base.defaultAiType) ? base.defaultAiType : DEFAULT_AI_TYPE;
}

function areStringSetsEqual(a, b) {
  const setA = new Set(a);
  const setB = new Set(b);
  if (setA.size !== setB.size) return false;
  for (const item of setA) {
    if (!setB.has(item)) return false;
  }
  return true;
}

/**
 * 種振りを 0〜100 の5刻みかつ seedLimit 以内に正規化する
 */
function normalizeSeed(rawSeed, baseSeed, seedLimit) {
  let remaining = Math.max(0, Math.floor(seedLimit / 5) * 5);
  const hasRawSeed = isPlainObject(rawSeed);
  const normalized = {};

  for (const key of SEED_KEYS) {
    const sourceVal = hasRawSeed ? (rawSeed[key] ?? 0) : (baseSeed?.[key] ?? 0);
    const rawVal = Number(sourceVal);
    const snapped = Number.isFinite(rawVal) ? Math.max(0, Math.min(100, Math.floor(rawVal / 5) * 5)) : 0;
    const clamped = Math.min(snapped, remaining);
    normalized[key] = clamped;
    remaining -= clamped;
  }

  return normalized;
}

/**
 * 1枠分の編成データを検証・正規化して MonsterBuildConfig (または null) を返す
 */
function normalizeBuildEntry(rawEntry) {
  if (!rawEntry || typeof rawEntry !== "object" || typeof rawEntry.id !== "string") {
    return null;
  }

  const base = findMonsterById(rawEntry.id);
  if (!base) {
    return null;
  }

  // gear: undefined ならマスタの defaultGear、null なら装備なし、文字列なら存在確認して設定
  let gearId = null;
  if (rawEntry.gear === undefined) {
    gearId = getDefaultGearId(base);
  } else if (typeof rawEntry.gear === "string" && findGearById(rawEntry.gear)) {
    gearId = rawEntry.gear;
  }

  const seedLimit = base.seedLimit ?? DEFAULT_SEED_LIMIT;
  const seed = normalizeSeed(rawEntry.seed, base.seed, seedLimit);

  // skills: 変更スロットのみのインデックスマップ（例: { "3": "防刃の守り" }）から配列へ展開
  const rawSkills = isPlainObject(rawEntry.skills) ? rawEntry.skills : null;
  const skills = Array.from({ length: SKILL_SLOT_COUNT }, (_, i) => {
    const rawSkill = rawSkills && Object.prototype.hasOwnProperty.call(rawSkills, i) ? rawSkills[i] : undefined;
    if (typeof rawSkill === "string" && findSkillByName(rawSkill)) {
      return rawSkill;
    }
    return base.initialSkill[i] ?? "";
  });

  const disabledSkills = Array.isArray(rawEntry.disabledSkills)
    ? [...new Set(rawEntry.disabledSkills.filter((name) => typeof name === "string" && skills.includes(name)))]
    : getDefaultDisabledSkills(base, skills);

  const fallbackAiType = getDefaultAiType(base);
  const aiType = ALLOWED_AI_TYPES.includes(rawEntry.aiType) ? rawEntry.aiType : fallbackAiType;

  return {
    id: base.id,
    gear: gearId,
    seed,
    skills,
    disabledSkills,
    aiType,
  };
}

function normalizeParty(rawParty) {
  if (!Array.isArray(rawParty)) return createEmptyParty();
  return Array.from({ length: PARTY_SIZE }, (_, i) => normalizeBuildEntry(rawParty[i]));
}

function getPartyById(partyId) {
  return partyPool.find((party) => party.id === partyId) ?? null;
}

function getPartyIndexById(partyId) {
  return partyPool.findIndex((party) => party.id === partyId);
}

function getCurrentParty() {
  return getPartyById(selectingPartyId) ?? partyPool[0];
}

function getCurrentMembers() {
  return getCurrentParty()?.members ?? [];
}

function getPartyDisplayName(party, index = getPartyIndexById(party?.id)) {
  const name = normalizePartyName(party?.name);
  return name || `パーティ${index >= 0 ? index + 1 : 1}`;
}

function isPartyEmpty(party) {
  return !party?.members?.some(Boolean);
}

/**
 * name を除くパーティ内容の一致判定用キーを生成する（disabledSkills の順序は無視・パーティ名は無視）
 */
function getPartyContentSignature(members) {
  const normalized = members.map((entry) => {
    if (!entry) return null;
    return [entry.id, entry.gear ?? null, SEED_KEYS.map((key) => entry.seed[key] ?? 0), entry.skills, [...entry.disabledSkills].sort(), entry.aiType];
  });
  return JSON.stringify(normalized);
}

/**
 * 種の増分を計算
 */
function calcSeedIncrement(seed) {
  const sum = (limit, arr) => {
    const safeLimit = Math.max(0, Math.min(Math.floor(limit), arr.length));
    let total = 0;
    for (let i = 0; i < safeLimit; i++) total += arr[i];
    return total;
  };
  const limits = {
    atk: seed.atk / 5,
    def: seed.def / 5,
    spd: seed.spd / 5,
    int: seed.int / 5,
  };
  return {
    HP: sum(limits.atk, SEED_TABLES.atkHP) + sum(limits.def, SEED_TABLES.defHP) + sum(limits.spd, SEED_TABLES.defMP),
    MP: sum(limits.def, SEED_TABLES.defMP) + sum(limits.spd, SEED_TABLES.defHP) + sum(limits.int, SEED_TABLES.atkHP),
    atk: sum(limits.atk, SEED_TABLES.atkMain),
    def: sum(limits.def, SEED_TABLES.defMain),
    spd: sum(limits.spd, SEED_TABLES.atkMain),
    int: sum(limits.int, SEED_TABLES.defMain),
  };
}

function calcDisplayStatus(baseStatus, seedIncrement, gearData) {
  const gearStatus = gearData?.status || {};
  const displayStatus = {};
  for (const key of STAT_KEYS) {
    displayStatus[key] = baseStatus[key] + seedIncrement[key] + (gearStatus[key] || 0);
  }
  return displayStatus;
}

/**
 * 保存用の MonsterBuildConfig から表示・戦闘用の展開オブジェクトを生成（マスタ非破壊）
 */
function resolveBuildEntry(entry) {
  const base = findMonsterById(entry?.id);
  if (!base) return null;

  const monster = structuredClone(base);
  const gearData = entry.gear ? findGearById(entry.gear) : null;
  monster.gear = gearData ? structuredClone(gearData) : null;

  monster.seed = { ...entry.seed };
  monster.seedIncrement = calcSeedIncrement(entry.seed);
  monster.defaultSkill = [...entry.skills];
  monster.disabledSkillsByPlayer = [...entry.disabledSkills];
  monster.defaultAiType = entry.aiType;
  monster.displayStatus = calcDisplayStatus(monster.status, monster.seedIncrement, monster.gear);

  return monster;
}

function resolveParty(partyConfig) {
  return partyConfig.filter(Boolean).map(resolveBuildEntry).filter(Boolean);
}

/**
 * 戦闘ロジック（parties[0] / parties[1]）へ渡す独立パーティ配列を構築
 */
function buildBattleParty(partyConfig) {
  return resolveParty(partyConfig);
}

// --- エクスポート / インポート / localStorage 用API ---

function compactSeed(seed, defaultSeed) {
  const isSame = SEED_KEYS.every((key) => (seed[key] ?? 0) === (defaultSeed[key] ?? 0));
  if (isSame) return undefined;

  // 読み込み時、seed オブジェクトがあれば未指定キーは 0 扱いになるため非ゼロのみ出力する
  const compacted = {};
  for (const key of SEED_KEYS) {
    const val = seed[key] ?? 0;
    if (val !== 0) {
      compacted[key] = val;
    }
  }
  return compacted;
}

function compactSkills(skills, defaultSkills) {
  const compacted = {};
  let hasDiff = false;

  for (let i = 0; i < SKILL_SLOT_COUNT; i++) {
    const skillName = skills[i] ?? "";
    if (skillName !== defaultSkills[i]) {
      compacted[i] = skillName;
      hasDiff = true;
    }
  }

  return hasDiff ? compacted : undefined;
}

function compactBuildEntry(entry) {
  const base = findMonsterById(entry?.id);
  if (!base) return null;

  const compact = { id: base.id };

  const defaultGearId = getDefaultGearId(base);
  if (entry.gear !== defaultGearId) {
    compact.gear = entry.gear;
  }

  const seedLimit = base.seedLimit ?? DEFAULT_SEED_LIMIT;
  const defaultSeed = normalizeSeed(null, base.seed, seedLimit);
  const compactedSeed = compactSeed(entry.seed, defaultSeed);
  if (compactedSeed !== undefined) {
    compact.seed = compactedSeed;
  }

  const defaultSkills = getDefaultSkills(base);
  const compactedSkills = compactSkills(entry.skills, defaultSkills);
  if (compactedSkills !== undefined) {
    compact.skills = compactedSkills;
  }

  const defaultDisabled = getDefaultDisabledSkills(base, entry.skills);
  if (!areStringSetsEqual(entry.disabledSkills, defaultDisabled)) {
    compact.disabledSkills = [...entry.disabledSkills];
  }

  const defaultAiType = getDefaultAiType(base);
  if (entry.aiType !== defaultAiType) {
    compact.aiType = entry.aiType;
  }

  return compact;
}

function compactPartyMembers(members) {
  const compacted = members.map((entry) => (entry ? compactBuildEntry(entry) : null));
  while (compacted.length > 0 && compacted[compacted.length - 1] === null) {
    compacted.pop();
  }
  return compacted;
}

function compactPartyEntry(party) {
  const members = compactPartyMembers(party.members);
  const name = normalizePartyName(party.name);
  return name ? { name, members } : members;
}

function serializeParties(partiesList) {
  return JSON.stringify(partiesList.map(compactPartyEntry));
}

function isPlainObject(value) {
  return Boolean(value && typeof value === "object" && !Array.isArray(value));
}

function isRawPartyArray(value) {
  return Array.isArray(value) && value.every((entry) => entry === null || isPlainObject(entry));
}

function isRawPartyItem(value) {
  if (isRawPartyArray(value)) return true;
  return isPlainObject(value) && isRawPartyArray(value.members);
}

function normalizePartyItem(rawItem) {
  if (Array.isArray(rawItem)) {
    return { name: "", members: normalizeParty(rawItem) };
  }
  return {
    name: normalizePartyName(rawItem.name),
    members: normalizeParty(rawItem.members),
  };
}

function extractTopLevelJsonArrays(rawText) {
  const arrays = [];
  let i = 0;
  const len = rawText.length;

  while (i < len) {
    if (rawText[i] !== "[") {
      i++;
      continue;
    }

    const start = i;
    let depth = 0;
    let inString = false;
    let escaped = false;
    let closed = false;

    while (i < len) {
      const ch = rawText[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === "\\") {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
      } else {
        if (ch === '"') {
          inString = true;
        } else if (ch === "[") {
          depth++;
        } else if (ch === "]") {
          depth--;
          if (depth === 0) {
            const candidate = rawText.slice(start, i + 1);
            try {
              const parsed = JSON.parse(candidate);
              if (Array.isArray(parsed)) {
                arrays.push(parsed);
                closed = true;
                i++;
                break;
              }
            } catch {
              // 非JSONの `[...]`（メモ等）だった場合は次の文字から探索し直す
              break;
            }
          }
        }
      }
      i++;
    }

    if (!closed) {
      i = start + 1;
    }
  }

  return arrays;
}

function parsePartiesPayload(rawText, { allowEmpty = false } = {}) {
  if (typeof rawText !== "string" || !rawText.trim()) {
    throw new Error("不正な編成データ形式です");
  }

  const jsonArrays = extractTopLevelJsonArrays(rawText);
  const normalized = [];

  for (const parsed of jsonArrays) {
    if (!Array.isArray(parsed) || parsed.length === 0 || !parsed.every(isRawPartyItem)) {
      continue;
    }
    for (const rawItem of parsed) {
      normalized.push(normalizePartyItem(rawItem));
    }
  }

  const filtered = allowEmpty ? normalized : normalized.filter((party) => party.members.some(Boolean));
  if (filtered.length === 0) {
    throw new Error("有効なパーティデータが見つかりませんでした");
  }
  return filtered;
}

function exportPartiesJSON() {
  return serializeParties(partyPool);
}

function importPartiesJSON(jsonString, { save = true } = {}) {
  const normalizedList = parsePartiesPayload(jsonString, { allowEmpty: true });
  const normalizedParties = normalizedList.map((party) => createPartyEntry(party.members, party.name));
  partyPool = normalizedParties.length > 0 ? normalizedParties : [createPartyEntry()];

  if (!getPartyById(playerASelectedPartyId)) playerASelectedPartyId = null;
  if (!getPartyById(playerBSelectedPartyId)) playerBSelectedPartyId = null;

  selectPartyById(partyPool[0].id);

  if (save) {
    savePartiesToStorage();
  }
}

async function writeTextToClipboard(text) {
  if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // 非HTTPS・権限拒否時はフォールバックへ
    }
  }
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.readOnly = true;
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.focus();
  textarea.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    textarea.remove();
  }
}

async function readTextFromClipboard() {
  if (navigator.clipboard && typeof navigator.clipboard.readText === "function") {
    try {
      const text = await navigator.clipboard.readText();
      if (text) return text;
    } catch {
      // 非HTTPS・権限拒否時は prompt へ
    }
  }
  return window.prompt("コピーしたパーティ情報を貼り付けてください");
}

function flashButtonLabel(button, tempLabel, duration = 1200) {
  if (!button) return;
  const originalLabel = button.dataset.originalLabel ?? button.textContent;
  button.dataset.originalLabel = originalLabel;
  button.textContent = tempLabel;
  clearTimeout(Number(button.dataset.flashTimerId || 0));
  button.dataset.flashTimerId = String(
    setTimeout(() => {
      button.textContent = originalLabel;
      delete button.dataset.flashTimerId;
    }, duration),
  );
}

async function copyPartyToClipboard(partyId, buttonEl) {
  const party = getPartyById(partyId);
  if (!party || isPartyEmpty(party)) return;
  const ok = await writeTextToClipboard(serializeParties([party]));
  if (ok) {
    flashButtonLabel(buttonEl, "コピー済");
  } else {
    window.alert("クリップボードへのコピーに失敗しました");
  }
}

async function copyAllPartiesToClipboard(buttonEl) {
  const nonEmptyParties = partyPool.filter((party) => !isPartyEmpty(party));
  if (nonEmptyParties.length === 0) {
    window.alert("コピーできるパーティがありません");
    return;
  }
  const ok = await writeTextToClipboard(serializeParties(nonEmptyParties));
  if (ok) {
    flashButtonLabel(buttonEl, "コピー済");
  } else {
    window.alert("クリップボードへのコピーに失敗しました");
  }
}

async function importPartiesFromClipboard() {
  const rawText = await readTextFromClipboard();
  if (!rawText || !rawText.trim()) return;

  let importedParties;
  try {
    importedParties = parsePartiesPayload(rawText.trim(), { allowEmpty: false });
  } catch (error) {
    window.alert(`読み込みに失敗しました: ${error.message}`);
    return;
  }

  const existingSignatures = new Set(partyPool.filter((party) => !isPartyEmpty(party)).map((party) => getPartyContentSignature(party.members)));
  const newEntries = [];
  let skippedCount = 0;

  for (const party of importedParties) {
    const signature = getPartyContentSignature(party.members);
    if (existingSignatures.has(signature)) {
      skippedCount++;
      continue;
    }
    existingSignatures.add(signature);
    newEntries.push(createPartyEntry(party.members, party.name));
  }

  if (newEntries.length === 0) {
    window.alert("重複するパーティのため、読み込みをスキップしました");
    return;
  }

  if (partyPool.every(isPartyEmpty)) {
    partyPool = newEntries;
  } else {
    partyPool.push(...newEntries);
  }

  selectPartyById(newEntries[0].id);
  savePartiesToStorage();
  renderPartyManagerList();
  scrollPartyCardIntoView(newEntries[0].id);

  if (skippedCount > 0) {
    window.alert(`${newEntries.length}件のパーティを読み込みました（重複のため一部スキップ）`);
  } else {
    window.alert(`${newEntries.length}件のパーティを読み込みました`);
  }
}

function savePartiesToStorage() {
  try {
    localStorage.setItem(PARTY_STORAGE_KEY, exportPartiesJSON());
  } catch (error) {
    console.error("編成データの保存に失敗しました:", error);
  }
}

function loadPartiesFromStorage() {
  try {
    const raw = localStorage.getItem(PARTY_STORAGE_KEY);
    if (!raw) return false;
    importPartiesJSON(raw, { save: false });
    return true;
  } catch (error) {
    console.error("編成データの読み込みに失敗しました:", error);
    return false;
  }
}

// --- ステータス・ウェイト計算ヘルパー ---

// 装備によるステータス倍率増分を取得
function getGearMultiplierBonus(monster, statKey) {
  if (!monster.gear) return 0;

  let bonus = 0;
  const { gear } = monster;

  // 1. 基礎倍率 (既存の statusMultiplier)
  if (gear.statusMultiplier?.[statKey]) {
    bonus += gear.statusMultiplier[statKey];
  }

  // 2. 錬金効果 (素早さ: 特定4系統で +5%)
  if (statKey === "spd" && gear.alchemy) {
    const targetRaces = ["魔獣", "ドラゴン", "ゾンビ", "物質"];
    if (targetRaces.some((r) => monster.race.includes(r))) {
      bonus += 0.05;
    }
  }

  // 3. ハート・ブレイク8%錬金
  if (gear.conditionalMultipliers) {
    for (const cond of gear.conditionalMultipliers) {
      if (cond.stat !== statKey) continue;

      const matchRace = cond.targetRace && monster.race.includes(cond.targetRace);
      const matchBreak = cond.checkBreak && isBreakMonster(monster);

      if (matchRace || matchBreak) {
        bonus += cond.value;
      }
    }
  }

  return bonus;
}

// 装備による固定値加算を取得（パラディンハート等）
function getGearFlatIncrement(monster, statKey) {
  if (!monster.gear?.conditionalIncrements) return 0;

  let increment = 0;
  for (const cond of monster.gear.conditionalIncrements) {
    if (cond.stat === statKey && cond.targetRace && monster.race.includes(cond.targetRace)) {
      increment += cond.value;
    }
  }
  return increment;
}

// リーダー特性による倍率を取得
function getLeaderSkillMultiplier(monster, leaderMonster, statKey, party = []) {
  if (!leaderMonster) return 1;

  // ルビス特殊処理
  if (leaderMonster.name === "大地の精霊ルビス" && (statKey === "HP" || statKey === "spd")) {
    const rate = statKey === "HP" ? 0.1 : 0.03;
    return countRubisTarget(party) * rate + 1;
  }

  const { ls, lsTarget, excludeLsTarget } = leaderMonster;
  if (!ls?.[statKey]) return 1;

  const isTarget = (lsTarget === "all" && (!excludeLsTarget || !monster.race.includes(excludeLsTarget))) || monster.race.includes(lsTarget) || (lsTarget === "break" && isBreakMonster(monster));

  return isTarget ? ls[statKey] : 1;
}

// リーダー特性・装備倍率・固定値加算・HP/MP共通ボーナスを反映した最終ステータスを算出する
function calculateFinalStat(monster, leaderMonster, statKey, party) {
  let multiplier = getLeaderSkillMultiplier(monster, leaderMonster, statKey, party);
  multiplier += getGearMultiplierBonus(monster, statKey);

  if (statKey === "HP" || statKey === "MP") {
    multiplier += 0.04;
  }

  const flatIncrement = getGearFlatIncrement(monster, statKey);
  return Math.ceil(monster.displayStatus[statKey] * multiplier) + flatIncrement;
}

// --- ポップアップ開閉ヘルパー ---

function openOverlay(overlayId, popupId) {
  document.body.classList.add("noScroll");
  document.getElementById(overlayId).style.visibility = "visible";
  document.getElementById(popupId).style.opacity = "1";
}

function closeOverlay(overlayId, popupId) {
  document.body.classList.remove("noScroll");
  document.getElementById(overlayId).style.visibility = "hidden";
  document.getElementById(popupId).style.opacity = "0";
}

// --- 編成画面UI描画 ---

function scrollPartyCardIntoView(partyId) {
  const card = document.querySelector(`.partyManagerCard[data-party-id="${CSS.escape(partyId)}"]`);
  card?.scrollIntoView({ block: "nearest" });
}

function updatePartyIcon(slotIndex) {
  const entry = getCurrentMembers()[slotIndex];
  const iconSrc = entry ? `images/icons/${entry.id}.jpeg` : "images/icons/unselected.jpeg";
  const gearSrc = entry?.gear ? `images/gear/${entry.gear}.jpeg` : "images/gear/unGeared.jpeg";
  document.getElementById(`partyIcon${slotIndex}`).src = iconSrc;
  document.getElementById(`partyGear${slotIndex}`).src = gearSrc;
}

function renderPartyIcons() {
  for (let i = 0; i < PARTY_SIZE; i++) {
    updatePartyIcon(i);
  }
}

function updatePartyManagerButtonLabel() {
  const index = getPartyIndexById(selectingPartyId);
  const party = partyPool[index];
  const btn = document.getElementById("openPartyManagerBtn");
  if (btn) {
    btn.textContent = getPartyDisplayName(party, index);
  }
}

function updateDecidePartyButtonState() {
  const decideBtn = document.getElementById("decideParty");
  if (decideBtn) {
    decideBtn.disabled = !getCurrentMembers().some(Boolean);
  }
}

function openPartyManager() {
  renderPartyManagerList();
  openOverlay("partyManagerOverlay", "partyManagerPopupWindow");
  scrollPartyCardIntoView(selectingPartyId);
}

function renderPartyManagerList() {
  const listEl = document.getElementById("partyManagerList");
  if (!listEl) return;

  const copyAllBtn = document.getElementById("copyAllPartiesBtn");
  if (copyAllBtn) {
    copyAllBtn.disabled = partyPool.every(isPartyEmpty);
  }

  listEl.innerHTML = "";
  const fragment = document.createDocumentFragment();
  const canDelete = partyPool.length > 1;

  partyPool.forEach((party, index) => {
    const isSelected = party.id === selectingPartyId;
    const isPlayerASelected = currentPlayer === "B" && party.id === playerASelectedPartyId;
    const isEmpty = isPartyEmpty(party);

    const selectAndClose = () => {
      selectPartyById(party.id);
      closeOverlay("partyManagerOverlay", "partyManagerPopupWindow");
    };

    const card = document.createElement("div");
    card.className = `partyManagerCard${isSelected ? " selected" : ""}${isPlayerASelected ? " playerASelected" : ""}`;
    card.dataset.partyId = party.id;
    card.addEventListener("click", (event) => {
      if (event.target.closest("button, .partyManagerActions, .partyManagerOrderBtns")) return;
      selectAndClose();
    });

    // 1段目：パーティ名・バッジ ／ 並べ替え（↑↓）
    const header = document.createElement("div");
    header.className = "partyManagerCardHeader";

    const labelWrap = document.createElement("div");
    labelWrap.className = "partyManagerLabelWrap";
    const label = document.createElement("span");
    label.className = "partyManagerCardName";
    label.textContent = getPartyDisplayName(party, index);
    labelWrap.appendChild(label);
    if (isSelected) {
      const badge = document.createElement("span");
      badge.className = "partyManagerSelectedBadge";
      badge.textContent = "選択中";
      labelWrap.appendChild(badge);
    }
    if (isPlayerASelected) {
      const badgeA = document.createElement("span");
      badgeA.className = "partyManagerSelectedBadge partyManagerPlayerABadge";
      badgeA.textContent = "A選択中";
      labelWrap.appendChild(badgeA);
    }

    const orderBtns = document.createElement("div");
    orderBtns.className = "partyManagerOrderBtns";

    const moveUpBtn = document.createElement("button");
    moveUpBtn.className = "partyManagerMoveBtn";
    moveUpBtn.textContent = "↑";
    moveUpBtn.disabled = index === 0;
    moveUpBtn.addEventListener("click", () => moveParty(party.id, -1));

    const moveDownBtn = document.createElement("button");
    moveDownBtn.className = "partyManagerMoveBtn";
    moveDownBtn.textContent = "↓";
    moveDownBtn.disabled = index === partyPool.length - 1;
    moveDownBtn.addEventListener("click", () => moveParty(party.id, 1));

    orderBtns.appendChild(moveUpBtn);
    orderBtns.appendChild(moveDownBtn);

    header.appendChild(labelWrap);
    header.appendChild(orderBtns);

    // 2段目：モンスターアイコン
    const iconsRow = document.createElement("div");
    iconsRow.className = "partyManagerIcons";

    for (let i = 0; i < PARTY_SIZE; i++) {
      const entry = party.members[i];
      const img = document.createElement("img");
      img.className = "partyManagerIcon";
      img.src = entry ? `images/icons/${entry.id}.jpeg` : "images/icons/unselected.jpeg";
      iconsRow.appendChild(img);
    }

    // 3段目：フッター操作ボタン
    const actions = document.createElement("div");
    actions.className = "partyManagerActions";

    const mainActions = document.createElement("div");
    mainActions.className = "partyManagerMainActions";

    const renameBtn = document.createElement("button");
    renameBtn.className = "normalButton partyManagerActionBtn";
    renameBtn.textContent = "名前";
    renameBtn.addEventListener("click", () => renameParty(party.id));

    const copyBtn = document.createElement("button");
    copyBtn.className = "normalButton partyManagerActionBtn";
    copyBtn.textContent = "出力";
    copyBtn.disabled = isEmpty;
    copyBtn.addEventListener("click", () => copyPartyToClipboard(party.id, copyBtn));

    const dupBtn = document.createElement("button");
    dupBtn.className = "normalButton partyManagerActionBtn";
    dupBtn.textContent = "複製";
    dupBtn.disabled = isEmpty;
    dupBtn.addEventListener("click", () => duplicateParty(party.id));

    mainActions.appendChild(renameBtn);
    mainActions.appendChild(copyBtn);
    mainActions.appendChild(dupBtn);

    const delBtn = document.createElement("button");
    delBtn.className = "normalButton partyManagerActionBtn partyManagerDeleteBtn";
    delBtn.textContent = "削除";
    delBtn.disabled = !canDelete;
    delBtn.addEventListener("click", () => deleteParty(party.id));

    actions.appendChild(mainActions);
    actions.appendChild(delBtn);

    card.appendChild(header);
    card.appendChild(iconsRow);
    card.appendChild(actions);
    fragment.appendChild(card);
  });

  listEl.appendChild(fragment);
}

function setTabActive(targetTabNum) {
  const tabButtons = document.querySelectorAll(".eachTab");
  tabButtons.forEach((tabButton, index) => {
    const isSelected = index === targetTabNum;
    tabButton.classList.toggle("selectedTab", isSelected);
    tabButton.textContent = isSelected ? "表示中" : "詳細";
  });
}

function disableSeedSelect(disabled) {
  document.querySelectorAll(".selectSeed, select.changeSkill, #changeDefaultAiType").forEach((element) => {
    element.disabled = disabled;
  });
  syncSkillPickerTriggers();
}

function calculateWeight(resolvedParty = resolveParty(getCurrentMembers())) {
  let weightSum = 0;
  for (const monster of resolvedParty) {
    weightSum += monster.weight;
    const gearData = monster.gear;
    if (gearData && !gearData.noWeightMonsters?.includes(monster.name) && !(gearData.noWeightSubRace && monster.subRace?.includes(gearData.noWeightSubRace))) {
      weightSum += gearData.weight;
    }
  }
  document.getElementById("weightSum").textContent = `w${weightSum}`;
}

function displayGearIncrement(gearData = null) {
  STAT_KEYS.forEach((statName) => {
    const elem = document.getElementById(`statusInfoGearIncrement${statName}`);
    const statusValue = gearData?.status?.[statName] || 0;
    if (statusValue !== 0) {
      elem.style.visibility = "visible";
      elem.textContent = statusValue > 0 ? `(+${statusValue})` : `(${statusValue})`;
    } else {
      elem.style.visibility = "hidden";
      elem.textContent = "0";
    }
  });
}

function updateSeedOptionLimits(seed, seedLimit) {
  const totalSeed = SEED_KEYS.reduce((sum, key) => sum + seed[key], 0);
  const remaining = seedLimit - totalSeed;

  SEED_KEYS.forEach((key) => {
    const selectEl = document.getElementById(`selectSeed${key}`);
    const newLimit = remaining + seed[key];
    for (let i = 0; i < selectEl.options.length; i++) {
      selectEl.options[i].disabled = Number(selectEl.options[i].value) > newLimit;
    }
  });
}

function renderStatusPanel() {
  const members = getCurrentMembers();
  const entry = members[currentTab];
  if (!entry) return;

  const resolvedParty = [];
  let resolved = null;
  for (let i = 0; i < PARTY_SIZE; i++) {
    const item = members[i];
    if (!item) continue;
    const monster = resolveBuildEntry(item);
    if (!monster) continue;
    resolvedParty.push(monster);
    if (i === currentTab) resolved = monster;
  }
  if (!resolved) return;

  // 種セレクト上限の更新
  const seedLimit = resolved.seedLimit ?? DEFAULT_SEED_LIMIT;
  updateSeedOptionLimits(entry.seed, seedLimit);

  // 各種数値表示
  STAT_KEYS.forEach((key) => {
    document.getElementById(`statusInfoSeedIncrement${key}`).textContent = `(+${resolved.seedIncrement[key]})`;
    document.getElementById(`statusInfoDisplayStatus${key}`).textContent = resolved.displayStatus[key];
  });

  displayGearIncrement(resolved.gear);
  calculateWeight(resolvedParty);

  const leaderMonster = resolvedParty[0];
  const predictedSpeed = calculateFinalStat(resolved, leaderMonster, "spd", resolvedParty);
  document.getElementById("predictedSpeed").textContent = predictedSpeed;
}

function buildOptGroup(label, skillNames) {
  const group = document.createElement("optgroup");
  group.label = label;
  for (const name of skillNames) {
    const option = document.createElement("option");
    option.value = name;
    option.text = name;
    group.appendChild(option);
  }
  return group;
}

const SKILL_TYPE_FILTERS = [
  { id: "spell", name: "呪文" },
  { id: "slash", name: "斬撃" },
  { id: "martial", name: "体技" },
  { id: "breath", name: "息" },
  { id: "ritual", name: "儀式" },
  { id: "dance", name: "踊り" },
];

const SKILL_ROLE_FILTERS = [
  { id: "attack", name: "攻撃" },
  { id: "abnormality", name: "状態異常" },
  { id: "support", name: "補助" },
  { id: "heal", name: "回復" },
  { id: "special", name: "特殊" },
];

const SKILL_TARGET_FILTERS = [
  { id: "all", name: "全体" },
  { id: "random", name: "ランダム" },
  { id: "single", name: "単体" },
  { id: "ally", name: "味方" },
  { id: "revive", name: "蘇生" },
];

const SKILL_ROLE_NAMES = Object.fromEntries(SKILL_ROLE_FILTERS.map(({ id, name }) => [id, name]));
const SKILL_TARGET_NAMES = Object.fromEntries(SKILL_TARGET_FILTERS.map(({ id, name }) => [id, name]));

const skillPickerState = {
  slotIndex: 0,
  category: "all",
  role: "all",
  type: "all",
  element: "all",
  target: "all",
  query: "",
  filtersOpen: false,
  categories: [],
  items: [],
  uniqueItems: [],
  initialized: false,
  dom: null,
};

function normalizeSearchText(text) {
  return String(text ?? "")
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u30a1-\u30f6]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0x60))
    .trim();
}

function getSkillTargetTags(skillInfo) {
  if (!skillInfo) return [];
  const tags = [];
  const isRevive = skillInfo.targetType === "dead" || Boolean(skillInfo.reviveParams) || Boolean(skillInfo.appliedEffect?.autoRevive);

  if (skillInfo.targetType === "all" || (skillInfo.targetType === "field" && isRevive)) {
    tags.push("all");
  }
  if (skillInfo.targetType === "random") {
    tags.push("random");
  }
  if (skillInfo.targetType === "single") {
    tags.push("single");
  }
  if (skillInfo.targetTeam === "ally" || isRevive) {
    tags.push("ally");
  }
  if (isRevive) {
    tags.push("revive");
  }
  return tags;
}

function getSkillRoleFromIconSrc(iconSrc) {
  const match = String(iconSrc ?? "").match(/_([a-z]+)\.png$/);
  return match ? match[1] : "";
}

function getSkillCategoriesForEntry(entry) {
  const base = entry ? findMonsterById(entry.id) : null;
  if (!entry || !base) return [];

  const familySkills = FAMILY_SKILLS[base.race[0]];
  const familySkillsAvailableForRankS = FAMILY_SKILLS_RANK_S[base.race[0]];

  let targetCollabSkills = null;
  if (!base.race.includes("超魔王") && !base.race.includes("超伝説")) {
    const matchedSubRace = Object.keys(COLLAB_SKILLS).find((subRace) => base.subRace?.includes(subRace));
    if (matchedSubRace) {
      targetCollabSkills = COLLAB_SKILLS[matchedSubRace];
    }
  }

  const familySkillsToUse = [];
  if (
    base.race.length < 2 &&
    ((base.rank === 10 && familySkills) || familySkillsAvailableForRankS) &&
    !NO_FAMILY_SKILL_MONSTERS.includes(base.name) &&
    !base.subRace?.includes("魔童子") &&
    !base.subRace?.includes("FFBE")
  ) {
    if (base.rank === 10 && familySkills) familySkillsToUse.push(...familySkills);
    if (familySkillsAvailableForRankS) familySkillsToUse.push(...familySkillsAvailableForRankS);
  }

  const includeSuperSkills =
    !NO_SUPER_OPT_MONSTERS.includes(base.name) &&
    !base.race.includes("超魔王") &&
    !base.race.includes("超伝説") &&
    !base.subRace?.includes("魔童子") &&
    !base.subRace?.includes("FFBE") &&
    base.rank > 7;

  const includeAllSkills = Boolean(document.getElementById("enableAllSkill")?.checked);
  const categories = [{ label: "固有特技", shortLabel: "固有", skills: [...base.initialSkill] }];

  if (base.anotherSkills?.length) {
    categories.push({ label: "その他特技", shortLabel: "その他", skills: [...base.anotherSkills] });
  }
  if (familySkillsToUse.length > 0) {
    categories.push({ label: "系統特技", shortLabel: "系統", skills: familySkillsToUse });
  }
  if (targetCollabSkills?.length) {
    categories.push({ label: "コラボ卵特技", shortLabel: "コラボ", skills: [...targetCollabSkills] });
  }
  if (includeSuperSkills) {
    categories.push({ label: "超マス特技", shortLabel: "超マス", skills: [...SUPER_SKILLS] });
  }
  if (includeAllSkills) {
    categories.push({
      label: "全特技",
      shortLabel: "全特技",
      skills: getAvailableSkillsForOthers().map((s) => s.name),
    });
  }

  return categories;
}

function buildSkillSummary(skillInfo) {
  if (!skillInfo) return "";
  const parts = [];
  const props = skillInfo.description1 || createSDproperties(skillInfo);
  if (props) parts.push(props);
  if (skillInfo.description2) {
    parts.push(skillInfo.description2);
    if (skillInfo.description3) parts.push(skillInfo.description3);
  } else {
    const main = createSDmain(skillInfo);
    const effect = createSDappliedEffect(skillInfo);
    if (main) parts.push(main.trim());
    if (effect) parts.push(effect.trim());
  }
  return parts.join(" ").replace(/　+/g, " ").trim();
}

function formatSkillMpLabel(skillInfo) {
  if (!skillInfo) return "";
  if (skillInfo.MPcostRatio) {
    return `MP${Math.round(skillInfo.MPcostRatio * 100)}%`;
  }
  return `MP${skillInfo.MPcost ?? 0}`;
}

function injectSkillPickerStyles() {
  if (document.getElementById("skillPickerStyles")) return;
  const style = document.createElement("style");
  style.id = "skillPickerStyles";
  style.textContent = `
    .changeSkillWrapper::after {
      content: none;
    }
    .changeSkillWrapper .skillEnabledCheckBox {
      flex-shrink: 0;
    }
    .skillPickerTrigger {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      box-sizing: border-box;
      flex: 1;
      min-width: 0;
      width: 100%;
      height: 2rem;
      padding: 0 8px;
      border: 1px solid #aaa;
      border-radius: 4px;
      background: #fff;
      color: #111;
      font: inherit;
      font-size: 0.95rem;
      text-align: left;
      cursor: pointer;
      vertical-align: middle;
    }
    .skillPickerTrigger:hover:not(:disabled) {
      border-color: #60a5fa;
      background: #f5f9ff;
    }
    .skillPickerTrigger:active:not(:disabled) {
      background: #eaf2ff;
    }
    .skillPickerTrigger:disabled {
      background: #f1f1f1;
      color: #aaa;
      border-color: #ccc;
      cursor: not-allowed;
      pointer-events: none;
    }
    .skillPickerTriggerIcon {
      width: 18px;
      height: 18px;
      flex-shrink: 0;
      object-fit: contain;
    }
    .skillPickerTriggerLabel {
      flex: 1;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .skillPickerTriggerArrow {
      font-size: 0.65em;
      color: #333;
      flex-shrink: 0;
      margin-left: 2px;
    }
    .skillPickerTrigger:disabled .skillPickerTriggerArrow {
      color: #aaa;
    }
    #skillPickerOverlay {
      position: fixed;
      inset: 0;
      z-index: 2000;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 12px;
      visibility: hidden;
      opacity: 0;
      transition: opacity 0.12s ease;
    }
    #skillPickerOverlay.isOpen {
      visibility: visible;
      opacity: 1;
    }
    .skillPickerBackdrop {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.65);
    }
    .skillPickerDialog {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      width: min(680px, 100%);
      max-height: min(88vh, 760px);
      max-height: min(88dvh, 760px);
      border: 1px solid #475569;
      border-radius: 10px;
      background: #111827;
      color: #f3f4f6;
      box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
      overflow: hidden;
      font-size: 14px;
    }
    .skillPickerHeader {
      flex: 0 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      padding: 8px 12px;
      background: #1e293b;
      border-bottom: 1px solid #334155;
    }
    .skillPickerTitle {
      font-weight: bold;
      font-size: 14px;
      min-width: 0;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .skillPickerCloseBtn {
      flex-shrink: 0;
      border: 1px solid #475569;
      border-radius: 6px;
      background: #0f172a;
      color: #f3f4f6;
      width: 28px;
      height: 28px;
      font-size: 17px;
      line-height: 1;
      cursor: pointer;
    }
    .skillPickerControls {
      flex: 0 0 auto;
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 8px 10px;
      border-bottom: 1px solid #334155;
      background: #0f172a;
    }
    .skillPickerSearchRow {
      display: flex;
      gap: 6px;
      align-items: center;
    }
    .skillPickerSearchInput {
      flex: 1;
      min-width: 0;
      box-sizing: border-box;
      padding: 6px 10px;
      border: 1px solid #475569;
      border-radius: 6px;
      background: #1e293b;
      color: #f8fafc;
      font-size: 14px;
    }
    .skillPickerSearchInput:focus {
      outline: 2px solid #3b82f6;
      outline-offset: 0;
    }
    .skillPickerToggleBtn {
      flex-shrink: 0;
      padding: 6px 9px;
      border: 1px solid #475569;
      border-radius: 6px;
      background: #1e293b;
      color: #e2e8f0;
      font-size: 12px;
      cursor: pointer;
      white-space: nowrap;
    }
    .skillPickerToggleBtn:hover {
      background: #334155;
    }
    .skillPickerToggleBtn.isOpen {
      border-color: #60a5fa;
      background: #1e3a5f;
      color: #dbeafe;
    }
    .skillPickerToggleBtn.hasActive {
      border-color: #60a5fa;
      background: #2563eb;
      color: #fff;
      font-weight: bold;
    }
    .skillPickerFilterPanel {
      display: flex;
      flex-direction: column;
      gap: 6px;
      padding: 7px 8px;
      border: 1px solid #334155;
      border-radius: 7px;
      background: #111827;
      max-height: 44dvh;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
    }
    .skillPickerFilterPanel[hidden] {
      display: none;
    }
    .skillPickerFilterRow {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      align-items: center;
    }
    .skillPickerFilterLabel {
      font-size: 11px;
      color: #94a3b8;
      margin-right: 2px;
      min-width: 26px;
      flex-shrink: 0;
    }
    .skillPickerChip {
      padding: 3px 8px;
      border: 1px solid #334155;
      border-radius: 999px;
      background: #1e293b;
      color: #cbd5e1;
      font-size: 11.5px;
      line-height: 1.3;
      cursor: pointer;
      white-space: nowrap;
    }
    .skillPickerChip:hover {
      background: #334155;
    }
    .skillPickerChip.isActive {
      border-color: #60a5fa;
      background: #2563eb;
      color: #ffffff;
      font-weight: bold;
    }
    .skillPickerActiveTags {
      display: flex;
      gap: 4px;
      overflow-x: auto;
      scrollbar-width: none;
      padding-bottom: 1px;
    }
    .skillPickerActiveTags::-webkit-scrollbar {
      display: none;
    }
    .skillPickerActiveTags[hidden] {
      display: none;
    }
    .skillPickerActiveTag {
      flex-shrink: 0;
      padding: 2px 7px;
      border: 1px solid #3b82f6;
      border-radius: 999px;
      background: #1e3a5f;
      color: #dbeafe;
      font-size: 11px;
      cursor: pointer;
      white-space: nowrap;
    }
    .skillPickerActiveTag:hover {
      background: #2563eb;
    }
    .skillPickerMetaRow {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-size: 12px;
      color: #94a3b8;
    }
    .skillPickerMetaLeft {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .skillPickerResetLink {
      border: none;
      background: none;
      color: #60a5fa;
      font-size: 11.5px;
      padding: 0;
      cursor: pointer;
      white-space: nowrap;
    }
    .skillPickerResetLink:hover {
      text-decoration: underline;
    }
    .skillPickerResetLink[hidden] {
      display: none;
    }
    .skillPickerAllToggle {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      color: #e2e8f0;
      cursor: pointer;
      user-select: none;
      white-space: nowrap;
    }
    .skillPickerList {
      flex: 1 1 auto;
      min-height: 0;
      overflow-y: auto;
      padding: 6px 8px 12px;
      display: flex;
      flex-direction: column;
      gap: 5px;
      -webkit-overflow-scrolling: touch;
    }
    .skillPickerGroupHeader {
      position: sticky;
      top: -6px;
      z-index: 1;
      margin: 2px 0 1px;
      padding: 3px 8px;
      border-radius: 4px;
      background: #1e293b;
      color: #93c5fd;
      font-size: 11.5px;
      font-weight: bold;
    }
    .skillPickerItem {
      display: flex;
      align-items: flex-start;
      gap: 8px;
      width: 100%;
      box-sizing: border-box;
      padding: 7px 9px;
      border: 1px solid #334155;
      border-radius: 7px;
      background: #172033;
      color: #f8fafc;
      text-align: left;
      cursor: pointer;
    }
    .skillPickerItem:hover {
      border-color: #60a5fa;
      background: #1f2e4a;
    }
    .skillPickerItem.isCurrent {
      border-color: #fbbf24;
      background: #2b2718;
    }
    .skillPickerItemIcon {
      width: 24px;
      height: 24px;
      flex-shrink: 0;
      object-fit: contain;
      margin-top: 2px;
    }
    .skillPickerItemBody {
      flex: 1;
      min-width: 0;
    }
    .skillPickerItemTop {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 5px;
    }
    .skillPickerItemName {
      font-weight: bold;
      font-size: 14px;
    }
    .skillPickerBadge {
      padding: 1px 6px;
      border-radius: 4px;
      font-size: 11px;
      background: #334155;
      color: #e2e8f0;
    }
    .skillPickerBadge.isMp {
      background: #1e3a5f;
      color: #bae6fd;
    }
    .skillPickerBadge.isCurrent {
      background: #92400e;
      color: #fef3c7;
    }
    .skillPickerBadge.isAiOff {
      background: #4c1d1d;
      color: #fecaca;
    }
    .skillPickerItemDesc {
      margin-top: 3px;
      font-size: 11px;
      color: #94a3b8;
      line-height: 1.35;
      word-break: break-word;
    }
    .skillPickerEmpty {
      padding: 28px 12px;
      text-align: center;
      color: #94a3b8;
    }
    @media (max-width: 520px) {
      #skillPickerOverlay {
        padding: 4px;
        align-items: flex-end;
      }
      .skillPickerDialog {
        max-height: 92vh;
        max-height: 92dvh;
        border-radius: 12px 12px 6px 6px;
      }
      .skillPickerHeader {
        padding: 7px 10px;
      }
      .skillPickerControls {
        padding: 6px 8px;
        gap: 5px;
      }
      .skillPickerSearchInput {
        font-size: 16px;
        padding: 5px 8px;
      }
      .skillPickerFilterPanel {
        max-height: 40dvh;
        padding: 6px 7px;
        gap: 5px;
      }
      .skillPickerChip {
        padding: 3px 7px;
        font-size: 11px;
      }
      .skillPickerItem {
        padding: 6px 8px;
      }
    }
  `;
  document.head.appendChild(style);
}

function initSkillPicker() {
  if (skillPickerState.initialized) return;
  injectSkillPickerStyles();

  // 各 <select id="skill0..3"> を非表示にし、同位置に白いピッカー起動ボタンを自動生成
  for (let i = 0; i < SKILL_SLOT_COUNT; i++) {
    const selectEl = document.getElementById(`skill${i}`);
    if (!selectEl || document.getElementById(`skillPickerTrigger${i}`)) continue;

    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.id = `skillPickerTrigger${i}`;
    trigger.className = "skillPickerTrigger";

    const icon = document.createElement("img");
    icon.className = "skillPickerTriggerIcon";
    icon.alt = "";
    icon.style.display = "none";

    const label = document.createElement("span");
    label.className = "skillPickerTriggerLabel";
    label.textContent = "選択してください";

    const arrow = document.createElement("span");
    arrow.className = "skillPickerTriggerArrow";
    arrow.textContent = "▼";

    trigger.append(icon, label, arrow);
    trigger.addEventListener("click", () => {
      if (!selectEl.disabled) openSkillPicker(i);
    });

    selectEl.style.display = "none";
    selectEl.insertAdjacentElement("afterend", trigger);
  }

  // ピッカーモーダル DOM 生成
  const overlay = document.createElement("div");
  overlay.id = "skillPickerOverlay";

  const backdrop = document.createElement("div");
  backdrop.className = "skillPickerBackdrop";
  backdrop.addEventListener("click", closeSkillPicker);

  const dialog = document.createElement("div");
  dialog.className = "skillPickerDialog";
  dialog.setAttribute("role", "dialog");
  dialog.setAttribute("aria-modal", "true");

  const header = document.createElement("div");
  header.className = "skillPickerHeader";
  const title = document.createElement("div");
  title.className = "skillPickerTitle";
  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "skillPickerCloseBtn";
  closeBtn.textContent = "×";
  closeBtn.setAttribute("aria-label", "閉じる");
  closeBtn.addEventListener("click", closeSkillPicker);
  header.append(title, closeBtn);

  const controls = document.createElement("div");
  controls.className = "skillPickerControls";

  const searchRow = document.createElement("div");
  searchRow.className = "skillPickerSearchRow";
  const searchInput = document.createElement("input");
  searchInput.type = "search";
  searchInput.className = "skillPickerSearchInput";
  searchInput.placeholder = "特技名・効果で検索（例: ばぎ 蘇生）";
  searchInput.addEventListener("input", () => {
    skillPickerState.query = searchInput.value;
    renderSkillPickerList();
  });

  const filterToggleBtn = document.createElement("button");
  filterToggleBtn.type = "button";
  filterToggleBtn.className = "skillPickerToggleBtn";
  filterToggleBtn.addEventListener("click", () => {
    skillPickerState.filtersOpen = !skillPickerState.filtersOpen;
    syncSkillPickerFilterUI();
  });

  searchRow.append(searchInput, filterToggleBtn);

  const filterPanel = document.createElement("div");
  filterPanel.className = "skillPickerFilterPanel";
  filterPanel.hidden = true;

  const categoryRow = document.createElement("div");
  categoryRow.className = "skillPickerFilterRow";
  const roleRow = document.createElement("div");
  roleRow.className = "skillPickerFilterRow";
  const typeRow = document.createElement("div");
  typeRow.className = "skillPickerFilterRow";
  const elementRow = document.createElement("div");
  elementRow.className = "skillPickerFilterRow";
  const targetRow = document.createElement("div");
  targetRow.className = "skillPickerFilterRow";

  filterPanel.append(categoryRow, roleRow, typeRow, elementRow, targetRow);

  const activeTagsRow = document.createElement("div");
  activeTagsRow.className = "skillPickerActiveTags";
  activeTagsRow.hidden = true;

  const metaRow = document.createElement("div");
  metaRow.className = "skillPickerMetaRow";
  const metaLeft = document.createElement("div");
  metaLeft.className = "skillPickerMetaLeft";
  const countLabel = document.createElement("span");
  const resetBtn = document.createElement("button");
  resetBtn.type = "button";
  resetBtn.className = "skillPickerResetLink";
  resetBtn.textContent = "条件クリア";
  resetBtn.hidden = true;
  resetBtn.addEventListener("click", () => {
    skillPickerState.category = "all";
    skillPickerState.role = "all";
    skillPickerState.type = "all";
    skillPickerState.element = "all";
    skillPickerState.target = "all";
    skillPickerState.query = "";
    searchInput.value = "";
    renderSkillPickerFilters();
    renderSkillPickerList();
  });
  metaLeft.append(countLabel, resetBtn);

  const allToggleLabel = document.createElement("label");
  allToggleLabel.className = "skillPickerAllToggle";
  const allToggleCheckbox = document.createElement("input");
  allToggleCheckbox.type = "checkbox";
  allToggleCheckbox.addEventListener("change", () => {
    const mainCheckbox = document.getElementById("enableAllSkill");
    if (mainCheckbox) {
      mainCheckbox.checked = allToggleCheckbox.checked;
      addSkillOptions();
    }
    if (!allToggleCheckbox.checked && skillPickerState.category === "全特技") {
      skillPickerState.category = "all";
    }
    rebuildSkillPickerData();
    renderSkillPickerFilters();
    renderSkillPickerList();
  });
  const allToggleText = document.createElement("span");
  allToggleText.textContent = "全特技";
  allToggleLabel.append(allToggleCheckbox, allToggleText);
  metaRow.append(metaLeft, allToggleLabel);

  controls.append(searchRow, filterPanel, activeTagsRow, metaRow);

  const listEl = document.createElement("div");
  listEl.className = "skillPickerList";

  dialog.append(header, controls, listEl);
  overlay.append(backdrop, dialog);
  document.body.appendChild(overlay);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("isOpen")) {
      closeSkillPicker();
    }
  });

  skillPickerState.dom = {
    overlay,
    title,
    searchInput,
    filterToggleBtn,
    filterPanel,
    categoryRow,
    roleRow,
    typeRow,
    elementRow,
    targetRow,
    activeTagsRow,
    resetBtn,
    countLabel,
    allToggleCheckbox,
    listEl,
  };
  skillPickerState.initialized = true;
}

function getActiveSkillFilters() {
  const active = [];
  if (skillPickerState.category !== "all") {
    const cat = skillPickerState.categories.find((c) => c.label === skillPickerState.category);
    active.push({ key: "category", label: cat?.shortLabel || skillPickerState.category });
  }
  if (skillPickerState.role !== "all") {
    active.push({ key: "role", label: SKILL_ROLE_NAMES[skillPickerState.role] || skillPickerState.role });
  }
  if (skillPickerState.type !== "all") {
    active.push({ key: "type", label: getSkillTypeName(skillPickerState.type) || skillPickerState.type });
  }
  if (skillPickerState.element !== "all") {
    const label = skillPickerState.element === "none" ? "無属性" : ELEMENT_NAMES[skillPickerState.element] || skillPickerState.element;
    active.push({ key: "element", label });
  }
  if (skillPickerState.target !== "all") {
    active.push({ key: "target", label: SKILL_TARGET_NAMES[skillPickerState.target] || skillPickerState.target });
  }
  return active;
}

function syncSkillPickerFilterUI() {
  if (!skillPickerState.initialized) return;
  const { filterToggleBtn, filterPanel, activeTagsRow, resetBtn } = skillPickerState.dom;
  const activeFilters = getActiveSkillFilters();
  const hasQuery = skillPickerState.query.trim().length > 0;
  const isOpen = skillPickerState.filtersOpen;

  filterPanel.hidden = !isOpen;
  filterToggleBtn.classList.toggle("isOpen", isOpen);
  filterToggleBtn.classList.toggle("hasActive", activeFilters.length > 0);
  const countText = activeFilters.length > 0 ? `(${activeFilters.length})` : "";
  filterToggleBtn.textContent = `絞り込み${countText} ${isOpen ? "▲" : "▼"}`;

  resetBtn.hidden = activeFilters.length === 0 && !hasQuery;

  // 折りたたんでいる時だけ選択中タグを表示して一覧領域を節約しつつ即解除可能にする
  activeTagsRow.innerHTML = "";
  if (!isOpen && activeFilters.length > 0) {
    activeTagsRow.hidden = false;
    for (const f of activeFilters) {
      const tagBtn = document.createElement("button");
      tagBtn.type = "button";
      tagBtn.className = "skillPickerActiveTag";
      tagBtn.textContent = `${f.label} ×`;
      tagBtn.addEventListener("click", () => {
        skillPickerState[f.key] = "all";
        renderSkillPickerFilters();
        renderSkillPickerList();
      });
      activeTagsRow.appendChild(tagBtn);
    }
  } else {
    activeTagsRow.hidden = true;
  }
}

function syncSkillPickerTriggers() {
  initSkillPicker();
  for (let i = 0; i < SKILL_SLOT_COUNT; i++) {
    const selectEl = document.getElementById(`skill${i}`);
    const trigger = document.getElementById(`skillPickerTrigger${i}`);
    if (!selectEl || !trigger) continue;

    trigger.disabled = selectEl.disabled;
    const icon = trigger.querySelector(".skillPickerTriggerIcon");
    const label = trigger.querySelector(".skillPickerTriggerLabel");
    const currentSkill = selectEl.value;
    const skillInfo = currentSkill ? findSkillByName(currentSkill) : null;

    label.textContent = currentSkill || "選択してください";
    if (skillInfo) {
      icon.src = getSkillTypeIcons(skillInfo);
      icon.style.display = "inline-block";
    } else {
      icon.removeAttribute("src");
      icon.style.display = "none";
    }
  }
}

function rebuildSkillPickerData() {
  const entry = getCurrentMembers()[currentTab];
  const categories = getSkillCategoriesForEntry(entry);
  const currentSkill = entry?.skills[skillPickerState.slotIndex] || "";

  if (currentSkill && !categories.some((cat) => cat.skills.includes(currentSkill))) {
    categories.push({ label: "追加設定特技", shortLabel: "追加", skills: [currentSkill] });
  }

  const items = [];
  const uniqueItems = [];
  const seenNames = new Set();

  for (const cat of categories) {
    for (const skillName of cat.skills) {
      const skillInfo = findSkillByName(skillName);
      const summary = buildSkillSummary(skillInfo);
      const typeName = skillInfo ? getSkillTypeName(skillInfo.type) || "" : "";
      const elementName = skillInfo?.element === "none" ? "無属性" : ELEMENT_NAMES[skillInfo?.element] || "";
      const iconSrc = skillInfo ? getSkillTypeIcons(skillInfo) : "";
      const role = getSkillRoleFromIconSrc(iconSrc);
      const roleName = SKILL_ROLE_NAMES[role] || "";
      const targetTags = getSkillTargetTags(skillInfo);
      const targetNames = targetTags.map((id) => SKILL_TARGET_NAMES[id] || "").join(" ");

      const item = {
        name: skillName,
        displayName: skillInfo?.displayName || skillName,
        categoryLabel: cat.label,
        categoryShort: cat.shortLabel,
        role,
        type: skillInfo?.type || "",
        element: skillInfo?.element || "",
        targetTags,
        mpLabel: formatSkillMpLabel(skillInfo),
        iconSrc,
        summary,
        isAiUnavailable: isSkillUnavailableForAI(skillName),
        searchText: normalizeSearchText(`${skillName} ${skillInfo?.displayName || ""} ${cat.label} ${roleName} ${typeName} ${elementName} ${targetNames} ${summary}`),
      };
      items.push(item);
      if (!seenNames.has(skillName)) {
        seenNames.add(skillName);
        uniqueItems.push(item);
      }
    }
  }

  skillPickerState.categories = categories;
  skillPickerState.items = items;
  skillPickerState.uniqueItems = uniqueItems;
}

function createFilterChip(text, isActive, onClick) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `skillPickerChip${isActive ? " isActive" : ""}`;
  btn.textContent = text;
  btn.addEventListener("click", onClick);
  return btn;
}

function renderFilterRow(rowEl, labelText, options, stateKey, toggleOff = true) {
  rowEl.innerHTML = "";
  const label = document.createElement("span");
  label.className = "skillPickerFilterLabel";
  label.textContent = labelText;
  rowEl.appendChild(label);

  rowEl.appendChild(
    createFilterChip("すべて", skillPickerState[stateKey] === "all", () => {
      skillPickerState[stateKey] = "all";
      renderSkillPickerFilters();
      renderSkillPickerList();
    }),
  );

  for (const opt of options) {
    const isActive = skillPickerState[stateKey] === opt.id;
    rowEl.appendChild(
      createFilterChip(opt.name, isActive, () => {
        skillPickerState[stateKey] = toggleOff && isActive ? "all" : opt.id;
        renderSkillPickerFilters();
        renderSkillPickerList();
      }),
    );
  }
}

function renderSkillPickerFilters() {
  const { categoryRow, roleRow, typeRow, elementRow, targetRow } = skillPickerState.dom;

  renderFilterRow(
    categoryRow,
    "区分",
    skillPickerState.categories.map((cat) => ({ id: cat.label, name: cat.shortLabel })),
    "category",
  );
  renderFilterRow(roleRow, "分類", SKILL_ROLE_FILTERS, "role");
  renderFilterRow(typeRow, "種別", SKILL_TYPE_FILTERS, "type");
  renderFilterRow(elementRow, "属性", [{ id: "none", name: "無" }, ...ELEMENTS], "element");
  renderFilterRow(targetRow, "対象", SKILL_TARGET_FILTERS, "target");

  syncSkillPickerFilterUI();
}

function createSkillPickerItemButton(item, currentSkill) {
  const isCurrent = item.name === currentSkill;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = `skillPickerItem${isCurrent ? " isCurrent" : ""}`;
  btn.addEventListener("click", () => {
    const entry = getCurrentMembers()[currentTab];
    const slotIndex = skillPickerState.slotIndex;
    if (entry) {
      const selectEl = document.getElementById(`skill${slotIndex}`);
      if (selectEl) {
        if (!Array.from(selectEl.options).some((opt) => opt.value === item.name)) {
          selectEl.appendChild(buildOptGroup("追加設定特技", [item.name]));
        }
        selectEl.value = item.name;
      }
      changeDefaultSkill(entry, slotIndex, item.name);
      syncSkillPickerTriggers();
    }
    closeSkillPicker();
  });

  if (item.iconSrc) {
    const img = document.createElement("img");
    img.className = "skillPickerItemIcon";
    img.src = item.iconSrc;
    img.alt = "";
    img.loading = "lazy";
    btn.appendChild(img);
  }

  const body = document.createElement("div");
  body.className = "skillPickerItemBody";

  const top = document.createElement("div");
  top.className = "skillPickerItemTop";

  const nameSpan = document.createElement("span");
  nameSpan.className = "skillPickerItemName";
  nameSpan.textContent = item.displayName;
  top.appendChild(nameSpan);

  if (item.mpLabel) {
    const mpBadge = document.createElement("span");
    mpBadge.className = "skillPickerBadge isMp";
    mpBadge.textContent = item.mpLabel;
    top.appendChild(mpBadge);
  }

  const catBadge = document.createElement("span");
  catBadge.className = "skillPickerBadge";
  catBadge.textContent = item.categoryShort;
  top.appendChild(catBadge);

  if (isCurrent) {
    const curBadge = document.createElement("span");
    curBadge.className = "skillPickerBadge isCurrent";
    curBadge.textContent = "セット中";
    top.appendChild(curBadge);
  }

  if (item.isAiUnavailable) {
    const aiBadge = document.createElement("span");
    aiBadge.className = "skillPickerBadge isAiOff";
    aiBadge.textContent = "AI不可";
    top.appendChild(aiBadge);
  }

  body.appendChild(top);

  if (item.summary) {
    const desc = document.createElement("div");
    desc.className = "skillPickerItemDesc";
    desc.textContent = item.summary;
    body.appendChild(desc);
  }

  btn.appendChild(body);
  return btn;
}

function renderSkillPickerList() {
  const { listEl, countLabel } = skillPickerState.dom;
  const entry = getCurrentMembers()[currentTab];
  const currentSkill = entry?.skills[skillPickerState.slotIndex] || "";
  const tokens = normalizeSearchText(skillPickerState.query).split(/\s+/).filter(Boolean);

  const source = skillPickerState.category === "all" ? skillPickerState.uniqueItems : skillPickerState.items.filter((item) => item.categoryLabel === skillPickerState.category);

  const filtered = source.filter((item) => {
    if (skillPickerState.role !== "all" && item.role !== skillPickerState.role) return false;
    if (skillPickerState.type !== "all" && item.type !== skillPickerState.type) return false;
    if (skillPickerState.element !== "all" && item.element !== skillPickerState.element) return false;
    if (skillPickerState.target !== "all" && !item.targetTags.includes(skillPickerState.target)) return false;
    if (tokens.length > 0 && !tokens.every((token) => item.searchText.includes(token))) return false;
    return true;
  });

  countLabel.textContent = `${filtered.length}件`;
  syncSkillPickerFilterUI();
  listEl.innerHTML = "";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "skillPickerEmpty";
    empty.textContent = "条件に一致する特技がありません";
    listEl.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  const showGroupHeaders =
    skillPickerState.category === "all" &&
    skillPickerState.role === "all" &&
    skillPickerState.type === "all" &&
    skillPickerState.element === "all" &&
    skillPickerState.target === "all" &&
    tokens.length === 0;

  if (showGroupHeaders) {
    let lastCategory = null;
    for (const item of filtered) {
      if (item.categoryLabel !== lastCategory) {
        const header = document.createElement("div");
        header.className = "skillPickerGroupHeader";
        header.textContent = item.categoryLabel;
        fragment.appendChild(header);
        lastCategory = item.categoryLabel;
      }
      fragment.appendChild(createSkillPickerItemButton(item, currentSkill));
    }
  } else {
    for (const item of filtered) {
      fragment.appendChild(createSkillPickerItemButton(item, currentSkill));
    }
  }

  listEl.appendChild(fragment);
  listEl.scrollTop = 0;
}

function openSkillPicker(slotIndex) {
  const entry = getCurrentMembers()[currentTab];
  if (!entry) return;
  const base = findMonsterById(entry.id);
  initSkillPicker();

  skillPickerState.slotIndex = slotIndex;
  skillPickerState.category = "all";
  skillPickerState.role = "all";
  skillPickerState.type = "all";
  skillPickerState.element = "all";
  skillPickerState.target = "all";
  skillPickerState.query = "";
  skillPickerState.filtersOpen = false;

  const { overlay, title, searchInput, allToggleCheckbox } = skillPickerState.dom;
  title.textContent = `${base?.name || "モンスター"} - 特技${slotIndex + 1}を選択`;
  searchInput.value = "";
  allToggleCheckbox.checked = Boolean(document.getElementById("enableAllSkill")?.checked);

  rebuildSkillPickerData();
  renderSkillPickerFilters();
  renderSkillPickerList();

  document.body.classList.add("noScroll");
  overlay.classList.add("isOpen");

  if (window.matchMedia("(pointer: fine)").matches) {
    requestAnimationFrame(() => searchInput.focus());
  }
}

function closeSkillPicker() {
  if (!skillPickerState.initialized) return;
  skillPickerState.dom.overlay.classList.remove("isOpen");
  document.body.classList.remove("noScroll");
}

function addSkillOptions() {
  initSkillPicker();
  const entry = getCurrentMembers()[currentTab];
  const base = entry ? findMonsterById(entry.id) : null;
  if (!entry || !base) return;

  const categories = getSkillCategoriesForEntry(entry);

  for (let j = 0; j < SKILL_SLOT_COUNT; j++) {
    const selectElement = document.getElementById(`skill${j}`);
    selectElement.innerHTML = "";
    const fragment = document.createDocumentFragment();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.hidden = true;
    placeholder.disabled = true;
    placeholder.textContent = "選択してください";
    fragment.appendChild(placeholder);

    for (const cat of categories) {
      fragment.appendChild(buildOptGroup(cat.label, cat.skills));
    }

    selectElement.appendChild(fragment);

    // インポート等で現在の選択肢外の特技が入っていた場合も値を失わないよう補完
    const currentSkill = entry.skills[j];
    if (currentSkill && !Array.from(selectElement.options).some((opt) => opt.value === currentSkill)) {
      selectElement.appendChild(buildOptGroup("追加設定特技", [currentSkill]));
    }
    selectElement.value = currentSkill;
  }

  adjustCheckBox();
  syncSkillPickerTriggers();
}

function adjustCheckBox() {
  const entry = getCurrentMembers()[currentTab];
  if (!entry) return;

  for (let i = 0; i < SKILL_SLOT_COUNT; i++) {
    const checkbox = document.getElementById(`skillEnabled${i}`);
    const skillName = entry.skills[i];

    if (!skillName || isSkillUnavailableForAI(skillName)) {
      checkbox.disabled = true;
      checkbox.checked = false;
    } else {
      checkbox.disabled = false;
      checkbox.checked = !entry.disabledSkills.includes(skillName);
    }
  }
}

function renderDetailPanel() {
  const entry = getCurrentMembers()[currentTab];
  const base = entry ? findMonsterById(entry.id) : null;
  if (!entry || !base) return;

  addSkillOptions();
  SEED_KEYS.forEach((key) => {
    document.getElementById(`selectSeed${key}`).value = entry.seed[key];
  });
  document.getElementById("changeDefaultAiType").value = entry.aiType;
  renderStatusPanel();

  document.getElementById("monsterDescriptionButton").style.display = MONSTERS_WITH_DESCRIPTION.includes(base.name) ? "inline" : "none";
}

function clearDetailPanel() {
  document.getElementById("monsterDescriptionButton").style.display = "none";

  for (let i = 0; i < SKILL_SLOT_COUNT; i++) {
    const selectElement = document.getElementById(`skill${i}`);
    selectElement.innerHTML = "";
    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.hidden = true;
    placeholder.disabled = true;
    placeholder.textContent = "選択してください";
    selectElement.appendChild(placeholder);
    selectElement.value = "";
  }
  document.querySelectorAll(".skillEnabledCheckBox").forEach((checkbox) => {
    checkbox.disabled = true;
    checkbox.checked = false;
  });

  SEED_KEYS.forEach((key) => {
    document.getElementById(`selectSeed${key}`).value = 0;
  });
  STAT_KEYS.forEach((stat) => {
    document.getElementById(`statusInfoSeedIncrement${stat}`).textContent = "(+0)";
    document.getElementById(`statusInfoDisplayStatus${stat}`).textContent = "0";
  });

  document.getElementById("predictedSpeed").textContent = "";
  document.getElementById("changeDefaultAiType").value = DEFAULT_AI_TYPE;
  calculateWeight();
  displayGearIncrement(null);
  syncSkillPickerTriggers();
}

function switchTab(tabNumber) {
  const members = getCurrentMembers();
  const entry = members[tabNumber];
  if (entry) {
    currentTab = tabNumber;
    setTabActive(tabNumber);
    disableSeedSelect(false);
    renderDetailPanel();
  } else if (members.every((item) => !item)) {
    currentTab = 0;
    setTabActive(0);
    disableSeedSelect(true);
    clearDetailPanel();
  }
}

function renderPartyView() {
  updatePartyManagerButtonLabel();
  renderPartyIcons();
  updateDecidePartyButtonState();
  const firstOccupiedIndex = getCurrentMembers().findIndex(Boolean);
  switchTab(firstOccupiedIndex === -1 ? 0 : firstOccupiedIndex);
}

// --- 編成操作API ---

function selectPartyById(partyId) {
  const target = getPartyById(partyId) ?? partyPool[0];
  if (!target) return;
  selectingPartyId = target.id;
  renderPartyView();
}

function openSelectMonsterPopup(slotIndex) {
  selectingMonsterNum = slotIndex;
  document.getElementById("removeMonsterBtn").disabled = !getCurrentMembers()[slotIndex];
  openOverlay("selectMonsterOverlay", "selectMonsterPopupWindow");
}

function createParty() {
  const existingEmpty = partyPool.find(isPartyEmpty);
  if (existingEmpty) {
    selectPartyById(existingEmpty.id);
  } else {
    const newParty = createPartyEntry();
    partyPool.push(newParty);
    selectPartyById(newParty.id);
    savePartiesToStorage();
  }

  closeOverlay("partyManagerOverlay", "partyManagerPopupWindow");
  openSelectMonsterPopup(0);
}

function renameParty(partyId) {
  const party = getPartyById(partyId);
  if (!party) return;

  const input = window.prompt(`パーティ名を入力してください（最大${MAX_PARTY_NAME_LENGTH}文字）`, party.name);
  if (input === null) return;

  party.name = normalizePartyName(input);
  updatePartyManagerButtonLabel();
  savePartiesToStorage();
  renderPartyManagerList();
}

function duplicateParty(partyId) {
  const index = getPartyIndexById(partyId);
  if (index === -1) return;
  const source = partyPool[index];
  if (isPartyEmpty(source)) return;
  const duplicated = createPartyEntry(structuredClone(source.members), source.name);
  partyPool.splice(index + 1, 0, duplicated);
  selectPartyById(duplicated.id);
  savePartiesToStorage();
  renderPartyManagerList();
  scrollPartyCardIntoView(duplicated.id);
}

function deleteParty(partyId) {
  if (partyPool.length <= 1) return;
  const index = getPartyIndexById(partyId);
  if (index === -1) return;

  const target = partyPool[index];
  if (!isPartyEmpty(target) && !window.confirm(`${getPartyDisplayName(target, index)}を削除しますか？`)) {
    return;
  }

  partyPool.splice(index, 1);

  if (playerASelectedPartyId === partyId) playerASelectedPartyId = null;
  if (playerBSelectedPartyId === partyId) playerBSelectedPartyId = null;

  if (selectingPartyId === partyId) {
    const nextParty = partyPool[Math.min(index, partyPool.length - 1)];
    selectPartyById(nextParty.id);
  } else {
    updatePartyManagerButtonLabel();
  }

  savePartiesToStorage();
  renderPartyManagerList();
}

function moveParty(partyId, direction) {
  const index = getPartyIndexById(partyId);
  const targetIndex = index + direction;
  if (index === -1 || targetIndex < 0 || targetIndex >= partyPool.length) return;

  [partyPool[index], partyPool[targetIndex]] = [partyPool[targetIndex], partyPool[index]];
  updatePartyManagerButtonLabel();
  savePartiesToStorage();
  renderPartyManagerList();
  scrollPartyCardIntoView(partyId);
}

function removeMonster(slotIndex = selectingMonsterNum) {
  const members = getCurrentMembers();
  if (!members[slotIndex]) return;

  members[slotIndex] = null;
  updatePartyIcon(slotIndex);
  updateDecidePartyButtonState();

  if (slotIndex === currentTab) {
    const nextOccupiedIndex = members.findIndex(Boolean);
    switchTab(nextOccupiedIndex === -1 ? 0 : nextOccupiedIndex);
  } else {
    renderStatusPanel();
  }
  savePartiesToStorage();
  closeOverlay("selectMonsterOverlay", "selectMonsterPopupWindow");
}

function selectMonster(monsterId) {
  const normalized = normalizeBuildEntry({ id: monsterId });
  if (!normalized) return;

  getCurrentMembers()[selectingMonsterNum] = normalized;
  updatePartyIcon(selectingMonsterNum);
  updateDecidePartyButtonState();
  switchTab(selectingMonsterNum);
  savePartiesToStorage();
  closeOverlay("selectMonsterOverlay", "selectMonsterPopupWindow");
}

function selectGear(gearId, slotIndex = selectingGearNum) {
  const entry = getCurrentMembers()[slotIndex];
  if (!entry) return;

  entry.gear = gearId && findGearById(gearId) ? gearId : null;
  updatePartyIcon(slotIndex);

  if (slotIndex === currentTab) {
    renderStatusPanel();
  } else {
    switchTab(slotIndex);
  }
  savePartiesToStorage();
  closeOverlay("selectGearOverlay", "selectGearPopupWindow");
}

function applyPartyPreset(presetEntries) {
  const current = getCurrentParty();
  if (!current) return;
  current.members = normalizeParty(presetEntries);
  renderPartyView();
  savePartiesToStorage();
  closeOverlay("selectMonsterOverlay", "selectMonsterPopupWindow");
}

function changeDefaultSkill(entry, skillIndex, newSkillName) {
  if (!entry) return;

  const oldSkillName = entry.skills[skillIndex];
  entry.skills[skillIndex] = newSkillName;

  if (!entry.skills.includes(oldSkillName)) {
    entry.disabledSkills = entry.disabledSkills.filter((skillName) => skillName !== oldSkillName);
  }

  if (entry === getCurrentMembers()[currentTab]) {
    adjustCheckBox();
  }
  savePartiesToStorage();
}

function changeSeedSelect() {
  const entry = getCurrentMembers()[currentTab];
  if (!entry) return;

  const base = findMonsterById(entry.id);
  const seedLimit = base?.seedLimit ?? DEFAULT_SEED_LIMIT;
  const rawSeed = {};
  SEED_KEYS.forEach((key) => {
    rawSeed[key] = Number(document.getElementById(`selectSeed${key}`).value);
  });

  entry.seed = normalizeSeed(rawSeed, null, seedLimit);
  SEED_KEYS.forEach((key) => {
    document.getElementById(`selectSeed${key}`).value = entry.seed[key];
  });
  renderStatusPanel();
  savePartiesToStorage();
}

// --- イベントリスナー登録 ---

document.getElementById("openPartyManagerBtn").addEventListener("click", openPartyManager);

document.getElementById("partyManagerBg_gray").addEventListener("click", () => {
  closeOverlay("partyManagerOverlay", "partyManagerPopupWindow");
});

document.getElementById("closePartyManagerButton").addEventListener("click", () => {
  closeOverlay("partyManagerOverlay", "partyManagerPopupWindow");
});

document.getElementById("addPartyBtn").addEventListener("click", createParty);

document.getElementById("copyAllPartiesBtn").addEventListener("click", (event) => {
  copyAllPartiesToClipboard(event.currentTarget);
});

document.getElementById("pastePartyBtn").addEventListener("click", importPartiesFromClipboard);

// 詳細タブ切り替え
document.querySelectorAll(".eachTab").forEach((tab, index) => {
  tab.addEventListener("click", () => switchTab(index));
});

// モンスター選択ポップアップ
document.querySelectorAll(".partyIcon").forEach((icon) => {
  icon.addEventListener("click", () => {
    const slotIndex = Number(icon.id.replace(/(party|Icon)/g, ""));
    openSelectMonsterPopup(slotIndex);
  });
});

document.getElementById("removeMonsterBtn").addEventListener("click", () => {
  removeMonster();
});

document.getElementById("selectMonsterOverlay").addEventListener("click", () => {
  closeOverlay("selectMonsterOverlay", "selectMonsterPopupWindow");
});

document.querySelectorAll(".monsterListIcon").forEach((img) => {
  img.addEventListener("click", () => {
    const selectedMonsterId = img.dataset.monsterId;
    if (selectedMonsterId) selectMonster(selectedMonsterId);
  });
});

// 装備選択ポップアップ
document.querySelectorAll(".partyGear").forEach((icon) => {
  icon.addEventListener("click", () => {
    selectingGearNum = Number(icon.id.replace(/(party|Gear)/g, ""));
    const entry = getCurrentMembers()[selectingGearNum];
    if (!entry) return;
    document.getElementById("removeGearBtn").disabled = !entry.gear;
    openOverlay("selectGearOverlay", "selectGearPopupWindow");
  });
});

document.getElementById("removeGearBtn").addEventListener("click", () => {
  selectGear(null);
});

document.getElementById("selectGearOverlay").addEventListener("click", () => {
  closeOverlay("selectGearOverlay", "selectGearPopupWindow");
});

document.querySelectorAll(".gearList").forEach((img) => {
  img.addEventListener("click", () => {
    const selectedGearId = img.dataset.gearId;
    if (selectedGearId) selectGear(selectedGearId);
  });
});

// 特技変更
for (let i = 0; i < SKILL_SLOT_COUNT; i++) {
  document.getElementById(`skill${i}`).addEventListener("change", (event) => {
    changeDefaultSkill(getCurrentMembers()[currentTab], i, event.target.value);
    syncSkillPickerTriggers();
  });

  document.getElementById(`skillEnabled${i}`).addEventListener("change", (event) => {
    const entry = getCurrentMembers()[currentTab];
    if (!entry) return;

    const skillName = entry.skills[i];
    if (!skillName) return;

    if (event.target.checked) {
      entry.disabledSkills = entry.disabledSkills.filter((name) => name !== skillName);
    } else if (!entry.disabledSkills.includes(skillName)) {
      entry.disabledSkills.push(skillName);
    }
    // 同一特技を複数枠にセットしている場合の表示も同期
    adjustCheckBox();
    savePartiesToStorage();
  });
}

document.getElementById("enableAllSkill").addEventListener("change", () => {
  if (getCurrentMembers()[currentTab]) {
    addSkillOptions();
    if (skillPickerState.initialized && skillPickerState.dom.overlay.classList.contains("isOpen")) {
      skillPickerState.dom.allToggleCheckbox.checked = document.getElementById("enableAllSkill").checked;
      rebuildSkillPickerData();
      renderSkillPickerFilters();
      renderSkillPickerList();
    }
  }
});
// 種変更
document.querySelectorAll(".selectSeed").forEach((select) => {
  select.addEventListener("change", changeSeedSelect);
});

// AI変更
document.getElementById("changeDefaultAiType").addEventListener("change", (event) => {
  const entry = getCurrentMembers()[currentTab];
  if (!entry) return;
  if (!ALLOWED_AI_TYPES.includes(event.target.value)) return;
  entry.aiType = event.target.value;
  savePartiesToStorage();
});

// ランダム編成
document.getElementById("randomParty").addEventListener("click", () => {
  const candidates = monsters.filter((m) => !m.isCustom);
  const picked = candidates
    .sort(() => Math.random() - 0.5)
    .slice(0, PARTY_SIZE)
    .map((m) => ({ id: m.id }));
  applyPartyPreset(picked);
});

// プリセット編成一括登録
for (const [buttonId, presetEntries] of Object.entries(PARTY_PRESETS)) {
  const button = document.getElementById(buttonId);
  if (button) {
    button.addEventListener("click", () => applyPartyPreset(presetEntries));
  }
}

// パーティ決定
document.getElementById("decideParty").addEventListener("click", function () {
  const isPlayerA = currentPlayer === "A";
  const teamIndex = isPlayerA ? 0 : 1;
  const currentMembers = getCurrentMembers();

  // 1. 展開済みバトル用パーティを構築
  const battleParty = buildBattleParty(currentMembers);
  if (battleParty.length === 0) return;
  parties[teamIndex] = battleParty;

  // 2. 現在の選択パーティIDと再戦用スナップショットを退避
  if (isPlayerA) {
    playerASelectedPartyId = selectingPartyId;
    playerASelectedPartyConfig = structuredClone(currentMembers);

    currentPlayer = "B";
    document.getElementById("playerAorB").textContent = "player B";
    preloadBuffImages();

    const hasSavedPlayerBParty = Boolean(playerBSelectedPartyId && getPartyById(playerBSelectedPartyId));
    if (hasSavedPlayerBParty) {
      selectPartyById(playerBSelectedPartyId);
    } else {
      openPartyManager();
    }
  } else {
    playerBSelectedPartyId = selectingPartyId;
    playerBSelectedPartyConfig = structuredClone(currentMembers);

    currentPlayer = "A";
    document.getElementById("playerAorB").textContent = "player A";
    const nextPartyId = getPartyById(playerASelectedPartyId) ? playerASelectedPartyId : partyPool[0].id;
    selectPartyById(nextPartyId);

    document.getElementById("pageHeader").style.display = "none";
    document.getElementById("adjustPartyPage").style.display = "none";
    document.getElementById("battlePage").style.display = "flex";

    setSkipMode(false);
    preloadImages();
    prepareBattle();
  }
});

// gameRule処理
function generateGameRuleCheckboxes() {
  const gameRuleContentsDiv = document.getElementById("gameRuleContents");

  gameRuleData.forEach((rule, index) => {
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = `gameRule_${index}`;
    checkbox.value = rule.name;

    checkbox.addEventListener("change", (event) => {
      if (event.target.checked) {
        gameRule.push(rule.name);
      } else {
        gameRule = gameRule.filter((name) => name !== rule.name);
      }
    });

    const label = document.createElement("label");
    label.htmlFor = `gameRule_${index}`;
    label.textContent = rule.name;

    gameRuleContentsDiv.appendChild(checkbox);
    gameRuleContentsDiv.appendChild(label);
    gameRuleContentsDiv.appendChild(document.createElement("br"));
  });
}

// 詳細をクリック時、popupを表示
document.getElementById("monsterDescriptionButton").addEventListener("click", function () {
  const div = document.getElementById("monsterDescriptionContents");
  div.innerHTML = "";
  const entry = getCurrentMembers()[currentTab];
  const monsterName = entry ? findMonsterById(entry.id)?.name : null;
  if (monsterName === "新生イブール") {
    div.innerHTML = `新生転生イブール (by あかね)

■特技

<img src=${getSkillTypeIcons(findSkillByName("光速イオナスペル"))}>光速イオナスペル【反射無視】
ランダムに5回 イオ系の呪文攻撃
命中時 確率で混乱状態にする
※賢100(90)~賢600(200) 混乱確率35%

<img src=${getSkillTypeIcons(findSkillByName("教祖のはどう"))}>教祖のはどう【みがわり無視】
敵全体の 状態変化解除（上位効果）・被ダメージ上限値解除
※アイコンのない被ダメージ上限値は解除不可

■特性

・神官のころも
・ダークハート
・悪夢の再生

・素早さ+50

・悪魔衆の誘い
悪魔系5体以上で、体技使用時にイブールの誘い
※先制・アンカー体技は対象外

・いきなり悪魔系にマインドバリア`;
  } else if (monsterName === "強新生アウルート") {
    div.innerHTML = `強新生アウルート (by げこ)

■特技

<img src=${getSkillTypeIcons(findSkillByName("マヒャドストーム"))}>マヒャドストーム

<img src=${getSkillTypeIcons(findSkillByName("あんこくのはばたき"))}>あんこくのはばたき【反射無視】

<img src=${getSkillTypeIcons(findSkillByName("醜悪な暴風"))}>醜悪な暴風【反射無視】

■特性

・AI2回行動

・邪眼の守護
バトルの最初に発動し 3ターンの間行動停止系の効果を防ぎ 呪文をはね返す

・ビーストウィズダム
つねに賢さが2段階上昇状態 偶数Rの最初に発動し 味方全体の呪文防御を1段階上げる

・ときどき混乱の使い手
・防御・すばやさ+50

■耐性変更 ※強新生のみ適用
バギ半減→無効
混乱半減→無効`;
  } else if (monsterName === "新生転生マジェス・ドレアム") {
    div.innerHTML = `新生転生マジェス・ドレアム (by げこ)

■《《追加あり》》覚えるとくぎ　
<img src=${getSkillTypeIcons(findSkillByName("究極の構え"))}>究極の構え【消費ＭＰ：７０】
【先制】【戦闘中１回】
自分の能力が上がり　次のラウンドの行動まで自分を無属性・体技・踊りを無効にする状態し　被ダメージ上限値250状態になる。次のラウンド開始時　攻撃・呪文・息ダメージを1.5倍にする　※このとくぎは使用後に「究極の絶技」に変化

［細かい話］
・能力上昇
攻撃力1.2倍
防御力1.2倍
素早さ1.5倍
賢さ1.5倍
※系統バフなので通常バフと重複する(乗算)、2〜5ターン、上位はどうで剥がせる
・無属性・踊り・体技無効状態と被ダメージ上限値250状態は上位はどうで剥がせない、このモンスターが倒れると消える
・倒されても次ラウンド開始時に生存していればダメージ上昇状態となる。

<img src=${getSkillTypeIcons(findSkillByName("究極の絶技"))}>究極の絶技【消費ＭＰ：７０】
【みかわし不可】【反射不可】
ランダムに７回　攻撃力依存でデイン系の斬撃攻撃　命中時　敵の状態変化を封じる

※会心あり
※AI使用不可
※特技プラス不可
※等倍1.05×7→全破壊します

《NEW！》<img src=${getSkillTypeIcons(findSkillByName("真・天雷の舞い"))}>真・天雷の舞い【消費ＭＰ：５５】
【みかわし不可】【マヌーサ無効】
ランダムで５回　ギラ系の踊り攻撃　命中時　回復封じ　確率で行動停止
※マインド38%
※ダメージ計算と量は失望の光舞　∴+3等倍210×5

■《《変更あり》》特性　
・悪夢の追撃
・マジェス・ブレイク
・魔神のチカラ
・真・悪夢の化身
・《NEW！》魂の解放
・素早さ＋５０

悪夢の追撃　
１ラウンドで２〜３回行動し　２〜３回目の行動時には通常攻撃を行う　通常攻撃が封じ系の状態の敵に効果大　
※2.0倍

《《変更あり》》真・悪夢の化身　
常に行動停止状態になるのを防ぎ　「不屈の闘志」状態　２ラウンド目開始時　１ターンの間　状態異常無効状態にし　「魔神の構え」が発動する

《NEW！》魂の解放
攻撃特技使用時　「悪夢の構え」を行う　戦闘中１回　ラウンド開始時　HPが４分の１以下で　弱体以外の状態異常を解除し　「魂喰らい」を行う
※封印とゴールドアストロンは解除しないが、封印時でも魂喰らいが発動する

《NEW！》<img src=${getSkillTypeIcons(findSkillByName("魂喰らい"))}>魂喰らい【消費ＭＰ：１２０】
【みがわり無視】【反射無視】【軽減無視】
ランダムに４回　呪文計算で無属性の儀式攻撃 　確率で即死させる　命中時　くじけぬ心を解除し　蘇生封じ状態にする　ダメージの５０%の　自分のＨＰを回復する　超伝説系の敵に　威力２倍
※特技プラス不可
※ザキ等倍100%
※賢さの差によるダメージ増あり
※賢さ100(180)〜500(400)

■リーダー特性
全系統　全属性斬撃ダメージ40％アップ

■系統
・悪魔系
新生転生前の「マジェス・ドレアム」(ランクＳＳ)とは系統が異なります。

［既存のとくぎの上方修正］
・特技「轟雷滅殺剣」を【マヌーサ無効】【軽減無視】に変更
※新生転生前「マジェス・ドレアム」(ランクＳＳ)にも適用`;
  } else if (monsterName === "殺りくの神ダークドレアム") {
    div.innerHTML = `殺りくの神ダークドレアム

■特性

・AI3回行動

・魔神のチカラ
秘めたる+MP回復

・無常の衣

・殺りくの化身
自分の攻撃時 相手の防御力を半分にして計算する つねにマインドバリア・自然治癒

・悪夢の覚醒
未覚醒の状態で自分が累計ダメージ3000以上与えると行動後に覚醒する
覚醒時 3000を超えて与えたダメージぶんの全属性シールドを得る

・無に帰すチカラ
斬撃 呪文 息攻撃を受けるたび そのラウンドの間 受けた種別に対する無効状態になる


■特性 (覚醒)

・斬撃ブレイク

・強者の猶予
覚醒した次のラウンドの最後に 敵全体の状態変化を解除して 元の姿に戻る
その際 全属性シールドが壊れていなければ 敵全体の魔王・超魔王を耐性を無視して即死させる

・孤高の覇者
みがわりの対象にならない アストロン・ゴールドアストロン状態にならない


■耐性

メラ  ：無効
ヒャド：半減
ギラ  ：無効
バギ  ：半減
イオ  ：普通
デイン：無効
ドルマ：無効
毒    ：普通
眠り  ：無効
混乱  ：無効
マヒ  ：無効
ザキ  ：無効
マヌーサ：無効
マホトーン：普通
息封じ：普通`;
  } else {
    return;
  }
  openOverlay("monsterDescriptionOverlay", "monsterDescriptionPopupWindow");
});

document.getElementById("monsterDescriptionOverlay").addEventListener("click", () => {
  closeOverlay("monsterDescriptionOverlay", "monsterDescriptionPopupWindow");
});

// gameRule設定 popup
document.getElementById("decideGameRuleButton").addEventListener("click", () => {
  openOverlay("gameRuleOverlay", "gameRulePopupWindow");
});

document.getElementById("gameRuleBg_gray").addEventListener("click", () => {
  closeOverlay("gameRuleOverlay", "gameRulePopupWindow");
});

document.getElementById("closeGameRuleButton").addEventListener("click", () => {
  closeOverlay("gameRuleOverlay", "gameRulePopupWindow");
});

// ==========================================
// MARK: コマンド選択
// ==========================================

// コマンド選択開始関数
function startSelectingCommandForFirstMonster(teamNum) {
  initializeMonsterCommands(teamNum);

  // parties[teamNum]の先頭から、行動可能なモンスターを探す
  currentTeamIndex = teamNum;
  const firstActionableMonsterIndex = findNextActionableMonsterIndex(0, teamNum);

  // 前の戦闘で全員選択不能で非表示になっていた場合に備え、最初に解除
  document.getElementById("closeCommandPopupWindowBtn").style.display = "block";

  // 敵が全員行動不能な場合
  if (firstActionableMonsterIndex === null) {
    if (teamNum === 1) {
      // 敵コマンド選択でplayerを選んだ場合用
      document.getElementById("howToCommandEnemy").style.visibility = "hidden";
      // アイコン反転
      prepareBattlePageIcons(true);
      // barとバフ反転
      setMonsterBarDisplay(true);
    }
    // パーティーが全員行動不能の場合の処理
    removeAllStickOut(); // adjustではない
    askFinishCommand();
    disableCommandBtn(true);
    document.getElementById("askFinishCommandBtnNo").disabled = true;
    document.getElementById("closeCommandPopupWindowBtn").style.display = "none";
  } else {
    // 行動可能なモンスターが見つかった場合、コマンド選択画面を表示
    currentMonsterIndex = firstActionableMonsterIndex;
    adjustMonsterIconStickOut();
    displayMessage(`${parties[currentTeamIndex][currentMonsterIndex].name}のこうどう`, "コマンド？");
    // コマンドボタンを有効化
    disableCommandBtn(false);
    if (teamNum === 1) {
      // 敵コマンド選択でplayerを選んだ場合用
      document.getElementById("howToCommandEnemy").style.visibility = "hidden";
      document.getElementById("commandPopupWindow").style.visibility = "hidden";
      // アイコン反転
      prepareBattlePageIcons(true);
      adjustMonsterIconStickOut();
      // barとバフ反転
      setMonsterBarDisplay(true);
    }
  }
}

function initializeMonsterCommands(teamNum) {
  for (const monster of parties[teamNum]) {
    monster.commandInput = "";
    monster.commandTargetInput = null;
    if (isDead(monster)) {
      monster.commandInput = "skipThisTurn";
    } else if (hasAbnormality(monster) || monster.flags.isZombie) {
      monster.commandInput = "normalAICommand";
    }
  }
}

// startIndex（開始位置）と teamNum（対象チーム）を受け取り、行動可能なモンスターのインデックスを返す
// 引数を省略した場合は「先頭(0)から」「現在選択中のチーム」を探す
function findNextActionableMonsterIndex(startIndex = 0, teamNum = currentTeamIndex) {
  const party = parties[teamNum];
  for (let i = startIndex; i < party.length; i++) {
    if (isActionable(party[i])) {
      return i;
    }
  }
  return null;
}

function isActionable(monster) {
  return Boolean(monster && !isDead(monster) && !monster.flags.isZombie && !hasAbnormality(monster));
}

function selectCommand(selectedSkillNum) {
  document.getElementById("selectSkillBtnContainer").style.visibility = "hidden";
  const skillUser = parties[currentTeamIndex][currentMonsterIndex];
  const selectedSkillName = skillUser.skill[selectedSkillNum];
  // commandInputに格納
  skillUser.commandInput = selectedSkillName;
  const selectedSkill = findSkillByName(selectedSkillName);
  // 表示用
  const displaySkillName = selectedSkill.displayName || selectedSkillName;
  const selectedSkillTargetType = selectedSkill.targetType;
  const selectedSkillTargetTeam = selectedSkill.targetTeam;

  // nameからskill配列を検索、targetTypeとtargetTeamを引いてくる
  if (selectedSkillTargetType === "random" || selectedSkillTargetType === "single" || selectedSkillTargetType === "dead") {
    displaySkillDescription(skillUser, selectedSkill, displaySkillName);
    // randomもしくはsingleのときはtextをmonster名から指示に変更、target選択画面を表示
    document.getElementById("commandPopupWindowText").textContent = "たたかう敵モンスターをタッチしてください。";
    if (selectedSkillTargetTeam === "ally") {
      document.getElementById("commandPopupWindowText").textContent = "モンスターをタッチしてください。";
    } else if (selectedSkillTargetType === "dead") {
      document.getElementById("commandPopupWindowText").textContent = "回復するモンスターをタッチしてください。";
    }

    // 味方選択中かつskillのtargetTeamがenemyのとき、または敵選択中かつskillのtargetTeamがallyのとき、敵画像を代入
    // 逆に味方選択中かつtargetTeamがallyのとき、または敵選択中かつtargetTeamがenemyのとき、味方画像を代入
    if ((currentTeamIndex === 0 && selectedSkillTargetTeam === "enemy") || (currentTeamIndex === 1 && selectedSkillTargetTeam === "ally")) {
      selectSkillTargetToggler(1, selectedSkillTargetType, selectedSkillTargetTeam, selectedSkill); // 敵画像
    } else {
      selectSkillTargetToggler(0, selectedSkillTargetType, selectedSkillTargetTeam, selectedSkill); // 味方画像
    }
    document.getElementById("selectSkillTargetContainer").style.visibility = "visible";
  } else if (selectedSkillTargetType === "all" || selectedSkillTargetType === "field") {
    displaySkillDescription(skillUser, selectedSkill, displaySkillName);
    // targetがallのとき、all(yes,no)画面を起動
    document.getElementById("commandPopupWindowText").style.visibility = "hidden";
    // allならmonster名は隠すのみ
    document.getElementById("selectSkillTargetAllText").textContent = displaySkillName + "+3を使用しますか？";
    document.getElementById("selectSkillTargetAll").style.visibility = "visible";
  } else {
    // targetがmeのとき、そのまま終了
    document.getElementById("commandPopupWindowText").style.visibility = "hidden";
    finishSelectingEachMonstersCommand();
  }
  displaySkillResistances(skillUser, selectedSkill);
}

function selectSkillTargetToggler(targetTeamNum, selectedSkillTargetType, selectedSkillTargetTeam, selectedSkill) {
  // target選択、敵画像か味方画像か 通常攻撃かsingle, randomで起動
  for (let i = 0; i < PARTY_SIZE; i++) {
    const targetMonsterElement = document.getElementById(`selectSkillTarget${i}`);
    const targetMonsterWrapper = targetMonsterElement.parentNode; // wrapper要素を取得
    const targetMonster = parties[targetTeamNum][i];

    // モンスター情報が存在しない場合、枠を非表示にしてcontinue
    if (targetMonster) {
      targetMonsterElement.src = targetMonster.iconSrc;
      targetMonsterElement.style.display = "inline";
      targetMonsterWrapper.style.display = "flex";
    } else {
      targetMonsterElement.style.display = "none";
      targetMonsterWrapper.style.display = "none";
      continue; // 次のモンスターの処理へ
    }

    // モンスター情報が存在する場合、初期化で暗転&無効化解除
    toggleDarkenAndClick(targetMonsterElement, false);

    if (selectedSkillTargetType === "dead") {
      // 蘇生などdead対象のskillの場合、蘇生封じを持っていない死亡monsterのみ表示 対象外の生存モンスターまたは蘇生封じ持ちを非表示化
      if (!targetMonster.flags.isDead || targetMonster.buffs.reviveBlock) {
        targetMonsterElement.style.display = "none";
        targetMonsterWrapper.style.display = "none";
      }
    } else {
      // dead以外の通常スキルで、敵対象skillの場合、死亡している敵は非表示化
      if (targetMonster.flags.isDead) {
        if (selectedSkillTargetTeam === "enemy") {
          targetMonsterElement.style.display = "none";
          targetMonsterWrapper.style.display = "none";
        } else if (selectedSkillTargetTeam === "ally") {
          // 味方対象skillは死亡していても非表示ではなく暗転無効化(みがわり等)
          toggleDarkenAndClick(targetMonsterElement, true);
        }
      }
    }

    // スキル指定の除外対象
    if (selectedSkill.requireTargetRace && selectedSkill.targetRace && !targetMonster.race.includes(selectedSkill.targetRace)) {
      toggleDarkenAndClick(targetMonsterElement, true);
    }
    // みがわり系の場合、自分自身と覆う中・覆われ中の対象を暗転&無効化
    if (
      selectedSkill.substituteParams?.scope === "single" &&
      (currentMonsterIndex === i || targetMonster.flags.isSubstituting || targetMonster.flags.hasSubstitute || targetMonster.buffs.substituteSeal)
    ) {
      toggleDarkenAndClick(targetMonsterElement, true);
    }
  }
}

// 画像の暗転と無効化 trueで暗転
function toggleDarkenAndClick(imgElement, enable) {
  if (enable) {
    // 画像を暗くする
    imgElement.style.filter = "brightness(40%)";
    // ポインターイベントを無効化
    imgElement.style.pointerEvents = "none";
  } else {
    // 元の明るさに戻す
    imgElement.style.filter = "brightness(100%)";
    // ポインターイベントを有効化
    imgElement.style.pointerEvents = "auto";
  }
}

// allでyes選択時、skillTarget選択後、ぼうぎょ選択、target:me選択後に起動。次のmonsterのskill選択に移行する
// 行動不能なモンスターのcommandInputは設定済なので単純に増加
function finishSelectingEachMonstersCommand() {
  document.getElementById("selectSkillTargetAll").style.visibility = "hidden";

  // [0][4]の終了時、5が引数に渡されてreturn null
  const nextMonsterIndex = findNextActionableMonsterIndex(currentMonsterIndex + 1);

  // すべてのモンスターの選択が終了した場合
  if (nextMonsterIndex === null) {
    askFinishCommand();
  } else {
    // 行動可能なモンスターが見つかった場合
    currentMonsterIndex = nextMonsterIndex;
    adjustMonsterIconStickOut();
    displayMessage(`${parties[currentTeamIndex][currentMonsterIndex].name}のこうどう`, "コマンド？");
    document.getElementById("commandPopupWindow").style.visibility = "hidden";
    disableCommandBtn(false);
  }
}

async function handleYesButtonClick() {
  document.getElementById("askFinishCommandBtnNo").disabled = false;
  document.getElementById("askFinishCommand").style.visibility = "hidden";
  if (currentTeamIndex === 1) {
    // 初ターンのみ選択コマンドを記録
    if (fieldState.turnNum === 1) {
      recordPresetCommands();
    }
    // 敵も選択終了後は、startBattleへ
    currentMonsterIndex = 0;
    currentTeamIndex = 0;
    // 全員選択不能の場合の非表示解除 味方選択のみ終了時は非表示のまま、敵のコマンド選択方法選択時に再表示
    document.getElementById("closeCommandPopupWindowBtn").style.display = "block";
    // 初期化
    document.getElementById("commandPopupWindow").style.visibility = "hidden";
    disableCommandBtn(true);
    // popupを閉じ、commandBtnを無効化
    prepareBattlePageIcons();
    // barとバフの反転を戻す
    await setMonsterBarDisplay(false);
    removeAllStickOut();
    startBattle();
  } else {
    // 味方選択のみ終了時はyes,no選択画面を閉じ、敵のコマンド選択方法選択画面を表示
    document.getElementById("howToCommandEnemy").style.visibility = "visible";
  }
}

// コマンド選択を終了しますか
function askFinishCommand() {
  document.getElementById("askFinishCommand").style.visibility = "visible";
  document.getElementById("commandPopupWindow").style.visibility = "visible"; // 最後が防御の場合に枠を新規表示
  displayMessage("モンスターたちはやる気だ！");
  disableCommandBtn(true);
  document.getElementById("startBattleWithPresetCommandBtn").style.display = "none"; // 一応全部コマンド選択不可対応
}

// 通常攻撃
document.getElementById("commandNormalAttackBtn").addEventListener("click", function () {
  document.getElementById("startBattleWithPresetCommandBtn").style.display = "none";
  disableCommandBtn(true);
  const skillUser = parties[currentTeamIndex][currentMonsterIndex];
  const normalAttackName = getNormalAttackName(skillUser);
  skillUser.commandInput = normalAttackName;
  document.getElementById("commandPopupWindowText").textContent = "たたかう敵モンスターをタッチしてください。";
  document.getElementById("commandPopupWindowText").style.visibility = "visible";
  selectSkillTargetToggler(currentTeamIndex === 0 ? 1 : 0, "single", "enemy", findSkillByName("通常攻撃")); // 味方画像
  document.getElementById("selectSkillTargetContainer").style.visibility = "visible";
  document.getElementById("commandPopupWindow").style.visibility = "visible";
  displaySkillResistances(skillUser, findSkillByName(normalAttackName));
});

// ぼうぎょ
document.getElementById("commandGuardBtn").addEventListener("click", function () {
  document.getElementById("startBattleWithPresetCommandBtn").style.display = "none";
  parties[currentTeamIndex][currentMonsterIndex].commandInput = "ぼうぎょ";
  finishSelectingEachMonstersCommand();
});

// AI
document.getElementById("commandAIBtn").addEventListener("click", function () {
  document.getElementById("startBattleWithPresetCommandBtn").style.display = "none";
  // 進捗状況を管理する変数tempSelectingMonsterIndexを現在値にセットしてstart
  let tempSelectingMonsterIndex = currentMonsterIndex;

  // index最大4まで連続処理
  while (tempSelectingMonsterIndex < parties[currentTeamIndex].length) {
    const skillUser = parties[currentTeamIndex][tempSelectingMonsterIndex];
    if (isActionable(skillUser)) {
      // コマンド可能な場合、AI指定して、現在選択中のindexを更新
      skillUser.commandInput = "normalAICommand";
      currentMonsterIndex = tempSelectingMonsterIndex;
    }
    tempSelectingMonsterIndex++;
  }
  // tempSelectingMonsterIndexが5になって停止

  // すべてのモンスターについて処理終了時
  adjustMonsterIconStickOut();
  askFinishCommand();
});

// startSelectingCommand() とくぎ選択開始
document.getElementById("commandSelectSkillBtn").addEventListener("click", function () {
  document.getElementById("startBattleWithPresetCommandBtn").style.display = "none";
  disableCommandBtn(true);
  const skillUser = parties[currentTeamIndex][currentMonsterIndex];

  for (let i = 0; i < SKILL_SLOT_COUNT; i++) {
    const selectSkillBtn = document.getElementById(`selectSkillBtn${i}`);
    const skillName = skillUser.skill[i];
    const skillInfo = findSkillByName(skillName);
    const MPcost = calculateMPcost(skillUser, skillInfo);

    // button内のdiv要素とspan要素を取得
    const mpDiv = selectSkillBtn.querySelector(".skill-mp");
    const mpCostSpan = mpDiv.querySelector(".mp-cost"); // span要素を取得
    const nameDiv = selectSkillBtn.querySelector(".skill-name");

    // 表示更新
    nameDiv.textContent = skillInfo.displayName || skillName;
    mpCostSpan.textContent = MPcost; // span要素の中身を更新

    if (cannotUseSkill(skillUser, skillInfo)) {
      selectSkillBtn.disabled = true;
      selectSkillBtn.style.filter = "brightness(48%)";
      selectSkillBtn.style.backgroundColor = "#06718b";
    } else {
      selectSkillBtn.disabled = false;
      selectSkillBtn.style.filter = "brightness(100%)";
      selectSkillBtn.style.backgroundColor = `${getSkillTypeIcons(skillInfo, true)}`;
    }
  }

  document.getElementById("selectSkillBtnContainer").style.visibility = "visible";
  document.getElementById("commandPopupWindowText").textContent = skillUser.name;
  document.getElementById("commandPopupWindowText").style.visibility = "visible";
  document.getElementById("commandPopupWindow").style.visibility = "visible";
  displayMessage("とくぎをえらんでください。");
});

document.querySelectorAll(".selectSkillBtn").forEach((button, index) => {
  button.addEventListener("click", () => {
    selectCommand(index);
  });
});

// all-yesBtnの場合、そのmonsterのコマンド選択終了
document.getElementById("selectSkillTargetBtnYes").addEventListener("click", function () {
  clearAllSkillResistance();
  finishSelectingEachMonstersCommand();
});

// all-noBtn処理
document.getElementById("selectSkillTargetBtnNo").addEventListener("click", function () {
  clearAllSkillResistance();
  document.getElementById("selectSkillTargetAll").style.visibility = "hidden";
  document.getElementById("commandPopupWindow").style.visibility = "hidden";
  disableCommandBtn(false);
  // yes,no画面とpopup全体を閉じる、選択済のcommandInputとtarget:allは後で新規選択されたら上書き
  displayMessage(`${parties[currentTeamIndex][currentMonsterIndex].name}のこうどう`, "コマンド？");
});

// skillTarget選択画面
document.querySelectorAll(".selectSkillTarget").forEach((img) => {
  img.addEventListener("click", () => {
    clearAllSkillResistance();
    const imgId = img.getAttribute("id");
    parties[currentTeamIndex][currentMonsterIndex].commandTargetInput = parseInt(imgId.replace("selectSkillTarget", ""));
    document.getElementById("selectSkillTargetContainer").style.visibility = "hidden";
    document.getElementById("commandPopupWindowText").style.visibility = "hidden";
    // テキストとtarget選択iconを閉じる
    finishSelectingEachMonstersCommand();
  });
});

document.getElementById("commandBackBtn").addEventListener("click", function () {
  document.getElementById("startBattleWithPresetCommandBtn").style.display = "none";
  // 現在選択中のモンスターより前に行動可能なモンスターがいるか確認
  let previousActionableMonsterIndex = currentMonsterIndex - 1;
  while (previousActionableMonsterIndex >= 0) {
    if (isActionable(parties[currentTeamIndex][previousActionableMonsterIndex])) {
      // 行動可能なモンスターが見つかった場合、そのモンスターを選択
      currentMonsterIndex = previousActionableMonsterIndex;
      adjustMonsterIconStickOut();
      displayMessage(`${parties[currentTeamIndex][currentMonsterIndex].name}のこうどう`, "コマンド？");
      return;
    }
    previousActionableMonsterIndex--;
  }
});

// AI調整画面を開く
document.getElementById("commandAdjustAIBtn").addEventListener("click", function () {
  document.getElementById("startBattleWithPresetCommandBtn").style.display = "none";
  disableCommandBtn(true);
  document.getElementById("commandPopupWindowAdjustAiText").textContent = `現在のAI: ${parties[currentTeamIndex][currentMonsterIndex].currentAiType}`;
  document.getElementById("commandPopupWindowAdjustAi").style.visibility = "visible";
  document.getElementById("commandPopupWindow").style.visibility = "visible";
});
document.getElementById("adjustAiShowNoMercy").addEventListener("click", function () {
  parties[currentTeamIndex][currentMonsterIndex].currentAiType = "ガンガンいこうぜ";
  closeSelectCommandPopupWindowContents();
});
// document.getElementById("adjustAiNoSkillUse").addEventListener("click", function () {
//  parties[currentTeamIndex][currentMonsterIndex].currentAiType = "とくぎつかうな";
//  closeSelectCommandPopupWindowContents();
// });
document.getElementById("adjustAiFocusOnHealing").addEventListener("click", function () {
  parties[currentTeamIndex][currentMonsterIndex].currentAiType = "いのちだいじに";
  closeSelectCommandPopupWindowContents();
});

function closeAllPopupContents() {
  document.getElementById("selectSkillTargetContainer").style.visibility = "hidden";
  document.getElementById("selectSkillTargetAll").style.visibility = "hidden";
  document.getElementById("selectSkillBtnContainer").style.visibility = "hidden";
  document.getElementById("commandPopupWindow").style.visibility = "hidden";
  document.getElementById("commandPopupWindowText").style.visibility = "hidden";
  document.getElementById("commandPopupWindowAdjustAi").style.visibility = "hidden";
  document.getElementById("askFinishCommand").style.visibility = "hidden";
  document.getElementById("howToCommandEnemy").style.visibility = "hidden";
  clearAllSkillResistance(); // 耐性表示も削除
}

// 全て閉じてcommandBtnを有効化する
function closeSelectCommandPopupWindowContents() {
  closeAllPopupContents();
  disableCommandBtn(false);
  displayMessage(`${parties[currentTeamIndex][currentMonsterIndex].name}のこうどう`, "コマンド？");
}

// 閉じるボタンにイベントリスナー追加
document.getElementById("closeCommandPopupWindowBtn").addEventListener("click", function () {
  closeSelectCommandPopupWindowContents();
});

function disableCommandBtn(boolean) {
  document.querySelectorAll(".commandBtn").forEach((button) => {
    button.disabled = boolean;
    if (boolean) {
      button.style.opacity = "0.2";
    } else {
      button.style.opacity = "";
    }
  });
}

// コマンド選択終了画面でno選択時、yes,no選択画面とpopup全体を閉じて5体目コマンド選択前に戻す
document.getElementById("askFinishCommandBtnNo").addEventListener("click", function () {
  document.getElementById("askFinishCommand").style.visibility = "hidden";
  document.getElementById("commandPopupWindow").style.visibility = "hidden";
  disableCommandBtn(false);

  // 最後尾の行動可能なモンスターのインデックスを取得
  currentMonsterIndex = parties[currentTeamIndex].length - 1;
  while (currentMonsterIndex >= 0 && !isActionable(parties[currentTeamIndex][currentMonsterIndex])) {
    currentMonsterIndex--;
  }

  // 選択中のモンスターを強調表示
  adjustMonsterIconStickOut();
  displayMessage(`${parties[currentTeamIndex][currentMonsterIndex].name}のこうどう`, "コマンド？");
});

// コマンド選択終了画面でyes選択時、コマンド選択を終了
document.getElementById("askFinishCommandBtnYes").addEventListener("click", async function () {
  await handleYesButtonClick();
});

// 敵のコマンド選択方法-player
document.getElementById("howToCommandEnemyBtnPlayer").addEventListener("click", function () {
  // 全員選択不能の場合の非表示解除 敵のコマンド選択方法選択時に再表示
  document.getElementById("closeCommandPopupWindowBtn").style.display = "block";
  startSelectingCommandForFirstMonster(1);
});

// 敵のコマンド選択方法-improvedAI
document.getElementById("howToCommandEnemyBtnImprovedAI").addEventListener("click", function () {
  // 全員選択不能の場合の非表示解除 敵のコマンド選択方法選択時に再表示
  document.getElementById("closeCommandPopupWindowBtn").style.display = "block";
  currentMonsterIndex = 0;
  currentTeamIndex = 1;
  document.getElementById("howToCommandEnemy").style.visibility = "hidden";
  document.getElementById("commandPopupWindow").style.visibility = "hidden";
});

// ==========================================
// MARK: プリセットコマンド
// ==========================================

// 1ラウンド目のコマンド決定時に自動更新
function recordPresetCommands() {
  presetCommands.length = 0;
  for (const party of parties) {
    const partyPreset = [];
    for (const monster of party) {
      partyPreset.push({
        command: monster.commandInput,
        target: monster.commandTargetInput,
      });
    }
    presetCommands.push(partyPreset);
  }
}

// 記録したコマンドで対戦開始
document.getElementById("startBattleWithPresetCommandBtn").addEventListener("click", function () {
  // 非表示化 プリセット存在時に再戦等でpreparebattleが実行されれば再表示 finishBtn実行時はプリセット削除 一体でもコマンドを開始したらbtnは非表示
  document.getElementById("startBattleWithPresetCommandBtn").style.display = "none";
  startBattleWithPresetCommands();
});

function startBattleWithPresetCommands() {
  for (let partyIndex = 0; partyIndex < parties.length; partyIndex++) {
    const party = parties[partyIndex];
    const partyPreset = presetCommands[partyIndex];
    for (let monsterIndex = 0; monsterIndex < party.length; monsterIndex++) {
      if (partyPreset && partyPreset[monsterIndex]) {
        party[monsterIndex].commandInput = partyPreset[monsterIndex].command;
        party[monsterIndex].commandTargetInput = partyPreset[monsterIndex].target;
      }
    }
  }
  currentTeamIndex = 1;
  handleYesButtonClick();
}

// ==========================================
// MARK: AIロジック
// ==========================================

// AIコマンド決定 - ガンガンいこうぜ
function decideAICommandShowNoMercy(skillUser) {
  const availableSkills = [];
  const validTargets = skillUser.aliveEnemies;
  if (validTargets.length === 0) {
    return [null, null];
  } else {
    validTargets.sort((a, b) => {
      const ratioA = a.currentStatus.HP / a.defaultStatus.HP;
      const ratioB = b.currentStatus.HP / b.defaultStatus.HP;
      return ratioA === ratioB ? a.currentStatus.HP - b.currentStatus.HP : ratioA - ratioB;
    });
  }

  for (const skillName of skillUser.skill) {
    const skillInfo = findSkillByName(skillName);
    if (
      !skillUser.availableSkillsOnAIthisTurn.includes(skillName) ||
      isSkillUnavailableForAI(skillName) ||
      skillUser.disabledSkillsByPlayer.includes(skillName) ||
      cannotUseSkill(skillUser, skillInfo) ||
      skillInfo.scalingStat === "none" ||
      skillInfo.targetTeam !== "enemy"
    ) {
      continue;
    }

    let killableCount = 0;
    let totalDamage = 0;
    let target = null;
    let skipSkill = false; // Flag to skip the current skill

    // allの場合 killableCountとtotalDamageは累計 targetは未指定
    if (skillInfo.targetType === "all") {
      for (const target of validTargets) {
        const resistance = calculateResistance(skillUser, skillInfo.element, target, fieldState.isDistorted, skillInfo);
        // ひとつでも吸収反射ならばbreak後に次skillにcontinue
        if (resistance < 0 || isSkillReflected(skillInfo, target)) {
          skipSkill = true;
          break;
        }
        const { damage: damagePerHit } = calculateDamage(skillUser, skillUser, skillInfo, target, resistance, true, true, false, null, 1, null);
        const damage = damagePerHit * (skillInfo.hitCount || 1);
        totalDamage += damage;
        if (damage >= target.currentStatus.HP) {
          killableCount++;
        }
      }
    } else {
      // single randomの場合 killableCountとtotalDamageは個別 target指定
      let bestTargetDamage = 0;
      for (const potentialTarget of validTargets) {
        const resistance = calculateResistance(skillUser, skillInfo.element, potentialTarget, fieldState.isDistorted, skillInfo);
        if (resistance < 0 || isSkillReflected(skillInfo, potentialTarget)) {
          // randomの場合、ひとつでも吸収反射ならばbreak後に次skillにcontinue
          if (skillInfo.targetType === "random") {
            skipSkill = true;
            break;
          }
          continue;
        }
        // 倒せる敵を最終決定済の場合、反射吸収判定だけループを継続してランダム特技の使用禁止条件をcheck
        if (killableCount === 1) {
          continue;
        }
        const { damage: damagePerHit } = calculateDamage(skillUser, skillUser, skillInfo, potentialTarget, resistance, true, true, false, null, 1, null);
        const damage = damagePerHit * (skillInfo.hitCount || 1);

        // 倒せる場合 既にHP低い順にsortされているので、このpotentialTargetに最終決定 ただしランダム特技の反射吸収防止のため、breakはせず反射吸収判定のみ継続
        if (damage >= potentialTarget.currentStatus.HP) {
          killableCount = 1;
          totalDamage = damage; // killableCountは最大で1 totalDamageは個別
          target = potentialTarget;
        } else if (damage > bestTargetDamage) {
          // 倒せない場合 これまでのbestTargetDamageより大きければ更新して次の判定へ 初回は0なのでダメージが通りさえすれば確定更新
          bestTargetDamage = damage;
          totalDamage = bestTargetDamage;
          target = potentialTarget;
        }
      }

      // singleで、もし全てのpotentialTargetに対して反射吸収によるcontinueし続けたならば
      if (!target) {
        skipSkill = true;
      }
    }

    // 次skillに移行
    if (skipSkill) continue;
    // 全ての相手にダメージが通らない場合 (allの累計が0 または single randomで個別の相手に対するdamageが全ての0) 通常攻撃のほうがダメージが出るのでcontinue
    if (killableCount === 0 && totalDamage === 0) continue;

    availableSkills.push({
      skillInfo,
      killableCount,
      totalDamage,
      target,
    });
  }

  availableSkills.sort((a, b) => {
    if (a.killableCount !== b.killableCount) {
      return b.killableCount - a.killableCount;
    } else {
      return b.totalDamage - a.totalDamage;
    }
  });

  if (availableSkills.length > 0) {
    const bestSkill = availableSkills[0];
    return [bestSkill.skillInfo, bestSkill.target];
  } else {
    // 全部ダメなら通常攻撃
    return decideAICommandNoSkillUse(skillUser);
  }
}

// AIコマンド決定 - いのちだいじに
function decideAICommandFocusOnHeal(skillUser) {
  let executingSkill = null;
  const availableReviveSkills = [];
  const availableAllHealSkills = [];
  const availableSingleHealSkills = [];
  for (const skillName of skillUser.skill) {
    const skillInfo = findSkillByName(skillName);
    // 除外条件のいずれかを満たすとき次へ送る 蘇生か回復技のみに選定
    if (
      !skillUser.availableSkillsOnAIthisTurn.includes(skillName) ||
      isSkillUnavailableForAI(skillName) ||
      skillUser.disabledSkillsByPlayer.includes(skillName) ||
      cannotUseSkill(skillUser, skillInfo)
    ) {
      continue;
    }
    // 分けて格納
    if (skillInfo.targetType === "dead") {
      availableReviveSkills.push(skillInfo);
    } else if (skillInfo.isHealSkill && skillInfo.targetType === "all") {
      availableAllHealSkills.push(skillInfo);
    } else if (skillInfo.isHealSkill) {
      availableSingleHealSkills.push(skillInfo); // randomも可能性はある
    }
  }
  // 蘇生技所持時 かつ 蘇生target存在時に蘇生を指定
  if (availableReviveSkills.length > 0) {
    const validTargets = skillUser.allies.filter((monster) => monster.flags.isDead && !monster.flags.isZombie && !monster.buffs.reviveBlock);
    let fastestTarget = null;
    // validTargetsが存在するとき、targetを決定してそこに蘇生技を打ってreturn
    if (validTargets.length > 0) {
      fastestTarget = validTargets[0];
      for (let i = 1; i < validTargets.length; i++) {
        // ランクが高い または 同ランクかつ素早さが高い場合更新
        if (validTargets[i].rank > fastestTarget.rank) {
          fastestTarget = validTargets[i];
        } else if (validTargets[i].rank === fastestTarget.rank && validTargets[i].modifiedSpeed > fastestTarget.modifiedSpeed) {
          fastestTarget = validTargets[i];
        }
      }
      // 決定したtargetに蘇生技を撃つ commandInputはそのまま
      executingSkill = availableReviveSkills[0];
      return [executingSkill, fastestTarget];
    }
  }
  // 蘇生技未所持 または 有効なtargetがいなかった場合
  const validHealTargets = skillUser.allies.filter((monster) => !monster.flags.isDead && !monster.flags.isZombie && monster.currentStatus.HP !== monster.defaultStatus.HP);
  // 回復可能な味方がいる場合は回復技を撃つ
  if (validHealTargets.length > 0) {
    // 全体回復技所持時はそれを選んでreturn
    if (availableAllHealSkills.length > 0) {
      executingSkill = availableAllHealSkills[0];
      return [executingSkill, null];
    }
    // 単体乱打回復技所持時
    if (availableSingleHealSkills.length > 0) {
      let lowestTarget = null;
      lowestTarget = validHealTargets[0];
      for (let i = 1; i < validHealTargets.length; i++) {
        const currentTarget = validHealTargets[i];
        // 最低値のmonsterに更新
        if (currentTarget.currentStatus.HP / currentTarget.defaultStatus.HP < lowestTarget.currentStatus.HP / lowestTarget.defaultStatus.HP) {
          lowestTarget = currentTarget;
        }
      }
      // 決定したtargetに回復技を撃つ commandInputはそのまま
      executingSkill = availableSingleHealSkills[0];
      return [executingSkill, lowestTarget];
    }
  }
  // 全部ダメなら通常攻撃
  return decideAICommandNoSkillUse(skillUser);
}

// AIコマンド決定 - とくぎつかうな
function decideAICommandNoSkillUse(skillUser) {
  let executingSkill;
  let targetMonster = decideNormalAttackTarget(skillUser);
  // 反射持ちをなるべく選択しないようにして選出された返り値さえ反射持ち(つまり全員反射持ち)の場合、防御に設定
  if (targetMonster && targetMonster.buffs.slashReflection && targetMonster.buffs.slashReflection.isKanta) {
    executingSkill = findSkillByName("ぼうぎょ");
    targetMonster = null;
  } else {
    // それ以外の場合は通常攻撃を選択 targetはそのまま
    executingSkill = findSkillByName(getNormalAttackName(skillUser));
  }
  return [executingSkill, targetMonster];
}

function getMonsterAiCommand(skillUser) {
  if (skillUser.currentAiType === "いのちだいじに") {
    return decideAICommandFocusOnHeal(skillUser);
  } else if (skillUser.currentAiType === "ガンガンいこうぜ") {
    return decideAICommandShowNoMercy(skillUser);
  } else if (skillUser.currentAiType === "とくぎつかうな") {
    return decideAICommandNoSkillUse(skillUser);
  }
}

// AI追撃targetを返す
function decideNormalAttackTarget(skillUser) {
  // 生きている敵のみに絞り込む
  const aliveEnemies = skillUser.aliveEnemies;

  // #1: 状態異常・反射のどちらも持っていない敵を探す
  let candidates = aliveEnemies.filter((monster) => !hasAbnormalityOfAINormalAttack(monster) && !(monster.buffs.slashReflection && monster.buffs.slashReflection.isKanta));
  if (candidates.length > 0) {
    return findLowestHPRateTarget(candidates);
  }

  // #2: 状態異常は持っているが、反射は持っていない敵を探す
  candidates = aliveEnemies.filter((monster) => hasAbnormalityOfAINormalAttack(monster) && !(monster.buffs.slashReflection && monster.buffs.slashReflection.isKanta));
  if (candidates.length > 0) {
    return findLowestHPRateTarget(candidates);
  }

  // #3: 反射を持っている敵を探す
  candidates = aliveEnemies.filter((monster) => monster.buffs.slashReflection && monster.buffs.slashReflection.isKanta);
  if (candidates.length > 0) {
    return findLowestHPRateTarget(candidates);
  }

  // 対象が見つからない場合はnullを返す
  return null;
}

// 最もHP割合が低いモンスターを探すヘルパー関数
function findLowestHPRateTarget(candidates) {
  let target = candidates[0];
  let lowestHPRate = target.currentStatus.HP / target.defaultStatus.HP;
  let lowestHP = target.currentStatus.HP;

  for (let i = 1; i < candidates.length; i++) {
    const currentHPRate = candidates[i].currentStatus.HP / candidates[i].defaultStatus.HP;
    const currentHP = candidates[i].currentStatus.HP;

    if (currentHPRate < lowestHPRate) {
      target = candidates[i];
      lowestHPRate = currentHPRate;
      lowestHP = currentHP;
    } else if (currentHPRate === lowestHPRate && currentHP < lowestHP) {
      target = candidates[i];
      lowestHP = currentHP;
    }
  }
  return target;
}

function hasAbnormalityOfAINormalAttack(monster) {
  return ["confused", "paralyzed", "asleep"].some((k) => monster.buffs[k]);
}

// ==========================================
// MARK: 特性管理・実行
// ==========================================

const ABILITY_TIMING_CONFIG = {
  initial: {
    allowWhenDead: true,
    skipMessage: true,
    preSleep: 0,
    postMessageSleep: 0,
    postActSleep: 0,
    endSleep: 0,
  },
  initialAttack: {
    allowWhenDead: true,
    preSleep: 300,
    postMessageSleep: 300,
    postActSleep: 0,
    endSleep: 0,
  },
  turnStart: {
    preSleep: 300,
    postMessageSleep: 300,
    postActSleep: 0,
    endSleep: 150,
  },
  support: {
    checkTurnFilter: true,
    preSleep: 300,
    postMessageSleep: 300,
    postActSleep: 0,
    endSleep: 150,
  },
  attack: {
    checkTurnFilter: true,
    skipWhenStoned: true,
    preSleep: 300,
    postMessageSleep: 300,
    postActSleep: 0,
    endSleep: 150,
  },
  afterAction: {
    allowWhenZombie: true,
    preSleep: 300,
    postMessageSleep: 300,
    postActSleep: 200,
    endSleep: 0,
  },
  afterActionHeal: {
    allowWhenZombie: true,
    skipMessage: true,
    preSleep: 200,
    postMessageSleep: 0,
    postActSleep: 200,
    endSleep: 0,
  },
  counter: {
    initialSleep: 300,
    preSleep: 300,
    postMessageSleep: 300,
    postActSleep: 200,
    endSleep: 0,
    maxExecutions: 1,
  },
  death: {
    allowWhenDead: true,
    allowWhenZombie: true,
    preSleep: 500,
    postMessageSleep: 300,
    postActSleep: 200,
    endSleep: 150,
  },
  following: {
    allowWhenZombie: true,
    skipMessage: true,
    preSleep: 0,
    postMessageSleep: 0,
    postActSleep: 0,
    endSleep: 0,
  },
  zombify: {
    allowWhenZombie: true,
    skipMessage: true,
    preSleep: 0,
    postMessageSleep: 0,
    postActSleep: 0,
    endSleep: 0,
  },
  tagTransformation: {
    allowWhenDead: true,
    skipMessage: true,
    preSleep: 0,
    postMessageSleep: 0,
    postActSleep: 0,
    endSleep: 0,
  },
  reviveNextTurn: {
    allowWhenDead: true,
    skipMessage: true,
    preSleep: 0,
    postMessageSleep: 0,
    postActSleep: 0,
    endSleep: 0,
  },
};

function matchesAbilityTurnCondition(ability, turnNum) {
  if (ability.turns && !ability.turns.includes(turnNum)) return false;
  if (ability.turnType === "even" && turnNum % 2 !== 0) return false;
  if (ability.turnType === "odd" && turnNum % 2 === 0) return false;
  if (ability.fromTurn && turnNum < ability.fromTurn) return false;
  return true;
}

function resolveGrantTargets(caster, grantConfig, args = []) {
  const targetScope = typeof grantConfig === "string" ? grantConfig : grantConfig?.targetScope;
  const excludeSelf = typeof grantConfig === "object" && Boolean(grantConfig?.excludeSelf);
  const rawRandomCount = typeof grantConfig === "object" ? grantConfig?.randomCount : undefined;

  let targets = [];
  switch (targetScope) {
    case "self":
      targets = [caster];
      break;
    case "allies":
      targets = [...caster.allies];
      break;
    case "enemies":
      targets = [...caster.enemies];
      break;
    case "all":
      targets = [...caster.allies, ...caster.enemies];
      break;
    case "counterTarget":
      targets = args[0] ? [args[0]] : [];
      break;
    case "randomAlly":
    case "randomEnemy": {
      const source = targetScope === "randomAlly" ? caster.allies : caster.enemies;
      const candidates = source.filter((m) => !m.flags?.isDead && !m.flags?.isZombie && (!excludeSelf || m !== caster));
      if (candidates.length === 0) return [];
      const resolvedCount = typeof rawRandomCount === "function" ? rawRandomCount(caster, ...args) : (rawRandomCount ?? 1);
      const count = Math.max(0, resolvedCount);
      return Array.from({ length: count }, () => candidates[Math.floor(Math.random() * candidates.length)]);
    }
    default:
      return [];
  }

  if (excludeSelf) {
    targets = targets.filter((m) => m !== caster);
  }
  return targets;
}

/**
 * 同一特性が既に付与されているか判定する
 * @param {Object} target - 対象モンスター
 * @param {Object} abilityDef - 特性定義オブジェクトの参照
 * @returns {boolean}
 */
function hasDuplicateAbility(target, abilityDef) {
  if (!Array.isArray(target?.abilities)) return false;
  return target.abilities.some((ab) => ab.sourceAbility === abilityDef);
}

/**
 * モンスターに特性を付与する統一関数
 * @param {Object} target - 付与対象のモンスター
 * @param {Object} abilityDef - 特性定義オブジェクト（monsterAbilities / gearAbilities / grantedAbilities の要素）
 * @param {Object} [options={}]
 * @param {Object} [options.overrides] - 動的に上書きするプロパティ（例: { turns: [nextTurn] }）
 * @param {string} [options.sourceType="granted"] - 出自
 * @returns {boolean} 付与できた場合は true、重複で見送られた場合は false
 */
function grantAbility(target, abilityDef, options = {}) {
  if (!target || !abilityDef) return false;
  if (!Array.isArray(target.abilities)) {
    target.abilities = [];
  }

  const { overrides = {}, sourceType = "granted" } = options;

  if (hasDuplicateAbility(target, abilityDef)) {
    return false;
  }

  target.abilities.push({
    ...abilityDef,
    ...overrides,
    sourceType,
    sourceAbility: abilityDef,
  });

  return true;
}

/**
 * 特定の定義参照を持つ特性をモンスターから削除する（転移元や上書き時の解除用）
 * @param {Object} target
 * @param {Object} abilityDef
 */
function removeAbility(target, abilityDef) {
  if (!Array.isArray(target?.abilities) || !abilityDef) return;
  target.abilities = target.abilities.filter((ab) => ab.sourceAbility !== abilityDef);
}

function executeGrantAbility(caster, ability, shouldShowMessage) {
  const grantConfig = ability.grantAbility;
  const targets = resolveGrantTargets(caster, grantConfig);

  for (const target of targets) {
    const isMatch = !grantConfig.targetCondition || grantConfig.targetCondition(target, caster);
    if (!isMatch) {
      if (shouldShowMessage) displayMiss(target);
      continue;
    }

    const granted = grantAbility(target, grantConfig.ability);

    if (!granted) {
      if (shouldShowMessage) displayMiss(target);
      continue;
    }
    // 特性付与に成功したときだけ付随バフを同時に付ける（アイコン・持続ターン管理用）、applyBuffへskipMessageを渡す
    if (grantConfig.buffs) {
      applyBuff(target, structuredClone(grantConfig.buffs), caster, false, !shouldShowMessage);
    }
  }
}

async function executeGrantBuff(caster, ability, skipMessage, args = []) {
  const grantConfig = ability.grantBuff;
  const targets = resolveGrantTargets(caster, grantConfig, args);

  for (const rawTarget of targets) {
    const target = grantConfig.resolveSubstitute ? getSubstituteTarget(rawTarget) : rawTarget;
    if (!target || target.flags?.isDead) {
      continue;
    }

    const isMatch = !grantConfig.targetCondition || grantConfig.targetCondition(target, caster, ...args);
    if (!isMatch) {
      continue;
    }

    const rawBuffs = typeof grantConfig.buffs === "function" ? grantConfig.buffs(target, caster, ...args) : grantConfig.buffs;
    if (!rawBuffs) {
      continue;
    }

    for (const [buffKey, buffData] of Object.entries(rawBuffs)) {
      const isZombieBuffable = Boolean(buffData?.zombieBuffable ?? BUFF_MASTER[buffKey]?.zombieBuffable);
      if (target.flags?.isZombie && !isZombieBuffable) {
        continue;
      }

      applyBuff(target, { [buffKey]: structuredClone(buffData) }, caster, false, skipMessage);
      if (!skipMessage) {
        await sleep(150);
      }
    }
  }
}

async function runAbility(monster, timing, context = {}) {
  const config = ABILITY_TIMING_CONFIG[timing];
  if (!config || !monster?.abilities?.length) return 0;

  if (!config.allowWhenDead && monster.flags.isDead) return 0;
  if (!config.allowWhenZombie && monster.flags.isZombie) return 0;
  if (config.skipWhenStoned && monster.buffs.stoned) return 0;

  if (config.initialSleep) {
    await sleep(config.initialSleep);
  }

  const args = context.args ?? [];

  const isReviving = timing === "death" && Boolean((monster.buffs.autoRevive && !monster.buffs.reviveBlock) || monster.buffs.tagTransformation);

  const abilitySourceOrder = {
    gear: 0, // 装備により付与された特性
    innate: 1, // 最初から自分固有で所持していた特性
    granted: 2, // 追加で付与された特性（grantAbility / shihai / 変身時など）
    skill: 3, // 特技による付与（反撃構えなど）
  };
  // 別配列を作成してからループし、ループ中のpushによるインデックスずれを防止
  // 1. priority降順（デフォルト0で高いものが先）
  // 2. priorityが同じ場合はsourceType順（gear -> innate -> granted）装備→はんげきのゆきだま→天風のたづなという優先順を反映
  const targetAbilities = monster.abilities
    .filter((ab) => ab.timing === timing)
    .sort((a, b) => {
      const priorityDiff = (b.priority ?? 0) - (a.priority ?? 0);
      if (priorityDiff !== 0) return priorityDiff;

      const orderA = abilitySourceOrder[a.sourceType] ?? abilitySourceOrder.granted;
      const orderB = abilitySourceOrder[b.sourceType] ?? abilitySourceOrder.granted;
      return orderA - orderB;
    });
  let executedCount = 0;

  for (const ability of targetAbilities) {
    if (config.checkTurnFilter && !matchesAbilityTurnCondition(ability, fieldState.turnNum)) {
      continue;
    }
    if (context.triggerName !== undefined && ability.triggerName !== context.triggerName) {
      continue;
    }
    if (ability.hasExecuted) {
      continue;
    }
    if (timing === "death") {
      if ((isReviving && !ability.executeOnRevive) || (monster.flags.skipDeathAbility && !ability.ignoreSkipDeathAbilityFlag)) {
        continue;
      }
    }
    if (ability.unavailableIf && ability.unavailableIf(monster, ...args)) {
      continue;
    }

    if (config.preSleep) {
      await sleep(config.preSleep);
    }

    const shouldShowMessage = !config.skipMessage && !ability.disableMessage;
    if (shouldShowMessage) {
      if (typeof ability.message === "function") {
        ability.message(monster);
        if (config.postMessageSleep) await sleep(config.postMessageSleep);
      } else if (ability.name) {
        displayMessage(`${monster.name}の特性 ${ability.name}が発動！`);
        if (config.postMessageSleep) await sleep(config.postMessageSleep);
      }
    }

    if (ability.grantAbility) {
      executeGrantAbility(monster, ability, shouldShowMessage);
    }
    if (ability.act) {
      await ability.act(monster, ...args);
    }
    if (ability.grantBuff) {
      await executeGrantBuff(monster, ability, Boolean(config.skipMessage), args);
    }

    if (ability.isOneTimeUse) {
      ability.hasExecuted = true; // シャローコピーしており汚染されない
    }
    if (ability.removeAfterExecute) {
      monster.abilities = monster.abilities.filter((ab) => ab !== ability);
    }

    executedCount++;
    if (config.postActSleep) {
      await sleep(config.postActSleep);
    }

    if (config.maxExecutions && executedCount >= config.maxExecutions) {
      break;
    }
  }

  if (config.endSleep) {
    await sleep(config.endSleep);
  }

  return executedCount;
}

function grantSkillCounterAbility(target, abilityDef) {
  // 削除処理（filter）は行わず、特技由来（skill）としてそのまま付与（重複時は grantAbility 側で自動スキップ）
  grantAbility(target, abilityDef, { sourceType: "skill" });
}

// ==========================================
// MARK: バトルシステム
// ==========================================

// パテ設定画面の確定で起動
async function prepareBattle() {
  // 初期化
  fieldState = { turnNum: 0, deathCount: { 0: 0, 1: 0 }, completeDeathCount: { 0: 0, 1: 0 } };
  currentTeamIndex = 0;
  currentMonsterIndex = 0;
  turnOrder = [];
  deathActionQueue = [];
  isProcessingDeathAction = false;
  buffDisplayTimers.forEach((timerId) => clearTimeout(timerId));
  buffDisplayTimers.clear();

  // 初期生成
  for (let i = 0; i < parties.length; i++) {
    const party = parties[i];
    // 要素ID用のprefix
    const prefix = i === 0 ? "ally" : "enemy";
    const reversedPrefix = i === 1 ? "ally" : "enemy";

    // リーダースキルの取得
    const firstMonster = party[0];

    for (let j = 0; j < party.length; j++) {
      const monster = party[j];

      // 敵味方識別子を追加
      monster.teamID = i;
      monster.enemyTeamID = i === 0 ? 1 : 0;

      // ゲッターで敵味方を取得可能とする
      Object.defineProperties(monster, {
        allies: {
          get() {
            return parties[this.teamID];
          },
        },
        enemies: {
          get() {
            return parties[this.enemyTeamID];
          },
        },
        aliveAllies: {
          get() {
            return parties[this.teamID].filter((m) => !m.flags?.isDead);
          },
        },
        aliveEnemies: {
          get() {
            return parties[this.enemyTeamID].filter((m) => !m.flags?.isDead);
          },
        },
      });

      // 各要素のIDを作成
      monster.index = j;
      monster.slotId = `parties[${i}][${j}]`;
      monster.iconElementId = `${prefix}BattleIcon${j}`;
      monster.reversedIconElementId = `${reversedPrefix}BattleIcon${j}`;
      monster.iconSrc = `images/icons/${monster.id}.jpeg`;

      // skill生成
      monster.skill = [...monster.defaultSkill];
      monster.availableSkillsOnAIthisTurn = [...monster.skill];

      // ステータス初期化
      monster.defaultStatus = {};
      for (const key in monster.displayStatus) {
        monster.defaultStatus[key] = calculateFinalStat(monster, firstMonster, key, party);
      }
      monster.currentStatus = { ...monster.defaultStatus };

      // 初期化
      monster.commandInput = "";
      monster.commandTargetInput = null;
      monster.currentAiType = monster.defaultAiType || DEFAULT_AI_TYPE;
      monster.buffs = {};
      monster.flags = { unavailableSkills: [], thisTurn: {} };
      // monsterAbilitiesとgearAbilitiesを初期化
      monster.abilities = [];
      if (monster.gear && gearAbilities[monster.gear.id]) {
        for (const gearAb of gearAbilities[monster.gear.id]) {
          grantAbility(monster, gearAb, { sourceType: "gear" });
        }
      }
      for (const ab of monsterAbilities[monster.id] || []) {
        grantAbility(monster, ab, { sourceType: "innate" });
      }
    }
  }

  // 数が不均衡な場合に備えて存在しないbarを削除しつつ全体のbarを更新
  await setMonsterBarDisplay();
  // 戦闘画面の10のimgのsrcを設定
  // partyの中身のidとgearIdから、適切な画像を設定
  prepareBattlePageIcons();
  // 最初に全てのpopupを閉じる
  closeAllPopupContents();
  // コマンドボタン無効化 特性演出終了後に有効化
  disableCommandBtn(true);
  removeAllStickOut();
  // bgmを再生
  playBGM();
  // field管理用変数の導入はglobalで
  // プリセット存在時のみプリセットを用いた戦闘開始を可能に
  if (presetCommands.length > 0) {
    document.getElementById("startBattleWithPresetCommandBtn").style.display = "block";
  } else {
    document.getElementById("startBattleWithPresetCommandBtn").style.display = "none";
  }
  await startTurn();
}

// ターン開始時処理、毎ラウンド移行時とprepareBattleから起動
async function startTurn() {
  // ターン終了時処理
  // 超ドレアム処理 1ターン目(turnNum0)以降で実行
  if (fieldState.turnNum > 0) {
    await releaseDreamTransformation();
  }
  // ターン終了時loop
  for (const party of parties) {
    for (const monster of party) {
      // 亡者解除
      if (monster.flags.isZombie) {
        ascension(monster, true);
      }
    }
  }
  // ラウンド最初の昇天処理後に戦闘終了確認
  if (isBattleOver()) {
    removeAllStickOut();
    await processReviveNextTurn(true); // 戦闘終了時は演出skipで蘇生を実行して終了
    return;
  }
  // ターン開始時処理
  fieldState.turnNum++;
  console.log(`ラウンド${fieldState.turnNum}`);
  const turnNum = fieldState.turnNum;
  fieldState.cooperation = {
    lastTeamID: null,
    lastSkillType: null,
    count: 1,
    isValid: false,
  };
  // フィールド効果のターン経過カウントダウン
  const fieldKeys = ["isReverse", "isDistorted", "psychoField", "disableReverse", "stonedBlock"];
  for (const key of fieldKeys) {
    if (fieldState[key]) {
      fieldState[key]--;
      if (fieldState[key] <= 0) {
        delete fieldState[key];
      }
    }
  }
  adjustFieldStateDisplay();
  removeAllStickOut();

  // ターン開始時loop
  for (const party of parties) {
    for (const monster of party) {
      // calculateModifiedSpeed ラウンド開始時に毎ターン起動 行動順生成はコマンド選択後
      monster.modifiedSpeed = monster.currentStatus.spd * (0.985 + Math.random() * 0.03); // 0.97と0.05だが+-1.5%に緩和
      // flag削除 ぼうぎょ・覆い隠す以外の身代わり
      delete monster.flags.guard;
      // ターン限定flagsを初期化
      monster.flags.thisTurn = {};
      if (monster.flags.isSubstituting && !monster.flags.isSubstituting.cover) {
        delete monster.flags.isSubstituting;
      }
      if (monster.flags.hasSubstitute && !monster.flags.hasSubstitute.cover) {
        delete monster.flags.hasSubstitute;
      }
      // みがわり削除後の更新はcleanupMonsterBuffs内で
    }
  }
  // 前ターンの死亡によるskipThisTurnが残り、防衛指令のにおうだちなどが発動しないのを防止
  initializeMonsterCommands(0);
  initializeMonsterCommands(1);
  // ぼうぎょタグを削除
  removeAllRecede();

  // バフ持続時間のデクリメント（ターン開始時）
  for (const party of parties) {
    for (const monster of party) {
      await cleanupMonsterBuffs(monster, "turnStart");
    }
  }

  if (turnNum === 1) {
    displayMessage(`${parties[1][0].name}たちが あらわれた！`);
    await sleep(600);
    displayMessage("モンスターの特性が発動した！");
    for (const party of parties) {
      for (const monster of party) {
        await runAbility(monster, "initial");
        updateMonsterBuffsDisplay(monster);
      }
    }
    await sleep(600);
    for (const party of parties) {
      for (const monster of party) {
        await runAbility(monster, "initialAttack");
      }
    }
    await sleep(600);
  }
  displayMessage(`ラウンド${turnNum}`, null, true);
  document.getElementById("turnNumDisplay").textContent = `残りラウンド ${11 - turnNum}`;
  await sleep(300);

  await processReviveNextTurn(false);

  // 復活後、gameRule処理 ability前に発動するもの
  if (gameRule.length > 0) {
    for (const ruleName of gameRule) {
      const rule = gameRuleData.find((rule) => rule.name === ruleName);
      if (!rule.executeAfterAbilities && (!rule.turn || rule.turn === fieldState.turnNum)) {
        await sleep(150);
        displayMessage(`特殊ルール ${ruleName}が発動！`);
        console.log(`特殊ルール ${ruleName}が発動！`);
        rule.act();
        await sleep(100);
      }
    }
  }

  await sleep(700);
  // 開始時abilityがあれば実行 (バーン変身)
  for (const party of parties) {
    for (const monster of party) {
      await runAbility(monster, "turnStart");
    }
  }
  // partiesに順番にバフ適用・supportAbilities発動
  for (const party of parties) {
    for (const monster of party) {
      await runAbility(monster, "support");
      await executeCountDown(monster);
      await executeContinuousHealing(monster);
      // 毎カウントダウン後に戦闘終了確認
      if (isBattleOver()) {
        removeAllStickOut();
        return;
      }
    }
  }

  const abilityOrder = decideAbilityOrder();
  for (const monster of abilityOrder) {
    await runAbility(monster, "attack");
  }

  // ability後に発動するgameRule処理 特技シャッフルなど
  if (gameRule.length > 0) {
    for (const ruleName of gameRule) {
      const rule = gameRuleData.find((rule) => rule.name === ruleName);
      if (rule.executeAfterAbilities && (!rule.turn || rule.turn === fieldState.turnNum)) {
        await sleep(150);
        displayMessage(`特殊ルール ${ruleName}が発動！`);
        console.log(`特殊ルール ${ruleName}が発動！`);
        rule.act();
        await sleep(250);
      }
    }
  }

  // supportとattack実行後に期限切れのabilityを削除
  for (const party of parties) {
    for (const monster of party) {
      monster.abilities = monster.abilities.filter((ab) => !(ab.removeAfterExecute && ab.turns && Math.max(...ab.turns) <= fieldState.turnNum));
      // ターン開始・コマンド開始時点に使用可能だったskillを使用可能skillリストに記録 (シャッフル実行後)
      // 変身したターンにAIで超伝説変身後特技は使用しない 絶望の天舞は変身時ではなくsupport内での変更に
      monster.availableSkillsOnAIthisTurn = [...monster.skill];
      // 供物になっている場合は元skillを使用可能リストに含める 供物化が解除されればそのターンから使用可能
      if (monster.availableSkillsOnAIthisTurn[3] === "供物をささげる") {
        monster.availableSkillsOnAIthisTurn[3] = monster.defaultSkill[3];
      }
    }
  }

  // popupを全て閉じてコマンドボタンを有効化、メッセージ表示
  closeSelectCommandPopupWindowContents();
  startSelectingCommandForFirstMonster(0);
  // 全体の表示を更新
  await originalSleep(150);
  for (const party of parties) {
    for (const monster of party) {
      updateMonsterBuffsDisplay(monster);
    }
  }
}

// ラザマ等 次ターン蘇生処理
async function processReviveNextTurn(skipSleep = false) {
  for (const party of parties) {
    for (const monster of party) {
      if (monster.flags.isDead && monster.flags.reviveNextTurn) {
        if (!skipSleep) {
          await sleep(300);
          displayMessage(`${monster.name}の特性`, `${monster.flags.reviveNextTurn} が発動！`);
          await sleep(200);
        }
        if (monster.buffs.reviveBlock && !monster.buffs.reviveBlock.unDispellableByRadiantWave) {
          delete monster.buffs.reviveBlock;
        }
        await reviveMonster(monster, 1, true, skipSleep, skipSleep);
        if (!skipSleep) {
          // オルゴは"reviveNextTurn"内のactでMP回復を実行（変身後のバフ付与と発動順を調整するため）
          const executedCount = await runAbility(monster, "reviveNextTurn", {
            triggerName: monster.flags.reviveNextTurn,
          });
          // それ以外はここでMP回復を実行
          if (executedCount === 0) {
            applyDamage(monster, monster.defaultStatus.MP, -1, true);
          }
        }
        delete monster.flags.reviveNextTurn;
      }
    }
  }
}

// カウントダウン処理
async function executeCountDown(monster) {
  if (monster.buffs.countDown && !monster.flags.isDead && !monster.flags.isZombie) {
    // 即死防止 1ターン待つフラグを削除して終了 次ターンは通常通り死亡
    if (monster.buffs.countDown.wait1Turn) {
      delete monster.buffs.countDown.wait1Turn;
      return;
    }
    await sleep(200);
    if (monster.buffs.countDown.count === 1) {
      displayMessage("死のカウントダウンの", "効果が 発動！");
      await sleep(100);
      handleDeath(monster, false, true, null, true); // isCountDownをtrue
      displayMessage(`${monster.name}は ちからつきた！`);
      await checkRecentlyKilledFlagForPoison(monster);
    } else {
      displayMessage("死のカウントダウンが すすんだ！");
      monster.buffs.countDown.count--;
      updateMonsterBuffsDisplay(monster);
    }
    await sleep(150);
  }
}

// 行動早い含めた順番で、attackAbilitiesの実行順を決定
function decideAbilityOrder() {
  const allMonsters = parties.flat();
  const preemptiveActionMonsters = [];
  const anchorActionMonsters = [];
  const normalMonsters = [];

  for (const monster of allMonsters) {
    if (monster.buffs.preemptiveAction) {
      preemptiveActionMonsters.push(monster);
    } else if (monster.buffs.anchorAction) {
      anchorActionMonsters.push(monster);
    } else {
      normalMonsters.push(monster);
    }
  }

  // modifiedSpeed で遅い順にソートし、同速の場合はランダムに並び替える
  const sortBySpeedAndRandomize = (a, b) => {
    const speedDiff = a.modifiedSpeed - b.modifiedSpeed;
    return speedDiff !== 0 ? speedDiff : Math.random() - 0.5;
  };

  if (fieldState.isReverse) {
    return [...anchorActionMonsters.sort(sortBySpeedAndRandomize), ...normalMonsters.sort(sortBySpeedAndRandomize), ...preemptiveActionMonsters.sort(sortBySpeedAndRandomize)];
  }
  return [
    ...preemptiveActionMonsters.sort(sortBySpeedAndRandomize).reverse(),
    ...normalMonsters.sort(sortBySpeedAndRandomize).reverse(),
    ...anchorActionMonsters.sort(sortBySpeedAndRandomize).reverse(),
  ];
}

// 行動順を決定する関数 コマンド決定後にstartBattleで起動
function decideTurnOrder(parties) {
  // 全てのモンスターを1つの配列にまとめる
  let allMonsters = parties.flat();

  // 各行動順のモンスターを格納する配列を定義
  let preemptiveSupportMonsters = [];
  let preemptiveAttackMonsters = [];
  let preemptiveActionMonsters = [];
  let normalMonsters = [];
  let anchorActionMonsters = [];
  let anchorMonsters = [];

  // 各モンスターの行動順を分類 (skillのorderと行動早い・遅いの重複所持時はskillのorder優先で分類)
  allMonsters.forEach((monster) => {
    const skillInfo = findSkillByName(monster.commandInput);
    if (skillInfo?.order === "preemptive" && (skillInfo.preemptiveGroup === 7 || skillInfo.preemptiveGroup === 8)) {
      preemptiveAttackMonsters.push(monster);
    } else if (skillInfo?.order === "preemptive") {
      preemptiveSupportMonsters.push(monster);
    } else if (skillInfo?.order === "anchor") {
      anchorMonsters.push(monster);
    } else if (monster.buffs.preemptiveAction) {
      preemptiveActionMonsters.push(monster);
    } else if (monster.buffs.anchorAction) {
      anchorActionMonsters.push(monster);
    } else {
      normalMonsters.push(monster);
    }
  });
  // 死亡もしくはAIのモンスターも行動しないだけでpreemptiveActionMonsters, anchorActionMonsters, normalMonstersのいずれかに格納される

  // 初期化
  turnOrder = [];

  // preemptiveSupportMonsters用 preemptiveGroupが小さい順にsort 同じ場合左から (リバース通常共通)
  const sortByPreemptiveGroup = (a, b) => {
    const skillA = findSkillByName(a.commandInput);
    const skillB = findSkillByName(b.commandInput);
    return skillA?.preemptiveGroup - skillB?.preemptiveGroup;
  };

  if (fieldState.isReverse) {
    // --- リバース状態の処理 ---
    // 各グループのソート処理を関数化 遅い順
    const sortByPreemptiveGroupAndReverseSpeed = (a, b) => {
      const skillA = findSkillByName(a.commandInput);
      const skillB = findSkillByName(b.commandInput);
      if (skillA?.preemptiveGroup !== skillB?.preemptiveGroup) {
        return skillA?.preemptiveGroup - skillB?.preemptiveGroup;
      } else if (a.modifiedSpeed !== b.modifiedSpeed) {
        return a.modifiedSpeed - b.modifiedSpeed;
      } else {
        return Math.random() - 0.5; // 同じ場合はランダム
      }
    };

    // speedでソートし、同じspeedの場合はランダムにするヘルパー関数
    const sortBySpeedReverseRandom = (a, b) => {
      if (a.currentStatus.spd !== b.currentStatus.spd) {
        return a.currentStatus.spd - b.currentStatus.spd; // 遅い順
      } else {
        return Math.random() - 0.5; // 同じ場合はランダム
      }
    };
    const sortByModifiedSpeedReverseRandom = (a, b) => {
      if (a.modifiedSpeed !== b.modifiedSpeed) {
        return a.modifiedSpeed - b.modifiedSpeed; // 遅い順
      } else {
        return Math.random() - 0.5; // 同じ場合はランダム
      }
    };

    // 1. preemptiveGroup 1-6 を追加 (preemptiveGroupの小さい順、modifiedSpeedソートやランダム化はせず左から順)
    turnOrder.push(...preemptiveSupportMonsters.sort(sortByPreemptiveGroup));

    // 2. アンカー技を使うモンスターを追加 (anchorAction所持, 特性未所持, preemptiveAction所持の順、各グループ内ではspdの遅い順)
    turnOrder.push(
      ...anchorMonsters.filter((monster) => monster.buffs.anchorAction).sort(sortBySpeedReverseRandom),
      ...anchorMonsters.filter((monster) => !monster.buffs.anchorAction && !monster.buffs.preemptiveAction).sort(sortByModifiedSpeedReverseRandom),
      ...anchorMonsters.filter((monster) => monster.buffs.preemptiveAction).sort(sortBySpeedReverseRandom),
    );

    // 3. anchorActionを持つモンスターを追加 (currentStatus.spdの遅い順)
    turnOrder.push(...anchorActionMonsters.sort(sortBySpeedReverseRandom));

    // 4. 通常の行動順のモンスターを追加 (modifiedSpeedの遅い順)
    turnOrder.push(...normalMonsters.sort(sortByModifiedSpeedReverseRandom));

    // 5. preemptiveActionを持つモンスターを追加 (currentStatus.spdの遅い順)
    turnOrder.push(...preemptiveActionMonsters.sort(sortBySpeedReverseRandom));

    // 6. preemptiveGroup 7-8 を追加 (preemptiveGroupの小さい順、modifiedSpeedの遅い順) 行動早い持ちの先制特技は加味していない
    turnOrder.push(...preemptiveAttackMonsters.sort(sortByPreemptiveGroupAndReverseSpeed));
  } else {
    // --- 通常状態の処理 ---
    // 各グループのソート処理を関数化 早い順
    const sortByPreemptiveGroupAndSpeed = (a, b) => {
      const skillA = findSkillByName(a.commandInput);
      const skillB = findSkillByName(b.commandInput);
      if (skillA?.preemptiveGroup !== skillB?.preemptiveGroup) {
        return skillA?.preemptiveGroup - skillB?.preemptiveGroup;
      } else if (a.modifiedSpeed !== b.modifiedSpeed) {
        return b.modifiedSpeed - a.modifiedSpeed;
      } else {
        return Math.random() - 0.5; // 同じ場合はランダム
      }
    };
    // speedでソートし、同じspeedの場合はランダムにするヘルパー関数
    const sortBySpeedRandom = (a, b) => {
      if (a.currentStatus.spd !== b.currentStatus.spd) {
        return b.currentStatus.spd - a.currentStatus.spd; // 早い順
      } else {
        return Math.random() - 0.5; // 同じ場合はランダム
      }
    };
    const sortByModifiedSpeedRandom = (a, b) => {
      if (a.modifiedSpeed !== b.modifiedSpeed) {
        return b.modifiedSpeed - a.modifiedSpeed; // 早い順
      } else {
        return Math.random() - 0.5; // 同じ場合はランダム
      }
    };

    // 1. preemptiveGroup 1-6 を追加 (preemptiveGroupの小さい順、modifiedSpeedソートやランダム化はせず左から順)
    turnOrder.push(...preemptiveSupportMonsters.sort(sortByPreemptiveGroup));

    // 2. preemptiveGroup 7-8 を追加 (preemptiveGroupの小さい順、modifiedSpeedの早い順) 行動早い持ちの先制特技は加味していない
    turnOrder.push(...preemptiveAttackMonsters.sort(sortByPreemptiveGroupAndSpeed));

    // 3. preemptiveActionを持つモンスターを追加 (currentStatus.spdの早い順)
    turnOrder.push(...preemptiveActionMonsters.sort(sortBySpeedRandom));

    // 4. 通常の行動順のモンスターを追加 (modifiedSpeedの早い順)
    turnOrder.push(...normalMonsters.sort(sortByModifiedSpeedRandom));

    // 5. anchorActionを持つモンスターを追加 (currentStatus.spdの早い順)
    turnOrder.push(...anchorActionMonsters.sort(sortBySpeedRandom));

    // 6. アンカー技を使うモンスターを追加 (preemptiveAction持ち-> 通常行動 -> anchorAction持ち)
    turnOrder.push(
      ...anchorMonsters.filter((monster) => monster.buffs.preemptiveAction).sort(sortBySpeedRandom),
      ...anchorMonsters.filter((monster) => !monster.buffs.anchorAction && !monster.buffs.preemptiveAction).sort(sortByModifiedSpeedRandom),
      ...anchorMonsters.filter((monster) => monster.buffs.anchorAction).sort(sortBySpeedRandom),
    );
  }
  console.log(turnOrder);
  return turnOrder;
}

// 毎ラウンドコマンド選択後処理
async function startBattle() {
  await sleep(1000);
  // 1round目なら戦闘開始時flagを持つ特性等を発動
  // ラウンド開始時flagを持つ特性を発動 多分awaitする
  decideTurnOrder(parties);
  // monsterの行動を順次実行
  for (const monster of turnOrder) {
    // 戦闘終了時: 順次実行を終了しstartTurn内で終了  skipの場合: 毒の処理などはするので通常通りprocessに入る
    if (isBattleOver()) {
      removeAllStickOut();
      break;
    }
    await processMonsterAction(monster);
    await sleep(450);
  }
  // 最後のmonsterの行動で戦闘終了時: returnせずstartTurn内で終了 skip: 考慮不要
  if (isBattleOver()) {
    removeAllStickOut();
  }
  await startTurn();
}

// 各monsterの行動を実行する関数
async function processMonsterAction(skillUser) {
  // damagedMonstersを用意
  const damagedMonsters = new Map();
  // 1. バフ持続時間のデクリメント（行動後）
  await cleanupMonsterBuffs(skillUser, "beforeAction");

  removeAllStickOut();

  // 2. 死亡確認
  if (skillUser.commandInput === "skipThisTurn") {
    return; // 行動前に一回でも死んでいたら処理をスキップ
  }

  // 行動skip確認
  if (isBattleOver()) {
    removeAllStickOut();
    return;
  } else if (hasAbnormality(skillUser)) {
    // 状態異常の場合は7. 行動後処理にスキップ
    document.getElementById(skillUser.iconElementId).parentNode.classList.add("stickOut");
    const abnormalityMessage = hasAbnormality(skillUser);
    console.log(`${skillUser.name}は${abnormalityMessage}`);
    displayMessage(`${skillUser.name}は`, `${abnormalityMessage}`);
    await postActionProcess(skillUser, null, null, damagedMonsters);
    return;
  } else if (skipThisMonsterAction(skillUser)) {
    // 行動skipの場合は7. 行動後処理にスキップ
    document.getElementById(skillUser.iconElementId).parentNode.classList.add("stickOut");
    waitingMessage(skillUser);
    await sleep(200);
    await postActionProcess(skillUser, null, null, damagedMonsters);
    return;
  }

  let executingSkill;

  // 状態異常判定をクリア後、normalAICommandの場合はAIタイプごとに応じて特技とtargetを設定
  if (skillUser.commandInput === "normalAICommand") {
    const result = getMonsterAiCommand(skillUser);
    executingSkill = result[0];
    skillUser.commandTargetInput = result[1] ? result[1].index : null;
    console.log(`AI${skillUser.currentAiType}で${executingSkill.name}を選択`);
  } else {
    executingSkill = findSkillByName(skillUser.commandInput);
  }

  if (executingSkill.name === "ぼうぎょ") {
    document.getElementById(skillUser.iconElementId).parentNode.classList.add("recede");
  } else {
    document.getElementById(skillUser.iconElementId).parentNode.classList.add("stickOut");
  }

  // 4. 特技封じ確認 封じられている場合はmessageを表示して 7. 行動後処理にスキップ
  if (isSkillSealed(skillUser, executingSkill, true)) {
    await postActionProcess(skillUser, null, null, damagedMonsters);
    return;
  }

  // 5. 消費MP確認
  const MPused = calculateMPcost(skillUser, executingSkill);
  if (hasEnoughMpForSkill(skillUser, executingSkill)) {
    skillUser.currentStatus.MP -= MPused;
    updateMonsterBar(skillUser);
  } else {
    console.log("MPが足りない！");
    displayMessage("MPが足りない！");
    // MP不足の場合は7. 行動後処理にスキップ
    await postActionProcess(skillUser, null, null, damagedMonsters);
    return;
  }

  // 6. スキル実行処理の前に連携状態を確認
  const cooperation = fieldState.cooperation;
  const currentTeamID = skillUser.teamID;
  // 今回のスキルが連携対象（通常攻撃・ダメージ無し・連携無効以外）か
  const isCooperableSkill = executingSkill.type !== "notskill" && executingSkill.scalingStat !== "none" && !executingSkill.disableCooperation;
  // 連携継続の基本条件を満たしているか
  const canContinue = cooperation.isValid && currentTeamID === cooperation.lastTeamID && isCooperableSkill;
  const isSameType = executingSkill.type === cooperation.lastSkillType;

  // 同じtypeなら100%、異なるtypeなら33%の確率で連携継続
  if (canContinue && (isSameType || Math.random() < 0.33)) {
    cooperation.count++;
    console.log(isSameType ? "100%の連携継続が発生" : "33%の連携継続が発生");
    console.log(`${cooperation.count}連携!`);
    showCooperationEffect(currentTeamID, cooperation.count);
  } else {
    cooperation.count = 1;
    console.log("連携reset");
  }

  // スキル実行前に連携情報を更新
  cooperation.lastTeamID = currentTeamID;
  cooperation.lastSkillType = executingSkill.type;
  cooperation.isValid = isCooperableSkill;

  // 6. スキル実行処理
  console.log(`${skillUser.name}のコマンド行動: ${executingSkill.name}を使用`);
  displaySkillExecutionMessage(skillUser, executingSkill);
  if (executingSkill.name !== "ぼうぎょ") {
    await sleep(200); // スキル実行前に待機時間を設ける
  }
  const skillTargetTeam = executingSkill.targetTeam === "enemy" ? skillUser.enemies : skillUser.allies;
  let executedSkills = [];
  const commandTarget = skillUser.commandTargetInput === null ? null : skillTargetTeam[skillUser.commandTargetInput];
  executedSkills = await executeSkill(skillUser, executingSkill, commandTarget, false, false, damagedMonsters, MPused, true, false);

  // 7. 行動後処理 かつ状態異常や特技封じ、MP確認で離脱せず正常に特技を実行した時のみ実行する処理
  if (executingSkill.isOneTimeUse) {
    skillUser.flags.unavailableSkills.push(executingSkill.name);
  }
  // オムド処理 特技実行後、全てのmonsterのwillTransformを削除
  for (const party of parties) {
    for (const monster of party) {
      delete monster.flags.willTransformOmudo;
    }
  }
  if (skillUser.name === "魔扉の災禍オムド・レクス" && executingSkill.type !== "notskill") {
    skillUser.flags.willTransformOmudo = true;
  }

  await postActionProcess(skillUser, executingSkill, executedSkills, damagedMonsters);
}

// 行動後処理  正常実行後だけでなく 状態異常 特技封じ MP不足等executingSkill未実行でnullの時にerrorにならないよう注意 特にunavailableIf
async function postActionProcess(skillUser, executingSkill = null, executedSkills = null, damagedMonsters) {
  // 7-1. 死亡確認 各処理の前にskipThisTurn所持確認を行う todo: 超伝説の自動MP回復は実行する可能性あり
  if (skillUser.commandInput === "skipThisTurn") {
    return;
  }

  // 7-2. ナドラガ領界判定 skill実行が行われており、かつ対応したdomainの場合にtrueフラグを立てておく 死亡判定は後で
  let domainCheck = false;
  if (skillUser.name === "邪竜神ナドラガ" && executingSkill) {
    if (skillUser.buffs[executingSkill.domainElement]) {
      domainCheck = true;
    }
  }

  if (isBattleOver()) return; // 処理全体の実行前に戦闘終了check 毒や継続を実行せず即時return
  // 7-3. AI追撃処理 処理全体の実行前に初回skip確認
  if (skillUser.AINormalAttack && !skipThisMonsterAction(skillUser) && skillUser.commandInput !== "skipThisTurn" && !hasAbnormality(skillUser)) {
    const skillsWithoutPursuit = ["黄泉の封印", "神獣の封印", "けがれの封印", "雪だるま", "氷の王国", "封印の光", "しはいのさくせん", "供物をささげる", "超魔改良", "ひかりの旋風"]; // 神獣の氷縛等ゴルアスは追撃あり
    const skillsWithPursuit = ["火竜変化呪文先制", "オーバーホール", "狩人のまなざし", "属性代償の刻印", "体技代償の刻印", "キルトラップ", "諸刃の刻印"];
    // executingSkillが存在しなければ常にAIを出す それ以外の場合は特技の性質に依存
    if (
      !executingSkill ||
      skillsWithPursuit.includes(executingSkill.name) ||
      (!skillsWithoutPursuit.includes(executingSkill.name) && !(executingSkill.order && !isDamageExistingSkill(executingSkill)))
    ) {
      let attackTimes =
        skillUser.AINormalAttack.length === 1
          ? skillUser.AINormalAttack[0] - 1
          : Math.floor(Math.random() * (skillUser.AINormalAttack[1] - skillUser.AINormalAttack[0] + 1)) + skillUser.AINormalAttack[0] - 1;
      if (skillUser.buffs.aiExtraAttacks) {
        attackTimes += skillUser.buffs.aiExtraAttacks.strength;
      }
      if (isBreakMonster(skillUser) && skillUser.gear && skillUser.gear.name === "ハザードネイル") {
        attackTimes++;
      }
      if (attackTimes > 0) {
        await sleep(300);
      }
      for (let i = 0; i < attackTimes; i++) {
        await sleep(270); // 追撃ごとに待機時間
        // 追撃の種類とtargetを決定
        let pursuitSkillInfo = findSkillByName(getNormalAttackName(skillUser));
        let pursuitTarget = decideNormalAttackTarget(skillUser);
        // 通常攻撃が変化していない場合のみ、さくせん行動判定をして上書き
        if (pursuitSkillInfo.name === "通常攻撃" && skillUser.buffs.aiPursuitCommand) {
          const result = getMonsterAiCommand(skillUser);
          pursuitSkillInfo = result[0];
          pursuitTarget = result[1];
          // MP消費(MP不足の特技はAI選択内で弾かれているので、単純にMP消費のみ実行)
          const MPcost = calculateMPcost(skillUser, pursuitSkillInfo);
          skillUser.currentStatus.MP -= MPcost;
          updateMonsterBar(skillUser);
          // さくせん行動は特殊message表示
          displaySkillExecutionMessage(skillUser, pursuitSkillInfo);
          console.log(`${skillUser.name}の追撃${i + 1}回目(さくせん行動) AI${skillUser.currentAiType}により${pursuitSkillInfo.name}で追撃`);
          await sleep(120);
        } else {
          displayMessage(`${skillUser.name}の攻撃！`);
          console.log(`${skillUser.name}の追撃${i + 1}回目 ${pursuitSkillInfo.name}で追撃`);
        }

        await sleep(150);
        // 通常攻撃を実行 (反撃対象, damagedMonstersとisAI: trueを渡す)
        await executeSkill(skillUser, pursuitSkillInfo, pursuitTarget, false, false, damagedMonsters, null, false, true);
        // skill実行完了のたびに確認
        if (isBattleOver()) {
          return; // 毒や継続を実行せず即時return
        } else if (skipThisMonsterAction(skillUser)) {
          break; // skip状態の場合は毒や継続を続けて実行
        }
      }
    }
  }

  if (isBattleOver()) return; // 処理全体の実行前に戦闘終了check 毒や継続を実行せず即時return
  // 7-4. AI追撃後発動skill (非反撃対象 非断罪対象) executingSkillがnullの場合は実行しない 処理全体の実行前に初回skip確認
  if (!skipThisMonsterAction(skillUser) && skillUser.commandInput !== "skipThisTurn" && executingSkill) {
    const skillsToExecute = [];
    // 殺りくの雷刃の連続push用関数を抽出 そのターンに敵を倒してexecuteNextHitフラグを付与された場合のみ、フラグを削除して実行する 実行中に再度フラグを付与されればそれを繰り返す
    function pushSatsuriku(skillUser, executingSkill) {
      if (skillUser.flags.thisTurn.executeNextHit && ["殺りくの雷刃"].includes(executingSkill.name) && skillUser.commandInput !== "skipThisTurn") {
        delete skillUser.flags.thisTurn.executeNextHit;
        skillsToExecute.push({ skillInfo: executingSkill, firstMessage: `もう一度 ${executingSkill.name}を はなった！`, lastMessage: "" });
      }
    }
    // skill本体の性質によって追加される特技 反射で状態異常になっても発動 反射死しても使用する模様?
    if (skillUser.flags.revivedByDestructiveImpulse && ["昏睡のカギ爪"].includes(executingSkill.name)) {
      skillsToExecute.push({ skillInfo: executingSkill, firstMessage: "破壊衝動の効果により", lastMessage: `もう一度 ${executingSkill.name}を はなった！` });
    } else if (["クアトロマダンテ"].includes(executingSkill.name)) {
      // クアトロマダンテは3回追加
      for (let i = 0; i < 3; i++) {
        skillsToExecute.push({ skillInfo: executingSkill, firstMessage: "", lastMessage: "" });
      }
    } else {
      // それ以外の場合、殺りくの雷刃追加可否を判定
      pushSatsuriku(skillUser, executingSkill);
    }

    // 錬金依存の追加特技: 追加で咆哮など
    // if (skillUser.gear?.alchemy?.some((alchemy) => alchemy.additionalSkillName === executingSkill.name)) {
    if ((skillUser.gear?.skillAlchemy === executingSkill.name && executingSkill.name === "咆哮") || (executingSkill.name === "凶帝王の双閃" && skillUser.gear?.name === "凶帝王のつるぎ")) {
      const followingSkillData = executingSkill.additionalVersion ? findSkillByName(executingSkill.additionalVersion) : executingSkill;
      skillsToExecute.push({ skillInfo: followingSkillData, firstMessage: "装備品の効果により", lastMessage: `${executingSkill.name}を もう一度はなった！` });
    }
    // 条件付き追加特技: 状態異常でも発動(可能性あり)・体技封じ有効  双璧の幻獣・改 悪魔衆の踊り 体技攻撃でなめまわし 教団の光 HP半分ではやての息吹 うさぎドロップキック
    // 各種availableIf内でexecutingSkill.typeがnotskill以外の場合のみ発動するよう指定、通常攻撃で追加特技が発動しないようにしている
    await runAbility(skillUser, "following", { args: [executingSkill, skillsToExecute] });
    // 直接指定する追加特技: 同上 王のつるぎ
    if (
      skillUser.buffs.pharaohPower &&
      skillUser.allies.some((monster) => monster.name === "ファラオ・カーメン") &&
      executingSkill.type !== "notskill" && // notskill以外であることを直接指定
      executedSkills.some((skill) => isDamageExistingSkill(skill) && skill.targetTeam === "enemy")
    ) {
      skillsToExecute.push({ skillInfo: findSkillByName("ファラオの幻刃"), firstMessage: `${skillUser.name}は`, lastMessage: "ファラオの幻刃 をはなった！" });
    }

    for (const skill of skillsToExecute) {
      const { skillInfo, firstMessage, lastMessage } = skill;
      await sleep(250);
      displayMessage(firstMessage, lastMessage);
      await sleep(400);
      console.log(`${skillUser.name}が追加特技を実行: ${skillInfo.name}`);
      // skill実行 非反撃・連携対象なので damagedMonstersとisProcess, isAIはnullまたはfalse
      await executeSkill(skillUser, skillInfo, null, true, false); // 状態異常check無視 封じcheck有効
      await sleep(200);
      // skill実行完了のたびに確認
      if (isBattleOver()) {
        return; // 毒や継続を実行せず即時return
      } else if (skipThisMonsterAction(skillUser)) {
        break; // skip状態の場合は毒や継続を続けて実行
      }
      pushSatsuriku(skillUser, skillInfo);
    }
  }

  // 7-5. 行動後発動特性の処理 // executingSkillがnullの場合に要注意
  if (skillUser.commandInput !== "skipThisTurn") {
    await runAbility(skillUser, "afterAction", { args: [executingSkill, executedSkills] });
  }

  // 行動後解除バフのデクリメント・削除（実行タイミング不明だが、継続MP回復の前であることは確認済み）
  if (skillUser.commandInput !== "skipThisTurn") {
    await cleanupMonsterBuffs(skillUser, "afterAction");
  }

  // 7-6. 属性断罪の刻印処理
  if (
    skillUser.commandInput !== "skipThisTurn" &&
    skillUser.buffs.elementalRetributionMark &&
    executedSkills &&
    executedSkills.some((skill) => skill.element !== "none" && skill.type !== "notskill")
  ) {
    await applyDotDamage(skillUser, 0.7, "ダメージをうけた！", true);
  }
  if (isBattleOver()) return; // 処理全体の実行前に戦闘終了check 毒や継続を実行せず即時return

  // 7-7. 自動HPMP回復
  if (skillUser.commandInput !== "skipThisTurn") {
    await runAbility(skillUser, "afterActionHeal");
    if (skillUser.buffs.continuousMPHealing) {
      await sleep(300);
      let healAmount = 50;
      if (skillUser.buffs.continuousMPHealing.strength) {
        healAmount = skillUser.buffs.continuousMPHealing.strength * skillUser.defaultStatus.MP;
      }
      applyHeal(skillUser, healAmount, true);
      await sleep(200);
    }
  }

  // 7-8. 特殊追加skillの実行 (ナドラガ竜の心臓による同じ特技追撃)
  if (!isBattleOver() && !skipThisMonsterAction(skillUser) && skillUser.commandInput !== "skipThisTurn" && domainCheck) {
    await sleep(150);
    displayMessage("竜の心臓の効果により", `もう一度 ${executingSkill.name}を はなった！`);
    await sleep(300);
    await executeSkill(skillUser, executingSkill);
  }

  // 7-9〜11. 各種継続ダメージ・吸収処理（登録順に実行）
  for (const key of Object.keys(skillUser.buffs)) {
    // 1. 毒処理
    if (key === "poisoned") {
      if (isBattleOver()) return;
      if (skillUser.commandInput === "skipThisTurn") break;
      const poison = skillUser.buffs.poisoned;
      const baseRatio = poison.isLight ? 0.0625 : 0.125;
      const poisonMessage = poison.isLight ? "どくにおかされている！" : "もうどくにおかされている！";
      const poisonDepth = skillUser.buffs.poisonDepth?.strength ?? 1;
      await applyDotDamage(skillUser, baseRatio * poisonDepth, poisonMessage);
    }
    // 2. 継続HPダメージ処理
    else if (key === "dotDamage") {
      if (isBattleOver()) return;
      if (skillUser.commandInput === "skipThisTurn") break;
      const dot = skillUser.buffs.dotDamage;
      await applyDotDamage(skillUser, dot.ratio, "HPダメージを受けている！", false, dot.fixedDamage);
    }
    // 3. HP吸収処理
    else if (key === "HPabsorption") {
      if (isBattleOver()) return;
      if (skillUser.commandInput === "skipThisTurn") break;
      const abs = skillUser.buffs.HPabsorption;
      const absorber = abs.absorber; // applyDotDamageで死亡しHP吸収状態が削除されるより前に取得
      const dotDamageValue = await applyDotDamage(skillUser, null, "HPを吸収された！", false, abs.fixedDamage);
      await sleep(250);
      applyDamage(absorber, dotDamageValue / 2, -1); // 回復量は悪夢のさん奪・超はどうほうともにダメージの半分
    }
  }
  // 7-12. 継続MPダメージ処理
  if (isBattleOver()) return; // 処理全体の実行前に戦闘終了check 毒や継続を実行せず即時return
  if (skillUser.commandInput !== "skipThisTurn" && skillUser.buffs.dotMPDamage) {
    const dotMP = skillUser.buffs.dotMPDamage;
    const dotDamageValue = dotMP.strength;
    await sleep(400);
    displayMessage(`${skillUser.name}は`, "MPダメージを受けている！");
    await sleep(200);
    applyDamage(skillUser, dotDamageValue, 1, true);
  }
  // 7-13. MP吸収処理
  if (skillUser.commandInput !== "skipThisTurn" && skillUser.buffs.MPabsorption) {
    const absMP = skillUser.buffs.MPabsorption;
    const absorber = absMP.absorber;
    const dotDamageValue = absMP.strength;
    await sleep(400);
    displayMessage(`${skillUser.name}は`, "MPを吸収された！");
    await sleep(200);
    applyDamage(skillUser, dotDamageValue, 1, true);
    await sleep(250);
    applyDamage(absorber, dotDamageValue, -1, true);
  }

  // 7-14. 被ダメージ時発動skill処理 装備 特性 特技の順で一つだけ実行 反撃はリザオ等で蘇生しても発動するし、反射や死亡時で死んでも他に飛んでいくので制限はなし 敵限定で左から順に発動
  for (const monster of skillUser.enemies) {
    const receivedSkills = damagedMonsters.get(monster);
    if (!isBattleOver() && receivedSkills) {
      await runAbility(monster, "counter", {
        args: [skillUser, receivedSkills],
      });
    }
  }
}

// 刻印・毒・継続（HP）の共通処理
async function applyDotDamage(skillUser, damageRatio, message, isRetribution = false, fixedDamage = null) {
  await sleep(400);
  let dotDamageValue = fixedDamage ?? (damageRatio ? Math.floor(skillUser.defaultStatus.HP * damageRatio) : 0);

  // 固定ダメージ（fixedDamage）が指定されている場合のみメタル軽減を適用
  if (fixedDamage) {
    dotDamageValue = applyMetalReduction(dotDamageValue, skillUser, null, false);
    dotDamageValue = Math.floor(dotDamageValue);
  }
  // damage上限
  if (skillUser.buffs.damageLimit && dotDamageValue > skillUser.buffs.damageLimit.strength) {
    dotDamageValue = skillUser.buffs.damageLimit.strength;
  }
  const firstMessage = isRetribution ? `${skillUser.name}は 刻印の効果で` : `${skillUser.name}は`;
  displayMessage(firstMessage, `${message}`);
  console.log(`${firstMessage}${message}${dotDamageValue}ダメージ`);
  await sleep(200);
  applyDamage(skillUser, dotDamageValue, 1, false, false, false, true, null); // skipDeathAbility
  // recentlyKilledを回収して死亡時発動を実行
  await checkRecentlyKilledFlagForPoison(skillUser);
  return dotDamageValue;
}

function isPartyWipedOut(party) {
  return party.every((m) => isDead(m) && !m.flags.reviveNextTurn && !m.flags.waitingForRevive);
}

// 戦闘終了判定
// updateIsBattleOverを分離してhandleDeathと昇天でisDead付与時に起動する案は保留
function isBattleOver() {
  // 既にこの関数であるいはbtnで終了フラグが立てられている場合
  if (fieldState.isBattleOver) {
    return true;
  }
  // どちらかのパテで、全員が死亡かつ次ターン蘇生もリザオ・tag・亡者化・供物変身による蘇生もない場合 戦闘終了フラグを立てる
  const allyWiped = isPartyWipedOut(parties[0]);
  const enemyWiped = isPartyWipedOut(parties[1]);
  if (allyWiped || enemyWiped) {
    fieldState.isBattleOver = true;
    if (allyWiped) {
      console.log("味方全滅により戦闘終了フラグが立てられました");
      displayMessage("試合をあきらめた");
    } else {
      console.log("敵全滅により戦闘終了フラグが立てられました");
      displayMessage(`${parties[1][0].name}たちを やっつけた！`);
    }
    stopBGM();
    return true;
  } else {
    return false;
  }
}

// 敵全滅判定
function isAllEnemyDead(monster) {
  return monster.enemies.every((monster) => monster.flags.isDead);
}

// skip判定
function skipThisMonsterAction(skillUser) {
  // 敵全員が死亡または亡者で、かつ1体でも次ターン蘇生がいる場合
  if (!fieldState.isBattleOver && skillUser.enemies.every((monster) => monster.flags.isDead || monster.flags.isZombie) && skillUser.enemies.some((monster) => monster.flags.reviveNextTurn)) {
    return true;
  } else {
    return false;
  }
}

// ==========================================
// MARK: スキル実行・ヒット制御
// ==========================================

async function executeSkill(
  skillUser,
  executingSkill,
  assignedTarget = null,
  ignoreAbnormalityCheck = false,
  ignoreSkillSealCheck = false,
  damagedMonsters = null,
  MPused = null,
  isMonsterAction = false,
  isAIattack = false,
) {
  let currentSkill = executingSkill;
  const executedSkills = [];
  let isFollowingSkill = false;
  const executedSingleSkillTarget = [];

  // このターンに死んでない場合常に実行 死亡時能力は常に実行 反撃で死んでない このいずれかを満たす場合に実行
  // 状態異常check無視: 特技自体への指定は廃止し引数指定 AI後追加skill 自動発動skill(真いては アスゼロ 堕天使 ブレイクシステム 原始の嵐) バフあり反撃以外の反撃skill(反撃の雪玉 グレイトアックス) 一応死亡時(起爆装置 トラウマ 邪悪な残り火)
  while (
    currentSkill &&
    canActByTurnState(skillUser, currentSkill) &&
    (ignoreAbnormalityCheck || !hasAbnormality(skillUser)) &&
    (currentSkill.skipSkillSealCheck || ignoreSkillSealCheck || !isSkillSealed(skillUser, currentSkill, true))
  ) {
    // 6. スキル実行処理
    // 戦闘終了またはskip時は特に表示せず即時return ただしisBattleOverでも、敵が生存していて起爆装置等ならば実行する
    if (shouldAbortSkillExecution(skillUser, currentSkill) || skipThisMonsterAction(skillUser)) {
      break;
    }
    // executedSingleSkillTargetの中身=親skillの最終的なskillTargetがisDeadで、かつsingleのfollowingSkillならばreturn
    if (isFollowingSkill && currentSkill.targetType === "single" && executedSingleSkillTarget.length > 0 && executedSingleSkillTarget[0].flags.isDead) {
      break;
    }

    // skill変更条件を確認
    if (currentSkill.reviseIf) {
      const revisedSkillName = currentSkill.reviseIf(skillUser);
      if (revisedSkillName) {
        currentSkill = findSkillByName(revisedSkillName);
      }
    }

    executedSkills.push(currentSkill);

    // スキル実行中に死亡したモンスターを追跡 (skill開始時に既に死亡しているものは含めず、純粋に倒した敵を記録)
    const killedByThisSkill = new Set();
    // スキル実行中に死亡したモンスターを追跡 (skill開始時に既に死亡しているものも含め、skillTargetから外す)
    const excludedTargets = new Set(parties.flat().filter((monster) => monster.flags.isDead));

    // ヒット処理前に一括で実行する処理
    if (currentSkill.onStart) {
      await currentSkill.onStart(skillUser);
    }

    // ヒット処理の実行
    console.log(`${skillUser.name}が${currentSkill.name}を実行`);
    await processHitSequence(skillUser, currentSkill, assignedTarget, excludedTargets, killedByThisSkill, executedSingleSkillTarget, isMonsterAction, damagedMonsters, isAIattack, MPused);

    // 自傷処理（敵を全滅させた後でも自傷・蘇生は実行される）
    if (currentSkill.selfDamage) {
      await sleep(200);
      const randomMultiplier = currentSkill.selfDamage.isRandomDamage ? Math.floor(Math.random() * 11) * 0.01 + 0.95 : 1;
      applyDamage(skillUser, currentSkill.selfDamage.damage * randomMultiplier, 1, false, false, false, false, null);
      await checkRecentlyKilledFlagForPoison(skillUser);
    }

    // ヒット処理後に一括で実行する処理 生存にかかわらず、行動skip判定前に実行
    if (currentSkill.onComplete) {
      await currentSkill.onComplete(skillUser, isMonsterAction);
    }
    if (currentSkill.transformTo) {
      replaceMonsterSkill(skillUser, currentSkill.name, currentSkill.transformTo);
    }

    // onComplete実行後に全滅判定を行い、全滅時は即時にwhile文ごとbreakしてexecutedSkillsを返す afterEffects・followingSkillは実行しない
    // 起爆装置等は全滅時も実行するskillであるが、followingSkillを持たないため現状の処理でOK
    if (isBattleOver()) {
      break;
    }

    if (!skipThisMonsterAction(skillUser)) {
      // 全滅判定と行動スキップ判定をクリアした場合のみafterEffectsを付与
      // followingSkillとは異なり、AI使用を妨げないほか、反射・みがわり・種別無効判定等をスルーして付与
      await applyAfterEffects(skillUser, currentSkill);
    }

    // followingSkillが存在する場合、次のスキルを代入してループ
    if (currentSkill.followingSkill) {
      await sleep(350);
      if (skipThisMonsterAction(skillUser)) {
        waitingMessage(skillUser);
        break;
      }
      currentSkill = findSkillByName(currentSkill.followingSkill);
      isFollowingSkill = true;
    } else {
      break;
    }
  }
  return executedSkills;
}

// 行動不能・死亡・反撃フラグを踏まえてスキル実行可能か判定する
function canActByTurnState(skillUser, skill) {
  return skillUser.commandInput !== "skipThisTurn" || skill.skipDeathCheck || (skill.isCounterSkill && !skillUser.flags.isDead);
}

// 戦闘終了や敵全滅によりスキル処理を中断すべきか判定する 死亡時に発動するダメージありskillは、戦闘終了時でも実行
function shouldAbortSkillExecution(skillUser, skill) {
  return isAllEnemyDead(skillUser) || (isBattleOver() && !(skill.skipDeathCheck === true && skill.scalingStat !== "none"));
}

// ヒットシーケンスを処理する関数
async function processHitSequence(
  skillUser,
  executingSkill,
  assignedTarget,
  excludedTargets,
  killedByThisSkill,
  executedSingleSkillTarget = null,
  isProcessMonsterAction = false,
  damagedMonsters = null,
  isAIattack = false,
  MPused,
) {
  const minHitCount = executingSkill.hitCount ?? 1;
  const maxHitCount = executingSkill.maxHitCount;
  const hitCount = maxHitCount != null && maxHitCount > minHitCount ? Math.floor(Math.random() * (maxHitCount - minHitCount + 1)) + minHitCount : minHitCount;

  let activeSingleTarget = null;

  for (let hit = 0; hit < hitCount; hit++) {
    // 戦闘終了時のみ即時return skip判定はしない
    if (shouldAbortSkillExecution(skillUser, executingSkill)) {
      return;
    }
    // hitSequenceごとに、途中で死亡時発動によってskillUserが死亡していたらreturnする
    if (!canActByTurnState(skillUser, executingSkill)) {
      return;
    }

    let skillTarget;

    // ターゲットタイプに応じたターゲット決定処理
    switch (executingSkill.targetType) {
      case "all": {
        const aliveMonsters = (executingSkill.targetTeam === "ally" ? skillUser.aliveAllies : skillUser.aliveEnemies).filter((monster) => !excludedTargets.has(monster));
        if (aliveMonsters.length === 0) {
          return;
        }
        for (const target of aliveMonsters) {
          const eachTarget = resolveSubstituteTarget(target, executingSkill);
          await processHit(skillUser, executingSkill, eachTarget, excludedTargets, killedByThisSkill, isProcessMonsterAction, damagedMonsters, isAIattack, MPused);
        }
        break;
      }
      case "single":
        if (hit === 0) {
          // 双撃などのfollowingの場合
          if (executedSingleSkillTarget && executedSingleSkillTarget.length > 0) {
            skillTarget = executedSingleSkillTarget[0];
            if (!skillTarget) return;
          } else {
            // 最初のヒット時のみターゲットを決定
            skillTarget = determineSingleTarget(assignedTarget, skillUser, executingSkill, excludedTargets);
            if (!skillTarget) return;
            skillTarget = resolveSubstituteTarget(skillTarget, executingSkill);
            // 初回hitのみ実行 singleのみ、最終的なみがわり処理後のskillTargetをexecutedSingleSkillTargetに格納
            if (executedSingleSkillTarget) {
              executedSingleSkillTarget.push(skillTarget);
            }
          }
          activeSingleTarget = skillTarget;
        } else {
          // 2回目以降のヒットの場合、最初のヒットで決定したターゲットを引き継ぐ
          skillTarget = activeSingleTarget;
          // ターゲットが死亡しているかリザオ等した場合に処理を中断
          if (skillTarget.flags.isDead || excludedTargets.has(skillTarget)) {
            return;
          }
        }
        await processHit(skillUser, executingSkill, skillTarget, excludedTargets, killedByThisSkill, isProcessMonsterAction, damagedMonsters, isAIattack, MPused);
        break;
      case "random":
        skillTarget = determineRandomTarget(assignedTarget, skillUser, executingSkill, excludedTargets, hit);
        if (!skillTarget) return;
        skillTarget = resolveSubstituteTarget(skillTarget, executingSkill);
        await processHit(skillUser, executingSkill, skillTarget, excludedTargets, killedByThisSkill, isProcessMonsterAction, damagedMonsters, isAIattack, MPused);
        break;
      case "self":
      case "field":
        skillTarget = skillUser;
        await processHit(skillUser, executingSkill, skillTarget, excludedTargets, killedByThisSkill, isProcessMonsterAction, damagedMonsters, isAIattack, MPused);
        break;
      case "dead":
        skillTarget = assignedTarget;
        await processHit(skillUser, executingSkill, skillTarget, excludedTargets, killedByThisSkill, isProcessMonsterAction, damagedMonsters, isAIattack, MPused);
        break;
      default:
        console.error("無効なターゲットタイプ:", executingSkill.targetType);
    }

    await processMidHitFieldChecks();

    // 死亡時発動能力の処理
    await processDeathAction(skillUser, excludedTargets);

    // もしexcludedTargetsにskillUserが含まれていたら、反射死と判定して次のヒットを実行せず終了
    if (excludedTargets.has(skillUser)) {
      return;
    }

    if (!(executingSkill.targetType === "all" && executingSkill.targetTeam === "enemy" && executingSkill.hitCount)) {
      await sleep(70);
    }
  }
}

// 単体攻撃のターゲットを決定する関数
function determineSingleTarget(target, skillUser, executingSkill, excludedTargets) {
  const aliveMonsters = executingSkill.targetTeam === "ally" ? skillUser.aliveAllies : skillUser.aliveEnemies;
  if (target && !excludedTargets.has(target) && aliveMonsters.includes(target)) {
    return target;
  }
  return pickRandomValidTarget(aliveMonsters, excludedTargets);
}

function determineRandomTarget(target, skillUser, executingSkill, excludedTargets, currentHit) {
  if (currentHit === 0) {
    return determineSingleTarget(target, skillUser, executingSkill, excludedTargets);
  }
  const aliveMonsters = executingSkill.targetTeam === "ally" ? skillUser.aliveAllies : skillUser.aliveEnemies;
  return pickRandomValidTarget(aliveMonsters, excludedTargets);
}

// みがわり処理
function getSubstituteTarget(target) {
  if (!target?.flags?.hasSubstitute) return target;
  return parties.flat().find((m) => m.slotId === target.flags.hasSubstitute.targetSlotId) ?? target;
}

function resolveSubstituteTarget(target, executingSkill) {
  const isAllySupport = executingSkill.scalingStat === "none" && executingSkill.targetTeam === "ally";
  if (!executingSkill.ignoreSubstitute && !isAllySupport) {
    return getSubstituteTarget(target);
  }
  return target;
}

function pickRandomValidTarget(monsters, excludedTargets) {
  const validTargets = monsters.filter((monster) => !excludedTargets.has(monster));
  if (validTargets.length === 0) {
    return null;
  }
  return validTargets[Math.floor(Math.random() * validTargets.length)];
}

// ヒット間の変身・蘇生封じ解除判定を実行する
async function processMidHitFieldChecks() {
  // 死亡時発動前なので、リザオ処理やゾンビ処理がまだ行われていないタイミング
  // エルギ変身判定
  for (const party of parties) {
    const targetMonsters = party.filter(
      (monster) => monster.name === "憎悪のエルギオス" && !monster.flags.hasTransformed && !monster.flags.isDead && !monster.flags.isZombie && monster.flags.transformationCount === 2,
    );
    for (const targetErugi of targetMonsters) {
      await transformTyoma(targetErugi);
    }
  }

  // シンリ解除
  for (let i = 0; i < 2; i++) {
    if (fieldState.completeDeathCount[i] > 0) {
      for (const monster of parties[i]) {
        // 生存しているあるいは亡者化予定のtargetから蘇生封じを削除
        if ((!monster.flags.isDead || monster.flags.willZombify) && monster.buffs.reviveBlock && monster.buffs.reviveBlock.name === "竜衆の鎮魂") {
          delete monster.buffs.reviveBlock;
          await updateMonsterBuffsDisplay(monster);
        }
      }
    }
  }
}

// ==========================================
// MARK: ヒット個別処理
// ==========================================

// ヒット処理を実行
async function processHit(assignedSkillUser, executingSkill, assignedSkillTarget, excludedTargets, killedByThisSkill, isProcessMonsterAction, damagedMonsters, isAIattack, MPused) {
  let skillTarget = assignedSkillTarget;
  let skillUser = assignedSkillUser;
  let isReflection = false;
  let reflectionType = "yosoku";

  // 対象が石化かつ、石化付与でもダメージなしいてはでもなければ無効化
  if (skillTarget.buffs.stoned && !executingSkill.ignorePetrification && !executingSkill.appliedEffect?.stoned?.isGolden && !isNoDamageWaveSkill(executingSkill)) {
    applyDamage(skillTarget, 0); // "ダメージを与えられない"メッセージを表示するため、displayMissではダメ
    return;
  }

  // 特定系統のみを対象とするskill（弾かれた場合appliedEffectやactも実行しない）
  if (executingSkill.targetRace && !skillTarget.race.includes(executingSkill.targetRace)) {
    displayMiss(skillTarget);
    return;
  }

  // ザキ処理
  if (tryExecuteZaki(assignedSkillUser, assignedSkillTarget, skillUser, skillTarget, executingSkill, excludedTargets, killedByThisSkill)) {
    return;
  }

  // ダメージなし特技は、みがわり処理後に種別無効処理・反射処理を行ってprocessAppliedEffectに送る
  if (executingSkill.scalingStat === "none") {
    await processNoDamageSkill(assignedSkillUser, skillUser, skillTarget, executingSkill, excludedTargets, killedByThisSkill);
    return;
  }

  // みかわし・マヌーサ処理
  if (isAvertableSkill(executingSkill)) {
    const isMissed = checkEvasionAndDazzle(assignedSkillUser, executingSkill, skillTarget);
    if (isMissed === "miss") {
      applyDamage(skillTarget, 0);
      return;
    }
  }

  // 耐性処理
  let resistance = calculateResistance(assignedSkillUser, executingSkill.element, skillTarget, fieldState.isDistorted, executingSkill);

  // 吸収以外の場合に、種別無効処理と反射処理
  let skillUserForAppliedEffect = skillUser;
  let reflectionStrength = 1;
  if (resistance !== -1) {
    if (checkSkillTypeEvasion(skillUser, skillTarget, executingSkill, false)) {
      return;
    }

    if (isSkillReflected(executingSkill, skillTarget)) {
      isReflection = true;
      resistance = 1;
      addMirrorEffect(skillTarget.iconElementId);

      // 予測のとき: skillUserはそのまま カンタのとき: skillUserをskillTargetに変更 target自身が打ち返す
      const skillType = executingSkill.type === "notskill" ? "slash" : executingSkill.type;
      const reflectionBuff = skillTarget.buffs[skillType + "Reflection"];
      reflectionStrength = reflectionBuff.strength || 1;
      if (reflectionBuff.isKanta) {
        skillUser = skillTarget;
        reflectionType = "kanta";
      }
      // バフは予測カンタにかかわらず反転
      skillUserForAppliedEffect = skillTarget;
      skillTarget = assignedSkillUser;
    }
  }

  // ダメージ計算
  const damageResult = calculateDamage(skillUser, assignedSkillUser, executingSkill, skillTarget, resistance, isProcessMonsterAction, false, isReflection, reflectionType, reflectionStrength, MPused);
  const { isCriticalHit } = damageResult;

  // 障壁処理
  const { damage, reducedByElementalShield } = await applyElementalShield(skillTarget, executingSkill, damageResult.damage, isReflection);
  const hasHitDamage = reducedByElementalShield || damage > 0;

  // applyDamage実行前に、いては系によるリザオ解除を実行
  if (hasHitDamage && executingSkill.waveEffect && skillTarget.buffs.autoRevive && !skillTarget.buffs.autoRevive.unDispellable) {
    if (executingSkill.waveEffect === "divineWave" || !skillTarget.buffs.autoRevive.divineDispellable) {
      delete skillTarget.buffs.autoRevive;
    }
  }

  applyDamage(skillTarget, damage, resistance, false, reducedByElementalShield, isCriticalHit, isReflection, skillUser);

  // 殴りによる眠り・混乱解除処理
  removeSleepAndConfusionOnHit(skillTarget, executingSkill);

  // wave系はtargetの死亡にかかわらずダメージ存在時に確実に実行(死亡時発動によるリザオ蘇生前に解除)
  if (hasHitDamage) {
    await processWaveEffect(skillTarget, executingSkill, true);
  }
  // それ以外の追加効果はtarget生存かつdamageが0超え(または障壁貫通)のときに実行
  if (!skillTarget.flags.recentlyKilled && hasHitDamage) {
    await processAppliedEffect(skillTarget, executingSkill, skillUserForAppliedEffect, true, isReflection);
  }

  // monsterActionまたはAI追撃のとき、反撃対象にする
  if ((isProcessMonsterAction || isAIattack) && hasHitDamage) {
    let receivedSkills = damagedMonsters.get(skillTarget);
    if (!receivedSkills) {
      receivedSkills = [];
      damagedMonsters.set(skillTarget, receivedSkills);
    }
    if (!receivedSkills.includes(executingSkill)) {
      receivedSkills.push(executingSkill);
    }
  }

  // 与ダメージ依存HP/MP吸収・累計与ダメージ記録
  if (!isReflection && resistance !== -1 && damage > 0) {
    if (executingSkill.HPabsorptionRatio) {
      const absorptionAmount = Math.floor(damage * executingSkill.HPabsorptionRatio);
      applyDamage(skillUser, absorptionAmount, -1);
    }
    if (executingSkill.MPabsorptionRatio) {
      const absorptionAmount = Math.floor(damage * executingSkill.MPabsorptionRatio);
      applyDamage(skillTarget, absorptionAmount, 1, true);
      applyDamage(skillUser, absorptionAmount, -1, true);
    }
    if (skillUser.name === "殺りくの神ダークドレアム" && !skillUser.flags.hasTransformed && Object.prototype.hasOwnProperty.call(skillUser.flags, "damageDealt")) {
      skillUser.flags.damageDealt += damage;
    }
  }

  // ダメージと付属act処理直後にrecentlyを持っている敵を、渡されてきたexcludedTargetsに追加して回収
  checkRecentlyKilledFlag(skillUser, executingSkill, skillTarget, excludedTargets, killedByThisSkill, isReflection);
}

// ダメージなし特技のヒット処理
async function processNoDamageSkill(assignedSkillUser, skillUser, skillTarget, executingSkill, excludedTargets, killedByThisSkill) {
  if (checkSkillTypeEvasion(skillUser, skillTarget, executingSkill, true)) {
    return;
  }

  let isReflection = false;
  if (isSkillReflected(executingSkill, skillTarget)) {
    isReflection = true;
    addMirrorEffect(skillTarget.iconElementId);
    // 全ての場合でカンタと同様に、skillUserとskillTargetを入れ替え (applyBuff内での耐性処理のため)
    skillUser = skillTarget;
    skillTarget = assignedSkillUser;
  }

  await processWaveEffect(skillTarget, executingSkill, false);
  await processAppliedEffect(skillTarget, executingSkill, skillUser, false, isReflection);

  // damageなしactで死亡時も死亡時発動等を実行するため、recentlyを持っている敵を回収
  checkRecentlyKilledFlag(skillUser, executingSkill, skillTarget, excludedTargets, killedByThisSkill, isReflection);
  // 供物対応: actでネルを死亡させた場合、skillTarget以外なのでrecentlyが回収できないのを防止
  for (const party of parties) {
    for (const monster of party) {
      checkRecentlyKilledFlag(null, executingSkill, monster, excludedTargets, killedByThisSkill, isReflection);
    }
  }
}

// ザキ判定処理（即死成功してヒット処理を終了する場合は true を返す）
function tryExecuteZaki(assignedSkillUser, assignedSkillTarget, skillUser, skillTarget, executingSkill, excludedTargets, killedByThisSkill) {
  if (!Object.prototype.hasOwnProperty.call(executingSkill, "zakiRate")) {
    return false;
  }

  const zakiResistance = calculateResistance(assignedSkillUser, "zaki", assignedSkillTarget);
  let zakiTarget = assignedSkillTarget;
  let isZakiReflection = false;

  if (isSkillReflected(executingSkill, skillTarget)) {
    zakiTarget = assignedSkillUser;
    isZakiReflection = true;
  }

  if (!zakiTarget.flags.isDead) {
    if (Math.random() < zakiResistance * executingSkill.zakiRate) {
      if (isZakiReflection) addMirrorEffect(assignedSkillTarget.iconElementId);
      handleDeath(zakiTarget, false, isZakiReflection, null);
      if (!isZakiReflection) displayMessage(`${zakiTarget.name}の`, "いきのねをとめた!!");
      checkRecentlyKilledFlag(skillUser, executingSkill, zakiTarget, excludedTargets, killedByThisSkill, isZakiReflection);
      return true;
    } else if (executingSkill.scalingStat === "none") {
      displayMiss(zakiTarget);
    }
  }
  return false;
}

// 種別無効（回避）判定を行い、回避時はダメージ0表示を実行する
function checkSkillTypeEvasion(skillUser, skillTarget, executingSkill, ignoreIfWave = false) {
  if (executingSkill.targetTeam !== "enemy" || executingSkill.ignoreTypeEvasion) {
    return false;
  }
  if (ignoreIfWave && executingSkill.waveEffect) {
    return false;
  }

  const isSkillEvaded = skillTarget.buffs.skillEvasion && executingSkill.type !== "notskill" && Math.random() < skillTarget.buffs.skillEvasion.strength;
  const isSpecificTypeEvaded = skillTarget.buffs[executingSkill.type + "Evasion"] && !skillTarget.buffs.skillEvasion;

  if (isSkillEvaded || isSpecificTypeEvaded) {
    console.log(`${skillUser.name}の${skillTarget.name}に対する${executingSkill.name}は種別無効により回避`);
    applyDamage(skillTarget, 0);
    return true;
  }
  return false;
}

function checkEvasionAndDazzle(skillUser, executingSkill, skillTarget) {
  // マヌーサ処理
  if (skillUser.buffs.dazzle && !executingSkill.ignoreDazzle) {
    if (Math.random() < 0.36) {
      console.log(`${skillTarget.name}はマヌーサで攻撃を外した！`);
      return "miss";
    }
  }
  // みかわし処理 混乱は不明だが眠りマヒは確実にみかわし0 ref: 天使の理
  if (!executingSkill.ignoreEvasion && !skillTarget.buffs.fear && !skillTarget.buffs.sealed && !skillTarget.buffs.tempted && !hasAbnormalityOfAINormalAttack(skillTarget)) {
    // みかわしバフ
    if (skillTarget.buffs.dodgeBuff) {
      if (Math.random() < skillTarget.buffs.dodgeBuff.strength) {
        console.log(`${skillTarget.name}はタップで攻撃をかわした！`);
        return "miss";
      }
    }
    // 素早さによる回避 通常時はtargetが早いほど回避する
    else {
      // const speedRatio = skillTarget.currentStatus.spd / skillUser.currentStatus.spd;
      const speedRatio = fieldState.isReverse ? skillUser.currentStatus.spd / skillTarget.currentStatus.spd : skillTarget.currentStatus.spd / skillUser.currentStatus.spd;
      let evasionRate = 0;
      if (fieldState.isReverse) {
        // 全体的に控えめに調整
        if (speedRatio >= 1 && speedRatio < 1.5) {
          evasionRate = 0; // 下方修正
        } else if (speedRatio >= 1.5 && speedRatio < 1.75) {
          evasionRate = 0.05;
        } else if (speedRatio >= 1.75 && speedRatio < 2) {
          evasionRate = 0.1;
        } else if (speedRatio >= 2 && speedRatio < 2.5) {
          evasionRate = 0.15;
        } else if (speedRatio >= 2.5 && speedRatio < 3) {
          evasionRate = 0.2;
        } else if (speedRatio >= 3) {
          evasionRate = 0.3;
        }
      } else {
        if (speedRatio >= 1 && speedRatio < 1.5) {
          evasionRate = 0.008; // 下方修正
        } else if (speedRatio >= 1.5 && speedRatio < 1.75) {
          evasionRate = 0.15;
        } else if (speedRatio >= 1.75 && speedRatio < 2) {
          evasionRate = 0.25;
        } else if (speedRatio >= 2 && speedRatio < 2.5) {
          evasionRate = 0.3;
        } else if (speedRatio >= 2.5 && speedRatio < 3) {
          evasionRate = 0.4;
        } else if (speedRatio >= 3) {
          evasionRate = 0.5;
        }
      }

      if (Math.random() < evasionRate) {
        console.log(`${skillTarget.name}は素早さ差で攻撃をかわした！`);
        return "miss";
      }
    }
  }
  // みかわし・マヌーサ処理が適用されなかった場合
  return "hit";
}

async function processWaveEffect(buffTarget, executingSkill, isDamageExisting = false) {
  const isDivine = {
    divineWave: true,
    disruptiveWave: false,
  }[executingSkill.waveEffect];
  if (isDivine === undefined) return;
  await executeWave(buffTarget, isDivine, isDamageExisting);
}

// AppliedEffect（バフ付与・特殊効果・act）処理
async function processAppliedEffect(buffTarget, executingSkill, skillUser, isDamageExisting, isReflection) {
  if (executingSkill.appliedEffect) {
    applyBuff(buffTarget, structuredClone(executingSkill.appliedEffect), skillUser, isReflection, false, isDamageExisting);
  }

  let isBuffTargetChanged = false;
  let isSkillUserChanged = false;

  // フィールド変化
  if (executingSkill.fieldEffect) {
    await changeField(executingSkill.fieldEffect.type, executingSkill.fieldEffect.turns);
  }

  // みがわり実行
  if (executingSkill.substituteParams) {
    const effect = executingSkill.substituteParams;
    if (!effect.condition || effect.condition(skillUser, buffTarget)) {
      const isAll = effect.scope === "all";
      const target = isAll ? null : buffTarget;
      applySubstitute(skillUser, target, isAll, effect.isCover ?? false);

      isSkillUserChanged = true;
      if (!isAll && buffTarget) {
        isBuffTargetChanged = true;
      }
    }
  }

  // くじけぬ解除実行
  if (executingSkill.removeUnbreakableRate && buffTarget.buffs.isUnbreakable !== undefined && !buffTarget.flags.isDead && !buffTarget.flags.isZombie) {
    if (Math.random() < executingSkill.removeUnbreakableRate) {
      delete buffTarget.buffs.isUnbreakable;
      isBuffTargetChanged = true;
    }
  }

  // ため解除実行（亡者も適用対象とした）
  if (executingSkill.tensionClearProbability && !buffTarget.flags.isDead) {
    if (Math.random() < executingSkill.tensionClearProbability) {
      for (const buffName of ["powerCharge", "manaBoost", "breathCharge"]) {
        const buff = buffTarget.buffs[buffName];
        if (buff && !buff.immuneToTensionClear) {
          delete buffTarget.buffs[buffName];
          isBuffTargetChanged = true;
        }
      }
    }
  }

  // 昇天実行
  if (executingSkill.isAscensionSkill) {
    if (executingSkill.targetType === "all" && executingSkill.targetTeam === "ally" && !isReflection && buffTarget === skillUser) {
      displayMiss(buffTarget);
    } else if (ascension(buffTarget)) {
      isBuffTargetChanged = true;
    }
  }

  // 蘇生実行
  if (executingSkill.reviveParams) {
    await executeReviveSkill(skillUser, buffTarget, executingSkill);
  }

  // 回復実行
  if (executingSkill.healParams) {
    const { minInt, minIntHealAmount, maxInt, maxIntHealAmount, skillPlus = 1.15 } = executingSkill.healParams;
    executeHealSkill(skillUser, buffTarget, minInt, minIntHealAmount, maxInt, maxIntHealAmount, skillPlus);
  }

  // 光のはどう実行（回復実行→光のはどう実行とすることで、回復封じ付与時は回復しないようにする）
  if (executingSkill.hasRadiantWave) {
    await executeRadiantWave(buffTarget, false, true, false); // 特技での実行時はマソ確定解除 ミス表示あり
  }
  // ミス表示なし（神秘のはごろも等）
  if (executingSkill.clearSealed && buffTarget.buffs.sealed) {
    delete buffTarget.buffs.sealed;
    isBuffTargetChanged = true;
  }
  // ミス表示なし（防壁系・ハザードウェポン等）
  if (executingSkill.clearMaso && buffTarget.buffs.maso && buffTarget.buffs.maso.strength < 5) {
    delete buffTarget.buffs.maso;
    isBuffTargetChanged = true;
  }

  // act処理を行い、barなどを更新
  if (executingSkill.act) {
    await executingSkill.act(skillUser, buffTarget);
    updateCurrentStatus(skillUser);
    updateCurrentStatus(buffTarget);
    isSkillUserChanged = true;
    isBuffTargetChanged = true;
  }

  // バフが変更された場合のみバフ表示を更新
  if (isSkillUserChanged) {
    await updateMonsterBuffsDisplay(skillUser);
  }
  if (isBuffTargetChanged) {
    await updateMonsterBuffsDisplay(buffTarget);
  }
}

// スキル完了後のafterEffectsを付与する
async function applyAfterEffects(skillUser, currentSkill) {
  const afterEffects = currentSkill.afterEffects;
  if (!afterEffects || !canActByTurnState(skillUser, currentSkill)) {
    return;
  }

  if (afterEffects.allies) {
    await sleep(150);
    for (const buffTarget of skillUser.allies) {
      applyBuff(buffTarget, structuredClone(afterEffects.allies), skillUser);
    }
  }
  if (afterEffects.enemies) {
    await sleep(150);
    for (const buffTarget of skillUser.enemies) {
      applyBuff(buffTarget, structuredClone(afterEffects.enemies), skillUser);
    }
  }
  // 全体→selfの順（精霊の愛用）
  if (afterEffects.self) {
    await sleep(150);
    applyBuff(skillUser, structuredClone(afterEffects.self), skillUser);
  }
}

// 殴りによる眠り・混乱解除処理
function removeSleepAndConfusionOnHit(skillTarget, executingSkill) {
  if (!isAvertableSkill(executingSkill)) return;

  if (skillTarget.buffs.asleep && Math.random() < 0.6 && !executingSkill.appliedEffect?.asleep) {
    delete skillTarget.buffs.asleep;
    updateMonsterBuffsDisplay(skillTarget);
    displayMessage(`${skillTarget.name}は`, `目をさました！`);
    console.log(`${skillTarget.name}は殴られて目をさました！`);
  }
  if (skillTarget.buffs.confused && Math.random() < 0.6 && !executingSkill.appliedEffect?.confused) {
    delete skillTarget.buffs.confused;
    updateMonsterBuffsDisplay(skillTarget);
    displayMessage(`${skillTarget.name}は`, `われにかえった！`);
    console.log(`${skillTarget.name}はわれにかえった！`);
  }
}

// ==========================================
// MARK: ダメージ・回復・耐性
// ==========================================

function calculateDamage(
  skillUser,
  assignedSkillUser,
  executingSkill,
  skillTarget,
  resistance,
  isProcessMonsterAction = false,
  isSimulatedCalculation = false,
  isReflection = false,
  reflectionType = null,
  reflectionStrength = 1,
  MPused = null,
) {
  let baseDamage = 0;
  let randomMultiplier = 1;
  let damage = 0;
  let isCriticalHit = false;
  if (executingSkill.scalingStat === "fix") {
    baseDamage = executingSkill.damage;
    if (!executingSkill.isFixedDamage) {
      if (executingSkill.damageByLevel) {
        randomMultiplier = Math.floor(Math.random() * 21) * 0.01 + 0.9;
      } else {
        randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95;
      }
    }
  } else if (executingSkill.scalingStat === "MP") {
    // マダンテ系 呪文会心なし 乱数なし メタルボディの消費MP増加では増えない 連携倍率乗らない
    const MPbase = MPused === null ? calculateMPcost(skillUser, executingSkill) : MPused;
    baseDamage = Math.floor(executingSkill.MPDamageRatio * MPbase);
  } else if (executingSkill.scalingStat === "hpRatio") {
    // 敵の現在HP割合ダメージ（反射時はassignedSkillUserの現在HPを参照）
    const hpReferenceMonster = isReflection ? assignedSkillUser : skillTarget;
    const hpRatio = isReflection ? (executingSkill.reflectionHpDamageRatio ?? executingSkill.hpDamageRatio) : executingSkill.hpDamageRatio;
    baseDamage = hpReferenceMonster.currentStatus.HP * hpRatio;
    randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95; // 推定
  } else if (executingSkill.ratio) {
    const status = {
      atk: skillUser.currentStatus.atk,
      def: skillUser.currentStatus.def,
      spd: skillUser.currentStatus.spd,
      int: skillUser.currentStatus.int,
    }[executingSkill.scalingStat];

    // 魅了判定と超ドレアム判定 以下targetDefを用いる
    let targetDef = skillTarget.currentStatus.def;
    if (skillTarget.buffs.tempted) {
      targetDef = 1;
    } else if (skillUser.name === "殺りくの神ダークドレアム") {
      targetDef *= 0.5;
    }

    // 会心の一撃判定
    let critRate = executingSkill.critRate;
    if (critRate !== undefined) {
      // critRateが存在する場合
      isCriticalHit = Math.random() < critRate;
    } else if (executingSkill.scalingStat !== "int" && !isSimulatedCalculation) {
      // critRateが存在せず、scalingStatがint(賢さ物理)ではない場合
      isCriticalHit = Math.random() < 0.009;
    }

    if (isCriticalHit) {
      // 会心の一撃成功時 (呪文暴走は別処理)
      baseDamage = status;
      randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95;
      if (skillUser.gear?.name === "魔神のかなづち") {
        baseDamage *= 2;
      } else if (skillUser.gear?.name === "ボーンクラッシャー") {
        baseDamage *= 1.5;
      }
      if (!isSimulatedCalculation) console.log("かいしんのいちげき");
    } else {
      // 会心の一撃が発生しない場合
      const statusRatio = targetDef / status;

      if (statusRatio >= 0 && statusRatio < 1.75) {
        // 割った値が0以上1.75未満の場合
        baseDamage = status / 2 - targetDef / 4;
        if (!isSimulatedCalculation) {
          const randomOffset = (Math.random() * baseDamage) / 8 - baseDamage / 16 + Math.random() * 2 - 1;
          baseDamage = Math.floor(baseDamage + randomOffset);
        }
      } else if (statusRatio >= 1.75 && statusRatio < 2) {
        // 割った値が1.75以上2未満の場合
        if (Math.random() < 0.75) {
          baseDamage = Math.floor(Math.random() * (status / 16));
        }
      } else {
        // 割った値が2以上の場合
        if (Math.random() < 0.5) {
          baseDamage = 1;
        }
      }
    }
    baseDamage *= executingSkill.ratio;
  } else if (executingSkill.scalingStat === "int") {
    // 賢さ物理はratio判定に分岐済
    const { minInt, maxInt, minIntDamage, maxIntDamage } = executingSkill;
    const int = skillUser.currentStatus.int;
    if (int <= minInt) {
      baseDamage = minIntDamage;
    } else if (int >= maxInt) {
      baseDamage = maxIntDamage;
    } else {
      baseDamage = Math.floor(((int - minInt) * (maxIntDamage - minIntDamage)) / (maxInt - minInt)) + Number(minIntDamage);
    }
    // 特技プラスと賢さ差ボーナスを乗算
    const intDiff = skillUser.currentStatus.int - skillTarget.currentStatus.int;
    const intBonus = intDiff >= 150 ? 1.25 : intDiff > 0 ? 1.09 + Math.floor(intDiff / 10) * 0.01 : 1;
    baseDamage *= executingSkill.skillPlus * intBonus;
    // 乗算ではなく加算となる特技プラスの場合
    if (executingSkill.skillPlusFlat) {
      baseDamage += executingSkill.skillPlusFlat;
    }
    randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95;

    // 呪文暴走処理 未実装だと滅びの呪文, メドローア, 海冥の浸食が対象外
    if (executingSkill.type === "spell" && executingSkill.critRate !== 0 && !isSimulatedCalculation) {
      isCriticalHit = Math.random() < 0.009;
      if (isCriticalHit) {
        // 暴走成功時
        baseDamage *= 1.6;
        console.log("呪文がぼうそうした");
      }
    }
  }
  // randomMultiplierを各所で設定(または初期値1) 実際のダメ計の場合のみ乱数をかける randomOffsetのみシミュレーション時以外の乱数振れ幅を既に設定済
  if (!isSimulatedCalculation) {
    damage = baseDamage * randomMultiplier;
  } else {
    damage = baseDamage;
  }

  // 反射倍率
  if (isReflection) {
    damage *= reflectionStrength;
  }

  // 会心完全ガード
  if (isCriticalHit && skillTarget.buffs.criticalGuard) {
    damage = 0;
    console.log("会心完全ガード");
  }

  // 魔神斬りミス処理
  if (executingSkill.missRate && Math.random() < executingSkill.missRate) {
    damage = 0;
  }

  // 弱点1.8倍処理
  if (resistance === 1.5 && executingSkill.hasEnhancedWeakness) {
    damage *= 1.2;
  }

  // 種族数依存処理 反射時も元のskillUserを参照 対象系統が使用者含め0体の場合はダメージ1倍(本来はミスか？)
  if (executingSkill.sameRaceDamageBonus) {
    const sameRaceCount = countSameRaceMonsters(assignedSkillUser, executingSkill.sameRaceDamageBonus);
    damage *= sameRaceCount || 1;
  }

  let masoDamageMultiplier = 1;
  let abnormalityDamageMultiplier = 1;
  // マソ深度特効 TODO: 反射時の対応
  if (executingSkill.masoMultiplier && skillTarget.buffs.maso) {
    const masoDepth = skillTarget.buffs.maso.strength === 5 ? 4 : skillTarget.buffs.maso.strength;
    masoDamageMultiplier = executingSkill.masoMultiplier[masoDepth];
  }
  // skill特有の特殊計算 状態異常特効
  if (executingSkill.abnormalityMultiplier) {
    const mults = executingSkill.abnormalityMultiplier;
    const targetBuffs = skillTarget.buffs;
    for (const id in mults) {
      // ターゲットがバフを持っており、かつ現在の最大値より大きい場合のみ更新
      if (targetBuffs[id] && mults[id] > abnormalityDamageMultiplier) {
        abnormalityDamageMultiplier = mults[id];
      }
    }
  }
  // どちらか高い方を適用
  damage *= Math.max(masoDamageMultiplier, abnormalityDamageMultiplier);

  // 耐性処理
  damage *= resistance;

  // ぼうぎょ
  if (!executingSkill.ignoreGuard && skillTarget.flags.guard) {
    damage *= 0.5;
  }

  // 連携
  if (!isSimulatedCalculation && isProcessMonsterAction && executingSkill.scalingStat !== "MP") {
    damage *= getCooperationMultiplier(fieldState.cooperation.count);
  }

  // 乗算バフ
  // バイキ
  if (skillUser.buffs.baiki && executingSkill.scalingStat === "atk" && !executingSkill.ignoreBaiki) {
    // strengthの値に応じた倍率を定義 (strength + 2 をkey)
    const strengthMultipliersForBaiki = {
      0: 0.6, // -2 + 2
      1: 0.8, // -1 + 2
      3: 1.2, //  1 + 2
      4: 1.4, //  2 + 2
    };
    // strengthの値に対応する倍率を取得する
    const strengthKey = skillUser.buffs.baiki.strength + 2;
    const BaikiMultiplier = strengthMultipliersForBaiki[strengthKey];
    if (BaikiMultiplier) {
      damage *= BaikiMultiplier;
    }
  }

  // 力溜め系 カンタ系で反射して撃っているとき無効化
  if (!(isReflection && reflectionType === "kanta")) {
    // 魔力覚醒 int依存以外も増加
    if (!executingSkill.ignoreManaBoost && executingSkill.type === "spell" && !executingSkill.MPDamageRatio) {
      if (skillUser.buffs.manaBoost) {
        damage *= skillUser.buffs.manaBoost.strength;
      } else if (skillUser.buffs.manaReduction) {
        damage *= skillUser.buffs.manaReduction.strength;
      }
    }
    // 力ため 斬撃体技踊りまたは通常攻撃(現状全ての通常攻撃変化に有効)
    if (!executingSkill.ignorePowerCharge && (executingSkill.type === "notskill" || executingSkill.type === "slash" || executingSkill.type === "martial" || executingSkill.type === "dance")) {
      if (skillUser.buffs.powerCharge) {
        damage *= skillUser.buffs.powerCharge.strength;
      } else if (skillUser.buffs.powerWeaken) {
        damage *= skillUser.buffs.powerWeaken.strength;
      }
    }
    // 息を吸い込む
    if (skillUser.buffs.breathCharge && executingSkill.type === "breath") {
      damage *= skillUser.buffs.breathCharge.strength;
    }
  }

  // コツ系
  if (skillUser.buffs.breathEnhancement && executingSkill.type === "breath") {
    damage *= 1.15;
  }
  // 属性コツ
  if (skillUser.buffs.elementEnhancement && executingSkill.type === "spell" && skillUser.buffs.elementEnhancement.element === executingSkill.element) {
    damage *= 1.15;
  }

  // 乗算デバフ
  // 魔防・斬撃・体技・息防御
  const barrierTypes = {
    spell: "spellBarrier",
    slash: "slashBarrier",
    martial: "martialBarrier",
    breath: "breathBarrier",
  };
  const barrierType = barrierTypes[executingSkill.type];
  if (skillTarget.buffs[barrierType] && !executingSkill.ignoreBarrier && !(executingSkill.critRate && isCriticalHit)) {
    // 確定会心系で会心が出た場合は防御バフ無視
    // strengthの値に応じた倍率を定義
    const strengthMultipliers = {
      0: 2, // -2
      1: 1.5, // -1
      3: 0.5, // 1
      4: 0.25, // 2
    };
    // strengthの値に対応する倍率を取得する
    const strengthKey = skillTarget.buffs[barrierType].strength + 2;
    const BarrierMultiplier = strengthMultipliers[strengthKey];
    damage *= BarrierMultiplier;
  }

  // 反射以外の場合にメタル処理
  if (!isReflection) {
    damage = applyMetalReduction(damage, skillTarget, skillUser, true);
  }

  // ダメージ軽減
  damage = applyProtectionReduction(damage, skillTarget, executingSkill.ignoreProtection);
  // クリミス
  if (skillTarget.buffs.crimsonMist && !executingSkill.ignoreCrimsonMist) {
    damage *= 1 + skillTarget.buffs.crimsonMist.strength;
  }
  // ポセイドンダメージ軽減
  if (skillTarget.buffs.poseidonProtection) {
    damage *= 1 - skillTarget.buffs.poseidonProtection.strength;
  }

  // 特技の種族特効 反射には乗らない
  if (!isReflection && executingSkill.raceBane && executingSkill.raceBane.some((targetRace) => skillTarget.race.includes(targetRace))) {
    damage *= executingSkill.raceBaneMultiplier;
  }
  // みがわり特効
  if (executingSkill.substituteMultiplier && skillTarget.flags.isSubstituting) {
    damage *= executingSkill.substituteMultiplier;
  }

  // anchorBonus
  if (executingSkill.anchorBonus) {
    const skillUserIndex = turnOrder.indexOf(skillUser);
    // skillUserIndexより後の要素を取得
    const laterMonsters = turnOrder.slice(skillUserIndex + 1);

    // 後の要素が存在しない、または存在したとしても全てが行動予定にないとき
    if (laterMonsters.length === 0 || laterMonsters.every((element) => element.commandInput === "skipThisTurn")) {
      damage *= executingSkill.anchorBonus;
    }
  }

  // HP割合依存
  if (executingSkill.damageByHpPercent) {
    damage *= skillUser.currentStatus.HP / skillUser.defaultStatus.HP;
  }
  // HP割合反転依存
  if (executingSkill.lowHpDamageMultiplier) {
    damage *= -(skillUser.currentStatus.HP / skillUser.defaultStatus.HP) + 2;
  }
  // skill特有の特殊計算（反射特効含む）
  if (executingSkill.damageMultiplier) {
    damage *= executingSkill.damageMultiplier(skillUser, skillTarget, isReflection) ?? 1;
  }

  // 乗算装備
  if (skillTarget.gear?.name === "トリリオンダガー") {
    damage *= 1.3;
  }
  if (skillTarget.gear?.name === "ファラオの腕輪" && skillTarget.race.includes("ゾンビ")) {
    damage *= 2;
  }

  // 以下加算処理
  let damageModifier = 0;

  // skillUser対象バフ
  // 装備 錬金が一意に定まるように注意
  if (skillUser.gear) {
    const gearName = skillUser.gear.name;
    // 装備本体 - 竜神のツメ
    if (gearName === "竜神のツメ" && (skillTarget.race.includes("???") || skillTarget.race.includes("ドラゴン"))) {
      damageModifier += 0.1;
    }
    // 装備本体 - ドラゴンクロー
    if (gearName === "ドラゴンクロー" && skillTarget.race.includes("ドラゴン")) {
      damageModifier += 0.17;
    }
    // 装備本体 - 強戦士ハート・闇
    if (gearName === "強戦士ハート・闇" && skillUser.race.includes("悪魔") && executingSkill.type === "spell") {
      damageModifier += 0.15;
    }
    // 装備本体 - 武闘家ハート・鋼
    if (gearName === "武闘家ハート・鋼" && skillUser.race.includes("物質") && executingSkill.type === "martial") {
      damageModifier += 0.2;
    }
    // 装備本体 - 武闘家ハート・竜
    if (gearName === "武闘家ハート・竜" && skillUser.race.includes("ドラゴン") && executingSkill.type === "martial") {
      damageModifier += 0.2;
    }
    // 装備本体&錬金 - かがやく魔神剣
    if (gearName === "かがやく魔神剣" && executingSkill.type === "slash") {
      damageModifier += 0.05;
      if (skillTarget.race.includes("???")) {
        damageModifier += 0.1;
      }
    }
    // 装備錬金 - 砕き昇天のドラゴン息10, ギラ息10, 体技5%錬金
    if (gearName === "心砕きのヤリ" || gearName === "昇天のヤリ") {
      if (skillUser.race.includes("ドラゴン")) {
        if (executingSkill.type === "breath") {
          damageModifier += 0.1;
        }
      } else if (skillUser.race.includes("スライム")) {
        if (executingSkill.type === "breath" && executingSkill.element === "thunder") {
          damageModifier += 0.1;
        }
      } else if (executingSkill.type === "martial") {
        damageModifier += 0.05;
      }
    }
    // 装備錬金 - 竜神のツメ
    if (gearName === "竜神のツメ") {
      if (executingSkill.type === "slash" && executingSkill.element === "wind") {
        // バギ斬撃10%
        damageModifier += 0.1;
      } else if (!["魔獣", "ドラゴン", "物質", "ゾンビ"].some((targetRace) => skillUser.race.includes(targetRace)) && executingSkill.type === "slash") {
        // 竜神のツメの斬撃5%錬金(S5%錬金対象の系統を除く) todo: 本当は魔獣パの狭間は系統S錬金なので非適用、スラパの狭間には適用すべき
        damageModifier += 0.05;
      }
    }
    // 装備錬金 - 源氏小手の体技5%斬撃3%錬金
    if (gearName === "源氏の小手") {
      if (executingSkill.type === "martial") {
        damageModifier += 0.05;
      } else if (executingSkill.type === "slash") {
        damageModifier += 0.03;
      }
    }
    // 装備錬金 - 水着の真夏の誘惑とバギ呪文10
    if (gearName === "あぶない水着") {
      if (executingSkill.name === "真夏の誘惑") {
        damageModifier += 0.25;
      } else if (skillUser.name === "涼風の魔女グレイツェル" && executingSkill.type === "spell" && executingSkill.element === "wind") {
        damageModifier += 0.1;
      }
    }
    // 装備錬金 - 金槌踊り3%
    if (gearName === "魔神のかなづち" && executingSkill.type === "dance") {
      damageModifier += 0.03;
    }
    // 装備錬金 - 系統爪超魔王錬金
    if (gearName === "系統爪超魔王錬金" && skillTarget.race.includes("超魔王")) {
      damageModifier += 0.3;
    }
    // 装備錬金 - おうごんのツメ ゾンビ息10%
    if (gearName === "おうごんのツメ" && skillUser.race.includes("ゾンビ") && executingSkill.type === "breath") {
      damageModifier += 0.1;
    }
    // 装備錬金 - ハザードネイルのあらしの乱舞25・バギ呪文10
    if (gearName === "ハザードネイル") {
      if (executingSkill.name === "あらしの乱舞") {
        damageModifier += 0.25;
      } else if (skillUser.name === "凶ライオネック" && executingSkill.type === "spell" && executingSkill.element === "wind") {
        damageModifier += 0.1;
      }
    }
    // 装備錬金 - ギラ杖
    if (gearName === "いかずちの杖") {
      if (executingSkill.name === "ギラマータ") {
        damageModifier += 0.32;
      } else if (executingSkill.type === "spell" && executingSkill.element === "thunder") {
        damageModifier += 0.27;
      }
    }
    // 装備錬金 - イオ杖
    if (gearName === "賢者の杖") {
      if (executingSkill.name === "イオマータ") {
        damageModifier += 0.32;
      } else if (executingSkill.type === "spell" && executingSkill.element === "io") {
        damageModifier += 0.27;
      }
    }
    // 装備錬金 - ドルマ杖
    if (gearName === "まがんの杖") {
      if (executingSkill.name === "ドルモーア") {
        damageModifier += 0.37;
      } else if (executingSkill.type === "spell" && executingSkill.element === "dark") {
        damageModifier += 0.27;
      }
    }
    // 装備錬金 - にちりんこん
    if (gearName === "にちりんのこん") {
      if (executingSkill.element === "light") {
        damageModifier += 0.15;
        if (executingSkill.type === "spell" || executingSkill.type === "breath") {
          damageModifier += 0.1;
        }
      }
    }
    // 装備錬金 - デイン杖
    if (gearName === "ようせいの杖" && executingSkill.type === "spell" && executingSkill.element === "light") {
      damageModifier += 0.23;
    }
    // 装備錬金 - メラ杖
    if (gearName === "マグマの杖" && executingSkill.type === "spell" && executingSkill.element === "fire") {
      damageModifier += 0.21;
    }
    // 装備錬金 - ヒャド杖
    if (gearName === "うみなりの杖" && executingSkill.type === "spell" && executingSkill.element === "ice") {
      damageModifier += 0.23;
    }
    // 装備錬金 - ヒャド杖悪魔錬金
    if (gearName === "うみなりの杖悪魔錬金" && executingSkill.type === "spell" && executingSkill.element === "ice") {
      damageModifier += 0.13;
    }
    // 装備錬金 - バギ杖
    if (gearName === "さばきの杖") {
      if (executingSkill.name === "バギクロス") {
        damageModifier += 0.28;
      } else if (executingSkill.type === "spell" && executingSkill.element === "wind") {
        damageModifier += 0.21;
      }
    }
    // 装備錬金 - りゅうおう杖 バーン
    if (skillUser.name === "魔界の神バーン" && gearName === "りゅうおうの杖非素早さ錬金" && executingSkill.type === "spell" && executingSkill.element === "fire") {
      damageModifier += 0.1;
    }
    // 装備本体 - 凶帝王のつるぎ
    if (gearName === "凶帝王のつるぎ" && executingSkill.element === "io") {
      damageModifier += 0.25;
    }
    // 装備本体 - ミルドラースのローブ
    if ((gearName === "ミルドラースのローブ体技錬金" || gearName === "ミルドラースのローブ素早さ20%減錬金") && executingSkill.element === "thunder") {
      damageModifier += 0.25;
    }
    // 装備錬金 - ミルドラースのローブ体技錬金
    if (gearName === "ミルドラースのローブ体技錬金" && executingSkill.type === "martial") {
      damageModifier += 0.05;
    }

    // 特技錬金の反映
    const skillAlchemyTarget = skillUser.gear.skillAlchemy;
    if (skillAlchemyTarget) {
      // 特定の錬金に対する追加ターゲットの定義
      const alchemyAdditionalTargets = {
        必殺の双撃: ["必殺の双撃後半"],
        咆哮: ["追加用咆哮"],
      }[skillAlchemyTarget];
      // 通常のターゲット判定
      if (skillAlchemyTarget === executingSkill.name || (alchemyAdditionalTargets && alchemyAdditionalTargets.includes(executingSkill.name))) {
        damageModifier += skillUser.gear.skillAlchemyStrength;
      }
    }
  }

  // 全属性バフ
  if (skillUser.buffs.allElementalBoost && ALL_ELEMENTS.includes(executingSkill.element)) {
    damageModifier += skillUser.buffs.allElementalBoost.strength;
  }
  // 爆発の導き
  if (skillUser.buffs.ioBoost && executingSkill.element === "io") {
    damageModifier += skillUser.buffs.ioBoost.strength;
  }
  // 領界
  const targetDomain = `${executingSkill.element}Domain`;
  if (skillUser.buffs[targetDomain]) {
    damageModifier += 0.3;
  }

  // デュラン
  if (skillUser.id === "dhuran" && (skillTarget.race.includes("超魔王") || skillTarget.race.includes("超伝説")) && hasEnoughMonstersOfType(skillUser.allies, "悪魔", 5)) {
    damageModifier += 0.5;
  }
  // 禁忌の封印
  if (skillUser.race.includes("悪魔") && skillUser.allies.some((monster) => monster.id === "tanisu")) {
    damageModifier += 0.5;
  }
  if (skillUser.buffs.tabooSeal) {
    damageModifier -= 0.5;
  }
  // 一族のつるぎ
  if (skillUser.buffs.weaponBuff) {
    damageModifier += skillUser.buffs.weaponBuff.strength;
  }
  // リズ
  if (skillUser.buffs.rizuIceBuff && executingSkill.element === "ice") {
    damageModifier += 0.4;
  }

  // world反撃ののろし
  if (skillUser.buffs.worldBuff) {
    damageModifier += skillUser.buffs.worldBuff.strength;
  }
  // dark闇の増幅
  if (skillUser.buffs.darkBuff) {
    damageModifier += skillUser.buffs.darkBuff.strength;
  }
  // dream
  if (skillUser.buffs.dreamBuff && executingSkill.element === "none") {
    damageModifier += 0.15;
  }
  // バラゾン
  if (skillUser.name === "怨恨の骸バラモスゾンビ" && skillTarget.buffs.poisoned) {
    damageModifier += 0.5;
  }

  // 魔壊
  if (skillUser.buffs.makaiBoost && executingSkill.element === "dark") {
    damageModifier += skillUser.buffs.makaiBoost.strength;
  }

  // skillUserのLSによる補正
  const allyLeaderName = skillUser.allies[0].name;
  const { type, element, targetType } = executingSkill;
  const isZombie = skillUser.race.includes("ゾンビ");

  // リーダーごとの補正計算テーブル
  const LEADER_SKILL_MODIFIERS = {
    "闇竜シャムダ": () => (element === "dark" && type === "slash" ? 0.25 : 0),
    "万物の王オルゴ・デミーラ": () => (type === "martial" ? 0.2 : 0),
    "剛拳の姫と獅子王": () => (type === "martial" ? 0.2 : 0),
    "死を統べる者ネルゲル": () => (type === "martial" || type === "slash" ? 0.2 : 0),
    "天空竜と夢の魔女": () => (type === "breath" ? 0.2 : 0),
    "ゴア・しんりゅうおう": () => (type === "breath" ? 0.2 : 0) + (element === "fire" ? 0.2 : 0),
    "剣神ピサロ": () => (type === "slash" ? 0.3 : 0),
    "そして伝説へ": () => (type === "spell" ? 0.2 : 0) + (element === "light" ? 0.2 : 0),
    "魔界の神バーン": () => (type === "spell" ? 0.25 : 0),
    "支配王レゾム・レザーム": () => (type === "breath" ? 0.25 : 0) + (targetType === "random" ? 0.1 : 0),
    "ラザマナス": () => (isZombie && (type === "slash" || type === "breath") ? 0.1 : 0),
    "スカルスパイダー": () => (isZombie && skillTarget.buffs.poisoned ? 0.1 : 0),
    "降臨しんりゅう": () => (skillUser.race.includes("ドラゴン") && type === "spell" ? 0.18 : 0),
  };
  damageModifier += LEADER_SKILL_MODIFIERS[allyLeaderName]?.() ?? 0;

  // skillTarget対象バフ
  // 装備 錬金が一意に定まるように注意
  if (skillTarget.gear) {
    const gearName = skillTarget.gear.name;
    // 装備錬金 - 竜王杖体技10%軽減
    if ((gearName === "りゅうおうの杖" || gearName === "りゅうおうの杖非素早さ錬金") && executingSkill.type === "martial") {
      damageModifier -= 0.1;
    }
    // 斬撃10%軽減は素早さ錬金がない場合に限定
    if (gearName === "りゅうおうの杖非素早さ錬金" && executingSkill.type === "slash") {
      damageModifier -= 0.1;
    }
    // 装備錬金 - 呪盾体技5%軽減
    if (gearName === "呪われし盾" && executingSkill.type === "martial") {
      damageModifier -= 0.05;
    }
    // 装備効果・錬金 - 聖王の大盾デイン60+5軽減
    if (gearName === "聖王の大盾" && executingSkill.element === "light") {
      damageModifier -= 0.65;
    }
    // 装備効果・錬金 - プラチナシールドメラ息40+10軽減
    if (gearName === "プラチナシールド" && executingSkill.element === "fire" && executingSkill.type === "breath") {
      damageModifier -= 0.5;
    }
    // 狭間系 - 35%軽減
    if (gearName === "狭間の闇の大剣" && executingSkill.type === "slash") {
      damageModifier -= 0.35;
    }
    if (gearName === "狭間の闇のヤリ" && executingSkill.type === "martial") {
      damageModifier -= 0.35;
    }
    if (gearName === "狭間の闇の盾" && executingSkill.type === "spell") {
      damageModifier -= 0.35;
    }
    if (gearName === "狭間の闇のうでわ" && executingSkill.type === "breath") {
      damageModifier -= 0.35;
    }
  }

  // skillTargetのLSによる軽減
  const enemyLeaderName = skillTarget.allies[0].name;
  // 属性30軽減など
  if (ALL_ELEMENTS.includes(executingSkill.element)) {
    if (enemyLeaderName === "メタルゴッデス" && skillTarget.race.includes("スライム")) {
      damageModifier -= 0.3;
    }
    if (enemyLeaderName === "ガルマッゾ" && isBreakMonster(skillTarget)) {
      damageModifier -= 0.3;
    }
    if (enemyLeaderName === "かみさま") {
      damageModifier -= 0.05;
    }
  }
  if (enemyLeaderName === "神獣王ケトス" && skillUser.race.includes("???")) {
    damageModifier -= 0.05;
  }

  // 超セイントボディ
  if (skillTarget.name === "神獣王ケトス" && skillUser.race.includes("???")) {
    damageModifier -= 0.5;
  }

  // 全属性軽減
  if (ALL_ELEMENTS.includes(executingSkill.element)) {
    // 全属性軽減
    if (skillTarget.buffs.allElementalBarrier) {
      damageModifier -= skillTarget.buffs.allElementalBarrier.strength;
    }
    // 目覚めの聖印
    if (skillTarget.buffs.ramiaElementalGuard) {
      damageModifier -= skillTarget.buffs.ramiaElementalGuard.strength;
    }
    if (skillTarget.buffs.ramiaElementalGuardSuppression) {
      damageModifier -= skillTarget.buffs.ramiaElementalGuardSuppression.strength;
    }
  }
  // 無属性軽減
  if (skillTarget.buffs.nonElementalReduction && executingSkill.element === "none") {
    damageModifier -= skillTarget.buffs.nonElementalReduction.strength;
  }

  // 全ダメージ軽減
  if (skillTarget.buffs.shinriReduction) {
    damageModifier -= 0.3;
  }
  if (skillTarget.buffs.fireGuard && executingSkill.element === "fire") {
    damageModifier -= skillTarget.buffs.fireGuard.strength;
  }
  // 被ダメージ増加
  if (skillTarget.buffs.controlOfRapu) {
    damageModifier += 0.2;
  }
  if (skillTarget.buffs.murakumo && executingSkill.type === "breath") {
    damageModifier += 0.5;
  }
  // 一族のつるぎ
  if (skillTarget.buffs.weaponBuff) {
    damageModifier += skillTarget.buffs.weaponBuff.strength;
  }
  // バラゾン
  if (skillTarget.name === "怨恨の骸バラモスゾンビ") {
    damageModifier += 0.5;
  }
  // 特殊系
  // 天使のしるしデフォルト
  if (skillTarget.enemies.some((monster) => monster.name === "憎悪のエルギオス") && executingSkill.element === "light") {
    damageModifier += 0.3;
  }
  // 天使のしるし
  if (skillTarget.buffs.angelMark && executingSkill.element === "light") {
    damageModifier -= 0.3;
  }

  // skill特有の特殊計算
  if (executingSkill.damageModifier) {
    damageModifier += executingSkill.damageModifier(skillUser, skillTarget, isReflection);
  }

  // MP依存ではなくかつ完全固定でもないとき、加減算・そしでんバリア・新たなる神・バーン魔獣化・退廃のかぜを反映
  if (executingSkill.scalingStat !== "MP" && !executingSkill.isFixedDamage) {
    // 混沌のキバ
    if (executingSkill.damageModifierScale) {
      damageModifier *= executingSkill.damageModifierScale;
    }
    damage *= damageModifier + 1;
    // そしでん・新たなる神・バーン魔獣化を反映
    let soshidenBarrierMultiplier = 1;
    let garumaBarrierMultiplier = 1;
    let vearnBarrierMultiplier = 1;
    if (skillTarget.buffs.soshidenBarrier) {
      if (["???", "超魔王", "超伝説"].some((targetRace) => skillUser.race.includes(targetRace))) {
        soshidenBarrierMultiplier = 0.2;
      } else {
        soshidenBarrierMultiplier = 0.5;
      }
    }
    // 新たなる神
    if (skillTarget.buffs.garumaBarrier && skillUser.buffs.maso) {
      garumaBarrierMultiplier = 0.6;
    }
    // バーン魔獣化
    if (skillTarget.buffs.vearnBarrier) {
      vearnBarrierMultiplier = 0.25;
    }
    // 一応競合させておく
    damage *= Math.min(soshidenBarrierMultiplier, garumaBarrierMultiplier, vearnBarrierMultiplier);
    // ヘルクラウダー退廃のかぜ 反射時の挙動は不明であり対象外とした HP50%で0.8倍、HP28%で0.63倍、HP1%で0.5倍から逆算
    if (!isReflection && skillUser.buffs.hellClouderDebuff) {
      damage *= Math.min(1, (skillUser.currentStatus.HP / skillUser.defaultStatus.HP) * 0.6 + 0.5);
    }
  }
  // やみのころも時ダメージ半減 マダンテにも効く
  if (skillTarget.name === "闇の大魔王ゾーマ" && skillTarget.gear && skillTarget.gear.name === "ゾーマのローブ") {
    damage *= 0.5;
  }

  // ダメージ付与処理
  damage = Math.floor(damage);
  // damage上限
  if (skillTarget.buffs.damageLimit && damage > skillTarget.buffs.damageLimit.strength) {
    damage = skillTarget.buffs.damageLimit.strength;
  }
  return { damage, isCriticalHit };
}

// 耐性ダウン 氷の王国・フロスペ・氷縛等属性処理 通常状態異常耐性判定 通常属性耐性判定(AI2種) ザキ 実際の通常属性耐性判定 耐性表示で実行 　耐性ダウン確率判定などではskillUserをnull指定
// 通常属性耐性判定とAIシミュ、耐性表示(うち通常属性耐性判定)のみ、skillInfoを指定
// skillUser使用時はnullチェック(耐性ダウン計算などではnullのため)
function calculateResistance(skillUser, executingSkillElement, skillTarget, distorted = false, skillInfo = null) {
  const element = executingSkillElement;
  const executingSkillType = skillInfo?.type ?? null;
  const isDamageExisting = skillInfo && skillInfo.scalingStat !== "none" ? true : false;
  const baseResistance = skillTarget.resistance[element] ?? 1;
  const resistanceValues = [-1, 0, 0.25, 0.5, 0.75, 1, 1.5];
  const distortedResistanceValues = [1.5, 1.5, 1.5, 1, 1, 0, -1];
  let isHazamaReduction = false;
  let isSlashBreak = false;
  // skillInfo存在時(かつ念の為damage存在時)のみ反映
  if (executingSkillType && isDamageExisting && (element === "none" || ALL_ELEMENTS.includes(element))) {
    // 狭間装備有効判定
    if (skillTarget.gear) {
      const gearName = skillTarget.gear.name;
      if (
        (gearName === "狭間の闇の大剣" && executingSkillType === "slash") ||
        (gearName === "狭間の闇のヤリ" && executingSkillType === "martial") ||
        (gearName === "狭間の闇の盾" && executingSkillType === "spell") ||
        (gearName === "狭間の闇のうでわ" && executingSkillType === "breath")
      ) {
        isHazamaReduction = true;
      }
    }
    // 斬撃ブレイク有効判定
    if (executingSkillType === "slash" && skillUser && skillUser.buffs.slashBreak) {
      isSlashBreak = true;
    }
  }

  // --- 無属性の処理 ---
  if (element === "notskill") {
    return 1;
  }
  if (element === "none") {
    let noneResistance = 1; // 初期値

    // 念の為skillInfo存在時かつdamage存在時のみ無属性耐性変化を反映
    if (isDamageExisting) {
      if (skillTarget.name === "ダグジャガルマ") {
        if (distorted) {
          noneResistance = 1.5; // 歪曲
        } else {
          noneResistance = -1; // 非歪曲
        }
      } else if (skillTarget.buffs.nonElementalResistance) {
        noneResistance = 0;
      } else if (isSlashBreak) {
        noneResistance = 1.5; // 斬撃ブレイク・狭間同時は結局弱点
      } else if (isHazamaReduction) {
        noneResistance = 0.75;
      }
    }
    return noneResistance;
  }

  // --- 属性歪曲時 かつ歪曲対象の7属性の処理 ---
  if (distorted && ALL_ELEMENTS.includes(element)) {
    let distortedResistanceIndex = resistanceValues.indexOf(baseResistance);

    // 装備効果・属性耐性バフデバフ効果 反転後に無効吸収になる弱点普通は変化させない
    if (distortedResistanceIndex !== 5 && distortedResistanceIndex !== 6) {
      // 装備効果
      if (skillTarget.gear?.[element + "GearResistance"]) {
        distortedResistanceIndex -= skillTarget.gear[element + "GearResistance"];
      }
      // 狭間装備
      if (isHazamaReduction) {
        distortedResistanceIndex -= 1;
      }
      // 属性耐性バフデバフ効果
      if (skillTarget.buffs[element + "Resistance"]) {
        distortedResistanceIndex -= skillTarget.buffs[element + "Resistance"].strength;
      }
      // プリズムヴェール
      if (skillTarget.buffs.prismVeil) {
        distortedResistanceIndex -= skillTarget.buffs.prismVeil.strength;
      }
    }
    // インデックスの範囲を制限
    distortedResistanceIndex = Math.max(0, Math.min(distortedResistanceIndex, 6));
    // ここまでの処理の結果を変換後に格納
    let distortedResistance = distortedResistanceValues[distortedResistanceIndex];

    // 使い手を持っているほど逆効果にする（skillUserが渡された場合のみ）
    if (skillUser) {
      if (skillUser.buffs[element + "Break"]) {
        // 変換後の耐性値からresistanceValuesのインデックスを取得 変換後の耐性値を本来の耐性表のindexに変えてから操作
        distortedResistanceIndex = resistanceValues.indexOf(distortedResistance);
        // インデックスに対する操作
        distortedResistanceIndex -= skillUser.buffs[element + "Break"].strength;
        // ブレイク深化も同様
        if (skillUser.buffs[element + "BreakBoost"]) {
          distortedResistanceIndex -= skillUser.buffs[element + "BreakBoost"].strength;
        }
        // インデックスの範囲を制限
        distortedResistanceIndex = Math.max(0, Math.min(distortedResistanceIndex, 6));
        // distortedResistanceを更新
        distortedResistance = resistanceValues[distortedResistanceIndex];
      } else if (skillUser.buffs.allElementalBreak) {
        distortedResistanceIndex = resistanceValues.indexOf(distortedResistance);
        distortedResistanceIndex -= skillUser.buffs.allElementalBreak.strength;
        distortedResistanceIndex = Math.max(0, Math.min(distortedResistanceIndex, 6));
        distortedResistance = resistanceValues[distortedResistanceIndex];
      }
    }

    return distortedResistance;
  } else {
    // --- 通常時 または状態異常耐性の処理 ---
    let normalResistanceIndex = resistanceValues.indexOf(baseResistance);

    // もともと無効や吸収のときは処理せずにそのまま格納 それ以外の場合はバフ等があれば反映した後、最大でも無効止まりにする
    if (normalResistanceIndex !== 0 && normalResistanceIndex !== 1) {
      // 装備効果
      if (skillTarget.gear?.[element + "GearResistance"]) {
        normalResistanceIndex -= skillTarget.gear[element + "GearResistance"];
      }
      // 狭間装備
      if (isHazamaReduction) {
        normalResistanceIndex -= 1;
      }
      // 属性耐性バフデバフ効果
      if (skillTarget.buffs[element + "Resistance"]) {
        normalResistanceIndex -= skillTarget.buffs[element + "Resistance"].strength;
      }
      // プリズムヴェール
      if (skillTarget.buffs.prismVeil && ALL_ELEMENTS.includes(element)) {
        normalResistanceIndex -= skillTarget.buffs.prismVeil.strength;
      }
      // インデックスの範囲を制限 最大でも無効
      normalResistanceIndex = Math.max(1, Math.min(normalResistanceIndex, 6));
    }
    // ここまでの処理の結果を格納
    let normalResistance = resistanceValues[normalResistanceIndex];

    // skillUserが渡された場合のみ使い手効果を適用
    if (skillUser) {
      if (isSlashBreak) {
        normalResistanceIndex += 2;
      } else if (skillUser.buffs[element + "Break"]) {
        // 通常ブレイク こちらは状態異常使い手なども反映
        normalResistanceIndex += skillUser.buffs[element + "Break"].strength;
        if (skillUser.buffs[element + "BreakBoost"]) {
          normalResistanceIndex += skillUser.buffs[element + "BreakBoost"].strength;
        }
      } else if (skillUser.buffs.allElementalBreak && ALL_ELEMENTS.includes(element)) {
        // 全属性の使い手 こちらは状態異常以外の7属性に限定
        normalResistanceIndex += skillUser.buffs.allElementalBreak.strength;
      }
      normalResistanceIndex = Math.max(0, Math.min(normalResistanceIndex, 6));
      normalResistance = resistanceValues[normalResistanceIndex];
      // 大弱点・超弱点処理
      if (normalResistance === 1.5 && skillUser.buffs[element + "SuperBreak"]) {
        normalResistance = 2;
      } else if (normalResistance === 1.5 && skillUser.buffs[element + "UltraBreak"]) {
        normalResistance = 2.5;
      }
    }
    return normalResistance;
  }
}

function applyMetalReduction(damage, skillTarget, skillUser = null, applyMetalKiller = true) {
  let calculatedDamage = damage;
  if (skillTarget.buffs.metal) {
    calculatedDamage *= skillTarget.buffs.metal.strength;
    // メタルキラー処理
    if (applyMetalKiller && skillUser && skillUser.buffs.metalKiller && skillTarget.buffs.metal.isMetalKillerTarget) {
      calculatedDamage *= skillUser.buffs.metalKiller.strength;
    }
  } else if (skillTarget.buffs.goddessLightMetal) {
    calculatedDamage *= 0.75;
  }
  return calculatedDamage;
}

// ダメージ軽減
function applyProtectionReduction(damage, skillTarget, ignoreProtection = false) {
  if (!skillTarget.buffs.protection) return damage;
  const strength = skillTarget.buffs.protection.strength;
  if (strength >= 1) return 0; // 不滅のたましい・業炎の加護は軽減無視特技も0ダメージにする
  return ignoreProtection ? damage : damage * (1 - strength);
}

// 障壁によるダメージ軽減処理
async function applyElementalShield(skillTarget, executingSkill, damage, isReflection) {
  const shield = skillTarget.buffs.elementalShield;
  const isTargetElement = shield && (shield.targetElement === executingSkill.element || (shield.targetElement === "all" && ALL_ELEMENTS.includes(executingSkill.element)));

  if (isReflection || damage <= 0 || !isTargetElement) {
    return { damage, reducedByElementalShield: false };
  }

  if (shield.remain <= damage) {
    // 障壁が割れる場合
    damage -= shield.remain;
    delete skillTarget.buffs.elementalShield;
    await updateMonsterBuffsDisplay(skillTarget);
    addHexagonShine(skillTarget.iconElementId, true);
  } else {
    shield.remain -= damage;
    damage = 0;
    addHexagonShine(skillTarget.iconElementId, false);
  }

  return { damage, reducedByElementalShield: true };
}

// ダメージを適用
function applyDamage(target, damage, resistance = 1, isMPdamage = false, reducedByElementalShield = false, isCriticalHit = false, skipDeathAbility = false, perpetrator = null) {
  // 石化はミス表示して終了
  if (target.buffs.stoned) {
    displayMiss(target);
    return;
  }
  if (resistance === -1) {
    // 死者は終了
    if (target.flags.isDead) {
      return;
    }
    // 亡者はミス表示して終了
    if (target.flags.isZombie) {
      displayMiss(target);
      return;
    }
    // 回復処理 基礎値を用意
    let healAmount = Math.floor(Math.abs(damage)); // 小数点以下切り捨て＆絶対値
    // 回復封じ処理
    if (target.buffs.healBlock || target.buffs.specialHealBlock) {
      displayDamage(target, 0, -1, isMPdamage);
      return;
    }
    if (isMPdamage) {
      // MP回復
      healAmount = Math.min(healAmount, target.defaultStatus.MP - target.currentStatus.MP);
      target.currentStatus.MP += healAmount;
      console.log(`${target.name}のMPが${healAmount}回復！`);
      displayMessage(`${target.name}の`, `MPが ${healAmount}回復した！`);
      displayDamage(target, -healAmount, -1, true); // MP回復は負の数で表示
    } else {
      // HP回復
      healAmount = Math.min(healAmount, target.defaultStatus.HP - target.currentStatus.HP);
      target.currentStatus.HP += healAmount;
      console.log(`${target.name}のHPが${healAmount}回復！`);
      displayMessage(`${target.name}の`, `HPが ${healAmount}回復した！`);
      displayDamage(target, -healAmount, -1); // HP回復は負の数で表示
    }

    updateMonsterBar(target);
    return;
  } else {
    // ダメージ処理
    if (isMPdamage) {
      // MP 死者は終了
      if (target.flags.isDead) {
        return;
      }
      // MP 亡者には実行
      // MPダメージ 現状値が最大ダメージ
      let mpDamage = Math.min(target.currentStatus.MP, Math.floor(damage));
      target.currentStatus.MP -= mpDamage;
      console.log(`${target.name}に${mpDamage}のMPダメージ！`);
      displayMessage(`${target.name}の`, "MPが さがった！");
      // displayMessage(`${target.name}は MPダメージを受けている！`); 継続MPダメージ
      displayDamage(target, mpDamage, resistance, true);
      updateMonsterBar(target);
      return;
    } else {
      // HPダメージ 表示はオーバーフロー可
      const hpDamage = Math.floor(damage); // 小数点以下切り捨て
      target.currentStatus.HP = Math.max(target.currentStatus.HP - hpDamage, 0);
      console.log(`${target.name}に${hpDamage}のダメージ！`);
      if (hpDamage === 0 && !reducedByElementalShield) {
        displayMessage(`ミス！ダメージをあたえられない！`);
      } else {
        displayMessage(`${target.name}に`, `${hpDamage}のダメージ！！`);
      }
      // HPかつダメージのときのみ、reducedByElementalShieldを渡して0ダメ表示対応 会心フラグも渡す
      displayDamage(target, hpDamage, resistance, false, reducedByElementalShield, isCriticalHit);

      // 亡者はダメージ表示(と無意味なcurrentの更新)のみ updateMonsterBarやくじけぬは実行せず終了
      if (target.flags.isZombie) {
        return;
      }
      // updateMonsterBarはくじけぬ未所持判定後か、くじけぬ処理の分岐内で実行
      if (target.currentStatus.HP === 0 && !target.flags.isDead) {
        // くじけぬ処理
        if (target.buffs.isUnbreakable) {
          if (target.buffs.isUnbreakable.isToukon) {
            if (Math.random() < 0.75) {
              target.buffs.isUnbreakable.left--;
              handleUnbreakable(target);
              // とうこんの場合のみ、確定枠を消費したら削除
              if (target.buffs.isUnbreakable.left <= 0) {
                delete target.buffs.isUnbreakable;
              }
            } else {
              handleDeath(target, false, skipDeathAbility, perpetrator);
            }
          } else {
            if (target.buffs.isUnbreakable.left > 0 && !target.buffs.autoRevive) {
              // 確定枠がありかつリザオがない場合、確定枠を消費して耐える
              target.buffs.isUnbreakable.left--;
              handleUnbreakable(target);
            } else {
              // 確定枠がないまたはリザオありの場合、確定枠は無視
              if (Math.random() < 0.75) {
                handleUnbreakable(target);
              } else {
                handleDeath(target, false, skipDeathAbility, perpetrator);
              }
            }
          }
        } else {
          // くじけぬなしは確定死亡
          handleDeath(target, false, skipDeathAbility, perpetrator);
        }
      } else {
        updateMonsterBar(target, true); // 赤いバー表示
        return;
      }
    }
  }
}

// 吸収以外の錬金が乗る回復
function applyHeal(target, healAmount, isMPheal = false, ignoreHealBoost = false) {
  let calculatedHealAmount = healAmount;
  if (!ignoreHealBoost && target.gear && target.gear.healBoost) {
    calculatedHealAmount *= target.gear.healBoost;
  }
  applyDamage(target, calculatedHealAmount, -1, isMPheal);
}

function executeHealSkill(skillUser, skillTarget, minInt, minIntHealAmount, maxInt, maxIntHealAmount, skillPlus = 1.15) {
  const int = skillUser.currentStatus.int;
  const randomMultiplier = Math.floor(Math.random() * 11) * 0.01 + 0.95;
  let healAmount;
  if (int < minInt) {
    healAmount = minIntHealAmount;
  } else if (int > maxInt) {
    healAmount = maxIntHealAmount;
  } else {
    healAmount = ((int - minInt) * (maxIntHealAmount - minIntHealAmount)) / (maxInt - minInt) + Number(minIntHealAmount);
  }
  healAmount *= skillPlus;
  healAmount *= randomMultiplier;
  // 回復のコツ
  if (skillUser.buffs.healEnhancement) {
    healAmount *= 1.15;
  }
  applyHeal(skillTarget, healAmount);
}

// ==========================================
// MARK: 死亡・くじけぬ・蘇生・亡者
// ==========================================

function handleUnbreakable(target) {
  target.currentStatus.HP = 1;
  updateMonsterBar(target, true); // 赤いバー表示
  console.log(`${target.name}の特性、${target.buffs.isUnbreakable.name}が発動！`);
  displayMessage(`${target.name}の特性 ${target.buffs.isUnbreakable.name}が発動！`);
  if (target.buffs.isUnbreakable.left > 0) {
    console.log(`残り${target.buffs.isUnbreakable.left}回`);
    displayMessage(`残り${target.buffs.isUnbreakable.left}回`);
  }
}

function handleDeath(target, hideDeathMessage = false, applySkipDeathAbility = false, perpetrator = null, isCountDown = false) {
  if (target.flags.isZombie) {
    return;
  }
  target.currentStatus.HP = 0;
  target.flags.isDead = true;
  target.flags.recentlyKilled = true;
  target.flags.beforeDeathActionCheck = true;
  delete target.flags.guard;
  delete target.flags.hazamaNeverKilled;
  deleteSubstitute(target);
  // 毒 供物 反射でskipDeathAbilityが渡された場合、processDeathAction内で死亡時発動を実行しないマーカーを付与
  if (applySkipDeathAbility) {
    target.flags.skipDeathAbility = true;
  }
  // 加害者が存在して敵teamの場合のみ記録 handleDeath実行のたびに更新
  const validPerpetrator = perpetrator && target.teamID !== perpetrator.teamID ? perpetrator : null;
  target.flags.perpetrator = validPerpetrator;

  // 死亡時のバフを記録 都度更新
  target.flags.buffKeysOnDeath = Object.keys(target.buffs);
  delete target.buffs.countDown;

  ++fieldState.deathCount[target.teamID];
  // タッグおよびリザオ蘇生予定がない場合、完全死亡カウントを増加
  if (!target.buffs.tagTransformation && !(target.buffs.autoRevive && !target.buffs.reviveBlock)) {
    ++fieldState.completeDeathCount[target.teamID];
    // 支配持ちが蘇生予定なしで完全死亡した場合、rapu変身フラグを立てる
    if (target.buffs.controlOfRapu) {
      const enemyRapus = target.enemies.filter((member) => member.name === "新たなる神ラプソーン");
      for (const eachRapu of enemyRapus) {
        eachRapu.flags.rapuTransformTurn = fieldState.turnNum + 1;
      }
    }
  }
  console.log(`party${target.teamID}の${target.name}の死亡でカウントが${fieldState.deathCount[target.teamID]}になった`);

  // 供物を戻す
  if (target.skill[3] === "供物をささげる") {
    target.skill[3] = target.defaultSkill[3];
  }
  // 自身が吸収中のHP・MP吸収を解除 タッグやリザオの挙動は不明だが解除することとした
  for (const party of parties) {
    for (const monster of party) {
      let isUpdated = false;
      if (monster.buffs.HPabsorption?.absorber === target) {
        delete monster.buffs.HPabsorption;
        isUpdated = true;
      }
      if (monster.buffs.MPabsorption?.absorber === target) {
        delete monster.buffs.MPabsorption;
        isUpdated = true;
      }
      if (isUpdated) updateMonsterBuffsDisplay(monster);
    }
  }

  // リザオ蘇生もtag変化もリザオ蘇生もしない かつ亡者化予定の場合flagを付与 applySkipDeathAbilityがtrue指定(毒 供物 反射)の場合は亡者化しない
  if (
    !target.buffs.tagTransformation &&
    !(target.buffs.autoRevive && !target.buffs.reviveBlock) &&
    (!target.buffs.zombifyBlock || target.flags.isUnAscensionable) &&
    (!applySkipDeathAbility || isCountDown || target.name === "非道兵器超魔ゾンビ" || target.name === "万物の王オルゴ・デミーラ") &&
    (target.buffs.zombification || (target.flags.zombieProbability && Math.random() < target.flags.zombieProbability))
  ) {
    target.flags.willZombify = true;
  }

  // 蘇生封じ tag変身時は削除 それ以外はpropertyを削除して永久確定化(ただし光の波動解除可能は残すため、亡者化中の光の波動や死者の解放は有効)
  if (target.buffs.reviveBlock && !target.buffs.reviveBlock.unDispellableByRadiantWave) {
    if (target.buffs.tagTransformation) {
      delete target.buffs.reviveBlock;
    } else {
      // nameは残し、亡者化予定の場合に鎮魂を解除する
      delete target.buffs.reviveBlock.duration;
      delete target.buffs.reviveBlock.durationPolicy;
    }
  }

  // tag変化もゾンビ化もしない場合のみ、コマンドスキップ
  if (!target.buffs.tagTransformation && !target.flags.willZombify) {
    target.commandInput = "skipThisTurn";
    // 次のhitSequenceも実行しない
  }

  // tag変化・リザオ・ゾンビ化・供物による(リザオ所持・未所持にかかわらず)確定蘇生など、当該monsterが蘇生系により戦闘継続する場合、戦闘継続判定のためのflagを付与
  // 供物は既に付与済 それぞれの実行直前に削除
  if (target.buffs.tagTransformation || (target.buffs.autoRevive && !target.buffs.reviveBlock) || target.flags.willZombify) {
    target.flags.waitingForRevive = true;
  }
  // 戦闘終了判定 flag所持時は継続と判定する 超魔ゾンビ自傷によるhandleDeath実行後によって戦闘終了しないようここでは実行しない
  // updateIsBattleOver();

  // keepOnDeathを持たないバフと異常を削除 (zombifyBlockの消滅を防ぐため亡者判定後に)
  const newBuffs = {};
  for (const buffKey in target.buffs) {
    if (target.buffs[buffKey].keepOnDeath) {
      newBuffs[buffKey] = target.buffs[buffKey];
    }
  }
  target.buffs = newBuffs;

  updateMonsterBar(target, true); // isDead付与後にupdateでbar非表示化
  updateBattleIcons(target);
  updateCurrentStatus(target);
  // TODO:仮置き ここで明示的に buffContainer を削除する
  let wrapper = document.getElementById(target.iconElementId).parentElement;
  const buffContainer = wrapper.querySelector(".buffContainer");
  if (buffContainer) {
    buffContainer.remove();
  }
  updateMonsterBuffsDisplay(target);
  document.getElementById(target.iconElementId).parentNode.classList.remove("stickOut");
  document.getElementById(target.iconElementId).parentNode.classList.remove("recede");
  if (!hideDeathMessage) {
    if (target.teamID === 0) {
      console.log(`${target.name}はちからつきた！`);
      displayMessage(`${target.name}は ちからつきた！`);
    } else {
      console.log(`${target.name}をたおした！`);
      displayMessage(`${target.name}を たおした！`);
    }
  }
}

// recentlyを持っているmonsterをkilledに追加して回収、ついでに反射死判定
function checkRecentlyKilledFlag(skillUser, executingSkill, skillTarget, excludedTargets, killedByThisSkill, isReflection) {
  if (skillTarget.flags.recentlyKilled) {
    if (!excludedTargets.has(skillTarget)) {
      excludedTargets.add(skillTarget);
      killedByThisSkill.add(skillTarget);
      if (skillUser) {
        // ドレアム判定 skillTargetが死亡してかつリザオではない場合、フラグを立てる(リザオ・変身等判定前に判別) 現状ざんよによる倒しは対象外
        if (skillUser.name === "魔神ダークドレアム") {
          // autoReviveしないならば
          if (!(skillTarget.buffs.autoRevive && !skillTarget.buffs.reviveBlock && !skillTarget.buffs.tagTransformation)) {
            skillUser.flags.thisTurn.applyDreamEvasion = true;
          }
        }
        // 超ドレアム 殺りくの雷刃連続判定
        if (executingSkill?.name === "殺りくの雷刃" && !isReflection) {
          skillUser.flags.thisTurn.executeNextHit = true;
        }
      }
      // エルギ判定 自分以外の味方のエルギのカウントを増やす
      // 通常ダメージ 供物(ダメージなしact) ザキ 反射でカウント増加 カウント刻印毒継続は対象外
      const targetMonsters = skillTarget.allies.filter(
        (monster) => monster.name === "憎悪のエルギオス" && !monster.flags.hasTransformed && !monster.flags.isDead && !monster.flags.isZombie && monster !== skillTarget,
      );
      for (const targetErugi of targetMonsters) {
        targetErugi.flags.transformationCount = Math.min((targetErugi.flags.transformationCount || 0) + 1, 2);
      }
    }
    delete skillTarget.flags.recentlyKilled;
  }
}

// カウントダウン・刻印・毒・継続で死亡時に、recentlyKilledを回収して死亡時発動を実行する
async function checkRecentlyKilledFlagForPoison(monster) {
  if (monster.flags.recentlyKilled) {
    delete monster.flags.recentlyKilled;
    const excludedTargets = new Set();
    excludedTargets.add(monster);
    await processDeathAction(monster, excludedTargets);
  }
}

// deathActionQueue および processDeathActionの実行中かどうかを示すフラグ: isProcessingDeathActionを使用
// 死亡時発動能力の処理
async function processDeathAction(skillUser, excludedTargets) {
  // キューに死亡時発動能力を持つモンスターを追加する関数
  function enqueueDeathAction(monster) {
    if (monster.flags.beforeDeathActionCheck && !deathActionQueue.includes(monster)) {
      deathActionQueue.unshift(monster);
    }
  }
  // 敵逆順処理
  for (const monster of [...skillUser.enemies].reverse()) {
    if (excludedTargets.has(monster)) {
      enqueueDeathAction(monster);
    }
  }
  // 味方逆順処理
  for (const monster of [...skillUser.allies].reverse()) {
    if (excludedTargets.has(monster)) {
      enqueueDeathAction(monster);
    }
  }

  if (isProcessingDeathAction) {
    // すでに processDeathAction が実行中の場合は、キューに追加するだけで処理を終了
    return;
  }
  // processDeathAction の実行開始フラグを立てる
  isProcessingDeathAction = true;

  while (deathActionQueue.length > 0) {
    const monster = deathActionQueue.shift();
    delete monster.flags.beforeDeathActionCheck;
    // 亡者化または復活処理に先んじて蘇生待機状態一時フラグを削除 供物のみ、死亡部分の死亡時発動で削除すると変身前に停止してしまうのを防止
    if (!monster.flags.willTransformNerugeru) {
      delete monster.flags.waitingForRevive;
    }

    // 死亡時発動能力の前に亡者化処理を実行 リザオや変身しない場合のみ
    if ((monster.buffs.autoRevive && !monster.buffs.reviveBlock) || monster.buffs.tagTransformation) {
    } else if (monster.flags.willZombify) {
      await zombifyMonster(monster);
    }

    // 死亡時発動能力の実行
    await runAbility(monster, "death");
    // 処理後に、死亡時発動を実行しないマーカーを削除
    delete monster.flags.skipDeathAbility;

    // 復活処理
    if ((monster.buffs.autoRevive && !monster.buffs.reviveBlock) || monster.buffs.tagTransformation) {
      await reviveMonster(monster);
    }
  }
  isProcessingDeathAction = false;
}

// モンスターを蘇生させる関数
async function reviveMonster(monster, HPratio = 1, ignoreReviveBlock = false, skipSleep = false, skipMessage = false) {
  if (!skipSleep) {
    await sleep(400);
  }
  // 亡者含め、死亡してない場合は失敗
  if (!monster.flags.isDead) {
    displayMiss(monster);
    return false;
  }
  if (monster.buffs.tagTransformation) {
    // tag変化は最優先で消費 蘇生封じ無関係
    monster.currentStatus.HP = monster.defaultStatus.HP;
    delete monster.flags.isDead;
    console.log(`なんと${monster.name}が変身した！`);
    if (monster.buffs.tagTransformation.act) {
      await runAbility(monster, "tagTransformation", {
        triggerName: monster.buffs.tagTransformation.act,
      });
    }
    delete monster.buffs.tagTransformation;
  } else {
    // リザオまたは通常蘇生時、蘇生封じ持ちの場合はreturn
    if (monster.buffs.reviveBlock && !ignoreReviveBlock) {
      delete monster.buffs.autoRevive;
      displayMiss(monster);
      return false;
    }
    // 蘇生封じなしの場合は蘇生
    delete monster.flags.isDead;
    console.log(`なんと${monster.name}が生き返った！`);
    if (!skipMessage) {
      displayMessage(`なんと${monster.name}が生き返った！`);
    }

    // リザオの場合の処理
    if (monster.buffs.autoRevive) {
      const reviveBuff = monster.buffs.autoRevive;
      monster.currentStatus.HP = Math.ceil(monster.defaultStatus.HP * reviveBuff.strength);
      delete monster.buffs.autoRevive;

      // 蘇生時フラグの付与（ゴア・しんりゅうおうの破壊衝動など）
      if (reviveBuff.reviveFlags) {
        Object.assign(monster.flags, structuredClone(reviveBuff.reviveFlags));
      }

      // 蘇生時バフの付与
      if (reviveBuff.reviveBuffs) {
        applyBuff(monster, structuredClone(reviveBuff.reviveBuffs));
      }

      // 確率での自動復活バフ再付与（72%ループなど）
      if (reviveBuff.reapplyProbability && Math.random() < reviveBuff.reapplyProbability) {
        // BUFF_MASTER由来のgetMessage関数があるとstructuredCloneでエラーになるため除外
        const { getMessage, ...reapplyData } = reviveBuff;
        applyBuff(monster, { autoRevive: structuredClone(reapplyData) });
      }
    } else {
      // リザオ以外の通常蘇生の場合の処理
      monster.currentStatus.HP = Math.ceil(monster.defaultStatus.HP * HPratio);
    }
  }
  updateMonsterBar(monster);
  updateBattleIcons(monster);
  await updateMonsterBuffsDisplay(monster);
  if (!skipSleep) {
    await sleep(300);
  }
  return true;
}

// 蘇生スキルの実行処理
async function executeReviveSkill(skillUser, buffTarget, executingSkill) {
  const params = executingSkill.reviveParams;
  const isField = executingSkill.targetType === "field";
  const targets = isField ? skillUser.allies : [buffTarget];

  for (const target of targets) {
    if (!target) continue;

    // 系統条件・成功率判定で弾く
    if ((params.condition && !params.condition(target)) || (params.probability !== undefined && Math.random() >= params.probability)) {
      displayMiss(target);
      continue;
    }

    // 生存者への回復処理（healLivingがある場合）
    if (params.healLiving && !target.flags.isDead) {
      applyHeal(target, target.defaultStatus.HP, false, false);
      continue;
    }

    // 蘇生実行（全体蘇生の場合はskipSleep: trueで送る）
    const isSuccess = await reviveMonster(target, params.hpRate ?? 1, false, isField);
    if (isSuccess) {
      if (params.healLiving) {
        displayDamage(target, target.defaultStatus.HP, -1);
      }
      if (params.appliedBuff) {
        applyBuff(target, structuredClone(params.appliedBuff));
      }
      if (params.onSuccess) {
        await params.onSuccess(target, skillUser);
      }
    }
  }
  if (isField) {
    await sleep(params.healLiving ? 400 : 740);
  }
}

// モンスターを亡者化させる関数
async function zombifyMonster(monster) {
  await sleep(400);
  delete monster.flags.isDead;
  delete monster.flags.willZombify;
  monster.flags.isZombie = true;
  if (monster.flags.zombifyActName) {
    await runAbility(monster, "zombify", {
      triggerName: monster.flags.zombifyActName,
    });
  }
  updateBattleIcons(monster);
  await updateMonsterBuffsDisplay(monster);
  await sleep(300);
}

// 昇天
function ascension(monster, ignoreUnAscensionable = false) {
  if (!monster.flags.isZombie) {
    return false;
  }
  if (!ignoreUnAscensionable && monster.flags.isUnAscensionable) {
    displayMiss(monster);
    return false;
  }
  delete monster.flags.isZombie;
  // zombieBuffableのバフの一部を個別に削除  全削除：封印(黄泉・神獣・氷の王国)  個別削除：亡者の怨嗟鏡 死肉の怨嗟 憎悪の怨嗟 // 反撃ののろし 超魔改良 蘇生封じの術 グランドアビス 修羅の闇は残す
  delete monster.buffs.sealed;
  ["slashReflection", "baiki", "paralyzedBreak"].forEach((key) => {
    if (monster.buffs[key]?.zombieBuffable) delete monster.buffs[key];
  });
  monster.flags.isDead = true;
  monster.commandInput = "skipThisTurn";
  updateMonsterBar(monster); // isDead付与後にupdateでbar非表示化
  updateBattleIcons(monster);
  /*
  let wrapper = document.getElementById(target.iconElementId).parentElement;
  const buffContainer = wrapper.querySelector(".buffContainer");
  if (buffContainer) {
    buffContainer.remove();
  }*/
  updateMonsterBuffsDisplay(monster);
  document.getElementById(monster.iconElementId).parentNode.classList.remove("stickOut");
  document.getElementById(monster.iconElementId).parentNode.classList.remove("recede");
  return true;
}

// 継続回復
async function executeContinuousHealing(monster) {
  if (monster.buffs.continuousHealing) {
    await sleep(200);
    applyHeal(monster, monster.buffs.continuousHealing.strength);
    await sleep(200);
  }
}

// ==========================================
// MARK: 波動・みがわり・フィールド
// ==========================================

// keepOnDeath・状態異常フラグ2種・かみは解除不可・(かみは限定解除)は解除しない  別途指定: 非keepOnDeathバフ 力ため 行動早い 無属性無効 会心完全ガード // これは石化でのkeep処理と共通
async function executeWave(monster, isDivine = false, isDamageExisting = false) {
  const keepKeys = ["powerCharge", "manaBoost", "breathCharge", "statusLock", "preemptiveAction", "anchorAction"];
  const newBuffs = {};
  let buffRemoved = false; // バフが削除されたかどうかを追跡するフラグ
  for (const key in monster.buffs) {
    const value = monster.buffs[key];
    // keepOnDeathでも削除するバフ群 竜王杖や極天地のようなunDispellable指定以外は削除
    const deleteKeys = ["counterAttack", "autoRevive", "tabooSeal", "angelMark"];
    if (deleteKeys.includes(key) && !value.unDispellable && (!value.divineDispellable || isDivine)) {
      buffRemoved = true; // バフが削除されたことを記録
      continue;
    }

    if (keepKeys.includes(key) || value.keepOnDeath || value.unDispellable || value.dispellableByRadiantWave || value.unDispellableByRadiantWave || (!isDivine && value.divineDispellable)) {
      newBuffs[key] = value;
    } else {
      buffRemoved = true; // 上記の条件に当てはまらない場合も削除扱い
    }
  }
  monster.buffs = newBuffs;

  if (!buffRemoved && !isDamageExisting) {
    displayMiss(monster); // バフが削除されなかった場合にdisplayMiss関数を呼び出す
  }
  updateCurrentStatus(monster);
  await updateMonsterBuffsDisplay(monster);
}

// 光の波動 dispellableByRadiantWave指定以外を残す
async function executeRadiantWave(monster, skipMissDisplay = false, removeMaso = false, removeSeal = false) {
  const newBuffs = {};
  let debuffRemoved = false; // バフが削除されたかどうかを追跡するフラグ
  for (const key in monster.buffs) {
    const value = monster.buffs[key];
    if (value.dispellableByRadiantWave) {
      debuffRemoved = true;
    } else {
      newBuffs[key] = value;
    }
  }
  monster.buffs = newBuffs;
  // マ素解除判定
  if (removeMaso && monster.buffs.maso && monster.buffs.maso.strength !== 5) {
    delete monster.buffs.maso;
    debuffRemoved = true;
  }
  // 封印解除判定
  if (removeSeal && monster.buffs.sealed) {
    delete monster.buffs.sealed;
    debuffRemoved = true;
  }
  // ひれつによる強制みがわり中の場合、みがわりを解除
  if (monster.flags.isSubstituting && monster.flags.isSubstituting.isBoogie) {
    deleteSubstitute(monster);
  }

  if (!debuffRemoved && !skipMissDisplay) {
    displayMiss(monster);
  }
  updateCurrentStatus(monster);
  await updateMonsterBuffsDisplay(monster);
}

// unDispellableByRadiantWave指定以外を削除
async function removeSpecificDebuffs(monster, deleteKeys) {
  const newBuffs = {};
  let debuffRemoved = false;
  for (const key in monster.buffs) {
    const value = monster.buffs[key];
    if (!value.unDispellableByRadiantWave && deleteKeys.includes(key)) {
      debuffRemoved = true;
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
}

// みがわり系の処理
function applySubstitute(skillUser, skillTarget, isAll = false, isCover = false, isBoogie = false) {
  // 自分がみがわりや仁王・覆う中は発動しない isAllの場合for文内の途中でisSubstitutingが付与されるので、あらかじめここで弾く
  // 仁王立ち後のみがわりは使用者targetともに外れてないとreturn 覆う中の仁王は覆う・覆われ以外に対して仁王付与
  if (skillUser.flags.isSubstituting || skillUser.flags.hasSubstitute) {
    return;
  }
  if (isAll) {
    for (const target of skillUser.allies) {
      processSubstitute(skillUser, target, isAll, isCover, isBoogie);
    }
  } else {
    processSubstitute(skillUser, skillTarget, isAll, isCover, isBoogie);
  }
}

// みがわり系の付与
function processSubstitute(skillUser, skillTarget, isAll, isCover, isBoogie) {
  // processを経ていないので石化判定なども実行
  if (
    skillTarget.flags.isDead ||
    skillTarget.flags.isZombie ||
    skillUser.flags.isDead ||
    skillUser.flags.isZombie ||
    skillUser === skillTarget // 自分自身は仁王立ちの対象にしない
  ) {
    return;
  }
  // みがわり中 またはuser targetいずれかにみがわり封じでmiss
  if (skillTarget.buffs.stoned || skillTarget.buffs.substituteSeal || skillUser.buffs.substituteSeal || skillTarget.flags.isSubstituting || skillTarget.flags.hasSubstitute) {
    displayMiss(skillTarget);
    return;
  }
  // みがわり仁王成功時
  skillTarget.flags.hasSubstitute = {};
  skillTarget.flags.hasSubstitute.targetSlotId = skillUser.slotId;
  // 初回のみ生成
  if (!skillUser.flags.hasOwnProperty("isSubstituting")) {
    skillUser.flags.isSubstituting = {};
    skillUser.flags.isSubstituting.targetSlotId = [];
  }
  // みがわり先をpush
  skillUser.flags.isSubstituting.targetSlotId.push(skillTarget.slotId);
  // 覆う
  if (isCover) {
    skillTarget.flags.hasSubstitute.cover = true;
    skillUser.flags.isSubstituting.cover = true;
  }
  // ブギーフラグ(光の波動解除可能)
  if (isBoogie) {
    skillUser.flags.isSubstituting.isBoogie = true;
    updateMonsterBuffsDisplay(skillTarget); // ブギーも必要
  }
  if (isAll) {
    displayMessage("モンスターたちは", "敵の行動をうけなくなった！");
    updateMonsterBuffsDisplay(skillTarget); // isallのときだけfieldなので必要
  } else {
    displayMessage(`${skillTarget.name}は`, "敵の行動をうけなくなった！");
  }
}

function deleteSubstitute(target) {
  const allMonsters = parties.flat();
  if (target.flags.isSubstituting) {
    // targetがみがわり中の場合 targetがみがわっている相手(hasSubstituteのtargetが死亡者と一致)からみがわり所持を削除 その後targetのみがわり中も削除
    for (const monster of allMonsters) {
      if (monster.flags.hasSubstitute && monster.flags.hasSubstitute.targetSlotId === target.slotId) {
        delete monster.flags.hasSubstitute;
        updateMonsterBuffsDisplay(monster);
      }
    }
    delete target.flags.isSubstituting;
    updateMonsterBuffsDisplay(target);
  }
  if (target.flags.hasSubstitute) {
    // targetがみがわられ中の場合 みがわり中の相手のみがわり先一覧からtargetを削除 もし空になったら完全削除 その後targetのみがわられ中を削除
    const substitutingMonster = getSubstituteTarget(target);
    if (substitutingMonster && substitutingMonster !== target) {
      // その要素のflags.isSubstituting.targetSlotIdの配列内から、target.slotIdと等しい文字列を削除する。
      substitutingMonster.flags.isSubstituting.targetSlotId = substitutingMonster.flags.isSubstituting.targetSlotId.filter((id) => id !== target.slotId);
      // 空になったら削除・みがわり表示更新
      if (substitutingMonster.flags.isSubstituting.targetSlotId.length === 0) {
        delete substitutingMonster.flags.isSubstituting;
        updateMonsterBuffsDisplay(substitutingMonster);
      }
    }
    delete target.flags.hasSubstitute;
    updateMonsterBuffsDisplay(target);
  }
}

/**
 * フィールド効果を展開・変更する
 * @param {string} newFieldKey - 展開するフィールドのキー ("psychoField" | "isReverse" | "isDistorted" | "disableReverse" | "stonedBlock")
 * @param {number|null} customDuration - 持続ターン数
 * @returns {Promise<boolean>} - 展開に成功したかどうか
 */
async function changeField(newFieldKey, customDuration = 1) {
  const fieldDefinitions = {
    psychoField: {
      canApply: () => true, // 常に上書き可能
      message: "フィールド効果が無効化された！",
      onApply: async () => {
        const otherKeys = ["isReverse", "isDistorted", "disableReverse", "stonedBlock"];
        for (const key of otherKeys) {
          delete fieldState[key];
        }
      },
    },
    isReverse: {
      canApply: (fs) => !fs.psychoField && !fs.disableReverse,
      message: "全員の 行動順と素早さが\n逆転した！",
      onApply: null,
    },
    isDistorted: {
      canApply: (fs) => !fs.psychoField,
      message: null,
      onApply: async () => {
        // 属性歪曲時は全モンスターの属性耐性バフ/デバフを解除
        await deleteElementalBuffs();
      },
    },
    disableReverse: {
      canApply: (fs) => !fs.psychoField,
      message: null,
      onApply: async () => {
        // リバース無効展開時、すでにリバース状態であれば解除
        delete fieldState.isReverse;
      },
    },
    stonedBlock: {
      canApply: (fs) => !fs.psychoField,
      message: "アストロンを ふうじられた！",
      onApply: async () => {
        // 全体の石化封じアイコン表示を更新
        for (const party of parties) {
          for (const monster of party) {
            await updateMonsterBuffsDisplay(monster);
          }
        }
      },
    },
  };

  const fieldDef = fieldDefinitions[newFieldKey];
  if (!fieldDef) {
    console.error(`未定義のフィールド効果: ${newFieldKey}`);
    return false;
  }

  // 1. 展開可能条件のチェック
  if (!fieldDef.canApply(fieldState)) {
    return false;
  }

  // 2. メッセージ表示
  if (fieldDef.message) {
    const lines = fieldDef.message.split("\n");
    displayMessage(lines[0], lines[1] || "");
    await sleep(200);
  }

  // 3. 展開・付随処理（既に展開されている場合は長い方を採用）
  const currentDuration = fieldState[newFieldKey];
  fieldState[newFieldKey] = currentDuration != null ? Math.max(currentDuration, customDuration) : customDuration;

  if (fieldDef.onApply) {
    await fieldDef.onApply();
  }

  adjustFieldStateDisplay();
  return true;
}

// ==========================================
// MARK: バフ操作
// ==========================================

// 属性関連バフの自動生成
// 1. 重ねがけ属性耐性バフ
const elementResistanceBuffs = Object.fromEntries(
  ELEMENTS.map(({ id, name }) => [
    `${id}Resistance`,
    {
      name: `${name}耐性`,
      resistanceElement: id,
      isStackable: true,
      min: -3,
      max: 3,
      durationPolicy: "turnBased",
    },
  ]),
);

// 2. ブレイク深化バフ
const elementBreakBoostBuffs = Object.fromEntries(
  ELEMENTS.map(({ id }) => [
    `${id}BreakBoost`,
    {
      isBreakBoost: true,
      strength: 1,
      maxStrength: 5,
      divineDispellable: true,
      getMessage: (target) => ({
        start: `${target.name}の`,
        message: "ブレイク状態が強化された！",
      }),
    },
  ]),
);

// 3. ブレイク付与バフ
const elementBreakBuffs = Object.fromEntries(
  ELEMENTS.map(({ id, name }) => [
    `${id}Break`,
    {
      getMessage: (target, data) => ({
        start: `${target.name}は ${name}耐性を`,
        message: `${data.strength}ランク下げて 攻撃する状態になった！`,
      }),
    },
  ]),
);

// 4. 大弱点・超弱点
const elementSpecialBreakBuffs = Object.fromEntries(
  ELEMENTS.flatMap(({ id }) => [
    [`${id}UltraBreak`, {}],
    [`${id}SuperBreak`, {}],
  ]),
);

/**
 * バフマスタ定義
 */
const BUFF_MASTER = {
  // ==========================================
  // 1. 重ねがけステータス・属性耐性バフ (isStackable)
  // ==========================================
  baiki: {
    name: "攻撃力",
    isStackable: true,
    min: -2,
    max: 2,
    durationTable: { 16: 3, 48: 4, 78: 5, 100: 6 },
    durationPolicy: "turnBased",
  },
  defUp: {
    name: "防御力",
    isStackable: true,
    min: -2,
    max: 2,
    durationTable: { 63: 3, 88: 4, 98: 5, 100: 6 },
    durationPolicy: "turnBased",
  },
  spdUp: {
    name: "素早さ",
    isStackable: true,
    min: -2,
    max: 2,
    durationTable: { 63: 3, 88: 4, 98: 5, 100: 6 },
    durationPolicy: "turnBased",
  },
  intUp: {
    name: "賢さ",
    isStackable: true,
    min: -2,
    max: 2,
    durationTable: { 63: 3, 88: 4, 98: 5, 100: 6 },
    durationPolicy: "turnBased",
  },
  spellBarrier: {
    name: "呪文に対する防御力",
    isStackable: true,
    min: -2,
    max: 2,
    durationTable: { 69: 4, 94: 5, 99: 6, 100: 7 },
    durationPolicy: "turnBased",
  },
  slashBarrier: {
    name: "斬撃に対する防御力",
    isStackable: true,
    min: -2,
    max: 2,
    durationTable: { 69: 4, 94: 5, 99: 6, 100: 7 },
    durationPolicy: "turnBased",
  },
  martialBarrier: {
    name: "体技に対する防御力",
    isStackable: true,
    min: -2,
    max: 2,
    durationTable: { 69: 4, 94: 5, 99: 6, 100: 7 },
    durationPolicy: "turnBased",
  },
  breathBarrier: {
    name: "息に対する防御力",
    isStackable: true,
    min: -2,
    max: 2,
    durationTable: { 63: 4, 93: 5, 99: 6, 100: 7 },
    durationPolicy: "turnBased",
  },
  ...elementResistanceBuffs,
  zakiResistance: {
    name: "ザキ耐性",
    resistanceElement: "zaki",
    isStackable: true,
    min: -3,
    max: 1,
    durationPolicy: "turnBased",
  },

  // ==========================================
  // 2. 系統バフ (isFamilyBuff)
  // ==========================================
  goragoAtk: {
    isFamilyBuff: true,
    targetRace: "魔獣",
    targetStat: "atk",
    strength: 0.15,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "攻撃力が あがった！",
    }),
  },
  goragoSpd: {
    isFamilyBuff: true,
    targetRace: "魔獣",
    targetStat: "spd",
    strength: 0.15,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "素早さが あがった！",
    }),
  },
  heavenlyBreath: {
    isFamilyBuff: true,
    targetStat: "def", // 全系統対象のため targetRace は未指定
    strength: -0.2,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "防御力が さがった！",
    }),
  },
  shamuAtk: {
    isFamilyBuff: true,
    targetRace: "???",
    targetStat: "atk",
    strength: 0.2,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "攻撃力が あがった！",
    }),
  },
  shamuDef: {
    isFamilyBuff: true,
    targetRace: "???",
    targetStat: "def",
    strength: 0.2,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "防御力が あがった！",
    }),
  },
  shamuSpd: {
    isFamilyBuff: true,
    targetRace: "???",
    targetStat: "spd",
    strength: 0.2,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "素早さが あがった！",
    }),
  },
  shamuInt: {
    isFamilyBuff: true,
    targetRace: "???",
    targetStat: "int",
    strength: 0.2,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "賢さが あがった！",
    }),
  },
  goddessDefUp: {
    isFamilyBuff: true,
    targetRace: "スライム",
    targetStat: "def",
    strength: 0.4,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "防御力が あがった！",
    }),
  },
  poseidonDefUp: {
    isFamilyBuff: true,
    targetRace: "自然",
    targetStat: "def",
    strength: 0.2,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "防御力が あがった！",
    }),
  },
  castleDefUp: {
    isFamilyBuff: true,
    targetRace: "物質",
    targetStat: "def",
    strength: 0.3,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "防御力が あがった！",
    }),
  },
  matterBuffAtk: {
    isFamilyBuff: true,
    targetRace: "物質",
    targetStat: "atk",
    strength: 0.2,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "攻撃力が あがった！",
    }),
  },
  matterBuffSpd: {
    isFamilyBuff: true,
    targetRace: "物質",
    targetStat: "spd",
    strength: 0.2,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "素早さが あがった！",
    }),
  },
  iburuSpdUp: {
    isFamilyBuff: true,
    targetRace: "悪魔",
    targetStat: "spd",
    strength: 0.1,
    duration: 4,
    divineDispellable: true,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "素早さが あがった！",
    }),
  },

  // ==========================================
  // 3. 内部バフ (internalBuffs)
  // ==========================================
  internalAtkUp: {
    targetStat: "atk",
    getMessage: (target, data) => ({
      start: `${target.name}の`,
      message: `攻撃力が ${data.strength + 1}倍になった！`,
    }),
  },
  internalDefUp: {
    targetStat: "def",
    getMessage: (target, data) => ({
      start: `${target.name}の`,
      message: `防御力が ${data.strength + 1}倍になった！`,
    }),
  },
  internalSpdUp: {
    targetStat: "spd",
  },
  tabooSeal: {
    targetRace: "悪魔",
    targetStat: "spd",
    strength: -0.5,
  },
  internalIntUp: {
    targetStat: "int",
    getMessage: (target, data) => ({
      start: `${target.name}の`,
      message: `賢さが ${data.strength + 1}倍になった！`,
    }),
  },

  // ==========================================
  // 4. 状態異常系バフ (isAbnormality)
  // ==========================================
  spellSeal: {
    isAbnormality: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "mindAndSealBarrier"],
    durationTable: { 41: 4, 78: 5, 97: 6, 100: 7 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "呪文を ふうじられた！",
    }),
  },
  breathSeal: {
    isAbnormality: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "mindAndSealBarrier"],
    durationTable: { 41: 4, 78: 5, 97: 6, 100: 7 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "息を ふうじられた！",
    }),
  },
  slashSeal: {
    isAbnormality: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "mindAndSealBarrier"],
    durationTable: { 41: 4, 78: 5, 97: 6, 100: 7 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "斬撃を ふうじられた！",
    }),
  },
  martialSeal: {
    isAbnormality: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "mindAndSealBarrier"],
    durationTable: { 41: 4, 78: 5, 97: 6, 100: 7 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "体技を ふうじられた！",
    }),
  },
  fear: {
    isAbnormality: true,
    removesSubstitute: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "mindAndSealBarrier", "mindBarrier", "fear", "tempted", "sealed", "confused", "paralyzed", "asleep"],
    duration: 2,
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "動きを ふうじられた！",
    }),
  },
  tempted: {
    isAbnormality: true,
    removesSubstitute: true,
    removesGuard: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "mindAndSealBarrier", "mindBarrier", "fear", "tempted", "sealed", "confused", "paralyzed", "asleep"],
    removesBuffs: ["defUp", "heavenlyBreath", "goddessDefUp", "poseidonDefUp", "castleDefUp", "shamuDef"],
    duration: 2,
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "防御力がさがり 動けなくなった！",
    }),
  },
  sealed: {
    isAbnormality: true,
    removesSubstitute: true,
    blockedByBuffs: ["sealBarrier", "tempted", "sealed", "confused", "paralyzed", "asleep"],
    removesBuffs: ["fear", "ramiaElementalGuardSuppression"],
    duration: 2,
    durationPolicy: "actionBased",
    unDispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "動きを ふうじられた！",
    }),
  },
  confused: {
    isAbnormality: true,
    removesSubstitute: true,
    removesGuard: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "confusionBarrier", "asleep", "paralyzed"],
    removesBuffs: ["fear", "tempted", "sealed"],
    durationTable: { 55: 2, 87: 3, 99: 4, 100: 5 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "あたまは こんらんした！",
    }),
  },
  paralyzed: {
    isAbnormality: true,
    removesSubstitute: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "paralyzeBarrier", "asleep", "confused"],
    removesBuffs: ["fear", "tempted", "sealed"],
    durationTable: { 55: 2, 87: 3, 99: 4, 100: 5 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "しびれて動けなくなった！",
    }),
  },
  asleep: {
    isAbnormality: true,
    removesSubstitute: true,
    removesGuard: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier", "sleepBarrier", "paralyzed", "confused"],
    removesBuffs: ["fear", "tempted", "sealed"],
    durationTable: { 68: 2, 88: 3, 97: 4, 100: 5 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "ふかい ねむりにおちた！",
    }),
  },
  stoned: {
    removesSubstitute: true,
    removesGuard: true,
    blockedByBuffs: ["stoneBarrier"],
    removesBuffs: ["powerCharge", "manaBoost", "counterAttack", "sealed", "poisoned"],
    durationPolicy: "roundLimited",
    unDispellableByRadiantWave: true,
    getMessage: (target, data) => {
      if (target.commandInput === "アストロンゼロ") {
        return { start: `${target.name}は`, message: "敵の攻撃をうけなくなった！" };
      }
      if (!data?.isGolden) {
        return { start: "モンスターたちは", message: "敵の攻撃をうけなくなった！" };
      }
      return { start: `${target.name}の身体が`, message: "金のかたまりになった！" };
    },
  },
  poisoned: {
    isAbnormality: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier"],
    durationTable: { 41: 4, 78: 5, 97: 6, 100: 7 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "どくにおかされた！",
    }),
  },
  dazzle: {
    isAbnormality: true,
    blockedByBuffs: ["demonKingBarrier", "sacredBarrier"],
    durationTable: { 16: 3, 49: 4, 83: 5, 100: 6 },
    durationPolicy: "actionBased",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "まぼろしに つつまれた！",
    }),
  },
  reviveBlock: {
    blockedByBuffs: ["reviveBlockBarrier"],
    keepOnDeath: true,
    durationPolicy: "roundLimited",
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "蘇生を ふうじられた！",
    }),
  },

  // ==========================================
  // 5. 重ねがけするバフ
  // ==========================================
  ...elementBreakBoostBuffs,
  aiExtraAttacks: {
    strength: 1,
    maxStrength: 2,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "AI行動の回数が ふえた！",
    }),
  },
  kiganLevel: {
    strength: 1,
    maxStrength: 3,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "鬼眼レベルが あがった！",
    }),
  },
  worldBuff: {
    strength: 0.05,
    maxStrength: 0.15,
    blockedByBuffs: ["darkBuff"],
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "与えるダメージが 上がった！",
    }),
  },
  maso: {
    keepOnDeath: true,
    maxDepth: 5,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "マ素深度があがった！",
    }),
  },

  // ==========================================
  // 6. 反射系バフ (isReflection)
  // ==========================================
  spellReflection: { isReflection: true, isKanta: true },
  slashReflection: { isReflection: true },
  martialReflection: { isReflection: true },
  breathReflection: { isReflection: true },
  danceReflection: { isReflection: true },
  ritualReflection: { isReflection: true },

  // ==========================================
  // 7. 光の波動解除可能バフ (dispellableByRadiantWave)
  // ==========================================
  dotDamage: { dispellableByRadiantWave: true },
  dotMPDamage: { dispellableByRadiantWave: true },
  HPabsorption: {
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "HPを 吸収されるようになった！",
    }),
  },
  MPabsorption: {
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "MPを 吸収されるようになった！",
    }),
  },
  healBlock: {
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "HPとMPが回復しなくなった！",
    }),
  },
  manaReduction: {
    dispellableByRadiantWave: true,
    blockedByBuffs: ["manaBoost"],
  },
  powerWeaken: {
    dispellableByRadiantWave: true,
    blockedByBuffs: ["powerCharge"],
  },
  murakumo: { dispellableByRadiantWave: true },
  zombifyBlock: {
    dispellableByRadiantWave: true,
    durationPolicy: "roundLimited",
    duration: 1,
  },
  crimsonMist: {
    dispellableByRadiantWave: true,
    removesBuffs: ["protection"],
  },
  countDown: {
    dispellableByRadiantWave: true,
    blockedByBuffs: ["countDown"],
    getMessage: () => ({
      start: "死のカウントダウンが",
      message: "はじまった！",
    }),
  },
  elementalRetributionMark: {
    dispellableByRadiantWave: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "刻印状態になった！",
    }),
  },

  // ==========================================
  // 8. 特殊持続時間 / デクリメント設定 / 付与メッセージ持ちバフ
  // ==========================================
  powerCharge: {
    duration: 2,
    durationPolicy: "actionBased",
    removesBuffs: ["powerWeaken"],
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "ちからをためている！",
    }),
  },
  manaBoost: {
    duration: 2,
    durationPolicy: "actionBased",
    removesBuffs: ["manaReduction"],
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "魔力をためている！",
    }),
  },
  breathCharge: {
    duration: 2,
    durationPolicy: "actionBased",
    getMessage: (target, data) => ({
      start: `${target.name}は`,
      message: `息ダメージが${data.strength}倍になった！`,
    }),
  },
  preemptiveAction: {
    duration: 1,
    durationPolicy: "roundLimited",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "こうどうが はやくなった！",
    }),
  },
  anchorAction: {
    duration: 1,
    durationPolicy: "roundLimited",
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "こうどうが おそくなった！",
    }),
  },
  dodgeBuff: {
    duration: 1,
    durationPolicy: "roundLimited",
    getMessage: (target, data) => ({
      start: `${target.name}の`,
      message: data.strength === 1 ? "回避率が最大になった！" : "回避率が あがった！",
    }),
  },
  nonElementalResistance: {
    unDispellable: true,
    duration: 3,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "無属性攻撃を受けなくなった！",
    }),
  },
  demonKingBarrier: {
    duration: 3,
    durationPolicy: "actionBased",
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "あらゆる状態異常が効かなくなった！",
    }),
  },
  mindAndSealBarrier: {
    removesBuffs: ["spellSeal", "breathSeal", "slashSeal", "martialSeal", "fear", "tempted"],
  },
  damageLimit: {
    durationPolicy: "roundLimited",
    getMessage: (target, data) => ({
      start: `${target.name}は`,
      message: `被ダメージ上限値${data.strength}の状態になった！`,
    }),
  },
  autoRevive: {
    keepOnDeath: true,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "自動で復活する状態になった！",
    }),
  },
  ...elementBreakBuffs,
  allElementalBreak: {
    getMessage: (target, data) => ({
      start: `${target.name}は 属性耐性を`,
      message: `${data.strength}ランク下げて 攻撃する状態になった！`,
    }),
  },
  fireGuard: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "メラ系の受けるダメージが減った！",
    }),
  },
  sacredBarrier: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "あらゆる状態異常が効かなくなった！",
    }),
  },
  mindBarrier: {
    getMessage: () => ({
      start: "行動停止系の効果が 効かなくなった！",
      message: "",
    }),
  },
  sleepBarrier: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "ねむりの効果が 効かなくなった！",
    }),
  },
  confusionBarrier: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "こんらんの効果が 効かなくなった！",
    }),
  },
  paralyzeBarrier: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "マヒの効果が 効かなくなった！",
    }),
  },
  stoneBarrier: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "アストロンの効果が 効かなくなった！",
    }),
  },
  protection: {
    removesBuffs: ["crimsonMist"],
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "受けるダメージが減少した！",
    }),
  },
  poseidonProtection: {
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "受けるダメージが減少した！",
    }),
  },
  continuousHealing: {
    durationPolicy: "roundLimited",
    duration: 3,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "HPが 回復する状態になった！",
    }),
  },
  controlOfRapu: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "暗黒神の支配状態になった",
    }),
  },
  spellEvasion: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "呪文攻撃を うけなくなった！",
    }),
  },
  slashEvasion: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "斬撃攻撃を うけなくなった！",
    }),
  },
  martialEvasion: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "体技攻撃を うけなくなった！",
    }),
  },
  breathEvasion: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "息攻撃を うけなくなった！",
    }),
  },
  danceEvasion: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "踊り攻撃を うけなくなった！",
    }),
  },
  iceDomain: {
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "ヒャド系のダメージが あがった！",
    }),
  },
  thunderDomain: {
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "ギラ系のダメージが あがった！",
    }),
  },
  darkDomain: {
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "ドルマ系のダメージが あがった！",
    }),
  },
  fireDomain: {
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "メラ系のダメージが あがった！",
    }),
  },
  speedBasedAttack: {
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "通常攻撃が 素早さ依存になった！",
    }),
  },
  aiPursuitCommand: {
    unDispellable: true,
    durationPolicy: "roundLimited",
    duration: 2,
    getMessage: (target) => ({
      start: `${target.name}は 次の`,
      message: "AI行動で とくぎを使うようになった！",
    }),
  },
  counterAttack: {
    durationPolicy: "roundLimited",
    duration: 1,
    getMessage: (target) => ({
      start: `${target.name}は`,
      message: "攻撃に対して 反撃する状態になった！",
    }),
  },
  prismVeil: {
    getMessage: (target) => ({
      start: `${target.name}の`,
      message: "全属性耐性が あがった！",
    }),
  },
  hellClouderDebuff: {
    getMessage: (target) => ({
      start: `${target.name}は HPが少ないほど`,
      message: "与えるダメージがさがる状態になった！",
    }),
  },

  // ==========================================
  // 9. その他のTypedef定義バフ
  // ==========================================
  statusLock: {},
  specialHealBlock: {},
  substituteSeal: {},
  poisonDepth: {},
  traumaTrap: {},
  continuousMPHealing: {},
  reviveBlockBarrier: {},
  criticalGuard: {},
  alwaysCrit: {},
  skillEvasion: {},
  boogieCurse: {},
  boogieCurseSubstituting: {},
  willSubstitute: {},
  deathRoulette: {},
  abanPreemptive: {},
  angelMark: {},
  deathAbility: {},
  soshidenBarrier: {},
  shinriReduction: {},
  breathEnhancement: {},
  healEnhancement: {},
  pharaohPower: {},
  dreamBuff: {},
  tagTransformation: {},
  ...elementSpecialBreakBuffs,
  elementalShield: {},
  makaiBoost: {},
  allElementalBarrier: {},
  asleepBreakBoost: {},
  mpCostMultiplier: {},
  allElementalBoost: {},
  darkBuff: {},
  confusedBreak: {},
  asleepBreak: {},
  paralyzedBreak: {},
  poisonedBreak: {},
  choRyuouLevel: {},
  vearnBarrier: {},
  metal: {},
  isUnbreakable: {},
};

// バフ付与処理
/**
 * @param {AppliedEffect} newBuff
 */
function applyBuff(buffTarget, newBuff, skillUser = null, isReflection = false, skipMessage = false, isDamageExisting = false) {
  if (buffTarget.flags.isDead) {
    return;
  }
  // バフを一回でも付与したかどうか追跡
  let hasAppliedBuff = false;

  for (const buffName in newBuff) {
    // マスタと引数で渡されたバフデータを合体（引数の指定を優先）
    const masterData = BUFF_MASTER[buffName] || {};
    const buffData = { ...masterData, ...newBuff[buffName] };
    const currentBuff = buffTarget.buffs[buffName];

    // 引数で指定された値でマスタのプロパティを打ち消す
    if (newBuff[buffName]?.dispellableByRadiantWave) {
      delete buffData.unDispellableByRadiantWave;
    } else if (buffData.unDispellableByRadiantWave) {
      delete buffData.dispellableByRadiantWave;
    }
    if (newBuff[buffName]?.unDispellable) {
      delete buffData.divineDispellable;
    } else if (buffData.divineDispellable) {
      delete buffData.unDispellable;
    }

    // 引数に keepOnDeath が指定されている場合、マスタ由来の持続時間・減少設定を無効化
    if (newBuff[buffName].keepOnDeath && !newBuff[buffName].hasOwnProperty("duration")) {
      delete buffData.duration;
      delete buffData.durationTable;
      delete buffData.durationPolicy;
    }

    // ミス表示をしないフラグがひとつでもある場合、バフ付与扱いに設定
    if (buffData.noMissDisplay) {
      hasAppliedBuff = true;
    }
    // 系統限定の指定 (targetRace が未定義の場合は全系統に付与可能)
    if (buffData.targetRace && !buffTarget.race.includes(buffData.targetRace)) {
      continue;
    }

    // バフ非上書き条件の処理
    // 石化には重ねがけ以外付与しない
    if (buffTarget.buffs.stoned && buffName !== "stoned") {
      continue;
    }
    // 亡者の場合 執念バフ許可フラグがないものは付与しない
    if (buffTarget.flags.isZombie && !buffData.zombieBuffable) {
      continue;
    }
    // statusLock が存在する場合は stackableBuffs と familyBuffs を付与しない (上位は例外)
    if (buffTarget.buffs.statusLock && (buffData.isStackable || buffData.isFamilyBuff) && !buffData.keepOnDeath && !buffData.unDispellable) {
      continue;
    }
    // 石化封じ
    if (buffName === "stoned" && fieldState.stonedBlock) {
      continue;
    }
    // 既存バフによる競合・付与不可判定
    if (buffData.blockedByBuffs && buffData.blockedByBuffs.some((blockedKey) => buffTarget.buffs[blockedKey])) {
      continue;
    }

    // 既存の同種バフとの競合処理
    if (currentBuff) {
      // 既存が unDispellableByRadiantWave かつ新規が dispellableByRadiantWave の場合は上書きしない
      if (currentBuff.unDispellableByRadiantWave && buffData.dispellableByRadiantWave) {
        continue;
      }
      // 優先度順位付け (keepOnDeath > unDispellable > divineDispellable > else)
      // 例外：protectionはstrength依存であり、既存のdivineDispellableをelse（天界など）で上書き可能であるため、strengthが同値かつ既存バフが優位である場合のみ付与を阻む
      if (buffName === "protection") {
        if (currentBuff.strength === buffData.strength && currentBuff.divineDispellable && !buffData.divineDispellable) {
          continue;
        }
      } else {
        function getBuffPriority(buff) {
          if (buffName !== "autoRevive" && buff.keepOnDeath) return 3;
          if (buff.unDispellable) return 2;
          if (buff.divineDispellable) return 1;
          return 0;
        }
        if (getBuffPriority(currentBuff) > getBuffPriority(buffData)) {
          continue;
        }
      }
      // 猛毒には軽度毒を付与しない
      if (buffName === "poisoned" && !currentBuff.isLight && buffData.isLight) {
        continue;
      }
      // 禁忌のかくせいをその他継続ダメージで上書きしない（禁忌以外はブラッドラッシュ等割合が高いもの含め後から付与されたもので上書き）
      if (buffName === "dotDamage" && currentBuff.isTabooAwakening && !buffData.isTabooAwakening) {
        continue;
      }
      // 不屈・とうこん競合
      // ラススタ 使用済みラススタ 砕けラススタ(toukon) 不屈 使用済み不屈 砕け不屈(toukon) とうこん 使用済みとうこん
      // 既存のバフがある場合: とうこんは何も上書きしない(brokenは上書きするかもしれないが無視) 不屈はとうこん(broken含)のみ上書き 不屈・ラススタの新品/使用済みは上書きしない
      if (buffName === "isUnbreakable" && (buffData.isToukon || (buffData.left === 1 && !currentBuff.isToukon))) {
        continue;
      }
    }

    // 特殊個別競合処理 (protection vs crimsonMist) ref: 意外と忘れる！ダレトク情報まとめvol.1～クリムゾンミスト編～
    function isSuperiorProtection(protectionBuff) {
      if (protectionBuff.crimsonMistTarget) return false;
      return protectionBuff.keepOnDeath || protectionBuff.unDispellable || protectionBuff.divineDispellable || protectionBuff.noCrimsonMist || protectionBuff.strength > 0.5;
    }
    if (buffName === "crimsonMist" && buffTarget.buffs.protection && isSuperiorProtection(buffTarget.buffs.protection)) {
      continue;
    }
    if (buffName === "protection" && buffTarget.buffs.crimsonMist && !isSuperiorProtection(buffData)) {
      continue;
    }

    // buffData 内の probability 取得・削除
    const probability = buffData.probability ?? (buffName === "maso" ? 1 : 10);
    delete buffData.probability;

    // 同系統ボーナス
    let sameRaceCount = 1;
    if (buffData.sameRaceSuccessBonus) {
      sameRaceCount = isReflection ? countSameRaceMonsters(buffTarget, buffData.sameRaceSuccessBonus) : skillUser ? countSameRaceMonsters(skillUser, buffData.sameRaceSuccessBonus) : 1;
    }

    // 耐性倍率の算出
    let resistanceMultiplier = 1;
    if (buffData.resistanceElement && buffData.strength < 0) {
      // 耐性ダウンバフ：無効以上には付与しない
      const resistance = calculateResistance(null, buffData.resistanceElement, buffTarget, fieldState.isDistorted, null);
      if (resistance <= 0) {
        continue;
      }
      resistanceMultiplier = resistance;
    } else if (buffData.isAbnormality) {
      // 状態異常
      // 氷の王国・フロスペ・氷縛等属性処理
      if (buffData.element) {
        resistanceMultiplier = calculateResistance(skillUser, buffData.element, buffTarget, fieldState.isDistorted, null);
        if (buffName === "sealed" && resistanceMultiplier < 0.6) {
          // 氷の王国のみ、使い手込でも半減以上は確定失敗
          resistanceMultiplier = -1;
        }
      } else {
        // 氷の王国以外の状態異常系の耐性処理については、反射有無で分岐
        // 反射時は使用者とtargetが逆転しているため元に戻し、元々の使用者（使い手バフ）およびtargetの耐性で判定
        // このため追加効果の反射時は、processHit内で全ての場合で予測ではなくカンタ系のように、完全に反転させてapplyBuffに渡す (skillUserForAppliedEffectを使用)
        // 予測のとき、自分で自分に打つので反射者の情報が欠落してしまい、反転耐性計算ができなくなるのを防止
        if (isReflection) {
          resistanceMultiplier = calculateResistance(buffTarget, buffName, skillUser);
        } else {
          resistanceMultiplier = calculateResistance(skillUser, buffName, buffTarget);
        }
      }
    } else if (buffName === "maso" && currentBuff && !buffData.strength) {
      // マソ深度上昇（新規付与でなくかつstrengthが指定されていない、確率判定をする場合）
      resistanceMultiplier = { 1: 0.8, 2: 0.6, 3: 0.4, 4: 0, 5: 0 }[currentBuff.strength] ?? 0;
    }
    if (Math.random() > probability * resistanceMultiplier * sameRaceCount) {
      continue;
    }

    // randomStrengths が存在する場合の重み付き抽選
    if (Array.isArray(buffData.randomStrengths) && buffData.randomStrengths.length > 0) {
      const totalProbability = buffData.randomStrengths.reduce((sum, item) => sum + (item.probability ?? 0), 0);
      if (totalProbability > 0) {
        const rand = Math.random() * totalProbability;
        let cumulativeProbability = 0;
        for (const candidate of buffData.randomStrengths) {
          cumulativeProbability += candidate.probability ?? 0;
          if (rand < cumulativeProbability) {
            buffData.strength = candidate.value;
            break;
          }
        }
      }
      delete buffData.randomStrengths;
    }

    // strength計算・比較
    let newStrength;
    if (!currentBuff) {
      // マソ（初回付与時は確定付与）
      if (buffName === "maso") {
        newStrength = Math.min(buffData.strength || 1, buffData.maxDepth);
      }
    } else if (buffData.isStackable && !buffData.keepOnDeath && !buffData.unDispellable) {
      // 重ねがけ可能バフ（永続タイプは重ねがけせず上書き）
      newStrength = Math.max(buffData.min, Math.min(currentBuff.strength + buffData.strength, buffData.max));
      if (newStrength === 0) {
        // 注意：付与には成功しているがcontinue
        delete buffTarget.buffs[buffName];
        hasAppliedBuff = true;
        continue;
      }
    } else if (buffName === "maso") {
      newStrength = Math.min(currentBuff.strength + (buffData.strength || 1), buffData.maxDepth);
    } else if (buffData.isBreakBoost || ["aiExtraAttacks", "kiganLevel", "worldBuff"].includes(buffName)) {
      newStrength = Math.min(currentBuff.strength + buffData.strength, buffData.maxStrength);
    } else if (!buffData.isStackable) {
      // 重ねがけ不可バフ
      // 既存のstrengthを下回る場合付与しない（strength同値の場合は上書き付与）
      if (currentBuff.strength && buffData.strength && currentBuff.strength > buffData.strength) {
        continue;
      }
    }
    buffTarget.buffs[buffName] = newStrength !== undefined ? { ...buffData, strength: newStrength } : { ...buffData };

    // 付与成功時の処理
    // statusLock 付与時、既存の stackableBuffs と familyBuffs を削除
    if (buffName === "statusLock") {
      for (const existingName of Object.keys(buffTarget.buffs)) {
        const exMaster = BUFF_MASTER[existingName] || {};
        if ((exMaster.isStackable || exMaster.isFamilyBuff) && !buffTarget.buffs[existingName].keepOnDeath && !buffTarget.buffs[existingName].unDispellable) {
          delete buffTarget.buffs[existingName];
        }
      }
    }

    // マスタで定義された上書き・削除バフの適用 (removesBuffs) unDispellableByRadiantWaveであっても削除する（封印・毒など）
    if (buffData.removesBuffs) {
      for (const removeKey of buffData.removesBuffs) {
        const targetBuff = buffTarget.buffs[removeKey];
        if (targetBuff && !targetBuff.keepOnDeath) {
          delete buffTarget.buffs[removeKey];
        }
      }
    }

    // ぼうぎょ解除 (removesGuard)
    if (buffData.removesGuard && buffTarget.flags.guard) {
      delete buffTarget.flags.guard;
    }

    // 状態異常付与時の解除
    if (buffData.removesSubstitute) {
      // みがわり解除 みがわられは解除しない
      if (buffData.removesSubstitute && buffTarget.flags.isSubstituting && !buffTarget.flags.isSubstituting.cover) {
        deleteSubstitute(buffTarget);
      }
      // 反撃状態解除 極天地は行動停止でも解除されるが、冥王の構えやリベンジアーツは混乱のみで解除される可能性がある
      if (buffTarget.buffs.counterAttack) {
        delete buffTarget.buffs.counterAttack;
      }
      // 予測系を解除
      for (const reflection of Object.keys(buffTarget.buffs)) {
        const refMaster = BUFF_MASTER[reflection] || {};
        if (
          refMaster.isReflection &&
          !buffTarget.buffs[reflection].keepOnDeath &&
          buffTarget.buffs[reflection].dispellableByAbnormality &&
          !(buffTarget.buffs[reflection].dispellableBySpecificAbnormality && (buffName === "fear" || buffName === "tempted" || buffName === "sealed"))
        ) {
          delete buffTarget.buffs[reflection];
        }
      }
    }

    // 石化処理
    if (buffName === "stoned") {
      const buffNames = Object.keys(buffTarget.buffs);
      // いてはとは異なり、禁忌および天使のしるしは保持 会心ガードは保持
      const keepKeys = ["tabooSeal", "angelMark", "statusLock", "preemptiveAction", "anchorAction", "criticalGuard"];
      for (const existingBuffName of buffNames) {
        const existingBuff = buffTarget.buffs[existingBuffName];
        const exMaster = BUFF_MASTER[existingBuffName] || {};
        if (
          !(
            keepKeys.includes(existingBuffName) ||
            exMaster.isStackable ||
            existingBuff.keepOnDeath ||
            existingBuff.unDispellableByRadiantWave ||
            existingBuff.unDispellable ||
            existingBuff.divineDispellable ||
            existingBuffName === "stoned"
          )
        ) {
          delete buffTarget.buffs[existingBuffName];
        }
        if (buffData.isGolden) {
          if (exMaster.isStackable || exMaster.isFamilyBuff) {
            delete buffTarget.buffs[existingBuffName];
          }
          if (existingBuffName === "damageLimit" && !existingBuff.keepOnDeath) {
            delete buffTarget.buffs.damageLimit;
          }
        }
      }
      // 竜王杖以外のautoRevive, reviveBlock(keepOnDeathだが), counterAttack, sealed, 上位毒は問答無用で削除
      if (buffTarget.buffs.autoRevive && !buffTarget.buffs.autoRevive.unDispellable) {
        delete buffTarget.buffs.autoRevive;
      }
      // 蘇生封じは一般のもののみ解除
      if (buffTarget.buffs.reviveBlock && !buffTarget.buffs.reviveBlock.unDispellableByRadiantWave) {
        delete buffTarget.buffs.reviveBlock;
      }
      // みがわり・みがわられともに覆いかくすであろうと解除
      deleteSubstitute(buffTarget);
    }

    // 防壁魔王バリア付与時の状態異常解除
    if (buffName === "sacredBarrier" || buffName === "demonKingBarrier") {
      executeRadiantWave(buffTarget, true);
    }

    // 既存が軽度毒で新規も軽度毒の場合、猛毒化
    if (buffName === "poisoned" && currentBuff && currentBuff.isLight && buffData.isLight) {
      delete buffTarget.buffs.poisoned.isLight;
    }

    // HP/MP吸収先の指定  反射時はbuffTarget本人を吸収者として、自分自身にダメージ後、自身を回復する
    if ((buffName === "HPabsorption" || buffName === "MPabsorption") && skillUser) {
      buffTarget.buffs[buffName].absorber = isReflection ? buffTarget : skillUser;
    }

    // 付与成功時処理: durationTable から抽選
    if (buffData.durationTable && !buffData.hasOwnProperty("duration") && !buffData.hasOwnProperty("keepOnDeath")) {
      const randomValue = Math.random() * 100;
      for (const threshold in buffData.durationTable) {
        if (randomValue < threshold) {
          buffTarget.buffs[buffName].duration = buffData.durationTable[threshold];
          break;
        }
      }
    }
    delete buffTarget.buffs[buffName].durationTable;

    // デクリメントタイプを決定
    const validPolicies = ["turnBased", "roundLimited", "afterAction"];
    if (buffTarget.buffs[buffName].hasOwnProperty("duration") && !validPolicies.includes(buffTarget.buffs[buffName].durationPolicy)) {
      buffTarget.buffs[buffName].durationPolicy = "actionBased";
    }

    // 反射エフェクト
    if (buffData.isReflection && !buffTarget.buffs[buffName].skipReflectionEffect) {
      addMirrorEffect(buffTarget.iconElementId);
    }

    if (!skipMessage) {
      displayBuffMessage(buffTarget, buffName, buffData);
    }
    hasAppliedBuff = true;
  }

  updateCurrentStatus(buffTarget);
  updateMonsterBuffsDisplay(buffTarget);
  if (!hasAppliedBuff && !isDamageExisting) {
    displayMiss(buffTarget);
  }
}

// buffの直接挿入 死亡や石化相手でも強制的に追加後、updateする propertyの自動補完がないので注意
function insertBuff(buffTarget, newBuff) {
  buffTarget.buffs = { ...buffTarget.buffs, ...structuredClone(newBuff) };
  updateMonsterBuffsDisplay(buffTarget);
}

function insertAll(newBuff) {
  for (const party of parties) {
    for (const monster of party) {
      insertBuff(monster, newBuff);
    }
  }
}

async function cleanupMonsterBuffs(monster, timing = "beforeAction") {
  // roundLimited: ラウンド開始時削除 ラウンド経過デクリメント e.g. 蘇生封じ、行動早い、石化、天界/大樹、予測系
  // turnBased: 行動前削除 ラウンド経過デクリメント e.g. isStackable、スキルターン系
  // actionBased: 行動前削除 行動前デクリメント e.g. 無属性無効、状態異常、力ため、50%バリア、全属性ブレイク、world体技反射
  // afterAction: 行動後発動特性の直後に削除 行動後デクリメント e.g. 孤高の獣のちからため
  // ラウンド経過デクリメントは、行動前/後いずれで付与されても同一ターンに切れる
  let isRemoved = false;
  for (const [buffName, buff] of Object.entries(monster.buffs)) {
    // 1. 持続時間のデクリメント
    const shouldDecrease =
      timing === "turnStart"
        ? buff.durationPolicy === "turnBased" || buff.durationPolicy === "roundLimited"
        : timing === "beforeAction"
          ? buff.durationPolicy === "actionBased"
          : timing === "afterAction"
            ? buff.durationPolicy === "afterAction"
            : false;

    if (buff.duration !== undefined && shouldDecrease) {
      buff.duration--;
    }

    // 2. 期限切れバフの削除判定
    const isExpired = typeof buff.duration === "number" && buff.duration <= 0;
    const matchTiming =
      timing === "turnStart"
        ? buff.durationPolicy === "roundLimited"
        : timing === "beforeAction"
          ? buff.durationPolicy === "turnBased" || buff.durationPolicy === "actionBased"
          : timing === "afterAction"
            ? buff.durationPolicy === "afterAction"
            : false;

    if (isExpired && matchTiming) {
      const logMessages = {
        turnStart: `${fieldState.turnNum}R開始時:${monster.name}の${buffName}の効果が切れた!`,
        beforeAction: `${fieldState.turnNum}R:${monster.name}の${buffName}の効果が行動前に切れた!`,
        afterAction: `${fieldState.turnNum}R:${monster.name}の${buffName}の効果が行動後に切れた!`,
      };
      console.log(logMessages[timing]);

      delete monster.buffs[buffName];
      isRemoved = true;
    }
  }
  if (isRemoved) {
    updateCurrentStatus(monster);
    await updateMonsterBuffsDisplay(monster);
  }
}

// currentStatusを更新、applyBuffの追加時および持続時間切れ、解除時に起動
function updateCurrentStatus(monster) {
  const STANDARD_BUFF_TABLES = {
    def: { "-2": 0.6, "-1": 0.8, "1": 1.2, "2": 1.4 },
    spd: { "-2": 0.25, "-1": 0.5, "1": 1.5, "2": 2 },
    int: { "-2": 0.25, "-1": 0.5, "1": 1.5, "2": 2 },
  };

  const systemMultipliers = { atk: 1, def: 1, spd: 1, int: 1 };

  // targetStat を持つバフ（系統バフ・内部バフ等）を自動集計
  for (const [buffKey, buff] of Object.entries(monster.buffs)) {
    const targetStat = buff.targetStat;
    if (targetStat && typeof buff.strength === "number") {
      systemMultipliers[targetStat] += buff.strength;
    }
  }

  // 最終計算
  for (const stat of SEED_KEYS) {
    let val = monster.defaultStatus[stat];
    const standardBuff = monster.buffs[`${stat}Up`];
    const table = STANDARD_BUFF_TABLES[stat];
    if (standardBuff && table) {
      val *= table[standardBuff.strength] || 1;
    }
    monster.currentStatus[stat] = Math.floor(val * systemMultipliers[stat]);
  }
}

// 歪曲時に全モンスターに対して、もとが普通弱点の属性の耐性アップダウンバフデバフを削除
async function deleteElementalBuffs() {
  for (const party of parties) {
    for (const monster of party) {
      for (const element of ALL_ELEMENTS) {
        if (monster.resistance[element] >= 1) {
          delete monster.buffs[`${element}Resistance`];
        }
      }
      await updateMonsterBuffsDisplay(monster);
    }
  }
}

function intensityPoisonDepth(skillTarget) {
  if (skillTarget.buffs.poisonDepth && !skillTarget.flags.isDead && !skillTarget.flags.isZombie) {
    displayMessage(`${skillTarget.name}は`, "毒性深化が すすんだ！");
    skillTarget.buffs.poisonDepth.strength = Math.min(skillTarget.buffs.poisonDepth.strength + 2, 7);
  }
}

// ==========================================
// MARK: 固有ギミック
// ==========================================

// 引数名がmonsterであることに注意
async function transformTyoma(monster) {
  // 冗長性
  if (monster.flags.isDead || monster.flags.hasTransformed || !monster.race.includes("超魔王")) {
    return;
  }
  await sleep(200);
  monster.iconSrc = `images/icons/${monster.id}Transformed.jpeg`;
  updateBattleIcons(monster);
  // 複数回変身に注意
  monster.flags.hasTransformed = true;
  await executeRadiantWave(monster, false, false, true); // 封印は共通で解除

  // skill変更と 各種message
  if (monster.name === "憎悪のエルギオス") {
    // 絶望の天舞への移行はturn最初に実行
    delete monster.buffs.stoned;
    displayMessage("＊「憎悪のはげしさを…… 絶望の深さを…", "  今こそ 思いしらせてくれるわッ！！");
  } else if (monster.name === "死を統べる者ネルゲル") {
    grantAbility(monster, grantedAbilities.nerugeruTransformedBarriers);
    monster.skill[0] = "終の流星";
    monster.skill[1] = "暴獣の右ウデ";
    displayMessage("＊「……大いなる闇の根源よ。", "  我にチカラを 与えたまえ！");
    await sleep(200);
    displayMessage("＊「見よっ この強靱なる肉体をぉ！", "  この絶大なる魔力をぉ！");
  } else if (monster.name === "魔扉の災禍オムド・レクス") {
    monster.skill[0] = "クロノストーム";
    monster.skill[2] = "永劫の闇冥";
    displayMessage("＊「くだらぬ希望など", "  すべて消し去ってやろう。");
  } else if (monster.name === "新たなる神ラプソーン") {
    applyBuff(monster, { ioBreak: { keepOnDeath: true, strength: 3, iconSrc: "ioBreakBoost" } });
    monster.skill[0] = "真・神々の怒り";
    monster.skill[1] = "爆炎の儀式";
    displayMessage("＊「死してなお消えぬほどの 永遠の恐怖を", "  その魂に 焼きつけてくれるわっ！！");
  } else if (monster.name === "万物の王オルゴ・デミーラ") {
    monster.skill[0] = "リーサルエッジ";
    monster.skill[1] = "火艶乱拳";
    monster.flags.zombieProbability = 1;
    monster.flags.isUnAscensionable = true;
    monster.flags.zombifyActName = "不滅の美";
    monster.flags.reviveNextTurn = "怨嗟のうめき";
    displayMessage("＊「オホホホ。", "  おバカさんにも ほどがあるわね。");
  } else if (monster.name === "名もなき闇の王") {
    monster.skill[2] = "名もなき儀式";
    displayMessage("＊「我に 恐怖に歪む顔を 見せよ…。");
  } else if (monster.name === "闇の覇者りゅうおう") {
    displayMessage(`${monster.name}の姿が しだいに`, "うすれてゆく……。");
    await sleep(150);
    displayMessage(`${monster.name}が しょうたいを`, "あらわした！！");
    monster.skill[0] = {
      1: "竜の炎",
      2: "破滅の炎",
      3: "終焉の炎",
    }[monster.buffs.choRyuouLevel.strength];
    monster.skill[1] = {
      1: "竜牙",
      2: "王の竜牙",
      3: "覇者の竜牙",
    }[monster.buffs.choRyuouLevel.strength];
  } else if (monster.name === "魔界の神バーン") {
    displayMessage("＊「今ここに！！！", "  魔の時代来たる！！！！");
    await sleep(150);
    displayMessage("＊「さあッ！！！", "  刮目せよっ！！！！");
    monster.skill[0] = "極・天地魔闘の構え";
    monster.skill[1] = "真・カラミティエンド";
    grantAbility(monster, grantedAbilities.vearnTransformedBarriers);
    // アタカン削除
    if (monster.buffs.slashReflection && monster.buffs.slashReflection.name === "光魔の杖") {
      delete monster.buffs.slashReflection;
    }
    // 魔力覚醒力ため削除
    if (monster.buffs.manaBoost && monster.buffs.manaBoost.name === "光魔の杖") {
      delete monster.buffs.manaBoost;
    }
    if (monster.buffs.powerCharge && monster.buffs.powerCharge.name === "光魔の杖") {
      delete monster.buffs.powerCharge;
    }
  } else if (monster.name === "剣神ピサロ") {
    monster.skill[0] = "憤怒の雷";
    monster.skill[1] = "ねだやしの業火";
    applyBuff(monster, { thunderBreak: { keepOnDeath: true, strength: 2 } });
    displayMessage("＊「ぐはあああ……！", "  ねだやしにしてくれるわっ！");
  } else if (monster.name === "殺りくの神ダークドレアム") {
    await sleep(300);
    monster.skill[0] = "滅亡の絶技";
    applyBuff(monster, { slashBreak: { keepOnDeath: true, strength: 2 } });
    displayMessage("＊「さて……  おあそびは  ここまでだな。", "  そろそろ  おわらせよう……。");
    monster.flags.releaseDreamTransformationTurn = fieldState.turnNum + 1;
  }
  await sleep(400);

  // 共通バフ
  applyBuff(monster, { demonKingBarrier: { divineDispellable: true } });
  await sleep(150);
  applyBuff(monster, { nonElementalResistance: {} });
  await sleep(150);
  if (monster.name !== "名もなき闇の王") {
    applyBuff(monster, { protection: { divineDispellable: true, strength: 0.5, duration: 3 } });
    await sleep(150);
  }

  // 各種buff
  if (monster.name === "憎悪のエルギオス") {
    applyBuff(monster, { dodgeBuff: { strength: 1, keepOnDeath: true } });
    grantAbility(monster, grantedAbilities.erugiFallenAngelLogic, {
      overrides: { turns: [fieldState.turnNum + 1] },
    });
  } else if (monster.name === "死を統べる者ネルゲル") {
    applyBuff(monster, { internalDefUp: { keepOnDeath: true, strength: 0.5 } });
  } else if (monster.name === "名もなき闇の王") {
    monster.buffs.darkBreak.strength = 4;
    applyBuff(monster, { internalDefUp: { keepOnDeath: true, strength: 1 } });
    applyBuff(monster, { isUnbreakable: { keepOnDeath: true, left: 3, name: "ラストスタンド" } });
  } else if (monster.name === "闇の覇者りゅうおう") {
    applyBuff(monster, { fireBreak: { strength: 3, keepOnDeath: true, iconSrc: "fireBreakBoost" } });
    if (monster.gear?.name === "闇の覇者ハート") {
      applyBuff(monster, { internalDefUp: { keepOnDeath: true, strength: 1 } });
      await sleep(100);
    }
    if (monster.buffs.choRyuouLevel.strength > 1) {
      applyBuff(monster, { metal: { keepOnDeath: true, strength: 0.66 }, spdUp: { strength: 2, keepOnDeath: true, iconSrc: "spdUpkeepOnDeathstr2" } });
    }
    applyBuff(monster, { isUnbreakable: { keepOnDeath: true, left: 3, name: "ラストスタンド" } });
    delete monster.buffs.choRyuouLevel.unDispellable;
    monster.buffs.choRyuouLevel.keepOnDeath = true;
  }

  // 回復
  if (monster.name !== "死を統べる者ネルゲル") {
    // ネルのみHP回復を実行しない
    await sleep(400);
    applyDamage(monster, monster.defaultStatus.HP, -1);
  }
  await sleep(500);
  applyDamage(monster, monster.defaultStatus.MP, -1, true); // MP

  // 回復後発動する変身時特性など
  if (monster.name === "憎悪のエルギオス") {
    await sleep(400);
    for (const target of monster.enemies) {
      if (!target.buffs.angelMark) {
        applyBuff(target, { healBlock: {} });
      }
    }
  } else if (monster.name === "魔扉の災禍オムド・レクス") {
    await sleep(400);
    displayMessage(`${monster.name}の特性`, "歪みの根源 が発動！");
    await changeField("isDistorted", 11);
  } else if (monster.name === "新たなる神ラプソーン") {
    await sleep(400);
    displayMessage("無属性とくぎを防ぐ状態が", "解除された！");
    for (const party of parties) {
      for (const tempTarget of party) {
        const skillTarget = getSubstituteTarget(tempTarget);
        if (skillTarget.buffs.nonElementalResistance && skillTarget.name !== "新たなる神ラプソーン") {
          delete skillTarget.buffs.nonElementalResistance;
          await updateMonsterBuffsDisplay(skillTarget);
        }
      }
    }
  } else if (monster.name === "闇の覇者りゅうおう") {
    await sleep(400);
    displayMessage(`${monster.name}の特性`, "闇の世界 が発動！");
    for (const target of monster.enemies) {
      applyBuff(target, { dazzle: { probability: 1 } });
    }
    await changeField("disableReverse", 6);
  } else if (monster.name === "殺りくの神ダークドレアム") {
    // 悪夢の覚醒 全属性シールド付与
    const damageDealt = monster.flags.damageDealt - 3000;
    await sleep(300);
    applyBuff(monster, { elementalShield: { targetElement: "all", remain: damageDealt, unDispellable: true, iconSrc: "elementalShieldAll" } });
    displayMessage(`${monster.name}は`, `${damageDealt}の全属性シールドを得た！`);
    console.log(`${monster.name}は ${damageDealt}の全属性シールドを得た！`);
    await sleep(450);
    // 孤高の覇者 みがわり・ゴルアス封じ(変身解除時削除)
    displayMessage(`${monster.name}の特性`, "孤高の覇者 が発動！");
    await sleep(200);
    deleteSubstitute(monster);
    applyBuff(monster, { substituteSeal: { keepOnDeath: true }, stoneBarrier: { keepOnDeath: true } });
    displayMessage(`${monster.name}は`, "みがわり・石化を ふうじられた！");
  }
  await sleep(400);
}

// ドレアム変身解除判定
async function releaseDreamTransformation() {
  for (const monster of turnOrder) {
    // ターン超過時も解除処理
    if (monster.name !== "殺りくの神ダークドレアム" || monster.flags.isDead || !monster.flags.hasTransformed || monster.flags.releaseDreamTransformationTurn > fieldState.turnNum) {
      continue;
    }
    // 各種初期化
    displayMessage(`${monster.name}は`, `もとの姿に戻った！`);
    console.log(`${monster.name}はもとの姿に戻った！`);
    delete monster.flags.hasTransformed;
    monster.iconSrc = `images/icons/${monster.id}.jpeg`;
    updateBattleIcons(monster);
    monster.flags.damageDealt = 0;
    monster.skill[0] = "滅びの妙技";
    delete monster.buffs.slashBreak;
    delete monster.buffs.demonKingBarrier;
    delete monster.buffs.nonElementalResistance;
    delete monster.buffs.substituteSeal;
    delete monster.buffs.stoneBarrier;
    if (monster.buffs.protection && monster.buffs.protection.divineDispellable && monster.buffs.protection.strength === 0.5) {
      delete monster.buffs.protection;
    }
    updateMonsterBuffsDisplay(monster);
    await sleep(400);

    // いては処理 一度死亡すると姿は戻るがいてはは発動しない
    const executingSkill = findSkillByName("いてつくはどう");
    displaySkillExecutionMessage(monster, executingSkill);
    await executeSkill(monster, executingSkill, null, true, true); // 状態異常check無視 封じcheck無視

    // 全属性シールド残留時の即死処理 (死亡で解除されるため生存時限定)
    if (monster.buffs.elementalShield && monster.buffs.elementalShield.targetElement === "all") {
      delete monster.buffs.elementalShield;
      await sleep(300);
      for (const zakiTarget of monster.enemies) {
        if (zakiTarget.name !== "殺りくの神ダークドレアム" && !zakiTarget.flags.isDead && !zakiTarget.flags.isZombie && (zakiTarget.race.includes("超魔王") || zakiTarget.subRace.includes("魔王"))) {
          handleDeath(zakiTarget, false, true, null, true); // isCountDownをtrue
          displayMessage(`${zakiTarget.name}の`, "いきのねをとめた!!");
          await checkRecentlyKilledFlagForPoison(zakiTarget);
        }
      }
      updateMonsterBuffsDisplay(monster);
    }
    await sleep(300);
  }
}

// ひれつ・しはい付与 次ターン最初にみがわり・行動停止を実行 石化 死亡 亡者化で解除 現状重ねがけによる毎ターン強制みがわりが可能
function applyBoogieStrategy(skillTarget, { withTransfer = false, originalTarget = null } = {}) {
  const nextTurn = fieldState.turnNum + 1;
  applyBuff(skillTarget, {
    boogieCurse: { dispellableByRadiantWave: true, duration: 2, durationPolicy: "roundLimited", iconSrc: "willSubstitute" },
  });

  const subGranted = grantAbility(skillTarget, grantedAbilities.boogieSubstitute, {
    overrides: { turns: [nextTurn] },
  });
  // しはい（転移）付与
  const transferGranted = withTransfer ? grantAbility(skillTarget, grantedAbilities.shihaiTransfer) : false;

  // 新規に予約された、またはひれつ状態にしはい（転移）が上乗せされた場合にメッセージ表示
  if (subGranted || transferGranted) {
    displayMessage(`${skillTarget.name}は`, "次のラウンドで 敵の みがわりになる！");
  }

  // 転移元から削除
  if (originalTarget) {
    removeAbility(originalTarget, grantedAbilities.boogieSubstitute);
    removeAbility(originalTarget, grantedAbilities.shihaiTransfer);
  }
}

// 行動後に竜気を上げる
async function applyDragonPreemptiveAction(skillUser, executingSkill) {
  const aliveMasudora = getActiveAllies(skillUser, { id: "masudora" });
  const firstMasudora = aliveMasudora?.[0];
  const newStrength = Math.min((firstMasudora?.buffs?.dragonPreemptiveAction?.strength ?? 0) + 1, 9);
  for (const member of aliveMasudora) {
    member.buffs.dragonPreemptiveAction = { unDispellable: true, strength: newStrength };
    await updateMonsterBuffsDisplay(member);
  }
  displayMessage("マスタードラゴンの", `天の竜気レベルが ${newStrength}に上がった！`);
  // 涼風の場合はさらに増加可能性
  if (executingSkill.name === "涼風一陣" && Math.random() < 0.424) {
    await sleep(150);
    const ryouhuStrength = Math.min(newStrength + 1, 9);
    for (const member of aliveMasudora) {
      member.buffs.dragonPreemptiveAction = { unDispellable: true, strength: ryouhuStrength };
      await updateMonsterBuffsDisplay(member);
    }
    displayMessage("マスタードラゴンの", `天の竜気レベルが ${ryouhuStrength}に上がった！`);
  }
}

// ==========================================
// MARK: 演出 - 待機制御
// ==========================================

// 指定 milliseconds だけ処理を一時停止する関数
function sleep(milliseconds) {
  if (fieldState.isBattleOver || isSkipMode || milliseconds <= 0) {
    return Promise.resolve(); // 戦闘終了時・skip時・0ms以下は即時解決
  }
  const adjustedMilliseconds = milliseconds / waitMultiplier; // グローバル変数で調整
  return new Promise((resolve) => {
    const entry = { resolve, timeoutId: null };
    entry.timeoutId = setTimeout(() => {
      sleepResolvers.delete(entry);
      resolve();
    }, adjustedMilliseconds);
    sleepResolvers.add(entry); // 外部からclear・即時解決可能に
  });
}

// 状況によらず指定秒数待機
function originalSleep(milliseconds) {
  return new Promise((resolve) => setTimeout(resolve, milliseconds));
}

// 既存のsleep処理を中断し、skipMode化（ターン開始時・戦闘再開時にfalseに戻す）
function setSkipMode(willSkip = false) {
  const skipBtn = document.getElementById("skipBtn");
  if (willSkip) {
    skipBtn.textContent = "skip解除";
    isSkipMode = true;
    for (const { resolve, timeoutId } of sleepResolvers) {
      clearTimeout(timeoutId);
      resolve();
    }
    sleepResolvers.clear();
  } else {
    skipBtn.textContent = "skip";
    isSkipMode = false;
  }
}

// コマンド中または戦闘中にskip状態にする  skip状態の解除と表示戻し: せずに維持したまま次ターンコマンド画面に
document.getElementById("skipBtn").addEventListener("click", function () {
  if (document.getElementById("skipBtn").textContent === "skip解除") {
    setSkipMode(false);
  } else {
    setSkipMode(true);
  }
});

document.getElementById("resetBtn").addEventListener("click", async function () {
  document.getElementById("resetBtn").disabled = true;
  document.getElementById("skipBtn").disabled = true;
  document.getElementById("finishBtn").disabled = true;
  console.log("戦闘リセット");
  fieldState.isBattleOver = true;
  // 戦闘終了フラグを立て、既存のsleep処理を中断、skip状態化、skip解除表示
  setSkipMode(true);
  await originalSleep(250);
  // partyを再編成
  parties[0] = buildBattleParty(playerASelectedPartyConfig);
  parties[1] = buildBattleParty(playerBSelectedPartyConfig);
  await prepareBattle();
  // skip状態の解除と表示戻し: コマンド画面になったら
  setSkipMode(false);
  document.getElementById("resetBtn").disabled = false;
  document.getElementById("skipBtn").disabled = false;
  document.getElementById("finishBtn").disabled = false;
});

document.getElementById("finishBtn").addEventListener("click", async function () {
  // displayで全体切り替え、battle画面へ
  document.getElementById("pageHeader").style.display = "block";
  document.getElementById("adjustPartyPage").style.display = "block";
  document.getElementById("battlePage").style.display = "none";
  // 戦闘終了フラグを立て、skipしてコマンド画面に
  console.log("手動で戦闘終了");
  fieldState.isBattleOver = true;
  setSkipMode(true);
  stopBGM();
  // コマンドプリセットを削除
  presetCommands.length = 0;
  // buff表示loopを停止
  for (const party of parties) {
    for (const monster of party) {
      stopBuffDisplayLoop(monster);
    }
  }
  // skip状態の解除と表示戻し: 次のplayerBのパテ選択決定時に一定時間対戦開始を封じる
});

document.getElementById("spdSetting").addEventListener("change", function (event) {
  waitMultiplier = Number(event.target.value);
});

// ==========================================
// MARK: 演出 - 汎用メッセージ
// ==========================================

function displayMessage(line1Text, line2Text = "", centerText = false) {
  const messageLine1 = document.getElementById("message-line1");
  const messageLine2 = document.getElementById("message-line2");
  const messageLine3 = document.getElementById("message-line3");
  const messageLine4 = document.getElementById("message-line4");
  const consoleScreen = document.getElementById("consoleScreen");
  // marginなど初期化
  messageLine1.classList.remove("skillTitle");
  messageLine1.style.marginBottom = "0";
  // 中身とサイズ・全体高さを初期化
  messageLine3.textContent = "";
  messageLine4.textContent = "";
  messageLine1.style.fontSize = "0.9rem";
  messageLine2.style.fontSize = "0.9rem";
  consoleScreen.style.height = "3.7rem";

  // 空白を挿入 全角スペース
  line1Text = String(line1Text ?? "").replaceAll(" ", "　");
  line2Text = String(line2Text ?? "").replaceAll(" ", "　");
  messageLine1.textContent = line1Text;
  messageLine2.textContent = line2Text;
  if (centerText) {
    // 第三引数がtrueの場合、中央揃えのスタイルを適用し、文字を大きくする
    consoleScreen.style.justifyContent = "center";
    messageLine1.style.textAlign = "center";
    messageLine1.style.fontSize = "1.05rem";
  } else {
    consoleScreen.style.justifyContent = "space-between";
    messageLine1.style.textAlign = "";
    messageLine1.style.fontSize = "0.9rem";
  }
}

function waitingMessage(skillUser) {
  if (skillUser) {
    console.log(`${skillUser.name}は ようすを うかがっている！`);
    displayMessage(`${skillUser.name}は`, "ようすを うかがっている！");
  }
}

function displaySkillExecutionMessage(skillUser, executingSkill) {
  const skillName = executingSkill.displayName || executingSkill.name;
  if (executingSkill.specialMessage) {
    displayMessage(...executingSkill.specialMessage(skillUser.name));
  } else if (executingSkill.isCounterSkill) {
    displayMessage(`${skillUser.name}の 反撃！`);
  } else if (executingSkill.type === "spell") {
    displayMessage(`${skillUser.name}は`, `${skillName}を となえた！`);
  } else if (executingSkill.type === "slash") {
    displayMessage(`${skillUser.name}は`, `${skillName}を はなった！`);
  } else if (executingSkill.name === "ぼうぎょ") {
    displayMessage(`${skillUser.name}は身を守っている！`);
  } else if (executingSkill.type === "notskill") {
    displayMessage(`${skillUser.name}の攻撃！`);
  } else {
    displayMessage(`${skillUser.name}の`, `${skillName}！`);
  }
}

function displayBuffMessage(buffTarget, buffName, buffData) {
  const masterData = BUFF_MASTER[buffName] || {};
  const getMessage = buffData.getMessage || masterData.getMessage;

  if (getMessage) {
    const { start, message } = getMessage(buffTarget, buffData);
    displayMessage(start, message);
  } else if (masterData.isStackable && masterData.name) {
    const suffix = buffData.strength < 0 ? "さがった！！" : "あがった！！";
    displayMessage(`${buffTarget.name}の`, `${masterData.name}が ${suffix}`);
  }
}

function displayMiss(skillTarget) {
  displayMessage("しかし なにも おこらなかった！");
  displayDamage(skillTarget, 0);
}

// ==========================================
// MARK: 演出 - 特技説明文生成
// ==========================================

function displayskillMessage(skillInfo, line1Text = "", line2Text = "", line3Text = "", line4Text = "") {
  const messageLine1 = document.getElementById("message-line1");
  const messageLine2 = document.getElementById("message-line2");
  const messageLine3 = document.getElementById("message-line3");
  const messageLine4 = document.getElementById("message-line4");
  const consoleScreen = document.getElementById("consoleScreen");

  // 大きさ調整とmargin直接指定で間隔をあける
  messageLine1.classList.add("skillTitle");
  messageLine1.style.marginBottom = "0.2rem";
  // 小さく
  messageLine1.style.fontSize = "0.85rem";
  messageLine2.style.fontSize = "0.7rem";
  messageLine3.style.fontSize = "0.7rem";
  messageLine4.style.fontSize = "0.7rem";

  consoleScreen.style.height = "auto";

  messageLine1.textContent = line1Text;
  messageLine2.textContent = line2Text;
  messageLine3.textContent = line3Text;
  messageLine4.textContent = line4Text;

  const img = document.createElement("img");
  img.src = getSkillTypeIcons(skillInfo);
  img.id = "skillTypeIcon";
  messageLine1.prepend(img);
}

// スキル説明文生成
function displaySkillDescription(skillUser, skillInfo, displaySkillName) {
  const MPcost = calculateMPcost(skillUser, skillInfo);
  const SDproperties = createSDproperties(skillInfo);
  const SDmain = createSDmain(skillInfo);
  const SDappliedEffect = createSDappliedEffect(skillInfo);

  const args = [`${displaySkillName}＋3【消費MP：${MPcost}】`];
  // propertyも手動設定されている場合は反映
  if (skillInfo.description1) {
    args.push(skillInfo.description1);
  } else if (SDproperties) {
    args.push(SDproperties);
  }
  // property以降の文言について、個別指定されている場合はそれを参照
  if (skillInfo.description2) {
    args.push(skillInfo.description2);
    if (skillInfo.description3) {
      args.push(skillInfo.description3);
    }
  } else {
    // 手動設定がなければ自動生成
    if (SDmain) {
      args.push(SDmain);
    }
    if (SDappliedEffect) {
      args.push(SDappliedEffect);
    }

    // 元skillのdescriptionが存在している場合のみ 現状はみだしているものが多い
    if ((SDmain || SDappliedEffect) && skillInfo.followingSkill) {
      const followingSkill = findSkillByName(skillInfo.followingSkill);
      let Fmain = createSDmain(followingSkill);
      let FappliedEffect = createSDappliedEffect(followingSkill);
      const followingDescription = Fmain || FappliedEffect ? `その後　${Fmain}${FappliedEffect}` : null;
      if (followingDescription) {
        args.push(followingDescription);
      }
    }
  }
  displayskillMessage(skillInfo, ...args);
}

// スキル説明文生成：プロパティ部分
function createSDproperties(skillInfo) {
  const skillProperties = [];
  let skillPropertiesText = "";
  if (skillInfo.domainElement) {
    skillProperties.push("領界変化");
  }
  if (skillInfo.isOneTimeUse) {
    skillProperties.push("戦闘中１回");
  }
  if (skillInfo.order === "preemptive") {
    skillProperties.push("先制");
  }
  if (skillInfo.order === "anchor") {
    skillProperties.push("アンカー");
  }
  if (skillInfo.ignoreEvasion || (skillInfo.scalingStat === "fix" && skillInfo.name !== "ステテコダンス" && (skillInfo.type === "martial" || skillInfo.type === "dance"))) {
    skillProperties.push("みかわし不可");
  }
  if (skillInfo.ignoreDazzle || (skillInfo.scalingStat === "fix" && skillInfo.name !== "キャンセルステップ" && (skillInfo.type === "martial" || skillInfo.type === "dance"))) {
    skillProperties.push("マヌーサ無効");
  }
  if (skillInfo.ignoreSubstitute) {
    skillProperties.push("みがわり無視");
  }
  if (skillInfo.ignoreReflection || isNoDamageWaveSkill(skillInfo)) {
    skillProperties.push("反射無視");
  }
  if (skillInfo.ignoreProtection) {
    skillProperties.push("軽減無視");
  }
  if (skillInfo.ignoreGuard) {
    skillProperties.push("ぼうぎょ無視");
  }
  if (skillInfo.appliedEffect?.maso && !skillInfo.appliedEffect.maso.hasOwnProperty("strength")) {
    const maxDepth = skillInfo.appliedEffect.maso.maxDepth;
    skillProperties.push(`深度${maxDepth}まで`);
  }
  if (skillInfo.masoMultiplier && skillInfo.masoMultiplier[4] >= 5) {
    skillProperties.push("深度特効強");
  }
  if (skillInfo.ignorePetrification) {
    skillProperties.push("アストロン貫通");
  }
  if (skillInfo.name === "イオラの嵐") {
    skillProperties.push("鬼眼レベル2まで");
  }

  if (skillProperties.length > 0) {
    for (const property of skillProperties) {
      skillPropertiesText += `【${property}】`;
    }
  }
  return skillPropertiesText;
}

// スキル説明文生成：主要部分
function createSDmain(skillInfo) {
  let skillDescriptionText = "";
  if (skillInfo.scalingStat !== "none") {
    if (skillInfo.MPDamageRatio) {
      const MPcostText = skillInfo.MPcostRatio === 1 ? "全て" : `${skillInfo.MPcostRatio * 100}%`;
      skillDescriptionText += `MPを${MPcostText}消費し　`;
    }
    if (skillInfo.targetRace) {
      skillDescriptionText += `${skillInfo.targetRace}系の　`;
    }
    if (skillInfo.targetTeam === "enemy") {
      skillDescriptionText += "敵";
    } else if (skillInfo.targetTeam === "ally") {
      skillDescriptionText += "味方";
    }
    if (skillInfo.targetType === "single") {
      skillDescriptionText += "1体に";
    } else if (skillInfo.targetType === "all") {
      skillDescriptionText += "全体に";
    } else if (skillInfo.targetType === "random") {
      skillDescriptionText = "ランダムに"; // 上書き
    }

    if (skillInfo.hitCount || skillInfo.maxHitCount) {
      const minHit = skillInfo.hitCount ?? 1;
      if (skillInfo.maxHitCount != null && skillInfo.maxHitCount > minHit) {
        skillDescriptionText += `${minHit}〜${skillInfo.maxHitCount}回　`;
      } else {
        skillDescriptionText += `${minHit}回　`;
      }
    } else {
      skillDescriptionText += "　";
    }

    if (skillInfo.ratio) {
      if (skillInfo.scalingStat === "atk") {
        skillDescriptionText += "攻撃力依存で　";
      } else if (skillInfo.scalingStat === "def") {
        skillDescriptionText += "防御力依存で　";
      } else if (skillInfo.scalingStat === "spd") {
        skillDescriptionText += "素早さ依存で　";
      } else if (skillInfo.scalingStat === "int") {
        skillDescriptionText += "賢さ依存で　";
      }
    } else if (skillInfo.scalingStat === "fix" && skillInfo.damageByLevel) {
      skillDescriptionText += "レベル依存で　";
    } else if (skillInfo.scalingStat === "int" && skillInfo.type !== "spell") {
      skillDescriptionText += "呪文計算で　";
    } else if (skillInfo.MPDamageRatio) {
      skillDescriptionText += "消費量に応じて　";
    } else if (skillInfo.scalingStat === "hpRatio") {
      skillDescriptionText += `敵の現在HPの約${Math.round(skillInfo.hpDamageRatio * 100)}%の　`;
    }

    const elementName = skillInfo.element === "none" ? "無属性の" : ELEMENT_NAMES[skillInfo.element] ? `${ELEMENT_NAMES[skillInfo.element]}系の` : "";
    if (elementName) {
      skillDescriptionText += elementName;
    }
    const skillTypeName = getSkillTypeName(skillInfo.type);
    if (skillTypeName) {
      skillDescriptionText += `${skillTypeName}攻撃　`;
    }
  }
  return skillDescriptionText;
}

// スキル説明文生成：追加効果部分
function createSDappliedEffect(skillInfo) {
  let skillDescriptionText = "";
  let appliedEffectText = "";
  let isStackableBuffExisting;

  // 追加効果用textを用意
  if (skillInfo.waveEffect === "disruptiveWave") {
    appliedEffectText = "状態変化を解除　";
    isStackableBuffExisting = true; // "の"にする
  } else if (skillInfo.waveEffect === "divineWave") {
    appliedEffectText = "状態変化を解除（上位効果）　";
    isStackableBuffExisting = true; // "の"にする
  } else if (skillInfo.appliedEffect) {
    const result = getBuffName(skillInfo.appliedEffect);
    appliedEffectText = result[0]; // 空白は既に含まれている
    isStackableBuffExisting = result[1];
  }

  // ダメージあり
  if (skillInfo.scalingStat !== "none") {
    if (skillInfo.hasEnhancedWeakness) {
      skillDescriptionText += "弱点倍率が1.8倍　";
    }
    if (skillInfo.critRate && skillInfo.critRate === 1) {
      skillDescriptionText += "この攻撃は　必ず会心の一撃になる　";
    } else if (skillInfo.critRate && skillInfo.critRate !== 0) {
      skillDescriptionText += "会心の一撃が出やすい　";
    }

    // 追加効果
    if (skillInfo.name === "失望の光舞") {
      skillDescriptionText += "命中時　状態変化・くじけぬ心解除　";
    } else if (skillInfo.name === "絶望の天舞") {
      skillDescriptionText += "命中時　状態変化解除（上位効果）・くじけぬ心解除　";
    } else if (skillInfo.tensionClearProbability) {
      skillDescriptionText += "命中時　状態変化・ため状態を解除する　";
    } else if (appliedEffectText) {
      skillDescriptionText += `命中時　${appliedEffectText}`;
    } else if (skillInfo.removeUnbreakableRate) {
      if (skillInfo.removeUnbreakableRate < 1) {
        skillDescriptionText += "命中時　確率でくじけぬ心を解除する　";
      } else {
        skillDescriptionText += "命中時　くじけぬ心を解除する　";
      }
    } else if (skillInfo.zakiRate) {
      skillDescriptionText += "確率で即死させる　";
    }

    // HP割合依存
    if (skillInfo.damageByHpPercent) {
      skillDescriptionText += "自分の残りHPが多いほど　威力大　";
    }
    // HP割合反転依存
    if (skillInfo.lowHpDamageMultiplier) {
      skillDescriptionText += "自分の残りHPが少ないほど　威力大　";
    }
    // 種族特効
    if (skillInfo.raceBane) {
      skillDescriptionText += `${skillInfo.raceBane.join("・")}系に　威力${skillInfo.raceBaneMultiplier}倍　`;
    }
    // みがわり特効
    if (skillInfo.substituteMultiplier) {
      skillDescriptionText += `みがわり状態の敵に　威力${skillInfo.substituteMultiplier}倍　`;
    }
    // アンカーボーナス
    if (skillInfo.anchorBonus) {
      skillDescriptionText += `最後の行動なら　威力${skillInfo.anchorBonus}倍　`;
    }
    // 吸収
    if (skillInfo.HPabsorptionRatio) {
      skillDescriptionText += `ダメージの${skillInfo.HPabsorptionRatio * 100}%の　HPを吸収する　`;
    }
    if (skillInfo.MPabsorptionRatio) {
      skillDescriptionText += `ダメージの${skillInfo.MPabsorptionRatio * 100}%の　MPを吸収する　`;
    }
    // 状態異常特効・マ素特効
    // 1. データの集約
    const multiplierGroups = {};
    if (skillInfo.abnormalityMultiplier) {
      Object.entries(skillInfo.abnormalityMultiplier).forEach(([key, mult]) => {
        (multiplierGroups[mult] ??= []).push(ABNORMALITY_BUFF_NAMES[key] || key);
      });
    }
    if (skillInfo.masoMultiplier?.[1]) {
      (multiplierGroups[skillInfo.masoMultiplier[1]] ??= []).push("マ素");
    }
    // 2. 追加するテキストの配列を作成
    const additions = Object.entries(multiplierGroups).map(([mult, names]) => `${[...new Set(names)].join("・")}状態の敵に　威力${mult}倍 `);
    // 3. 「さらに」の判定と結合
    // 直前が"倍"で終わる場合だけ先頭に「さらに」を付与
    if (additions.length > 0 && skillDescriptionText.trim().endsWith("倍")) {
      additions[0] = "さらに　" + additions[0];
    }
    skillDescriptionText += additions.join("");
  } else {
    // ダメージなしの場合
    if (appliedEffectText) {
      // 助詞を選択 stackable存在時またはactがいてはの場合、"の"
      const josi = isStackableBuffExisting ? "の　" : "を　";
      // 対象を追加
      if (skillInfo.targetRace) {
        skillDescriptionText += `${skillInfo.targetRace}系の`;
      }
      if (skillInfo.targetTeam === "enemy") {
        skillDescriptionText += "敵";
      } else if (skillInfo.targetTeam === "ally") {
        skillDescriptionText += "味方";
      }
      if (skillInfo.targetType === "single") {
        skillDescriptionText += `1体${josi}`;
      } else if (skillInfo.targetType === "all") {
        skillDescriptionText += `全体${josi}`;
      }

      // ランダムは完全上書き
      if (skillInfo.targetType === "random") {
        skillDescriptionText = "ランダムに　";
      }
      // 追加効果textを追加 (命中時表記はしない)
      skillDescriptionText += `${appliedEffectText}`;
    }
  }

  // ダメージ有無にかかわらず適用
  if (skillInfo.ignoreTypeEvasion) {
    const skillTypeName = getSkillTypeName(skillInfo.type);
    if (skillTypeName) {
      skillDescriptionText += `${skillTypeName}無効状態を貫通する　`;
    }
  }
  if (skillInfo.selfDamage) {
    skillDescriptionText += "その後　自分もダメージを受ける　";
  }
  if (skillInfo.transformTo) {
    const nextSkill = findSkillByName(skillInfo.transformTo);
    if (nextSkill) {
      skillDescriptionText += `このとくぎは使用後に　「${nextSkill.name}」に変化する　`;
    }
  }
  return skillDescriptionText;
}

function getBuffName(appliedEffect) {
  // 何段階上げる/下げると表記される群
  const stackableBuffNameList = {
    baiki: "攻撃力",
    defUp: "防御力",
    spdUp: "素早さ",
    intUp: "賢さ",
    spellBarrier: "呪文防御",
    slashBarrier: "斬撃防御",
    martialBarrier: "体技防御",
    breathBarrier: "息防御",
    fireResistance: "メラ耐性",
    iceResistance: "ヒャド耐性",
    thunderResistance: "ギラ耐性",
    windResistance: "バギ耐性",
    ioResistance: "イオ耐性",
    lightResistance: "デイン耐性",
    darkResistance: "ドルマ耐性",
    zakiResistance: "ザキ耐性",
    kiganLevel: "鬼眼レベル",
    maso: "マソ深度",
  };

  const specialBuffHandlers = {
    protection: (buffData) => `ダメージ${buffData.strength * 100}%軽減`,
    countDown: (buffData) => `カウント${buffData.count}`,
    crimsonMist: (buffData) => `被ダメージ${buffData.strength * 100}%上昇`, // 波濤 深淵の儀式
  };

  let stackableBuffsToApply = [];
  let stackableBuffsStrength = 1;
  let stackabledeBuffsToApply = [];
  let stackabledeBuffsStrength = 1;
  let stackableProbabilityExists = false;
  let abnormalityBuffsToApply = [];
  let abnormalityProbabilityExists = false;

  let descriptionText = "";

  for (const buffName in appliedEffect) {
    const buffData = appliedEffect[buffName];

    if (stackableBuffNameList[buffName]) {
      // バフかどうかの判定フラグ
      const isBuff = buffData.strength > 0 || buffName === "maso";

      // 1. 対象となる配列の決定と追加
      const targetArray = isBuff ? stackableBuffsToApply : stackabledeBuffsToApply;
      targetArray.push(stackableBuffNameList[buffName]);

      // 2. 基準強度の算出
      const multiplier = isBuff ? 1 : -1;
      const baseStrength = buffData.strength * multiplier || 1;

      // 3. ランダム強度を含めた最終強度の算出
      let finalStrength;
      if (Array.isArray(buffData.randomStrengths) && buffData.randomStrengths.length > 0) {
        const values = buffData.randomStrengths.map((item) => item.value);
        // バフなら最大値、デバフなら最小値の反転（=最大減少値）を取得
        const limitVal = isBuff ? Math.max(...values) : Math.min(...values) * -1;
        finalStrength = `${baseStrength}〜${limitVal}`;
      } else {
        finalStrength = baseStrength;
      }

      // 4. 該当する変数へ強度を代入
      if (isBuff) {
        stackableBuffsStrength = finalStrength;
      } else {
        stackabledeBuffsStrength = finalStrength;
      }

      // 5. "確率で"表示フラグの更新
      if (buffData.probability || (buffName === "maso" && !buffData.strength)) {
        stackableProbabilityExists = true;
      }
    } else {
      let text;
      if (specialBuffHandlers[buffName]) {
        text = specialBuffHandlers[buffName](buffData);
      } else if (ABNORMALITY_BUFF_NAMES[buffName]) {
        text = ABNORMALITY_BUFF_NAMES[buffName];
      }
      if (text) {
        // 毒を猛毒に変更
        if (buffName === "poisoned" && !buffData.isLight) {
          text = "猛毒";
        }
        if (["poisoned", "healBlock", "reviveBlock", "countDown"].includes(buffName) && buffData.unDispellableByRadiantWave) {
          text = `解除不可の${text}`;
        }
        abnormalityBuffsToApply.push(`${text}`);
        // "確率で"表示をするか
        if (buffData.probability) {
          abnormalityProbabilityExists = true;
        }
      }
    }
  }

  let shouldFixLastWord = false;
  let isStackableBuffExisting = false;
  if (stackableBuffsToApply.length > 0) {
    shouldFixLastWord = true;
    isStackableBuffExisting = true;
    let text = `${stackableBuffsToApply.join("・")}を${stackableBuffsStrength}段階上げ　`;
    text = stackableProbabilityExists ? `確率で${text}` : text;
    // マソのみ重複がないのでここで完全に置換
    if (stackableBuffsToApply[0] === "マソ深度" && appliedEffect.maso?.strength) {
      isStackableBuffExisting = false;
      text = `マソ深度${appliedEffect.maso.strength}にす　`;
    }
    descriptionText += `${text}`;
  }
  if (stackabledeBuffsToApply.length > 0) {
    shouldFixLastWord = true;
    isStackableBuffExisting = true;
    let text = `${stackabledeBuffsToApply.join("・")}を${stackabledeBuffsStrength}段階下げ　`;
    text = stackableProbabilityExists && stackableBuffsToApply.length <= 0 ? `確率で${text}` : text;
    descriptionText += `${text}`;
  }
  if (abnormalityBuffsToApply.length > 0) {
    shouldFixLastWord = false; // 置換不要
    let text = `${abnormalityBuffsToApply.join("・")}状態にする　`;
    text = abnormalityProbabilityExists && !(stackableProbabilityExists && (stackableBuffsToApply.length > 0 || stackabledeBuffsToApply.length > 0)) ? `確率で${text}` : text;
    descriptionText += `${text}`;
  }
  // 必要ならば最後の文字を置換
  if (shouldFixLastWord) {
    descriptionText = descriptionText.slice(0, -1) + "る　";
  }

  return [descriptionText, isStackableBuffExisting];
}

function getSkillTypeIcons(skillInfo, returnColor = false) {
  const skillName = skillInfo.name;
  let type;
  // 直接指定から
  if (["ダークミナデイン", "ビーストアイ", "氷の王国"].includes(skillName)) {
    type = "abnormality";
  } else if (
    skillInfo.fieldEffect ||
    (skillInfo.afterEffects && skillInfo.targetTeam === "enemy" && (skillInfo.afterEffects.self || skillInfo.afterEffects.allies)) ||
    Object.values(skillInfo.appliedEffect ?? {}).some((effect) => "sameRaceSuccessBonus" in effect) ||
    ["供物をささげる", "正体をあらわす", "しのルーレット", "ザラキーマ"].includes(skillName)
  ) {
    type = "special";
  } else if (skillInfo.targetType === "dead" || skillInfo.isHealSkill) {
    // その他光の波動系統も本来ここ
    type = "heal";
  } else if (skillInfo.removeUnbreakableRate || hasWaveEffect(skillInfo) || skillInfo.scalingStat === "MP" || skillInfo.appliedEffect?.statusLock || skillInfo.appliedEffect?.stoned) {
    type = "special";
  } else if (skillInfo.targetTeam === "ally") {
    type = "support";
  } else if (skillInfo.appliedEffect || skillInfo.zakiRate || skillInfo.MPabsorptionRatio) {
    type = "abnormality";
  } else if (isDamageExistingSkill(skillInfo) && !skillInfo.act) {
    type = "attack";
  } else {
    type = "special";
  }
  if (returnColor) {
    return {
      abnormality: "#047a97",
      attack: "#c32a2b",
      special: "#782e99",
      support: "#9f8a03",
      heal: "#028109",
    }[type];
  } else {
    const src = `images/skillTypeIcons/${skillInfo.type}_${type}.png`;
    return src;
  }
}

// ==========================================
// MARK: 演出 - 耐性アイコン表示
// ==========================================

function displaySkillResistances(skillUser, originalSkillInfo) {
  clearAllSkillResistance();
  // originalがscalingStat: "none"で、followingがnoneではないskillは対象を入れ替えて、適切な属性や反射表示を行う
  const followingSkills = [
    "昇天斬り",
    "昇天のこぶし",
    "蘇生封じの術",
    "真・カラミティエンド",
    "グランドアビス",
    "修羅の闇",
    "ミナデイン",
    "ダークミナデイン",
    "クロスレジェンド",
    "真・闘気拳",
    "超はどうほう",
    "はどうほう",
  ];
  const skillInfo = followingSkills.includes(originalSkillInfo.name) ? findSkillByName(originalSkillInfo.followingSkill) : originalSkillInfo;

  if (skillInfo.targetTeam !== "enemy" || skillInfo.targetType === "dead" || skillInfo.targetType === "self") {
    return;
  }
  // 耐性計算対象となる属性を取得 例外は以下
  const targetElement = ["氷の王国", "神獣の氷縛"].includes(skillInfo.name) ? "ice" : skillInfo.element;

  for (const monster of skillUser.enemies) {
    // 死亡時は削除のみ
    if (monster.flags.isDead) {
      continue;
    }
    let wrapper = document.getElementById(monster.iconElementId).parentNode;
    if (currentTeamIndex === 1) {
      wrapper = document.getElementById(monster.reversedIconElementId).parentNode;
    }

    const resistanceValue = calculateResistance(skillUser, targetElement, monster, fieldState.isDistorted, skillInfo);
    let resistanceText;
    let textColor;
    let iconType = null;

    if (resistanceValue !== -1 && isSomeFollowingSkillReflected(skillInfo, monster)) {
      resistanceText = "反射";
      textColor = "#c9caca"; // fbfafc
      iconType = "reflect";
    } else if (targetElement === "notskill" || (targetElement === "none" && resistanceValue === 1)) {
      // 反射以外で、通常攻撃または無属性かつ耐性普通の場合、非表示
      continue;
    } else if (targetElement === "none" && skillInfo.scalingStat === "none") {
      // ダメージなし特技で無属性は非表示 氷の王国, 神獣の氷縛などは例外
      continue;
    } else {
      switch (resistanceValue) {
        case 2.5:
          resistanceText = "超弱点";
          textColor = "rgb(149, 221, 236)";
          iconType = "superWeak";
          break;
        case 2:
          resistanceText = "大弱点";
          textColor = "rgb(149, 221, 236)";
          iconType = "majorWeak";
          break;
        case 1.5:
          resistanceText = "弱点";
          textColor = "rgb(149, 221, 236)";
          iconType = "weak";
          break;
        case 1:
          resistanceText = "普通";
          textColor = "white";
          // iconTypeは設定しない
          break;
        case 0.75:
          resistanceText = "軽減";
          textColor = "#feb242";
          iconType = "reduce";
          break;
        case 0.5:
          resistanceText = "半減";
          textColor = "#f7772f";
          iconType = "half";
          break;
        case 0.25:
          resistanceText = "激減";
          textColor = "#d5382e";
          iconType = "greatlyReduce";
          break;
        case 0:
          resistanceText = "無効";
          textColor = "#d5382e";
          iconType = "invalid";
          break;
        case -1:
          resistanceText = "吸収";
          textColor = "#d58afb";
          iconType = "absorb";
          break;
      }
    }

    // コンテナ要素を作成
    const container = document.createElement("div");
    container.classList.add("resistance-container");
    // container.style.position = "absolute";
    wrapper.appendChild(container);

    // 属性表示
    const elementName = ELEMENT_NAMES[targetElement];

    if (elementName && resistanceText !== "反射") {
      const elementTextElement = document.createElement("div");
      elementTextElement.classList.add("element-name-text");
      elementTextElement.textContent = elementName;
      // elementTextElement.style.position = "relative";
      elementTextElement.style.color = "#edfd19";
      elementTextElement.style.fontSize = "0.5rem";
      elementTextElement.style.zIndex = "11"; // 一応
      container.appendChild(elementTextElement);
    }

    // 耐性表示
    const resistanceElement = document.createElement("div");
    resistanceElement.classList.add("resistance-text");
    resistanceElement.textContent = resistanceText;
    // resistanceElement.style.position = "relative";
    resistanceElement.style.color = textColor;
    if (iconType === "superWeak" || iconType === "majorWeak") {
      resistanceElement.style.fontSize = "0.8rem";
    } else {
      resistanceElement.style.fontSize = "1rem";
    }
    resistanceElement.style.borderRadius = "3px";
    resistanceElement.style.zIndex = "10";
    container.appendChild(resistanceElement);

    // アイコン表示
    if (iconType) {
      const iconElement = createResistanceIcon(iconType, textColor);
      container.appendChild(iconElement);
    }
  }
}

// 耐性表示を全てクリア preparebattleでも実行して初期化
function clearAllSkillResistance() {
  for (let i = 0; i < PARTY_SIZE; i++) {
    const iconElement = document.getElementById(`enemyBattleIcon${i}`);
    const existingResistance = iconElement.parentNode.querySelector(".resistance-container");
    if (existingResistance) {
      existingResistance.remove();
    }
  }
}

function createResistanceIcon(iconType, color) {
  const iconContainer = document.createElement("div");
  iconContainer.classList.add("resistance-icon");
  iconContainer.style.position = "absolute";
  iconContainer.style.zIndex = "9"; // resistance-textより下に配置
  iconContainer.style.height = "2rem";
  iconContainer.style.width = "2rem";
  iconContainer.style.display = "flex";
  iconContainer.style.justifyContent = "center";
  iconContainer.style.alignItems = "center";

  switch (iconType) {
    case "reflect":
      const reflectIcon = document.createElement("div");
      reflectIcon.style.width = "1.5rem";
      reflectIcon.style.height = "1.5rem";
      reflectIcon.style.backgroundColor = color;
      reflectIcon.style.transform = "rotate(45deg)";
      reflectIcon.style.border = "1.5px solid black";
      iconContainer.appendChild(reflectIcon);
      break;
    case "absorb":
      const absorbIcon = document.createElement("div");
      iconContainer.style.transform = "translate(0%, 15%)";
      absorbIcon.style.width = "1rem";
      absorbIcon.style.height = "1rem";
      absorbIcon.style.border = `0.2rem solid ${color}`;
      absorbIcon.style.borderRadius = "50%";
      iconContainer.appendChild(absorbIcon);
      break;
    case "invalid":
      const invalidIcon = document.createElement("div");
      iconContainer.style.transform = "translate(0%, 14%)";
      invalidIcon.style.position = "relative";
      invalidIcon.style.width = "1.9rem";
      invalidIcon.style.height = "1.9rem";

      const line1 = document.createElement("div");
      line1.style.position = "absolute";
      line1.style.top = "50%";
      line1.style.left = "50%";
      line1.style.transform = "translate(-50%, -50%) rotate(45deg)";
      line1.style.width = "1.9rem";
      line1.style.height = "0.5rem";
      line1.style.backgroundColor = color;

      const line2 = document.createElement("div");
      line2.style.position = "absolute";
      line2.style.top = "50%";
      line2.style.left = "50%";
      line2.style.transform = "translate(-50%, -50%) rotate(-45deg)";
      line2.style.width = "1.9rem";
      line2.style.height = "0.5rem";
      line2.style.backgroundColor = color;

      invalidIcon.appendChild(line1);
      invalidIcon.appendChild(line2);
      iconContainer.appendChild(invalidIcon);
      break;
    case "greatlyReduce":
      iconContainer.appendChild(createArrows(3, color, "down"));
      iconContainer.style.transform = "translate(0%, 55%)";
      break;
    case "half":
      iconContainer.appendChild(createArrows(2, color, "down"));
      iconContainer.style.transform = "translate(0%, 55%)";
      break;
    case "reduce":
      iconContainer.appendChild(createArrows(1, color, "down"));
      iconContainer.style.transform = "translate(0%, 55%)";
      break;
    case "weak":
      iconContainer.appendChild(createArrows(1, color, "up"));
      iconContainer.style.transform = "translate(0%, -30%)";
      break;
    case "majorWeak":
      iconContainer.appendChild(createArrows(2, color, "up"));
      iconContainer.style.transform = "translate(0%, -30%)";
      break;
    case "superWeak":
      iconContainer.appendChild(createArrows(3, color, "up"));
      iconContainer.style.transform = "translate(0%, -30%)";
      break;
  }

  return iconContainer;
}

function createArrows(count, color, direction = "down") {
  const isUp = direction === "up";
  const arrowsContainer = document.createElement("div");
  arrowsContainer.style.display = "flex";

  for (let i = 0; i < count; i++) {
    const arrow = document.createElement("div");
    arrow.style.position = "relative";
    arrow.style.margin = "-0.2rem";
    // 3本表示のとき真ん中だけずらす
    if (count === 3 && i === 1) {
      arrow.style.transform = "translate(0%, 40%)";
    }

    // 三角形（傘）部分
    const triangle = document.createElement("div");
    triangle.style.width = "0";
    triangle.style.height = "0";
    triangle.style.borderLeft = "0.5rem solid transparent";
    triangle.style.borderRight = "0.5rem solid transparent";
    // 上向きなら borderBottom、下向きなら borderTop に色をつける
    triangle.style[isUp ? "borderBottom" : "borderTop"] = `0.8rem solid ${color}`;

    // 長方形（柄）部分
    const rect = document.createElement("div");
    rect.style.position = "absolute";
    rect.style.left = "50%";
    rect.style.transform = "translateX(-50%)";
    rect.style.width = "0.5rem";
    rect.style.height = "1.6rem";
    rect.style.backgroundColor = color;
    // 下向き矢印のときは傘の上に柄を配置
    if (!isUp) {
      rect.style.top = "-1.6rem";
    }

    // 要素の追加順序（上向きは傘→柄、下向きは柄→傘）
    if (isUp) {
      arrow.appendChild(triangle);
      arrow.appendChild(rect);
    } else {
      arrow.appendChild(rect);
      arrow.appendChild(triangle);
    }

    arrowsContainer.appendChild(arrow);
  }
  return arrowsContainer;
}

// ==========================================
// MARK: 演出 - モンスターアイコン・バー
// ==========================================

// 敵コマンド入力時に引数にtrueを渡して一時的に反転 反転戻す時と初期処理では引数なしで通常表示
function prepareBattlePageIcons(reverseDisplay = false) {
  // 初期化で全て非表示にする 対面は削除できるが、両方ともに2体の場合残り3体の表示が残るのを防止
  for (let i = 0; i < PARTY_SIZE; i++) {
    deleteIconAndBuffDisplay(`allyBattleIcon${i}`);
    deleteIconAndBuffDisplay(`enemyBattleIcon${i}`);
  }
  for (const party of parties) {
    for (const monster of party) {
      updateBattleIcons(monster, reverseDisplay);
    }
  }
}

// 死亡処理で起動、死亡時や亡者化のicon変化処理、prepareBattlePageIconsでも起動して敵skill選択時の反転にそれを反映する
// 状態を変化させてから配列を渡せば、状態に合わせて自動的に更新
function updateBattleIcons(monster, reverseDisplay = false) {
  const upperTeamId = reverseDisplay ? 0 : 1;
  const targetElementId = reverseDisplay ? monster.reversedIconElementId : monster.iconElementId;
  const targetElement = document.getElementById(targetElementId);
  targetElement.src = monster.iconSrc;
  // 対面monsterが存在しないとき、対面のアイコンを非表示に
  if (!monster.enemies[monster.index]) {
    const enemyTargetElementId = reverseDisplay ? monster.iconElementId : monster.reversedIconElementId;
    deleteIconAndBuffDisplay(enemyTargetElementId);
  }

  targetElement.style.visibility = "visible";
  // 上側表示かつ死亡は非表示、下かつ死亡は暗転、亡者は全て中間
  if (monster.teamID === upperTeamId && monster.flags?.isDead) {
    targetElement.style.visibility = "hidden";
  } else {
    if (monster.flags?.isZombie) {
      targetElement.style.filter = "brightness(80%)"; // todo:不要か？
    } else if (!monster.flags?.isZombie && monster.teamID !== upperTeamId && monster.flags?.isDead) {
      targetElement.style.filter = "brightness(25%)";
    } else {
      targetElement.style.filter = "brightness(100%)";
    }
  }
}

function deleteIconAndBuffDisplay(elementId) {
  const elem = document.getElementById(elementId);
  if (!elem) return;
  elem.parentNode.querySelectorAll(".buffContainer").forEach((c) => c.remove());
  elem.src = "";
  elem.style.visibility = "hidden";
}

// HP,MPのテキスト表示とバーを更新する これは戦闘開始時と毎ダメージ処理後applyDamage内で起動
function updateMonsterBar(monster, displayRedBar = false, isReversed = false) {
  // IDのプレフィックスを切り替える
  let prefix = monster.teamID === 0 ? "ally" : "enemy";
  if (isReversed) {
    prefix = prefix === "ally" ? "enemy" : "ally"; // 逆転フラグがtrueならプレフィックスを反転
  }

  // 表示対象の要素を取得
  const hpBarElement = document.getElementById(`${prefix}HpBar${monster.index}`);
  const mpBarElement = document.getElementById(`${prefix}MpBar${monster.index}`);
  const hpBarInner = document.getElementById(`${prefix}HpBarInner${monster.index}`);
  const mpBarInner = document.getElementById(`${prefix}MpBarInner${monster.index}`);
  const hpBarTextElement = document.getElementById(`${prefix}HpBarText${monster.index}`);
  const mpBarTextElement = document.getElementById(`${prefix}MpBarText${monster.index}`);

  // prefixが敵かつ死亡(亡者化)している場合は非表示化
  if (prefix === "enemy" && (monster.flags.isDead || monster.flags.isZombie)) {
    hpBarElement.style.visibility = "hidden";
  } else {
    // prefixが味方の場合、または敵かつ生存しているときに、HP表示化処理と更新処理
    hpBarElement.style.visibility = "visible"; // 表示化

    // HPバーの更新
    const currentHpPercentage = parseFloat(hpBarInner.style.width); // 現在の幅を取得
    const hpPercentage = (monster.currentStatus.HP / monster.defaultStatus.HP) * 100;
    hpBarInner.style.width = `${hpPercentage}%`; // 即座に幅を更新

    // ダメージ表示
    const damageDisplayId = `${prefix}DamageDisplay${monster.index}`;
    const damageDisplay = document.getElementById(damageDisplayId);

    if (displayRedBar && damageDisplay) {
      // ダメージがある場合
      damageDisplay.style.width = `${currentHpPercentage}%`; // 赤いバーを現在のHPの長さに設定
      damageDisplay.style.transition = "none"; // 一旦トランジションを無効化
      damageDisplay.offsetWidth; // ブラウザにスタイルの適用を強制
      damageDisplay.style.transition = "width 0.2s ease-in-out"; // トランジションを有効化
      damageDisplay.style.width = `${hpPercentage}%`; // 0.2秒かけて新しいHPの長さまで縮める

      // 0.2秒後に赤いバーを非表示にする
      setTimeout(() => {
        damageDisplay.style.width = "0%";
      }, 200);
    } else {
      // ダメージがない場合
      damageDisplay.style.width = "0%"; // 赤いバーを非表示にする
      damageDisplay.style.transition = "none"; // トランジションを無効化
    }

    // テキストの更新 敵monsterはtext存在しないのでnullならば操作しない
    if (hpBarTextElement) {
      hpBarTextElement.textContent = monster.currentStatus.HP;
    }
  }

  // prefixが味方の場合のみ、MP表示化処理と更新処理
  if (prefix === "ally") {
    mpBarElement.style.visibility = "visible"; // 表示化
    const mpPercentage = (monster.currentStatus.MP / monster.defaultStatus.MP) * 100;
    mpBarInner.style.width = `${mpPercentage}%`;
    mpBarTextElement.textContent = monster.currentStatus.MP;
  }
}

// 敵skill選択時や戻す時に起動
async function setMonsterBarDisplay(isReverse = false) {
  document.querySelectorAll(".bar").forEach((bar) => {
    bar.style.visibility = "hidden";
  });
  for (const party of parties) {
    for (const monster of party) {
      updateMonsterBar(monster, false, isReverse);
      await updateMonsterBuffsDisplay(monster, isReverse);
    }
  }
}

function adjustFieldStateDisplay() {
  const fieldStateDisplay1 = document.getElementById("fieldStateDisplay1");
  const fieldStateDisplay2 = document.getElementById("fieldStateDisplay2");
  let display1Content = "";
  let display2Content = "";

  if (fieldState.psychoField) {
    display1Content = `フィールド効果無効 残り${fieldState.psychoField}ラウンド`;
  } else {
    if (fieldState.isReverse) {
      display1Content = `リバース 残り${fieldState.isReverse}ラウンド`;
    } else if (fieldState.disableReverse) {
      display1Content = `リバース無効 残り${fieldState.disableReverse}ラウンド`;
    }

    if (fieldState.isDistorted) {
      const text = `属性歪曲 残り${fieldState.isDistorted}ラウンド`;
      if (display1Content === "") {
        display1Content = text;
      } else {
        display2Content = text;
      }
    }
  }

  // display1の表示設定
  if (display1Content === "") {
    fieldStateDisplay1.style.visibility = "hidden";
  } else {
    fieldStateDisplay1.style.visibility = "visible";
    fieldStateDisplay1.textContent = display1Content;
  }

  // display2の表示設定
  if (display2Content === "") {
    fieldStateDisplay2.style.visibility = "hidden";
  } else {
    fieldStateDisplay2.style.visibility = "visible";
    fieldStateDisplay2.textContent = display2Content;
  }
}

// allのyes btnと、skillTarget選択後に起動する場合、+=1された次のモンスターをstickOut
// backBtnとprepareBattleで起動する場合、-1された相手もしくは0の状態でstickOut
// 一旦全削除用function、コマンド選択終了時にも起動
function removeAllStickOut() {
  const allMonsterIconsToStickOut = document.querySelectorAll(".battleIconWrapper");
  allMonsterIconsToStickOut.forEach((monsterIcon) => {
    monsterIcon.classList.remove("stickOut");
  });
}

// 防御の引っ込みを消す ターン終了時に起動 死亡時は個別に削除
function removeAllRecede() {
  const allMonsterIconsToRecede = document.querySelectorAll(".battleIconWrapper");
  allMonsterIconsToRecede.forEach((monsterIcon) => {
    monsterIcon.classList.remove("recede");
  });
}

// 現在選択中のmonster imgにclass:stickOutを付与
function adjustMonsterIconStickOut() {
  removeAllStickOut();
  const targetBattleIconToStickOut = document.getElementById(`allyBattleIcon${currentMonsterIndex}`);
  targetBattleIconToStickOut.parentNode.classList.add("stickOut");
}

// ==========================================
// MARK: 演出 - バフアイコン
// ==========================================

async function updateMonsterBuffsDisplay(monster, isReversed = false) {
  // 前回のタイマーをクリア
  stopBuffDisplayLoop(monster);

  let wrapper = document.getElementById(monster.iconElementId).parentElement;
  let newId = monster.iconElementId;
  if (isReversed) {
    // monster.iconElementId を入れ替える
    newId = monster.iconElementId.includes("ally") ? monster.iconElementId.replace("ally", "enemy") : monster.iconElementId.replace("enemy", "ally");
    // wrapper を新しい要素の親要素に置き換える
    wrapper = document.getElementById(newId).parentElement;
  }

  // buffContainerを初回のみ生成
  let buffContainer = wrapper.querySelector(".buffContainer");
  if (!buffContainer) {
    buffContainer = document.createElement("div");
    buffContainer.classList.add("buffContainer");
    wrapper.appendChild(buffContainer);
  }

  // buffIconを初回のみ生成
  let buffIcons = buffContainer.querySelectorAll(".buffIcon");
  if (buffIcons.length === 0) {
    for (let i = 0; i < 3; i++) {
      const buffIcon = document.createElement("img");
      buffIcon.classList.add("buffIcon");
      buffContainer.appendChild(buffIcon);
      buffIcons = buffContainer.querySelectorAll(".buffIcon"); // 再取得
    }
  }

  // 関数実行時に一旦全て非表示化
  buffIcons.forEach((icon) => (icon.style.display = "none"));

  // isDeadの場合、すべてのbuffIconを非表示化
  if (monster.flags.isDead) {
    let iconIndex = 0;
    // 味方側の場合 棺桶、蘇生封じ の順に表示
    if (newId.includes("ally")) {
      buffIcons[iconIndex].src = "images/buffIcons/isDead.png";
      buffIcons[iconIndex].style.display = "block";
      iconIndex++;
      if (monster.buffs.reviveBlock) {
        buffIcons[iconIndex].src = monster.buffs.reviveBlock.unDispellableByRadiantWave ? "images/buffIcons/reviveBlockunDispellableByRadiantWave.png" : "images/buffIcons/reviveBlock.png";
        buffIcons[iconIndex].style.display = "block";
        iconIndex++;
      }
    }
    return;
  }

  // 亡者の場合、敵側のみすべてのbuffIconを非表示化 味方側は一部制限をして通常通り表示
  if (monster.flags.isZombie && newId.includes("enemy")) {
    return;
  }

  // 画像が存在するバフのデータのみを格納する配列
  const activeBuffs = [];
  for (const buffKey in monster.buffs) {
    // 亡者時は 亡者時付与可能バフまたは指定されたバフのみ表示 蘇生封じ ファラオなど
    const availableBuffsForZombie = ["reviveBlock", "powerCharge", "isUnbreakable", "pharaohPower", "mindBarrier"];
    if (monster.flags.isZombie && !(monster.buffs[buffKey]?.zombieBuffable || availableBuffsForZombie.includes(buffKey))) {
      continue;
    }
    // 基本のアイコンパス これを編集
    let iconSrc = `images/buffIcons/${buffKey}.png`;

    // 指定アイコン処理 (最優先)
    if (monster.buffs[buffKey]?.iconSrc) {
      iconSrc = `images/buffIcons/${monster.buffs[buffKey]?.iconSrc}.png`;
    } else if (buffKey === "slashReflection" && monster.buffs.slashReflection.isKanta) {
      // アタカン処理
      iconSrc = "images/buffIcons/atakan.png";
    } else if (buffKey === "isUnbreakable" && monster.buffs.isUnbreakable.isBroken) {
      // くじけぬ砕き処理
      iconSrc = "images/buffIcons/brokenHeart.png";
    } else if (buffKey === "countDown") {
      // カウントダウン処理
      const ifUnDispellableByRadiantWave = monster.buffs.countDown.unDispellableByRadiantWave ? "unDispellableByRadiantWave" : "";
      iconSrc = `images/buffIcons/countDown${monster.buffs.countDown.count}${ifUnDispellableByRadiantWave}.png`;
    } else if (buffKey === "zakiResistance" && monster.buffs.zakiResistance && monster.buffs.zakiResistance.strength < 0) {
      // ザキ耐性処理
      iconSrc = "images/buffIcons/zakiResistancestr-1.png";
    } else {
      // 指定以外の場合、keepOnDeath, divineDispellable, unDispellableByRadiantWave, strength の順に確認
      const buffAttributes = ["keepOnDeath", "unDispellable", "divineDispellable", "unDispellableByRadiantWave", "strength"];
      for (const prop of buffAttributes) {
        if (monster.buffs[buffKey]?.[prop] !== undefined) {
          const tempSrc = `images/buffIcons/${buffKey}${prop === "strength" ? "str" + monster.buffs[buffKey][prop] : prop}.png`;
          if (await imageExists(tempSrc)) {
            // 対応するアイコンが存在すればパスを更新して離脱
            iconSrc = tempSrc;
            break;
          }
        }
      }
    }

    // 画像が存在する場合は、activeBuffsにバフデータを追加
    if (await imageExists(iconSrc)) {
      activeBuffs.push({ key: buffKey, src: iconSrc });
    }
  }

  // みがわりアイコンをpush
  if (monster.flags.hasSubstitute) {
    activeBuffs.push({ key: "hasSubstitute", src: "images/buffIcons/hasSubstitute.png" });
  }
  if (monster.flags.isSubstituting) {
    activeBuffs.push({ key: "isSubstituting", src: "images/buffIcons/isSubstituting.png" });
  }
  // 天の竜気アイコンをpush
  if (monster.buffs.dragonPreemptiveAction) {
    activeBuffs.push({ key: "dragonPreemptiveAction", src: `images/buffIcons/dragonPreemptiveAction${monster.buffs.dragonPreemptiveAction.strength}.png` });
  }
  // 石化封じアイコンをpush
  if (fieldState.stonedBlock || monster.buffs.stoneBarrier) {
    activeBuffs.push({ key: "stonedBlock", src: "images/buffIcons/stonedBlock.png" });
  }
  // 亡者アイコンを先頭に挿入
  if (monster.flags.isZombie) {
    activeBuffs.unshift({ key: "isZombie", src: "images/buffIcons/isZombie.png" });
  }

  showNextBuffs(monster, buffIcons, activeBuffs);
}

function showNextBuffs(monster, buffIcons, activeBuffs, buffIndex = 0) {
  buffIcons.forEach((icon) => (icon.style.display = "none"));

  const startIndex = buffIndex * 3;
  const buffsToShow = activeBuffs.slice(startIndex, startIndex + 3);

  buffsToShow.forEach((buff, index) => {
    const buffIcon = buffIcons[index];
    buffIcon.src = buff.src;
    buffIcon.style.scale = adjustBuffSize(buff.src) ? "0.93" : "1";
    buffIcon.style.display = "block";
  });

  if (activeBuffs.length > 3) {
    const nextIndex = (buffIndex + 1) % Math.ceil(activeBuffs.length / 3);
    stopBuffDisplayLoop(monster);
    buffDisplayTimers.set(
      monster,
      setTimeout(() => showNextBuffs(monster, buffIcons, activeBuffs, nextIndex), 600),
    );
  }
}

function adjustBuffSize(buffSrc) {
  const smallBuffSrcList = [
    "images/buffIcons/breathBarrierstr2.png",
    "images/buffIcons/breathBarrierstr-1.png",
    "images/buffIcons/breathBarrierstr-2.png",
    "images/buffIcons/iceResistancestr-3.png",
    "images/buffIcons/choRyuouLevelstr3.png",
    "images/buffIcons/choRyuouLevelstr2.png",
    "images/buffIcons/iceResistancestr-2.png",
    "images/buffIcons/windResistancestr-2.png",
    "images/buffIcons/windResistancestr-3.png",
    "images/buffIcons/iceResistancestr-1.png",
    "images/buffIcons/windResistancestr-1.png",
    "images/buffIcons/lightResistancestr-3.png",
    "images/buffIcons/lightResistancestr-2.png",
    "images/buffIcons/darkResistancestr-3.png",
    "images/buffIcons/lightResistancestr-1.png",
    "images/buffIcons/thunderResistancestr-3.png",
    "images/buffIcons/thunderResistancestr-2.png",
    "images/buffIcons/darkResistancestr-1.png",
    "images/buffIcons/fireResistancestr-3.png",
    "images/buffIcons/thunderResistancestr-1.png",
    "images/buffIcons/spdUpkeepOnDeathstr2.png",
    "images/buffIcons/intUpstr-2.png",
    "images/buffIcons/powerWeaken.png",
    "images/buffIcons/fireBreakBoost.png",
    "images/buffIcons/choRyuouLevelstr1.png",
    "images/buffIcons/dragonPreemptiveAction6.png",
    "images/buffIcons/dragonPreemptiveAction8.png",
    "images/buffIcons/pharaohPower.png",
    "images/buffIcons/dragonPreemptiveAction9.png",
    "images/buffIcons/dragonPreemptiveAction7.png",
    "images/buffIcons/intUpstr-1.png",
    "images/buffIcons/defUpstr-1.png",
    "images/buffIcons/paralyzedBreakstr2.png",
    "images/buffIcons/masostr5.png",
    "images/buffIcons/spdUpstr-2.png",
    "images/buffIcons/baikistr-1.png",
    "images/buffIcons/baikistr-2.png",
    "images/buffIcons/iburuSpdUp.png",
    "images/buffIcons/masostr3.png",
    "images/buffIcons/masostr2.png",
    "images/buffIcons/masostr4.png",
    "images/buffIcons/masostr1.png",
    "images/buffIcons/poisonedunDispellableByRadiantWave.png",
    "images/buffIcons/spellSeal.png",
    "images/buffIcons/allElementalBarrierstr0.5.png",
    "images/buffIcons/martialSeal.png",
    "images/buffIcons/murakumo.png",
    "images/buffIcons/healBlockkeepOnDeath.png",
    "images/buffIcons/darkBuffstr0.6.png",
    "images/buffIcons/darkBuffstr0.4.png",
    "images/buffIcons/darkBuffstr0.2.png",
    "images/buffIcons/protectiondivineDispellablestr0.4.png",
    "images/buffIcons/protectiondivineDispellablestr0.34.png",
    "images/buffIcons/aiPursuitCommand.png",
    "images/buffIcons/abanPreemptive.png",
    "images/buffIcons/prismVeilstr1.png",
    "images/buffIcons/dotMPDamage.png",
    "images/buffIcons/MPabsorption.png",
    "images/buffIcons/slashBarrierstr-1.png",
    "images/buffIcons/slashBarrierstr-2.png",
    "images/buffIcons/ioBooststr0.2.png",
    "images/buffIcons/breathSeal.png",
    "images/buffIcons/danceSeal.png",
  ];
  if (smallBuffSrcList.includes(buffSrc)) {
    return true;
  } else {
    return false;
  }
}

function stopBuffDisplayLoop(monster) {
  const timerId = buffDisplayTimers.get(monster);
  if (timerId) {
    clearTimeout(timerId);
    buffDisplayTimers.delete(monster);
  }
}

// ==========================================
// MARK: 演出 - ダメージ・反射・障壁・連携
// ==========================================

function removeDamageEffect(el) {
  el.getAnimations({ subtree: true }).forEach((animation) => animation.cancel());
  el.remove();
}

function displayDamage(monster, damage, resistance = 1, isMPdamage = false, reducedByElementalShield = false, isCriticalHit = false) {
  const monsterIcon = document.getElementById(monster.iconElementId);

  if (damage === 0 && !reducedByElementalShield && resistance !== -1) {
    // 回復ではなく、障壁以外でダメージ0の場合はmissを表示
    const missImage = document.createElement("img");
    missImage.classList.add("damage-effect");
    missImage.src = "images/systems/miss.png";
    missImage.style.position = "absolute";
    missImage.style.width = monsterIcon.offsetWidth + "px";
    missImage.style.height = "auto";
    missImage.style.top = "50%";
    missImage.style.left = "50%";
    missImage.style.transform = "translate(-50%, -50%)";
    missImage.style.pointerEvents = "none";
    monsterIcon.parentElement.appendChild(missImage);

    // missImageのアニメーション
    missImage.animate([{ transform: "translate(-50%, -50%)" }, { transform: "translate(-50%, -50%) translateY(-15%)" }, { transform: "translate(-50%, -50%)" }], {
      duration: 80,
      delay: 60,
      easing: "ease-in-out",
    });

    setTimeout(() => removeDamageEffect(missImage), 60 + 80 + 200);
  } else {
    // ミス以外の場合、ダメージ/回復画像と数値を表示 回復0や障壁0を含む
    // ダメージ効果画像と数値画像をまとめる全体コンテナを作成
    const damageEffectContainer = document.createElement("div");
    damageEffectContainer.classList.add("damage-effect");
    damageEffectContainer.style.position = "absolute";
    damageEffectContainer.style.top = "50%";
    damageEffectContainer.style.left = "50%";
    damageEffectContainer.style.transform = "translate(-50%, -50%)";
    damageEffectContainer.style.pointerEvents = "none";

    // ダメージ数値のコンテナ部分
    const damageContainer = document.createElement("div");
    damageContainer.style.position = "relative";
    damageContainer.style.display = "flex";
    damageContainer.style.justifyContent = "center";

    // ダメージ/回復効果画像を設定
    let effectImagePath = "";
    if (resistance === -1) {
      // 回復の場合
      effectImagePath = isMPdamage ? "images/systems/effectImages/MPRecovery.png" : "images/systems/effectImages/HPRecovery.png";
    } else {
      // ダメージの場合
      effectImagePath = isMPdamage
        ? "images/systems/effectImages/enemyDamaged.png" // MPDamaged?
        : monster.teamID === 0
          ? "images/systems/effectImages/allyDamaged.png"
          : "images/systems/effectImages/enemyDamaged.png";

      // 耐性によって画像を変更 (HPダメージの場合のみ)
      if (!isMPdamage) {
        if (resistance === 1.5) {
          effectImagePath = monster.teamID === 0 ? "images/systems/effectImages/allyDamagedWeakness.png" : "images/systems/effectImages/enemyDamagedWeakness.png";
        } else if (resistance === 2) {
          effectImagePath = monster.teamID === 0 ? "images/systems/effectImages/allyDamagedSuperWeakness.png" : "images/systems/effectImages/enemyDamagedSuperWeakness.png";
        } else if (resistance === 2.5) {
          effectImagePath = monster.teamID === 0 ? "images/systems/effectImages/allyDamagedUltraWeakness.png" : "images/systems/effectImages/enemyDamagedUltraWeakness.png";
        }
      }
    }
    // 効果画像部分
    const effectImage = document.createElement("img");
    effectImage.src = effectImagePath;
    effectImage.style.position = "absolute";
    let scale = 1;
    if (resistance > 1.4 || (isCriticalHit && resistance !== -1)) {
      scale = 2;
    } else if (resistance === -1) {
      scale = 0.8;
    }
    effectImage.style.width = monsterIcon.offsetWidth * scale + "px";
    effectImage.style.height = "auto";
    // effectImage を damageEffectContainer の中心に配置
    effectImage.style.top = "50%";
    effectImage.style.left = "50%";
    effectImage.style.transform = "translate(-50%, -50%)";

    // 既に表示されているダメージエフェクトがある場合はランダムな位置にずらす
    const existingDamageEffects = monsterIcon.parentElement.querySelectorAll(".damage-effect").length;
    if (resistance !== -1 && existingDamageEffects > 0) {
      const randomOffsetX = Math.floor(Math.random() * 21) - 10; // -10px から 10px までのランダムな値
      const randomOffsetY = Math.floor(Math.random() * 21) - 10;
      damageEffectContainer.style.transform = `translate(-50%, -50%) translate(${randomOffsetX}px, ${randomOffsetY}px)`; // コンテナごとずらす
    }

    // isCriticalHitがtrueのとき文字列を表示
    if (isCriticalHit && !isMPdamage && resistance !== -1) {
      const criticalTextContainer = document.createElement("div");
      criticalTextContainer.style.position = "absolute";
      criticalTextContainer.style.whiteSpace = "nowrap";
      criticalTextContainer.style.top = "-250%"; // 効果画像の上部に配置
      criticalTextContainer.style.left = "50%";
      criticalTextContainer.style.textAlign = "center"; // 文字列を中央揃え
      criticalTextContainer.style.textShadow =
        "black 0.3px 0px 0.7px, black -0.3px 0px 0.7px, black 0px -0.3px 0.7px, black 0px 0.3px 0.7px, black 0.3px 0.3px 0.7px, black -0.3px 0.3px 0.7px, black 0.3px -0.3px 0.7px, black -0.3px -0.3px 0.7px";
      criticalTextContainer.style.fontFamily = "Hiragino Maru Gothic ProN";
      criticalTextContainer.style.fontSize = "1rem"; // フォントサイズを調整
      criticalTextContainer.style.fontWeight = "bold"; // 太字に
      criticalTextContainer.style.transform = "translateX(-50%) rotate(-5deg)";
      criticalTextContainer.style.zIndex = "5";
      const firstLine = document.createElement("div");
      const secondLine = document.createElement("div");
      if (monster.teamID === 1) {
        firstLine.textContent = "かいしんの";
        criticalTextContainer.style.color = "#1fbaf8";
        effectImage.src = "images/systems/effectImages/enemyDamagedCritical.png";
      } else {
        firstLine.textContent = "つうこんの";
        criticalTextContainer.style.color = "#e14f1e";
        effectImage.src = "images/systems/effectImages/allyDamagedCritical.png";
      }
      secondLine.textContent = "いちげき !!";
      secondLine.style.marginTop = "-5px";
      criticalTextContainer.appendChild(firstLine);
      criticalTextContainer.appendChild(secondLine);
      damageEffectContainer.appendChild(criticalTextContainer); // コンテナに追加
    }

    // 子要素を追加
    damageEffectContainer.appendChild(effectImage);
    damageEffectContainer.appendChild(damageContainer);
    monsterIcon.parentElement.appendChild(damageEffectContainer);

    // ダメージ/回復量の数値画像を生成
    const digits = Math.abs(damage).toString().split("");
    for (let i = 0; i < digits.length; i++) {
      const digitImage = document.createElement("img");
      digitImage.src =
        resistance === -1
          ? isMPdamage
            ? `images/systems/MPRecoveryNumbers/${digits[i]}.png`
            : `images/systems/HPRecoveryNumbers/${digits[i]}.png`
          : isMPdamage
            ? `images/systems/MPDamageNumbers/${digits[i]}.png`
            : `images/systems/HPDamageNumbers/${digits[i]}.png`;
      digitImage.style.maxWidth = "60%";
      if (resistance > 1.4) {
        digitImage.style.maxWidth = "80%";
      }
      digitImage.style.height = "auto";
      digitImage.style.marginLeft = "-1.5px";
      digitImage.style.marginRight = "-1.5px";
      damageContainer.appendChild(digitImage);

      // 各数字のアニメーション（Web Animations APIでネストタイマーと残像を防止）
      digitImage.animate([{ transform: "translateY(0)" }, { transform: "translateY(-15%)" }, { transform: "translateY(-50%)" }, { transform: "translateY(-15%)" }, { transform: "translateY(0)" }], {
        duration: 120,
        delay: i * 30,
        easing: "ease-in-out",
      });
    }

    // ダメージ/回復表示を消去（全桁アニメ終了から140ms後）
    setTimeout(() => removeDamageEffect(damageEffectContainer), digits.length * 30 + 120 + 140);
  }
}

function addMirrorEffect(targetImageId) {
  // 対象の画像要素を取得
  const targetImage = document.getElementById(targetImageId);

  // ミラー要素を作成
  const mirror = document.createElement("div");
  mirror.style.position = "absolute";
  mirror.style.top = "-15%";
  mirror.style.width = "130%";
  mirror.style.height = "130%";
  mirror.style.borderRadius = "50%";
  mirror.style.overflow = "hidden";

  // 縁の要素を作成
  const border = document.createElement("div");
  border.style.position = "absolute";
  border.style.top = "0";
  border.style.left = "0";
  border.style.width = "100%";
  border.style.height = "100%";
  border.style.borderRadius = "50%";
  border.style.border = "3px solid #fffcfb";
  border.style.boxSizing = "border-box";
  mirror.appendChild(border);

  // 内側の要素を作成
  const inner = document.createElement("div");
  inner.style.position = "absolute";
  inner.style.top = "0";
  inner.style.left = "0";
  inner.style.width = "100%";
  inner.style.height = "100%";
  inner.style.backgroundColor = "#9347d1";
  inner.style.opacity = "0.8";
  inner.style.mixBlendMode = "screen"; // 透過しながら光らせる効果
  mirror.appendChild(inner);

  // ミラー要素を画像要素の親に追加
  targetImage.parentNode.appendChild(mirror);
  // 300msかけてフェードアウト
  setTimeout(() => {
    inner.style.transition = "opacity 0.5s ease-in-out";
    inner.style.opacity = "0";
    // 縁を狭めるアニメーション
    border.style.transition = "border-width 0.5s ease-in-out"; // border-width をアニメーション
    border.style.borderWidth = "2px"; // 縁の幅を 0px に
  }, 0);

  // 完全に消えたら要素を削除
  setTimeout(() => {
    mirror.remove();
  }, 300);
}

function addHexagonShine(targetElementId, cracked = false) {
  const targetElement = document.getElementById(targetElementId);
  if (!targetElement) {
    console.error("Target element not found.");
    return;
  }

  const hexagon = document.createElement("div");
  hexagon.style.position = "absolute";
  hexagon.style.width = "180%";
  hexagon.style.height = "180%";
  hexagon.style.top = "-45%";
  hexagon.style.clipPath = "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)";
  hexagon.style.backgroundColor = "white";
  hexagon.style.opacity = "0.8";
  hexagon.style.mixBlendMode = "screen";
  hexagon.style.transformOrigin = "center"; // 回転の中心を設定

  targetElement.parentNode.appendChild(hexagon);

  hexagon.style.overflow = "hidden"; // 追加: ひび割れがクリップされないようにする

  if (cracked) {
    hexagon.style.opacity = "1";
    const cracks = document.createElement("div");
    cracks.style.position = "absolute";
    cracks.style.width = "100%";
    cracks.style.height = "100%";
    cracks.style.top = "0";
    cracks.style.left = "0";
    cracks.style.overflow = "visible"; // 追加: ひび割れがクリップされないようにする

    const numCracks = 20;
    for (let i = 0; i < numCracks; i++) {
      const crack = document.createElement("div");
      crack.style.position = "absolute";
      crack.style.width = "2px";
      crack.style.height = 50 + Math.random() * 20 + "%"; // ひびの長さを50%~70%でランダムに
      crack.style.background = "rgba(0, 0, 0, 0.3)";
      crack.style.transformOrigin = "bottom";
      crack.style.left = "calc(50% - 1px)";
      crack.style.bottom = "50%";

      const angle = (360 / numCracks) * i + Math.random() * 5 - 2.5; // ランダムな角度のずれを追加
      crack.style.transform = `rotate(${angle}deg)`;
      cracks.appendChild(crack);
    }
    hexagon.appendChild(cracks);
  }

  let timeOutDuration = 0;
  if (cracked) {
    hexagon.style.transition = "opacity 0.3s ease-in-out, transform 0.3s ease-in-out";
    timeOutDuration = 200;
  } else {
    hexagon.style.transition = "opacity 0.5s ease-in-out, transform 0.5s ease-in-out"; // もと0.5
    timeOutDuration = 300;
  }

  setTimeout(() => {
    hexagon.style.opacity = "0";
    if (cracked) {
      hexagon.style.transform = "scale(1.3)"; // 少し拡大しながら消える
    }
  }, 0);

  setTimeout(() => {
    hexagon.remove();
  }, timeOutDuration);
}

function showCooperationEffect(currentTeamID, cooperationAmount) {
  const cooperationDisplayContainer = document.getElementById("cooperationDisplayContainer");
  const cooperationAmountSpan = document.getElementById("cooperationAmount");
  const cooperationMultiplierSpan = document.getElementById("cooperationMultiplier");

  // 連携数、倍率を設定
  cooperationAmountSpan.textContent = cooperationAmount;
  cooperationMultiplierSpan.textContent = getCooperationMultiplier(cooperationAmount);

  // 敵の場合色変更
  if (currentTeamID === 0) {
    cooperationDisplayContainer.style.color = "#ffaf06";
  } else {
    cooperationDisplayContainer.style.color = "#e72e2c";
  }

  // 初期状態：左に隠れている状態にする
  cooperationDisplayContainer.style.transform = "translateX(-100%)";
  cooperationDisplayContainer.style.visibility = "visible"; // 表示化

  // アニメーション開始：左からスライドイン
  setTimeout(() => {
    // 少し遅らせてアニメーションを滑らかにする
    cooperationDisplayContainer.style.transition = "transform 0.1s ease-in-out"; // transitionを追加
    cooperationDisplayContainer.style.transform = "translateX(0)";
  }, 10);

  // 一定時間後に非表示にする
  setTimeout(() => {
    cooperationDisplayContainer.style.transition = "opacity 0.1s ease-in-out"; // opacityのみtransitionを設定
    cooperationDisplayContainer.style.opacity = "0";

    cooperationDisplayContainer.addEventListener(
      "transitionend",
      function () {
        cooperationDisplayContainer.style.visibility = "hidden";
        cooperationDisplayContainer.style.opacity = "1";
        cooperationDisplayContainer.style.transition = ""; // transitionをリセット
      },
      { once: true },
    );
  }, 500);
}

// ==========================================
// MARK: 演出 - 画像プリロード
// ==========================================

async function imageExists(imageUrl) {
  // 画像のURLごとにキャッシュを保持
  if (!(imageUrl in imageCache)) {
    imageCache[imageUrl] = new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = imageUrl;
    });
  }
  return await imageCache[imageUrl];
}

// 先に読み込み
function preloadBuffImages() {
  if (hasPreloadedImages) {
    return;
  } else {
    const imageUrls = [
      "images/buffIcons/isUnbreakable.png",
      "images/buffIcons/allElementalBoost.png",
      "images/buffIcons/deathAbility.png",
      "images/buffIcons/confusionBarrier.png",
      "images/buffIcons/mindBarrier.png",
      "images/buffIcons/protectiondivineDispellable.png",
      "images/buffIcons/mindAndSealBarrier.png",
      "images/buffIcons/demonKingBarrier.png",
      "images/buffIcons/martialReflection.png",
      "images/buffIcons/spdUpstr1.png",
      "images/buffIcons/angelMark.png",
      "images/buffIcons/breathCharge.png",
      "images/buffIcons/allElementalBreak.png",
      "images/buffIcons/fireGuardstr0.5.png",
      "images/buffIcons/preemptiveAction.png",
      "images/buffIcons/powerCharge.png",
      "images/buffIcons/dodgeBuffstr1.png",
      "images/buffIcons/spellBarrierstr1.png",
      "images/buffIcons/fireResistancestr-1.png",
      "images/buffIcons/reviveBlock.png",
      "images/buffIcons/autoRevivedivineDispellable.png",
      "images/buffIcons/protectionstr0.5.png",
      "images/buffIcons/elementalShieldDark.png",
      "images/buffIcons/damageLimitstr250.png",
      "images/buffIcons/atakan.png",
      "images/buffIcons/slashEvasion.png",
      "images/buffIcons/spellEvasion.png",
      "images/buffIcons/anchorAction.png",
      "images/buffIcons/controlOfRapu.png",
      "images/buffIcons/breathEvasion.png",
      "images/buffIcons/autoRadiantWave.png",
      "images/buffIcons/martialBarrierstr1.png",
      "images/buffIcons/slashBarrierstr1.png",
      "images/buffIcons/breathReflection.png",
      "images/buffIcons/slashBarrierstr2.png",
      "images/buffIcons/paralyzeBarrier.png",
      "images/buffIcons/danceEvasion.png",
      "images/buffIcons/tabooSeal.png",
      "images/buffIcons/aiExtraAttacks.png",
      "images/buffIcons/goddessLightMetal.png",
      "images/buffIcons/sleepBarrier.png",
      "images/buffIcons/continuousHealing.png",
      "images/buffIcons/goragoAtk.png",
      "images/buffIcons/spellReflection.png",
      "images/buffIcons/goragoSpd.png",
      "images/buffIcons/baikikeepOnDeath.png",
      "images/buffIcons/spdUpstr2.png",
      "images/buffIcons/spdUpkeepOnDeath.png",
      "images/buffIcons/goddessDefUp.png",
      "images/buffIcons/continuousMPHealing.png",
      "images/buffIcons/defUpstr1.png",
      "images/buffIcons/spellBarrierstr2.png",
      "images/buffIcons/defUpkeepOnDeath.png",
      "images/buffIcons/martialBarrierstr2.png",
      "images/buffIcons/poisoned.png",
      "images/buffIcons/poisonDepthstr3.png",
      "images/buffIcons/pharaohPower.png",
      "images/buffIcons/sacredBarrier.png",
      "images/buffIcons/protectionstr0.2.png",
      "images/buffIcons/slashReflection.png",
      "images/buffIcons/castleDefUp.png",
      "images/buffIcons/zakiResistancestr-1.png",
      "images/buffIcons/darkBreakBoost.png",
      "images/buffIcons/baikistr-1.png",
      "images/buffIcons/martialEvasion.png",
      "images/buffIcons/intUpstr-1.png",
      "images/buffIcons/spellBarrierstr-1.png",
      "images/buffIcons/manaBoost.png",
      "images/buffIcons/crimsonMist.png",

      "images/buffIcons/baikistr1.png",
      "images/buffIcons/baikistr2.png",
      "images/buffIcons/defUpstr2.png",
      "images/buffIcons/intUpstr1.png",
      "images/buffIcons/intUpstr2.png",
    ];
    imageUrls.forEach((imageUrl) => {
      const img = new Image();
      img.src = imageUrl;
    });
  }
}

// 後で読み込み
function preloadImages() {
  if (hasPreloadedImages) {
    return;
  } else {
    const imageUrls = [
      "images/systems/miss.png",
      "images/systems/effectImages/allyDamaged.png",
      "images/systems/effectImages/allyDamagedCritical.png",
      "images/systems/effectImages/allyDamagedSuperWeakness.png",
      "images/systems/effectImages/allyDamagedUltraWeakness.png",
      "images/systems/effectImages/allyDamagedWeakness.png",
      "images/systems/effectImages/enemyDamaged.png",
      "images/systems/effectImages/enemyDamagedCritical.png",
      "images/systems/effectImages/enemyDamagedSuperWeakness.png",
      "images/systems/effectImages/enemyDamagedUltraWeakness.png",
      "images/systems/effectImages/enemyDamagedWeakness.png",
      "images/systems/effectImages/HPRecovery.png",
      "images/systems/effectImages/MPRecovery.png",
      "images/systems/HPDamageNumbers/0.png",
      "images/systems/HPDamageNumbers/1.png",
      "images/systems/HPDamageNumbers/2.png",
      "images/systems/HPDamageNumbers/3.png",
      "images/systems/HPDamageNumbers/4.png",
      "images/systems/HPDamageNumbers/5.png",
      "images/systems/HPDamageNumbers/6.png",
      "images/systems/HPDamageNumbers/7.png",
      "images/systems/HPDamageNumbers/8.png",
      "images/systems/HPDamageNumbers/9.png",
      "images/systems/HPRecoveryNumbers/0.png",
      "images/systems/HPRecoveryNumbers/1.png",
      "images/systems/HPRecoveryNumbers/2.png",
      "images/systems/HPRecoveryNumbers/3.png",
      "images/systems/HPRecoveryNumbers/4.png",
      "images/systems/HPRecoveryNumbers/5.png",
      "images/systems/HPRecoveryNumbers/6.png",
      "images/systems/HPRecoveryNumbers/7.png",
      "images/systems/HPRecoveryNumbers/8.png",
      "images/systems/HPRecoveryNumbers/9.png",
      "images/systems/MPRecoveryNumbers/0.png",
      "images/systems/MPRecoveryNumbers/1.png",
      "images/systems/MPRecoveryNumbers/2.png",
      "images/systems/MPRecoveryNumbers/3.png",
      "images/systems/MPRecoveryNumbers/4.png",
      "images/systems/MPRecoveryNumbers/5.png",
      "images/systems/MPRecoveryNumbers/6.png",
      "images/systems/MPRecoveryNumbers/7.png",
      "images/systems/MPRecoveryNumbers/8.png",
      "images/systems/MPRecoveryNumbers/9.png",

      "images/skillTypeIcons/breath_abnormality.png",
      "images/skillTypeIcons/breath_attack.png",
      "images/skillTypeIcons/breath_special.png",
      "images/skillTypeIcons/dance_abnormality.png",
      "images/skillTypeIcons/dance_attack.png",
      "images/skillTypeIcons/dance_heal.png",
      "images/skillTypeIcons/dance_special.png",
      "images/skillTypeIcons/dance_support.png",
      "images/skillTypeIcons/martial_abnormality.png",
      "images/skillTypeIcons/martial_attack.png",
      "images/skillTypeIcons/martial_heal.png",
      "images/skillTypeIcons/martial_special.png",
      "images/skillTypeIcons/martial_support.png",
      "images/skillTypeIcons/ritual_abnormality.png",
      "images/skillTypeIcons/ritual_attack.png",
      "images/skillTypeIcons/ritual_heal.png",
      "images/skillTypeIcons/ritual_special.png",
      "images/skillTypeIcons/slash_abnormality.png",
      "images/skillTypeIcons/slash_attack.png",
      "images/skillTypeIcons/slash_special.png",
      "images/skillTypeIcons/spell_abnormality.png",
      "images/skillTypeIcons/spell_attack.png",
      "images/skillTypeIcons/spell_heal.png",
      "images/skillTypeIcons/spell_special.png",
      "images/skillTypeIcons/spell_support.png",
    ];
    imageUrls.forEach((imageUrl) => {
      const img = new Image();
      img.src = imageUrl;
    });
    // global変数で管理
    hasPreloadedImages = true;
  }
}

// ==========================================
// MARK: 演出 - BGM制御（YouTube API）
// ==========================================

function onYouTubeIframeAPIReady() {
  YTplayer = new YT.Player("YTbgm", {
    events: {
      onReady: function () {
        console.log("Player is ready");
        iframe = document.getElementById("YTbgm"); // iframe要素を取得
      },
    },
  });
}

function toggleBGM() {
  if (YTplayer) {
    if (YTplayer.getPlayerState() === YT.PlayerState.PLAYING) {
      stopBGM();
    } else {
      playBGM();
    }
  }
}

function playBGM() {
  if (YTplayer) {
    if (document.getElementById("enableBGMCheckbox").checked) {
      YTplayer.seekTo(0); // 動画の先頭にシーク
      YTplayer.playVideo();
      if (iframe) {
        iframe.blur();
      }
    }
  }
}

function stopBGM() {
  if (YTplayer && YTplayer.getPlayerState() === YT.PlayerState.PLAYING) {
    const initialVolume = YTplayer.getVolume(); // フェードアウト開始時のボリュームを保存
    let volume = initialVolume;
    const fadeOutInterval = 50; // フェードアウト間隔（ミリ秒）
    const fadeOutStep = 5; // ボリュームを減らすステップ

    let fadeOut = setInterval(() => {
      if (volume > 0) {
        volume = Math.max(0, volume - fadeOutStep); // ボリュームを減らす
        YTplayer.setVolume(volume);
      } else {
        clearInterval(fadeOut); // フェードアウト終了
        YTplayer.pauseVideo();
        if (iframe) {
          iframe.blur();
        }
        YTplayer.setVolume(initialVolume); // ボリュームを元に戻す
      }
    }, fadeOutInterval);
  }
}

// ==========================================
// MARK: 初期化処理
// ==========================================
// YouTube Iframe API をロード
const tag = document.createElement("script");
tag.src = "https://www.youtube.com/iframe_api";
const firstScriptTag = document.getElementsByTagName("script")[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);

// localStorageから編成を復元（未保存・失敗時は初期描画）
if (!loadPartiesFromStorage()) {
  renderPartyView();
}

// ゲームルールのチェックボックスを生成
document.addEventListener("DOMContentLoaded", generateGameRuleCheckboxes);
