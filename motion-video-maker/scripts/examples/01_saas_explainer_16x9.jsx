// SaaS explainer. The product and the numbers are made up: replace them with true ones.
VIDEO = {
  name: "Tidely", format: "16:9", style: "bold_lime", sfx: "../sfx",
  scenes: [
    {type: "stat", value: 400, from: 12, label: "new messages. Before your first coffee.", sec: 3.5, vo: "Four hundred new messages. Before your first coffee."},
    {type: "words", items: ["Too many.", "Too slow.", "Too late."], beat: 24, vo: "Too many. Too slow. Too late."},
    {type: "title", text: "Meet Tidely", sub: "One calm inbox for your whole team", sec: 3.5, cut: "wipe", vo: "Meet Tidely. One calm inbox for your whole team."},
    {type: "list", text: "It sorts every message", items: ["By topic", "By urgency", "By who should answer"], sec: 4.5, step: 18, vo: "It sorts every message by topic, urgency, and who should answer."},
    {type: "compare", label: "First reply time", before: "14 hours", after: "2 hours", sec: 4, dark: true, vo: "So your first reply goes from fourteen hours to two."},
    {type: "end", name: "Tidely", text: "Inbox, sorted.", button: "Try it free", sec: 5, vo: "Tidely. Inbox, sorted."}
  ]
};
