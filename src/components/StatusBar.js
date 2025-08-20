import React from 'react';
import './StatusBar.css';

const StatusBar = ({ character, gameTime, gameSettings }) => {
  if (!character) return null;

  // デフォルト設定（将来の拡張のため残しておく）
  // const settings = gameSettings || {
  //   cooldownEnabled: true,
  //   moneySystemEnabled: true,
  //   soundEnabled: true
  // };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);
    
    if (days > 0) {
      return `${days}日 ${hours % 24}時間`;
    } else if (hours > 0) {
      return `${hours}時間 ${minutes % 60}分`;
    } else {
      return `${minutes}分 ${seconds % 60}秒`;
    }
  };

  const getStatusBarColor = (value) => {
    if (value > 70) return '#4CAF50'; // 緑
    if (value > 30) return '#FF9800'; // オレンジ
    return '#F44336'; // 赤
  };

  return (
    <div className="status-bar-container">
      <div className="game-time">
        <p>プレイ時間: {formatTime(gameTime)}</p>
      </div>

      <div className="basic-status">
        <h3>基本ステータス</h3>
        
        <div className="status-item">
          <span>満腹度:</span>
          <div className="status-bar">
            <div 
              className="status-fill"
              style={{ 
                width: `${character.hunger}%`,
                backgroundColor: getStatusBarColor(character.hunger)
              }}
            />
          </div>
          <span>{character.hunger}/100</span>
        </div>

        <div className="status-item">
          <span>清潔度:</span>
          <div className="status-bar">
            <div 
              className="status-fill"
              style={{ 
                width: `${character.cleanliness}%`,
                backgroundColor: getStatusBarColor(character.cleanliness)
              }}
            />
          </div>
          <span>{character.cleanliness}/100</span>
        </div>

        <div className="status-item">
          <span>幸福度:</span>
          <div className="status-bar">
            <div 
              className="status-fill"
              style={{ 
                width: `${character.happiness}%`,
                backgroundColor: getStatusBarColor(character.happiness)
              }}
            />
          </div>
          <span>{character.happiness}/100</span>
        </div>
      </div>

      <div className="growth-status">
        <h3>成長ステータス</h3>
        
        <div className="status-item">
          <span>体力:</span>
          <div className="status-bar">
            <div 
              className="status-fill"
              style={{ 
                width: `${character.growth.strength}%`,
                backgroundColor: '#2196F3'
              }}
            />
          </div>
          <span>{character.growth.strength}/100</span>
        </div>

        <div className="status-item">
          <span>知力:</span>
          <div className="status-bar">
            <div 
              className="status-fill"
              style={{ 
                width: `${character.growth.intelligence}%`,
                backgroundColor: '#9C27B0'
              }}
            />
          </div>
          <span>{character.growth.intelligence}/100</span>
        </div>

        <div className="status-item">
          <span>魅力:</span>
          <div className="status-bar">
            <div 
              className="status-fill"
              style={{ 
                width: `${character.growth.charm}%`,
                backgroundColor: '#E91E63'
              }}
            />
          </div>
          <span>{character.growth.charm}/100</span>
        </div>
      </div>
    </div>
  );
};

export default StatusBar;
