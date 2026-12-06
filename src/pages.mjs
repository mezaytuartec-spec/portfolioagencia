// =====================================================================
//  CONFIGURACIÓN DE TODAS LAS PÁGINAS
//  Para cambiar textos, agregar o quitar videos: editá este archivo y corré
//      node build.mjs
//  Cada especialidad vive en /<slug> y NO tiene ningún link hacia las otras.
//  Solo la raíz (/) muestra todas juntas y linkea a cada una desde el pie.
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

  /* ------------------------------ RAÍZ: portfolio general con todas las especialidades ------------------------------ */
  {
    slug: "",
    home: true,                     // arma sola las secciones con los videos de todas las demás páginas
    title: "Edición de video",
    desc: "Edición de video: gaming, cinematic, podcasts, videos con IA, shorts y contenido para redes.",
    videos: [],
    copy: {
      es: { eyebrow: "", h1: "Edición de video para creadores y marcas", sub: "Gaming, cinematic, podcasts, videos con IA y shorts. Acá hay ejemplos de cada uno." },
      en: { eyebrow: "", h1: "Video editing for creators and brands", sub: "Gaming, cinematic, podcasts, AI videos and shorts. Here are examples of each." }
    }
  },

  /* ------------------------------ GAMING ------------------------------ */
  {
    slug: "gaming",
    title: "Edición de videos de gaming",
    desc: "Edición de videos largos y shorts de Minecraft, Roblox y otros juegos.",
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
        sub: "Editamos videos largos y shorts de Minecraft, Roblox y otros juegos. Aquí abajo hay algunos ejemplos."
      },
      en: {
        eyebrow: "Gaming",
        h1: "Video editing for gaming channels",
        sub: "We edit long videos and shorts for Minecraft, Roblox and other games. Some examples below."
      }
    }
  },

  /* ------------------------------ CINEMATIC ------------------------------ */
  {
    slug: "cinematic",
    title: "Edición cinematográfica y documental",
    desc: "Shorts cinematográficos y documentales editados con cuidado en color, música y sonido.",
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
        sub: "Videos con el color, la música y el sonido bien trabajados. Shorts motivacionales y un documental de dos minutos."
      },
      en: {
        eyebrow: "Cinematic & documentary",
        h1: "Cinematic and documentary editing",
        sub: "Videos with carefully worked color, music and sound. Motivational shorts and a two-minute documentary."
      }
    }
  },

  /* ------------------------------ PODCAST ------------------------------ */
  {
    slug: "podcast",
    title: "Edición de podcasts y entrevistas",
    desc: "Clips verticales de podcasts y entrevistas, y edición del video completo.",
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
        sub: "Sacamos los mejores momentos de una conversación larga y los dejamos listos para publicar. También editamos el video completo."
      },
      en: {
        eyebrow: "Podcasts & interviews",
        h1: "Podcast and interview editing",
        sub: "We pull the best moments out of a long conversation and get them ready to post. We also edit the full video."
      }
    }
  },

  /* ------------------------------ IA ------------------------------ */
  {
    slug: "ia",
    title: "Videos hechos con IA",
    desc: "Historias y videos cortos con imágenes y clips generados con inteligencia artificial.",
    videos: [
      yt("22aqE1Cfpm8", "Historia narrada", t("Historia", "Story")),
      yt("BmRZAwKqXhk", "Video con subtítulos", t("Historia", "Story")),
      yt("lZPiRIyT73c", "Video visual", t("Visual", "Visual"))
    ],
    copy: {
      es: {
        eyebrow: "Inteligencia artificial",
        h1: "Videos hechos con IA",
        sub: "Historias y videos cortos con imágenes y clips generados con inteligencia artificial, narrados y con subtítulos."
      },
      en: {
        eyebrow: "Artificial intelligence",
        h1: "AI-generated videos",
        sub: "Stories and short videos made with AI-generated images and clips, narrated and captioned."
      }
    }
  },

  /* ------------------------------ SHORTS Y REDES ------------------------------ */
  {
    slug: "shorts",
    title: "Edición de shorts y contenido para redes",
    desc: "Motion graphics, reels de lifestyle, videos de comentario y montajes en formato vertical.",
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
        sub: "Motion graphics, reels de lifestyle, videos de comentario y montajes. Todo en vertical, para Shorts, Reels y TikTok."
      },
      en: {
        eyebrow: "Shorts & social",
        h1: "Shorts and social content",
        sub: "Motion graphics, lifestyle reels, commentary videos and montages. All vertical, for Shorts, Reels and TikTok."
      }
    }
  }
];
