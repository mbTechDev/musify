function musicFilterAndSingerDiv(item) {
  fetchFunction(item.category);
  searchBar.value = item.category;

  if (window.innerWidth <= 1070) {
    sideBar.classList.add("sideActive");
  } else {
    sideBar.classList.remove("sideActive");
  }
}

// ===== MUSIC FILTER =====
let musicFilter = [
  { category: "Musify Custom Collection", icon: "./img/edit.gif" },
  {
    category: `Love Mashup ${new Date().getFullYear()}`,
    icon: "./img/in-love.gif",
  },
  { category: "Rap Songs", icon: "./img/hipHop.gif" },
  { category: "Lo-Fi", icon: "./img/relaxed.gif" },
  { category: "New Tranding Songs", icon: "./img/crown.gif" },
  {
    category: `Heartbreak Mashup ${new Date().getFullYear()}`,
    icon: "./img/broken-heart.gif",
  },
];

musicFilter.forEach((item) => {
  let musicFilterLi = document.createElement("li");
  musicFilterLi.innerHTML = `
    <div class="text-center fle justify-center items-center"> 
      <img class="w-[50px] mx-auto mb-4" src=${item.icon} alt="" />
      <h4 class="text-xs">${item.category}</h4>
    </div>`;
  musicFilterLi.className = "musicFilterLi";
  musicFilterUl.appendChild(musicFilterLi);

  musicFilterLi.onclick = function () {
    if (item.category === "Musify Custom Collection") {
      window.location.reload();
    } else {
      isClicked = true;
      initialSetup(
        "#262626",
        "#fff",
        "#fff",
        "#000",
        `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
      );
      musicFilterAndSingerDiv(item);
    }
  };
});

// ===== SINGER ARRAY =====
let singerArray = [
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSTtIUfRpLxw64GItX0L_pDamelqxEdZaSGxJG_KGLgGsj3e68",
    singer: "Arijit Singh",
    category: "Best Songs of Arijit Singh",
  },
  {
    img: "https://encrypted-tbn3.gstatic.com/images?q=tbn:ANd9GcTbY0IOte619L7InmLY6LF3m5k5-zHzvlVfWhHZk7s0hNHEQNPv",
    singer: "Tahsan Khan",
    category: "Best Songs of Tahsan Khan",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUzzxJgVoqIb6UslF7LCqoa1HaVCgl37NNDGGx730wXQMY2nXV",
    singer: "Tanvir Evan",
    category: "Best Songs of Tanvir Evan",
  },
  {
    img: "https://yt3.googleusercontent.com/XthcxR-kx7i1klhmf93n9mJvVpml6DRL_75iBcfghsaW99V8hTMAS0KIxijBFIE_aCWWZSfMug=s900-c-k-c0x00ffffff-no-rj",
    singer: "Habib Wahid",
    category: "Best Songs of Habib Wahid",
  },
  {
    img: "https://assets.thenodmag.com/website-assets/anuvjain_insta_308098cbbf.jpg",
    singer: "Anuv Jain",
    category: "Best Songs of Anuv Jain",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxsbI54ktokVplA0TyHavrhVOeXMXD7uihCH-ABRGX8C7yHGy-",
    singer: "Momina",
    category: "Best Songs of Momina Mustehsan",
  },
  {
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRrR0tOgcC-2yD4721O2A8POz10rXdvc6GiMj_RJuKL6TkpWk8vkTGpk-oja5ohACfA7I0&usqp=CAU",
    singer: "Pritom Hasan",
    category: "Best Songs of Pritom Hasan",
  },
  {
    img: "https://a10.gaanacdn.com/gn_img/artists/Rz4W87v3xD/Rz4W8ppWxD/size_m_1716893509.webp",
    singer: "Neha Kakkar",
    category: "Best Songs of Neha Kakkar",
  },
  {
    img: "https://a10.gaanacdn.com/gn_img/artists/w4MKPDOKoj/4MKPgoQgbo/size_m_1742211226.webp",
    singer: "Honey Singh",
    category: "Best Songs of Honey Singh",
  },
  {
    img: "https://static.spotboye.com/uploads/baadshah-new-song-let-it-go_48da6a7a5d9fe2ce2102ecd05c1c354b_thumbnail.jpg",
    singer: "Badshah",
    category: "Best Songs of Badshah",
  },
  {
    img: "https://encrypted-tbn1.gstatic.com/images?q=tbn:ANd9GcQClj_RuRBYu21vzHpq9-3dX67QMmrUkYz2XV7kPC4r6CPqThtn",
    singer: "Shreya Ghoshal",
    category: "Best Songs of Shreya Ghoshal",
  },
  {
    img: "https://www.allaboutmusic.in/wp-content/uploads/2026/08/Aditya-Rikhari.png",
    singer: "Aditya Rikhari",
    category: "Best Songs of Aditya Rikhari",
  },
];

singerArray.sort(() => Math.random() - 0.5);

singerArray.forEach((item) => {
  let singerDiv = document.createElement("div");
  singerDiv.innerHTML = `
    <div class="owlImgContainer w-[75px] rounded-lg overflow=hidden mr-[12px]">
      <img class="rounded-lg" src=${item.img} alt="">
    </div>
    <h4 class="singerName text-shadow-lg text-shadow-gray-300">${item.singer}</h4>`;
  singerDiv.className = "item";
  owlDiv.appendChild(singerDiv);

  singerDiv.onclick = function () {
    isClicked = true;
    initialSetup(
      "#262626",
      "#fff",
      "#fff",
      "#000",
      `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
    );
    musicFilterAndSingerDiv(item);
  };
});

// *************************************

let originalVideos = [
  {
    title:
      "Long Distance Love | Coke Studio Bangla | Season 3 | Ankan X Afrin | Shuvendu",
    channelTitle: "Coke Studio Bangla",
    description:
      "In a world where voices cross oceans in seconds and connection is only a click away...",
    publishedAt: "2025-09-10T14:30:48Z",
    thumbnail: "https://i.ytimg.com/vi/sqJ2QhjBQaw/mqdefault.jpg",
    videoId: "sqJ2QhjBQaw",
  },
  {
    title:
      "Jannat | Ezu | Manpreet Toor | Harshdeep Kaur | Kirat Gill | Official Video | Latest Punjabi Songs",
    channelTitle: "Organised Rhyme",
    description:
      "Official Music Video for Jannat by Ezu & Harshdeep Kaur Listen: https://smarturl.it/Listen.Jannat Instagram Reel ...",
    publishedAt: "7/8/2021",
    thumbnail: "https://i.ytimg.com/vi/yf5-LPhepfg/mqdefault.jpg",
    videoId: "yf5-LPhepfg",
  },

  {
    title: "Pal Pal Lyrics - Afusic prod. by AliSoomroMusic",
    channelTitle: "Vibe Bird",
    description:
      "Pal Pal Lyrics - Afusic prod. by AliSoomroMusic Credits: Song name: Pal Pal Album: Pal Pal Singer: Afusic Lyrics: Afusic Music: ...",
    publishedAt: "4/1/2025",
    thumbnail: "https://i.ytimg.com/vi/HdZK0uJyfqM/mqdefault.jpg",
    videoId: "HdZK0uJyfqM",
  },
  {
    title: "Duur Ve (Lyrics) | Arshman Naeem x Zoha Waseem",
    channelTitle: "Lyric's Magic",
    description:
      'Presenting the lyrics video of "Duur Ve" by Zoha Waseem & Arshman Naeem. Let the soulful vocals and heartfelt lyrics take you ...',
    publishedAt: "7/12/2026",
    thumbnail: "https://i.ytimg.com/vi/f710gVkTBY0/mqdefault.jpg",
    videoId: "f710gVkTBY0",
  },
  {
    title:
      "Sirf Tum (Lyrical) - Darshan Raval | Youngveer | Mir Desai | The Everafter",
    channelTitle: "DarshanRavalDZ",
    description:
      "Chapter 2 of The Everafter — a journey through heartbreak, painful longing, and the feeling of losing a part of yourself when you ...",
    publishedAt: "10/23/2026",
    thumbnail: "https://i.ytimg.com/vi/MFaIg8wOYhs/mqdefault.jpg",
    videoId: "MFaIg8wOYhs",
  },
  {
    title:
      "Mere Mehboob | Vicky Vidya Ka Woh Wala Video | Rajkummar | Triptii Dimri |Sachin-Jigar,Shilpa,Sachet",
    channelTitle: "T-Series",
    description:
      'Turn up the heat with the sensational song "Mere Mehboob" from the film "Vicky Vidya Ka Woh Wala Video". Starring the Dynamic ...',
    publishedAt: "9/23/2024",
    thumbnail: "https://i.ytimg.com/vi/UdsO4SM4wKI/mqdefault.jpg",
    videoId: "UdsO4SM4wKI",
  },

  {
    title: "@XeferRahman x Muza - Jhumka (Official Music Video)",
    channelTitle: "MUZA",
    description:
      "Stream Jhumka!!! https://open.spotify.com/track/2R8e7lqNmsrHJQ7GaDH2SB?si=12a3e147cce24df6 Perfomed By - Xefer ...",
    publishedAt: "1/27/2023",
    thumbnail: "https://i.ytimg.com/vi/LolUVl3nSu4/mqdefault.jpg",
    videoId: "LolUVl3nSu4",
  },
  {
    title:
      "Chuye Dekho Amay (ছুঁয়ে দেখো আমায়) । Tanveer Evan | Official Music Video",
    channelTitle: "Tanveer Evan.",
    description:
      "Chuye Dekho Amay (ছুঁয়ে দেখো আমায়) - Tanveer Evan | Official Music Video. Sometimes, love doesn't always ...",
    publishedAt: "11/29/2024",
    thumbnail: "https://i.ytimg.com/vi/e2mUj9rGSmQ/mqdefault.jpg",
    videoId: "e2mUj9rGSmQ",
  },
  {
    title:
      "Aarzu (Video) - Asim Azhar, Noor, Khan & MADHURXO | Tera Sharmana Meri Jaan Kabhi | Love Song",
    channelTitle: "iPop Superhits",
    description:
      "Lose yourself in the soothing melodies of Aarzu (with Asim Azhar), a beautiful romantic track that captures the emotions of love, ...",
    publishedAt: "6/11/2026",
    thumbnail: "https://i.ytimg.com/vi/Sfc3D_oZSew/mqdefault.jpg",
    videoId: "Sfc3D_oZSew",
  },

  {
    title: "Srotoshinni | ENCORE | Lyrics | স্রোতস্বিনী",
    channelTitle: "ENCORE",
    description: "Serene and captivating Bengali lyrics.",
    publishedAt: "2024-04-15",
    thumbnail: "https://i.ytimg.com/vi/F0_jwKzCDC0/mqdefault.jpg",
    videoId: "F0_jwKzCDC0",
  },
  {
    title:
      "Patar Bashori | Coke Studio Bangla | Season 4 | Ishaan x Sunidhi | Adit Rahman",
    channelTitle: "Coke Studio Bangla",
    description:
      "Melodies travel farther than words ever can. Though they fade with time, their echoes remain. Panam Nagar is one such echo, ...",
    publishedAt: "2026-07-25",
    thumbnail: "https://i.ytimg.com/vi/YxJjFjP0crs/mqdefault.jpg",
    videoId: "YxJjFjP0crs",
  },

  {
    title:
      "Sawari si surat jo tanne tadpaye re thumak thumak matke (Lyrics) Udi Udi - Aneesh Poojari, Sarkar",
    channelTitle: "Good Vibes",
    description:
      "Good Vibes – Your go-to channel for uplifting and positive music! Enjoy lyric videos of feel-good songs across genres that spread ...",
    publishedAt: "2026-06-04",
    thumbnail: "https://i.ytimg.com/vi/45Xxav1jaJ0/mqdefault.jpg",
    videoId: "45Xxav1jaJ0",
  },

  {
    title: "MILLIONAIRE SONG",
    channelTitle: "T-Series",
    description: "Yo Yo Honey Singh full video song.",
    publishedAt: "2024-08-26T05:30:08Z",
    thumbnail: "https://i.ytimg.com/vi/XO8wew38VM8/mqdefault.jpg",
    videoId: "XO8wew38VM8",
  },
  {
    title: "Shaky",
    channelTitle: "Sanju Rathod SR",
    description: "Marathi pop anthem.",
    publishedAt: "2025-04-22T09:21:13Z",
    thumbnail: "https://i.ytimg.com/vi/sUf2PtEZris/mqdefault.jpg",
    videoId: "sUf2PtEZris",
  },
  {
    title: "Chuttamalle",
    channelTitle: "T-Series Telugu",
    description: "Devara movie song.",
    publishedAt: "2024-08-05T11:34:12Z",
    thumbnail: "https://i.ytimg.com/vi/5vsOv_bcnhs/mqdefault.jpg",
    videoId: "5vsOv_bcnhs",
  },
  {
    title: "BESOS - Shreya Ghoshal",
    channelTitle: "Shreya Ghoshal",
    description: "Lyrical video.",
    publishedAt: "2025-05-18",
    thumbnail: "https://i.ytimg.com/vi/RWIRKf-Z_qM/mqdefault.jpg",
    videoId: "RWIRKf-Z_qM",
  },
  {
    title: "Aasa Kooda",
    channelTitle: "Think Music India",
    description: "Lyrics video.",
    publishedAt: "2025-06-10T05:33:49Z",
    thumbnail: "https://i.ytimg.com/vi/a3Ue-LN5B9U/mqdefault.jpg",
    videoId: "a3Ue-LN5B9U",
  },

  {
    title: "PHURR Official Song",
    channelTitle: "Ishtar Music",
    description: "Party anthem of 2025.",
    publishedAt: "2025-11-14T05:30:06Z",
    thumbnail: "https://i.ytimg.com/vi/TzqIEE8bEdU/mqdefault.jpg",
    videoId: "TzqIEE8bEdU",
  },
  {
    title: "Aaj Ki Raat Lyrics - Stree 2",
    channelTitle: "Vibe Bird",
    description: "Lyrics video.",
    publishedAt: "2024-07-25T13:10:25Z",
    thumbnail: "https://i.ytimg.com/vi/G-FjwlwvK24/mqdefault.jpg",
    videoId: "G-FjwlwvK24",
  },
  {
    title: "MITRAZ - Muskurahat | Lyrical Video | Unied Studios",
    channelTitle: "Unied Studios",
    description:
      "MITRAZ - Muskurahat | Lyrical Video | Unied Studios Hit the to join the notification squad! Lets get this video to 100 likes !",
    publishedAt: "2022-06-28T08:24:24Z",
    thumbnail: "https://i.ytimg.com/vi/G068mtnQeyw/mqdefault.jpg",
    videoId: "G068mtnQeyw",
  },

  {
    title: "Samjho Na",
    channelTitle: "Aditya Rikhari",
    description: "Indie Hindi song.",
    publishedAt: "2022-02-15",
    thumbnail: "https://i.ytimg.com/vi/JnsdxAZel-Y/mqdefault.jpg",
    videoId: "JnsdxAZel-Y",
  },

  {
    title: "Bayaan | Sherazam - Safar",
    channelTitle: "Bayaan",
    description:
      "Composed by Bayaan and Sherazam Lyrics: Asfar Hussain Music Produced by Farhan Zameer Label: Sony Music Middle East ...",
    publishedAt: "4/10/2024",
    thumbnail: "https://i.ytimg.com/vi/09Urt8CSQAA/mqdefault.jpg",
    videoId: "09Urt8CSQAA",
  },
  {
    title: "Dobara Nahi (Song): Faheem Abdullah | Duha Shah | Bhushan Kumar",
    channelTitle: "T-Series",
    description:
      "Presenting Dobara Nahi (Song) in the soulful voice of Faheem Abdullah & Duha Shah. Gulshan Kumar & T-Series Present ...",
    publishedAt: "27/11/2026",
    thumbnail: "https://i.ytimg.com/vi/H_fLgFH5i7U/mqdefault.jpg",
    videoId: "H_fLgFH5i7U",
  },
  {
    title:
      "Ishq Samajh Paaye (Official Video): @adityarikhari | Between Distances | Bhushan Kumar",
    channelTitle: "T-Series",
    description:
      "Presenting the Official Music Video of Ishq Samajh Paye by Aditya Rikhari from the album Between Distances. Gulshan Kumar ...",
    publishedAt: "16/9/2026",
    thumbnail: "https://i.ytimg.com/vi/am3QWc8A4xI/mqdefault.jpg",
    videoId: "am3QWc8A4xI",
  },
  {
    title: "JALEBI BABY - Jeson Derulo × Teshar ( Lyrics) @TesherMusic",
    channelTitle: "Lasha",
    description:
      "Jalebi Baby | Jason Derulo & Tesher | Lyrics Edit | Official Audio Vibes ✨ ✨ JALebi Baby — Jason Derulo & Tesher Turn ...",
    publishedAt: "30/8/2026",
    thumbnail: "https://i.ytimg.com/vi/-fs0BO1p7d8/mqdefault.jpg",
    videoId: "-fs0BO1p7d8",
  },
  {
    title: "qabool",
    channelTitle: "Balbir - Topic",
    description:
      "Provided to YouTube by DistroKid qabool · Balbir · Balbir qabool ℗ Balbir Released on: 2025-11-25 Auto-generated by YouTube.",
    publishedAt: "24/11/2025",
    thumbnail: "https://i.ytimg.com/vi/QsHJTwNBTKk/mqdefault.jpg",
    videoId: "QsHJTwNBTKk",
  },
  {
    title: "Navjot Ahuja - Khat (Official Lyrical Video)",
    channelTitle: "Navjot Ahuja",
    description:
      "Khat by Navjot Ahuja. For inquiries - navjotahuja.connect@gmail.com Instagram - https://www.instagram.com/navjot_ahuja/ ...",
    publishedAt: "27/12/2025",
    thumbnail: "https://i.ytimg.com/vi/l6E16JAk_Fs/mqdefault.jpg",
    videoId: "l6E16JAk_Fs",
  },
  {
    title:
      "AADAT (Official Video): YO YO HONEY SINGH | AP DHILLON | VAANI KAPOOR | 51 GLORIOUS DAYS | BHUSHAN K",
    channelTitle: "T-Series",
    description:
      "Presenting The Official Video Song “Aadat” From The Year's Biggest Musical Phenomenon - “51 Glorious Days”, by Yo Yo Honey ...",
    publishedAt: "2025-12-22T05:30:08Z",
    thumbnail: "https://i.ytimg.com/vi/lcw4TDMBjZA/mqdefault.jpg",
    videoId: "lcw4TDMBjZA",
  },
  {
    title:
      "Ehsaas (Video) Faheem Abdullah | Duha Shah | Vaibhav Pani | Muzammil Ibrahim | Vinali Bhatnagar",
    channelTitle: "Universal Music India",
    description:
      "Fresh off the chart-busting success of Ishq, Faheem Abdullah is back with yet another heartfelt melody - “Ehsaas”. Presenting the ...",
    publishedAt: "2025-04-16T05:30:04Z",
    thumbnail: "https://i.ytimg.com/vi/C3njz8sf4aM/mqdefault.jpg",
    videoId: "C3njz8sf4aM",
  },
  {
    title:
      "Majboor | Sheheryar Rehan x Zoha Waseem | Music Video 2025 | Aap ka he kehna banta",
    channelTitle: "Sheheryar Rehan",
    description:
      "Aap Ka Hee Kehna Banta, Keh Do Na Spotify - https://tinyurl.com/spotifymajboor বাংলাদেশের সকল ...",
    publishedAt: "2025-09-12T10:30:54Z",
    thumbnail: "https://i.ytimg.com/vi/zaFGQEIcetM/mqdefault.jpg",
    videoId: "zaFGQEIcetM",
  },

  {
    title: "Tanveer Evan - Door Na Jaa (दूर ना जा) | Official Music Video",
    channelTitle: "Tanveer Evan.",
    description:
      "Door Na Jaa” by Tanveer Evan is a heartfelt expression of love, heartbreak, and the stubborn ache of wanting someone back.",
    publishedAt: "11/13/2026",
    thumbnail: "https://i.ytimg.com/vi/AHF-EZocdSI/mqdefault.jpg",
    videoId: "AHF-EZocdSI",
  },
  {
    title: "Teri Hasi - Prankur Music (Official Music Audio)",
    channelTitle: "Prankur Music",
    description:
      "Teri Hasi - Prankur Music (Official Music Audio) Song Credits Vocals - Prankur Music Music & Composer - Pranjal Das ...",
    publishedAt: "11/9/2026",
    thumbnail: "https://i.ytimg.com/vi/zu3hJ_0gHx4/mqdefault.jpg",
    videoId: "zu3hJ_0gHx4",
  },
  {
    title:
      "Naam Sujal x Aanchal Tyagi x Hiten - Jhalak (Official Music Video) | Def Jam India",
    channelTitle: "Naam Sujal",
    description:
      "HO TERE KAANO SE MILKE YEH GAANE FANAA. LISTEN NOW: https://umgindia.lnk.to/Jhalak Audio Credits: Vocals - Naam ...",
    publishedAt: "11/12/2026",
    thumbnail: "https://i.ytimg.com/vi/1kq5o4ET2p0/mqdefault.jpg",
    videoId: "1kq5o4ET2p0",
  },
  {
    title:
      "Shamiul Shezan - Brishti Hoye Firo (বৃষ্টি হয়ে ফিরো) | Official Lyric Video",
    channelTitle: "Shamiul Shezan",
    description:
      'Shamiul Shezan Presents New bangla sad Song 2026 "Brishti Hoye Firo (বৃষ্টি হয়ে ফিরো)" . Hope You all love it.',
    publishedAt: "5/14/2026",
    thumbnail: "https://i.ytimg.com/vi/By_eU3kdp-4/mqdefault.jpg",
    videoId: "By_eU3kdp-4",
  },
  {
    title:
      "JAAN-E-JAAN (Official Video): @adityarikhari | Farhan Khan | Ravator | Bhushan Kumar",
    channelTitle: "T-Series",
    description:
      'Presenting the Official Music Video of "Jaan-E-Jaan" by Aditya Rikhari & Farhan Khan. Gulshan Kumar & T-Series Present ...',
    publishedAt: "10/23/2026",
    thumbnail: "https://i.ytimg.com/vi/Yn3I5ryeEcU/mqdefault.jpg",
    videoId: "Yn3I5ryeEcU",
  },
  {
    title: "Barsaat - Banjaare (Official Video)",
    channelTitle: "Banjaare",
    description:
      "Sometimes the hardest thing is not losing someone. It's accepting that they have already moved on. “Barsaat” is a story of a girl ...",
    publishedAt: "7/9/2026",
    thumbnail: "https://i.ytimg.com/vi/ebZj_nrmH-c/mqdefault.jpg",
    videoId: "ebZj_nrmH-c",
  },

  {
    title: "BbY WOw - KAROL G, Judeline &amp; rusowsky (lyrics)",
    channelTitle: "lyrics land",
    description:
      "BbY WOw – KAROL G, Judeline & rusowsky (Lyrics) Enjoy the lyrics of BbY WOw by KAROL G, Judeline & rusowsky! ❤️ If you ...",
    publishedAt: "11/13/2026",
    thumbnail: "https://i.ytimg.com/vi/GGYpokMN-Vo/mqdefault.jpg",
    videoId: "GGYpokMN-Vo",
  },
  {
    title: "Qasam | Coke Studio Nu.WAV | Shae Gill x Afusic x Abdullah Kasumbi",
    channelTitle: "Coke Studio Pakistan",
    description:
      "Aise dil dukha na.. #CokeStudioNuWAV Executive Producer: Kamal Khan Artist: Shae Gill Afusic Produced by: Abdullah Kasumbi ...",
    publishedAt: "10/30/2026",
    thumbnail: "https://i.ytimg.com/vi/iCQ1MfeI2d0/mqdefault.jpg",
    videoId: "iCQ1MfeI2d0",
  },
  {
    title:
      "কদম-Kodom | Blue Jeans | একগুচ্ছ কদম হাতে, ভিজতে চাই তোমার সাথে | Music Of Heaven",
    channelTitle: "Music Of Heaven",
    description:
      "Welcome to Music Of Heaven Your ultimate destination for music that moves you. From chill beats and lo-fi vibes to energetic ...",
    publishedAt: "7/6/2025",
    thumbnail: "https://i.ytimg.com/vi/vDlRUK9jFdE/mqdefault.jpg",
    videoId: "vDlRUK9jFdE",
  },
  {
    title:
      "NAZR-E-KARAM (Official Video): Aditya Rikhari | Shreya Ghoshal | Between Distances | Bhushan Kumar",
    channelTitle: "T-Series",
    description:
      'Presenting the Official Video of "Nazr-E-Karam" from the EP "Between Distances". Sung by Aditya Rikhari & Shreya Ghoshal, ...',
    publishedAt: "11/20/2026",
    thumbnail: "https://i.ytimg.com/vi/XJ2qetSLHQ8/mqdefault.jpg",
    videoId: "XJ2qetSLHQ8",
  },
  {
    title:
      "Full Video: CHALE AANA | De De Pyaar De I Ajay Devgn, Tabu, Rakul Preet l Armaan M, Amaal M,Kunaal V",
    channelTitle: "panchal Girl",
    description:
      "Full Video: CHALE AANA | De De Pyaar De I Ajay Devgn, Tabu, Rakul Preet l Armaan M, Amaal M,Kunaal V.",
    publishedAt: "12/15/2024",
    thumbnail: "https://i.ytimg.com/vi/g0Gw5nN4OMg/mqdefault.jpg",
    videoId: "g0Gw5nN4OMg",
  },

  {
    title:
      "Master-D - Tumi Jaio Na ft. Mumzy Stranger | BASS BOOSTED🔈 | New MP3 Song 2019",
    channelTitle: "Syed Mahmudur Rahman",
    description:
      "Video Title: Master-D - Tumi Jaio Na ft. Mumzy Stranger | BASS BOOSTED   | New MP3 Song 2019 Music video by Master-D ...",
    publishedAt: "6/27/2019",
    thumbnail: "https://i.ytimg.com/vi/ZZY1xnk-WvM/mqdefault.jpg",
    videoId: "ZZY1xnk-WvM",
  },
  {
    title: "Dilruba Dilnasheen - Rito Riba (Lyrics)",
    channelTitle: "Vibe Music",
    description:
      "Dilruba Dilnasheen - Rito Riba Stream/Download: (Lyrics): Qaabil-e-taareef tu apsara'on jaisi huu-ba-huu Dikhe nigaahon ko tu ...",
    publishedAt: "11/15/2026",
    thumbnail: "https://i.ytimg.com/vi/zAHISHz3cLg/mqdefault.jpg",
    videoId: "zAHISHz3cLg",
  },
  {
    title:
      "যদি আবার দেখা হয় তোমার আমার - Jodi Abar Dekha Hoy Tomar Amar | Angel Noor | যদি আবার | Lyrics Video.",
    channelTitle: "Lyrical Canvas",
    description:
      "Jodi Abar (Lyrics) | Angel Noor | যদি আবার | Official Music Video. Credit : @AngelNoorOfficials @LyricalCanvas08 Lyrics ...",
    publishedAt: "10/25/2026",
    thumbnail: "https://i.ytimg.com/vi/WAjfZqmSDVc/mqdefault.jpg",
    videoId: "WAjfZqmSDVc",
  },
  {
    title:
      "Dil Lagana Mana Tha (Official MV) Krish & Kishore Mondal | Kunaal V, Devv S | Sanam Johar Ashi Singh",
    channelTitle: "RDC Melodies",
    description:
      "Dil Lagana Mana Tha (Official MV) Krish & Kishore Mondal | Kunaal V, Devv S | Sanam Johar Ashi Singh About the ...",
    publishedAt: "2026-01-16T12:00:18Z",
    thumbnail: "https://i.ytimg.com/vi/55BS8QO5C9o/mqdefault.jpg",
    videoId: "55BS8QO5C9o",
  },
  {
    title:
      "REHLE MERE KOL | Simran Choudhary, @adityarikhari , @Hitenmusic  | Official Music Video 2025",
    channelTitle: "Simran Choudhary",
    description:
      "REHLE MERE KOL is all about longing for your love to return back home and hold you tight. It's about the touch that brings comfort ...",
    publishedAt: "2025-01-25T16:22:04Z",
    thumbnail: "https://i.ytimg.com/vi/YUyze3hvKFo/mqdefault.jpg",
    videoId: "YUyze3hvKFo",
  },
  {
    title: "Anxmus - Agantuk (Slowed & Reverb)",
    channelTitle: "Anxmus Music",
    description:
      "Anxmus - Agantuk (Slowed & Reverb) stream this song on Spotify ...",
    publishedAt: "2025-03-23T07:04:57Z",
    thumbnail: "https://i.ytimg.com/vi/0G0f6m6wMKk/mqdefault.jpg",
    videoId: "0G0f6m6wMKk",
  },
  {
    title: "Ariyan - Bhalobashar Raja | Official Music Video",
    channelTitle: "Ariyan Chowdhury",
    description:
      "Ariyan - Bhalobashar Raja | Official Music Video “Bhalobashar Raja” is a disco-funk pop Bangla song by Ariyan Chowdhury.",
    publishedAt: "2026-01-23T11:00:06Z",
    thumbnail: "https://i.ytimg.com/vi/Tw7G0w4Qur4/mqdefault.jpg",
    videoId: "Tw7G0w4Qur4",
  },
  {
    title: "Kangana Tera Ni (Lyrics ) | Speedup | Abeer Arora",
    channelTitle: "LostWaves 🎶",
    description: "kanganaterani #lyrics #speedup #abeerarora.",
    publishedAt: "2026-11-15T14:30:13Z",
    thumbnail: "https://i.ytimg.com/vi/ArCVJK7OkNg/mqdefault.jpg",
    videoId: "ArCVJK7OkNg",
  },
  {
    title: "Beni Khuley বেণী খুলে habib wahid New Video Song",
    channelTitle: "Ovijit Dey",
    description: "music #bangla #2023 #habibwahid Beni Khuley ...",
    publishedAt: "2023-04-05T06:24:45Z",
    thumbnail: "https://i.ytimg.com/vi/v6KFnWap6rY/mqdefault.jpg",
    videoId: "v6KFnWap6rY",
  },
  {
    title: "35 | Sanjoy | Pritom Hasan | Arzeen (Official Music Video)",
    channelTitle: "Qinetic Music",
    description:
      "Dance with Sanjoy, Pritom & Arzeen here: https://35.business Audio Credits: Singer: Pritom Hasan, Arzeen Lyrics: Pritom Hasan, ...",
    publishedAt: "2026-12-24T14:00:04Z",
    thumbnail: "https://i.ytimg.com/vi/L3hRWgUGgvw/mqdefault.jpg",
    videoId: "L3hRWgUGgvw",
  },
  {
    title: "Tanveer Evan - Akash (আকাশ) | Official Music Video",
    channelTitle: "Tanveer Evan.",
    description:
      "Akash - a feeling you can't hold, but can't let go of. In this deeply emotional journey, Tanveer Evan paints a picture of longing, ...",
    publishedAt: "2026-04-24T06:00:25Z",
    thumbnail: "https://i.ytimg.com/vi/VNA-Ujp-opI/mqdefault.jpg",
    videoId: "VNA-Ujp-opI",
  },
  {
    title:
      "Jaane Kyun (Lyrics) | Tanveer Evan | @TanveerEvan | Broken | Lyrics Video",
    channelTitle: "Band Lost Lyrics",
    description:
      "Jaane Kyun (Lyrics) | Tanveer Evan | Lyrics Video @BandLostLyrics @TanveerEvan ...",
    publishedAt: "2024-07-07T09:00:06Z",
    thumbnail: "https://i.ytimg.com/vi/BmjeIftRgzU/mqdefault.jpg",
    videoId: "BmjeIftRgzU",
  },

  {
    title:
      "Sheesha (Official Music Video) | Mitta Ror ft. Swara Verma | Sorab Bedi | Niharika Tiwari",
    channelTitle: "Sony Music India",
    description:
      "The internet has spoken and we have listened. The real owners of the song have all assembled together! Watch Sorab Bedi and ...",
    publishedAt: "2026-03-19T04:30:07Z",
    thumbnail: "https://i.ytimg.com/vi/aRNfSqsgrgE/mqdefault.jpg",
    videoId: "aRNfSqsgrgE",
  },
  {
    title:
      "Ae Ajnabee (Official Music Video) - Aditya Rikhari, Ravator, Kutle Khan | Coke Studio Bharat",
    channelTitle: "Coke Studio India ",
    description:
      "Coke Studio Bharat Season 4 opens with #AeAjnabee, a melodic journey into the heart of longing. Love may change its language ...",
    publishedAt: "2026-03-18T05:30:15Z",
    thumbnail: "https://i.ytimg.com/vi/ut1rfURWyCo/mqdefault.jpg",
    videoId: "ut1rfURWyCo",
  },
  {
    title:
      "Swami Pardesh- Suraj Tratak | Uday Singh Rawat | SIRAZEE | Manju Nautiyal | Latest Pahadi Song",
    channelTitle: "Suraj Tratak",
    description:
      "Bheji Bhula Album the Revolution in Pahadi music ,this album is the sound which is going to take Uttarakhandi music to ...",
    publishedAt: "2025-08-19T15:08:28Z",
    thumbnail: "https://i.ytimg.com/vi/spsGFAdr194/mqdefault.jpg",
    videoId: "spsGFAdr194",
  },
  {
    title: "Keh de - Banjaare I (Official Video)",
    channelTitle: "MindvsHeart Music",
    description:
      "Singer name : Ankhit Shivam Back vocal : Manika Siddiqui Music : Raag Priyom Distributed by MindvsHeart Music through ...",
    publishedAt: "2026-04-12T15:30:15Z",
    thumbnail: "https://i.ytimg.com/vi/WX2uG8TkrGg/mqdefault.jpg",
    videoId: "WX2uG8TkrGg",
  },
  {
    title:
      "JALA JALA | জ্বালা জ্বালা | PRINCE VIDEO SONG| SHAKIB KHAN | TASNIA FARIN |RUNA LAILA & PRITOM HASAN",
    channelTitle: "Pritom Hasan",
    description:
      "Turn up the heat this Eid with the electrifying song 'Jala Jala' from the upcoming Bangla film Prince! ✨ A high-energy item track ...",
    publishedAt: "2026-03-20T17:00:05Z",
    thumbnail: "https://i.ytimg.com/vi/yxz4FQCtXgA/mqdefault.jpg",
    videoId: "yxz4FQCtXgA",
  },
  {
    title: "Saahel - Baarish Mein Phir (Official Music Video)",
    channelTitle: "Saahel",
    description:
      "For inquiries - saahellmusic@gmail.com Instagram - @saahellmusic Stream 'Baarish Mein Phir' Here ...",
    publishedAt: "2025-08-12T06:30:32Z",
    thumbnail: "https://i.ytimg.com/vi/BOT2xL1-p6Q/mqdefault.jpg",
    videoId: "BOT2xL1-p6Q",
  },
  {
    title: 'GURU RANDHAWA - "AZUL" MV',
    channelTitle: "Guru Randhawa",
    description:
      "Official Video for AZUL perfomed by Guru Randhawa and Anshika Pandey Song - AZUL Singer - Guru Randhawa Lyrics - Guru ...",
    publishedAt: "2025-08-06T05:30:04Z",
    thumbnail: "https://i.ytimg.com/vi/vB0V3iCSzQw/mqdefault.jpg",
    videoId: "vB0V3iCSzQw",
  },

  {
    title:
      "Arijit Singh, White Noise Collectives, Amitabh Bhattacharya - Sitaare (Lyric Video)",
    channelTitle: "SonyMusicIndiaVEVO",
    description:
      "Sitaare Sitaare, Mile hain Sitaare! ⭐ Some stories are meant to be – celebrating one of those stories frozen in time, 'Sitaare' is ...",
    publishedAt: "2026-01-08T06:30:34Z",
    thumbnail: "https://i.ytimg.com/vi/cpDyLJkhg0I/mqdefault.jpg",
    videoId: "cpDyLJkhg0I",
  },
  {
    title:
      "Oyshee ft. Black Zang - ‘Noakhailla Maiya’ | নোয়াখাইল্লা মাইয়া | Official Music Video",
    channelTitle: "Oyshee",
    description:
      'Oyshee presents the new song, "Noakhailla Maiya". Lyrics by Oyshee & Black Zang. Artists: Oyshee ft. Black Zang. Directed by ...',
    publishedAt: "2026-05-25T13:00:30Z",
    thumbnail: "https://i.ytimg.com/vi/IqMYoiKbOPo/mqdefault.jpg",
    videoId: "IqMYoiKbOPo",
  },

  {
    title:
      "Mothura | Coke Studio Bangla | Season 4 | Ankan x Nandita | Shuvendu",
    channelTitle: "Coke Studio Bangla",
    description:
      "Some stories end because two people, no matter how deeply they belong to each other, end up walking in different directions.",
    publishedAt: "2026-09-24T13:00:35Z",
    thumbnail: "https://i.ytimg.com/vi/mT9Z0nYP70I/mqdefault.jpg",
    videoId: "mT9Z0nYP70I",
  },

  {
    title: "Alina Baraz feat. Khalid - Floating (Lyrics) filous Remix",
    channelTitle: "7clouds",
    description:
      "Alina Baraz feat. Khalid - Floating (Lyrics) filous Remix ⏬ Download / Stream: http://smarturl.it/FloatingFilousRemix Turn on ...",
    publishedAt: "2019-02-27T17:18:00Z",
    thumbnail: "https://i.ytimg.com/vi/GDnje-bISJo/mqdefault.jpg",
    videoId: "GDnje-bISJo",
  },

  {
    title:
      "Tanveer Evan - Tum Bin lyrics (তুম বিন) | Memories Are Forever | EP #tanveerevan #masudtoons #mt",
    channelTitle: "MasudToonS",
    description:
      "Tanveer Evan - Tum Bin (তুম বিন) | Memories Are Forever | From the EP #tumbin #masudtoons @1am_masud [ Use ...",
    publishedAt: "2025-12-29T14:37:01Z",
    thumbnail: "https://i.ytimg.com/vi/7Ga5hfe9fd0/mqdefault.jpg",
    videoId: "7Ga5hfe9fd0",
  },

  {
    title: "Akhil Sachdeva - O Sanam • Lyrics",
    channelTitle: "NeonLyrics",
    description:
      "osanam #AkhilSachdeva #NeonLyrics *Akhil Sachdeva - O Sanam* • *Lyrics* *Official Video:* ...",
    publishedAt: "2026-06-22T15:58:19Z",
    thumbnail: "https://i.ytimg.com/vi/C1c08UL9-AM/mqdefault.jpg",
    videoId: "C1c08UL9-AM",
  },

  {
    title: "Alfaaz - Hamza Malik, Zain Zohaib | Lyrics",
    channelTitle: "ta editor",
    description:
      "Best Songs: https://youtu.be/kHzDCllvn7k https://youtu.be/gqVXwyHOhko https://youtu.be/k_RuxihPd1E ...",
    publishedAt: "2026-07-30T13:45:17Z",
    thumbnail: "https://i.ytimg.com/vi/vDliUg9gGdA/mqdefault.jpg",
    videoId: "vDliUg9gGdA",
  },
  {
    title:
      "Voicenote : Official Video | Hrjs X Saaheal X Sparsh Dangwal | Indie Song 2026 | One Zero Studios",
    channelTitle: "One Zero",
    description:
      "One Zero Studios presents Voicenote A raw, intimate take on feelings left unsaid — honest, melodic and personal. Sung by ...",
    publishedAt: "2026-09-02T12:45:06Z",
    thumbnail: "https://i.ytimg.com/vi/Bee356TPLEw/mqdefault.jpg",
    videoId: "Bee356TPLEw",
  },

  {
    title:
      "Raula (Lyrical Audio) | Hashtag Joy | Punjabi Song | Punjabi Gaane #punjabimusic",
    channelTitle: "White Hill Tunes",
    description:
      "White Hill Tunes Presents RAULA – The Punjabi Song by Hashtag Joy is here! A modern-classic vibe, full of swag & energy, ...",
    publishedAt: "2025-08-29T11:05:10Z",
    thumbnail: "https://i.ytimg.com/vi/ve_ip5REnhM/mqdefault.jpg",
    videoId: "ve_ip5REnhM",
  },

  {
    title:
      "Nafrat Official Music Video | Darshan Raval | Sandipa D | Akshay K | Naushad Khan | Indie Music",
    channelTitle: "Indie Music Label",
    description:
      "An emotionally charged composition by Darshan Raval that delves deep into the turmoil of anger, betrayal, and heartbreak.",
    publishedAt: "2025-10-18T10:30:07Z",
    thumbnail: "https://i.ytimg.com/vi/25qkuX8qzQo/mqdefault.jpg",
    videoId: "25qkuX8qzQo",
  },

  {
    title:
      "Ishqa Ve (Lyrical video) - Zeeshan Ali, Yuvraj Tung, Sandeep Aulakh, Honey Dhillon",
    channelTitle: "OpenMic Studios",
    description:
      "Ishqa ve (lyrical video) Check out the full video on our channel. https://youtu.be/j18MRhEfmPk?si=WmR-Z_GQcI4noEhr Singer ...",
    publishedAt: "2026-03-04T10:00:10Z",
    thumbnail: "https://i.ytimg.com/vi/6J4UetZWWuM/mqdefault.jpg",
    videoId: "6J4UetZWWuM",
  },

  {
    title:
      "Bhool Na Jaana – भूल ना जाना | Lyrics | Tanveer Evan | MEMORIES ARE FOREVER [EP] | Minar Abra",
    channelTitle: "Minar Abra",
    description:
      "Bhool Na Jaana – भूल ना जाना | Lyrics | Tanveer Evan | MEMORIES ARE FOREVER [EP] | Minar Abra @TanveerEvan ...",
    publishedAt: "2025-06-20T04:37:55Z",
    thumbnail: "https://i.ytimg.com/vi/YD4cOM3mjMQ/mqdefault.jpg",
    videoId: "YD4cOM3mjMQ",
  },
  {
    title:
      "Heeriye (Official Video) Jasleen Royal ft Arijit Singh| Dulquer Salmaan| Aditya Sharma |Taani Tanvir",
    channelTitle: "Jasleen Royal",
    description:
      "Heeriye #JasleenRoyal #ArijitSingh #DulquerSalmaan We re-wrote our forever - HEERIYE - is all yours now! ❤️ Out Now on all ...",
    publishedAt: "2023-07-25T07:41:09Z",
    thumbnail: "https://i.ytimg.com/vi/RLzC55ai0eo/mqdefault.jpg",
    videoId: "RLzC55ai0eo",
  },
  {
    title:
      "Illuminati (Music Video) | Sushin Shyam | Dabzee | Vinayak Sasikumar | Think Originals",
    channelTitle: "Think Music India",
    description:
      'Illuminati #FahadhFaasil #SushinShyam #Dabzee #VinayakSasikumar #ThinkOriginals Here\'s the Music Video of "Illuminati", ...',
    publishedAt: "2024-05-09T15:30:02Z",
    thumbnail: "https://i.ytimg.com/vi/yH7eDWTH5iM/mqdefault.jpg",
    videoId: "yH7eDWTH5iM",
  },

  {
    title:
      "JAWAN: Chaleya (Hindi) | Shah Rukh Khan | Nayanthara | Atlee | Anirudh | Arijit S, Shilpa R | Kumaar",
    channelTitle: "T-Series",
    description:
      "Witness the love with Chaleya, presenting the second song from the highly-awaited film Jawan directed by Atlee. The film stars ...",
    publishedAt: "2023-08-14T06:19:10Z",
    thumbnail: "https://i.ytimg.com/vi/VAdGW7QDJiU/mqdefault.jpg",
    videoId: "VAdGW7QDJiU",
  },
  {
    title: "Kya Mujhe Pyaar Hai - Unplugged Cover | Vicky Singh | Woh Lamhe",
    channelTitle: "Pehchan Music",
    description:
      'Feel Nostalgia with this soothing unplugged cover of "Kya Mujhe Pyaar Hai" by Vicky Singh Cover Song Credits: Vocals: Vicky ...',
    publishedAt: "2019-05-22T15:21:13Z",
    thumbnail: "https://i.ytimg.com/vi/TUTFaDE798k/mqdefault.jpg",
    videoId: "TUTFaDE798k",
  },
  {
    title:
      "Prem Tumi (Lyrics) | প্রেম তুমি | Tahsan | Cd Choice | Music Network | New Lyrics Video",
    channelTitle: "Music Network",
    description:
      "tahsan_khan #bangla_lyrics_video #song ───────────────────────────── • All Right Reserved ...",
    publishedAt: "2025-02-04T13:50:35Z",
    thumbnail: "https://i.ytimg.com/vi/KJbJvKmRfDk/mqdefault.jpg",
    videoId: "KJbJvKmRfDk",
  },
  {
    title:
      "REHBARA (Lyrics) - Abhijeet Srivastava | 7Alfaaz | Latest Romantic Song 2026",
    channelTitle: "7Alfaaz",
    description:
      'REHBARA (Lyrics) - Abhijeet Srivastava | 7Alfaaz | Latest Romantic Song 2026 ▻ Song Info: "REHBARA" is a romantic track by ...',
    publishedAt: "2026-08-26T18:39:06Z",
    thumbnail: "https://i.ytimg.com/vi/zbzUPaJD-Ok/mqdefault.jpg",
    videoId: "zbzUPaJD-Ok",
  },
  {
    title:
      "Malang Title Track - 8K Video Song | Aditya Roy K,Disha P,Anil K, Kunal K,Haarsh L | Ved S | Mohit S",
    channelTitle: "T-Series",
    description:
      'Presenting 8K Full Video Song of the "Malang Title Track". Song Credits: Song : Malang Title Track Music : Ved Sharma Singer ...',
    publishedAt: "2026-12-09T11:30:09Z",
    thumbnail: "https://i.ytimg.com/vi/jhuEYqXFJfo/mqdefault.jpg",
    videoId: "jhuEYqXFJfo",
  },
  {
    title: "Reha - Vanshh | Lyrics",
    channelTitle: "ta editor",
    description:
      "Contract To Paid Collaboration. Follow My Social: https://www.instagram.com/ta.editss/ https://twitter.com/talibanwar42/",
    publishedAt: "2026-05-28T14:00:17Z",
    thumbnail: "https://i.ytimg.com/vi/peKkpI2kWN4/mqdefault.jpg",
    videoId: "peKkpI2kWN4",
  },
  {
    title:
      "Akhiyaan Gulaab (Song): Shahid Kapoor, Kriti Sanon | Mitraz | Teri Baaton Mein Aisa Uljha Jiya",
    channelTitle: "T-Series",
    description:
      'Everyone Grooves When They Dance! Presenting the Song "Akhiyaan Gulaab" From the Upcoming Film "Teri Baaton Mein Aisa ...',
    publishedAt: "2024-01-24T06:02:12Z",
    thumbnail: "https://i.ytimg.com/vi/GvXDq-P1NB8/mqdefault.jpg",
    videoId: "GvXDq-P1NB8",
  },
  {
    title: "KALYANI [LYRICS] - SHREYA GHOSHAL | ARJN | KDS | FIFTY4 | RONN",
    channelTitle: "Bullz Edit",
    description:
      "SONG CREDITS: STARRING SANIYA IYAPPAN FT SHREYA GHOSHAL WRITTEN BY: FIFTY4, SUHAS MOIDEEN, PULKIT ...",
    publishedAt: "2026-07-05T11:27:23Z",
    thumbnail: "https://i.ytimg.com/vi/v5LlVB3fqjY/mqdefault.jpg",
    videoId: "v5LlVB3fqjY",
  },
  {
    title:
      "Onek Kore Pabo | অনেক করে পাবো | Slowed And Reverb | Bangla New Song | Edit By Only Bangla Music",
    channelTitle: "Only Bangla Music",
    description:
      "Onek Kore Pabo | অনেক করে পাবো | Slowed And Reverb | Bangla New Song | Edit By Only Bangla Music Song ; Onek ...",
    favorite:
      '<ion-icon style="color: rgb(0 197 197);" name="heart-outline"></ion-icon>',
    publishedAt: "06/06/2026",
    thumbnail: "https://i.ytimg.com/vi/gSGHTJg3-hw/mqdefault.jpg",
    videoId: "gSGHTJg3-hw",
  },
  {
    title: "Tanveer Evan - Royaa Main (रोया मैं) | Official Music Video",
    channelTitle: "Tanveer Evan.",
    description:
      "Royaa Main (रोया मैं | رویا میں) — a story of love that stayed, even when the person didn't. Some people leave, but their ...",
    publishedAt: "2026-08-08T08:00:01Z",
    thumbnail: "https://i.ytimg.com/vi/Q0AY6086U2Y/mqdefault.jpg",
    videoId: "Q0AY6086U2Y",
  },
  {
    title:
      "Churi Cham Cham (চুরি ছম ছম) new Bangla song | music full video ♥️ new song 2025 #luipa #viral",
    channelTitle: "Torikul digital",
    description:
      "Churi Cham Cham (চুরি ছম ছম) new Bangla song | music full video ♥️ new song 2025 #luipa #viral #luipa ...",
    publishedAt: "2025-11-18T15:02:44Z",
    thumbnail: "https://i.ytimg.com/vi/CfrE3Cqx0i8/mqdefault.jpg",
    videoId: "CfrE3Cqx0i8",
  },
  {
    title: "Shunno - শূন্য | Tanveer Evan | @TanveerEvan | Lyrics Video",
    channelTitle: "Band Lost Lyrics",
    description:
      "Shunno (Lyrics) | Tanveer Evan | শূন্য | Lyrics Video @BandLostLyrics @TanveerEvan ♫ Use Headphones To Better ...",
    publishedAt: "2025-05-30T08:00:06Z",
    thumbnail: "https://i.ytimg.com/vi/sckGEX88MPg/mqdefault.jpg",
    videoId: "sckGEX88MPg",
  },
  {
    title: "DESIRE (Lyrics) - JalRaj | 7Alfaaz | New Hindi Song 2026",
    channelTitle: "7Alfaaz",
    description:
      "DESIRE (Lyrics) - JalRaj | 7Alfaaz | New Hindi Song 2026 Put on your headphones and feel every word of Desire. This beautiful ...",
    publishedAt: "2026-06-23T07:45:38Z",
    thumbnail: "https://i.ytimg.com/vi/_y7uKHR6zpY/mqdefault.jpg",
    videoId: "_y7uKHR6zpY",
  },

  {
    title:
      "Ban Ja Tu Official Video | Charan Preet x Badshah ft Ahsii | One for your playlist and drives",
    channelTitle: "Badshah",
    description:
      "Ban Ja Tu by Charan & Badshah ft. Ahsii is here to set new trends. A track made for your playlists, late-night drives & party vibes.",
    publishedAt: "2026-05-25T05:30:12Z",
    thumbnail: "https://i.ytimg.com/vi/mCKbvedLakE/mqdefault.jpg",
    videoId: "mCKbvedLakE",
  },
  {
    title: "ISHQ - Faheem Abdullah, Rauhan Malik (Lyrics) | #trending",
    channelTitle: "Axjuu",
    description:
      "Lyrics - Main aa likkhoon tu aa jaaye Main baith likkhoon tu aa baithe Mere shaane par sar rakhe tu Main neend kahoon tu so ...",
    publishedAt: "2024-08-01T11:30:19Z",
    thumbnail: "https://i.ytimg.com/vi/gKD1AhmpOoU/mqdefault.jpg",
    videoId: "gKD1AhmpOoU",
  },
  {
    title:
      "CHAND MAMA - চাঁদ মামা | BORBAAD | SHAKIB KHAN | PRITOM HASAN | NUSRAT JAHAN | DOLA RAHMAN",
    channelTitle: "Pritom Hasan",
    description:
      "Presenting the most awaited SONG OF THE YEAR 'CHAND MAMA - চাঁদ মামা' Lyrics, Composition & Music: Pritom ...",
    publishedAt: "2025-03-28T13:49:57Z",
    thumbnail: "https://i.ytimg.com/vi/qznaQ8dJC2s/mqdefault.jpg",
    videoId: "qznaQ8dJC2s",
  },
  {
    title:
      "Laage Ura Dhura (লাগে উরা ধুরা)| Toofan | Shakib Khan, Pritom, Mimi, Raihan | Alpha-i | Chorki | SVF",
    channelTitle: "Chorki",
    description:
      "যে গান কেড়ে নেবে সবার রাতের ঘুম The Chorus tune of this song is taken from Late Matal Rajjak ...",
    publishedAt: "2024-05-28T11:59:56Z",
    thumbnail: "https://i.ytimg.com/vi/f53nqIBzii8/mqdefault.jpg",
    videoId: "f53nqIBzii8",
  },
  {
    title: "Shibu - SANAM feat. Pranavi (Official Lyric Video) | #freshsound",
    channelTitle: "Shibu",
    description:
      "Shibu - SANAM feat. Pranavi (Official Lyric Video) | #freshsound Stream now: ...",
    publishedAt: "1/9/2026",
    thumbnail: "https://i.ytimg.com/vi/4fx5LUWD2KE/mqdefault.jpg",
    videoId: "4fx5LUWD2KE",
  },
  {
    title: "Rangeen | Coke Studio Nu.WAV | Hasan Raheem x Izzchughtai x Umair",
    channelTitle: "Coke Studio Pakistan",
    description:
      "Rangeen qisson ko tere… mera lahoo kar gaya #CokeStudioNuWAV Listen on Spotify https://cokeurl.com/CSNu.WAV Executive ...",
    publishedAt: "9/18/2026",
    thumbnail: "https://i.ytimg.com/vi/8Ix-ekSoEdY/mqdefault.jpg",
    videoId: "8Ix-ekSoEdY",
  },
  {
    title:
      "Meri Banogi Kya - Rito Riba | Prakriti P | Karan J | Rajat Nagpal | Anshul Garg | Gurinder Bawa |",
    channelTitle: "Play DMF",
    description:
      "Anshul Garg presents Meri Banogi Kya by Rito Riba featuring Prakriti Pavani and Karan Jotwani Stream here ...",
    publishedAt: "3/20/2023",
    thumbnail: "https://i.ytimg.com/vi/uoLC9u_M-E8/mqdefault.jpg",
    videoId: "uoLC9u_M-E8",
  },
  {
    title:
      "Shitom Ahmed - Chorabali (Lyrics) || কেন লাগে শূন্য শূন্য বলো || Lyrical Music By Farzan​",
    channelTitle: "Lyrical Music By 𝒇𝒂𝒓𝒛𝒂𝒏",
    description:
      "Subscribe my Channel And Like This Videos And Everyone Support Me.",
    publishedAt: "2022-09-01T14:23:17Z",
    thumbnail: "https://i.ytimg.com/vi/TSttuuXoSdc/mqdefault.jpg",
    videoId: "TSttuuXoSdc",
  },
  {
    title:
      "দু হাতে মুঠো ভরে | Du Haatey Mutho Bhorey | Debraj Bhattacharya | Lyrics video",
    channelTitle: "LOFI 12X",
    description:
      "দু হাতে মুঠো ভরে | Du Haatey Mutho Bhorey | Debraj Bhattacharya | Lyrics video © SONG CREDITS : Song Name ...",
    publishedAt: "2026-05-20T12:59:54Z",
    thumbnail: "https://i.ytimg.com/vi/YB7evBqjD-s/mqdefault.jpg",
    videoId: "YB7evBqjD-s",
  },

  {
    title:
      "Zulfein - Mehul Mahesh Prod By Dj AYnik (Official Visualizer Video) Latest Hindi Romantic Song 2025",
    channelTitle: "BEATOP RECORDS",
    description:
      "Beatop Records Presents 'Zulfein' by Mehul Mahesh & Dj Aynik. Listen to the full song & don't forget to subscribe to the channel.",
    publishedAt: "2025-09-06T07:16:50Z",
    thumbnail: "https://i.ytimg.com/vi/NVMa86cxU-k/mqdefault.jpg",
    videoId: "NVMa86cxU-k",
  },
  {
    title: "LEVEL FIVE - TUMI (Official Lyric Video)",
    channelTitle: "LEVELFIVEtheband",
    description:
      "Level Five | Tumi | Single Lyrics by Aiedid Rashid Produced By Razin Halim and Ashiqul Alam Ashiq Drums Recorded at Studio ...",
    publishedAt: "2022-11-22T15:30:08Z",
    thumbnail: "https://i.ytimg.com/vi/NQp3cbSkqbo/mqdefault.jpg",
    videoId: "NQp3cbSkqbo",
  },
  {
    title:
      "Tera Mera Rishta - New Version | Awarapan 2 | Emraan, Disha | Mithoon, Saaj, Sayeed, Mustafa",
    channelTitle: "Sony Music India",
    description:
      "Zakhmi parinda hai.. Phir bhi tu zinda hai.. Maanle kehna mera..❤️ Tune into 'Tera Mera Rishta - New Version' from 'Awarapan ...",
    publishedAt: "2026-08-06T10:03:11Z",
    thumbnail: "https://i.ytimg.com/vi/6rvUyBiBtik/mqdefault.jpg",
    videoId: "6rvUyBiBtik",
  },
  {
    title:
      "Tumse Mohabbat Hai - JalRaj | Safar | Latest hindi song 2020 original",
    channelTitle: "JalRaj",
    description:
      "We all have been in love with someone at one point. Some get a chance to confess their feelings and some don't. \"Tumse ...",
    publishedAt: "2020-10-25T05:30:11Z",
    thumbnail: "https://i.ytimg.com/vi/ClRjTtga8rg/mqdefault.jpg",
    videoId: "ClRjTtga8rg",
  },
];
originalVideos.sort(() => Math.random() - 0.5);
const builtInVideos = [...originalVideos]; // never overwritten (used for offline search)

let fav = JSON.parse(localStorage.getItem("fav")) || [];
let isPlaying = false;
let isMuted = false;
let isLooped = false;
let videos = [];
let player, duration;
let current = 0;

// ===== PLAYER STATE (fix) =====
let playingList = []; // snapshot of the list that is currently playing
let playerReady = false;
let pendingVideoId = null;
let errorCount = 0;
let fetchId = 0;
const currentVideo = () => (playingList.length ? playingList : videos)[current];

// ======= FETCH FUNCTION  =======

// ⚠️ Put your NEW (restricted) YouTube Data API v3 key here.
// The old key was public, so revoke it in Google Cloud Console.
// Without a valid key (or if the quota is finished) the app automatically
// searches inside the built-in song list instead.
const YT_API_KEY = "AIzaSyDUR8uyyL2l56apdcSB7RQBs7Kr20k-hUM";

// Search inside the built-in list (works without any API key)
function localSearch(val) {
  const stop = [
    "best",
    "songs",
    "song",
    "official",
    "full",
    "mashup",
    "new",
    "tranding",
    "trending",
    "love",
    "heartbreak",
    "collection",
    "musify",
    "custom",
    String(new Date().getFullYear()),
  ];
  const words = String(val)
    .toLowerCase()
    .split(/[^a-z0-9\u0980-\u09FF]+/)
    .filter((w) => w.length > 2 && !stop.includes(w));

  if (!words.length) return [...builtInVideos];

  const found = builtInVideos.filter((v) => {
    const text = `${v.title} ${v.channelTitle}`.toLowerCase();
    return words.some((w) => text.includes(w));
  });

  return found.length ? found : [...builtInVideos];
}

function fetchFunction(val) {
  const reqId = ++fetchId; // used to ignore stale responses

  const finish = (list) => {
    if (reqId !== fetchId) return; // a newer search already started
    videos = list;
    checkFavorites();
    setTimeout(() => {
      message.style.display = videos.length === 0 ? "block" : "none";
    }, 50);
    LoadVideo();
  };

  const fallback = (reason) => {
    console.warn("YouTube search not used, showing local results:", reason);
    // setTimeout so callers that reset `videos` right after fetchFunction()
    // don't overwrite the result
    setTimeout(() => finish(localSearch(val)), 0);
  };

  if (!YT_API_KEY || YT_API_KEY === "YOUR_NEW_API_KEY") {
    fallback("No API key set");
    return;
  }

  const query = encodeURIComponent(`${val} official song full`);
  const apiUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&maxResults=50&q=${query}&videoCategoryId=10&key=${YT_API_KEY}`;

  fetch(apiUrl)
    .then((res) => res.json())
    .then((data) => {
      if (data.error) {
        fallback(data.error.message); // invalid key, quota exceeded, etc.
        return;
      }
      if (!data.items?.length) {
        fallback("No results from YouTube");
        return;
      }

      const list = data.items
        .filter((item) => item.id && item.id.videoId)
        .map((item) => {
          const favStatus = fav.some((f) => f.videoId === item.id.videoId);
          return {
            title: item.snippet.title,
            description: item.snippet.description,
            publishedAt: item.snippet.publishedAt,
            channelTitle: item.snippet.channelTitle,
            thumbnail: item.snippet.thumbnails.medium.url,
            videoId: item.id.videoId,
            favorite: favStatus
              ? `<ion-icon style="color:rgb(0 197 197);" name="heart-outline"></ion-icon>`
              : `<ion-icon name="heart-outline"></ion-icon>`,
            isfavorite: favStatus,
          };
        });

      if (reqId === fetchId) originalVideos = [...list];
      finish(list);
    })
    .catch((err) => fallback(err));
}

function checkFavorites() {
  videos.forEach((video) => {
    let isFav = fav.some((f) => f.videoId === video.videoId);
    video.isfavorite = isFav;
    video.favorite = isFav
      ? `<ion-icon style="color: rgb(0 197 197);" name="heart-outline"></ion-icon>`
      : `<ion-icon name="heart-outline"></ion-icon>`;
  });
}

// ======= LOAD VIDEO FUNCTION =======

function LoadVideo() {
  musicList.innerHTML = ""; // Clear music list

  videos.forEach((item, index) => {
    let musicsLi = document.createElement("li");

    // New badge =====

    let pubDate = new Date(item.publishedAt),
      currentDate = new Date(),
      badgeText = "";

    // Show "New" if published within last 3 months of current year

    if (
      pubDate.getFullYear() === currentDate.getFullYear() &&
      currentDate.getMonth() - pubDate.getMonth() <= 3
    )
      badgeText = "New";

    // songsList ========
    let strArrayOfTitle = item.title.slice(0, 50).split("").join("");

    musicsLi.innerHTML =
      window.innerWidth <= 1070
        ? `
        <div class="flex items-center">
          <img src="${item.thumbnail}" alt="">
          <small title="${
            item.title
          }" style="padding: 0px 12px;">${strArrayOfTitle}
            <b style="display:${
              item.title.length >= 35 ? "inline-block" : "none"
            };">. . .</b>
          </small>
        </div>
        <br>
        <span id="newBadge" style="display:${
          badgeText ? "inline-block" : "none"
        };">${badgeText}</span>
      `
        : `
        <img src="${item.thumbnail}" alt="">
        <small title="${item.title}" style="padding: 0px 12px;">
          ${strArrayOfTitle} 
          <b style="display:${
            item.title.length >= 35 ? "inline-block" : "none"
          };">. . .</b>
        
          <br>
          <span id="newBadge" style="display:${
            badgeText ? "inline-block" : "none"
          };">${badgeText}</span>
        </small>
      `;

    musicsLi.className = "musicsLi transition-all musicsLiSmallScreen";
    musicList.appendChild(musicsLi);

    musicsLi.onclick = function () {
      playingList = [...videos]; // freeze the list we are playing from
      sideBar.classList.remove("sideActive");
      bottomPlay.classList.add("z-[99]");
      bottomPlay.classList.remove("z-10");
      playerSection.style.display = nowPlayingSection.style.display = "block";
      playSong(index);
    };
  });

  // keep the highlight after the list is re-rendered
  selectedSongs();
}

// ======= BOX PLAYER =======

function boxPlayer() {
  const cv = currentVideo();
  if (!cv) return;

  // Short title

  let strArray = cv.title.slice(0, 20).split("");

  // Disable previous Btn if playing first video

  previous.style.color = current === 0 ? "#35404eb0" : "#35404e";

  playBox.innerHTML = `
  <span class="relative">

  <img class="w-[80px] h-[50px] rounded-md shadow-xl" src="${
    cv.thumbnail
  }" alt="">

                  <div
                    id="loaderWrapper"
                    style="background: rgb(0 0 0 / 65%)"
                    class="flex justify-center items-center w-full h-full absolute top-0 rounded-md"
                  >
                    <span id="loader"></span>
                  </div>
                </span>

  <div class="playboxSongName block pl-2">
    <p>
      <b>${strArray.join("")}</b>
      <span class="text-xl">...</span>
    </p>
    <small class="text-[#686868]">Official Song</small>
  </div>
`;

  let favorite = musicBox.querySelector(".favorite");
  favorite.innerHTML = cv.favorite;

  favorite.onclick = () => {
    let video = currentVideo();
    video.isfavorite = !video.isfavorite;

    if (video.isfavorite) {
      video.favorite = `<ion-icon style="color: rgb(0 197 197);" name="heart-outline"></ion-icon>`;
      fav.push(video);
      setTimeout(
        () =>
          Swal.fire({
            title: "Song Added Successfully",
            icon: "success",
          }),
        100,
      );
    } else {
      video.favorite = `<ion-icon name="heart-outline"></ion-icon>`;
      fav = fav.filter((f) => f.videoId !== video.videoId);
      setTimeout(
        () =>
          Swal.fire({
            title: "Song Removed",
            icon: "warning",
          }),
        100,
      );

      videos = [...originalVideos];
      isClicked = true;
      initialSetup(
        "#262626",
        "#fff",
        "#fff",
        "#000",
        `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
      );
    }

    localStorage.setItem("fav", JSON.stringify(fav));
    checkFavorites();
    setTimeout(() => {
      message.style.display = videos.length === 0 ? "block" : "none";
    }, 50);
    favorite.innerHTML = video.favorite;
  };
}

// ======= PLAYER (fixed) =======

let loopMode = "off";

// Play the song at `index` of playingList
function playSong(index) {
  if (!playingList.length) return;
  current = (index + playingList.length) % playingList.length;
  const video = playingList[current];

  document.title = `▶️ ${video.title}`;
  boxPlayer();
  nowPlay();
  selectedSongs();

  if (!player) {
    pendingVideoId = video.videoId;
    createPlayer();
  } else if (!playerReady) {
    pendingVideoId = video.videoId;
  } else {
    player.loadVideoById(video.videoId);
  }
}

// Create the YouTube player ONCE (never destroyed)
function createPlayer() {
  // YouTube iframe API not loaded yet -> try again shortly
  if (!window.YT || !YT.Player) {
    setTimeout(createPlayer, 300);
    return;
  }

  player = new YT.Player("player", {
    playerVars: { playsinline: 1 },
    events: {
      onReady: () => {
        playerReady = true;

        const savedVolume = Number(localStorage.getItem("vol")) || 100;
        player.setVolume(savedVolume);
        volume.value = savedVolume;
        volume.onchange = function () {
          const newVol = window.innerWidth <= 500 ? 100 : this.value;
          player.setVolume(newVol);
          this.value = newVol;
          localStorage.setItem("vol", newVol);
        };

        // Handle mute/unmute
        if (isMuted) {
          player.mute();
          muteOrUnmute.innerHTML = `<ion-icon name="volume-mute" class="mb-[-6px]"></ion-icon>`;
        } else {
          player.unMute();
          muteOrUnmute.innerHTML = `<ion-icon name="volume-high" class="mb-[-6px]"></ion-icon>`;
        }

        if (pendingVideoId) {
          player.loadVideoById(pendingVideoId);
          pendingVideoId = null;
        }
      },
      onStateChange: onPlayerStateChange,
      onError: () => {
        // video removed / embedding disabled -> skip to the next one
        errorCount++;
        if (errorCount < playingList.length) playSong(current + 1);
      },
    },
  });
}

// One slider updater + one seek handler (created once)
setInterval(() => {
  if (player && playerReady && player.getCurrentTime && duration) {
    musicSlider.value = (player.getCurrentTime() / duration) * 100;
  }
}, 500);

musicSlider.oninput = () => {
  if (player && playerReady)
    player.seekTo((musicSlider.value / 100) * duration, true);
};

submit.onclick = function () {
  if (searchBar.value !== "") {
    fetchFunction(searchBar.value);
    bottomPlay.classList.add("z-[99]");
    bottomPlay.classList.remove("z-10");
    videos = [...originalVideos];
    isClicked = true;
    initialSetup(
      "#262626",
      "#fff",
      "#fff",
      "#000",
      `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
    );
  }
};

searchBar.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    if (searchBar.value !== "") {
      fetchFunction(searchBar.value);
      musicList.scrollTo(0, 0);
      bottomPlay.classList.add("z-[99]");
      bottomPlay.classList.remove("z-10");
      videos = [...originalVideos];
      isClicked = true;
      initialSetup(
        "#262626",
        "#fff",
        "#fff",
        "#000",
        `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
      );
    }
  }
});

// ======= INITIAL LOAD =======

// nowPlayingSection

function nowPlay() {
  const cv = currentVideo();
  if (!cv) return;

  nowPlayingSection.style.display = "block";

  nowPlayingImg.innerHTML = `
    <img
      class="rounded-lg shadow-2xl w-full h-full"
      src="https://i.ytimg.com/vi/${cv.videoId}/maxresdefault.jpg"
      alt=""
    />
  `;

  Nowsong.innerHTML = `${cv.title}`;
  description.innerHTML = `${cv.description}`;
  from.innerHTML = `${cv.channelTitle}`;

  let date = new Date(cv.publishedAt);
  publishedAt.innerHTML = date.toLocaleDateString();
}

from.onclick = function () {
  const cv = currentVideo();
  if (!cv) return;

  fetchFunction(cv.channelTitle);
  searchBar.value = cv.channelTitle;

  if (window.innerWidth <= 1070) {
    sideBar.classList.add("sideActive");
  } else {
    sideBar.classList.remove("sideActive");
  }

  videos = [...originalVideos];
  isClicked = true;
  initialSetup(
    "#262626",
    "#fff",
    "#fff",
    "#000",
    `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
  );
};

// Initial setup for all musics view

videos = [...originalVideos];

initialSetup(
  "#262626",
  "#fff",
  "#fff",
  "#000",
  `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
);

checkFavorites();
setTimeout(() => {
  message.style.display = videos.length === 0 ? "block" : "none";
}, 100);
LoadVideo();
boxPlayer();

// Play/pause button toggle

function playPause() {
  if (player && playerReady) {
    if (isPlaying) {
      player.playVideo();
      overlay.style.visibility = "visible";
      musicSlider.style.visibility = "visible";

      playOrPause.innerHTML = `<ion-icon name="pause-circle-sharp"></ion-icon>`;
    } else {
      player.pauseVideo();
      overlay.style.visibility = "hidden";
      musicSlider.style.visibility = "hidden";

      playOrPause.innerHTML = `<ion-icon name="play-circle"></ion-icon>`;
    }
  }
}

playOrPause.onclick = function () {
  isPlaying = !isPlaying;
  playPause();
};

// Mute/unmute toggle

muteOrUnmute.onclick = function () {
  isMuted = !isMuted;

  if (player && playerReady) {
    if (isMuted) {
      player.mute();
      muteOrUnmute.innerHTML = `<ion-icon name="volume-mute" class="mb-[-6px]"></ion-icon>`;
    } else {
      player.unMute();
      muteOrUnmute.innerHTML = `<ion-icon name="volume-high" class="mb-[-6px]"></ion-icon>`;
    }
  }
};

// Loop toggle (single-song loop). No need to recreate the player now.

loop.onclick = function () {
  loopMode = loopMode === "off" ? "on" : "off";
  loop.style.color = loopMode === "on" ? "rgb(0 197 197)" : "#3b3b3b";
};

// Highlight the song that is playing (matched by videoId, not by index)

function selectedSongs() {
  const active = musicList.querySelector("ul li.activeSong");
  if (active) active.classList.remove("activeSong");

  const v = playingList[current];
  if (!v) return;
  const idx = videos.findIndex((x) => x.videoId === v.videoId);
  if (idx === -1) return;

  const newActive = musicList.querySelector(`ul li:nth-child(${idx + 1})`);
  if (newActive) newActive.classList.add("activeSong");
}

// Handle YouTube player state changes

function onPlayerStateChange(e) {
  const loader = document.getElementById("loaderWrapper");

  if (e.data === YT.PlayerState.ENDED) {
    if (loopMode === "on") {
      player.seekTo(0);
      player.playVideo();
    } else {
      playSong(current + 1);
    }
  }

  if (e.data === YT.PlayerState.PLAYING) {
    isPlaying = true;
    errorCount = 0;
    duration = player.getDuration();
    overlay.style.visibility = "visible";
    musicSlider.style.visibility = "visible";
    playOrPause.innerHTML = `<ion-icon name="pause-circle-sharp"></ion-icon>`;
    if (loader) loader.style.visibility = "hidden";
  }

  if (e.data === YT.PlayerState.PAUSED) {
    isPlaying = false;
    overlay.style.visibility = "hidden";
    musicSlider.style.visibility = "hidden";
    playOrPause.innerHTML = `<ion-icon name="play-circle"></ion-icon>`;
  }

  if (e.data === YT.PlayerState.BUFFERING) {
    if (loader) loader.style.visibility = "visible";
    overlay.style.visibility = "hidden";
  }
}

// ======= PREVIOUS / NEXT =======
previous.onclick = () => playSong(current - 1);
next.onclick = () => playSong(current + 1);

// Tabs of SideBar

let isClicked = true;

function initialSetup(btnBg1, btnColor1, btnBg2, btnColor2, menuHeaderText) {
  if (player && playerReady && isPlaying === true) {
    player.pauseVideo();
    overlay.style.visibility = "hidden";
    musicSlider.style.visibility = "hidden";
  }
  musicList.scrollTo(0, 0);
  checkFavorites();
  setTimeout(() => {
    message.style.display = videos.length === 0 ? "block" : "none";
  }, 50);
  LoadVideo();

  document.title = "mb Tech - Musify";
  playerSection.style.display = "none";
  nowPlayingSection.style.display = "none";
  menuHeader.innerHTML = `${menuHeaderText}`;
  allMusics.style.background = `${btnBg1}`;
  allMusics.style.color = `${btnColor1}`;
  favoriteMusics.style.background = `${btnBg2}`;
  favoriteMusics.style.color = `${btnColor2}`;
}

allMusics.onclick = function () {
  isClicked = !isClicked;

  if (isClicked) {
    videos = [...originalVideos];
    initialSetup(
      "#262626",
      "#fff",
      "#fff",
      "#000",
      `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
    );
  }
};

favoriteMusics.onclick = function () {
  isClicked = !isClicked;

  if (isClicked === false) {
    videos = [...fav];
    initialSetup(
      "#fff",
      "#000",
      "#262626",
      "#fff",
      `<img src="./img/favorite.gif" class="w-[24px] mr-[7px]"/> Favorite`,
    );
  }
};

// Scrolling Function

function handleScroll(scrollTop) {
  if (scrollTop > 100) {
    header.style.background = "#ffffffff";
    header.style.boxShadow =
      "0 5px 20px rgb(0 9 128 / 4%), 0 7px 18px rgb(0 9 128 / 5%)";
  } else {
    header.style.background = "none";
    header.style.boxShadow = "none";
  }
}

wrapper.addEventListener("scroll", function () {
  handleScroll(wrapper.scrollTop);
});

window.addEventListener("scroll", function () {
  handleScroll(window.scrollY);
});

// Menu open button
menu.onclick = function () {
  sideBar.classList.add("sideActive");
  bottomPlay.classList.remove("z-[99]");
  bottomPlay.classList.add("z-10");
};

// Menu close button
closeMenu.onclick = function () {
  sideBar.classList.remove("sideActive");
  bottomPlay.classList.add("z-[99]");
  bottomPlay.classList.remove("z-10");
};

// Recognition

let recognition;
let textOfSpeech;

let speakButtons = document.querySelectorAll(".speak");

speakButtons.forEach((button) => {
  button.onclick = function () {
    recognition = new webkitSpeechRecognition();

    recognition.lang = selectLang.value === "bn" ? "bn-BD" : "en-US";
    if (!recognition) {
      alert("Not Supported In Your Browser");
    }
    recognition.interimResults = true;

    speakingDiv.innerHTML = `
      <div>
        <div
          style="animation: animatedVoice 2s infinite"
          class="shadow-inner shadow-xl border border-cyan-500 rounded-full"
        >
          <img
            class="w-[100px] border border-cyan-500 shadow-inner shadow-xl rounded-full"
            src="./img/speak.png"
            alt=""
          />
        </div>
        <h1 class="mt-6 text-center">Listening...</h1>
      </div>
    `;

    recognition.onresult = (e) => {
      speakingText.innerHTML = e.results[0][0].transcript;
      textOfSpeech = e.results[0][0].transcript;
      speakAgainBtn.style.display = "none";
      search.style.display = "block";
      speakAgainBtn.style.display = "block";
    };

    recognition.onspeechend = () => {
      recognition.stop();
      speakingDiv.innerHTML = `
        <div>
          <div class="shadow-inner shadow-xl border rounded-full">
            <img
              class="w-[100px] border border shadow-inner shadow-xl rounded-full"
              src="./img/speakAgain.png"
              alt=""
            />
          </div>
          <h1 class="mt-6 text-center">Speak Again</h1>
        </div>
      `;
      speakAgainBtn.style.display = "block";
    };

    recognition.onend = () => {
      speakingDiv.innerHTML = `
        <div>
          <div class="shadow-inner shadow-xl border rounded-full">
            <img
              class="w-[100px] border border shadow-inner shadow-xl rounded-full"
              src="./img/speakAgain.png"
              alt=""
            />
          </div>
          <h1 class="mt-6 text-center">Speak Again</h1>
        </div>
      `;
      speakAgainBtn.style.display = "block";
    };

    modalOfSpeach.style.display = "flex";
    sideBar.style.display = "none";
    recognition.start();
    speakingText.innerHTML = "Your Text Will Show Here.";
    speakAgainBtn.style.display = "none";
    search.style.display = "none";
  };
});

function initialRecognitionSetup() {
  if (recognition) {
    recognition.stop();
    modalOfSpeach.style.display = "none";
    speakingText.innerHTML = "Your Text Will Show Here.";
    speakAgainBtn.style.display = "none";
    search.style.display = "none";
  }
  speakAgainBtn.style.display = "none";
  search.style.display = "none";
}

stopSpeking.onclick = function () {
  sideBar.style.display = "block";
  initialRecognitionSetup();
};

search.onclick = function () {
  sideBar.style.display = "block";

  initialRecognitionSetup();

  fetchFunction(textOfSpeech);
  searchBar.value = textOfSpeech;

  if (window.innerWidth <= 1070) {
    sideBar.classList.add("sideActive");
  } else {
    sideBar.classList.remove("sideActive");
  }

  videos = [...originalVideos];
  isClicked = true;
  initialSetup(
    "#262626",
    "#fff",
    "#fff",
    "#000",
    `<img class="w-[24px] mr-[7px]" src="./img/music.gif" /> All Musics`,
  );
};
let currentLyrics = null;
let typingTimer = null;

/* ---------- VIEW TOGGLE ---------- */
function showLyricsView() {
  document.querySelector(".lyricsSearchResults").style.display = "none";
  document.getElementById("searchView").classList.add("hidden");
  document.getElementById("lyricsView").classList.remove("hidden");
}

function showSearchView() {
  document.querySelector(".lyricsSearchResults").style.display = "none";
  document.getElementById("lyricsView").classList.add("hidden");
  document.getElementById("searchView").classList.remove("hidden");
}

/* ---------- SEARCH INPUT ---------- */
document.getElementById("searchLyricsBar").addEventListener("input", (e) => {
  clearTimeout(typingTimer);
  const query = e.target.value.trim();
  const list = document.querySelector(".lyricsSearchResults");

  if (!query) {
    list.innerHTML = "";
    list.style.display = "none";
    return;
  }

  list.style.display = "block";
  list.innerHTML = `
    <li class="p-3 mt-12 text-gray-400 text-center">
      <ion-icon name="sync-outline" class="animate-spin"></ion-icon><br>
      Loading...
    </li>
  `;

  typingTimer = setTimeout(() => searchSongs(query), 500);
});

/* ---------- SEARCH API ---------- */
async function searchSongs(query) {
  const list = document.querySelector(".lyricsSearchResults");

  try {
    const res = await fetch(
      `https://lrclib.net/api/search?track_name=${encodeURIComponent(query)}`,
    );
    const data = await res.json();

    list.innerHTML = "";

    if (!Array.isArray(data) || data.length === 0) {
      list.innerHTML = `<li class="p-3 mt-12 text-gray-400 text-center">No result found</li>`;
      return;
    }

    data.forEach((song) => {
      const li = document.createElement("li");
      li.className =
        "p-3 cursor-pointer hover:bg-gray-100 flex justify-between items-center";

      li.innerHTML = `
        <span>${song.trackName} - ${song.artistName}</span>
        <ion-icon name="chevron-forward-sharp"></ion-icon>
      `;

      li.onclick = () => {
        // set lyrics image
        const lyrImg = document.getElementById("lyrImg");
        lyrImg.innerHTML = `
    <img
      class="
         w-[180px] h-[100px]
         md:w-[220px] md:h-[180px]
         rounded-md shadow-md
         object-cover"
      src="https://lyrics.lyricfind.com/SongPlaceHolder.svg"
      alt="Lyrics Cover"
    />
  `;

        // fetch lyrics
        fetchLyrics(song);
      };

      list.appendChild(li);
    });
  } catch {
    list.innerHTML = `<li class="p-3 text-red-400 text-center">Failed to load</li>`;
  }
}

/* ---------- CHART SONGS ARRAY ---------- */
const chartSongs = [
  {
    id: "8245591",
    song: "Khola Janala",
    artists: "Tahsin Ahmed, Ahmed Shakib",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaUppCToUrxo91agZeO1W7joytQRkn3U2j6w&s",
  },
  {
    id: "23775221",
    song: "Jodi Abar",
    artists: "Angel Noor",
    img: "https://t2.genius.com/unsafe/258x258/https%3A%2F%2Fimages.genius.com%2Fcc0b2b56293e719df14141cd1ff0fd03.1000x1000x1.png",
  },

  {
    id: "15026553",
    song: "Srotoshini",
    artists: "Sajir Ahmed Snigdho",
    img: "https://t2.genius.com/unsafe/258x258/https%3A%2F%2Fimages.genius.com%2Fb95f20c6da6be97ced7e428df4cf2f6a.500x500x1.jpg",
  },
  {
    id: "19726275",
    song: "Chuye Dekho Amay",
    artists: "Tanveer Evan",
    img: "https://t2.genius.com/unsafe/258x258/https%3A%2F%2Fimages.genius.com%2F56d5341be82dad278d245ef5cc8fa9d0.1000x1000x1.png",
  },

  {
    id: "7631835",
    song: "Onek kore pabo",
    artists: "Rano Mojumdar",
    img: "https://s.mxmcdn.net/images-storage/albums4/3/4/5/0/9/1/70190543_350_350.jpg",
  },

  {
    id: "23594560",
    song: "Kobitar Gaan",
    artists: "Hasan Joy",
    img: "https://i.scdn.co/image/ab67616d00001e023ad4fc61cbf1d6ba1228b9dc",
  },
];

/* ---------- RENDER CHART ---------- */
const chartList = document.getElementById("chartList");

chartSongs.forEach((item, index) => {
  const li = document.createElement("li");

  li.className =
    "bg-gray-50 m-2 md:flex items-center gap-3 p-3 border border-gray-200 shadow-sm rounded-md cursor-pointer text-xs text-center md:text-left hover:bg-gray-100";

  li.innerHTML = `
    <img src="${item.img}"
      class="w-[44px] h-[44px] border border-gray-400 shadow rounded mb-2 md:mb-0 mx-auto md:mx-0" />
    <div>
      <h1>${item.song}</h1>
      <p class="text-gray-400 mt-1 text-[9px] sm:text-xs">${item.artists}</p>
    </div>
  `;

  li.onclick = () => handleChartSelect(index);
  chartList.appendChild(li);
});

document.getElementById("searchAndPlay").onclick = () => {
  const title = document.getElementById("song").textContent.trim();
  const artist = document
    .getElementById("artists")
    .textContent.replace("Artists :", "")
    .trim();

  if (!title) return;

  document.getElementById("searchBar").value = `${title} ${artist}`;
  submit.onclick(); // search only

  if (window.innerWidth <= 1070) sideBar.classList.add("sideActive");
};

/* ---------- CHART CLICK ---------- */
function handleChartSelect(index) {
  const item = chartSongs[index];
  if (!item) return;

  fetch(`https://lrclib.net/api/get/${item.id}`)
    .then((res) => res.json())
    .then((data) => {
      const lines = data?.plainLyrics
        ? data.plainLyrics.split("\n").filter(Boolean)
        : ["Lyrics not available"];

      currentLyrics = {
        title: item.song,
        artist: item.artists,
        lines,
      };
      let lyrImg = document.getElementById("lyrImg");
      lyrImg.innerHTML = `<img
                      class="
         w-[100px] h-[100px]
         md:w-[220px] md:h-[180px]
         rounded-md shadow-md
         object-cover"
                      src=${item.img}
                      alt=""
                    />`;
      renderLyrics();
      showLyricsView();
    })
    .catch(() => alert("Lyrics not available"));
}

/* ---------- FETCH SEARCH LYRICS ---------- */
async function fetchLyrics(song) {
  try {
    const res = await fetch(`https://lrclib.net/api/get/${song.id}`);
    const data = await res.json();
    console.log(`${song.id}`);
    const lines = data?.plainLyrics
      ? data.plainLyrics.split("\n").filter(Boolean)
      : ["Lyrics not available"];

    currentLyrics = {
      title: song.trackName,
      artist: song.artistName,
      lines,
    };

    renderLyrics();
    showLyricsView();
  } catch {
    alert("Lyrics not available");
  }
}

/* ---------- RENDER LYRICS ---------- */
function renderLyrics() {
  const box = document.getElementById("lyricsBox");
  const song = document.getElementById("song");
  const artists = document.getElementById("artists");

  song.textContent = currentLyrics.title;
  artists.textContent = ` Artists : ${currentLyrics.artist}`;

  box.innerHTML = `
    <h2 class="font-semibold mb-1">${currentLyrics.title}</h2>
    <p class="text-xs text-gray-500">${currentLyrics.artist}</p>
    <hr class="mt-4 mb-6 text-gray-200" />
  `;

  currentLyrics.lines.forEach((line, i) => {
    const p = document.createElement("p");
    p.className = "text-sm text-gray-600";
    p.textContent = line;
    p.style.marginBottom = (i + 1) % 4 === 0 ? "18px" : "6px";
    box.appendChild(p);
  });

  box.innerHTML += `
    <hr class="mt-6 text-gray-200" />
    <p class="text-xs text-gray-400 mt-2">Lyrics provided by LRCLIB</p>
  `;
}

/* ---------- DOWNLOAD ---------- */
function downloadLyrics() {
  html2canvas(document.getElementById("lyricsBox"), {
    backgroundColor: "#fff",
    scale: 2,
    onclone: (doc) => {
      doc.getElementById("lyricsBox").style.cssText =
        "height:auto; max-height:none; overflow:visible; box-shadow:none; border:0; opacity:1; padding:30px; background:#fff";
    },
  }).then((canvas) => {
    const link = document.createElement("a");
    link.href = canvas.toDataURL("image/png");
    link.download = currentLyrics.title + ".png";
    link.click();
  });
}

// ===== BLUETOOTH / HEADSET / LOCK SCREEN CONTROLS =====
// Load this AFTER your main script.
(function () {
  if (!("mediaSession" in navigator)) return;

  // The YouTube iframe owns its own media session, so the page plays a
  // silent 10s loop to receive the headset buttons itself.
  function silentWavUrl(seconds) {
    const rate = 8000;
    const size = rate * seconds;
    const view = new DataView(new ArrayBuffer(44 + size));
    const text = (pos, s) =>
      [...s].forEach((c, i) => view.setUint8(pos + i, c.charCodeAt(0)));

    text(0, "RIFF");
    view.setUint32(4, 36 + size, true);
    text(8, "WAVEfmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, 1, true); // mono
    view.setUint32(24, rate, true);
    view.setUint32(28, rate, true);
    view.setUint16(32, 1, true);
    view.setUint16(34, 8, true); // 8-bit
    text(36, "data");
    view.setUint32(40, size, true);
    for (let i = 0; i < size; i++) view.setUint8(44 + i, 128); // silence

    return URL.createObjectURL(new Blob([view], { type: "audio/wav" }));
  }

  const silent = new Audio(silentWavUrl(10));
  silent.loop = true;

  const keepSession = () => silent.play().catch(() => {});

  function setState(playing) {
    navigator.mediaSession.playbackState = playing ? "playing" : "paused";
    if (playing) keepSession();
    else silent.pause();
  }

  function showSong() {
    const song = playingList[current];
    if (!song) return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: song.title,
      artist: song.channelTitle,
      artwork: [{ src: song.thumbnail, sizes: "320x180", type: "image/jpeg" }],
    });
  }

  function setActions() {
    const actions = {
      previoustrack: () => playSong(current - 1),
      nexttrack: () => playSong(current + 1),
      play: () => {
        if (player && playerReady) player.playVideo();
        setState(true);
      },
      pause: () => {
        if (player && playerReady) player.pauseVideo();
        setState(false);
      },
    };
    Object.entries(actions).forEach(([name, handler]) => {
      navigator.mediaSession.setActionHandler(name, handler);
    });
  }

  // Hook into your existing functions
  const originalPlaySong = playSong;
  playSong = function (index) {
    if (!playingList.length) return;
    keepSession();
    originalPlaySong(index);
    setActions();
    showSong();
  };

  const originalStateChange = onPlayerStateChange;
  onPlayerStateChange = function (e) {
    originalStateChange(e);
    if (e.data === YT.PlayerState.PLAYING) setState(true);
    if (e.data === YT.PlayerState.PAUSED) setState(false);
  };
})();
