// テーマは OS の設定に従う。ボタンで OS の設定と違うテーマを選んだときだけ、そのテーマを localStorage に保存し、<html> の data-theme 属性に入れる。OS の設定と同じテーマに戻したときは保存を消し、再び OS の設定に従わせる。
// 保存したテーマを本文の描画より前に適用するため、このスクリプトは <head> にインラインで出力する。

const KEY = "theme";

const root = document.documentElement;

const stored = localStorage.getItem(KEY);
if (stored === "light" || stored === "dark") {
  root.dataset.theme = stored;
}

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".site-theme");

  button.addEventListener("click", () => {
    const os = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const next = (root.dataset.theme ?? os) === "dark" ? "light" : "dark";

    if (next === os) {
      localStorage.removeItem(KEY);
      delete root.dataset.theme;
    } else {
      localStorage.setItem(KEY, next);
      root.dataset.theme = next;
    }
  });

  button.hidden = false;
});
