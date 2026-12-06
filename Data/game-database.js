const gamesDatabase = [
    {
        id: "prototech",
        title: "Prototech (2025)",
        genre: "Horror Survival • Puzzle • Atmospheric",
        description: "Prototech adalah game stealth horror \
        berbasis cerita yang akan membawa pemain kedalam sebuah sekolah \
        dimana sebagian besar teknologi canggih Prototech, telah mengambil \
        alih peran manusia di dunia pendidikan dengan cara yang misterius. \
        Tidak semua sistem yang canggih akan luput dari konsekuensinya, dan hal \
        itulah yang akan dihadapi player dalam cerita ini.",
        status: "In Development",
        game_logo: "../Aset/prototech_logo.png",
        main_capsule: "../Aset/prototech_main_capsule.png",
        vertical_capsule: "../Aset/prototech_vertical_capsule.png",
        screenshot: ["../Aset/prototech_screenshot1.png", 
            "../Aset/prototech_screenshot2.png", 
            "../Aset/prototech_screenshot3.png", 
            "../Aset/prototech_screenshot4.png"],
        video_trailer: "https://www.youtube.com/embed/0g1J6k5r7xM",
        demo_embed: "https://itch.io/embed-upload/18173901?color=ffe762",
        steam_link: "",
        color_style: {
            "bg-color": "#0f0d0c",
            "font-color": "#f8f7f5"
        }
    },
    {
        id: "marble-storm",
        title: "Marble Storm (2025)",
        genre: "Arcade • Simulator • Roguelite",
        description: "Marble storm is a physics-based roguelite where classic \
        marble battles meet modern deck-building mechanics. It blends this with the \
        roguelite genre, creating a gaming experience that is more suspenseful, exciting, \
        and modern. Marble Storm is a physics-based roguelite where classic marble battles \
        meet modern deck-building mechanics.",
        status: "In Development",
        game_logo: "../Aset/marble-storm_logo.png",
        main_capsule: "../Aset/marble-storm_main_capsule.png",
        vertical_capsule: "../Aset/marble_storm_vertical_capsule.png",
        screenshot: ["../Aset/marble-storm_screenshot1.png", 
            "../Aset/marble-storm_screenshot2.png", 
            "../Aset/marble-storm_screenshot3.png", 
            "../Aset/marble-storm_screenshot4.png"],
        video_trailer: "https://www.youtube.com/embed/0g1J6k5r7xM",
        demo_embed: "https://itch.io/embed-upload/18173901?color=ffe762",
        steam_link: "",
        color_style: {
            "bg-color": "#F7E800",
            "font-color": "#37291C"
        }
    },
    {
        id: "split-by-distance",
        title: "Split by Distance (2025)",
        genre: "Puzzle • Coop Multiplayer • Cozy",
        description: "Split by Distance is a co-op multiplayer game where players \
        must work together to navigate through a series of challenging levels. The game \
        emphasizes teamwork and communication, as players must split up and cover different \
        areas to achieve their objectives. With its unique mechanics and engaging gameplay, \
        Split by Distance offers a fresh take on cooperative gaming.",
        status: "In Development",
        game_logo: "../Aset/split-by-distance_logo.png",
        main_capsule: "../Aset/split-by-distance_main_capsule.png",
        vertical_capsule: "../Aset/sbd_vertical_capsule.png",
        screenshot: ["../Aset/split-by-distance_screenshot1.png", 
            "../Aset/split-by-distance_screenshot2.png", 
            "../Aset/split-by-distance_screenshot3.png", 
            "../Aset/split-by-distance_screenshot4.png"],
        video_trailer: "https://www.youtube.com/embed/0g1J6k5r7xM",
        demo_embed: "https://itch.io/embed-upload/18173901?color=ffe762",
        steam_link: "",
        color_style: {
            "bg-color": "#FFFFFF",
            "font-color": "#37291C"
        }
    },
    {
        id: "eternal-cropper",
        title: "Eternal Cropper (2025)",
        genre: "Survival • Management • Tower Defense",
        description: "Eternal Cropper is a game that combines elements of survival, management, \
        and tower defense. Players must cultivate crops, manage resources, and defend their farm \
        from various threats. The game challenges players to balance their time and strategy to \
        ensure the survival and prosperity of their farm.",
        status: "In Development",
        game_logo: "../Aset/eternal-cropper_logo.png",
        main_capsule: "../Aset/eternal-cropper_main_capsule.png",
        vertical_capsule: "../Aset/eternal_cropper_vertical_capsule.png",
        screenshot: ["../Aset/eternal-cropper_screenshot1.png", 
            "../Aset/eternal-cropper_screenshot2.png", 
            "../Aset/eternal-cropper_screenshot3.png", 
            "../Aset/eternal-cropper_screenshot4.png"],
        video_trailer: "https://www.youtube.com/embed/0g1J6k5r7xM",
        demo_embed: "https://itch.io/embed-upload/18173901?color=ffe762",
        steam_link: "",
        color_style: {
            "bg-color": "#5C4229",
            "font-color": "#FFFFFF"
        }
    },
]

const newsDatabase = [
    {
        id: "marble-storm-v1.3",
        gameId: "marble-storm",
        version: "v1.3",
        title: "New Game Release: Marble Storm",
        date: "15 Juni 2025",
        summary: "Added some good stuff to the game, including new levels, improved graphics, and enhanced gameplay mechanics.",
        image: ["../Aset/News/marble_storm_news1.png", "../Aset/image 6.png","../Aset/image 6.png"],
        content: "We are thrilled to announce the release of our latest game, Marble Storm! \
        This physics-based roguelite combines classic marble battles with modern deck-building mechanics. \
        Get ready for an exciting and suspenseful gaming experience. Check it out now!"
    },
    {
        id: "prototech-v1.1",
        gameId: "prototech",
        version: "v1.1",
        title: "New Update! CCTV and MART mechanics",
        date: "2 Agustus 2026",
        summary: "Added mechanics detailing and cctv feature with monitor",
        image: ["../Aset/News/prototech_news1.png"],
        content: "Finally we added this mechanics, where this could be one of several last update for demo. \
        We want tell you that demo will outcome to steam at November, so meet you there!"
    },
    {
        id: "marble-storm-v1.3",
        gameId: "marble-storm",
        version: "v1.3",
        title: "New Game Release: Marble Storm",
        date: "15 Juni 2025",
        summary: "Added some good stuff to the game, including new levels, improved graphics, and enhanced gameplay mechanics.",
        image: ["../Aset/News/marble_storm_news1.png"],
        content: "We are thrilled to announce the release of our latest game, Marble Storm! \
        This physics-based roguelite combines classic marble battles with modern deck-building mechanics. \
        Get ready for an exciting and suspenseful gaming experience. Check it out now!"
    },
    {
        id: "prototech-v1.1",
        gameId: "prototech",
        version: "v1.1",
        title: "New Update! CCTV and MART mechanics",
        date: "2 Agustus 2026",
        summary: "Added mechanics detailing and cctv feature with monitor",
        image: ["../Aset/News/prototech_news1.png"],
        content: "Finally we added this mechanics, where this could be one of several last update for demo. \
        We want tell you that demo will outcome to steam at November, so meet you there!"
    }
]