import React from 'react';
import { getCurrentEvolution, getEvolutionStage, getEvolutionType } from '../utils/gameLogic';
import './Character.css';

const Character = ({ character }) => {
  if (!character) return null;

  // 現在の進化形態を取得
  const currentEvolution = getCurrentEvolution(character);
  const evolutionStage = getEvolutionStage(character.level);
  const evolutionType = getEvolutionType(character);

  // キャラクターの見た目を決定
  const getCharacterSymbol = () => {
    return currentEvolution.symbol;
  };

  // 進化段階の表示名
  const getStageDisplayName = (stage) => {
    switch (stage) {
      case 'basic': return '幼体';
      case 'teen': return '成長期';
      case 'adult': return '成熟期';
      case 'master': return '究極体';
      default: return '';
    }
  };

  // 進化タイプの表示名
  const getTypeDisplayName = (type) => {
    switch (type) {
      case 'warrior': return '戦士系';
      case 'scholar': return '学者系';
      case 'artist': return 'アーティスト系';
      case 'balanced': return 'バランス系';
      default: return '';
    }
  };

  // キャラクターの状態による色変化
  const getCharacterMood = () => {
    const avgStatus = (character.hunger + character.cleanliness + character.happiness) / 3;
    if (avgStatus > 70) return 'happy';
    if (avgStatus > 40) return 'normal';
    return 'sad';
  };

  return (
    <div className="character-container">
      <div className="character-info">
        <h2>{currentEvolution.name}</h2>
        <div className="character-details">
          <p><strong>本名:</strong> {character.name}</p>
          <p><strong>レベル:</strong> {character.level}</p>
          <p><strong>年齢:</strong> {character.age}日</p>
          <div className="evolution-info">
            <span className="evolution-stage">{getStageDisplayName(evolutionStage)}</span>
            {evolutionStage !== 'basic' && (
              <span className="evolution-type">{getTypeDisplayName(evolutionType)}</span>
            )}
          </div>
        </div>
      </div>
      
      <div className={`character-display ${getCharacterMood()}`}>
        <div className="character-symbol">
          {getCharacterSymbol()}
        </div>
        
        <div className="character-animations">
          {/* 将来的にアニメーション追加 */}
        </div>
      </div>

      <div className="character-description">
        <p>{currentEvolution.description}</p>
      </div>

      <div className="character-personality">
        <p><strong>性格:</strong> {character.personality}</p>
      </div>

      {/* 進化予告 */}
      {character.level < 10 && (
        <div className="evolution-preview">
          <p className="next-evolution-text">
            {character.level < 3 && "レベル3で第一進化！"}
            {character.level >= 3 && character.level < 6 && "レベル6で第二進化！"}
            {character.level >= 6 && character.level < 10 && "レベル10で最終進化！"}
          </p>
        </div>
      )}
    </div>
  );
};

export default Character;
