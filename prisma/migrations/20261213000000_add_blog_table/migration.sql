CREATE TABLE IF NOT EXISTS public."ブログ情報" (
    "id" SERIAL PRIMARY KEY,
    "タイトル" TEXT NOT NULL,
    "投稿日" DATE NOT NULL,
    "内容" TEXT NOT NULL
);
