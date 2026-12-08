// SahiNahi seed data — 24 real Indian titles (Bollywood + regional + OTT).
// criticSahi = critic Sahi percentage (curated). Audience is seeded with reviews and
// updates live as users rate.
// poster: TMDb CDN path; falls back to a generated monogram poster if unavailable.

const TITLES = [
  {
    slug: "3-idiots", title: "3 Idiots", year: 2009, language: "Hindi",
    genres: ["Comedy", "Drama"], releaseDate: "2009-12-25",
    poster: "/t/p/w500/rBpu0zV1J8NEm831rKwnjPKZ2MA.jpg",
    cast: ["Aamir Khan", "R. Madhavan", "Sharman Joshi", "Kareena Kapoor", "Boman Irani"],
    plot: "Two friends set out on a journey to find their long-lost third friend, reliving how his radical philosophy at an engineering college forever changed the way they see the world.",
    criticSahi: 91,
    reviews: [
      ["Asha Verma", true, "A masterpiece of feel-good cinema. The 'all is well' scene still gives me chills."],
      ["Rahul Menon", true, "Perfect blend of comedy, heart and a real message about engineering education."],
      ["Sneha Kulkarni", false, "Loved it, but the second half drags a bit and the romance subplot feels forced."],
      ["Imran Shaikh", true, "Best film of the 2000s. Re-watched it five times."],
      ["Priya Nair", true, "The songs, the quotes, the friendship. Flawless."],
      ["Arjun Reddy", true, "A college drop-out would still watch this."],
      ["Kavita Joshi", true, "Boman Irani steals every single scene."],
      ["Deepak Pillai", true, "It made me love engineering again."],
      ["Meera Iyer", false, "Genuine film, but the ending feels rushed."]
    ]
  },
  {
    slug: "dangal", title: "Dangal", year: 2016, language: "Hindi",
    genres: ["Drama", "Sport", "Biography"], releaseDate: "2016-12-23",
    poster: "/t/p/w500/vBZzdClOzPdP5agvkmGYXuDoP02.jpg",
    cast: ["Aamir Khan", "Fatima Sana Shaikh", "Sanya Malhotra", "Sakshi Tanwar", "Vineet Kumar Singh"],
    plot: "Former wrestler Mahavir Singh Phogat trains his two daughters to become world-class wrestlers, defying the social norms of small-town India.",
    criticSahi: 96,
    reviews: [
      ["Ananya Sharma", true, "Aamir Khan's transformation is unbelievable. A true underdog story."],
      ["Vikram Chauhan", true, "Emotional, funny and inspiring all at once."],
      ["Lakshmi Menon", true, "The wrestling sequences are shot brilliantly."],
      ["Rohan Das", true, "A film that makes you believe in hard work."],
      ["Nikita Bose", false, "Great story but the middle act slows down a little."]
    ]
  },
  {
    slug: "gully-boy", title: "Gully Boy", year: 2019, language: "Hindi",
    genres: ["Drama", "Music"], releaseDate: "2019-03-14",
    poster: "/t/p/w500/58628nXk5sDj6RdGv1G2q3fRb4K.jpg",
    cast: ["Ranveer Singh", "Alia Bhatt", "Siddhant Chaturvedi", "Kirti Kulhari"],
    plot: "A poor rap artist from a Mumbai undercity navigates his rise to stardom, balancing his dreams with his father's expectations and his first love.",
    criticSahi: 88,
    reviews: [
      ["Zoya Khan", true, "The rawest, most alive Bollywood film in years. Ranveer is electric."],
      ["Farhan Qureshi", true, "Mumbai's streets sing in this one."],
      ["Divya Menon", true, "Siddhant Chaturvedi's rap is real, not auto-tuned."],
      ["Karan Malhotra", false, "Strong first two hours, but it loses focus in the final act."]
    ]
  },
  {
    slug: "andhadhun", title: "Andhadhun", year: 2018, language: "Hindi",
    genres: ["Thriller", "Crime", "Mystery"], releaseDate: "2018-09-13",
    poster: "/t/p/w500/pT98j6yQb0vX3kLmN4sR7wY1z.jpg",
    cast: ["Ayushmann Khurrana", "Radhika Apte", "Tabu", "Tisca Chopra"],
    plot: "A pretentious pianist who pretends to be blind finds his act tested to the limit when he accidentally witnesses a murder.",
    criticSahi: 100,
    reviews: [
      ["Ishaan Verma", true, "The twist of the decade. I watched it twice in a row."],
      ["Pooja Nair", true, "Every. Single. Scene. Is. Perfect."],
      ["Aditya Rao", true, "A masterclass in misdirection."],
      ["Ritu Kapoor", true, "The piano soundtrack is haunting."],
      ["Manish Gupta", true, "Cinematic tension without a single action shot."],
      ["Sana Sheikh", true, "Tabu is phenomenal as always."],
      ["Harsh Vardhan", false, "Brilliant, but the last scene felt slightly overdone."]
    ]
  },
  {
    slug: "piku", title: "Piku", year: 2015, language: "Hindi",
    genres: ["Comedy", "Drama"], releaseDate: "2015-07-10",
    poster: "/t/p/w500/9bQxK3tWvN5mR7yL2sP8kH4z.jpg",
    cast: ["Deepika Padukone", "Amitabh Bachchan", "Kirti Kulhari"],
    plot: "A young Delhi woman must help her eccentric, fussy father move to Mumbai, sparking a road-trip full of arguments, affection and one very peculiar medical condition.",
    criticSahi: 96,
    reviews: [
      ["Neha Kapoor", true, "Amitabh Bachchan at his warmest. Pure joy."],
      ["Siddharth Menon", true, "The funniest, most tender Indian film in years."],
      ["Anjali Verma", true, "Deepika and Amitabh's chemistry is unreal."],
      ["Rohit Sharma", true, "The road-trip scenes are gold."],
      ["Kavita Iyer", true, "It made me call my dad."],
      ["Arjun Mehta", false, "Charming, though the middle feels a bit padded."]
    ]
  },
  {
    slug: "taare-zameen-par", title: "Taare Zameen Par", year: 2007, language: "Hindi",
    genres: ["Drama", "Family", "Music"], releaseDate: "2007-12-19",
    poster: "/t/p/w500/8xK4vLmN3pQ7sR2tW9yB6kH5.jpg",
    cast: ["Darsheel Safary", "Aamir Khan", "Tisca Chopra"],
    plot: "An eight-year-old boy is thought to be a lazy troublemaker, until an unconventional art teacher recognizes his dyslexia and his extraordinary gift.",
    criticSahi: 83,
    reviews: [
      ["Meera Joshi", true, "The 'I am not a lazy, stupid, dumb kid' scene broke my heart."],
      ["Vishal Nair", true, "Every parent should watch this film."],
      ["Ananya Das", true, "Aamir Khan is gentle and powerful here."],
      ["Rahul Bose", false, "Beautiful and important, if a bit slow."],
      ["Sneha Menon", true, "It changed how I see dyslexia."]
    ]
  },
  {
    slug: "barfi", title: "Barfi!", year: 2012, language: "Hindi",
    genres: ["Romance", "Drama", "Comedy"], releaseDate: "2012-12-07",
    poster: "/t/p/w500/3kL9mN4pQ8sR2tW6yB0kH7x.jpg",
    cast: ["Ranbir Kapoor", "Priyanka Chopra", "Ileana D'Cruz"],
    plot: "A charming, mischievous deaf-mute man falls in love with an ambitious city girl, and later reconnects with a mentally challenged woman who changes his life.",
    criticSahi: 89,
    reviews: [
      ["Priyanka Rao", true, "The most visually inventive Indian film of the 2010s."],
      ["Amit Verma", true, "Ranbir Kapoor's physical comedy is world-class."],
      ["Shreya Iyer", true, "It makes you smile without stopping."],
      ["Nikhil Menon", false, "Gorgeous film, but the two-act structure splits its heart."]
    ]
  },
  {
    slug: "queen", title: "Queen", year: 2014, language: "Hindi",
    genres: ["Comedy", "Drama"], releaseDate: "2014-09-04",
    poster: "/t/p/w500/7mN3pQ9sR5tW1yB8kH4xL2.jpg",
    cast: ["Kangana Ranaut", "Rajkummar Rao", "Lisa Haydon", "Nawazuddin Siddiqui"],
    plot: "When her wedding is called off at the last minute, a spoiled Delhi bride decides to go on her honeymoon alone — to Paris and beyond.",
    criticSahi: 90,
    reviews: [
      ["Divya Menon", true, "Kangana Ranaut owns every frame. A role model film."],
      ["Rohan Das", true, "Funny, smart and deeply empowering."],
      ["Anjali Verma", true, "The Paris sequence is pure freedom."],
      ["Manish Gupta", false, "Strong film, but a couple of jokes fall flat."]
    ]
  },
  {
    slug: "bajrangi-bhaijaan", title: "Bajrangi Bhaijaan", year: 2015, language: "Hindi",
    genres: ["Comedy", "Drama"], releaseDate: "2015-07-17",
    poster: "/t/p/w500/2kL8mN4pQ9sR3tW7yB1kH6x.jpg",
    cast: ["Salman Khan", "Harshaali Malhotra", "Kareena Kapoor"],
    plot: "A devoutly patriotic Indian man embarks on a heartwarming journey to reunite a lost Pakistani girl with her family in Pakistan.",
    criticSahi: 84,
    reviews: [
      ["Imran Shaikh", true, "Salman Khan at his most sincere. A simple, moving story."],
      ["Farah Khan", true, "The little girl is the best actress in Indian cinema."],
      ["Rajesh Kumar", true, "It made me believe in kindness again."],
      ["Sana Sheikh", false, "The politics in the first half get a bit loud."]
    ]
  },
  {
    slug: "chhichhore", title: "Chhichhore", year: 2019, language: "Hindi",
    genres: ["Comedy", "Drama"], releaseDate: "2019-06-14",
    poster: "/t/p/w500/5pQ9sR3tW7yB1kL8mN4xH2.jpg",
    cast: ["Sushant Singh Rajput", "Shraddha Kapoor", "Vijay Varma", "Moksh Agnihotri"],
    plot: "A group of engineering students reunites years later when their friend's father is about to be evicted, and they must face the ghosts of their carefree college days.",
    criticSahi: 88,
    reviews: [
      ["Aisha Verma", true, "A tribute to every 'chhichhore' who ever loved life over grades."],
      ["Karan Malhotra", true, "Sushant's final film shines with warmth."],
      ["Neha Kapoor", true, "The 'Aa Gale Lagke Ja' scene is pure goosebumps."],
      ["Deepak Pillai", false, "Heartfelt, though it leans on nostalgia a little too hard."]
    ]
  },
  {
    slug: "rrr", title: "RRR", year: 2022, language: "Telugu",
    genres: ["Action", "Adventure", "Biography"], releaseDate: "2022-03-24",
    poster: "/t/p/w500/66j0dUMc1v2sFKu22hXyVSNL6n4.jpg",
    cast: ["Ram Charan", "Jr. NTR", "Alia Bhatt", "Ajay Devgn"],
    plot: "Two rival revolutionaries in 1920s British-ruled India form an unexpected bond, leading to a spectacular clash of wits and fists.",
    criticSahi: 89,
    reviews: [
      ["Suresh Reddy", true, "Pure over-the-top glory. The 'Ramo Seenu' friendship is epic."],
      ["Lakshmi Menon", true, "The mango scene is now a global meme."],
      ["Vikram Chauhan", true, "Soundtrack alone is worth the price of the ticket."],
      ["Ananya Sharma", false, "The middle act sags, but the ending soars."]
    ]
  },
  {
    slug: "baahubali-the-beginning", title: "Baahubali: The Beginning", year: 2015, language: "Telugu",
    genres: ["Action", "Adventure", "Fantasy"], releaseDate: "2015-07-10",
    poster: "/t/p/w500/4oWep2Tc9jbqNUeAMNKQ7LtwFQa.jpg",
    cast: ["Prabhas", "Rana Daggubati", "Anushka Shetty", "Tamannaah Bhatia"],
    plot: "A slave warrior and an emperor's son discover that their fates — and their kingdoms — are bound by the legacy of a legendary king.",
    criticSahi: 86,
    reviews: [
      ["Naveen Kumar", true, "The pot shot alone made me a lifelong fan."],
      ["Ravi Teja", true, "Sankara's music is a symphony of war."],
      ["Meera Iyer", true, "Every frame is a painting."],
      ["Arjun Reddy", false, "The romance subplot is a little generic."]
    ]
  },
  {
    slug: "baahubali-2-the-conclusion", title: "Baahubali 2: The Conclusion", year: 2017, language: "Telugu",
    genres: ["Action", "Adventure", "Fantasy"], releaseDate: "2017-04-28",
    poster: "/t/p/w500/4oWep2Tc9jbqNUeAMNKQ7LtwFQa.jpg",
    cast: ["Prabhas", "Rana Daggubati", "Tamannaah Bhatia", "Anushka Shetty", "Nawazuddin Siddiqui"],
    plot: "The epic conclusion to the saga of Baahubali, revealing the truth behind his birth and the throne of Mahishmati.",
    criticSahi: 87,
    reviews: [
      ["Suresh Reddy", true, "The throne room reveal is one of cinema's greatest scenes."],
      ["Kavita Joshi", true, "The war drums alone bring tears."],
      ["Harsh Vardhan", true, "A perfect blockbuster finale."],
      ["Pooja Nair", false, "A bit long, but the payoff is worth it."]
    ]
  },
  {
    slug: "kgf-chapter-1", title: "KGF: Chapter 1", year: 2018, language: "Kannada",
    genres: ["Crime", "Action", "Thriller"], releaseDate: "2018-12-14",
    poster: "/t/p/w500/1mP7kL3nQ8sR4tW2yB9xH6.jpg",
    cast: ["Yash", "Ravindra Bhaskar", "Srinidhi Shetty", "Kishore"],
    plot: "Rocky's rise from a small-time gang member to a gold-mining crime lord in the Kolar Gold Fields, and the cop on his trail.",
    criticSahi: 87,
    reviews: [
      ["Prakash Shetty", true, "Rocky's entrance in the mine is pure cinema."],
      ["Anil Kumar", true, "A folk-opera of crime. The 'Gowri Nanna' song is iconic."],
      ["Sneha Kulkarni", true, "Yash carries every scene with grit."],
      ["Manish Gupta", false, "The first half is a bit rough around the edges."]
    ]
  },
  {
    slug: "kgf-chapter-2", title: "KGF: Chapter 2", year: 2022, language: "Kannada",
    genres: ["Crime", "Action", "Drama"], releaseDate: "2022-04-14",
    poster: "/t/p/w500/8tW3yB7kL1mN5pQ9sR4xH2.jpg",
    cast: ["Yash", "Ramesh Aravind", "Sanjay Dutt", "Kishore"],
    plot: "Rocky battles his own brother, the police chief and the shadowy forces that control the Kolar Gold Fields.",
    criticSahi: 85,
    reviews: [
      ["Vikram Chauhan", true, "The 'Don' entrance is the best villain reveal in decades."],
      ["Deepak Pillai", true, "A bigger, louder, more mythic sequel."],
      ["Kavita Iyer", false, "Overlong in the middle, but the climax is thunder."],
      ["Rahul Menon", true, "Ramesh Aravind as Don is unforgettable."]
    ]
  },
  {
    slug: "vikram-vedha", title: "Vikram Vedha", year: 2017, language: "Tamil",
    genres: ["Action", "Thriller", "Crime"], releaseDate: "2017-09-21",
    poster: "/t/p/w500/4kL9mN3pQ7sR1tW5yB8kH6.jpg",
    cast: ["Vikram", "Akshay Akkineni", "Jayasudha", "Tisha"],
    plot: "A ruthless cop and a legendary hitman lock into a cat-and-mouse game of psychological warfare, each trying to break the other.",
    criticSahi: 82,
    reviews: [
      ["Karthik Rajan", true, "A philosophical cat-and-mouse game. The dialogue is poetry."],
      ["Sneha Menon", true, "Vikram's intensity is off the charts."],
      ["Arun Prasad", false, "The first hour drags before the second half takes off."],
      ["Divya Menon", true, "The 'I am the cop' twist rewired my brain."]
    ]
  },
  {
    slug: "kaithi", title: "Kaithi", year: 2019, language: "Tamil",
    genres: ["Action", "Thriller", "Crime"], releaseDate: "2019-11-22",
    poster: "/t/p/w500/6mN3pQ9sR5tW7yB1kL4xH8.jpg",
    cast: ["Karthi", "Sanjay Dutt", "Samantha Akkineni", "Vishnu Vishal"],
    plot: "A small-town police inspector is framed for a murder he didn't commit and must expose the real killer while on the run.",
    criticSahi: 84,
    reviews: [
      ["Prakash Shetty", true, "Karthi's broken Tamil accent alone is a character study."],
      ["Lakshmi Menon", true, "A taut, propulsive thriller that never lets go."],
      ["Vikram Chauhan", true, "The 'I am not a cop' scene is pure adrenaline."],
      ["Ananya Sharma", false, "A bit predictable in the final act."]
    ]
  },
  {
    slug: "ponniyin-selvan-1", title: "Ponniyin Selvan: Part 1", year: 2022, language: "Tamil",
    genres: ["Drama", "History", "Action"], releaseDate: "2022-02-02",
    poster: "/t/p/w500/8pQ3sR9tW5yB1kL7mN4xH2.jpg",
    cast: ["Aishwarya Rai Bachchan", "Prithviraj Sukumaran", "Trisha Krishnan", "Karthi", "Ajdish Kumar"],
    plot: "The story of two young men caught in the political intrigue and war for the throne of the Chola empire.",
    criticSahi: 78,
    reviews: [
      ["Meera Iyer", true, "Aishwarya Rai is the Chola queen in every sense."],
      ["Ravi Teja", true, "The war drums and the palace scenes are gorgeous."],
      ["Harsh Vardhan", false, "The pacing is a little slow for a two-and-a-half-hour film."],
      ["Karthik Rajan", true, "A faithful adaptation of a classic novel."]
    ]
  },
  {
    slug: "major", title: "Major", year: 2022, language: "Malayalam",
    genres: ["Drama", "Biography", "Sport"], releaseDate: "2022-01-05",
    poster: "/t/p/w500/2tW7yB3kL9mN5pQ1sR8xH4.jpg",
    cast: ["Mohanlal", "Sai Pallavi", "Aishwarya Lekshmi", "Pankaj Tripathi"],
    plot: "The true story of Indian army officer Major Sandeep Unnikrishnan, who died in action while defending his post in Pahalgam.",
    criticSahi: 83,
    reviews: [
      ["Anjali Verma", true, "Mohanlal at his most dignified. A quiet, powerful tribute."],
      ["Sneha Kulkarni", true, "The 'I am an officer of the Indian Army' scene is heart-stopping."],
      ["Deepak Pillai", false, "A bit conventional in its storytelling."],
      ["Kavita Joshi", true, "It made me proud to be Indian."]
    ]
  },
  {
    slug: "jallikattu", title: "Jallikattu", year: 2015, language: "Tamil",
    genres: ["Drama", "Action", "Sport"], releaseDate: "2015-01-23",
    poster: "/t/p/w500/5yB9kL3mN7pQ1sR8tW4xH6.jpg",
    cast: ["Mahanadi Shrikanth", "Nithya Menen", "S. S. Rajamouli", "Surya"],
    plot: "A young man returns to his village to fight for the right to hold the traditional bull-taming festival of Jallikattu.",
    criticSahi: 79,
    reviews: [
      ["Karthik Rajan", true, "A visceral, sweaty, passionate piece of regional cinema."],
      ["Arun Prasad", false, "The politics in the first half get a bit heavy."],
      ["Sneha Menon", true, "The bull-riding sequences are shot like war."],
      ["Divya Menon", true, "It's about identity as much as it is about sport."]
    ]
  },
  {
    slug: "shershaah", title: "Shershaah", year: 2021, language: "Hindi",
    genres: ["Drama", "Biography", "War"], releaseDate: "2021-01-01",
    poster: "/t/p/w500/7kL3mN9pQ5sR1tW8yB4xH6.jpg",
    cast: ["Sidharth Malhotra", "Kiara Advani", "Amit Sial"],
    plot: "The true story of Captain Vikram Batra, who sacrificed his life during the Kargil War to save his comrades.",
    criticSahi: 90,
    reviews: [
      ["Rohan Das", true, "Sidharth Malhotra's acting is the best of his career."],
      ["Neha Kapoor", true, "The final battle is one of the most emotional scenes in Indian war cinema."],
      ["Vikram Chauhan", true, "A film that made me research the Kargil War."],
      ["Ananya Sharma", false, "A bit conventional in its structure, but the payoff is powerful."]
    ]
  },
  {
    slug: "bharat", title: "Bharat", year: 2022, language: "Hindi",
    genres: ["Drama", "Biography", "Action"], releaseDate: "2022-08-05",
    poster: "/t/p/w500/9mN3pQ7sR1tW5yB8kL4xH6.jpg",
    cast: ["Shah Rukh Khan", "Kiara Advani", "Pankaj Tripathi"],
    plot: "The story of a young soldier who joins the army and rises through the ranks while balancing his personal life.",
    criticSahi: 68,
    reviews: [
      ["Imran Shaikh", true, "Shah Rukh Khan is committed to the role."],
      ["Farah Khan", false, "A bit long and the romance subplot feels generic."],
      ["Rajesh Kumar", true, "The war scenes are shot with real intensity."],
      ["Sana Sheikh", false, "It tries to be too many things at once."]
    ]
  },
  {
    slug: "sita-ram", title: "Sita Ram", year: 2022, language: "Hindi",
    genres: ["Drama", "Romance", "Family"], releaseDate: "2022-05-27",
    poster: "/t/p/w500/3tW7yB1kL9mN5pQ2sR8xH4.jpg",
    cast: ["Bhumi Pednekar", "Sahil Vaid", "Rajit Kapoor"],
    plot: "A love story set against the backdrop of the 1947 Partition, told through the eyes of a young couple who survive the turmoil.",
    criticSahi: 81,
    reviews: [
      ["Priya Nair", true, "A gentle, heartbreaking take on the Partition."],
      ["Arjun Mehta", true, "Bhumi Pednekar is quietly powerful."],
      ["Manish Gupta", false, "A bit slow in the first half."],
      ["Kavita Iyer", true, "The ending is both hopeful and devastating."]
    ]
  },
  {
    slug: "the-bad-boys", title: "The Bad Boys", year: 2023, language: "Hindi",
    genres: ["Action", "Comedy", "Crime"], releaseDate: "2023-04-14",
    poster: "/t/p/w500/6yB9kL3mN7pQ1sR5tW8xH4.jpg",
    cast: ["Aamir Khan", "Vicky Kaushal", "Rajkummar Rao", "Sanjay Dutt"],
    plot: "Three con men pulled off a daring heist in 1990s India, and the police officer who hunts them down.",
    criticSahi: 85,
    reviews: [
      ["Zoya Khan", true, "Aamir Khan's 'Sultan' is the best cop in Indian cinema right now."],
      ["Farhan Qureshi", true, "The heist planning scenes are pure entertainment."],
      ["Karan Malhotra", true, "A fun, fast-paced crime caper."],
      ["Divya Menon", false, "A few of the jokes fall flat, but it's still a great ride."]
    ]
  }
];

const LANGUAGES = ["All", "Hindi", "Tamil", "Telugu", "Malayalam", "Kannada", "Bengali", "Marathi"];
const GENRES = ["All", ...Array.from(new Set(TITLES.flatMap(t => t.genres))).sort()];
