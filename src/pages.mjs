// =====================================================================
//  CONFIGURACIÓN DE TODAS LAS PÁGINAS
//  Para cambiar textos, agregar o quitar videos: editá este archivo y corré
//      node build.mjs
//  Cada página vive en /<slug> y NO tiene ningún link hacia las otras.
// =====================================================================

export const contact = {
  whatsapp: "5492665048562",
  whatsappLabel: "+54 9 266 504-8562",
  discordUrl: "https://discord.com/users/1399408073554264105",
  discordUser: "camilothumbnails_95986",
  email: "mezaytuartec@gmail.com"
};

// helpers ------------------------------------------------------------
const yt = (id, title, tag, format = "short", ratio = "9/16") =>
  ({ title, tag, format, ratio, yt: id, poster: `assets/poster/yt-${id}.jpg` });
const local = (file, title, tag, format = "short", ratio = "9/16") =>
  ({ title, tag, format, ratio, src: `assets/video/${file}.mp4`, poster: `assets/poster/${file}.jpg` });

// textos que cambian poco, para no repetirlos en cada página
const t = (es, en) => ({ es, en });

// =====================================================================
export const pages = [

  /* ------------------------------ RAÍZ (sin trabajos) ------------------------------ */
  {
    slug: "",
    title: "Agencia de edición de video",
    desc: "Agencia de edición de video.",
    tabs: false,
    hero: [],
    videos: [],
    copy: {
      es: { eyebrow: "", h1: "Agencia de edición de video", sub: "Escríbenos y cuéntanos qué necesitas.", points: [] },
      en: { eyebrow: "", h1: "Video editing agency", sub: "Message us and tell us what you need.", points: [] }
    }
  },

  /* ------------------------------ GAMING ------------------------------ */
  {
    slug: "gaming",
    title: "Edición de videos de gaming",
    desc: "Edición de videos largos y shorts de Minecraft, Roblox y otros juegos.",
    tabs: true,                     // pestañas "Largos" / "Shorts"
    hero: [0, 1, 2],                // índices (de videos) que van en las 3 imágenes de arriba
    videos: [
      // shorts
      yt("xmTWqLA6zYg", "Why Royal Pear picked ME", "Minecraft"),
      yt("RLzq2Z0oPKo", "Can You Guess The Mob?", "Minecraft"),
      yt("lqfFaoC8IxA", "Roblox short", "Roblox"),
      // largos
      yt("80FpNPfHR9g", "Roblox", "Roblox", "long", "16/9"),
      yt("xnUcIZsT5dQ", "Minecraft", "Minecraft", "long", "16/9"),
      yt("n8jiHibemXs", "Gameplay", "Gaming", "long", "16/9"),
      local("usama-minecraft", "Minecraft highlight", "Minecraft", "long", "16/9")
    ],
    copy: {
      es: {
        eyebrow: "Gaming",
        h1: "Edición de videos de gaming",
        sub: "Editamos videos largos y shorts de Minecraft, Roblox y otros juegos. Aquí abajo hay algunos ejemplos.",
        points: [
          { t: "Videos largos", p: "Para YouTube, con cortes, zooms, efectos de sonido y música." },
          { t: "Shorts", p: "Verticales para Shorts, Reels y TikTok, con subtítulos." },
          { t: "Detalles", p: "Texto en pantalla, memes y sonidos que acompañan el ritmo del video." }
        ]
      },
      en: {
        eyebrow: "Gaming",
        h1: "Video editing for gaming channels",
        sub: "We edit long videos and shorts for Minecraft, Roblox and other games. Some examples below.",
        points: [
          { t: "Long videos", p: "For YouTube, with cuts, zooms, sound effects and music." },
          { t: "Shorts", p: "Vertical edits for Shorts, Reels and TikTok, with captions." },
          { t: "Details", p: "On-screen text, memes and sounds that follow the pace of the video." }
        ]
      }
    }
  },

  /* ------------------------------ CINEMATIC ------------------------------ */
  {
    slug: "cinematic",
    title: "Edición cinematográfica y documental",
    desc: "Shorts cinematográficos y documentales editados con cuidado en color, música y sonido.",
    tabs: false,
    hero: [1, 0, 2],
    videos: [
      local("gus-superman-cinematic", "Superman", "Cinematic"),
      local("gus-senna-winner", "Ayrton Senna", "Cinematic"),
      local("gus-mindset-champion", "The Mindset of a Champion", "Cinematic"),
      local("usama-documentary", "Documentary — Michael Button", t("Documental", "Documentary"), "long", "16/9")
    ],
    copy: {
      es: {
        eyebrow: "Cinematic y documental",
        h1: "Edición cinematográfica y documental",
        sub: "Videos con el color, la música y el sonido bien trabajados. Shorts motivacionales y un documental de dos minutos.",
        points: [
          { t: "Shorts cinematográficos", p: "Escenas, música y texto animado en formato vertical." },
          { t: "Documental", p: "Narración, imágenes y música armados en un video más largo." },
          { t: "Color y sonido", p: "Corrección de color y mezcla de audio en cada video." }
        ]
      },
      en: {
        eyebrow: "Cinematic & documentary",
        h1: "Cinematic and documentary editing",
        sub: "Videos with carefully worked color, music and sound. Motivational shorts and a two-minute documentary.",
        points: [
          { t: "Cinematic shorts", p: "Scenes, music and animated text in vertical format." },
          { t: "Documentary", p: "Narration, footage and music put together in a longer video." },
          { t: "Color and sound", p: "Color correction and audio mixing on every video." }
        ]
      }
    }
  },

  /* ------------------------------ PODCAST ------------------------------ */
  {
    slug: "podcast",
    title: "Edición de podcasts y entrevistas",
    desc: "Clips verticales de podcasts y entrevistas, y edición del video completo.",
    tabs: false,
    hero: [0, 1, 2],
    videos: [
      yt("9_B_wdwP7jE", "Podcast clip 1", t("Clip", "Clip")),
      yt("xXy_QthHB48", "Podcast clip 2", t("Clip", "Clip")),
      yt("mZ5Z8EuQ-4I", "Podcast clip 3", t("Clip", "Clip")),
      yt("nCpYBokPM-U", "The Reality of IPL", t("Video completo", "Full video"), "long", "16/9")
    ],
    copy: {
      es: {
        eyebrow: "Podcast y entrevistas",
        h1: "Edición de podcasts y entrevistas",
        sub: "Sacamos los mejores momentos de una conversación larga y los dejamos listos para publicar. También editamos el video completo.",
        points: [
          { t: "Clips verticales", p: "Los mejores momentos, con subtítulos grandes y fáciles de leer." },
          { t: "Video completo", p: "Edición de la entrevista o la charla entera para YouTube." },
          { t: "Subtítulos y gráficos", p: "Texto en pantalla para resaltar las ideas importantes." }
        ]
      },
      en: {
        eyebrow: "Podcasts & interviews",
        h1: "Podcast and interview editing",
        sub: "We pull the best moments out of a long conversation and get them ready to post. We also edit the full video.",
        points: [
          { t: "Vertical clips", p: "The best moments, with big captions that are easy to read." },
          { t: "Full video", p: "Editing of the whole interview or talk for YouTube." },
          { t: "Captions and graphics", p: "On-screen text to highlight the important ideas." }
        ]
      }
    }
  },

  /* ------------------------------ IA ------------------------------ */
  {
    slug: "ia",
    title: "Videos hechos con IA",
    desc: "Historias y videos cortos con imágenes y clips generados con inteligencia artificial.",
    tabs: false,
    hero: [0, 1, 2],
    videos: [
      yt("22aqE1Cfpm8", "Historia narrada", t("Historia", "Story")),
      yt("BmRZAwKqXhk", "Video con subtítulos", t("Historia", "Story")),
      yt("lZPiRIyT73c", "Video visual", t("Visual", "Visual"))
    ],
    copy: {
      es: {
        eyebrow: "Inteligencia artificial",
        h1: "Videos hechos con IA",
        sub: "Historias y videos cortos con imágenes y clips generados con inteligencia artificial, narrados y con subtítulos.",
        points: [
          { t: "Historias narradas", p: "Guion, voz y subtítulos sobre imágenes generadas." },
          { t: "Formato vertical", p: "Pensados para Shorts, Reels y TikTok." },
          { t: "Visuales a medida", p: "Imágenes y clips generados según el tema de cada video." }
        ]
      },
      en: {
        eyebrow: "Artificial intelligence",
        h1: "AI-generated videos",
        sub: "Stories and short videos made with AI-generated images and clips, narrated and captioned.",
        points: [
          { t: "Narrated stories", p: "Script, voice and captions over generated images." },
          { t: "Vertical format", p: "Made for Shorts, Reels and TikTok." },
          { t: "Custom visuals", p: "Images and clips generated for the topic of each video." }
        ]
      }
    }
  },

  /* ------------------------------ SHORTS Y REDES ------------------------------ */
  {
    slug: "shorts",
    title: "Edición de shorts y contenido para redes",
    desc: "Motion graphics, reels de lifestyle, videos de comentario y montajes en formato vertical.",
    tabs: false,
    hero: [0, 1, 2],
    videos: [
      local("sacchis-motion-graphics", "Motion graphics 1", "Motion graphics"),
      yt("AWWqIm_R6nw", "Motion graphics 2", "Motion graphics"),
      yt("nejejHEdjz0", "Motion graphics 3", "Motion graphics"),
      yt("dL1Q9hoT9Mk", "Motion graphics 4", "Motion graphics"),
      yt("D9uiYbj0HI8", "Reel de lifestyle", "Lifestyle"),
      yt("8defJsDvOvo", "Video de comentario", t("Comentario", "Commentary"), "short", "3/4"),
      yt("OIr3TLvebzQ", "Montaje", t("Montaje", "Montage"))
    ],
    copy: {
      es: {
        eyebrow: "Shorts y redes",
        h1: "Shorts y contenido para redes",
        sub: "Motion graphics, reels de lifestyle, videos de comentario y montajes. Todo en vertical, para Shorts, Reels y TikTok.",
        points: [
          { t: "Motion graphics", p: "Texto animado y gráficos que explican la idea." },
          { t: "Comentario", p: "Voz sobre clips, con subtítulos y cortes al ritmo del discurso." },
          { t: "Reels y montajes", p: "Edición rápida de lifestyle y montajes con música." }
        ]
      },
      en: {
        eyebrow: "Shorts & social",
        h1: "Shorts and social content",
        sub: "Motion graphics, lifestyle reels, commentary videos and montages. All vertical, for Shorts, Reels and TikTok.",
        points: [
          { t: "Motion graphics", p: "Animated text and graphics that explain the idea." },
          { t: "Commentary", p: "Voiceover on clips, with captions and cuts that follow the speech." },
          { t: "Reels and montages", p: "Quick lifestyle edits and montages set to music." }
        ]
      }
    }
  }
];
