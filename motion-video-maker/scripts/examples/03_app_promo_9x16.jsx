// App promo. Put screen recordings next to this file and add file: "my_screen.mp4" to the media scenes. Made-up app.
VIDEO = {
  name: "Pacer", format: "9:16", style: "dark_tech", sfx: "../sfx",
  scenes: [
    {type: "title", text: "Your run. Your plan.", sub: "Made new every morning", sec: 2.5},
    {type: "media", text: "Opens with today's plan", sec: 3},
    {type: "media", text: "Adjusts when you are tired", sec: 3, cut: "wipe"},
    {type: "stat", value: 5, suffix: " min", label: "to set up your first plan", sec: 3},
    {type: "end", name: "Pacer", text: "Run a little smarter.", button: "Download the app", sec: 3.5}
  ]
};
