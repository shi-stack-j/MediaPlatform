// ========================================
// dummyData.js - Yahan saara fake news data hai
// Jab real API nahi hota tab yahi use karte hain
// ========================================

export const dummyArticles = [
  // ---------- TECHNOLOGY ----------
  {
    id: 1,
    title: "Apple Launches Its Most Powerful MacBook Pro Yet",
    description:
      "Apple has unveiled the latest MacBook Pro with the M3 Max chip, promising up to 40% faster performance than the previous generation.",
    content:
      "Apple Inc. on Monday announced the release of its most powerful laptop to date — the MacBook Pro powered by the all-new M3 Max chip. The new chip features a 16-core CPU, a 40-core GPU, and supports up to 128GB of unified memory, making it a beast for video editors, 3D artists, and software developers alike.\n\nThe laptop starts at ₹2,49,900 in India and will be available from next week. Apple claims up to 22 hours of battery life on a single charge. Industry experts are calling it a 'generational leap' in laptop performance.\n\n\"We wanted to give professionals a machine that doesn't hold them back,\" said Craig Federighi, Apple's Senior VP of Software Engineering, during the launch event.",
    image: "https://picsum.photos/seed/apple1/600/350",
    category: "technology",
    author: "Rohit Sharma",
    date: "2024-11-10",
    source: "TechToday India",
  },
  {
    id: 2,
    title: "Google Releases Gemini 2.0 — A Game-Changer in AI",
    description:
      "Google's newest AI model Gemini 2.0 can understand text, images, audio, and video simultaneously, setting a new benchmark in multimodal AI.",
    content:
      "Google DeepMind has officially launched Gemini 2.0, its most advanced AI model till date. The model is capable of processing text, images, audio, and video in a single prompt — something no other publicly available AI can do with the same accuracy.\n\nGemini 2.0 scored 90.2% on the MMLU benchmark, outperforming GPT-4o on most tasks. Google plans to integrate Gemini 2.0 into Search, Gmail, Google Docs, and Android smartphones starting early next year.\n\nFor developers, the API is available via Google AI Studio and Vertex AI. The free tier allows up to 60 requests per minute, making it accessible for students and startups.",
    image: "https://picsum.photos/seed/google2/600/350",
    category: "technology",
    author: "Priya Nair",
    date: "2024-11-08",
    source: "AI Weekly",
  },
  {
    id: 3,
    title: "India's Fastest 5G Rollout Reaches Tier-2 Cities",
    description:
      "TRAI confirms that 5G connectivity has now reached over 400 cities in India, with Jio and Airtel leading the expansion into smaller towns.",
    content:
      "The Telecom Regulatory Authority of India (TRAI) has confirmed that 5G services have now been rolled out to over 400 cities across the country, including major Tier-2 cities like Indore, Lucknow, Coimbatore, and Patna.\n\nReliance Jio and Bharti Airtel are the two operators leading this massive expansion. Jio's True 5G network now covers over 85% of the urban population, while Airtel's 5G Plus has crossed 300 cities.\n\nSpeeds recorded on these networks range between 200 Mbps and 1 Gbps in ideal conditions. The government aims to achieve pan-India 5G coverage by the end of 2025.",
    image: "https://picsum.photos/seed/5g3/600/350",
    category: "technology",
    author: "Aakash Mishra",
    date: "2024-11-06",
    source: "Digital Bharat",
  },

  // ---------- SPORTS ----------
  {
    id: 4,
    title: "India Wins ICC Test Championship Final in a Thriller",
    description:
      "Team India defeated Australia by 5 wickets in a nail-biting ICC World Test Championship Final at Lord's, London.",
    content:
      "In what cricket fans are calling 'the match of the decade', India defeated Australia by 5 wickets in the ICC World Test Championship Final played at the iconic Lord's Cricket Ground in London.\n\nChasing a target of 280 in the fourth innings, India were reeling at 180/5 before Ravindra Jadeja and Rishabh Pant stitched a match-winning partnership of 100 runs. Jadeja remained unbeaten on 78 while Pant smashed a devastating 45 off 40 balls to seal the victory.\n\nVirat Kohli, who scored a crucial 72 in the first innings, was named Player of the Match. This is India's second WTC title after 2021. The entire nation celebrated as the men in blue lifted the mace.",
    image: "https://picsum.photos/seed/cricket4/600/350",
    category: "sports",
    author: "Siddharth Gupta",
    date: "2024-11-09",
    source: "Sports Hub India",
  },
  {
    id: 5,
    title: "Neeraj Chopra Wins Gold at Diamond League Finals",
    description:
      "Javelin sensation Neeraj Chopra clinched gold at the World Athletics Diamond League Finals with a throw of 89.45 metres.",
    content:
      "India's Olympic champion Neeraj Chopra has done it again. The 26-year-old javelin thrower won the gold medal at the World Athletics Diamond League Finals held in Zurich, Switzerland, with a massive throw of 89.45 metres.\n\nChopra's winning throw came in his third attempt after two fouls in the opening rounds. His nearest competitor, Anderson Peters of Grenada, managed 87.30 metres to take silver.\n\nThis victory adds to Chopra's already glittering resume that includes an Olympic gold at Tokyo 2020 and a World Championship silver. He is currently ranked No. 1 in the world in the men's javelin throw event.",
    image: "https://picsum.photos/seed/neeraj5/600/350",
    category: "sports",
    author: "Manisha Tiwari",
    date: "2024-11-07",
    source: "Athletics India",
  },
  {
    id: 6,
    title: "IPL 2025 Auction: Record-Breaking Bids Shake the League",
    description:
      "The IPL 2025 mega auction saw multiple players go for record prices, with one young pacer fetching ₹24 crore from Mumbai Indians.",
    content:
      "The IPL 2025 Player Auction held in Jeddah, Saudi Arabia, witnessed some jaw-dropping bids as franchises opened their purse strings wide for top talent. The most sensational buy of the day was young pace bowler Mayank Yadav, who was snapped up by Mumbai Indians for a whopping ₹24 crore — the highest ever bid for an uncapped Indian player.\n\nOther notable buys included South Africa's David Miller going to Sunrisers Hyderabad for ₹15.5 crore and West Indies' Nicholas Pooran joining Kolkata Knight Riders for ₹12 crore.\n\nIn total, the auction saw 10 players go for more than ₹10 crore each, setting a new record for the most expensive IPL auction in history. All ten franchises now head into the season with exciting new rosters.",
    image: "https://picsum.photos/seed/ipl6/600/350",
    category: "sports",
    author: "Kunal Verma",
    date: "2024-11-05",
    source: "CricBuzz Report",
  },

  // ---------- BUSINESS ----------
  {
    id: 7,
    title: "Sensex Crosses 80,000 Mark for the First Time",
    description:
      "The BSE Sensex breached the historic 80,000 level for the first time ever, driven by strong FII inflows and positive Q2 results.",
    content:
      "In a historic milestone for the Indian stock market, the BSE Sensex crossed the 80,000-point mark for the first time on Thursday, closing at 80,142 — up 654 points or 0.82% from the previous session.\n\nThe rally was driven by strong buying from Foreign Institutional Investors (FIIs) who pumped in more than ₹8,000 crore in a single day. Positive quarterly earnings from Reliance Industries, Infosys, and HDFC Bank also boosted investor sentiment.\n\nMarket experts believe the index could reach 85,000 by the end of the fiscal year if the current economic momentum continues. Retail investors have also been actively participating, with demat accounts in India now crossing 17 crore.",
    image: "https://picsum.photos/seed/sensex7/600/350",
    category: "business",
    author: "Deepa Choudhury",
    date: "2024-11-10",
    source: "Financial Express India",
  },
  {
    id: 8,
    title: "Tata Motors to Launch 5 New EVs by 2026",
    description:
      "Tata Motors announced an aggressive EV roadmap, planning to introduce five new electric vehicles across different price segments by 2026.",
    content:
      "Tata Motors, India's leading electric vehicle manufacturer, announced on Wednesday a bold expansion plan — five new electric vehicles across different segments by 2026. The lineup will include an electric SUV under ₹12 lakh, a premium sedan, and a luxury crossover priced above ₹25 lakh.\n\nThe company also announced an investment of ₹15,000 crore over the next three years to expand its EV manufacturing capacity and build a new Gigafactory in Pune for battery production.\n\nCurrently, Tata holds over 67% market share in India's electric passenger vehicle segment. The Nexon EV and Tiago EV remain bestsellers. With this new roadmap, Tata aims to fight off competition from upcoming rivals like Mahindra BE 6 and MG Windsor.",
    image: "https://picsum.photos/seed/tata8/600/350",
    category: "business",
    author: "Raj Mehta",
    date: "2024-11-08",
    source: "AutoBiz India",
  },
  {
    id: 9,
    title: "Zepto Becomes India's Latest Unicorn with $350M Raise",
    description:
      "Quick-commerce startup Zepto raised $350 million in a funding round, valuing the company at $5 billion and making it India's newest unicorn.",
    content:
      "Mumbai-based quick-commerce startup Zepto has raised $350 million in its latest Series G funding round, pushing its valuation to $5 billion and officially making it a unicorn — and one of the fastest-growing ones at that.\n\nThe round was led by General Atlantic and StepStone Group along with participation from existing investors including Y Combinator and Nexus Venture Partners.\n\nZepto, founded in 2021 by then-19-year-old IIT alumni Aadit Palicha and Kaivalya Vohra, currently delivers groceries and essentials in under 10 minutes across 17 Indian cities. The company claims to be profitable at the city level in Mumbai and Bengaluru, and plans to expand to 50 cities by next year using the fresh capital.",
    image: "https://picsum.photos/seed/zepto9/600/350",
    category: "business",
    author: "Neha Bansal",
    date: "2024-11-06",
    source: "Startup India Today",
  },

  // ---------- ENTERTAINMENT ----------
  {
    id: 10,
    title: "Stree 3 Announced — Shraddha and Rajkummar Return",
    description:
      "After the massive success of Stree 2, makers officially announced Stree 3 with the original cast. Shooting begins early next year.",
    content:
      "In news that has sent Bollywood fans into a frenzy, the makers of the blockbuster horror-comedy franchise have officially announced Stree 3. Actress Shraddha Kapoor and Rajkummar Rao will reprise their iconic roles, with director Amar Kaushik returning to helm the project once again.\n\nStree 2, released earlier this year, broke multiple box office records and went on to gross over ₹625 crore worldwide, making it one of the highest-grossing Hindi films ever. Stree 3 is expected to go on floors in February 2025.\n\nProducer Dinesh Vijan of Maddock Films confirmed the news on Instagram with a cryptic poster that simply read: 'Woh phir aayegi — 2026.' Fans flooded the comments section as the post went viral within minutes of posting.",
    image: "https://picsum.photos/seed/stree10/600/350",
    category: "entertainment",
    author: "Ananya Kapoor",
    date: "2024-11-09",
    source: "Filmi Duniya",
  },
  {
    id: 11,
    title: "Netflix India Drops Trailer of Most Awaited Original Series",
    description:
      "Netflix India released the trailer of its upcoming original thriller 'Mumbai Noir', which already has over 10 million views in 24 hours.",
    content:
      "Netflix India dropped the official trailer of its most anticipated original series 'Mumbai Noir' — and the internet has gone absolutely wild. Within just 24 hours of release, the trailer has clocked over 10 million views on YouTube, making it the most-viewed Indian OTT trailer of the year.\n\nThe show stars Nawazuddin Siddiqui, Taapsee Pannu, and Pankaj Tripathi in lead roles. Set in the underbelly of Mumbai's crime world during the 1990s, the series promises a gritty, neo-noir experience with production values comparable to international shows.\n\nDirected by Anurag Basu ('Barfi!', 'Ludo'), the 8-episode series drops on Netflix on December 20th. It was shot over 11 months across various locations in Mumbai, Dharavi, and Goa.",
    image: "https://picsum.photos/seed/netflix11/600/350",
    category: "entertainment",
    author: "Simran Oberoi",
    date: "2024-11-07",
    source: "OTT Times",
  },
  {
    id: 12,
    title: "Arijit Singh Breaks Record with Sold-Out World Tour",
    description:
      "Bollywood's favourite singer Arijit Singh sold out 40 international concert venues in 72 hours, breaking all previous records for an Indian artist.",
    content:
      "Singer Arijit Singh has cemented his status as the biggest live music act in India's history after his upcoming world tour sold out 40 international venues in just 72 hours. The 'Arijit Singh Live World Tour 2025' will cover cities across North America, UK, Europe, Middle East, and Southeast Asia.\n\nTickets went on sale on Monday at noon and by Wednesday evening, venues in Toronto, London, Dubai, Singapore, and New York were completely sold out. Some tickets are now being resold on secondary markets for 5-10x the original price.\n\nArijit, known for chartbuster songs like 'Tum Hi Ho', 'Agar Tum Saath Ho', and 'Kesariya', has a massive global fanbase among the Indian diaspora. His Spotify streams have surpassed 10 billion plays — the first Indian artist to achieve this milestone.",
    image: "https://picsum.photos/seed/arijit12/600/350",
    category: "entertainment",
    author: "Vicky Sinha",
    date: "2024-11-05",
    source: "Music India Weekly",
  },
];

// Saari categories ki list — filtering ke liye use hogi
export const categories = [
  { id: "all", label: "All" },
  { id: "technology", label: "Technology" },
  { id: "sports", label: "Sports" },
  { id: "business", label: "Business" },
  { id: "entertainment", label: "Entertainment" },
];
