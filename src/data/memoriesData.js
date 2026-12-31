// Centralized media catalog for all uploaded photos, videos, and chapters across the site

export const PHOTOS_COLLECTION = [
  { id: 1, date: "2023", chapter: "beginnings", title: "Where my heart found its home ☕", location: "Somewhere beautiful", color: "#FFD6E3", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216621/img1.jpg" },
  { id: 8, date: "Best Friends Era", chapter: "beginnings", title: "Best friends making unforgettable memories together 👯‍♀️✨", location: "Gampola", color: "#FCD5CE", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788287822/img32.jpg" },
  { id: 12, date: "Best Friends Era", chapter: "beginnings", title: "Where it all began — best friends forever & always 🚗💕", location: "Our Beginning", color: "#FFF0F3", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788287822/img31.jpg" },
  { id: 4, date: "Special Moment", chapter: "beginnings", title: "Under a sky full of stars, I only saw you 🌌", location: "Somewhere beautiful", color: "#FDE2EA", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216623/img4.jpg" },

  { id: 2, date: "June 02, 2026", chapter: "june", title: "Every step with you feels like magic 🍁", location: "Lake Round", color: "#FFE5EC", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216622/img2.jpg" },
  { id: 3, date: "June 07, 2026", chapter: "june", title: "The day she said yes to me! 💍✨", location: "Lake Round (The day she said yes)", color: "#FFF0F3", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216622/img3.jpg" },
  { id: 5, date: "June 14, 2026", chapter: "june", title: "Love is sweeter every single day with you 🌹", location: "Badagamuwa Forest", color: "#FFCCD5", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216622/img5.jpg" },
  { id: 6, date: "June 14, 2026", chapter: "june", title: "Making sweet memories in the woods 🍃", location: "Badagamuwa Forest", color: "#FFF5F7", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216622/img6.jpg" },
  { id: 7, date: "June 14, 2026", chapter: "june", title: "Sunsets are prettiest when I hold your hand 🌅", location: "Badagamuwa Forest", color: "#FFE3E9", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216616/img7.jpg" },
  { id: 9, date: "June 28, 2026", chapter: "june", title: "My favorite partner in everything 💖", location: "Pangala", color: "#FEC89A", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216617/img9.jpg" },
  { id: 10, date: "June 28, 2026", chapter: "june", title: "A thousand lifetimes, still choosing you 🎆", location: "Pangala", color: "#FFD6E3", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216617/img10.jpg" },
  { id: 11, date: "June 28, 2026", chapter: "june", title: "Blossoms bloom, but you outshine them all 🌸", location: "Pangala", color: "#FFE5EC", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216618/img11.jpg" },
  { id: 30, date: "June 28, 2026", chapter: "june", title: "Our forever started blooming right here ✨", location: "Pangala", color: "#FFF0F3", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788221979/img30.jpg" },

  { id: 13, date: "July 04, 2026", chapter: "july", title: "You light up my life brighter than fireworks 🎇", location: "Giriulla", color: "#FDE2EA", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216618/img13.jpg" },
  { id: 14, date: "July 04, 2026", chapter: "july", title: "Cozy moments & endless giggles 📚", location: "Giriulla", color: "#FFCCD5", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216618/img14.jpg" },
  { id: 15, date: "July 11, 2026", chapter: "july", title: "Exploring Kandy hand in hand 🏞️", location: "Kandy", color: "#FFF5F7", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216620/img15.jpg" },
  { id: 16, date: "July 11, 2026", chapter: "july", title: "Written in the stars, sealed with my heart 💌", location: "Kandy", color: "#FFE3E9", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216619/img16.jpg" },
  { id: 17, date: "July 11, 2026", chapter: "july", title: "In the city of love with the love of my life 🏰", location: "Kandy", color: "#FCD5CE", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216620/img17.jpg" },
  { id: 18, date: "July 11, 2026", chapter: "july", title: "Golden hour hits different in your arms ⛵", location: "Kandy", color: "#FEC89A", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216617/img18.jpg" },
  { id: 19, date: "July 18, 2026", chapter: "july", title: "You bring color into my entire world 🌼", location: "Mankada", color: "#FFD6E3", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216617/img19.jpg" },
  { id: 20, date: "July 25, 2026", chapter: "july", title: "Home & Family - A Very Special Day 🏠✨", location: "Home/Family (Special Day)", color: "#FFE5EC", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216617/img20.jpg" },
  { id: 21, date: "July 25, 2026", chapter: "july", title: "My favorite melody is the sound of your laugh 🎶", location: "Home/Family", color: "#FFF0F3", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216618/img21.jpg" },
  { id: 22, date: "July 25, 2026", chapter: "july", title: "Sweet treats & even sweeter moments 🍦", location: "Home/Family", color: "#FDE2EA", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216618/img22.jpg" },

  { id: 23, date: "August 01, 2026", chapter: "august", title: "Stargazing at the Planetarium with my universe 🌌", location: "Planetarium", color: "#FFCCD5", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216619/img23.jpg" },
  { id: 24, date: "August 09, 2026", chapter: "august", title: "Late night talks that make my heart melt 💖", location: "Home/Family", color: "#FFF5F7", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216620/img24.jpg" },
  { id: 25, date: "August 16, 2026", chapter: "august", title: "Mountain breeze & your hand in mine 🍎", location: "Kandy", color: "#FFE3E9", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216620/img25.jpg" },
  { id: 26, date: "August 16, 2026", chapter: "august", title: "Stepping into forever, side by side 🥂", location: "Kandy", color: "#FCD5CE", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216620/img26.jpg" },
  { id: 27, date: "August 16, 2026", chapter: "august", title: "Flowers for the flower of my heart 💐", location: "Kandy", color: "#FEC89A", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216620/img27.jpg" },
  { id: 29, date: "August 16, 2026", chapter: "august", title: "Your smile is my favorite view in the world 😊", location: "Kandy", color: "#FFE5EC", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216621/img29.jpg" },
  { id: 28, date: "August 25, 2026", chapter: "august", title: "Looking deep into your beautiful eyes 🕯️", location: "Kurunegala", color: "#FFD6E3", image: "https://res.cloudinary.com/keklxcys/image/upload/v1788216620/img28.jpg" }
];

export const VIDEOS_COLLECTION = [
  { id: 1, chapter: "beginnings", date: "2026 Moments", location: "Our Story", title: "Your giggles are my favorite sound in the world 🗼", duration: "0:24", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216656/vid1.mp4" },
  { id: 2, chapter: "beginnings", date: "2026 Moments", location: "Our Story", title: "Chasing waves & holding you close 🌅", duration: "0:30", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216658/vid2.mp4" },
  { id: 3, chapter: "june", date: "June 2026", location: "Sweet Adventures", title: "Flour on our noses, love in our hearts 🥞", duration: "0:18", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216663/vid3.mp4" },
  { id: 4, chapter: "june", date: "June 2026", location: "Road Trips", title: "Singing out loud with the windows down 🎶", duration: "0:45", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216655/vid4.mp4" },
  { id: 5, chapter: "june", date: "June 2026", location: "Rainy Days", title: "Let it rain, as long as I get to dance with you 🌧️", duration: "0:28", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216656/vid5.mp4" },
  { id: 6, chapter: "june", date: "June 2026", location: "Sweet Bites", title: "Sharing sweet bites & sweeter giggles 🍦", duration: "0:15", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216660/vid6.mp4" },
  { id: 7, chapter: "july", date: "July 2026", location: "Under the Stars", title: "Counting stars, but I already found my universe 🌌", duration: "0:35", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216658/vid7.mp4" },
  { id: 8, chapter: "july", date: "July 2026", location: "Our Adventures", title: "Every adventure is magic with my favorite human ✨", duration: "0:22", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216655/vid8.mp4" },
  { id: 9, chapter: "july", date: "July 2026", location: "Midnight Magic", title: "Counting down to midnight in your arms 🎆", duration: "0:40", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216662/vid9.mp4" },
  { id: 10, chapter: "july", date: "July 2026", location: "Holding Hands", title: "Thrill rides & holding hands tight 🎡", duration: "0:32", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216667/vid10.mp4" },
  { id: 11, chapter: "july", date: "July 2026", location: "Sweetest Days", title: "Sweetest moments making memories with you 🎂", duration: "0:20", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216655/vid11.mp4" },
  { id: 12, chapter: "august", date: "August 2026", location: "Pure Joy", title: "Pure joy & happiest smiles with you 🐶", duration: "0:16", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216664/vid12.mp4" },
  { id: 13, chapter: "august", date: "August 2026", location: "Warm Evenings", title: "Warm glow & your softest smile 🪵", duration: "0:26", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216659/vid13.mp4" },
  { id: 14, chapter: "august", date: "August 2026", location: "In Your Arms", title: "Your hug warms my whole soul ❄️", duration: "0:33", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216666/vid14.mp4" },
  { id: 15, chapter: "august", date: "August 2026", location: "Dreaming Ahead", title: "Dreaming of our future together 🌸", duration: "0:29", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216658/vid15.mp4" },
  { id: 16, chapter: "finale", date: "2026 → 2027", location: "Forever & Always", title: "You and me, forever & always infinity 💖", duration: "0:50", videoUrl: "https://res.cloudinary.com/keklxcys/video/upload/v1788216656/vid16.mp4" }
];

export const RECAP_CHAPTERS = [
  { id: "beginnings", label: "Chapter I", title: "Where Our Hearts First Met", subtitle: "From best friends to soulmates ✨" },
  { id: "june", label: "Chapter II", title: "The Month You Said Yes", subtitle: "June 2026 • Lake Round, Badagamuwa & Pangala 💍" },
  { id: "july", label: "Chapter III", title: "Golden Days & Kandy Magic", subtitle: "July 2026 • Giriulla, Kandy, Mankada & Home 🏰" },
  { id: "august", label: "Chapter IV", title: "Stargazing Into Forever", subtitle: "August 2026 • Planetarium, Kandy & Kurunegala 🌌" },
  { id: "finale", label: "Chapter V", title: "Into 2027, Hand in Hand", subtitle: "And I Will Always Love You 🎆" }
];

// Build an interleaved cinematic timeline combining ALL 30 photos + ALL 16 videos (46 total moments!)
// Alternates 2 photos then 1 video within each chapter so the recap film feels dynamic and alive.
export function buildFullRecapReel() {
  const reel = [];

  for (const chapter of RECAP_CHAPTERS) {
    const chPhotos = PHOTOS_COLLECTION.filter((p) => p.chapter === chapter.id).map((p) => ({
      ...p,
      type: "photo",
      key: `photo-${p.id}`,
      chapterLabel: chapter.label,
      chapterTitle: chapter.title,
      chapterSubtitle: chapter.subtitle,
      src: p.image
    }));

    const chVideos = VIDEOS_COLLECTION.filter((v) => v.chapter === chapter.id).map((v) => ({
      ...v,
      type: "video",
      key: `video-${v.id}`,
      chapterLabel: chapter.label,
      chapterTitle: chapter.title,
      chapterSubtitle: chapter.subtitle,
      src: v.videoUrl
    }));

    let pi = 0;
    let vi = 0;
    while (pi < chPhotos.length || vi < chVideos.length) {
      if (pi < chPhotos.length) reel.push(chPhotos[pi++]);
      if (pi < chPhotos.length) reel.push(chPhotos[pi++]);
      if (vi < chVideos.length) reel.push(chVideos[vi++]);
    }
  }

  return reel;
}

export const FULL_RECAP_REEL = buildFullRecapReel();
