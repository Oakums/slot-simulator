# A Type Lottery Logic Skill

## 1. Flag Table
- レバーオン時に1つの乱数（0-65535）を生成し、フラグテーブルと照合する排他抽選を行う。
- 設定値ごとの役フラグ個数は「65536中の個数」で定義する。
- 機種依存（`a_type_ver1`）のため、フラグ個数・成立条件の詳細は `.github/skills/a_type_ver1/lottery-logic.md` を参照する。

## 2. Pattern Rules
- ぶどう（GRAPE）とリプレイ（REPLAY）はフラグ成立時に必ず成立（取りこぼし不可）。
- チェリー（CHERRY）は左リール基準で成立を扱う。

## 3. Bonus Lottery Handling
- ボーナスフラグ成立後はボーナス消化終了まで通常時ボーナス再抽選を行わない。
