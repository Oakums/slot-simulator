# Slot Simulator Skills Introduction

## 1. Directory Structure
- common: 機種共通の仕様を記述する（世代別フォルダで管理する）。
- a_type: 6号機内規を前提としたAタイプ固有仕様を記述する。
- a_type_ver1: 6号機内規を前提とした開発中AタイプVer1の機種依存仕様を記述する。
- c_type: Cタイプ固有仕様を記述する。

### Common Detail
- `common/sixth_gen/`: 6号機共通仕様
- `common/fifth_gen/`: 5号機共通仕様（将来追加）

## 2. Update Policy
- 共通仕様は `.github/skills/common/<generation>/` を更新する。
- Aタイプ固有仕様は `.github/skills/a_type/` を更新する。
- 開発中機種（AタイプVer1）依存仕様は `.github/skills/a_type_ver1/` を優先更新する。
- Cタイプ固有仕様は `.github/skills/c_type/` を更新する。
- 「Aタイプ準拠の既存SKILL」と「新たに提示された仕様」に乖離がある場合は、現在開発中の機種専用SKILLを更新する。

## 3. Current Skill Files
- common:
	- `lottery-logic.md` (compatibility entry)
	- `sixth_gen/lottery-logic.md`
	- `sixth_gen/terminology.md`
- a_type: `lottery-logic.md`, `pay-table.md`, `bonus-system.md`
- a_type_ver1: `lottery-logic.md`, `pay-table.md`
- c_type: `lottery-logic.md`, `pay-table.md`, `bonus-system.md`