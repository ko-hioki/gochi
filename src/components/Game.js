import React, { useState, useEffect } from 'react';
import Character from './Character';
import StatusBar from './StatusBar';
import ActionButtons from './ActionButtons';
import Encyclopedia from './Encyclopedia';
import DebugPanel from './DebugPanel';
import SettingsPanel from './SettingsPanel';
import { getRandomCharacter, loadGameData, saveGameData, ACTION_CONFIG, canPerformAction, canEvolve, getCurrentEvolution, loadGameSettings } from '../utils/gameLogic';
import './Game.css';

const Game = () => {
  const [character, setCharacter] = useState(null);
  const [showEncyclopedia, setShowEncyclopedia] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [gameTime, setGameTime] = useState(0);
  const [gameSettings, setGameSettings] = useState({
    cooldownEnabled: true,
    moneySystemEnabled: true,
    soundEnabled: true
  });
  const [isDebugMode, setIsDebugMode] = useState(
    process.env.NODE_ENV === 'development' || localStorage.getItem('debug-mode') === 'true'
  );

  // ゲーム初期化
  useEffect(() => {
    // 設定を読み込み
    const savedSettings = loadGameSettings();
    setGameSettings(savedSettings);

    const savedData = loadGameData();
    if (savedData && savedData.character) {
      const character = savedData.character;
      // 既存データの互換性確保
      if (character.money === undefined) character.money = 100;
      if (character.cooldowns === undefined) character.cooldowns = {};
      if (character.previousLevel === undefined) character.previousLevel = character.level || 1;
      if (character.evolutionHistory === undefined) character.evolutionHistory = [];
      
      setCharacter(character);
      setGameTime(savedData.gameTime || 0);
    } else {
      // 新しいキャラクターを生成
      const newCharacter = getRandomCharacter();
      setCharacter(newCharacter);
    }
  }, []);

  // ゲーム時間の更新（1秒ごと）
  useEffect(() => {
    const interval = setInterval(() => {
      setGameTime(prevTime => {
        const newTime = prevTime + 1;
        // 10秒ごとにステータスを減少とお金を増加
        if (newTime % 10 === 0 && character) {
          setCharacter(prevChar => ({
            ...prevChar,
            hunger: Math.max(0, prevChar.hunger - 1),
            cleanliness: Math.max(0, prevChar.cleanliness - 1),
            happiness: Math.max(0, prevChar.happiness - 1),
            // お金システムが有効な場合のみお金を追加
            money: gameSettings.moneySystemEnabled ? (prevChar.money || 0) + 5 : (prevChar.money || 0)
          }));
        }
        return newTime;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [character, gameSettings]);

  // データ保存
  useEffect(() => {
    if (character) {
      saveGameData({ character, gameTime });
    }
  }, [character, gameTime]);

  // アクション処理
  const handleAction = (actionType) => {
    if (!character) return;

    // アクション実行可能チェック（設定を渡す）
    const actionCheck = canPerformAction(character, actionType, gameSettings);
    if (!actionCheck.canPerform) {
      alert(`${ACTION_CONFIG[actionType].label}ができません: ${actionCheck.reason}`);
      return;
    }

    setCharacter(prevChar => {
      const newChar = { ...prevChar };
      const config = ACTION_CONFIG[actionType];
      
      // お金システムが有効な場合のみコストを支払い
      if (gameSettings.moneySystemEnabled) {
        newChar.money = Math.max(0, newChar.money - config.cost);
      }
      
      // クールダウンシステムが有効な場合のみクールダウンを設定
      if (gameSettings.cooldownEnabled) {
        newChar.cooldowns = { 
          ...newChar.cooldowns, 
          [actionType]: Date.now() + (config.cooldown * 1000) 
        };
      }
      
      switch (actionType) {
        case 'feed':
          newChar.hunger = Math.min(100, newChar.hunger + 20);
          newChar.growth.strength = Math.min(100, newChar.growth.strength + 1);
          break;
        case 'clean':
          newChar.cleanliness = Math.min(100, newChar.cleanliness + 30);
          break;
        case 'play':
          newChar.happiness = Math.min(100, newChar.happiness + 25);
          newChar.growth.charm = Math.min(100, newChar.growth.charm + 1);
          break;
        case 'study':
          newChar.growth.intelligence = Math.min(100, newChar.growth.intelligence + 2);
          newChar.happiness = Math.max(0, newChar.happiness - 5);
          break;
        default:
          break;
      }

      // レベルアップチェック
      const totalGrowth = newChar.growth.strength + newChar.growth.intelligence + newChar.growth.charm;
      const newLevel = Math.floor(totalGrowth / 30) + 1;
      
      // 進化チェック
      if (newLevel > newChar.level) {
        const previousLevel = newChar.level;
        newChar.previousLevel = previousLevel;
        newChar.level = newLevel;
        
        // 進化可能かチェック
        if (canEvolve(newChar)) {
          const evolution = getCurrentEvolution(newChar);
          // 進化履歴に追加
          if (!newChar.evolutionHistory) newChar.evolutionHistory = [];
          newChar.evolutionHistory.push({
            level: newLevel,
            evolutionName: evolution.name,
            date: new Date().toISOString()
          });
          
          // 進化通知（アラートで表示）
          setTimeout(() => {
            alert(`🎉 進化しました！\n${evolution.name}に進化！\n\n${evolution.description}`);
          }, 500);
        }
      }

      return newChar;
    });
  };

  // 転生処理
  const handleReincarnation = () => {
    if (!character) return;

    // 図鑑に記録
    const encyclopedia = JSON.parse(localStorage.getItem('encyclopedia') || '[]');
    encyclopedia.push({
      ...character,
      reincarnationDate: new Date().toISOString(),
      id: Date.now()
    });
    localStorage.setItem('encyclopedia', JSON.stringify(encyclopedia));

    // 新しいキャラクター生成（ランダム継承）
    const newCharacter = getRandomCharacter();
    
    // ランダムで2つのステータスを継承
    const growthKeys = Object.keys(character.growth);
    const inheritedKeys = [];
    while (inheritedKeys.length < 2) {
      const randomKey = growthKeys[Math.floor(Math.random() * growthKeys.length)];
      if (!inheritedKeys.includes(randomKey)) {
        inheritedKeys.push(randomKey);
      }
    }

    inheritedKeys.forEach(key => {
      newCharacter.growth[key] = Math.floor(character.growth[key] * 0.3); // 30%継承
    });

    // 新しいキャラクターにもお金とクールダウンを初期化
    newCharacter.money = 100;
    newCharacter.cooldowns = {};
    newCharacter.previousLevel = 1;
    newCharacter.evolutionHistory = [];

    setCharacter(newCharacter);
    setGameTime(0);
  };

  // デバッグ用のキャラクター更新
  const handleDebugCharacterUpdate = (newCharacter) => {
    setCharacter(newCharacter);
  };

  // デバッグ用の時間更新
  const handleDebugTimeUpdate = (newTime) => {
    setGameTime(newTime);
  };

  // 設定変更処理
  const handleSettingsChange = (newSettings) => {
    setGameSettings(newSettings);
  };

  if (!character) {
    return <div className="game-loading">キャラクターを生成中...</div>;
  }

  return (
    <div className="game-container">
      <header className="game-header">
        <h1>輪廻の鎌倉子</h1>
        <div className="header-buttons">
          <button 
            className="settings-btn"
            onClick={() => setShowSettings(true)}
          >
            ⚙️
          </button>
          <button 
            className="encyclopedia-btn"
            onClick={() => setShowEncyclopedia(!showEncyclopedia)}
          >
            図鑑
          </button>
          {isDebugMode && (
            <button 
              className="debug-mode-btn"
              onClick={() => {
                const newDebugMode = !isDebugMode;
                setIsDebugMode(newDebugMode);
                localStorage.setItem('debug-mode', newDebugMode.toString());
              }}
              title="デバッグモード切り替え"
            >
              🐛
            </button>
          )}
        </div>
      </header>

      {showEncyclopedia ? (
        <Encyclopedia onClose={() => setShowEncyclopedia(false)} />
      ) : (
        <div className="game-main">
          <Character character={character} />
          <StatusBar character={character} gameTime={gameTime} gameSettings={gameSettings} />
          <ActionButtons onAction={handleAction} character={character} gameSettings={gameSettings} />
          
          {character.level >= 10 && (
            <button 
              className="reincarnation-btn"
              onClick={handleReincarnation}
            >
              転生する
            </button>
          )}
        </div>
      )}

      {/* 設定パネル */}
      <SettingsPanel 
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        onSettingsChange={handleSettingsChange}
      />

      {/* デバッグパネル */}
      {isDebugMode && (
        <DebugPanel 
          character={character}
          onCharacterUpdate={handleDebugCharacterUpdate}
          onTimeUpdate={handleDebugTimeUpdate}
          gameTime={gameTime}
        />
      )}
    </div>
  );
};

export default Game;
