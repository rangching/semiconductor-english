// ============================================================
//  影片連結（由 site_writeback.py 自動回寫，也可以手動改）
//  youtube ：影片 ID 或網址      short  ：直式重點版（Shorts）ID
//  duration：片長 "6:35"          sections：各小節開始秒數（數量＝小節數），null 用 content.js 預估
//  noVoice ：無旁白版 ID          mp4    ：自架 MP4（沒有 YouTube 時才用）
// ============================================================

window.SERIES_PLAYLIST = ""; // 系列播放清單網址（公開或不公開後才填）
window.SERIES_TRAILER = "";  // 系列前導片 ID（延續型系列）

window.VIDEO_LINKS = {
  u01: { youtube: "SH_9mQGoMzU", mp4: "", duration: "8:45", sections: [12, 45.2, 105.8, 195.6, 245.3, 321.8, 372.4, 432.3], noVoice: "", short: "" },
  u02: { youtube: "R5eXmRYFo5Y", mp4: "", duration: "9:19", sections: [12, 52.7, 120.1, 187.3, 257.1, 337.3, 393.3, 456.5], noVoice: "", short: "" },
  u03: { youtube: "9t7RM5LOTSg", mp4: "", duration: "9:31", sections: [12, 44.1, 92.4, 148, 246.7, 324.1, 407, 469.6], noVoice: "", short: "" },
  u04: { youtube: "T1adDMXJbr8", mp4: "", duration: "9:39", sections: [12, 55.5, 129.1, 197.3, 264.6, 337.8, 409.5, 478.4], noVoice: "", short: "" },
  u05: { youtube: "8MlB_fUMzgQ", mp4: "", duration: "9:38", sections: [12, 44.7, 95.8, 142.5, 237.7, 299.7, 399.9, 469], noVoice: "", short: "" },
  u06: { youtube: "ivyUx-CMxiU", mp4: "", duration: "9:31", sections: [12, 42.3, 133.5, 198.7, 268.4, 340.6, 414.9, 477.3], noVoice: "", short: "" },
  u07: { youtube: "pc4jLJoUEW0", mp4: "", duration: "9:31", sections: [12, 43.3, 107, 169.6, 261.7, 322, 408.6, 469], noVoice: "", short: "" },
  u08: { youtube: "0oFuB7UAYuE", mp4: "", duration: "9:31", sections: [12, 50.3, 125.9, 197.8, 253.6, 346.6, 411.1, 459.2], noVoice: "", short: "" },
  u09: { youtube: "MV80xUrWdag", mp4: "", duration: "9:27", sections: [12, 47.2, 117.8, 175.1, 251.5, 331.5, 395.6, 460.1], noVoice: "", short: "" },
  u10: { youtube: "0-bDkgdPcRA", mp4: "", duration: "9:31", sections: [12, 54.6, 110.8, 165.3, 226.4, 320.3, 418.7, 464.3], noVoice: "", short: "" },
  u11: { youtube: "SsFfLQPCpCE", mp4: "", duration: "9:28", sections: [12, 50.8, 104.5, 186.9, 261.8, 324.7, 418.8, 472.4], noVoice: "", short: "" },
  u12: { youtube: "wtpV21ZGfJQ", mp4: "", duration: "9:32", sections: [12, 37.8, 104.1, 181.8, 243.7, 313.4, 377.6, 416.1], noVoice: "", short: "" }
};
