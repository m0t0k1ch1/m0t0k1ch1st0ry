// テーマは、OS の設定に従う。切り替えボタンで OS の設定と違うテーマを選んだときだけ、選んだテーマを localStorage に保存し、<html> の data-theme 属性に入れる。
// このスクリプトは <head> にインラインで書き、本文を描画する前に data-theme 属性を入れる。外部ファイルにすると、読み込むまでの間、OS の設定のテーマで表示されてしまう。

const KEY = "theme";
const THEMES = ["light", "dark"];

const root = document.documentElement;
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");

function load() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function save(theme) {
  try {
    if (theme) {
      localStorage.setItem(KEY, theme);
    } else {
      localStorage.removeItem(KEY);
    }
  } catch {
    // 保存できないときは、このページの中でだけ切り替える。
  }
}

function osTheme() {
  return darkQuery.matches ? "dark" : "light";
}

function currentTheme() {
  return root.dataset.theme || osTheme();
}

function apply(theme) {
  if (THEMES.includes(theme)) {
    root.dataset.theme = theme;
  } else {
    delete root.dataset.theme;
  }
}

function syncButton() {
  const button = document.querySelector(".site-theme");
  if (button) {
    button.setAttribute("aria-pressed", String(currentTheme() === "dark"));
  }
}

apply(load());

document.addEventListener("DOMContentLoaded", () => {
  const button = document.querySelector(".site-theme");
  if (!button) {
    return;
  }

  button.addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    // OS の設定と同じテーマに戻したときは、保存を消し、再び OS の設定に従わせる。
    const stored = next === osTheme() ? null : next;
    apply(stored);
    save(stored);
    syncButton();
  });

  darkQuery.addEventListener("change", syncButton);

  syncButton();
  button.hidden = false;
});
