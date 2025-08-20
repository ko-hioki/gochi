# 輪廻の鎌倉子 (Kamakura Tamagotchi)

鎌倉の名所をモチーフにした育成ゲーム。世代交代（輪廻転生）を繰り返して、図鑑をコンプリートしたり、様々な進化形態を楽しむことができます。

## 🎮 ゲーム概要

### コンセプト
プレイヤーは鎌倉に縁のある不思議な生き物を育てます。世代交代（輪廻転生）を繰り返すことで、図鑑を埋めたり、より強く、個性的なキャラクターを育成することを目指します。

### 基本システム
- **リアルタイム育成**: 時間経過でステータスが変化
- **分岐進化**: ステータスの組み合わせで様々な進化が可能
- **輪廻転生**: 転生で能力を継承し、新たなキャラクターを育成
- **図鑑システム**: 育てたキャラクターの記録を保存

## 🌸 キャラクター

ゲーム開始時に、以下の3体からキャラクターがランダムで選ばれて生まれます。

### ぶつちゃん 🏛️
- **モチーフ**: 鎌倉大仏
- **性格**: おだやかでマイペース
- **初期特徴**: 知力が高め、体力は控えめ

### しらすちゃん 🐟
- **モチーフ**: 鎌倉名物のしらす
- **性格**: 元気いっぱいで好奇心旺盛
- **初期特徴**: 体力が高め、知力は控えめ

### あじさい姫 🌸
- **モチーフ**: 鎌倉の紫陽花
- **性格**: 感受性が豊かで少し繊細
- **初期特徴**: 魅力が高め、体力は控えめ

## 📊 ステータスシステム

### 基本ステータス（時間で減少）
- **満腹度** (0-100): お腹の空き具合
- **清潔度** (0-100): 身体の清潔さ
- **幸福度** (0-100): 心の状態

### 成長ステータス（お世話で増加）
- **体力** (0-100): 物理的な強さ
- **知力** (0-100): 知識や学習能力
- **魅力** (0-100): 美しさや人気

### レベルシステム
- **計算式**: `レベル = (体力 + 知力 + 魅力) ÷ 30 + 1`
- **最大レベル**: 制限なし
- **転生条件**: レベル10以上

## 🦋 進化システム

### 進化段階
1. **幼体** (レベル1-2): 基本形態
2. **成長期** (レベル3-5): 第一進化 - 専門分化開始
3. **成熟期** (レベル6-9): 第二進化 - 能力特化
4. **究極体** (レベル10+): 最終進化 - 神レベル

### 進化タイプ（分岐条件）
- **戦士系** 💪: 体力が他より15以上高い
- **学者系** 📚: 知力が他より15以上高い
- **アーティスト系** 🎨: 魅力が他より15以上高い
- **バランス系** ⭐: 全ステータスが均等

### 進化例（ぶつちゃん系）
```
ちび大仏 🏛️ (幼体)
├── 修行大仏 💪 → 護法大仏 ⚔️ → 覇王大仏 👑⚔️ (戦士系)
├── 学問大仏 📚 → 智慧大仏 🔮 → 如来大仏 🌌📚 (学者系)
├── 美術大仏 🎨 → 芸術大仏 🎭 → 美神大仏 🎨👑 (アーティスト系)
└── 調和大仏 ☯️ → 円満大仏 🕉️ → 宇宙大仏 🌍✨ (バランス系)
```

## 🎯 お世話システム

### アクション一覧
| アクション | 効果 | コスト | クールダウン |
|------------|------|--------|--------------|
| ごはん 🍚 | 満腹度+20, 体力+1 | 10コイン | 30秒 |
| おそうじ 🧽 | 清潔度+30 | 5コイン | 20秒 |
| あそぶ 🎾 | 幸福度+25, 魅力+1 | 8コイン | 25秒 |
| べんきょう 📚 | 知力+2, 幸福度-5 | 15コイン | 40秒 |

### 経済システム
- **初期所持金**: 100コイン
- **自動収入**: 10秒ごとに5コイン
- **設定可能**: お金システムのON/OFF切り替え可能

## 🔄 輪廻転生システム

### 転生条件
- レベル10以上に達する
- プレイヤーが任意で実行

### 継承ルール
- **ランダム継承**: 成長ステータス3つの中から2つをランダム選択
- **継承率**: 前世ステータスの30%を次世代に引き継ぎ
- **リセット項目**: 基本ステータス、お金、年齢、クールダウン

### 図鑑記録
- 転生時に自動記録
- 最終ステータス、進化形態、転生日時を保存
- 過去の記録を一覧表示

## ⚙️ ゲーム設定

### カスタマイズ可能な設定
- **クールダウンシステム**: お世話後の待機時間のON/OFF
- **お金システム**: お世話コストと自動収入のON/OFF
- **効果音**: ゲーム内サウンドのON/OFF（未実装）

### 難易度調整
- **カジュアルモード**: クールダウン・お金システム両方OFF
- **ノーマルモード**: どちらか片方ON
- **チャレンジモード**: 両方ON

## 🛠️ 開発機能

### デバッグパネル（開発環境のみ）
- ステータス操作（増減、最大化、リセット）
- お金の追加・減少
- クールダウンのスキップ
- 時間の操作
- データのリセット

### データ管理
- **保存場所**: ブラウザのローカルストレージ
- **自動保存**: ゲーム状態の自動保存
- **データ移行**: 非対応（ローカル環境限定）

## 💻 技術仕様

### 開発環境
- **フロントエンド**: React 18
- **スタイリング**: CSS3（カスタムCSS）
- **状態管理**: React Hooks
- **データ永続化**: localStorage
- **開発サーバー**: Create React App

### ブラウザ対応
- **推奨**: Chrome, Firefox, Safari, Edge（最新版）
- **モバイル**: iOS Safari, Android Chrome
- **レスポンシブ**: スマートフォン・タブレット対応

### パフォーマンス
- **更新頻度**: 1秒間隔での状態更新
- **メモリ使用量**: 軽量（ゲーム状態のみ保持）
- **オフライン**: 完全オフラインプレイ可能

## 🚀 セットアップ方法

### 必要環境
- Node.js 14.0.0以上
- npm 6.0.0以上

### インストール手順

```bash
# リポジトリのクローン
git clone [repository-url]
cd kamakura-tamagotchi

# 依存関係のインストール
npm install

# 開発サーバーの起動
npm start
```

### 開発サーバー
ブラウザで [http://localhost:3000](http://localhost:3000) にアクセス

### ビルド

```bash
# 本番用ビルド
npm run build

# ビルドファイルは build/ フォルダに生成
```

## 📁 プロジェクト構造

```
src/
├── components/          # Reactコンポーネント
│   ├── Game.js         # メインゲームコンポーネント
│   ├── Character.js    # キャラクター表示
│   ├── StatusBar.js    # ステータス表示
│   ├── ActionButtons.js # お世話ボタン
│   ├── Encyclopedia.js # 図鑑表示
│   ├── DebugPanel.js   # デバッグ機能
│   ├── SettingsPanel.js # 設定パネル
│   └── *.css           # 各コンポーネントのスタイル
├── utils/
│   └── gameLogic.js    # ゲームロジック・データ管理
├── App.js              # アプリケーションルート
├── App.css             # グローバルスタイル
└── index.js            # エントリーポイント
```

## 🎨 デザインコンセプト

### カラーパレット
- **プライマリ**: 紫系（#7b1fa2, #9c27b0）- 鎌倉の高貴さ
- **セカンダリ**: 青系（#2196f3, #42a5f5）- 海のイメージ
- **アクセント**: 金系（#ffd700, #ffeb3b）- 大仏の輝き

### UIデザイン
- **丸みのあるデザイン**: 親しみやすさを演出
- **グラデーション**: 美しい視覚効果
- **アニメーション**: 生き生きとしたキャラクター表現

## 🔮 今後の拡張予定

### 機能追加
- [ ] 効果音・BGMの実装
- [ ] より詳細なアニメーション
- [ ] ミニゲームの追加
- [ ] 実績システム
- [ ] ソーシャル機能（スコア共有）

### 技術改善
- [ ] PWA対応（オフラインキャッシュ）
- [ ] データエクスポート・インポート
- [ ] クラウドセーブ
- [ ] パフォーマンス最適化

## 📝 更新履歴

### v1.0.0 (2025-08-19)
- 基本的な育成システム実装
- 分岐進化システム追加
- 輪廻転生機能実装
- 図鑑システム実装
- デバッグパネル追加
- 設定システム実装

## 🤝 コントリビューション

プルリクエストやイシューの報告を歓迎します。

## 📄 ライセンス

MIT License

## 👨‍💻 開発者

作成者: [あなたの名前]  
連絡先: [メールアドレス]

---

**「輪廻の鎌倉子」** - 鎌倉の魅力と育成の楽しさを融合したユニークな育成ゲーム

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
