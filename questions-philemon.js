// Bible Diagnostic Quiz — Philemon question bank
// 14 free-response questions on Paul's one-chapter letter: what he asks,
// why, and how he makes the appeal, plus name recall from the greeting and
// closing (the letter is short enough for names to be fair game).
// 13 are regular questions; 1 is a recall question (fill in the blanks
// from Philemon 15-16) that carries the reference in the prompt on purpose.
// Grouped into 3 sections (used as `category` for sampling and the results
// breakdown, same as the other single-book banks).
// Self-graded — the app reveals the accepted answer and the user marks
// their own typed answer correct or incorrect.
//
// Philemon has only one chapter, so citations give verse numbers
// ("Philemon 15-16") and `esvChapter` is just the book name.
//
// Shape: { id, category, prompt, answer, accepted?: [alternate acceptable phrasings], esvChapter?: "Book Chapter" }

const QUESTIONS_PHILEMON = [

  // ---------------- Greeting & Thanksgiving (1-7) ----------------
  { id: 5701, category: "Greeting & Thanksgiving", prompt: "Who is named with Paul as sending the letter?", answer: "Timothy, \"our brother\" (Philemon 1)", esvChapter: "Philemon" },
  { id: 5702, category: "Greeting & Thanksgiving", prompt: "Besides Philemon, who else is the letter addressed to?", answer: "Apphia \"our sister,\" Archippus \"our fellow soldier,\" and the church in your house (Philemon 2)", accepted: ["Apphia, Archippus, and the house church"], esvChapter: "Philemon" },
  { id: 5703, category: "Greeting & Thanksgiving", prompt: "How does Paul describe himself in the opening line, and how does that description come back when he makes his appeal?", answer: "As a prisoner for Christ Jesus (rather than as an apostle). When he appeals, he again calls himself an old man and now a prisoner also for Christ Jesus (Philemon 1, 9)", accepted: ["A prisoner for Christ Jesus"], esvChapter: "Philemon" },
  { id: 5704, category: "Greeting & Thanksgiving", prompt: "What has Paul heard about Philemon that makes him thank God?", answer: "Philemon's love and his faith toward the Lord Jesus and for all the saints; the hearts of the saints have been refreshed through him (Philemon 4-7)", accepted: ["His love and faith"], esvChapter: "Philemon" },

  // ---------------- The Appeal for Onesimus (8-16) ----------------
  { id: 5705, category: "The Appeal for Onesimus", prompt: "Paul says he could command Philemon to do what is required. Why does he appeal instead?", answer: "For love's sake he prefers to appeal (Philemon 8-9)", accepted: ["So that Philemon's goodness would be willing and not forced (verse 14)"], esvChapter: "Philemon" },
  { id: 5706, category: "The Appeal for Onesimus", prompt: "How has Onesimus changed, and what has he become to Paul?", answer: "He was formerly useless to Philemon but is now useful to both Philemon and Paul; Paul calls him his child, whose father he became in his imprisonment (Philemon 10-11)", accepted: ["He became a believer through Paul; useless to useful"], esvChapter: "Philemon" },
  { id: 5707, category: "The Appeal for Onesimus", prompt: "Paul would have liked to keep Onesimus with him. Why does he send him back instead?", answer: "He preferred to do nothing without Philemon's consent, so that Philemon's goodness would not be by compulsion but of his own accord (Philemon 13-14)", esvChapter: "Philemon" },
  { id: 5708, category: "The Appeal for Onesimus", prompt: "Fill in the blanks (ESV, Philemon 15-16): \"For this perhaps is why he was parted from you for a while, that you might have him back forever, no longer as a ___ but more than a ___, as a ___—especially to me, but how much more to you, both in the flesh and ___.\"", answer: "\"...no longer as a bondservant but more than a bondservant, as a beloved brother—especially to me, but how much more to you, both in the flesh and in the Lord.\" The missing words are \"bondservant\" (twice), \"beloved brother\", and \"in the Lord\" (Philemon 15-16)", esvChapter: "Philemon" },

  // ---------------- Pledge & Final Greetings (17-25) ----------------
  { id: 5709, category: "Pledge & Final Greetings", prompt: "If Philemon considers Paul his partner, how is he to receive Onesimus?", answer: "As he would receive Paul himself (Philemon 17)", esvChapter: "Philemon" },
  { id: 5710, category: "Pledge & Final Greetings", prompt: "What does Paul offer about any wrong or debt, and what does he remind Philemon of as he offers it?", answer: "Charge it to Paul's account, and Paul will repay it (written in his own hand), to say nothing of Philemon owing Paul even his own self (Philemon 18-19)", esvChapter: "Philemon" },
  { id: 5711, category: "Pledge & Final Greetings", prompt: "As he closes his appeal, what is Paul confident Philemon will do?", answer: "That he will be obedient and do even more than Paul says (Philemon 21)", esvChapter: "Philemon" },
  { id: 5712, category: "Pledge & Final Greetings", prompt: "Who does Paul call his fellow prisoner in Christ Jesus when passing on greetings?", answer: "Epaphras (Philemon 23)", esvChapter: "Philemon" },
  { id: 5713, category: "Pledge & Final Greetings", prompt: "Name the four fellow workers who send greetings at the end of the letter.", answer: "Mark, Aristarchus, Demas, and Luke (Philemon 24)", accepted: ["Any order"], esvChapter: "Philemon" },
  { id: 5714, category: "Pledge & Final Greetings", prompt: "Taken as a whole, what does this letter show about how faith in Christ changes relationships?", answer: "A relationship of master and bondservant is to be reshaped by life in Christ: Onesimus is to be received as a beloved brother, more than a bondservant, and welcomed as Paul himself would be, with Paul willing to bear the cost of any wrong (Philemon 15-19)", accepted: ["Believers receive one another as family in Christ, whatever their social standing"], esvChapter: "Philemon" },

];
