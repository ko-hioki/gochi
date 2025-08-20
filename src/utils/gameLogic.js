// 進化形態の定義
const EVOLUTION_FORMS = {
  // 基本形態（レベル1-2）
  basic: {
    butsu: { name: 'ちび大仏', symbol: '🏛️', description: 'まだ小さな大仏の赤ちゃん' },
    shirasu: { name: 'ちびしらす', symbol: '🐟', description: 'まだ小さなしらすの赤ちゃん' },
    ajisai: { name: 'つぼみ姫', symbol: '🌸', description: 'まだつぼみの紫陽花の赤ちゃん' }
  },
  
  // 第一進化（レベル3-5）
  teen: {
    // 体力特化
    warrior: {
      butsu: { name: '修行大仏', symbol: '💪', description: '修行を積んだ力強い大仏' },
      shirasu: { name: '元気しらす', symbol: '🏃', description: 'パワフルに泳ぎ回るしらす' },
      ajisai: { name: '野生紫陽花', symbol: '🌿', description: '逞しく育った野生の紫陽花' }
    },
    // 知力特化
    scholar: {
      butsu: { name: '学問大仏', symbol: '📚', description: '学問に励む賢い大仏' },
      shirasu: { name: '博士しらす', symbol: '🎓', description: '海の知識に詳しいしらす' },
      ajisai: { name: '古典紫陽花', symbol: '📜', description: '古い伝統を知る紫陽花' }
    },
    // 魅力特化
    artist: {
      butsu: { name: '美術大仏', symbol: '🎨', description: '芸術的センスのある大仏' },
      shirasu: { name: '踊るしらす', symbol: '💃', description: '優雅に踊るしらす' },
      ajisai: { name: '美花紫陽花', symbol: '🌺', description: '美しく咲き誇る紫陽花' }
    },
    // バランス型
    balanced: {
      butsu: { name: '調和大仏', symbol: '☯️', description: 'バランスの取れた大仏' },
      shirasu: { name: '万能しらす', symbol: '⭐', description: '何でもできるしらす' },
      ajisai: { name: '調和紫陽花', symbol: '🌈', description: '調和の取れた美しい紫陽花' }
    }
  },
  
  // 第二進化（レベル6-9）
  adult: {
    warrior: {
      butsu: { name: '護法大仏', symbol: '⚔️', description: '法を守る戦士大仏' },
      shirasu: { name: '海将しらす', symbol: '🛡️', description: '海を守る将軍しらす' },
      ajisai: { name: '鉄壁紫陽花', symbol: '🏰', description: '鉄壁の守りを持つ紫陽花' }
    },
    scholar: {
      butsu: { name: '智慧大仏', symbol: '🔮', description: '無限の智慧を持つ大仏' },
      shirasu: { name: '賢者しらす', symbol: '🧙', description: '海の賢者として知られるしらす' },
      ajisai: { name: '叡智紫陽花', symbol: '🌟', description: '叡智に満ちた紫陽花' }
    },
    artist: {
      butsu: { name: '芸術大仏', symbol: '🎭', description: '芸術の極みに達した大仏' },
      shirasu: { name: '舞姫しらす', symbol: '👑', description: '海の舞姫として君臨するしらす' },
      ajisai: { name: '女王紫陽花', symbol: '👸', description: '花の女王として咲く紫陽花' }
    },
    balanced: {
      butsu: { name: '円満大仏', symbol: '🕉️', description: '円満な悟りを開いた大仏' },
      shirasu: { name: '聖者しらす', symbol: '✨', description: '聖なる力を持つしらす' },
      ajisai: { name: '聖花紫陽花', symbol: '🌠', description: '聖なる花として崇められる紫陽花' }
    }
  },
  
  // 最終進化（レベル10+）
  master: {
    warrior: {
      butsu: { name: '覇王大仏', symbol: '👑⚔️', description: '覇王として君臨する究極大仏' },
      shirasu: { name: '海神しらす', symbol: '🌊👑', description: '海神となったしらす' },
      ajisai: { name: '戦神紫陽花', symbol: '⚡👑', description: '戦いの神となった紫陽花' }
    },
    scholar: {
      butsu: { name: '如来大仏', symbol: '🌌📚', description: '全てを悟った如来大仏' },
      shirasu: { name: '知恵神しらす', symbol: '🧠✨', description: '知恵の神となったしらす' },
      ajisai: { name: '智神紫陽花', symbol: '💎🌟', description: '智慧の神となった紫陽花' }
    },
    artist: {
      butsu: { name: '美神大仏', symbol: '🎨👑', description: '美の神となった大仏' },
      shirasu: { name: '芸術神しらす', symbol: '🎭✨', description: '芸術の神となったしらす' },
      ajisai: { name: '美神紫陽花', symbol: '🌺👑', description: '美の神となった紫陽花' }
    },
    balanced: {
      butsu: { name: '宇宙大仏', symbol: '🌍✨', description: '宇宙と一体となった究極大仏' },
      shirasu: { name: '創世しらす', symbol: '🌈⭐', description: '世界を創造する力を持つしらす' },
      ajisai: { name: '創世紫陽花', symbol: '🌸🌍', description: '新たな世界を創る紫陽花' }
    }
  }
};

// キャラクターの基本データ
const CHARACTER_TYPES = {
  butsu: {
    type: 'butsu',
    baseName: 'ぶつちゃん',
    personality: 'おだやかでマイペース',
    baseStats: {
      hunger: 80,
      cleanliness: 70,
      happiness: 60,
      growth: {
        strength: 10,
        intelligence: 15,
        charm: 5
      }
    }
  },
  shirasu: {
    type: 'shirasu',
    baseName: 'しらすちゃん',
    personality: '元気いっぱいで好奇心旺盛',
    baseStats: {
      hunger: 90,
      cleanliness: 60,
      happiness: 85,
      growth: {
        strength: 15,
        intelligence: 8,
        charm: 12
      }
    }
  },
  ajisai: {
    type: 'ajisai',
    baseName: 'あじさい姫',
    personality: '感受性が豊かで少し繊細',
    baseStats: {
      hunger: 70,
      cleanliness: 85,
      happiness: 70,
      growth: {
        strength: 5,
        intelligence: 12,
        charm: 18
      }
    }
  }
};

// アクションのコストとクールダウン設定
export const ACTION_CONFIG = {
  feed: { cost: 10, cooldown: 30, label: 'ごはん' },
  clean: { cost: 5, cooldown: 20, label: 'おそうじ' },
  play: { cost: 8, cooldown: 25, label: 'あそぶ' },
  study: { cost: 15, cooldown: 40, label: 'べんきょう' }
};

// ランダムキャラクター生成
export const getRandomCharacter = () => {
  const types = Object.keys(CHARACTER_TYPES);
  const randomType = types[Math.floor(Math.random() * types.length)];
  const characterData = CHARACTER_TYPES[randomType];
  
  // 名前にランダムな番号を追加
  const randomNum = Math.floor(Math.random() * 1000);
  
  return {
    id: Date.now(),
    type: characterData.type,
    name: `${characterData.baseName}${randomNum}`,
    personality: characterData.personality,
    level: 1,
    previousLevel: 1, // 進化判定用
    age: 0,
    ...characterData.baseStats,
    birthDate: new Date().toISOString(),
    money: 100, // 初期所持金
    cooldowns: {}, // クールダウン管理
    evolutionHistory: [] // 進化履歴
  };
};

// データ保存
export const saveGameData = (gameData) => {
  try {
    localStorage.setItem('kamakura-tamagotchi-save', JSON.stringify(gameData));
  } catch (error) {
    console.error('セーブデータの保存に失敗しました:', error);
  }
};

// データ読み込み
export const loadGameData = () => {
  try {
    const savedData = localStorage.getItem('kamakura-tamagotchi-save');
    return savedData ? JSON.parse(savedData) : null;
  } catch (error) {
    console.error('セーブデータの読み込みに失敗しました:', error);
    return null;
  }
};

// ゲーム設定の保存・読み込み
export const saveGameSettings = (settings) => {
  try {
    localStorage.setItem('kamakura-tamagotchi-settings', JSON.stringify(settings));
  } catch (error) {
    console.error('設定の保存に失敗しました:', error);
  }
};

export const loadGameSettings = () => {
  try {
    const savedSettings = localStorage.getItem('kamakura-tamagotchi-settings');
    const defaultSettings = {
      cooldownEnabled: true,
      moneySystemEnabled: true,
      soundEnabled: true
    };
    return savedSettings ? { ...defaultSettings, ...JSON.parse(savedSettings) } : defaultSettings;
  } catch (error) {
    console.error('設定の読み込みに失敗しました:', error);
    return {
      cooldownEnabled: true,
      moneySystemEnabled: true,
      soundEnabled: true
    };
  }
};

// セーブデータクリア
export const clearGameData = () => {
  try {
    localStorage.removeItem('kamakura-tamagotchi-save');
    localStorage.removeItem('encyclopedia');
  } catch (error) {
    console.error('データクリアに失敗しました:', error);
  }
};

// ステータス計算関数
export const calculateTotalScore = (character) => {
  const basicTotal = character.hunger + character.cleanliness + character.happiness;
  const growthTotal = character.growth.strength + character.growth.intelligence + character.growth.charm;
  return basicTotal + growthTotal * 2; // 成長ステータスを重み付け
};

// レベルアップ判定
export const checkLevelUp = (character) => {
  const totalGrowth = character.growth.strength + character.growth.intelligence + character.growth.charm;
  const newLevel = Math.floor(totalGrowth / 30) + 1;
  return newLevel > character.level ? newLevel : character.level;
};

// 転生可能判定
export const canReincarnate = (character) => {
  return character.level >= 10;
};

// ランダム継承処理
export const getInheritedStats = (previousCharacter) => {
  const growthKeys = Object.keys(previousCharacter.growth);
  const inheritedKeys = [];
  
  // ランダムで2つのステータスを選択
  while (inheritedKeys.length < 2) {
    const randomKey = growthKeys[Math.floor(Math.random() * growthKeys.length)];
    if (!inheritedKeys.includes(randomKey)) {
      inheritedKeys.push(randomKey);
    }
  }
  
  const inheritance = {};
  inheritedKeys.forEach(key => {
    inheritance[key] = Math.floor(previousCharacter.growth[key] * 0.3); // 30%継承
  });
  
  return { inheritedKeys, inheritance };
};

// アクション実行可能チェック
export const canPerformAction = (character, actionType, settings = null) => {
  const config = ACTION_CONFIG[actionType];
  if (!config) return { canPerform: false, reason: '無効なアクション' };
  
  // 設定が渡されていない場合はデフォルト設定を読み込み
  const gameSettings = settings || loadGameSettings();
  
  // お金チェック（お金システムが有効な場合のみ）
  if (gameSettings.moneySystemEnabled && character.money < config.cost) {
    return { canPerform: false, reason: `${config.cost}コイン必要` };
  }
  
  // クールダウンチェック（クールダウンが有効な場合のみ）
  if (gameSettings.cooldownEnabled) {
    const now = Date.now();
    const cooldownEnd = character.cooldowns[actionType] || 0;
    if (now < cooldownEnd) {
      const remainingTime = Math.ceil((cooldownEnd - now) / 1000);
      return { canPerform: false, reason: `あと${remainingTime}秒待機` };
    }
  }
  
  return { canPerform: true, reason: '' };
};

// クールダウン時間取得
export const getCooldownRemaining = (character, actionType) => {
  const now = Date.now();
  const cooldownEnd = character.cooldowns[actionType] || 0;
  return Math.max(0, Math.ceil((cooldownEnd - now) / 1000));
};

// 進化タイプの判定
export const getEvolutionType = (character) => {
  const { strength, intelligence, charm } = character.growth;
  
  // 最高値とその差を計算
  const maxStat = Math.max(strength, intelligence, charm);
  const strengthDiff = maxStat - strength;
  const intelligenceDiff = maxStat - intelligence;
  const charmDiff = maxStat - charm;
  
  // 15以上の差があれば特化型
  if (strengthDiff === 0 && (intelligenceDiff >= 15 || charmDiff >= 15)) {
    return 'warrior';
  } else if (intelligenceDiff === 0 && (strengthDiff >= 15 || charmDiff >= 15)) {
    return 'scholar';
  } else if (charmDiff === 0 && (strengthDiff >= 15 || intelligenceDiff >= 15)) {
    return 'artist';
  } else {
    return 'balanced';
  }
};

// 進化段階の判定
export const getEvolutionStage = (level) => {
  if (level >= 10) return 'master';
  if (level >= 6) return 'adult';
  if (level >= 3) return 'teen';
  return 'basic';
};

// キャラクターの現在の進化形態を取得
export const getCurrentEvolution = (character) => {
  const stage = getEvolutionStage(character.level);
  
  if (stage === 'basic') {
    return EVOLUTION_FORMS.basic[character.type];
  }
  
  const evolutionType = getEvolutionType(character);
  return EVOLUTION_FORMS[stage][evolutionType][character.type];
};

// 進化可能かチェック
export const canEvolve = (character) => {
  const currentStage = getEvolutionStage(character.level);
  const previousLevel = character.previousLevel || 1;
  const previousStage = getEvolutionStage(previousLevel);
  
  return currentStage !== previousStage;
};

// 次の進化形態を取得（プレビュー用）
export const getNextEvolution = (character) => {
  const nextLevel = character.level + 1;
  const nextStage = getEvolutionStage(nextLevel);
  
  if (nextStage === getEvolutionStage(character.level)) {
    return null; // 同じ段階なら進化なし
  }
  
  if (nextStage === 'basic') {
    return EVOLUTION_FORMS.basic[character.type];
  }
  
  const evolutionType = getEvolutionType(character);
  return EVOLUTION_FORMS[nextStage][evolutionType][character.type];
};
