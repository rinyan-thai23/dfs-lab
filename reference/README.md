# reference：調べ物の下ごしらえ

- `google_business_categories.txt`：Googleビジネスのカテゴリ名の一覧（5,316種類・名前だけ）。業種の候補を探す時に使う。
  - 英語のID形式（例：`restaurant`）。マップ検索の結果に出る日本語名（例：「整体」）とは表記がちがう。
  - 取り直し：`GET /v3/business_data/business_listings/categories`（無料）
- 件数つきの元データは `reference/data/`（`.gitignore` で非公開、手元だけ）。
- `japan_top500_categories.txt`：日本で登録が多いカテゴリ上位500（多い順・名前だけ）。件数つきは `reference/data/`（手元のみ）。
