# Slot Simulator

Aタイプスロットのシミュレーターです。
現在の実装は `a_type_ver1` として `src/a_type_ver1` 配下に配置しています。

## 動作環境
- Node.js
- npm

## セットアップ
```bash
npm install
```

## 実行方法
### 通常実行（Aタイプ設定1）
```bash
npm start
```

### ランチャー指定で実行（ランチャー 設定）
```bash
npm start -- a 1
npm start -- a1 6
npm start -- c 1
```

- 引数順は `ランチャー 設定` です。
- ランチャーは `a | a1 | c | c1` を受け付けます。
- 設定は `1〜6` を受け付けます（現時点で設定切替が有効なのはAタイプ）。
- 互換のため `npm start -- 6` も引き続きAタイプ設定指定として動作します。

## シミュレータの使い方
### 1. まず1回実行して挙動を確認
```bash
npm start -- a1 1
```

- Aタイプ設定1で1回シミュレーションを実行し、ターミナルに結果サマリを表示します。

### 2. 設定を変えて比較
```bash
npm start -- a1 6
```

- 設定値を変えると、同じゲーム数でもボーナス回数や差枚の傾向が変わります。

### 3. 複数試行の差枚統計を出力（CSV/JSON/SVG）
```bash
npm run stats:a -- --runs 30 --setting 1 --out a1_300g_30trials
```

- `--runs`: 試行回数（例: 30回）
- `--setting`: 設定（1〜6）
- `--out`: 出力ファイルの接頭辞
- 1試行あたりのゲーム数（=シミュレーション上の試行回数）は `src/a_type_ver1/core/config.ts` の `TOTAL_GAMES` に準拠します。

生成物（リポジトリ直下）:
- `a1_300g_30trials.csv`（試行ごとの生データ）
- `a1_300g_30trials.json`（統計サマリ+生データ）
- `a1_300g_30trials.svg`（差枚ヒストグラム）

SVGでは、差枚レンジを0基準の対称軸で描画し、`sd` や `plus`（差枚プラス確率）もヘッダーに表示します。

## テスト
```bash
npm test
```

カバレッジ:
```bash
npm run coverage
```

## フォルダ構成
```text
src/
  index.ts                    # ルートランチャー（台種と設定を受け取る）
  a_type_ver1/
    index.ts                  # a_type_ver1エントリ
    simulation.ts             # runSimulationの再エクスポート
    core/
      config.ts               # 定数・設定値・設定カラム
      constants.ts            # リール配列
      types.ts                # 型定義
    features/
      bonus/                  # BonusManager
      lottery/                # 抽選ロジック
      payout/                 # 払い出しロジック
      reel/                   # 停止制御ロジック
      report/                 # 結果表示
      simulation/             # メインシミュレーション
  c_type_ver1/
    index.ts                  # c_type_ver1エントリ
    config.ts                 # C+Aタイプ用定数
    types.ts                  # C+Aタイプ用型
    simulation.ts             # 状態遷移と毎ゲーム出力ループ
```

## 設定値の編集ポイント
設定ごとのフラグ値は以下で管理しています。

- `src/a_type_ver1/core/config.ts`
- `FLAG_COLUMNS`

`FLAG_COLUMNS` は「役ごとに設定1〜6のカラム」を持つ構造です。
設定6を調整する場合は、各役の `6` の値を編集してください。

## 現状の設計方針
- 台バージョンを増やせるように、実装は `src/a_type_ver1` に分離。
- 別台を追加する場合は `src/<machine_name>_ver1` を追加して、`src/index.ts` の呼び先を切り替える想定。
- Skills / Introduction の台別分割は将来対応（現時点では共通管理）。

## 注意
免責事項： 本プロジェクトはパチスロの内部ロジックに関する学習およびシミュレーションを目的とした個人開発です。使用しているリール配列や役構成は、公開情報を基に独自に構成・改変したものであり、特定の商用機と同一であることを保証するものではありません。
