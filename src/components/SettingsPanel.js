import React, { useState, useEffect } from 'react';
import { loadGameSettings, saveGameSettings } from '../utils/gameLogic';
import './SettingsPanel.css';

const SettingsPanel = ({ isOpen, onClose, onSettingsChange }) => {
  const [settings, setSettings] = useState({
    cooldownEnabled: true,
    moneySystemEnabled: true,
    soundEnabled: true
  });

  useEffect(() => {
    const savedSettings = loadGameSettings();
    setSettings(savedSettings);
  }, []);

  const handleSettingChange = (key, value) => {
    const newSettings = { ...settings, [key]: value };
    setSettings(newSettings);
    saveGameSettings(newSettings);
    onSettingsChange(newSettings);
  };

  const resetSettings = () => {
    const defaultSettings = {
      cooldownEnabled: true,
      moneySystemEnabled: true,
      soundEnabled: true
    };
    setSettings(defaultSettings);
    saveGameSettings(defaultSettings);
    onSettingsChange(defaultSettings);
  };

  if (!isOpen) return null;

  return (
    <div className="settings-overlay">
      <div className="settings-panel">
        <div className="settings-header">
          <h2>⚙️ ゲーム設定</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="settings-content">
          <div className="setting-group">
            <h3>🎮 ゲームシステム</h3>
            
            <div className="setting-item">
              <div className="setting-info">
                <label>⏱️ クールダウンシステム</label>
                <p>お世話アクションのクールダウン時間を有効にします</p>
              </div>
              <div className="setting-control">
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.cooldownEnabled}
                    onChange={(e) => handleSettingChange('cooldownEnabled', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>

            <div className="setting-item">
              <div className="setting-info">
                <label>💰 お金システム</label>
                <p>お世話にコインが必要になります</p>
              </div>
              <div className="setting-control">
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.moneySystemEnabled}
                    onChange={(e) => handleSettingChange('moneySystemEnabled', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="setting-group">
            <h3>🔊 サウンド</h3>
            
            <div className="setting-item">
              <div className="setting-info">
                <label>🎵 効果音</label>
                <p>ゲーム内の効果音を再生します（未実装）</p>
              </div>
              <div className="setting-control">
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={settings.soundEnabled}
                    onChange={(e) => handleSettingChange('soundEnabled', e.target.checked)}
                  />
                  <span className="toggle-slider"></span>
                </label>
              </div>
            </div>
          </div>

          <div className="setting-group">
            <h3>🔄 リセット</h3>
            
            <div className="setting-item">
              <div className="setting-info">
                <label>設定をリセット</label>
                <p>すべての設定をデフォルトに戻します</p>
              </div>
              <div className="setting-control">
                <button className="reset-btn" onClick={resetSettings}>
                  デフォルトに戻す
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="settings-footer">
          <button className="save-btn" onClick={onClose}>
            保存して閉じる
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPanel;
