document.getElementById("copy").addEventListener("click", async () => {
  // 現在のウィンドウにあるすべてのタブを取得
  const tabs = await chrome.tabs.query({ currentWindow: true });

  // URLを改行で連結
  const urls = tabs.map(t => t.url).join("\n");

  // クリップボードにコピー
  await navigator.clipboard.writeText(urls);

  // 結果を画面に表示
  document.getElementById("msg").textContent = "コピーしました！";
});
