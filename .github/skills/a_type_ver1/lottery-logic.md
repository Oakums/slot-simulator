# A Type Ver1 Lottery Logic Skill

## 1. Flag Table (Machine Specific)
- 小役フラグ: ピエロ（PIERROT）とベル（BELL）はそれぞれ98個のフラグを持つ。
- 通常時3枚掛けのリプレイ（REPLAY）は8980フラグ。
- 1枚役A/Bは必ずボーナス重複とし、1枚役A重複BBは15個、1枚役B重複BBは9個。
- 1枚役A/B+チェリー重複: 1枚役A+チェリー重複BBは9個、1枚役B+チェリー重複BBは10個。
- ボーナス成立後の1枚掛け専用抽選テーブル: ぶどう6363 / リプレイ8980 / チェリー256 / ベル10 / ピエロ10。

## 2. Pattern Rules (Machine Specific)
- 1枚役Aの図柄成立は `BELL-BELL-7` の5ライン一致。
- 1枚役Bの図柄成立は `PIERROT-7-PIERROT` の5ライン一致。
- A/B+チェリー重複時はチェリー奪取を優先し、不可時のみ1枚役A/B成立可否を判定する。