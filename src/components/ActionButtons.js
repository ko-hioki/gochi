import React, { useState, useEffect } from 'react';
import { ACTION_CONFIG, canPerformAction, getCooldownRemaining } from '../utils/gameLogic';
import './ActionButtons.css';

const ActionButtons = ({ onAction, character, gameSettings }) => {
  const [cooldowns, setCooldowns] = useState({});

  // デフォルト設定
  const settings = gameSettings || {
    cooldownEnabled: true,
    moneySystemEnabled: true,
    soundEnabled: true
  };

  // クールダウンタイマーの更新
  useEffect(() => {
    const interval = setInterval(() => {
      if (!character) return;
      
      const newCooldowns = {};
      Object.keys(ACTION_CONFIG).forEach(actionType => {
        newCooldowns[actionType] = getCooldownRemaining(character, actionType);
      });
      setCooldowns(newCooldowns);
    }, 1000);

    return () => clearInterval(interval);
  }, [character]);

  const actions = [
    { id: 'feed', emoji: '🍚' },
    { id: 'clean', emoji: '🧽' },
    { id: 'play', emoji: '🎾' },
    { id: 'study', emoji: '📚' }
  ];

  const handleActionClick = (actionId) => {
    const actionCheck = canPerformAction(character, actionId, settings);
    if (actionCheck.canPerform) {
      onAction(actionId);
    }
  };

  return (
    <div className="action-buttons-container">
      <h3>お世話</h3>
      
      {/* お金システムが有効な場合のみ表示 */}
      {settings.moneySystemEnabled && (
        <div className="money-display">
          <span className="money-icon">💰</span>
          <span className="money-amount">{character?.money || 0} コイン</span>
          <span className="money-income">（10秒ごとに+5コイン）</span>
        </div>
      )}
      
      {/* システム設定の表示 */}
      <div className="system-status">
        {!settings.cooldownEnabled && (
          <span className="status-indicator cooldown-off">⏱️ クールダウン無効</span>
        )}
        {!settings.moneySystemEnabled && (
          <span className="status-indicator money-off">💰 お金システム無効</span>
        )}
      </div>
      
      <div className="action-buttons-grid">
        {actions.map(action => {
          const config = ACTION_CONFIG[action.id];
          const actionCheck = canPerformAction(character, action.id, settings);
          const cooldownTime = settings.cooldownEnabled ? (cooldowns[action.id] || 0) : 0;
          const isDisabled = !actionCheck.canPerform;
          
          return (
            <button
              key={action.id}
              className={`action-button ${isDisabled ? 'disabled' : ''}`}
              onClick={() => handleActionClick(action.id)}
              disabled={isDisabled}
            >
              <div className="action-emoji">{action.emoji}</div>
              <div className="action-label">{config.label}</div>
              
              {/* お金システムが有効な場合のみコスト表示 */}
              {settings.moneySystemEnabled && (
                <div className="action-cost">💰 {config.cost}コイン</div>
              )}
              
              {cooldownTime > 0 ? (
                <div className="action-cooldown">
                  ⏱️ あと{cooldownTime}秒
                </div>
              ) : !actionCheck.canPerform && settings.moneySystemEnabled && character?.money < config.cost ? (
                <div className="action-error">
                  💰 お金が足りません
                </div>
              ) : (
                <div className="action-description">
                  {action.id === 'feed' && '満腹度+20, 体力+1'}
                  {action.id === 'clean' && '清潔度+30'}
                  {action.id === 'play' && '幸福度+25, 魅力+1'}
                  {action.id === 'study' && '知力+2, 幸福度-5'}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default ActionButtons;
