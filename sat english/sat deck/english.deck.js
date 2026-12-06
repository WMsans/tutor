window.DECK = {
  title: 'SAT Reading & Writing — First Session Diagnostic',
  eyebrow: 'SAT Reading & Writing — first session',
  headline: 'What do you <em>already</em> read?',
  h1: '50px',
  sub: 'Thirty-eight questions drawn from the official practice tests, easiest to hardest. Every answer is the College Board\'s, not mine. We stop at the first band that fights back — that is the useful part.',
  howTitle: 'This is not a test.',
  countFine: [
    'Five bands, easiest first. Reading and grammar are mixed on purpose, exactly as they are on the real section.',
    'We stop at the first band that fights back. Everything above it is next month\'s problem.'
  ],
  rules: [
    ['var(--t2)', 'Read the question first.', 'The passage is long on purpose. Knowing what is being asked turns three paragraphs into two sentences.'],
    ['var(--t3)', 'Skip anything.', 'A blank question is data. A guess is not.'],
    ['var(--t4)', 'Quote the line that settles it.', 'Say the words from the passage that make your answer right. If you cannot point at them, the answer is a feeling.']
  ],
  tiers: [
    { n:1, color:'var(--t1)', short:'Warm-up', name:'Word meaning and the obvious answer',
      what:'A short passage with one clear context clue, a main-purpose question with one sane option, and the conventions questions that need a single rule: a pronoun agreeing with its noun, a subject agreeing with its verb.',
      topics:'Information and ideas · Craft and structure · Standard English conventions' },
    { n:2, color:'var(--t2)', short:'Core', name:'Precise word choice and first punctuation',
      what:'The word that fits the logic, not just the dictionary. Punctuation between a subject and its verb, and plurals that are not possessives. Every wrong option here is a real word used slightly wrong.',
      topics:'Words in context · Boundaries · Form, structure and sense' },
    { n:3, color:'var(--t3)', short:'Middle', name:'Structure, function, and evidence',
      what:'Why a sentence is there, how a paragraph is built, and which quotation or table row actually proves the claim. These are the questions students answer from memory of the passage instead of from the passage.',
      topics:'Text structure and purpose · Command of evidence' },
    { n:4, color:'var(--t4)', short:'Hard', name:'Transitions, and dense argument',
      what:'Reversal and concession. A transition is a logic question wearing a vocabulary costume. Plus the dangling modifier, the one conventions question that survives into the hard half of a module.',
      topics:'Transitions · Rhetorical synthesis · Subject-modifier placement' },
    { n:5, color:'var(--t5)', short:'Top end', name:'Synthesis and inference',
      what:'Notes with a stated goal, a claim you have to complete in exactly one way, two texts that disagree. The last questions of each module, where the passage does more work than the answer choices.',
      topics:'Rhetorical synthesis · Logical completion · Cross-text connections' }
  ],

  questions: [
    /* ================= tier 1 (7) ================= */
    { t:1, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q1',
      pre:'The following text is from the 1913 story “The King’s Coin” by Emily Pauline Johnson, a Kanienkahagen (Mohawk) writer also known as Tekahionwake. Fox-Foot, a young Ojibwe man, is guiding a group of fur traders who are traveling by canoe and suspects that they are being followed.',
      stem:'At supper time, Fox-Foot would allow no fire to be built, no landing to be made, no trace of their passing to be left. They ate canned meat and marmalade, drank again of the stream and pushed on, until just at dusk they reached the edge of a long, still lake, with shores of granite and dense fir forest.\n\nAs used in the text, what does the word “trace” most nearly mean?',
      choices:['Evidence','Blemish','Amount','Sketch'], ans:'A',
      note:'The rest of the sentence defines it: no fire, no landing, nothing of their passing left behind. “Trace” is evidence of having been there. “Blemish” needs something damaged, and nothing here is.' },

    { t:1, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q2',
      stem:'Many ancient sculptures of people’s heads are missing their noses. This is because the nose is the most ______ part of a sculpture of a person’s head. It is delicate and sticks out from the rest of the sculpture, making it especially easy to break.\n\nWhich choice completes the text with the most logical and precise word or phrase?',
      choices:['recognizable','fragile','common','sophisticated'], ans:'B',
      note:'“Delicate”, “sticks out”, “easy to break” — the sentence hands you the definition it wants. “Common” is true of noses and explains nothing about breakage.' },

    { t:1, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q6',
      pre:'The following text is adapted from Jean Webster’s 1912 novel Daddy-Long-Legs. The narrator is a young college student writing letters detailing her weekly experiences.',
      stem:'[The college is] organizing the Freshman basket-ball team and there’s just a chance that I shall make it. I’m little of course, but terribly quick and wiry and tough. While the others are hopping about in the air, I can dodge under their feet and grab the ball.\n\nWhich choice best states the main purpose of the text?',
      choices:['To compare basketball with other sports','To provide details of how to play basketball','To state how players will be chosen for the basketball team','To explain why the narrator thinks she might make the team'], ans:'D',
      note:'Every sentence is a reason she might be picked: small, quick, able to get under the others. Nothing here compares sports, teaches the game, or describes selection.' },

    { t:1, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q7',
      stem:'In the late 1800s, Spanish-language newspapers flourished in cities across Texas. San Antonio alone produced eleven newspapers in Spanish between 1890 and 1900. But El Paso surpassed all other cities in the state. This city produced twenty-two newspapers in Spanish during that period. El Paso is located on the border with Mexico and has always had a large population of Spanish speakers. Thus, it is unsurprising that this city became such a rich site for Spanish-language journalism.\n\nWhich choice best states the main purpose of the text?',
      choices:['To compare Spanish-language newspapers published in Texas today with ones published there during the late 1800s','To explain that Spanish-language newspapers thrived in Texas and especially in El Paso during the late 1800s','To argue that Spanish-language newspapers published in El Paso influenced the ones published in San Antonio during the late 1800s','To explain why Spanish-language newspapers published in Texas were so popular in Mexico during the late 1800s'], ans:'B',
      note:'A state-wide trend, then a city that beat it, with a reason. Option A drags in today, which the passage never mentions; C invents an influence and D invents Mexico.' },

    { t:1, tag:'Conventions', src:'Practice Test 5 · R&W M1 · Q20',
      stem:'Lê Lương Minh became the thirteenth secretary-general of the Association of Southeast Asian Nations (ASEAN) in January 2013, making ______ the first time the organization would appoint a Vietnamese leader.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?',
      choices:['these','those','this','some'], ans:'C',
      note:'The antecedent is the whole event — Minh’s appointment in January 2013 — and an event is singular. “These” and “those” both need a plural noun in front of them.' },

    { t:1, tag:'Conventions', src:'Practice Test 5 · R&W M1 · Q21',
      stem:'In 1929, Edwin Herbert Land invented a polarizing filter that was featured in a number of products, from sunglasses to 3D movies. A decade later, Land ______ his technology to invent the world’s first instant camera, the Polaroid Land camera.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?',
      choices:['used','to have used','to use','using'], ans:'A',
      note:'The main clause needs a finite verb, and “used” is the only one offered. “To have used”, “to use” and “using” are non-finite and leave the sentence with no main verb at all.' },

    { t:1, tag:'Conventions', src:'Practice Test 5 · R&W M1 · Q22',
      stem:'An online content creator who uses copyrighted songs without permission risks being demonetized (prohibited from including paid advertisements in content). The best way to avoid demonetization is to choose music from the public domain. Using one of these noncopyrighted songs ______ a creator won’t lose advertising revenue.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?',
      choices:['are ensuring','have ensured','ensure','ensures'], ans:'D',
      note:'The subject is “Using one of these noncopyrighted songs”, which is a singular activity. The verb agrees with the subject, not with the plural “songs” sitting next to it.' },

    /* ================= tier 2 (8) ================= */
    { t:2, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q3',
      stem:'K.D. Leka and colleagues found that the Sun’s corona provides an advance indication of solar flares—intense eruptions of electromagnetic radiation that emanate from active regions in the Sun’s photosphere and can interfere with telecommunications on Earth. Preceding a flare, the corona temporarily exhibits increased brightness above the region where the flare is ______.\n\nWhich choice completes the text with the most logical and precise word or phrase?',
      choices:['antecedent','impending','innocuous','perpetual'], ans:'B',
      note:'“Advance indication” and “preceding a flare” both point forward in time. “Impending” means about to happen; “antecedent” is a noun for something that came before, not an adjective for what is coming.' },

    { t:2, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q4',
      stem:'To demonstrate that the integrity of underground metal pipes can be assessed without unearthing the pipes, engineer Aroba Saleem and colleagues ______ the tendency of some metals’ internal magnetic fields to alter under stress: the team showed that such alterations can be measured from a distance and can reveal concentrations of stress in the pipes.\n\nWhich choice completes the text with the most logical and precise word or phrase?',
      choices:['hypothesized','discounted','redefined','exploited'], ans:'D',
      note:'They used a known property as a tool, and the colon tells you the second half is the result. “Hypothesized” would mean they proposed the tendency; the sentence says they demonstrated with it.' },

    { t:2, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q5',
      stem:'Despite the generalizations about human behavior they have produced, many studies of behavioral psychology have used highly unrepresentative subject pools: students at the colleges and universities where the researchers are employed. To ______ this situation, it is necessary to actively recruit subjects from diverse backgrounds and locations.\n\nWhich choice completes the text with the most logical and precise word or phrase?',
      choices:['sanction','ameliorate','rationalize','postulate'], ans:'B',
      note:'The situation is a flaw and the next clause is a fix, so the verb has to mean improve. “Sanction” means approve, which inverts the logic; “rationalize” means explain it away, which is the opposite of changing it.' },

    { t:2, tag:'Conventions', src:'Practice Test 5 · R&W M1 · Q23',
      stem:'What makes the theremin a unique musical instrument? You play it without touching it. When you place your ______ the pitch will shift as your hands move through the air.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?',
      choices:['hand’s between the two antenna’s,','hands between the two antennas,','hands’ between the two antennas’,','hands’ between the two antennas,'], ans:'B',
      note:'Two hands go between two antennas: plain plurals, no possession. An apostrophe would claim the hands own something — and nothing in the sentence is owned.' },

    { t:2, tag:'Conventions', src:'Practice Test 5 · R&W M1 · Q25',
      stem:'Long attributed to Jacques-Louis David, the preeminent Neoclassical painter of his day, the 1801 painting Marie Joséphine Charlotte du Val d’Ognes gained fresh attention in the 1990s when art historians discovered that the painting—which depicts a solitary young woman sketching—was actually the work of little-known French portrait ______ Marie-Denise Villers (1774–1821).\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?',
      choices:['artist—','artist','artist:','artist,'], ans:'B',
      note:'No punctuation between a title and the proper name that follows it. The dashes around “which depicts …” are already a pair, so a second mark here would break them.' },

    { t:2, tag:'Craft and structure', src:'Practice Test 5 · R&W M2 · Q1',
      pre:'The following text is adapted from Elizabeth von Arnim’s 1922 novel The Enchanted April. Mrs. Wilkins and her friend Rose are traveling in Italy.',
      stem:'“I’m going to have one of these gorgeous oranges,” said Mrs. Wilkins, staying where she was and reaching across to a black bowl piled with them. “Rose, how can you resist them. Look—have this one. Do have this beauty—”\n\nAnd she held out a big one.\n\nAs used in the text, what does the phrase “reaching across to” most nearly mean?',
      choices:['Joining with','Gaining on','Stretching toward','Arriving at'], ans:'C',
      note:'She stays where she is and extends an arm to a bowl. The physical reading is the only one that fits “staying where she was”; “gaining on” would need a chase.' },

    { t:2, tag:'Information and ideas', src:'Practice Test 5 · R&W M1 · Q13',
      stem:'“The Bet” is an 1889 short story by Anton Chekhov. In the story, a banker is described as being very upset about something.\n\nWhich quotation from “The Bet” most effectively illustrates the claim?',
      choices:['“Then the banker cautiously broke the seals off the door and put the key in the keyhole.”','“It struck three o’clock, the banker listened; everyone was asleep in the house and nothing could be heard outside but the rustling of the chilled trees.”','“The banker, spoilt and frivolous, with millions beyond his reckoning, was delighted at the bet.”','“When [the banker] got home he lay on his bed, but his tears and emotion kept him for hours from sleeping.”'], ans:'D',
      note:'The claim is emotional distress, and tears plus sleeplessness are the only evidence of it. C says “delighted”, which contradicts the claim; A and B describe actions and setting with no feeling attached.' },

    { t:2, tag:'Information and ideas', src:'Practice Test 5 · R&W M1 · Q12',
      stem:'The ancient writing system used in the Maya kingdoms of southern Mexico and Central America had a symbol for the number zero. The earliest known example of the symbol dates to more than 2,000 years ago. At that time, almost none of the writing systems elsewhere in the world possessed a zero symbol. And the use of zero in Mexico and Central America may be even more ancient. Some historians suggest that Maya mathematicians inherited it from the Olmec civilization, which flourished in the region 2,400–3,600 years ago.\n\nAccording to the text, what do some historians suggest about Maya civilization?',
      choices:['Maya civilization acquired the use of zero from the Olmec civilization.','Maya civilization respected its historians more than it respected its mathematicians.','Maya civilization was highly secretive about its intellectual achievements.','Maya civilization tried to introduce its writing system to other civilizations.'], ans:'A',
      note:'The last sentence is the only one with historians in it: “inherited it from the Olmec civilization.” The others add attitudes and actions the passage never mentions.' },

    /* ================= tier 3 (8) ================= */
    { t:3, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q8',
      stem:'Chile’s Atacama Desert is one of the driest places on Earth. [[Mary Beth Wilhelm and other astrobiologists search for life, or its remains, in this harsh place because the desert closely mirrors the extreme environment on Mars.]] The algae and bacteria found in Atacama’s driest regions may offer clues about Martian life. By studying how these and other microorganisms survive such extreme conditions on Earth, Wilhelm’s team hopes to determine whether similar life might have existed on Mars and to develop the best tools to look for evidence of it.\n\nWhich choice best describes the function of the underlined sentence in the text as a whole?',
      choices:['To contrast the conditions in the Atacama Desert with those on Mars','To explain why many life-forms cannot survive in the Atacama Desert','To indicate why astrobiologists choose to conduct research in the Atacama Desert','To describe certain limitations to conducting scientific study in the Atacama Desert'], ans:'C',
      note:'“Because the desert closely mirrors … Mars” is a reason clause, and the reason is for the searching. “Mirrors” means similarity, which rules out A; nothing in the sentence is about survival or limits.' },

    { t:3, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q9',
      stem:'More than 60% of journeys in Mexico City occur via public transit, but simply reproducing a feature of the city’s transit system—e.g., its low fares—is unlikely to induce a significant increase in another city’s transit ridership. As Erick Guerra et al. have shown, transportation mode choice in urban areas of Mexico is the product of a complex mix of factors, including population density, the spatial distribution of jobs, and demographic characteristics of individuals. System features do affect ridership, of course, but [[there is an irreducibly contextual dimension of transportation mode choice.]]\n\nWhich choice best describes the function of the underlined portion in the text as a whole?',
      choices:['It presents an objection to the argument of Guerra et al. about transportation mode choice in urban areas of Mexico.','It explains why it is challenging to influence transit ridership solely by altering characteristics of a transit system.','It illustrates the claim that a characteristic associated with high transit ridership in Mexico City is not associated with high transit ridership elsewhere.','It substantiates the assertion that population density, the spatial distribution of jobs, and demographic characteristics are important factors in transportation mode choice.'], ans:'B',
      note:'It restates the study’s conclusion — local context decides — and that is exactly why copying one feature will not move ridership. It agrees with Guerra, so A is backwards; C is the low-fares example, not this clause.' },

    { t:3, tag:'Craft and structure', src:'Practice Test 5 · R&W M1 · Q10',
      stem:'Changes to vegetation cover and other human activities influence carbon and nitrogen levels in soil, though how deep these effects extend is unclear. Hypothesizing that differences in land use lead to differences in carbon and nitrogen levels that are not restricted to the topsoil layer (0–30 cm deep), Chukwuebuka Okolo and colleagues sampled soils across multiple land-use types (e.g., grazing land, cropland, forest) within each of several Ethiopian locations. They found, though, that across land-use types, carbon and nitrogen decreased to comparably low levels beyond depths of 30 cm.\n\nWhich choice best describes the overall structure of the text?',
      choices:['It describes a phenomenon that scientists do not fully understand, explains a research team’s hypothesis about that phenomenon, and then describes a finding that led the team to refine the hypothesis.','It introduces an unresolved scientific question, presents a research team’s hypothesis pertaining to that question, and then describes an observation made by the team that conflicts with that hypothesis.','It discusses a process that scientists are somewhat unclear about, introduces competing hypotheses about that process, and then explains how a research team concluded that one of those hypotheses is likely correct.','It explains a hypothesis that has been the subject of scientific debate, discusses how a research team tested that hypothesis, and then presents data the team collected that validate the hypothesis.'], ans:'B',
      note:'“They found, though” is the hinge: the finding contradicts the hypothesis, and the text never says the hypothesis was revised. “Refine” in A is the single word that makes it wrong.' },

    { t:3, tag:'Craft and structure', src:'Practice Test 5 · R&W M2 · Q4',
      stem:'The War of 1812 has ______ place in historical memory in Britain, partly because it is overshadowed by the much larger concurrent conflict against Napoleonic France and partly because it essentially maintained the geopolitical status quo for Britain: the country neither gained nor lost significant territory or position as a result of its participation in the war.\n\nWhich choice completes the text with the most logical and precise word or phrase?',
      choices:['a tenuous','an enduring','a contentious','a conspicuous'], ans:'A',
      note:'Overshadowed, no gains, no losses — the point is that it barely holds a place at all. “Enduring” and “conspicuous” say the opposite; “contentious” would need an argument about it.' },

    { t:3, tag:'Information and ideas', src:'Practice Test 5 · R&W M1 · Q14',
      stem:'The passage of time is among the many obstacles faced by scientists who are pursuing de-extinction efforts—that is, efforts to use breeding or a mixture of cloning and genetic engineering to bring back extinct species. Specifically, researchers are concerned that the longer a species has been extinct, the less likely it is that a suitable habitat still exists for that species. Among candidate species for de-extinction, this problem would be especially concerning for the ______\n\nWhich choice most effectively uses data from the table to complete the statement?',
      table:{ head:['Common name','Scientific name','Became extinct'],
        rows:[['Huia','Heteralocha acutirostris','1907'],
              ['Caribbean monk seal','Monachus tropicalis','1952'],
              ['Passenger pigeon','Ectopistes migratorius','1914'],
              ['Saber-toothed cat','Smilodon','11,000 years before present'],
              ['Woolly mammoth','Mammuthus primigenius','6,400 years before present']] },
      choices:['passenger pigeon (Ectopistes migratorius), which became extinct only a few years after the huia (Heteralocha acutirostris)','saber-toothed cat (Smilodon), which became extinct 11,000 years ago','woolly mammoth (Mammuthus primigenius), which became extinct several thousand years before the saber-toothed cat (Smilodon)','Caribbean monk seal (Monachus tropicalis), which became extinct in 1952'], ans:'B',
      note:'The text says the longer the extinction, the worse the habitat problem, so you want the longest gap in the table: the saber-toothed cat at 11,000 years. C reverses the comparison between cat and mammoth; D picks the most recent.' },

    { t:3, tag:'Information and ideas', src:'Practice Test 5 · R&W M1 · Q17',
      stem:'The Younger Dryas was a period of extreme cooling from 11,700 to 12,900 years ago in the Northern Hemisphere. Some scientists argue that a comet fragment hitting Earth brought about the cooling. Others disagree, partly because there is no known crater from such an impact that dates to the beginning of the period. In 2015, a team led by Kurt Kjær detected a 19-mile-wide crater beneath a glacier in Greenland. The scientists who believe an impact caused the Younger Dryas claim that this discovery supports their view. However, Kjær’s team hasn’t yet been able to determine the age of the crater. Therefore, the team suggests that ______\n\nWhich choice most logically completes the text?',
      choices:['it can’t be concluded that the impact that made the crater was connected to the beginning of the Younger Dryas.','it can’t be determined whether a comet fragment could make a crater as large as 19 miles wide.','scientists have ignored the possibility that something other than a comet fragment could have made the crater.','the scientists who believe an impact caused the Younger Dryas have made incorrect assumptions about when the period began.'], ans:'A',
      note:'The undetermined age is the whole problem: without it the crater cannot be tied to the start of the cooling. B, C and D raise crater size, other causes and the period’s dating — none of which the passage mentions.' },

    { t:3, tag:'Information and ideas', src:'Practice Test 5 · R&W M1 · Q18',
      stem:'In 2016 biological anthropologist Heather F. Smith and her team investigated the evolution of the appendix, an intestinal organ that is present in some mammals, including humans, but is generally thought to have no function. Studying 533 mammal species, the team found that the appendix has emerged independently across multiple lineages in separate instances and, significantly, hasn’t disappeared after emerging in specific lineages. Moreover, the team determined that species with the organ tend to have higher concentrations of lymphoid tissue, which supports immune responses, in the cecum, the organ the appendix is attached to. Therefore, the team hypothesized that the appendix likely ______\n\nWhich choice most logically completes the text?',
      choices:['was once present in many nonmammal species but has since disappeared from those lineages.','has been preserved in certain mammal species because it benefits their immune systems.','will emerge in a greater number of mammal species because it may serve a necessary function in the immune system.','produced higher concentrations of lymphoid tissue in mammals in the past than it does currently.'], ans:'B',
      note:'The two findings point the same way: it persists where it appears, and those species carry more immune tissue. “Therefore” asks for the conclusion that the persistence is explained by the immune benefit. C predicts the future, which the data cannot support.' },

    { t:3, tag:'Information and ideas', src:'Practice Test 5 · R&W M1 · Q19',
      stem:'Some ethicists hold that the moral goodness of an individual’s actions depends solely on whether the actions themselves are good, irrespective of the context in which they are carried out. Philosopher L. Sebastian Purcell has shown that surviving works of Aztec (Nahua) philosophy express a very different view. Purcell reveals that these works posit an ethical system in which an individual’s actions are judged in light of how well they accord with the individual’s role in society and how well they contribute to the community. To the extent that these works are representative of Aztec thought, Purcell’s analysis suggests that ______\n\nWhich choice most logically completes the text?',
      choices:['the Aztecs would have disputed the idea that the morality of an individual’s actions can be assessed by appealing to standards of behavior that are independent of the individual’s social circumstances.','the Aztecs would not have accepted the notion that the morality of an individual’s actions can be fairly evaluated by people who do not live in the same society as that individual.','actions by members of Aztec society who contributed a great deal to their community could be judged as morally good even if those actions were inconsistent with behaviors the Aztecs regarded as good in all contexts.','similar actions performed by people in different social roles in Aztec society would have been regarded as morally equivalent unless those actions led to different outcomes for the community.'], ans:'A',
      note:'The passage sets up a contrast with ethicists who ignore context, so the Aztecs would reject standards independent of social circumstances. C goes past the text: it invents “behaviors the Aztecs regarded as good in all contexts”.' },

    /* ================= tier 4 (8) ================= */
    { t:4, tag:'Expression of ideas', src:'Practice Test 5 · R&W M1 · Q27',
      stem:'Celebrated Tewa potter Maria Martinez (1887–1980) made her signature all-black ceramic vessels using a heating technique called reduction firing. This technique involves smothering the flame surrounding the clay vessel. ______ the vessel takes on a shiny, black hue.\n\nWhich choice completes the text with the most logical transition?',
      choices:['On the contrary,','For example,','Previously,','As a result,'], ans:'D',
      note:'Smothering the flame causes the black colour: cause and effect. “On the contrary” needs a contrast and “previously” needs a time shift; there is neither.' },

    { t:4, tag:'Expression of ideas', src:'Practice Test 5 · R&W M1 · Q28',
      stem:'Historians agree that the jazz pianist Jelly Roll Morton was exaggerating when he claimed to have invented jazz music. No one can deny, ______ that Morton’s innovative compositions and remarkable improvisational skills helped shape jazz as a genre during its early years.\n\nWhich choice completes the text with the most logical transition?',
      choices:['therefore,','in the second place,','in other words,','though,'], ans:'D',
      note:'Sentence one knocks Morton down; sentence two concedes something in his favour. That is contrast, softened: “though”, set off by commas. “Therefore” would make the concession a consequence of the first claim, which it is not.' },

    { t:4, tag:'Expression of ideas', src:'Practice Test 5 · R&W M1 · Q29',
      stem:'According to Duverger’s law, countries with single-ballot majoritarian elections for single-member districts tend to polarize into two-party systems, wherein dueling political parties consistently dominate the political system. ______ countries with proportional-representation electoral systems tend to support multi-partyism, under which power gets distributed among many political parties.\n\nWhich choice completes the text with the most logical transition?',
      choices:['Subsequently,','Conversely,','For instance,','In other words,'], ans:'B',
      note:'Two electoral systems with opposite results, balanced against each other — the mirror image. “Subsequently” is time, and no time is being described; “in other words” would restate the same system rather than oppose a second one.' },

    { t:4, tag:'Expression of ideas', src:'Practice Test 5 · R&W M1 · Q30',
      stem:'A turtle shell appears external to the animal, protecting its body like armor. ______ the shell is often incorrectly assumed to be an exoskeleton, a rigid outer casing like that of a crustacean or an insect, when in fact it is an endoskeleton, a part of the turtle’s internal bone structure, more akin to a spine or a pair of ribs.\n\nWhich choice completes the text with the most logical transition?',
      choices:['That being said,','However,','For instance,','Hence,'], ans:'D',
      note:'Sentence one gives the appearance; sentence two gives the assumption that follows from it. “Hence” marks that consequence. “However” would set the assumption against the appearance, but the appearance is what causes it.' },

    { t:4, tag:'Conventions', src:'Practice Test 11 · R&W M2 · Q24',
      stem:'Most of the ice found on Earth is ice Ih, distinguished by a crystalline structure in which molecules form a hexagonal pattern. Amorphous ice, on the other hand, constitutes most of the ice in the ultrafrigid environment of outer space. Defined by a disorganized molecular structure, ______\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?',
      choices:['ice Ih contains crystals, whereas amorphous ice, which lacks the thermal energy to form them, does not.','amorphous ice lacks the thermal energy to form the crystals found in ice Ih.','the lack of thermal energy in amorphous ice explains its inability to form the crystals found in ice Ih.','ice Ih differs from amorphous ice in that it possesses the thermal energy to form crystals.'], ans:'B',
      note:'The opening modifier “Defined by a disorganized molecular structure” describes amorphous ice, so that noun must come immediately after the comma. A and D put ice Ih there and so describe the wrong substance; C puts a lack of energy there.' },

    { t:4, tag:'Conventions', src:'Practice Test 11 · R&W M2 · Q25',
      stem:'Recordings of electrical activity in the brain, ______ increased activity in brain areas associated with suppressing motor functions.\n\nWhich choice completes the text so that it conforms to the conventions of Standard English?',
      choices:['electrograms show that while responding to hypothetical match scenarios, the most highly skilled soccer players have','the most highly skilled soccer players responding to hypothetical match scenarios have electrograms that show','responses to hypothetical match scenarios show that the most highly skilled soccer players have electrograms with','hypothetical match scenario responses show that the most highly skilled soccer players captured in electrograms have'], ans:'A',
      note:'The opening phrase is an appositive: “Recordings of electrical activity in the brain” means electrograms, and the noun has to sit right after the comma. B, C and D all make the recordings describe players or responses.' },

    { t:4, tag:'Craft and structure', src:'Practice Test 5 · R&W M2 · Q11',
      stem:'Many literary theorists distinguish between fabula, a narrative’s content, and syuzhet, a narrative’s arrangement and presentation of events. In the film The Godfather Part II, the fabula is the story of the Corleone family, and the syuzhet is the presentation of the story as it alternates between two timelines in 1901 and 1958. But literary theorist Mikhail Bakhtin maintained that fabula and syuzhet are insufficient to completely describe a narrative—he held that systematic categorizations of artistic phenomena discount the subtle way in which meaning is created by interactions between the artist, the work, and the audience.\n\nWhich choice best states the main idea of the text?',
      choices:['Literary theorist Mikhail Bakhtin argued that there are important characteristics of narratives that are not fully encompassed by two concepts that other theorists have used to analyze narratives.','Literary theorist Mikhail Bakhtin claimed that meaning is not inherent in a narrative but is created when an audience encounters a narrative so that narratives are interpreted differently by different people.','The storytelling methods used in The Godfather Part II may seem unusually complicated, but they can be easily understood when two concepts from literary theory are utilized.','Narratives that are told out of chronological order are more difficult for audiences to understand than are narratives presented chronologically.'], ans:'A',
      note:'The text sets up a two-term distinction and then says Bakhtin found it incomplete — that is the main idea. B takes one clause about meaning and makes it the whole claim; C treats the film example as the subject; D is never said.' },

    { t:4, tag:'Information and ideas', src:'Practice Test 5 · R&W M2 · Q13',
      stem:'Fish whose DNA has been modified to include genetic material from other species are known as transgenic. Some transgenic fish have genes from jellyfish that result in fluorescence (that is, they glow in the dark). Although these fish were initially engineered for research purposes in the 1990s, they were sold as pets in the 2000s and can now be found in the wild in creeks in Brazil. A student in a biology seminar who is writing a paper on these fish asserts that their escape from Brazilian fish farms into the wild may have significant negative long-term ecological effects.\n\nWhich quotation from a researcher would best support the student’s assertion?',
      choices:['“In one site in the wild where transgenic fish were observed, females outnumbered males, while in another the numbers of females and males were equivalent.”','“Though some presence of transgenic fish in the wild has been recorded, there are insufficient studies of the impact of those fish on the ecosystems into which they are introduced.”','“The ecosystems into which transgenic fish are known to have been introduced may represent a subset of the ecosystems into which the fish have actually been introduced.”','“Through interbreeding, transgenic fish might introduce the trait of fluorescence into wild fish populations, making those populations more vulnerable to predators.”'], ans:'D',
      note:'The claim is a negative long-term ecological effect, and D supplies the mechanism: interbreeding spreads a trait that raises predation. A is a sex ratio, B says we do not know, C is about where the fish are — none of them is an effect.' },

    /* ================= tier 5 (8) ================= */
    { t:5, tag:'Expression of ideas', src:'Practice Test 5 · R&W M1 · Q31',
      notes:[{t:'In 1859, the novel Adam Bede was published in England.'},
             {t:'According to the novel’s title page, the author’s name was George Eliot.'},
             {t:'George Eliot was widely assumed to be a pseudonym.'},
             {t:'A pseudonym is a fake name used to conceal an author’s identity.'},
             {t:'A woman named Mary Ann Evans later revealed herself as the novel’s real author.'}],
      stem:'While researching a topic, a student has taken the following notes.\n\nThe student wants to identify the real author of Adam Bede. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
      choices:['The real author of Adam Bede was Mary Ann Evans, who published the novel using the pseudonym George Eliot.','George Eliot, which Adam Bede’s title page indicated was the name of the novel’s author, was widely assumed to be a pseudonym.','The title page of the novel Adam Bede indicated that the author’s name was George Eliot.','A woman who had used a pseudonym to conceal her identity later revealed herself as the real author of Adam Bede.'], ans:'A',
      note:'The goal is to name the real author. A does it in the first clause and adds the pen name. D never names her; C gives only the pseudonym, which is the one thing the student does not want.' },

    { t:5, tag:'Expression of ideas', src:'Practice Test 11 · R&W M2 · Q32',
      notes:[{t:'Pedestrian malls are outdoor streets in a city or town where vehicle traffic is prohibited.'},
             {t:'Many pedestrian malls were built in the 19th and 20th centuries in Europe and Asia.'},
             {t:'Qianmen Dajie is a famous pedestrian mall in Beijing.'},
             {t:'It has existed since the Ming dynasty (1368–1644 CE).'},
             {t:'Rue Mouffetard is a famous pedestrian mall in Paris.'},
             {t:'It has existed since the mid-Roman Empire (117–235 CE).'}],
      stem:'While researching a topic, a student has taken the following notes.\n\nThe student wants to emphasize a similarity between the ages of the malls. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
      choices:['The Qianmen Dajie pedestrian mall has roots as far back as the Ming dynasty; likewise, Rue Mouffetard has existed for centuries.','Both Qianmen Dajie and Rue Mouffetard are famous pedestrian malls, the former in Beijing and the latter in Paris.','Qianmen Dajie and Rue Mouffetard are pedestrian malls, outdoor streets closed to vehicle traffic.','Qianmen Dajie and Rue Mouffetard are examples of pedestrian malls, which proliferated in Europe in the 19th and 20th centuries.'], ans:'A',
      note:'The goal is age, so both ages have to appear and be compared. B compares fame, C defines the term, and D gives a general construction history the notes do not support.' },

    { t:5, tag:'Information and ideas', src:'Practice Test 11 · R&W M2 · Q17',
      stem:'In Switzerland, the white fuzzy mountain flowers known as edelweiss are widely treated as a symbol of strength and courage. Although edelweiss can thrive in extreme conditions, they aren’t notably tougher or harder to reach than other mountain flowers growing in the Swiss Alps. Historian Tobias Scheidegger has shown that the popular view of the flowers originated in the mid-1800s when mountain climbing became popular in Switzerland. Mountain climbers spread the idea that the flowers grew only in steep, icy terrains that were dangerous to climb to. Scheidegger says that these claims were self-interested. He suggests that mountain climbers presented edelweiss in this way in order to ______\n\nWhich choice most logically completes the text?',
      choices:['make themselves appear brave and strong for being able to climb to difficult places where edelweiss supposedly grew.','encourage more flower enthusiasts to explore the Swiss Alps.','share their observations about the unusual characteristics of edelweiss with scientists.','prove that edelweiss were more common in the Swiss Alps than in other mountain regions in Europe.'], ans:'A',
      note:'“Self-interested” is the key word: the climbers benefited from the story. If the flower only grew in perilous places, reaching it made the climber look brave. B and C assume good intentions, which “self-interested” rules out.' },

    { t:5, tag:'Information and ideas', src:'Practice Test 11 · R&W M2 · Q18',
      stem:'The ratio of methane to other atmospheric constituents—represented by a measure called the methane mole fraction—influences a variety of meteorological phenomena, notably precipitation and humidity. For Titan, Saturn’s largest moon, the observational data that exist are too sparse and discrepant to fully constrain the range of the methane mole fraction at various atmospheric levels. Juan Lora and colleagues point out that outputs of the IPSL atmospheric model of Titan, which track closely to observations in some respects, reflect how the model’s developers responded to this challenge: by prescribing a uniform methane mole fraction for the lowest level of the atmosphere. It is therefore important to note that ______\n\nWhich choice most logically completes the text?',
      choices:['some disagreements between the model’s simulations of Titan’s precipitation and humidity and the moon’s actual precipitation and humidity are to be expected.','further observations of Titan may clarify the moon’s methane mole fraction sufficiently for the model to employ a single value rather than a range.','even though the model’s outputs sometimes agree with observational data, Titan’s real methane mole fraction is likely higher than the methane mole fraction used in the model.','inconsistencies across the model’s simulations of Titan’s precipitation and humidity could be attributable to variations in the moon’s methane mole fraction.'], ans:'A',
      note:'The model simplifies: one uniform value where the reality probably varies. Since methane drives precipitation and humidity, the model will differ from Titan somewhere — and that is what “important to note” flags. D blames the model’s own simulations for varying, which the uniform value prevents.' },

    { t:5, tag:'Expression of ideas', src:'Practice Test 11 · R&W M2 · Q30',
      stem:'In Annie Dillard’s Pilgrim at Tinker Creek—where, early on, the author marvels at a single goldfish’s delicate fins but later winces when imagining a horde of goldfish laying and eating their own eggs—Dillard struggles to reconcile the complicated juxtapositions of the natural world. ______ nature’s mesmerizing intricacy and pitiless harshness prove inextricably linked for Dillard, like “two branches of the same creek.”\n\nWhich choice completes the text with the most logical transition?',
      choices:['To that end,','Ultimately,','Moreover,','Hence,'], ans:'B',
      note:'The second sentence is where the struggle lands — her final realisation. “Ultimately” marks a conclusion reached after difficulty. “Hence” would make it a consequence, and “moreover” would merely add a point.' },

    { t:5, tag:'Expression of ideas', src:'Practice Test 11 · R&W M2 · Q33',
      notes:[{t:'Modularity of mind is the notion that the mind is at least partly composed of innate neural structures (modules) that perform fast, necessary tasks.'},
             {t:'1983: cognitive scientist Jerry A. Fodor hypothesized that low-level cognitive systems (e.g., perception, language) are modular.'},
             {t:'In Fodorian modularity, high-level systems (e.g., reasoning) are not modular.'},
             {t:'2003: cognitive scientist Peter Carruthers proposed the massive modularity hypothesis (MMH).'},
             {t:'MMH expands modularity to include all cognitive systems.'}],
      stem:'While researching a topic, a student has taken the following notes.\n\nThe student wants to compare Fodor’s hypothesis with Carruthers’s. Which choice most effectively uses relevant information from the notes to accomplish this goal?',
      choices:['In considering some but not all cognitive systems modular, Fodorian modularity is not as expansive in its definition of modularity as MMH is.','Following Fodor’s 1983 hypothesis, Carruthers proposed that modularity of mind includes all cognitive systems.','The hypotheses of Fodor and Carruthers differ in whether they consider low-level cognitive systems, such as perception and language, modular.','In 2003, Carruthers proposed the massive modularity hypothesis, disagreeing with Fodor’s earlier hypothesis that the mind is composed of innate neural structures.'], ans:'A',
      note:'A comparison needs both sides in one sentence, and the real difference is scope: some systems versus all. C invents a disagreement about low-level systems — the notes say both treat those as modular.' },

    { t:5, tag:'Information and ideas', src:'Practice Test 5 · R&W M2 · Q8',
      stem:'**Text 1**\n\nGraphic novels are increasingly popular in bookstores and libraries, but they shouldn’t be classified as literature. By definition, literature tells a story or conveys meaning through language only; graphic novels tell stories through illustrations and use language only sparingly, in captions and dialogue. Graphic novels are experienced as series of images and not as language, making them more similar to film than to literature.\n\n**Text 2**\n\nGraphic novels present their stories through both language and images. Without captions and dialogue, readers would be unable to understand what is depicted in the illustrations: the story results from the interaction of text and image. Moreover, Alison Bechdel’s Fun Home and many other graphic novels feature text that is as beautifully written as the prose found in many standard novels. Therefore, graphic novels qualify as literary texts.\n\nBased on the texts, how would the author of Text 2 most likely respond to the overall argument presented in Text 1?',
      choices:['By asserting that language plays a more important role in graphic novels than the author of Text 1 recognizes','By acknowledging that the author of Text 1 has identified a flaw that is common to all graphic novels','By suggesting that the story lines of certain graphic novels are more difficult to understand than the author of Text 1 claims','By agreeing with the author of Text 1 that most graphic novels aren’t as well crafted as most literary works are'], ans:'A',
      note:'Text 1 says language is marginal; Text 2 says it is essential and often excellent. That is a direct disagreement about the role of language. B and D agree with Text 1, and C answers a claim Text 1 never makes.' }
  ],

  closing: {
    h2: 'Where we start next time',
    lede: 'Read the first band that made you work — not the last one you cleared.',
    plan: [
      ['var(--t1)', 'Tier 1 stops you', 'Two weeks on sentence-level grammar and short passages. Subject–verb and pronoun agreement first; they pay back on every later section.'],
      ['var(--t2)', 'Tier 2 stops you', 'Word choice in context: read the sentence before and after the blank, then choose by contrast, not by definition. Then punctuation between subject and verb.'],
      ['var(--t3)', 'Tier 3 stops you', 'Practise naming what a sentence does in one word — explains, contrasts, concedes. For evidence questions, match the claim to the exact row or quotation.'],
      ['var(--t4)', 'Tier 4 stops you', 'Transitions by logic: contrast, cause, example, conclusion. Write the relationship down before you read the choices. Then dangling modifiers.'],
      ['var(--t5)', 'Nothing stopped you', 'You can read. Work the last six questions of module 2 under time, and write the goal of a synthesis question before you touch the notes.']
    ],
    close: 'Next session we build the plan around that one band, and keep the earlier bands warm with ten minutes of mixed questions.'
  }
};
