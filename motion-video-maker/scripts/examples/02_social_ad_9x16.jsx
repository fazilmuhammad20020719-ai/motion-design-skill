// Short vertical ad for Reels, TikTok and Shorts. The hook must land in the first second. Made-up brand.
VIDEO = {
  name: "Brew Box", format: "9:16", style: "warm_story", sfx: "../sfx",
  scenes: [
    {type: "words", items: ["Stop", "drinking", "sad coffee."], beat: 18},
    {type: "media", text: "Fresh beans at your door", sec: 3},
    {type: "list", text: "Every month", items: ["New beans", "Roasted this week", "Cancel any time"], sec: 3.5, step: 12},
    {type: "end", name: "Brew Box", text: "Better mornings start here.", button: "Get your first box", sec: 3.5, cut: "wipe"}
  ]
};
