import React, { useState, useEffect } from 'react';
import './Encyclopedia.css';

const Encyclopedia = ({ onClose }) => {
  const [encyclopedia, setEncyclopedia] = useState([]);

  useEffect(() => {
    const savedEncyclopedia = JSON.parse(localStorage.getItem('encyclopedia') || '[]');
    setEncyclopedia(savedEncyclopedia);
  }, []);

  const getCharacterSymbol = (type) => {
    switch (type) {
      case 'butsu':
        return '🏛️';
      case 'shirasu':
        return '🐟';
      case 'ajisai':
        return '🌸';
      default:
        return '⭕';
    }
  };

  const getTypeDisplayName = (type) => {
    switch (type) {
      case 'butsu':
        return 'ぶつちゃん';
      case 'shirasu':
        return 'しらすちゃん';
      case 'ajisai':
        return 'あじさい姫';
      default:
        return '不明';
    }
  };

  const clearEncyclopedia = () => {
    if (window.confirm('図鑑をリセットしますか？')) {
      localStorage.removeItem('encyclopedia');
      setEncyclopedia([]);
    }
  };

  return (
    <div className="encyclopedia-container">
      <div className="encyclopedia-header">
        <h2>輪廻転生図鑑</h2>
        <div className="encyclopedia-controls">
          <button onClick={clearEncyclopedia} className="clear-btn">
            リセット
          </button>
          <button onClick={onClose} className="close-btn">
            閉じる
          </button>
        </div>
      </div>

      <div className="encyclopedia-stats">
        <p>記録された転生: {encyclopedia.length}回</p>
      </div>

      <div className="encyclopedia-list">
        {encyclopedia.length === 0 ? (
          <div className="no-records">
            <p>まだ転生記録がありません</p>
            <p>キャラクターを育てて転生させてみましょう！</p>
          </div>
        ) : (
          encyclopedia.map((record, index) => (
            <div key={record.id} className="encyclopedia-entry">
              <div className="entry-header">
                <span className="entry-number">#{encyclopedia.length - index}</span>
                <span className="character-symbol">{getCharacterSymbol(record.type)}</span>
                <span className="character-type">{getTypeDisplayName(record.type)}</span>
              </div>

              <div className="entry-details">
                <div className="entry-info">
                  <p><strong>名前:</strong> {record.name}</p>
                  <p><strong>レベル:</strong> {record.level}</p>
                  <p><strong>年齢:</strong> {record.age}日</p>
                  <p><strong>性格:</strong> {record.personality}</p>
                </div>

                <div className="entry-status">
                  <h4>最終ステータス</h4>
                  <div className="status-grid">
                    <div>満腹度: {record.hunger}</div>
                    <div>清潔度: {record.cleanliness}</div>
                    <div>幸福度: {record.happiness}</div>
                    <div>体力: {record.growth.strength}</div>
                    <div>知力: {record.growth.intelligence}</div>
                    <div>魅力: {record.growth.charm}</div>
                  </div>
                </div>

                <div className="entry-meta">
                  <p><strong>転生日時:</strong> {new Date(record.reincarnationDate).toLocaleDateString('ja-JP')}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Encyclopedia;
