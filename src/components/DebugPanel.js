import React, { useState } from 'react';
import './DebugPanel.css';

const DebugPanel = ({ character, onCharacterUpdate, onTimeUpdate, gameTime }) => {
  const [isOpen, setIsOpen] = useState(false);

  if (!character) return null;

  const updateStat = (statType, value) => {
    const newCharacter = { ...character };
    
    if (statType === 'money') {
      newCharacter.money = Math.max(0, Math.min(9999, (newCharacter.money || 0) + value));
    } else if (statType === 'level') {
      newCharacter.level = Math.max(1, Math.min(100, newCharacter.level + value));
    } else if (statType === 'age') {
      newCharacter.age = Math.max(0, Math.min(999, newCharacter.age + value));
    } else if (['hunger', 'cleanliness', 'happiness'].includes(statType)) {
      newCharacter[statType] = Math.max(0, Math.min(100, newCharacter[statType] + value));
    } else if (['strength', 'intelligence', 'charm'].includes(statType)) {
      newCharacter.growth[statType] = Math.max(0, Math.min(100, newCharacter.growth[statType] + value));
    }
    
    onCharacterUpdate(newCharacter);
  };

  const clearCooldowns = () => {
    const newCharacter = { ...character };
    newCharacter.cooldowns = {};
    onCharacterUpdate(newCharacter);
  };

  const maxAllStats = () => {
    const newCharacter = { ...character };
    newCharacter.hunger = 100;
    newCharacter.cleanliness = 100;
    newCharacter.happiness = 100;
    newCharacter.growth.strength = 100;
    newCharacter.growth.intelligence = 100;
    newCharacter.growth.charm = 100;
    newCharacter.money = 9999;
    newCharacter.level = 100;
    onCharacterUpdate(newCharacter);
  };

  const resetCharacter = () => {
    if (window.confirm('キャラクターをリセットしますか？')) {
      const newCharacter = { ...character };
      newCharacter.hunger = 50;
      newCharacter.cleanliness = 50;
      newCharacter.happiness = 50;
      newCharacter.growth = { strength: 0, intelligence: 0, charm: 0 };
      newCharacter.money = 100;
      newCharacter.level = 1;
      newCharacter.age = 0;
      newCharacter.cooldowns = {};
      onCharacterUpdate(newCharacter);
      onTimeUpdate(0);
    }
  };

  const addTime = (seconds) => {
    onTimeUpdate(gameTime + seconds);
  };

  return (
    <div className={`debug-panel ${isOpen ? 'open' : 'closed'}`}>
      <button 
        className="debug-toggle"
        onClick={() => setIsOpen(!isOpen)}
      >
        🐛 DEBUG
      </button>
      
      {isOpen && (
        <div className="debug-content">
          <h3>🔧 デバッグパネル</h3>
          
          <div className="debug-section">
            <h4>💰 お金</h4>
            <div className="debug-buttons">
              <button onClick={() => updateStat('money', 100)}>+100</button>
              <button onClick={() => updateStat('money', 1000)}>+1000</button>
              <button onClick={() => updateStat('money', -50)}>-50</button>
              <button onClick={() => updateStat('money', -character.money)}>0にする</button>
            </div>
          </div>

          <div className="debug-section">
            <h4>📊 基本ステータス</h4>
            <div className="debug-stats">
              <div className="stat-row">
                <span>満腹度:</span>
                <button onClick={() => updateStat('hunger', 10)}>+10</button>
                <button onClick={() => updateStat('hunger', -10)}>-10</button>
                <button onClick={() => updateStat('hunger', 100 - character.hunger)}>MAX</button>
              </div>
              <div className="stat-row">
                <span>清潔度:</span>
                <button onClick={() => updateStat('cleanliness', 10)}>+10</button>
                <button onClick={() => updateStat('cleanliness', -10)}>-10</button>
                <button onClick={() => updateStat('cleanliness', 100 - character.cleanliness)}>MAX</button>
              </div>
              <div className="stat-row">
                <span>幸福度:</span>
                <button onClick={() => updateStat('happiness', 10)}>+10</button>
                <button onClick={() => updateStat('happiness', -10)}>-10</button>
                <button onClick={() => updateStat('happiness', 100 - character.happiness)}>MAX</button>
              </div>
            </div>
          </div>

          <div className="debug-section">
            <h4>💪 成長ステータス</h4>
            <div className="debug-stats">
              <div className="stat-row">
                <span>体力:</span>
                <button onClick={() => updateStat('strength', 5)}>+5</button>
                <button onClick={() => updateStat('strength', -5)}>-5</button>
                <button onClick={() => updateStat('strength', 100 - character.growth.strength)}>MAX</button>
              </div>
              <div className="stat-row">
                <span>知力:</span>
                <button onClick={() => updateStat('intelligence', 5)}>+5</button>
                <button onClick={() => updateStat('intelligence', -5)}>-5</button>
                <button onClick={() => updateStat('intelligence', 100 - character.growth.intelligence)}>MAX</button>
              </div>
              <div className="stat-row">
                <span>魅力:</span>
                <button onClick={() => updateStat('charm', 5)}>+5</button>
                <button onClick={() => updateStat('charm', -5)}>-5</button>
                <button onClick={() => updateStat('charm', 100 - character.growth.charm)}>MAX</button>
              </div>
            </div>
          </div>

          <div className="debug-section">
            <h4>⏱️ 時間とクールダウン</h4>
            <div className="debug-buttons">
              <button onClick={() => addTime(60)}>+1分</button>
              <button onClick={() => addTime(600)}>+10分</button>
              <button onClick={() => addTime(-Math.min(300, gameTime))}>-5分</button>
              <button onClick={clearCooldowns}>クールダウンクリア</button>
            </div>
          </div>

          <div className="debug-section">
            <h4>🎯 キャラクター</h4>
            <div className="debug-buttons">
              <button onClick={() => updateStat('level', 1)}>レベル+1</button>
              <button onClick={() => updateStat('level', -1)}>レベル-1</button>
              <button onClick={() => updateStat('age', 1)}>年齢+1</button>
              <button onClick={maxAllStats}>全ステMAX</button>
              <button onClick={resetCharacter} className="danger">リセット</button>
            </div>
          </div>

          <div className="debug-section">
            <h4>💾 データ</h4>
            <div className="debug-buttons">
              <button onClick={() => {
                localStorage.removeItem('kamakura-tamagotchi-save');
                window.location.reload();
              }} className="danger">
                セーブデータ削除
              </button>
              <button onClick={() => {
                localStorage.removeItem('encyclopedia');
                alert('図鑑データを削除しました');
              }} className="danger">
                図鑑データ削除
              </button>
            </div>
          </div>

          <div className="debug-info">
            <h4>📋 現在の状態</h4>
            <div className="info-grid">
              <div>レベル: {character.level}</div>
              <div>年齢: {character.age}日</div>
              <div>お金: {character.money}コイン</div>
              <div>プレイ時間: {Math.floor(gameTime / 60)}:{(gameTime % 60).toString().padStart(2, '0')}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DebugPanel;
