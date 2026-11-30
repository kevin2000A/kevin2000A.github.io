// Public information of the page. Everything that names people, institutions or links lives here.
// An empty entry hides its part of the page, so the page can go online before every detail is fixed.
window.SITE = {
  venue: "",                                   // for example "CVPR 2027". Leave empty to hide the line.
  // One entry per author: { name: "Ada Lovelace", url: "https://...", aff: [1], note: "*" }.
  // aff lists positions in affiliations, starting at 1. Leave the list empty to hide authors and affiliations.
  authors: [],
  affiliations: [],                            // for example ["University A", "Institute B"]
  notes: {},                                   // for example { "*": "Equal contribution" }
  links: {                                     // an empty link shows the button as "coming soon"
    paper: "",
    code: "",
    data: "",
    checkpoints: "",
  },
  // BibTeX entry as one string between backticks. Leave empty to hide the block.
  bibtex: "",
};
