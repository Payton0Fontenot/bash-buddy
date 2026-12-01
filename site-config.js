// Fill these in. Empty values stay hidden.
window.BBC = {
  instagram: "",   // full link, for example https://instagram.com/yourhandle
  reels: ["", "", ""],  // links to three Instagram reels or posts for "See it in action"
  tiktok: "",      // full link
  email: "bashbuddyco@gmail.com",
  formEndpoint: "", // form service URL (Formspree or similar) for the signup form
  // Birthday Bash reservations save to this Google Form (and its linked Sheet)
  reserveForm: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLScnzRKnKn18pBZR7iqBlLM_JBMwMHbS8QI_Dt7FDnYmqsZ3og/formResponse",
    fields: {
      name: "entry.1122122589",        // First name
      email: "entry.893303035",        // Email
      party_date: "entry.1631771281",  // Party date
      guests: "entry.753292370",       // Guest count
      color: "entry.1229270002",       // Fringe color
      game: "entry.484802105",         // Crowd Favorite game
      price_shown: "entry.1271090736"  // Price shown
    }
  },
  // "Join The Party!" email list signups save to this Google Form (and its linked Sheet)
  signupForm: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSd_6Exbm6DE2dFiN3TFRj4WnO0awzPrx7Vq3b5ep2FuZQ1LVQ/formResponse",
    fields: {
      email: "entry.1271090736",   // Email address
      themes: "entry.893303035",   // Which themes should we make next? (checkboxes with Other)
      where: "entry.753292370"     // Where will you host? (multiple choice with Other)
    }
  },
  // Party HQ playlists (bashbuddyco.com/party). Paste each share link; empty ones show "soon".
  playlists: {
    party:     { spotify: "", apple: "" },  // Bash Buddy Party Mix (clean)
    afterdark: { spotify: "", apple: "" },  // Bash Buddy After Dark Mix (explicit)
    kids:      { spotify: "", apple: "" }   // Bash Buddy Kids Mix
  },
  // Contact page messages save to this Google Form (and its linked Sheet)
  contactForm: {
    action: "https://docs.google.com/forms/d/e/1FAIpQLSdwOkBXb_cGThPJ6dPsFgnlt2XnPoe8w6KO8yn78RUpdmI6lA/formResponse",
    fields: {
      name: "entry.542380894",     // Name
      email: "entry.2138009265",   // Email
      topic: "entry.1223670166",   // Topic
      message: "entry.1142106067"  // Message
    }
  }
};
