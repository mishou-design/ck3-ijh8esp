// Extra handbook content: paths, new chapters, videos. Loaded after content.js.
(() => {
  "use strict";
  const G = window.CK3_GUIDE;
  const S = (id, title, text, items = [], trythis = "", note = "") => ({ id, title, text, items, trythis, note });

  G.videos = Object.assign(G.videos, {
    "hzuXVwgh58M": { id: "hzuXVwgh58M", title: "How to Play Crusader Kings 3 | The ONLY Guide You Need", author: "Rugo Gaming", year: "2026", flag: "", note: "" },
    "BMfB-kk__rw": { id: "BMfB-kk__rw", title: "CK3 Beginner's Guide 2026 [ALL DLC]", author: "PurpPogi", year: "2026", flag: "dlc", note: "The creator uses all DLC, so some features shown need DLC you don't have." },
    "jZXwz0y8cno": { id: "jZXwz0y8cno", title: "CK3 Guide For Complete Beginners - How to Start in 2025 [No DLC]", author: "HeyCara", year: "2025", flag: "older version", note: "Recorded before the 1.20 and 1.21 updates, but it sticks to the base game." },
    "m4nh8YK6BN4": { id: "m4nh8YK6BN4", title: "Don't Make These 10 Mistakes in Your First CK3 Game", author: "Twisle", year: "2026", flag: "", note: "" },
    "So3yhSNWxbE": { id: "So3yhSNWxbE", title: "I United IRELAND as the TRUE HIGH KING in Crusader Kings 3", author: "Koifish", year: "2025", flag: "", note: "Campaign gameplay rather than a step-by-step tutorial." },
    "u9GbXYEmR0g": { id: "u9GbXYEmR0g", title: "CK3 Beginner's Guide: Forming a Kingdom (no DLC)", author: "BreadGod Gaming", year: "2023", flag: "older version", note: "Older version, but it uses no DLC." },
    "KJXGYYkRqWQ": { id: "KJXGYYkRqWQ", title: "The TALLEST Ireland You've Ever Seen | CK3", author: "Monarchy of Champions", year: "2026", flag: "", note: "" },
    "Es82xWAOvl8": { id: "Es82xWAOvl8", title: "CK3 TIPS AND TRICKS: HOW TO SUCCEED IN THE 867 START DATE", author: "RubberToe", year: "2026", flag: "", note: "" },
    "5XEQtmT0Nsc": { id: "5XEQtmT0Nsc", title: "Faiths Explained in CK3 (Beginner Guide)", author: "BreadGod Gaming", year: "2026", flag: "", note: "" },
    "zBmFTbMWUT0": { id: "zBmFTbMWUT0", title: "What's the best Pagan faith in Crusader Kings 3?", author: "Rolono Caesar", year: "2025", flag: "", note: "" },
    "mk2v3TR_8Kw": { id: "mk2v3TR_8Kw", title: "Reviving This SLAVIC PAGAN Religion In Ck3 Was INSANE...", author: "Daign", year: "2025", flag: "", note: "Campaign gameplay." },
    "4hfQl8SiHOE": { id: "4hfQl8SiHOE", title: "Everything about Clan Government in CK3", author: "Orthodox Nerd", year: "2025", flag: "", note: "" },
    "x-efjY2YtRM": { id: "x-efjY2YtRM", title: "From Count to Caliph: Then I Let the AI Finish My CK3 World Conquest", author: "BreadGod Gaming", year: "2026", flag: "", note: "Campaign gameplay." },
    "Vwem7nLlwwA": { id: "Vwem7nLlwwA", title: "Everything You NEED to Know About CK3: Silk & Silver", author: "Tom The Viking", year: "2026", flag: "", note: "" },
    "ykYo6RLyWsY": { id: "ykYo6RLyWsY", title: "Crusader Kings III: Silk & Silver - Feature Highlight", author: "Crusader Kings III", year: "2026", flag: "", note: "Official overview." },
    "cRlstxiNeDE": { id: "cRlstxiNeDE", title: "CK3 TIPS AND TRICKS: REPUBLICS", author: "RubberToe", year: "2026", flag: "", note: "" },
    "BUygftGATRo": { id: "BUygftGATRo", title: "CK3: How to Turn a Merchant Into a Republic (Silk & Silver)", author: "Dlonem", year: "2026", flag: "", note: "" },
    "l7ywazO3mws": { id: "l7ywazO3mws", title: "CK3 Silk & Silver: Starting Your First Trade Route", author: "Malforian", year: "2026", flag: "", note: "" },
    "9uiWVP7mCVY": { id: "9uiWVP7mCVY", title: "CK3 Trade Explained: Routes, Markets, Goods & Capacity (Silk & Silver)", author: "Dlonem", year: "2026", flag: "", note: "" },
    "3z_XaadUVfU": { id: "3z_XaadUVfU", title: "I Played TALL to Turn Venice Into the Richest Republic in CK3", author: "InfamousJackson", year: "2026", flag: "", note: "Campaign gameplay." },
    "7j9AOpFWQ6w": { id: "7j9AOpFWQ6w", title: "By God Alone: Puppets & Theocratic Play", author: "Crusader Kings III", year: "2026", flag: "", note: "Official overview." },
    "gdg2tMRM4xU": { id: "gdg2tMRM4xU", title: "Rule The Catholic Church As The Pope!", author: "Malforian", year: "2026", flag: "", note: "" },
    "7Pc3-6lp8YM": { id: "7Pc3-6lp8YM", title: "From Count to Pope: The Ultimate Strategy | CK3: By God Alone", author: "Monarchy of Champions", year: "2026", flag: "", note: "" },
    "Xdv0zqUTh9w": { id: "Xdv0zqUTh9w", title: "I Revolutionized the Church and Became a Saint in CK3's NEW By God Alone DLC", author: "Soul Tomato", year: "2026", flag: "", note: "Campaign gameplay." },
    "y-VP9nHe_Sc": { id: "y-VP9nHe_Sc", title: "Everything About Administrative Government in CK3", author: "Orthodox Nerd", year: "2025", flag: "dlc", note: "Administrative government needs Roads to Power, which you don't have." },
    "7yhcOf6KmEk": { id: "7yhcOf6KmEk", title: "Feature Tutorial: Administrative Government (ft. @Soul_Tomato)", author: "Crusader Kings III", year: "2024", flag: "dlc", note: "Official tutorial. Needs Roads to Power, which you don't have." },
    "32DU3-87azo": { id: "32DU3-87azo", title: "Crusader Kings 3 Guide: Episode 16: Administrative Government", author: "Saint_Bepis", year: "2026", flag: "dlc", note: "Needs Roads to Power, which you don't have." },
    "-rSApYg5qm8": { id: "-rSApYg5qm8", title: "Feature Highlight: Khans of the Steppe", author: "Crusader Kings III", year: "2025", flag: "dlc", note: "Official overview. Nomads need Khans of the Steppe, which you don't have." },
    "uP-8mqvv9mY": { id: "uP-8mqvv9mY", title: "ADVENTURER is the BEST WAY to Play Crusader Kings 3!", author: "Koifish", year: "2026", flag: "", note: "" },
    "284pUzTBMP8": { id: "284pUzTBMP8", title: "Feature Tutorial: Landless Adventurers (ft. @Soul_Tomato)", author: "Crusader Kings III", year: "2024", flag: "", note: "Official tutorial from 2024. Some camp purposes shown need Roads to Power." },
    "QzeABhZ9Yqs": { id: "QzeABhZ9Yqs", title: "CK3 Secret Building Strategy: Adventurer's Camp EXPLAINED", author: "Tom The Viking", year: "2025", flag: "", note: "" },
    "BXqvFQvaVPA": { id: "BXqvFQvaVPA", title: "From Homeless to Overpowered: The Ultimate Landless Build | CK3", author: "Monarchy of Champions", year: "2026", flag: "", note: "" },
    "BgCnP5vuOBk": { id: "BgCnP5vuOBk", title: "The Last PLAYING TALL Video You'll Ever Need | Crusader Kings 3 Playing Tall GIGACHAD GUIDE", author: "Tarkusarkusar", year: "2025", flag: "", note: "" },
    "II0m8qWO-Pk": { id: "II0m8qWO-Pk", title: "Is This The New Way to Play Tall in CK3?", author: "Do it for Bruce!", year: "2026", flag: "", note: "" },
    "1vuCGnII3jg": { id: "1vuCGnII3jg", title: "I Made the PERFECT KINGDOM By PLAYING TALL in CK3", author: "InfamousJackson", year: "2026", flag: "", note: "Campaign gameplay." },
    "iy94YtQhcAk": { id: "iy94YtQhcAk", title: "100 Intrigue Makes CK3 Stop Working | Intrigue Guide", author: "Monarchy of Champions", year: "2026", flag: "", note: "" },
    "gvaaGczhGv0": { id: "gvaaGczhGv0", title: "Bigger Map? No Problem. (CK3 World Conquest)", author: "InfamousJackson", year: "2026", flag: "", note: "Campaign gameplay." },
    "43_tBrXSYcE": { id: "43_tBrXSYcE", title: "Can I CONQUER THE WORLD in ONE LIFETIME in Crusader Kings 3?", author: "Koifish", year: "2025", flag: "", note: "Campaign gameplay." },
    "gIWpy1HHDWg": { id: "gIWpy1HHDWg", title: "CK3 Inheritance Guide: Overview & How to Pass Everything to One Heir", author: "BreadGod Gaming", year: "2024", flag: "", note: "" },
    "pMich0WW24E": { id: "pMich0WW24E", title: "The EXACT Mechanics Behind Partition Succession in Crusader Kings 3", author: "Tarkusarkusar", year: "2024", flag: "", note: "" },
    "mftL119Q3vQ": { id: "mftL119Q3vQ", title: "CK3 TIPS AND TRICKS: SUCCESSION EXPLAINED!", author: "RubberToe", year: "2025", flag: "", note: "" },
    "BL9VOxG6ChI": { id: "BL9VOxG6ChI", title: "How To Make Your Realm Not Split | Ck3 Succession Guide", author: "Daign", year: "2024", flag: "", note: "" },
    "w5UaIEd4S9A": { id: "w5UaIEd4S9A", title: "How To Grant Land To The \"Correct\" Vassals CK3 Guide", author: "Calltheshotten", year: "2024", flag: "", note: "" },
    "uuvio3w6HD4": { id: "uuvio3w6HD4", title: "Which CK3 Men-at-Arms Are the Strongest? (Proven by Math)", author: "Jabread", year: "2026", flag: "", note: "" },
    "MT4sutmDMV8": { id: "MT4sutmDMV8", title: "The Best Men-at-Arms in Crusader Kings 3", author: "Rolono Caesar", year: "2025", flag: "", note: "" },
    "VsdYCOMtmZY": { id: "VsdYCOMtmZY", title: "How To Reduce Stress In Crusader Kings 3", author: "JA Guides Gaming", year: "2026", flag: "", note: "Quick video." },
    "FjOYjGw2sQs": { id: "FjOYjGw2sQs", title: "What Lifestyle is Best? - CK3 Lifestyles & Traits Tier List", author: "HeyCara", year: "2024", flag: "", note: "" },
    "ryoVeJgSXkw": { id: "ryoVeJgSXkw", title: "Crusader Kings 3 New Player Guide: Episode 10: Schemes", author: "Saint_Bepis", year: "2026", flag: "", note: "" },
    "kmHnEOmEmj4": { id: "kmHnEOmEmj4", title: "CK3 TIPS AND TRICKS: COUNCIL!", author: "RubberToe", year: "2024", flag: "", note: "" },
    "vRJ3q-XnQFA": { id: "vRJ3q-XnQFA", title: "How To Deal With Factions In Crusader Kings 3", author: "JA Guides Gaming", year: "2026", flag: "", note: "Quick video." },
    "sxZs8W5DbzA": { id: "sxZs8W5DbzA", title: "CK3 Culture Guide for Beginners", author: "BreadGod Gaming", year: "2024", flag: "", note: "" },
    "s6iRCxf6Nuk": { id: "s6iRCxf6Nuk", title: "The New CK3 Economy: New Districts & Buildings Explained!", author: "Malforian", year: "2026", flag: "", note: "" },
    "GEQ13Bi4gMM": { id: "GEQ13Bi4gMM", title: "CK3 Silk & Silver: The COMPLETE District System Guide Part 1", author: "Tom The Viking", year: "2026", flag: "", note: "" },
    "pZxysdjCKgc": { id: "pZxysdjCKgc", title: "CK3 Silk & Silver: Districts Guide", author: "CKGuides", year: "2026", flag: "", note: "" },
    "jmYLx4-GKwk": { id: "jmYLx4-GKwk", title: "CK3 1.21 Economy Tier List: Best Buildings, Districts, Traditions and Tenets for Gold", author: "CK3DB", year: "2026", flag: "", note: "" },
    "QE9DBeHoC7I": { id: "QE9DBeHoC7I", title: "What's the best dynasty legacy in Crusader Kings 3?", author: "Rolono Caesar", year: "2025", flag: "", note: "" },
    "1tCjjq0XW5U": { id: "1tCjjq0XW5U", title: "CK3: How to Gain Renown and Unlock All Dynasty Legacies Faster", author: "TinoDuboisEN", year: "2025", flag: "", note: "" },
    "232_moL1EPE": { id: "232_moL1EPE", title: "Which dynasty legacies are the best in CK3?", author: "Matthew Sterling", year: "2025", flag: "", note: "" },
    "rPfvFfPeZ6U": { id: "rPfvFfPeZ6U", title: "What is the difference between De Jure and Current De Facto titles?", author: "Alex Voxel", year: "2025", flag: "", note: "" }
  });

  G.paths = [
    {
      id: "path-beginner", name: "Beginner-Friendly Starts", icon: "compass",
      short: "Ireland, Bohemia, and other calm places to learn the basics.",
      intro: "If you're hopping between characters, a quiet start is the best classroom. Fewer surprise wars means more time to learn succession, vassals, and money before anyone big shows up.",
      videos: ["hzuXVwgh58M", "jZXwz0y8cno", "m4nh8YK6BN4", "So3yhSNWxbE"],
      sections: [
        S("pb-1", "Good first picks", "These are marked Easy in the game's own bookmark list, or sit somewhere with room to grow.", [
          "**Murchad of Munster, 1066:** A duke in Ireland, marked Easy. Ireland is split into small realms, so you can practice claims and marriages close to home. See [[catholic|Catholic Starts & Crusades]].",
          "**Duke Vratislav of Bohemia, 1066:** Marked Easy. He's a duke inside the Holy Roman Empire, so you learn to play as a vassal with a strong liege above you.",
          "**King Svend of Denmark or King Malcolm of Scotland, 1066:** Both marked Easy, if you want to start as a king.",
          "**Rostislav of Moravia, 867:** Marked Easy, on the Christianity bookmark. {{have:By God Alone}}",
          "**Ivar the Boneless, 867:** Also marked Easy, but his start has two wars already going. Great once the basics feel familiar. See [[path-norse|the Norse path]]."
        ], "Start a Munster game, pause, and write down three goals for the first ruler. Keep them small, like one claim or one building."),
        S("pb-2", "Why these starts teach well", "Small realms have fewer vassals and fewer neighbors who can crush you. That gives you time to see how each system reacts to your choices.", [
          "**Claims:** Christian rulers usually need a claim or another casus belli before declaring war.",
          "**Succession:** Even a small realm can split if you have several children.",
          "**Money:** Buildings and districts pay off slowly, so a peaceful start lets you watch the economy grow."
        ]),
        S("pb-3", "A simple first-ruler roadmap", "You don't need to follow this exactly. Use it as a checklist when you're not sure what to do next.", [
          "Pause and check your heir, your succession law, and your Domain Limit.",
          "Give your council tasks that match your goal, like Fabricate Claim on County.",
          "Marry for an alliance with a neighbor who could threaten you.",
          "Take one county at a time, then check succession again.",
          "Save up gold for buildings in your capital.",
          "Before your ruler gets old, look at who inherits what."
        ], "After each war, open the succession view and see if anything changed hands in advance.")
      ]
    },
    {
      id: "path-christian", name: "Christian Kings & Emperors", icon: "cross",
      short: "Catholic and Orthodox realms, the Pope, Crusades, and the Holy Roman Empire.",
      intro: "Christian feudal play is about claims, marriages, the church, and keeping a big realm loyal. It's slower than raiding, but alliances and the Head of Faith give you tools Vikings don't have.",
      videos: ["u9GbXYEmR0g", "gdg2tMRM4xU", "Xdv0zqUTh9w"],
      sections: [
        S("pc-1", "Know which Christianity you're playing", "Since the 1.20 update, Christianity is split into faiths and Rites. Check your ruler's faith and Rite before trusting an older guide.", [
          "**867:** Most western Christians follow Chalcedonianism, and the Roman Rite is its main Rite. Catholicism appears later.",
          "**Insularism:** The Rite followed by Munster in 1066.",
          "**Orthodox-style Rites:** The Byzantine Rite and related eastern Rites have their own rules. Check the religion view for who leads them.",
          "{{have:By God Alone}} adds playable clergy, clerical regions, and Ecumenical Councils."
        ]),
        S("pc-2", "The Pope and excommunication", "A spiritual Head of Faith can be a powerful friend or a dangerous enemy.", [
          "**Help:** A Head of Faith can often be asked for things like gold or claims. Check the options on the Head of Faith's character.",
          "**Excommunication:** Gives the Excommunicated trait. You lose a level of devotion and legitimacy, piety gain drops by 50%, and same-faith vassals like you less.",
          "**Danger:** An independent ruler who is excommunicated can face an Excommunication war from neighboring rulers of the same faith.",
          "**Recovery:** See [[ohno/ohno-excommunicated|I got excommunicated]]."
        ], "Open the Pope's character and look at his opinion of you. What could raise it?"),
        S("pc-3", "Crusades", "A Crusade is the Christian name for a Great Holy War, aimed at bringing a whole kingdom under the faith.", [
          "**Who declares:** Only the Head of Faith of a faith that can call Great Holy Wars.",
          "**Preparation Phase:** Rulers pledge support or donate gold before the war starts.",
          "**Beneficiary:** Pick a dynasty member to receive land based on your War Contribution.",
          "More detail is in [[catholic/catholic-4|How Crusades work]]."
        ]),
        S("pc-4", "The Holy Roman Empire", "The HRE is an empire title with its own election law.", [
          "**867:** The HRE title has no holder at the 867 start.",
          "**1066:** The HRE exists and uses **Princely Elective**. Its electors are specific prince titles, and removing the law costs 10,000 prestige.",
          "**Restore the Holy Roman Empire:** A decision for independent Christian kings or emperors who follow their faith's main Rite (or Carolingian Christianity), hold or have a vassal king of a core Carolingian kingdom, and have high prestige.",
          "{{have:Garments of the Holy Roman Empire}} is a cosmetic clothing pack, so it doesn't change these rules."
        ], "In a 1066 game, click the HRE title and look at its electors. Who would they vote for?"),
        S("pc-5", "Roadmap for building a kingdom or empire", "Grow through claims and marriages, then make the realm stable enough to survive your death.", [
          "Unite your home duchy, then work toward the kingdom's de jure counties.",
          "Use marriages to gain claims and alliances.",
          "Keep vassals happy before raising Crown Authority.",
          "Plan succession early. See [[succession|Succession & Heirs]].",
          "Once you're a king, watch the Too Many Duchies penalty."
        ])
      ]
    },
    {
      id: "path-norse", name: "Norse Raider & Reformation", icon: "axe",
      short: "The Ivar the Boneless path: raids, holy sites, and reforming Ásatrú.",
      intro: "This is the path the guide started with. Raid for gold and prestige, gather the Ásatrú holy sites, reform the Rite, and decide when to settle into feudal rule.",
      videos: [],
      sections: [
        S("pn-1", "Where to start", "The full roadmap is in the Ivar chapters. These links jump straight to each part.", [
          "[[ivar|Ivar & Norse Run]]: the phased roadmap.",
          "[[faith|Faith, Holy Sites & Reform Rite]]: the five holy sites and Reform Rite.",
          "[[government|Government: Tribal to Feudal]]: tribal authority and Adopt Feudal Ways.",
          "[[raiding|Raiding & Armies]]: raid intents, Huscarls, and counters.",
          "[[kingdoms|Kingdoms & Empires]]: the Danelaw and Norse-Gael culture."
        ]),
        S("pn-2", "Finding Ivar", "Ivar is on the Northern Lords bookmark group, and that bookmark needs Northern Lords. You can still pick him from the map.", [
          "Start a new game, choose 867, and find Ivar in the Isles on the map.",
          "{{dlc:Northern Lords}} The Blót, expanded runestones, and the North Sea decision need Northern Lords."
        ]),
        S("pn-3", "Other Norse starts", "Once Ivar makes sense, try another Norse ruler to see how the same tools work from a different spot.", [
          "**Halfdan Whiteshirt and Björn Ironside, 867:** Also marked Easy.",
          "**Jarl Haesteinn, 867:** Marked Easy, on the Adventurers bookmark. He's a famous raider who can sail far.",
          "**Harald of Norway, 1066:** Marked Medium, and part of the fight for England."
        ], "Pick one other Norse ruler and compare their starting wars and neighbors with Ivar's.")
      ]
    },
    {
      id: "path-pagan", name: "Other Pagan Faiths", icon: "tree",
      short: "Slavic, Baltic, Finnic, Tengri, African, and other unreformed faiths.",
      intro: "Norse isn't the only unreformed faith. Many others follow the same basic loop: raid and conquer while unreformed, gather holy sites, and use Reform Rite when you're ready.",
      videos: ["zBmFTbMWUT0", "mk2v3TR_8Kw", "5XEQtmT0Nsc"],
      sections: [
        S("pp-1", "What unreformed faiths share", "Unreformed faiths have bonuses that go away once they become organized.", [
          "**Raiding:** An unreformed faith is one of the things that allows raiding.",
          "**Conquest wars:** Unreformed faiths can use conquest casus belli.",
          "**Prestige:** Unreformed faiths get +20% monthly prestige.",
          "**Downside:** -20 opinion from feudal, clan, and republic vassals.",
          "**Feudal or clan ways:** Adopt Feudal Ways and Adopt Clan Ways need an organized faith."
        ]),
        S("pp-2", "Holy sites to look for", "Reform Rite needs 3 holy sites in your realm whose holders follow your faith. These are the sites listed in the 1.21.2 game files.", [
          "**Slavic:** Kyiv, Rügen, Novgorod, Bârlad, Płock.",
          "**Baltic:** Semigallia, Chełmno, Hiiumaa, Braslau, Rügen.",
          "**Finnic:** Kakisalmi, Hiiumaa, Akkel, Perm, Chełmno.",
          "**Tengri:** Karakorum, Tavan Bogd, Qayaliq, Kerch, Silistra.",
          "**Magyar:** Visegrad, Sarysyn, Kerch, Kara-Kerman, Pozsony.",
          "**West African:** Awkar, Niani, Jenne, Kukiya, Kisi.",
          "**Zunist:** Kabul, Bost, Multan, Nishapur, Cairo.",
          "Holy sites can change during a game, so always check your religion view."
        ], "Pick a pagan ruler and open the religion view. Which holy sites are closest to you?"),
        S("pp-3", "Reform or convert?", "Reforming keeps your faith's identity. Converting to an organized faith is cheaper but changes who you are.", [
          "**Reform Rite:** You must be the Head of Rite, an adult, and at peace, with 3 counted holy sites. Once per lifetime.",
          "**Converting** from an unreformed faith to an organized one gets a 90% discount, with a minimum of 250 piety. Only your ruler converts.",
          "**Great Holy Wars:** A reformed faith with Warmongering can unlock Great Holy Wars."
        ]),
        S("pp-4", "Roadmap", "Treat it like the Norse path, but check which wars and raids your own faith and culture allow.", [
          "Check whether you can raid, and raid neighbors for gold and prestige.",
          "Expand toward holy sites with conquest wars.",
          "Become the Head of Rite by ruling the most counties of your Rite.",
          "Reform, then work toward feudal or clan government.",
          "Watch succession, since tribal rulers use Confederate Partition."
        ])
      ]
    },
    {
      id: "path-muslim", name: "Muslim Realms", icon: "moon",
      short: "Clan government, polygamy, Jihads, and the caliphate.",
      intro: "Muslim realms usually use clan government, which runs on family ties, alliances, and tax collectors. Religion matters too, because Jihads and piety shape how you expand.",
      videos: ["4hfQl8SiHOE", "x-efjY2YtRM"],
      sections: [
        S("pm-1", "Faith basics", "Islam has several faiths and Rites, like Sunni and Shia. Check which one your ruler follows.", [
          "**Polygamous:** Islam's default marriage doctrine is Polygamous, so rulers can have more than one spouse.",
          "**Jihad:** The Muslim name for a Great Holy War.",
          "**Heads of faith:** Some Muslim Rites have a temporal head of faith, such as a caliph. Check the religion view.",
          "**Jizya:** Islam has a special Jizya doctrine tied to taxing vassals of other religions."
        ]),
        S("pm-2", "Clan government in brief", "Clan rulers collect from clan vassals through Tax Jurisdictions, and family unity shapes succession.", [
          "**Alliances:** Powerful vassals want an alliance with their liege, and get -30 opinion if they don't have one.",
          "**House Unity:** Runs from 0 to 200 and sets your clan succession law.",
          "Full details are in [[path-clan|the Clan Government path]]."
        ]),
        S("pm-3", "Good starting points", "The 867 Persia bookmark has several Muslim rulers.", [
          "**Ismail Samani, 867:** Marked Easy.",
          "**Amir Yaqub, 867:** Marked Medium.",
          "**Saladin, 1178:** Marked Easy, on the Swords of Faith bookmark."
        ]),
        S("pm-4", "Roadmap", "Build family support first, then expand.", [
          "Ally your powerful vassals.",
          "Set up Tax Jurisdictions and pick good Tax Collectors.",
          "Keep House Unity healthy so your heir keeps more of the realm.",
          "Use holy wars against realms of other faiths when it fits your plan.",
          "Plan for multiple sons, since polygamy often means more heirs."
        ], "Check how many children you have and who would inherit. Does polygamy change your succession plan?")
      ]
    },
    {
      id: "path-india", name: "Indian Faiths", icon: "lotus",
      short: "Hindu, Buddhist, and Jain rulers, and what's different there.",
      intro: "India offers rich realms and faiths with their own flavor. Most of the core systems work the same, so the main differences are religion and neighbors.",
      videos: ["5XEQtmT0Nsc"],
      sections: [
        S("pi-1", "The faiths", "Hinduism, Buddhism, and Jainism each have several Rites.", [
          "**Hindu Rites:** Such as Vaishnavism and Shaivism.",
          "**Buddhist Rites:** Such as Theravada and Mahayana.",
          "**Jain Rites:** Such as Digambara and Svetambara.",
          "**Marriage:** Hinduism, Buddhism, and Jainism default to the Polygamous marriage doctrine."
        ]),
        S("pi-2", "Great Holy Wars", "These religions have their own name for Great Holy Wars.", [
          "Hinduism, Buddhism, and Jainism call them **Purifications**.",
          "Whether your faith can actually launch one depends on its tenets and doctrines. Check the religion view."
        ]),
        S("pi-3", "Castes", "CK3 doesn't have a caste system mechanic for characters. The closest thing is the **Ruling Caste** culture tradition, which some cultures have.", [
          "Don't expect caste rules to limit who you marry or grant land to."
        ], "", "I checked the 1.21.2 game files and found no caste mechanic beyond the Ruling Caste tradition."),
        S("pi-4", "Roadmap", "Play India like any feudal or clan realm, and use religion for flavor and holy wars.", [
          "Check your government type at the start.",
          "Build up your domain and economy.",
          "Manage succession, since polygamy can mean many heirs.",
          "Look at your neighbors' faiths before choosing wars."
        ], "", "{{dlc:All Under Heaven}} Mandala government in Southeast Asia needs All Under Heaven.")
      ]
    },
    {
      id: "path-tribal", name: "Tribal to Feudal or Clan", icon: "mountain",
      short: "Grow as a tribe, then settle into feudal or clan rule.",
      intro: "Tribal realms are great at raiding and cheap expansion, but they pay for armies with prestige and are stuck with Confederate Partition. Settling down trades some of that for taxes and better succession laws.",
      videos: ["LmKuZ-tSEwM"],
      sections: [
        S("pt-1", "Tribal strengths and limits", "Know what you gain and lose before switching.", [
          "**Strengths:** Raiding, cheaper title creation, and cheaper army maintenance.",
          "**Limits:** Lower taxes, and only Confederate Partition.",
          "See [[government|Government: Tribal to Feudal]] for the full breakdown."
        ]),
        S("pt-2", "Feudal or clan?", "Which one you become depends on your faith and culture.", [
          "**Adopt Feudal Ways:** For most tribal rulers.",
          "**Adopt Clan Ways:** Tribal rulers can adopt clan government through a decision, which is common for Muslim tribes.",
          "Both need an organized faith, so reform or convert first if you're unreformed."
        ]),
        S("pt-3", "Roadmap", "Raise authority slowly, since each increase has a 10-year cooldown.", [
          "Raid and conquer while tribal.",
          "Raise tribal authority step by step.",
          "Reform or convert your faith.",
          "Reach Distinguished prestige and grow your capital.",
          "Adopt feudal or clan ways, then work on succession laws."
        ])
      ]
    },
    {
      id: "path-clan", name: "Clan Government", icon: "crown",
      short: "Alliances, tax collectors, House Unity, and viziers.",
      intro: "Clan government is built around family. Your powerful vassals want to be allied to you, and how well your house gets along decides how your titles are split.",
      videos: ["4hfQl8SiHOE"],
      sections: [
        S("pcl-1", "Alliances with powerful vassals", "Clan powerful vassals expect an alliance.", [
          "Powerful vassals want an alliance with their liege.",
          "Without one, they get **-30 opinion** of their liege.",
          "Marrying into their families is a common way to get alliances."
        ]),
        S("pcl-2", "Tax Jurisdictions and Tax Collectors", "Clan vassals only provide taxes and levies through Tax Jurisdictions.", [
          "Each Tax Jurisdiction has a Tax Collector and up to 12 Taxpayers.",
          "A jurisdiction with no Tax Collector collects nothing.",
          "The collector's aptitude decides how much is collected, from Terrible (2% gold) to Excellent (30% gold).",
          "Each jurisdiction has a Tax Decree, such as Basic Taxes, Zakat, Iqta, or Ghazi Status. A decree can only be changed once every 5 years.",
          "{{dlc:Legacy of Persia}} The Muqata Status decree needs Legacy of Persia."
        ], "Open the Tax Jurisdictions tab and check whether every jurisdiction has a collector."),
        S("pcl-3", "House Unity and succession", "House Unity runs from 0 to 200 and has five levels.", [
          "**Antagonistic and Competitive:** Titles are divided equally, and house vassals gain a claim on your primary title.",
          "**Impassive:** Your player heir gets at least a quarter of your titles.",
          "**Friendly:** Your player heir gets at least half.",
          "**Harmonious:** Your player heir gets at least three quarters.",
          "Unifying actions like negotiating alliances raise unity. Divisive actions like declaring war on house members lower it."
        ]),
        S("pcl-4", "Viziers", "Clan rulers can appoint a vizier while at peace.", [
          "A duke or higher clan ruler can appoint a vizier.",
          "The vizier boosts tax collectors and can add tax jurisdictions based on their stewardship.",
          "Appointing a vizier costs 350 prestige."
        ]),
        S("pcl-5", "Roadmap", "Keep family close, then grow.", [
          "Ally powerful vassals.",
          "Fill every Tax Jurisdiction with a good collector.",
          "Use unifying actions to raise House Unity.",
          "Work toward single-heir succession later. For clans it costs extra piety and needs the Devoted Servant level of devotion."
        ])
      ]
    }
  ];
})();
(() => {
  "use strict";
  const G = window.CK3_GUIDE;
  const S = (id, title, text, items = [], trythis = "", note = "") => ({ id, title, text, items, trythis, note });
  G.paths.push(
    {
      id: "path-republic", name: "Republics & Merchants", icon: "coins",
      short: "Trade routes, merchant companies, and republics. Playable with Silk & Silver.",
      intro: "Merchants and republics make money from trade instead of conquest. With Silk & Silver you can play both, which opens a very different kind of campaign.",
      videos: ["Vwem7nLlwwA", "cRlstxiNeDE", "BUygftGATRo", "l7ywazO3mws"],
      sections: [
        S("pr-1", "Can you play them?", "Yes. Both are playable on your install.", [
          "{{have:Silk & Silver}} makes Republican and Merchant characters playable. Without it, they exist in the world but can't be played.",
          "**Merchants** are landless heads of trade companies.",
          "**Republics** are landed realms that pay with Treasury instead of gold."
        ]),
        S("pr-2", "Playing a merchant", "Merchants earn gold by trading and grow their company over time.", [
          "**Company purpose:** Trader, Artisan, Creditor, or Caravaneer. It can be changed every 5 years for 500 prestige.",
          "**Company size:** Aspiring Business, Trade Establishment, Prominent Company, and Trade Empire. Raising it costs 300 prestige and needs enough Trade Acumen.",
          "**Profit routes:** Buy goods where they're cheap and sell where they're wanted.",
          "**Patron:** A merchant is a client of the ruler who owns the barony where the company is located.",
          "**Becoming landed:** A wealthy merchant can purchase a county and become a Republic. A Creditor can also use the Seize Realm casus belli."
        ], "Start a merchant from the 1066 Merchants bookmark and set up one trade route. Which goods make the most profit?"),
        S("pr-3", "Playing a republic", "Republics focus on trade, elections, and their assembly.", [
          "**Treasury:** 80% of a republic's domain and vassal tax income goes to the Treasury.",
          "**Republic Title law:** Raises the republic's title one tier at a time.",
          "**Succession:** Republican rulers of county tier and above use Republican Elective. They can always designate an heir.",
          "**Army:** Republics have 1 fewer men-at-arms regiment and smaller regiments, but can hire 2 more mercenary companies.",
          "**Trade posts:** Republics can build trade posts."
        ]),
        S("pr-4", "Roadmap", "Grow wealth first, then decide whether to stay landless or settle.", [
          "Pick a company purpose that fits how you want to earn.",
          "Build trade routes and raise company size.",
          "Decide whether to buy land and found a republic.",
          "As a republic, manage elections and the assembly."
        ])
      ]
    },
    {
      id: "path-theocracy", name: "Theocracy & Clergy", icon: "cross",
      short: "Play as bishops, archbishops, or the Pope. Playable with By God Alone.",
      intro: "Playing as clergy is a different game. You don't pass land to your children the usual way, and your power comes from the church.",
      videos: ["7j9AOpFWQ6w", "7Pc3-6lp8YM", "gdg2tMRM4xU"],
      sections: [
        S("pth-1", "Can you play them?", "Yes, thanks to By God Alone.", [
          "{{have:By God Alone}} makes Ecclesiastical and Theocratic governments playable.",
          "**Ecclesiastical:** Christian clergy whose Rite has the Theocratic clerical tradition.",
          "**Theocratic:** Clergy of non-Christian faiths with the Theocratic clerical tradition."
        ]),
        S("pth-2", "How clergy play", "Ecclesiastical rulers have their own rules.", [
          "**Treasury:** Ecclesiastical rulers use Treasury.",
          "**Succession:** They use Clerical Appointment, or Theocratic Elective for the Pope. If they die without an heir, you can continue as the next holder of the title.",
          "**Wars:** They can only use Independence and Holy War casus belli. Heads of Rite who are at least Faithful can use Incite Claim War and Incite Holy War.",
          "**Heir:** A clergy member in a dynasty who isn't Head of Faith can designate a Theocratic Heir for 250 piety and 150 prestige."
        ]),
        S("pth-3", "Clerical regions", "Christian regions are grouped into clerical regions led by archbishops or patriarchs.", [
          "With By God Alone, the Head of Faith can expand, merge, split, or create clerical regions.",
          "Rulers can ask their Head of Faith for the same things."
        ]),
        S("pth-4", "Starting points", "The 867 Christianity bookmark includes clergy.", [
          "**Rimbert of Hamburg, 867:** Marked Hard.",
          "**Adalwin of Salzburg, 867:** Marked Medium.",
          "**Lupus of Aquileia, 867:** Marked Hard.",
          "{{have:By God Alone}} This bookmark needs By God Alone."
        ]),
        S("pth-5", "Roadmap", "Build influence in the church rather than conquering.", [
          "Learn how your succession works before your ruler dies.",
          "Build piety and devotion.",
          "Use holy wars or incite wars through secular rulers.",
          "Aim for higher church offices if that interests you."
        ])
      ]
    },
    {
      id: "path-admin", name: "Administrative & Byzantine", icon: "crown",
      short: "Byzantine-style bureaucracy. Needs Roads to Power.",
      intro: "Administrative government is how the Byzantine Empire works. It's built around governors, noble families, and influence instead of feudal vassals.",
      videos: ["y-VP9nHe_Sc", "7yhcOf6KmEk"],
      sections: [
        S("pa-1", "DLC status", "You can't play Administrative government on your install.", [
          "{{dlc:Roads to Power}} Administrative government needs Roads to Power.",
          "Without it, Administrative realms like Byzantium become **Feudal**, so you can still play Byzantium as a feudal empire."
        ]),
        S("pa-2", "What it would add", "If you ever get the DLC, here's what changes.", [
          "Governors are appointed to titles instead of inheriting them the feudal way.",
          "Noble families compete for influence and appointments.",
          "Administrative rulers use Treasury."
        ]),
        S("pa-3", "Playing Byzantium without the DLC", "Byzantium is still a strong feudal start.", [
          "Play it like a Christian feudal empire. See [[path-christian|Christian Kings & Emperors]].",
          "Watch factions and succession like any large realm."
        ])
      ]
    },
    {
      id: "path-nomad", name: "Nomads", icon: "horse",
      short: "Steppe hordes, herds, and migration. Needs Khans of the Steppe.",
      intro: "Nomads roam the steppe with herds instead of farms. It's a very different playstyle, but it needs a DLC you don't have.",
      videos: ["-rSApYg5qm8"],
      sections: [
        S("pno-1", "DLC status", "Nomadic government isn't available on your install.", [
          "{{dlc:Khans of the Steppe}} Nomadic government needs Khans of the Steppe.",
          "Without it, Nomadic realms become **Tribal**, so steppe rulers play like other tribes. See [[path-tribal|Tribal to Feudal or Clan]]."
        ]),
        S("pno-2", "What it would add", "For reference if you get the DLC later.", [
          "Nomads use the Herd resource and Horde Riders instead of levies.",
          "They can migrate and raze holdings.",
          "Their succession uses the Kurultai."
        ])
      ]
    },
    {
      id: "path-adventurer", name: "Landless Adventurers", icon: "camp",
      short: "Wander the map with a camp, take contracts, and earn your way to land.",
      intro: "Adventurers have no land. You travel with a camp, take contracts for rulers, and decide whether to settle down or keep roaming.",
      videos: ["uP-8mqvv9mY", "284pUzTBMP8", "BXqvFQvaVPA"],
      sections: [
        S("pad-1", "Can you play them?", "Yes. Landless adventurers are part of the base game now.", [
          "Landless adventurers are playable without extra DLC.",
          "**Camp purposes you have:** Wanderers, Swords-for-Hire, and Scholars.",
          "{{dlc:Roads to Power}} Explorers, Freebooters, and Legitimists need Roads to Power.",
          "{{dlc:Roads to Power}} The 1066 landless adventurer bookmark needs Roads to Power, but you can still become an adventurer in other ways."
        ]),
        S("pad-2", "How adventurers work", "Without land income, contracts are your main source of gold.", [
          "**Contracts:** Adventurers earn gold by completing contracts for landed rulers.",
          "**Provisions:** You need provisions to move the camp.",
          "**Heirs:** Adventurers can always designate heirs, and it's free.",
          "**Camp purpose:** Changing it costs 1000 prestige."
        ]),
        S("pad-3", "Where to go next", "Adventuring can lead to land or trade.", [
          "Settle by gaining land from a patron.",
          "{{have:Silk & Silver}} An adventurer can use Become Merchant to start a merchant company.",
          "{{dlc:Khans of the Steppe}} Becoming a nomad needs Khans of the Steppe."
        ]),
        S("pad-4", "Roadmap", "Stay alive, earn gold, and pick a goal.", [
          "Choose a camp purpose.",
          "Take contracts that match your skills.",
          "Keep provisions stocked before moving.",
          "Decide whether to settle, become a merchant, or keep wandering."
        ])
      ]
    },
    {
      id: "path-tall", name: "Playing Tall", icon: "mountain",
      short: "Stay small, build up your domain, and grow rich instead of wide.",
      intro: "Playing tall means making a small realm strong instead of conquering everything. It's a relaxed way to learn economy, buildings, and succession.",
      videos: ["BgCnP5vuOBk", "II0m8qWO-Pk", "KJXGYYkRqWQ"],
      sections: [
        S("ptl-1", "What playing tall means", "You focus on your own domain rather than expansion.", [
          "Keep a compact domain within your Domain Limit.",
          "Invest gold in districts and buildings.",
          "Use development and prosperity to raise income."
        ]),
        S("ptl-2", "Good places to try", "Small realms with good land work well.", [
          "**Ireland:** Small neighbors and room to develop.",
          "**A count or duke inside a strong kingdom:** Your liege can protect you.",
          "{{have:Silk & Silver}} Venice is a popular tall republic."
        ]),
        S("ptl-3", "Roadmap", "Build, protect, and pass it on.", [
          "Stay within your Domain Limit.",
          "Build economy buildings in your best counties.",
          "Make alliances so bigger neighbors leave you alone.",
          "Plan succession so your developed land stays with your heir.",
          "See [[economy|Buildings & Economy]]."
        ], "Pick one county and plan which buildings would raise its income most.")
      ]
    },
    {
      id: "path-intrigue", name: "Vassal Intrigue & Schemes", icon: "dagger",
      short: "Play as a vassal, scheme, murder, and climb from inside a realm.",
      intro: "You don't have to be independent to have fun. As a vassal, you can scheme your way to power, weaken rivals, and maybe take the throne.",
      videos: ["iy94YtQhcAk", "ryoVeJgSXkw"],
      sections: [
        S("pin-1", "Why play a vassal", "A vassal has a liege for protection but less freedom.", [
          "You can join factions to change the realm.",
          "You can scheme against rivals and even your liege.",
          "Duke Vratislav of Bohemia in 1066 is a vassal start marked Easy."
        ]),
        S("pin-2", "Schemes to know", "Schemes are how intrigue players get things done.", [
          "**Murder:** Kills the target. You can't target your own children unless you're Sadistic.",
          "**Abduct:** Needs the Kidnapper perk.",
          "**Fabricate Hook:** Gives you a hook on the target.",
          "**Claim Throne:** Gives a pressed claim on your liege's primary title. Needs the Meritocracy perk.",
          "See [[schemes|Schemes]] for how success chance and secrecy work."
        ]),
        S("pin-3", "Factions", "Factions let vassals push their liege.", [
          "**Claimant Faction:** Puts a claimant on the throne.",
          "**Liberty Faction:** Lowers crown authority.",
          "**Independence Faction:** Makes members independent."
        ]),
        S("pin-4", "Roadmap", "Build power quietly.", [
          "Raise your Intrigue skill and lifestyle.",
          "Find secrets and hooks.",
          "Weaken rivals.",
          "Use factions or claims to climb.",
          "Watch your stress, since some traits hate murder."
        ], "Look at your ruler's traits. Would murder cause stress?")
      ]
    },
    {
      id: "path-dynasty", name: "Dynasty & House Play", icon: "tree",
      short: "Spread your family, earn renown, and unlock legacies.",
      intro: "CK3 is about a dynasty, not just one ruler. Dynasty play focuses on renown, legacies, and putting family members on thrones.",
      videos: ["1tCjjq0XW5U", "QE9DBeHoC7I"],
      sections: [
        S("pd-1", "Renown", "Renown is shared by your whole dynasty.", [
          "Landed dynasty members and marriages can bring renown.",
          "Renown pays for dynasty legacies and things like Disinherit."
        ]),
        S("pd-2", "Legacies", "Legacies are permanent bonuses for the whole dynasty.", [
          "The first legacy costs 250 renown, and each later one costs 500 more than the previous.",
          "See [[legacies|Dynasty Legacies]]."
        ]),
        S("pd-3", "Roadmap", "Grow the family across the map.", [
          "Marry family members into other realms.",
          "Grant land to family members carefully.",
          "Earn renown and pick legacies that fit your playstyle.",
          "Keep the dynasty head in mind for decisions like Disinherit."
        ])
      ]
    },
    {
      id: "path-conquest", name: "World Conquest", icon: "sword",
      short: "Well-known strategies for taking over the map.",
      intro: "World conquest is a long-term challenge. It's hard, but the core ideas are simple: expand fast, keep your realm together, and manage succession.",
      videos: ["gvaaGczhGv0", "43_tBrXSYcE", "x-efjY2YtRM"],
      sections: [
        S("pw-1", "Core ideas", "Conquest runs depend on efficient wars and stable succession.", [
          "**Fast casus belli:** Conquest wars and holy wars take more land per war than single claims.",
          "**Succession:** A split realm slows everything down, so plan inheritance early.",
          "**Vassals:** Big realms need loyal vassals and good title management."
        ]),
        S("pw-2", "Common approaches", "Players often combine these.", [
          "Start with a faith or government that allows conquest wars, like unreformed pagans.",
          "Use holy wars after reforming or as an organized faith.",
          "Use vassal management to avoid revolts.",
          "Keep dread and opinion balanced."
        ]),
        S("pw-3", "Roadmap", "Think in generations.", [
          "Pick a start with strong expansion options.",
          "Expand quickly while keeping succession stable.",
          "Build economy to support larger armies.",
          "Keep going across generations."
        ], "", "World conquest is a long project. Don't worry if it takes many rulers.")
      ]
    }
  );
})();
(() => {
  "use strict";
  const G = window.CK3_GUIDE;
  const S = (id, title, text, items = [], trythis = "", note = "") => ({ id, title, text, items, trythis, note });
  G.categories.push(
    {
      id: "dlc", name: "Your DLC & What's Locked", icon: "scroll",
      short: "What your DLC adds, and which features need DLC you don't have.",
      intro: "Your game is version 1.21.2. Features that need DLC you don't own are marked with a badge throughout this guide, so you know why something might be missing.",
      videos: ["ykYo6RLyWsY", "kVH5DIYC9MA"],
      sections: [
        S("dlc-1", "DLC you own", "These are installed on your game.", [
          "{{have:By God Alone}} Rites, playable clergy, clerical regions, and the Servants of God legacy.",
          "{{have:Silk & Silver}} Playable merchants and republics, trade routes, districts, and the Mercantile and Res Publica legacies.",
          "{{have:Garments of the Holy Roman Empire}} Cosmetic clothing.",
          "{{have:Symbols of Authority}} Cosmetic.",
          "{{have:Songs of the Realm}} Music."
        ]),
        S("dlc-2", "DLC you don't own", "These features are marked in the guide.", [
          "{{dlc:Northern Lords}} Blót, expanded runestones, the North Sea decision, and the Adventure and Pillage legacies.",
          "{{dlc:Royal Court}} Hybrid and divergent cultures, the royal court, and the Customs legacy.",
          "{{dlc:Tours and Tournaments}} Grand tours, tournaments, and grand weddings.",
          "{{dlc:Roads to Power}} Administrative government, some adventurer camp purposes, and the Bureaucracy legacy.",
          "{{dlc:Khans of the Steppe}} Nomadic government.",
          "{{dlc:All Under Heaven}} China, Japan, and Mandala government.",
          "{{dlc:Legends of the Dead}} Legends, funerals, and the Legitimacy legacy.",
          "{{dlc:Fate of Iberia}} The Iberian Struggle and its bookmarks.",
          "{{dlc:Legacy of Persia}} Persian flavor and the Brilliance legacy.",
          "{{dlc:Wandering Nobles}} The Wanderer lifestyle.",
        ], "", "Some DLC features came to the base game through free updates, like landless adventurers and travel. The badges reflect your 1.21.2 files."),
        S("dlc-3", "Why videos may look different", "Many videos use all DLC or older versions.", [
          "If a video shows something you don't have, check the badge or your own game.",
          "Videos from before 1.20 show the old religion system."
        ])
      ]
    },
    {
      id: "titles", name: "Titles & De Jure", icon: "crown",
      short: "How titles stack, what de jure means, and creating titles.",
      intro: "Titles are the building blocks of the map. Understanding how they stack and what de jure means helps you plan wars and avoid vassal problems.",
      videos: ["rPfvFfPeZ6U", "pijIvrB22z4"],
      sections: [
        S("ti-1", "Title ranks", "Titles stack from small to large.", [
          "**Barony:** A single holding.",
          "**County:** Contains baronies.",
          "**Duchy:** Contains counties.",
          "**Kingdom:** Contains duchies.",
          "**Empire:** Contains kingdoms."
        ]),
        S("ti-2", "De jure vs de facto", "De jure is who a title legally belongs to. De facto is who actually controls it.", [
          "**De jure:** The land that legally belongs to a higher title.",
          "**De facto:** Who currently holds or controls it.",
          "**De jure wars:** If you hold a title, you can press de jure claims on land that belongs to it.",
          "**Integrate Title:** A chancellor task that makes a drifting title de jure part of your primary title."
        ], "Open a kingdom title and switch between de jure and de facto views. How much of it do you control?"),
        S("ti-3", "Creating titles", "Creating a higher title raises your rank and can give claims.", [
          "Creating titles costs gold, or prestige for tribal rulers.",
          "Tribal rulers pay 50% less to create titles.",
          "Be careful with Confederate Partition, which can create titles for other heirs."
        ]),
        S("ti-4", "Too many duchies", "Kings and emperors are penalized for holding too many duchies.", [
          "A king or emperor holding more than 2 duchies gets **Too Many Duchies**, -15 vassal opinion per extra duchy.",
          "Dukes can hold any number of duchies without this penalty."
        ])
      ]
    },
    {
      id: "army", name: "Armies, Knights & Commanders", icon: "sword",
      short: "Levies, men-at-arms, knights, commanders, and counters.",
      intro: "Your army is made of several parts. Knowing what each part does helps you win battles against bigger armies.",
      videos: ["uuvio3w6HD4", "MT4sutmDMV8"],
      sections: [
        S("ar-1", "Levies", "Levies are cheap basic troops.", [
          "Levies come from your domain and vassals.",
          "They're weaker than men-at-arms but make up the bulk of most armies."
        ]),
        S("ar-2", "Men-at-arms", "Men-at-arms are professional soldiers with counters.", [
          "**Regiments:** A count starts with 2 regiments. Dukes, kings, and emperors get +1, +2, and +3. Each era innovation adds 1.",
          "**Counters:** Skirmishers beat heavy infantry, heavy infantry beat spearmen, spearmen beat cavalry, cavalry beat archers, and archers beat skirmishers.",
          "**Cost:** Most governments pay gold. Tribal rulers pay prestige.",
          "Republics have fewer and smaller regiments."
        ], "Check the enemy's men-at-arms before a battle. Do you counter them?"),
        S("ar-3", "Knights", "Knights are characters who fight in your army.", [
          "Knights use Prowess. Higher Prowess means more damage.",
          "Knights can be injured or killed in battle."
        ]),
        S("ar-4", "Commanders", "Each army can have one commander.", [
          "Commanders use Martial to improve Advantage.",
          "Commander traits affect battles and terrain.",
          "Commanders can be hurt or captured."
        ])
      ]
    },
    {
      id: "stress", name: "Stress", icon: "hourglass",
      short: "Why stress builds, mental breaks, and how to lower it.",
      intro: "Stress builds when your ruler acts against their personality. Too much stress causes mental breaks.",
      videos: ["VsdYCOMtmZY"],
      sections: [
        S("st-1", "What causes stress", "Stress comes from acting against your traits.", [
          "Choosing event options that conflict with personality traits.",
          "Death of someone close.",
          "Being imprisoned or tortured."
        ]),
        S("st-2", "Stress levels", "Stress ranges from 0 to 400.", [
          "Mental breaks happen at 100, 200, and 300.",
          "Reaching 400 triggers a level 3 break and removes 100 stress.",
          "Breaks can give coping traits."
        ]),
        S("st-3", "Lowering stress", "Activities and choices can reduce stress.", [
          "Feasts, hunts, and pilgrimages can reduce stress.",
          "Choosing options that match your traits avoids stress.",
          "See [[travel|Travel & Activities]]."
        ], "Check your ruler's stress and traits. Which choices would add stress?")
      ]
    },
    {
      id: "lifestyles", name: "Lifestyles & Perks", icon: "tree",
      short: "The five lifestyles, focuses, and perks.",
      intro: "Lifestyles let you shape your ruler over time. Pick one that matches your goals.",
      videos: ["FjOYjGw2sQs"],
      sections: [
        S("li-1", "The lifestyles", "There are five base lifestyles.", [
          "**Diplomacy:** Foreign Affairs, Majesty, Family focuses.",
          "**Martial:** Strategy, Authority, Chivalry focuses.",
          "**Stewardship:** Wealth, Domain, Duty focuses.",
          "**Intrigue:** Skulduggery, Temptation, Intimidation focuses.",
          "**Learning:** Medicine, Scholarship, Theology focuses.",
          "{{dlc:Wandering Nobles}} The Wanderer lifestyle needs Wandering Nobles."
        ]),
        S("li-2", "Perks", "Each lifestyle has perk trees.", [
          "Each lifestyle has 3 perk trees with 9 perks each.",
          "Each perk costs 1000 lifestyle experience.",
          "You can reset your perks once per lifetime for 100 stress."
        ], "Look at your current lifestyle. Which perk would help your current goal?"),
        S("li-3", "Matching lifestyle to playstyle", "Pick based on what you want to do.", [
          "War: Martial.",
          "Money and buildings: Stewardship.",
          "Schemes: Intrigue.",
          "Alliances and vassals: Diplomacy.",
          "Faith and learning: Learning."
        ])
      ]
    },
    {
      id: "schemes", name: "Schemes", icon: "dagger",
      short: "Personal and hostile schemes, success chance, and secrecy.",
      intro: "Schemes let you influence or harm other characters. Understanding success chance and secrecy helps you pick good targets.",
      videos: ["ryoVeJgSXkw"],
      sections: [
        S("sc-1", "How schemes work", "Schemes have a few key values.", [
          "**Success Chance:** How likely the scheme is to succeed.",
          "**Phase Length:** How fast it progresses.",
          "**Potential:** The maximum success chance for hostile schemes, up to 95%.",
          "**Secrecy:** How likely it stays hidden.",
          "**Advantage:** Hostile schemes can be executed at 5 advantage."
        ]),
        S("sc-2", "Personal schemes", "Personal schemes build relationships.", [
          "**Sway:** Improves opinion.",
          "**Befriend:** Needs the Befriend perk, with some exceptions.",
          "**Seduce** and **Romance**.",
          "**Learn Language**.",
          "**Study Rite:** Learn about another rite."
        ]),
        S("sc-3", "Hostile schemes", "Hostile schemes harm others.", [
          "**Murder:** Kills the target. Can't target your own children unless Sadistic.",
          "**Abduct:** Needs the Kidnapper perk.",
          "**Fabricate Hook:** Gives a hook.",
          "**Claim Throne:** Needs the Meritocracy perk.",
          "If a hostile scheme is discovered, the target may get an imprisonment reason."
        ], "Start a Sway scheme on a vassal who dislikes you.")
      ]
    },
    {
      id: "council", name: "Council", icon: "scroll",
      short: "Councillors, their tasks, and powerful vassals.",
      intro: "Your council does ongoing work for you. Choosing the right tasks keeps your realm moving toward your goals.",
      videos: ["kmHnEOmEmj4"],
      sections: [
        S("co-1", "The councillors", "Most rulers have these councillors.", [
          "**Chancellor:** Foreign Affairs, Domestic Affairs, Integrate Title.",
          "**Steward:** Manage Estates, Increase Prosperity in County, Promote Culture.",
          "**Marshal:** Organize Army, Train Commanders, Increase Control in County.",
          "**Court Chaplain:** Fabricate Claim on County, Convert Faith in County, Religious Relations.",
          "**Spymaster:** Disrupt Schemes, Support Schemes, Find Secrets.",
          "**Confidant:** Usually your spouse or vizier, who assists you."
        ]),
        S("co-2", "Powerful vassals", "Powerful vassals want a council seat.", [
          "Powerful vassals: 3 for counts, 4 for dukes, 5 for kings and above.",
          "A powerful vassal not on the council gets -40 opinion."
        ], "Check whether your powerful vassals are on the council."),
        S("co-3", "Changing tasks", "Changing a task usually loses progress.", [
          "Progress is lost when changing tasks, except for some tasks like Increase Prosperity in County.",
          "A councillor who is also a commander can't lead troops while on a task."
        ])
      ]
    },
    {
      id: "culture", name: "Culture & Innovations", icon: "tree",
      short: "Culture heads, innovations, traditions, and hybrid cultures.",
      intro: "Culture shapes innovations, traditions, and how people see each other. Culture heads guide their culture's progress.",
      videos: ["sxZs8W5DbzA"],
      sections: [
        S("cu-1", "Culture head", "The culture head guides the culture.", [
          "The culture head is the adult who owns the most counties of that culture.",
          "The culture head sets the fascination, which decides which innovation is researched."
        ]),
        S("cu-2", "Innovations", "Innovations unlock new options.", [
          "Innovations come in eras: Tribal, Early Medieval, High Medieval, Late Medieval.",
          "Examples: Primogeniture, Gavelkind, and era innovations that add men-at-arms regiments."
        ]),
        S("cu-3", "Traditions", "Traditions give cultures unique bonuses.", [
          "Cultures have up to 5 traditions in the tribal era, plus 1 per later era.",
          "Adding traditions costs prestige and has a 50-year cooldown."
        ]),
        S("cu-4", "Hybrid and divergent cultures", "These let you create new cultures.", [
          "{{dlc:Royal Court}} Hybridizing and diverging cultures needs Royal Court.",
          "Some decisions can still create cultures, like Establish Norse-Gael Culture.",
          "**Convert to Local Culture:** Adopt your capital's culture once per lifetime for 1000 prestige."
        ])
      ]
    },
    {
      id: "economy", name: "Buildings & Economy", icon: "coins",
      short: "Districts, buildings, gold income, and development.",
      intro: "Your economy pays for armies, buildings, and titles. The 1.21 update changed buildings into a district system.",
      videos: ["s6iRCxf6Nuk", "GEQ13Bi4gMM", "jmYLx4-GKwk"],
      sections: [
        S("ec-1", "Districts", "Holdings are divided into districts.", [
          "Each holding has district slots, and the number grows with settlement size.",
          "Districts give benefits and slots for buildings.",
          "There are holding districts, resource districts, and special districts."
        ]),
        S("ec-2", "Building costs", "Buildings get more expensive at higher levels.", [
          "Level 1 costs about 30 gold, level 2 about 60, level 3 about 120, level 4 about 240, and level 5 about 480.",
          "Buildings take longer at higher levels."
        ], "", "Costs are approximate base values and can change with modifiers."),
        S("ec-3", "Income", "Gold comes from several sources.", [
          "Domain taxes from your own holdings.",
          "Vassal taxes.",
          "Raiding, ransoms, and events.",
          "{{have:Silk & Silver}} Trade routes for merchants and republics."
        ]),
        S("ec-4", "Spending wisely", "Invest where it pays back.", [
          "Build in your capital and best counties.",
          "Keep a reserve for wars and mercenaries.",
          "See [[ohno/ohno-broke|I'm broke]]."
        ], "Look at your monthly income. Where does most of it come from?")
      ]
    },
    {
      id: "dread", name: "Dread & Tyranny", icon: "shield",
      short: "Fear, intimidation, and the cost of tyranny.",
      intro: "Dread makes vassals fear you, while tyranny makes them hate you. Both affect how loyal your realm is.",
      videos: [],
      sections: [
        S("dr-1", "Dread", "Dread measures how feared you are.", [
          "Dread ranges from 0 to 100.",
          "**Intimidated** characters are less likely to join factions or schemes against you.",
          "**Terrified** characters never join factions or schemes against you.",
          "Dread is gained by actions like executing prisoners, and drifts toward its baseline by 0.5 per month."
        ]),
        S("dr-2", "Tyranny", "Tyranny is a penalty for unjust actions.", [
          "Tyranny comes from actions like imprisoning or revoking titles without a reason.",
          "It acts as a blanket opinion penalty across your realm.",
          "Tyranny decays over time."
        ], "Check your dread and tyranny. Are your vassals afraid, angry, or both?")
      ]
    },
    {
      id: "factions", name: "Factions & Revolts", icon: "shield",
      short: "Faction types, discontent, and how to handle ultimatums.",
      intro: "Factions are groups of vassals or peasants who want something from you. Handling them early prevents civil wars.",
      videos: ["vRJ3q-XnQFA"],
      sections: [
        S("fa-1", "How factions work", "Factions grow until they send an ultimatum.", [
          "**Military Power:** When faction strength is above 80% of the liege's, discontent rises.",
          "**Discontent:** At 100%, the faction sends an ultimatum.",
          "Accepting loses 20 dread and legitimacy. Refusing starts a civil war."
        ]),
        S("fa-2", "Faction types", "Different factions want different things.", [
          "**Liberty:** Lower crown authority.",
          "**Independence:** Members become independent.",
          "**Dissolution:** Destroys your primary title.",
          "**Claimant:** Puts a claimant on your throne.",
          "**Populist and Peasant:** Popular revolts from unhappy counties."
        ]),
        S("fa-3", "Preventing factions", "Keep vassals happy or afraid.", [
          "Vassals with 80+ opinion can't join factions.",
          "Terrified vassals can't join unless discontent is rising.",
          "Alliances and hooks can keep vassals out.",
          "See [[ohno/ohno-revolt|Vassals are revolting]]."
        ], "Open the factions list and check each faction's military power.")
      ]
    },
    {
      id: "travel", name: "Travel & Activities", icon: "ship",
      short: "Traveling, danger, and activities like feasts and hunts.",
      intro: "Travel takes your ruler across the map for activities. Planning routes and activities can bring rewards.",
      videos: [],
      sections: [
        S("tr-1", "Travel", "Travel moves your ruler to activities.", [
          "**Speed** and **Safety** matter on the road.",
          "Danger events can happen along the way.",
          "Roads make travel faster and safer.",
          "If you travel outside your realm, a regent rules until you return."
        ]),
        S("tr-2", "Activities you have", "Some activities are in the base game.", [
          "**Feast:** Prestige, opinion, and stress loss.",
          "**Hunt:** Prestige and stress loss.",
          "**Pilgrimage:** Piety and stress loss.",
          "**Hike** and **Inspection**.",
          "{{have:By God Alone}} Ecumenical Councils."
        ]),
        S("tr-3", "Activities that need DLC", "Some activities need DLC you don't have.", [
          "{{dlc:Tours and Tournaments}} Grand tours, tournaments, and grand weddings.",
          "{{dlc:Legends of the Dead}} Funerals.",
          "{{dlc:Northern Lords}} Blót."
        ])
      ]
    },
    {
      id: "events", name: "Events & Decisions", icon: "scroll",
      short: "How events work and using the decisions list.",
      intro: "Events and decisions are how the game tells stories and offers big actions. Checking them regularly helps you spot opportunities.",
      videos: [],
      sections: [
        S("ev-1", "Events", "Events pop up and offer choices.", [
          "Choices can affect stress depending on your traits.",
          "Read options carefully before picking."
        ]),
        S("ev-2", "Decisions", "Decisions are major actions.", [
          "The decisions list shows available and unavailable decisions.",
          "Unavailable decisions usually explain what's missing.",
          "Examples: Adopt Feudal Ways, Restore the Holy Roman Empire, Convert to Local Culture."
        ], "Open the decisions list and read one unavailable decision. What's blocking it?")
      ]
    },
    {
      id: "legacies", name: "Dynasty Legacies", icon: "tree",
      short: "Renown, legacy tracks, and which ones need DLC.",
      intro: "Dynasty legacies are permanent bonuses for your whole dynasty, bought with renown.",
      videos: ["QE9DBeHoC7I", "232_moL1EPE", "1tCjjq0XW5U"],
      sections: [
        S("le-1", "How legacies work", "Only the dynasty head unlocks legacies.", [
          "The first legacy costs 250 renown, and each later one costs 500 more than the previous.",
          "Each track has five legacies."
        ]),
        S("le-2", "Base tracks", "These are available to everyone.", [
          "**Blood:** Better inherited traits.",
          "**Warfare:** Military bonuses.",
          "**Law:** Realm management.",
          "**Guile:** Schemes.",
          "**Erudition:** Learning and faith.",
          "**Glory:** Prestige and marriages.",
          "**Kin:** Family and fertility."
        ]),
        S("le-3", "DLC tracks", "Some tracks need DLC.", [
          "{{have:By God Alone}} Servants of God, for Christian dynasty heads.",
          "{{have:Silk & Silver}} Mercantile and Res Publica.",
          "{{dlc:Northern Lords}} Adventure and Pillage.",
          "{{dlc:Royal Court}} Customs.",
          "{{dlc:Tours and Tournaments}} Activities.",
          "{{dlc:Roads to Power}} Bureaucracy.",
          "{{dlc:Legends of the Dead}} Legitimacy.",
          "{{dlc:Khans of the Steppe}} Nomadic."
        ], "Check your renown and see which legacy you could unlock next.")
      ]
    },
    {
      id: "ohno", name: "Oh No! Quick Fixes", icon: "hourglass",
      short: "Fast help for common disasters.",
      intro: "Something went wrong? Find your problem below and follow the steps. Pause the game first.",
      videos: ["m4nh8YK6BN4", "BL9VOxG6ChI"],
      sections: [
        S("ohno-split", "My realm split on death", "Partition split your titles among heirs.", [
          "Check which succession law you have. Confederate Partition can create new titles for heirs.",
          "If the other heirs are your vassals, you may be able to win land back with claims.",
          "For next time, hold only one top-tier title, use elections, or reduce heirs.",
          "See [[succession|Succession & Heirs]]."
        ], "Load a manual save from before the death if you want to try a different plan."),
        S("ohno-broke", "I'm broke", "Gold is running out.", [
          "Check army maintenance. Unraised armies cost less.",
          "Disband mercenaries.",
          "Pause building.",
          "Raid if you can.",
          "Check if you're over your Domain Limit or Vassal Limit."
        ]),
        S("ohno-revolt", "Vassals are revolting", "A faction is close to an ultimatum.", [
          "Check which vassals are in the faction and why.",
          "Sway or befriend faction members.",
          "Use alliances or hooks.",
          "Raise dread.",
          "Decide whether to accept or refuse the ultimatum.",
          "See [[factions|Factions & Revolts]]."
        ]),
        S("ohno-excommunicated", "I got excommunicated", "You have the Excommunicated trait.", [
          "Dukes and below with a local excommunication can use Make Declaration of Repentance with a valid cleric.",
          "Rulers excommunicated by their Head of Faith, or kings and emperors, can petition their Head of Faith and choose Lift Excommunication.",
          "Winning an Excommunication war as the defender also lifts it.",
          "Absolution can be blocked for a year by the recent excommunication modifier."
        ]),
        S("ohno-prestige", "My prestige crashed", "Prestige dropped a lot.", [
          "Check recent spending, like wars, titles, or decisions.",
          "Win battles and wars.",
          "Hold feasts and hunts.",
          "Raise your level of fame over time.",
          "See [[currency|Prestige & Piety]]."
        ]),
        S("ohno-raided", "I keep getting raided", "Raiders keep hitting your lands.", [
          "Keep an army ready near coasts and borders.",
          "Defeat raiders before they get home to recover loot.",
          "Build forts to slow raiding.",
          "Make alliances or truces with raiders."
        ]),
        S("ohno-heir", "My heir is terrible", "Your heir has bad skills or traits.", [
          "Check education and guardian choices for children.",
          "Consider other heirs through succession options.",
          "Disinherit only if you're dynasty head and can afford it.",
          "Remember heirs can improve with lifestyles."
        ]),
        S("ohno-domain", "Too many titles or over domain limit", "You hold too much personally.", [
          "Grant extra counties to vassals.",
          "Keep your best counties.",
          "Check the Vassal Limit too.",
          "See [[vassals|Vassals, Titles & Domain]]."
        ])
      ]
    }
  );

  // Extra verified videos for existing and new chapters.
  const more = {
    start: ["BMfB-kk__rw", "Es82xWAOvl8"],
    succession: ["gIWpy1HHDWg", "pMich0WW24E", "mftL119Q3vQ"],
    vassals: ["w5UaIEd4S9A"],
    economy: ["pZxysdjCKgc"],
    "path-republic": ["9uiWVP7mCVY", "3z_XaadUVfU"],
    "path-admin": ["32DU3-87azo"],
    "path-adventurer": ["QzeABhZ9Yqs"],
    "path-tall": ["1vuCGnII3jg"]
  };
  for (const [id, vids] of Object.entries(more)) {
    const c = G.categories.find(x => x.id === id) || G.paths.find(x => x.id === id);
    if (c) for (const v of vids) if (!c.videos.includes(v)) c.videos.push(v);
  }
})();
