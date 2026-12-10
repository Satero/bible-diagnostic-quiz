// Bible Diagnostic Quiz — Colossians question bank
// 25 free-response questions focused on comprehension: what Paul says in
// Colossians, why, and how the pieces connect. 24 are comprehension
// questions; 1 is a recall question (the five things to "put on" in Col
// 3:12) that carries the reference in the prompt on purpose, since the
// reference is the setup for the exercise, not a hint toward the answer.
// Grouped into 6 argument-arc sections (used as `category` for sampling
// and the results breakdown, same as the other single-book banks).
// Self-graded — the app reveals the accepted answer and the user marks
// their own typed answer correct or incorrect.
//
// Shape: { id, category, prompt, answer, accepted?: [alternate acceptable phrasings], esvChapter?: "Book Chapter" }

const QUESTIONS_COLOSSIANS = [

  // ---------------- Thanksgiving & Prayer (1:1-14) ----------------
  { id: 5102, category: "Thanksgiving & Prayer", prompt: "What does Paul say the gospel is doing in the world and among the Colossians, and from whom did they learn it?", answer: "It is bearing fruit and increasing, in the whole world as among them since the day they heard it and understood the grace of God in truth; they learned it from Epaphras (Colossians 1:6-7)", esvChapter: "Colossians 1" },
  { id: 5103, category: "Thanksgiving & Prayer", prompt: "Paul prays that the Colossians would be filled with the knowledge of God's will. What is the goal of that knowledge?", answer: "So that they would walk in a manner worthy of the Lord, fully pleasing to him: bearing fruit in every good work and increasing in the knowledge of God (Colossians 1:9-10)", esvChapter: "Colossians 1" },
  { id: 5105, category: "Thanksgiving & Prayer", prompt: "According to Colossians 1:12-14, what has the Father already done for believers that gives them reason to give thanks?", answer: "He has qualified them to share in the inheritance of the saints in light, delivered them from the domain of darkness, and transferred them to the kingdom of his beloved Son, in whom they have redemption, the forgiveness of sins (Colossians 1:12-14)", esvChapter: "Colossians 1" },

  // ---------------- The Supremacy of Christ (1:15-23) ----------------
  { id: 5108, category: "The Supremacy of Christ", prompt: "According to chapter 1, how did God reconcile all things to himself?", answer: "Through Christ, making peace by the blood of his cross, reconciling all things, whether on earth or in heaven (Colossians 1:19-20)", esvChapter: "Colossians 1" },
  { id: 5109, category: "The Supremacy of Christ", prompt: "How does Paul describe the Colossians' condition before Christ reconciled them?", answer: "They were alienated and hostile in mind, doing evil deeds (Colossians 1:21)", esvChapter: "Colossians 1" },
  { id: 5111, category: "The Supremacy of Christ", prompt: "According to chapter 1, what must the Colossians keep doing if they are to be presented holy and blameless before God?", answer: "Continue in the faith, stable and steadfast, not shifting from the hope of the gospel they heard (Colossians 1:22-23)", esvChapter: "Colossians 1" },

  // ---------------- Paul's Ministry & the Mystery (1:24-2:5) ----------------
  { id: 5113, category: "Paul's Ministry & the Mystery", prompt: "According to chapter 1, how does Paul view his own sufferings?", answer: "He rejoices in them (Colossians 1:24)", esvChapter: "Colossians 1" },
  { id: 5114, category: "Paul's Ministry & the Mystery", prompt: "What is the \"mystery\" hidden for ages and now revealed to the saints?", answer: "\"Christ in you, the hope of glory,\" made known among the Gentiles (Colossians 1:26-27)", accepted: ["Christ in you, including the Gentiles"], esvChapter: "Colossians 1" },
  { id: 5115, category: "Paul's Ministry & the Mystery", prompt: "What is Paul's goal in proclaiming Christ, warning and teaching everyone?", answer: "To present everyone mature in Christ (Colossians 1:28)", esvChapter: "Colossians 1" },
  { id: 5116, category: "Paul's Ministry & the Mystery", prompt: "Why does Paul want believers he has never met to know how greatly he struggles for them? What does he hope for them, and what danger does he see coming to the Colossian church?", answer: "That their hearts would be encouraged, being knit together in love, to reach full assurance of understanding and knowledge of God's mystery, Christ, in whom are hidden all the treasures of wisdom and knowledge, so that no one would delude them with plausible arguments (Colossians 2:1-4)", esvChapter: "Colossians 2" },

  // ---------------- Fullness in Christ vs. Empty Philosophy (2:6-23) ----------------
  { id: 5118, category: "Fullness in Christ vs. Empty Philosophy", prompt: "According to chapter 2, what does Paul warn could take them captive?", answer: "Philosophy and empty deceit, which is according to human tradition and the elemental spirits of the world, and not according to Christ (Colossians 2:8)", esvChapter: "Colossians 2" },
  { id: 5119, category: "Fullness in Christ vs. Empty Philosophy", prompt: "What verse says that the fullness of deity dwells in Christ?", answer: "Colossians 2:9: \"For in him the whole fullness of deity dwells bodily\"", accepted: ["Colossians 2:9-10"], esvChapter: "Colossians 2" },
  { id: 5120, category: "Fullness in Christ vs. Empty Philosophy", prompt: "How does Paul use circumcision and baptism to describe what has happened to believers?", answer: "In Christ they received a circumcision made without hands, putting off the body of the flesh; they were buried with him in baptism and raised with him through faith in the powerful working of God, who raised him from the dead (Colossians 2:11-12)", esvChapter: "Colossians 2" },
  { id: 5121, category: "Fullness in Christ vs. Empty Philosophy", prompt: "What did God do at the cross about the record of debt against us and about the rulers and authorities?", answer: "He canceled the record of debt with its legal demands, setting it aside and nailing it to the cross; he disarmed the rulers and authorities and put them to open shame, triumphing over them in him (Colossians 2:13-15)", esvChapter: "Colossians 2" },
  { id: 5122, category: "Fullness in Christ vs. Empty Philosophy", prompt: "What relationship does Paul make between food, drink, festivals, Sabbaths, and Christ?", answer: "These are a shadow of the things to come, but the substance belongs to Christ (Colossians 2:16-17)", esvChapter: "Colossians 2" },
  { id: 5123, category: "Fullness in Christ vs. Empty Philosophy", prompt: "Rules like \"Do not handle, Do not taste, Do not touch\" look wise. What is Paul's verdict on them?", answer: "They have an appearance of wisdom, with self-made religion, asceticism, and severity to the body, but they are of no value in stopping the indulgence of the flesh. Those who died with Christ should not submit to them as if still alive in the world (Colossians 2:20-23)", esvChapter: "Colossians 2" },

  // ---------------- The New Self (3:1-17) ----------------
  { id: 5124, category: "The New Self", prompt: "Why does Paul say believers should set their minds on things above and not on things on earth?", answer: "Because they have been raised with Christ, who is seated at God's right hand; they have died, their life is hidden with Christ in God, and when he appears they also will appear with him in glory (Colossians 3:1-4)", esvChapter: "Colossians 3" },
  { id: 5125, category: "The New Self", prompt: "What are believers told to \"put to death,\" and what reason does Paul give for taking it so seriously?", answer: "What is earthly in them: sexual immorality, impurity, passion, evil desire, and covetousness, which is idolatry; on account of these the wrath of God is coming (Colossians 3:5-6)", accepted: ["Sinful desires, naming a few, plus the coming wrath of God"], esvChapter: "Colossians 3" },
  { id: 5126, category: "The New Self", prompt: "Because Christ is all and in all, what changes about human relationships?", answer: "Old distinctions no longer divide: there is not Greek and Jew, circumcised and uncircumcised, barbarian, Scythian, slave, free (Colossians 3:11)", esvChapter: "Colossians 3" },
  { id: 5127, category: "The New Self", prompt: "Name the five things Colossians 3:12 tells God's chosen ones, holy and beloved, to \"put on.\"", answer: "Compassionate hearts, kindness, humility, meekness, and patience (Colossians 3:12)", accepted: ["Compassion for compassionate hearts", "Any order"], esvChapter: "Colossians 3" },
  { id: 5128, category: "The New Self", prompt: "What standard does Paul set for forgiving one another, and what does he say to put on above all else?", answer: "As the Lord has forgiven you, so you also must forgive; above all put on love, which binds everything together in perfect harmony (Colossians 3:13-14)", esvChapter: "Colossians 3" },
  { id: 5129, category: "The New Self", prompt: "What should rule in believers' hearts and dwell in them richly?", answer: "The peace of Christ should rule in their hearts, and the word of Christ should dwell in them richly (Colossians 3:15-16)", esvChapter: "Colossians 3" },

  // ---------------- Households & Closing (3:18-4:18) ----------------
  { id: 5130, category: "Households & Closing", prompt: "What common thread runs through Paul's instructions to wives, husbands, children, fathers, servants, and masters, especially the reason given to servants and masters?", answer: "Life at home and work is lived before the Lord: work heartily as for the Lord and not for men, since you are serving the Lord Christ, and masters should be just and fair, knowing they also have a Master in heaven (Colossians 3:18-4:1)", esvChapter: "Colossians 3" },
  { id: 5131, category: "Households & Closing", prompt: "How does Paul tell them to pray, and how should they behave and speak toward outsiders?", answer: "Continue steadfastly in prayer, being watchful with thanksgiving, including prayer for an open door for the word; walk in wisdom toward outsiders, making the best use of the time, with speech always gracious, seasoned with salt (Colossians 4:2-6)", esvChapter: "Colossians 4" },
  { id: 5132, category: "Households & Closing", prompt: "What does Epaphras struggle in prayer for on behalf of the Colossians?", answer: "That they may stand mature and fully assured in all the will of God (Colossians 4:12)", esvChapter: "Colossians 4" },

];
