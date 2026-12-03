# 立方模様総覧

三×三×三立方体の模様十七型について、外観、部品の移動、群論上の性質、最短経路、簡易経路を記す静的サイト。

## 内容

- 各型の立体図（牽引で回転）、背面図、展開図、部品移動図
- 隅片・辺片の巡回構造、置換の偶奇、周期
- 面回転計量（HTM）における最短性：12 手以下を網羅する双方向全探索による証明、または下界と上界
- スライス回転計量（STM）における最短手順（8 手以下を網羅）
- 簡易経路と逐次再生器（全手順について終局の一致を頁内で検証）
- 数理の章：行列と連立方程式に比すべき対応を十九段で論ずる。第一部（置換行列、単項行列、不変量と有限体上の一次方程式、共役と相似、交換子とリー括弧、中心とスカラー行列、剰余類と二段階法、群作用と固定部分群、ケイリーグラフ、表現）、第二部（完全列と半直積、アーベル化、組成列と可解性、表示、シロー理論、SO(3) とリー代数、バーンサイド計数、圏と関手）
- 実験室：各型の単項行列・行列式・跡・特性多項式・周期の計算、交換子と共役の計算機、SO(3) の回転の交換子と中層回転の対応

## 公開

GitHub Pages：Settings → Pages → Source を「Deploy from a branch」、Branch を `main` / `(root)` とする。

## 計算資料（`tools/`）

| ファイル | 役割 |
|---|---|
| `cube.py` | 54 片の位置・法線による模型 |
| `patterns.py` | 十七型の古典手順 |
| `analyze.py` | 巡回構造・周期・二段階法（`pip install kociemba`） |
| `mitm.c` / `gen_moves.py` | HTM 双方向全探索（深さ 6 + 6） |
| `stm.py` | STM 双方向探索（深さ 4 + 4、全体回転を同一視） |
| `data.json` | 生成データ（`assets/data.js` の元） |

再現手順：

```sh
cd tools
python3 analyze.py                       # analysis.json
python3 gen_moves.py > moves.h && clang -O2 -o mitm mitm.c
python3 -c "from cube import *; from patterns import PATTERNS; [print(''.join(apply(SOLVED,a))) for *_,a in PATTERNS]" | ./mitm > mitm.txt
python3 stm.py                           # stm.json
```
