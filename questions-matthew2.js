// Bible Diagnostic Quiz — Matthew Quiz 2 (chapter-locator) question bank
// 50 free-response questions, all in the format "in which chapter of
// Matthew is ___ found?" — a different test than the content-recall
// questions.js/questions-matthew.js banks: this one tests knowing WHERE
// something is, not WHAT happened. Grouped into the same 8 narrative-arc
// sections as questions-matthew.js (used as `category` for sampling and
// the results breakdown), so the two Matthew banks stay comparable.
// Self-graded — the app reveals the accepted answer and the user marks
// their own typed answer correct or incorrect.
//
// Shape: { id, category, prompt, answer, accepted?: [alternate acceptable phrasings] }
//
// Answers give the chapter (the actual thing being tested) plus a verse
// range in parentheses where a specific range is clearly identifiable,
// so the self-grader has something to check against.

const QUESTIONS_MATTHEW2 = [

  // ---------------- Birth & Preparation (ch 1-4) ----------------
  { id: 4201, category: "Birth & Preparation", prompt: "In which chapter of Matthew is Jesus' genealogy, tracing him from Abraham through David, found?", answer: "Matthew 1 (vv. 1-17)", esvChapter: "Matthew 1" },
  { id: 4202, category: "Birth & Preparation", prompt: "In which chapter of Matthew do the wise men (magi) visit, following a star to find the newborn king?", answer: "Matthew 2 (vv. 1-12)", esvChapter: "Matthew 2" },
  { id: 4203, category: "Birth & Preparation", prompt: "In which chapter of Matthew does Herod order the killing of the infants of Bethlehem, and the family flee to Egypt?", answer: "Matthew 2 (vv. 13-18)", esvChapter: "Matthew 2" },
  { id: 4204, category: "Birth & Preparation", prompt: "In which chapter of Matthew does John the Baptist preach in the wilderness and baptize Jesus?", answer: "Matthew 3 (vv. 1-17)", esvChapter: "Matthew 3" },
  { id: 4205, category: "Birth & Preparation", prompt: "In which chapter of Matthew is Jesus tempted by the devil in the wilderness?", answer: "Matthew 4 (vv. 1-11)", esvChapter: "Matthew 4" },
  { id: 4206, category: "Birth & Preparation", prompt: "In which chapter of Matthew does Jesus call his first disciples beside the Sea of Galilee?", answer: "Matthew 4 (vv. 18-22)", esvChapter: "Matthew 4" },

  // ---------------- The Sermon on the Mount (ch 5-7) ----------------
  { id: 4207, category: "The Sermon on the Mount", prompt: "In which chapter of Matthew are the Beatitudes found?", answer: "Matthew 5 (vv. 3-12)", esvChapter: "Matthew 5" },
  { id: 4208, category: "The Sermon on the Mount", prompt: "In which chapter of Matthew does Jesus deliver the \"You have heard it said... but I say to you\" teachings on anger, retaliation, and loving enemies?", answer: "Matthew 5 (vv. 21-48)", esvChapter: "Matthew 5" },
  { id: 4209, category: "The Sermon on the Mount", prompt: "In which chapter of Matthew does Jesus teach the Lord's Prayer?", answer: "Matthew 6 (vv. 9-13)", esvChapter: "Matthew 6" },
  { id: 4210, category: "The Sermon on the Mount", prompt: "In which chapter of Matthew does Jesus teach on not being anxious, using the birds of the air and the lilies of the field?", answer: "Matthew 6 (vv. 25-34)", esvChapter: "Matthew 6" },
  { id: 4211, category: "The Sermon on the Mount", prompt: "In which chapter of Matthew is the Golden Rule found?", answer: "Matthew 7 (v. 12)", esvChapter: "Matthew 7" },
  { id: 4212, category: "The Sermon on the Mount", prompt: "In which chapter of Matthew does the Sermon on the Mount end with the parable of the wise and foolish builders?", answer: "Matthew 7 (vv. 24-27)", esvChapter: "Matthew 7" },
  { id: 4213, category: "The Sermon on the Mount", prompt: "Matthew's Gospel is built around five major teaching discourses, each closing with a form of \"when Jesus had finished these sayings.\" In order, in which chapters do they fall?", answer: "The Sermon on the Mount (5-7), the Mission Discourse (10), the Parables of the Kingdom (13), the Community Discourse (18), and the Olivet Discourse (24-25)", accepted: ["Chapter 13's discourse is also called the \"Parabolic Discourse\""], esvChapter: "Matthew 5" },

  // ---------------- Miracles & the Call to Follow (ch 8-10) ----------------
  { id: 4214, category: "Miracles & the Call to Follow", prompt: "In which chapter of Matthew does Jesus heal a centurion's servant from a distance?", answer: "Matthew 8 (vv. 5-13)", esvChapter: "Matthew 8" },
  { id: 4215, category: "Miracles & the Call to Follow", prompt: "In which chapter of Matthew does Jesus calm the storm on the lake?", answer: "Matthew 8 (vv. 23-27)", esvChapter: "Matthew 8" },
  { id: 4216, category: "Miracles & the Call to Follow", prompt: "In which chapter of Matthew does Jesus call Matthew at the tax booth?", answer: "Matthew 9 (v. 9)", esvChapter: "Matthew 9" },
  { id: 4217, category: "Miracles & the Call to Follow", prompt: "In which chapter of Matthew does Jesus heal the woman with a discharge of blood and raise a ruler's daughter, in the same episode?", answer: "Matthew 9 (vv. 18-26)", esvChapter: "Matthew 9" },
  { id: 4218, category: "Miracles & the Call to Follow", prompt: "In which chapter of Matthew does Jesus send out the Twelve on their mission?", answer: "Matthew 10 (vv. 1-15)", esvChapter: "Matthew 10" },
  { id: 4219, category: "Miracles & the Call to Follow", prompt: "In which chapter of Matthew does Jesus warn the Twelve that he brings \"not peace, but a sword\"?", answer: "Matthew 10 (vv. 34-39)", esvChapter: "Matthew 10" },

  // ---------------- Opposition & Kingdom Parables (ch 11-13) ----------------
  { id: 4220, category: "Opposition & Kingdom Parables", prompt: "In which chapter of Matthew does John the Baptist, from prison, send disciples to ask if Jesus is \"the one who is to come\"?", answer: "Matthew 11 (vv. 2-6)", esvChapter: "Matthew 11" },
  { id: 4221, category: "Opposition & Kingdom Parables", prompt: "In which chapter of Matthew does Jesus say, \"Come to me, all who labor and are heavy laden\"?", answer: "Matthew 11 (vv. 28-30)", esvChapter: "Matthew 11" },
  { id: 4222, category: "Opposition & Kingdom Parables", prompt: "In which chapter of Matthew is Jesus accused of casting out demons by Beelzebul?", answer: "Matthew 12 (vv. 22-32)", esvChapter: "Matthew 12" },
  { id: 4223, category: "Opposition & Kingdom Parables", prompt: "In which chapter of Matthew does Jesus give \"the sign of Jonah\" as the only sign to that generation?", answer: "Matthew 12 (vv. 38-42)", esvChapter: "Matthew 12" },
  { id: 4224, category: "Opposition & Kingdom Parables", prompt: "In which chapter of Matthew is the parable of the sower found?", answer: "Matthew 13 (vv. 1-23)", esvChapter: "Matthew 13" },
  { id: 4225, category: "Opposition & Kingdom Parables", prompt: "In which chapter of Matthew are the parables of the mustard seed and the leaven found?", answer: "Matthew 13 (vv. 31-33)", esvChapter: "Matthew 13" },

  // ---------------- Bread, Confession & the Community (ch 14-18) ----------------
  { id: 4226, category: "Bread, Confession & the Community", prompt: "In which chapter of Matthew is the death of John the Baptist recounted?", answer: "Matthew 14 (vv. 1-12)", esvChapter: "Matthew 14" },
  { id: 4227, category: "Bread, Confession & the Community", prompt: "In which chapter of Matthew does Jesus feed the five thousand?", answer: "Matthew 14 (vv. 13-21)", esvChapter: "Matthew 14" },
  { id: 4228, category: "Bread, Confession & the Community", prompt: "In which chapter of Matthew does Jesus commend the faith of the Canaanite woman?", answer: "Matthew 15 (vv. 21-28)", esvChapter: "Matthew 15" },
  { id: 4229, category: "Bread, Confession & the Community", prompt: "In which chapter of Matthew does Peter confess Jesus as \"the Christ, the Son of the living God\" at Caesarea Philippi?", answer: "Matthew 16 (vv. 13-20)", esvChapter: "Matthew 16" },
  { id: 4230, category: "Bread, Confession & the Community", prompt: "In which chapter of Matthew is Jesus transfigured before Peter, James, and John?", answer: "Matthew 17 (vv. 1-8)", esvChapter: "Matthew 17" },
  { id: 4231, category: "Bread, Confession & the Community", prompt: "In which chapter of Matthew does Jesus pay the temple tax with a coin found in a fish's mouth?", answer: "Matthew 17 (vv. 24-27)", esvChapter: "Matthew 17" },
  { id: 4232, category: "Bread, Confession & the Community", prompt: "In which chapter of Matthew is the parable of the unforgiving servant found?", answer: "Matthew 18 (vv. 23-35)", esvChapter: "Matthew 18" },

  // ---------------- The Road to Jerusalem & Confrontation (ch 19-23) ----------------
  { id: 4233, category: "The Road to Jerusalem & Confrontation", prompt: "In which chapter of Matthew does Jesus tell the rich young man to sell his possessions?", answer: "Matthew 19 (vv. 16-22)", esvChapter: "Matthew 19" },
  { id: 4234, category: "The Road to Jerusalem & Confrontation", prompt: "In which chapter of Matthew is the parable of the laborers in the vineyard found?", answer: "Matthew 20 (vv. 1-16)", esvChapter: "Matthew 20" },
  { id: 4235, category: "The Road to Jerusalem & Confrontation", prompt: "In which chapter of Matthew does Jesus enter Jerusalem to shouts of \"Hosanna\"?", answer: "Matthew 21 (vv. 1-11)", esvChapter: "Matthew 21" },
  { id: 4236, category: "The Road to Jerusalem & Confrontation", prompt: "In which chapter of Matthew does Jesus overturn the tables of the money changers in the temple?", answer: "Matthew 21 (vv. 12-13)", esvChapter: "Matthew 21" },
  { id: 4237, category: "The Road to Jerusalem & Confrontation", prompt: "In which chapter of Matthew is the parable of the wedding feast found?", answer: "Matthew 22 (vv. 1-14)", esvChapter: "Matthew 22" },
  { id: 4238, category: "The Road to Jerusalem & Confrontation", prompt: "In which chapter of Matthew does Jesus name the greatest commandment?", answer: "Matthew 22 (vv. 34-40)", esvChapter: "Matthew 22" },
  { id: 4239, category: "The Road to Jerusalem & Confrontation", prompt: "In which chapter of Matthew does Jesus pronounce his woes on the scribes and Pharisees?", answer: "Matthew 23 (vv. 13-36)", esvChapter: "Matthew 23" },

  // ---------------- The Olivet Discourse (ch 24-25) ----------------
  { id: 4240, category: "The Olivet Discourse", prompt: "In which chapter of Matthew does Jesus predict the temple's destruction — \"not one stone left on another\"?", answer: "Matthew 24 (vv. 1-2)", esvChapter: "Matthew 24" },
  { id: 4241, category: "The Olivet Discourse", prompt: "In which chapter of Matthew does Jesus say that \"concerning that day and hour no one knows\"?", answer: "Matthew 24 (v. 36)", esvChapter: "Matthew 24" },
  { id: 4242, category: "The Olivet Discourse", prompt: "In which chapter of Matthew is the parable of the ten virgins found?", answer: "Matthew 25 (vv. 1-13)", esvChapter: "Matthew 25" },
  { id: 4243, category: "The Olivet Discourse", prompt: "In which chapter of Matthew is the judgment of the sheep and the goats found?", answer: "Matthew 25 (vv. 31-46)", esvChapter: "Matthew 25" },

  // ---------------- Passion & Resurrection (ch 26-28) ----------------
  { id: 4244, category: "Passion & Resurrection", prompt: "In which chapter of Matthew does Jesus institute the Last Supper?", answer: "Matthew 26 (vv. 26-29)", esvChapter: "Matthew 26" },
  { id: 4245, category: "Passion & Resurrection", prompt: "In which chapter of Matthew does Jesus pray in Gethsemane and get arrested?", answer: "Matthew 26 (vv. 36-56)", esvChapter: "Matthew 26" },
  { id: 4246, category: "Passion & Resurrection", prompt: "In which chapter of Matthew does Peter deny Jesus three times?", answer: "Matthew 26 (vv. 69-75)", esvChapter: "Matthew 26" },
  { id: 4247, category: "Passion & Resurrection", prompt: "In which chapter of Matthew does Judas die after returning the thirty pieces of silver?", answer: "Matthew 27 (vv. 3-10)", esvChapter: "Matthew 27" },
  { id: 4248, category: "Passion & Resurrection", prompt: "In which chapter of Matthew is Jesus crucified?", answer: "Matthew 27 (vv. 32-56)", esvChapter: "Matthew 27" },
  { id: 4249, category: "Passion & Resurrection", prompt: "In which chapter of Matthew is Jesus' resurrection recounted?", answer: "Matthew 28 (vv. 1-10)", esvChapter: "Matthew 28" },
  { id: 4250, category: "Passion & Resurrection", prompt: "In which chapter of Matthew does Jesus give the Great Commission?", answer: "Matthew 28 (vv. 16-20)", esvChapter: "Matthew 28" },

];
