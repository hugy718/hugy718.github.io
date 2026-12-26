/* The map room reads its plates from this list, in this order.
   Maps of the same city sit together, oldest first, so they can be compared.
   That is the order of the grid; flipping through goes by year instead.
   To add a map, copy one { ... } block and change the values.

   image   picture shown in the gallery, about 960px wide
   large   bigger picture shown when the plate is opened
   width, height   size of the picture in pixels (only the proportions matter)
   source  the page the map comes from
   note    optional: why you like it, or what to look for
   year    the period slider uses (and flipping through is sorted by) the first four-digit year written here
   tags    the Place and Kind filters are made from these. A map can have
           several of each. A new tag shows up by itself, so just spell it
           the same way each time.                                             */

window.MAPS = [
  {
    title: "Plan of the Town of Singapore",
    maker: "Lieutenant Philip Jackson",
    year: "drawn 1822, published 1828",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/Plan_of_the_Town_of_Singapore_%281822%29_by_Lieutenant_Philip_Jackson_original.jpg/960px-Plan_of_the_Town_of_Singapore_%281822%29_by_Lieutenant_Philip_Jackson_original.jpg",
    large: "https://upload.wikimedia.org/wikipedia/commons/b/bc/Plan_of_the_Town_of_Singapore_%281822%29_by_Lieutenant_Philip_Jackson_original.jpg",
    width: 1846, height: 1127,
    source: "https://commons.wikimedia.org/wiki/File:Plan_of_the_Town_of_Singapore_(1822)_by_Lieutenant_Philip_Jackson_original.jpg",
    note: "",
    tags: { place: ["Singapore", "Southeast Asia"], kind: ["Town plan"] }
  },
  {
    title: "Plan of the British Settlement of Singapore",
    maker: "Published by John Crawfurd",
    year: "1828",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Plan_of_the_British_settlement_of_Singapore_published_1828.jpg/960px-Plan_of_the_British_settlement_of_Singapore_published_1828.jpg",
    large: "https://upload.wikimedia.org/wikipedia/commons/4/44/Plan_of_the_British_settlement_of_Singapore_published_1828.jpg",
    width: 1566, height: 2035,
    source: "https://commons.wikimedia.org/wiki/File:Plan_of_the_British_settlement_of_Singapore_published_1828.jpg",
    note: "",
    tags: { place: ["Singapore", "Southeast Asia"], kind: ["Town plan", "Regional map"] }
  },
  {
    title: "Sumatra and the Straits of Malacca",
    maker: "Sebastian Münster",
    year: "1580",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Map_of_Singapore%2C_Sumatra%2C_Malaysia%2C_Straits_of_Malacca_by_Sebastian_M%C3%BCnster.jpg/960px-Map_of_Singapore%2C_Sumatra%2C_Malaysia%2C_Straits_of_Malacca_by_Sebastian_M%C3%BCnster.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ec/Map_of_Singapore%2C_Sumatra%2C_Malaysia%2C_Straits_of_Malacca_by_Sebastian_M%C3%BCnster.jpg/1920px-Map_of_Singapore%2C_Sumatra%2C_Malaysia%2C_Straits_of_Malacca_by_Sebastian_M%C3%BCnster.jpg",
    width: 8922, height: 7669,
    source: "https://commons.wikimedia.org/wiki/File:Map_of_Singapore,_Sumatra,_Malaysia,_Straits_of_Malacca_by_Sebastian_M%C3%BCnster.jpg",
    note: "",
    tags: { place: ["Southeast Asia"], kind: ["Regional map"] }
  },
  {
    title: "Batavia, now Jakarta",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8a/Batavia_MKL_Bd._2_1890_%28131578766%29.jpg/960px-Batavia_MKL_Bd._2_1890_%28131578766%29.jpg",
    large: "https://upload.wikimedia.org/wikipedia/commons/8/8a/Batavia_MKL_Bd._2_1890_%28131578766%29.jpg",
    width: 1402, height: 1284,
    source: "https://commons.wikimedia.org/wiki/File:Batavia_MKL_Bd._2_1890_(131578766).jpg",
    note: "",
    tags: { place: ["Jakarta", "Southeast Asia"], kind: ["Town plan", "Regional map"] }
  },
  {
    title: "Bangkok and the river to the sea",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Bangkok_MKL_Bd._2_1890_%28131578349%29.jpg/960px-Bangkok_MKL_Bd._2_1890_%28131578349%29.jpg",
    large: "https://upload.wikimedia.org/wikipedia/commons/f/f9/Bangkok_MKL_Bd._2_1890_%28131578349%29.jpg",
    width: 976, height: 1629,
    source: "https://commons.wikimedia.org/wiki/File:Bangkok_MKL_Bd._2_1890_(131578349).jpg",
    note: "",
    tags: { place: ["Bangkok", "Southeast Asia"], kind: ["Regional map"] }
  },
  {
    title: "Vienna",
    maker: "W. B. Clarke, for the Society for the Diffusion of Useful Knowledge",
    year: "1833",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/1833_map_of_Vienna_by_by_the_SDUK.jpg/960px-1833_map_of_Vienna_by_by_the_SDUK.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/1833_map_of_Vienna_by_by_the_SDUK.jpg/1920px-1833_map_of_Vienna_by_by_the_SDUK.jpg",
    width: 9126, height: 7876,
    source: "https://commons.wikimedia.org/wiki/File:1833_map_of_Vienna_by_by_the_SDUK.jpg",
    note: "",
    tags: { place: ["Vienna", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Vienna",
    maker: "Joseph Meyer",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/1844_map_of_Vienna_by_Joseph_Meyer.jpg/960px-1844_map_of_Vienna_by_Joseph_Meyer.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/1844_map_of_Vienna_by_Joseph_Meyer.jpg/1920px-1844_map_of_Vienna_by_Joseph_Meyer.jpg",
    width: 8243, height: 10294,
    source: "https://commons.wikimedia.org/wiki/File:1844_map_of_Vienna_by_Joseph_Meyer.jpg",
    note: "",
    tags: { place: ["Vienna", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Vienna, inner city",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/1905-Wien-Meyers.jpg/960px-1905-Wien-Meyers.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/1905-Wien-Meyers.jpg/1920px-1905-Wien-Meyers.jpg",
    width: 3834, height: 4640, /* really 4845: a little less keeps the scan's black edge out of the gallery */
    source: "https://commons.wikimedia.org/wiki/File:1905-Wien-Meyers.jpg",
    note: "",
    tags: { place: ["Vienna", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Berlin",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Meyers_b2_s0752a.jpg/960px-Meyers_b2_s0752a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/be/Meyers_b2_s0752a.jpg/1920px-Meyers_b2_s0752a.jpg",
    width: 2048, height: 1670,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b2_s0752a.jpg",
    note: "",
    tags: { place: ["Berlin", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Berlin and its surroundings",
    maker: "Meyers Konversations-Lexikon, 5th edition",
    year: "1894",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Umgebung_von_Berlin_Meyers_Konversationslexikon_1894.jpg/960px-Umgebung_von_Berlin_Meyers_Konversationslexikon_1894.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Umgebung_von_Berlin_Meyers_Konversationslexikon_1894.jpg/1920px-Umgebung_von_Berlin_Meyers_Konversationslexikon_1894.jpg",
    width: 3200, height: 2500,
    source: "https://commons.wikimedia.org/wiki/File:Umgebung_von_Berlin_Meyers_Konversationslexikon_1894.jpg",
    note: "",
    tags: { place: ["Berlin", "Europe"], kind: ["Regional map"] }
  },
  {
    title: "Berlin and its surroundings",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "about 1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Berlin_1905_Meyers_Konversationslexikon_6._Auflage.jpg/960px-Berlin_1905_Meyers_Konversationslexikon_6._Auflage.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Berlin_1905_Meyers_Konversationslexikon_6._Auflage.jpg/1920px-Berlin_1905_Meyers_Konversationslexikon_6._Auflage.jpg",
    width: 9488, height: 7192,
    source: "https://commons.wikimedia.org/wiki/File:Berlin_1905_Meyers_Konversationslexikon_6._Auflage.jpg",
    note: "",
    tags: { place: ["Berlin", "Europe"], kind: ["Regional map"] }
  },
  {
    title: "Berlin, inner city",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Berlin_Innere_Stadt_Meyers_gro%C3%9Fes_Konversationslexikon_6._Auflage_1905.jpg/960px-Berlin_Innere_Stadt_Meyers_gro%C3%9Fes_Konversationslexikon_6._Auflage_1905.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Berlin_Innere_Stadt_Meyers_gro%C3%9Fes_Konversationslexikon_6._Auflage_1905.jpg/1920px-Berlin_Innere_Stadt_Meyers_gro%C3%9Fes_Konversationslexikon_6._Auflage_1905.jpg",
    width: 4422, height: 3461,
    source: "https://commons.wikimedia.org/wiki/File:Berlin_Innere_Stadt_Meyers_gro%C3%9Fes_Konversationslexikon_6._Auflage_1905.jpg",
    note: "",
    tags: { place: ["Berlin", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Berlin, inner city",
    maker: "Meyers Kleines Konversations-Lexikon, 7th edition",
    year: "1908",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Berlin_Innere_Stadt_Meyers_kleines_Konversationslexikon_7._Auflage_1908.jpg/960px-Berlin_Innere_Stadt_Meyers_kleines_Konversationslexikon_7._Auflage_1908.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Berlin_Innere_Stadt_Meyers_kleines_Konversationslexikon_7._Auflage_1908.jpg/1920px-Berlin_Innere_Stadt_Meyers_kleines_Konversationslexikon_7._Auflage_1908.jpg",
    width: 4008, height: 3196,
    source: "https://commons.wikimedia.org/wiki/File:Berlin_Innere_Stadt_Meyers_kleines_Konversationslexikon_7._Auflage_1908.jpg",
    note: "",
    tags: { place: ["Berlin", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Hamburg and Altona",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "about 1887",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Meyers_b8_s0039a.jpg/960px-Meyers_b8_s0039a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Meyers_b8_s0039a.jpg/1920px-Meyers_b8_s0039a.jpg",
    width: 3096, height: 1721,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b8_s0039a.jpg",
    note: "",
    tags: { place: ["Hamburg", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Hamburg and its surroundings",
    maker: "Meyers Konversations-Lexikon, 5th edition",
    year: "1898",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Hamburg_1898_Meyers_5._Aufl..jpg/960px-Hamburg_1898_Meyers_5._Aufl..jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/16/Hamburg_1898_Meyers_5._Aufl..jpg/1920px-Hamburg_1898_Meyers_5._Aufl..jpg",
    width: 3176, height: 2480,
    source: "https://commons.wikimedia.org/wiki/File:Hamburg_1898_Meyers_5._Aufl..jpg",
    note: "",
    tags: { place: ["Hamburg", "Europe"], kind: ["Regional map"] }
  },
  {
    title: "Hamburg and its surroundings",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Hamburg_1905_Meyers_6._Aufl..jpg/960px-Hamburg_1905_Meyers_6._Aufl..jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/57/Hamburg_1905_Meyers_6._Aufl..jpg/1920px-Hamburg_1905_Meyers_6._Aufl..jpg",
    width: 3193, height: 2479,
    source: "https://commons.wikimedia.org/wiki/File:Hamburg_1905_Meyers_6._Aufl..jpg",
    note: "",
    tags: { place: ["Hamburg", "Europe"], kind: ["Regional map"] }
  },
  {
    title: "Hanover",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1888",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Hannover_Stadtplan_1888_Meyers_Konversations-Lexikon_4._Auflage_Band_8_Seite_138a%2B138b.jpg/960px-Hannover_Stadtplan_1888_Meyers_Konversations-Lexikon_4._Auflage_Band_8_Seite_138a%2B138b.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Hannover_Stadtplan_1888_Meyers_Konversations-Lexikon_4._Auflage_Band_8_Seite_138a%2B138b.jpg/1920px-Hannover_Stadtplan_1888_Meyers_Konversations-Lexikon_4._Auflage_Band_8_Seite_138a%2B138b.jpg",
    width: 5301, height: 6840,
    source: "https://commons.wikimedia.org/wiki/File:Hannover_Stadtplan_1888_Meyers_Konversations-Lexikon_4._Auflage_Band_8_Seite_138a%2B138b.jpg",
    note: "",
    tags: { place: ["Hanover", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Hanover",
    maker: "Meyers Konversations-Lexikon, 5th edition",
    year: "1895",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Hannover_Stadtplan_1895_Meyers_Konversations-Lexikon_5._Auflage_Band_8_Seite_350a2.jpg/960px-Hannover_Stadtplan_1895_Meyers_Konversations-Lexikon_5._Auflage_Band_8_Seite_350a2.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Hannover_Stadtplan_1895_Meyers_Konversations-Lexikon_5._Auflage_Band_8_Seite_350a2.jpg/1920px-Hannover_Stadtplan_1895_Meyers_Konversations-Lexikon_5._Auflage_Band_8_Seite_350a2.jpg",
    width: 4252, height: 5476,
    source: "https://commons.wikimedia.org/wiki/File:Hannover_Stadtplan_1895_Meyers_Konversations-Lexikon_5._Auflage_Band_8_Seite_350a2.jpg",
    note: "",
    tags: { place: ["Hanover", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Dresden",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "about 1885",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Meyers_b5_s0141a.jpg/960px-Meyers_b5_s0141a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Meyers_b5_s0141a.jpg/1920px-Meyers_b5_s0141a.jpg",
    width: 2048, height: 2558,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b5_s0141a.jpg",
    note: "",
    tags: { place: ["Dresden", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Dresden",
    maker: "Meyers Konversations-Lexikon, 5th edition",
    year: "about 1895",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Dresden_Map_1895.jpg/960px-Dresden_Map_1895.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Dresden_Map_1895.jpg/1920px-Dresden_Map_1895.jpg",
    width: 2938, height: 3758,
    source: "https://commons.wikimedia.org/wiki/File:Dresden_Map_1895.jpg",
    note: "",
    tags: { place: ["Dresden", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Munich",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Meyers_b11_s0873a.jpg/960px-Meyers_b11_s0873a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/63/Meyers_b11_s0873a.jpg/1920px-Meyers_b11_s0873a.jpg",
    width: 2048, height: 1680,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b11_s0873a.jpg",
    note: "",
    tags: { place: ["Munich", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Munich",
    maker: "Meyers Konversations-Lexikon, 5th edition",
    year: "1893",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Stadtplan_M%C3%BCnchen_aus_Meyers_Konversationslexikon_1893.jpg/960px-Stadtplan_M%C3%BCnchen_aus_Meyers_Konversationslexikon_1893.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/10/Stadtplan_M%C3%BCnchen_aus_Meyers_Konversationslexikon_1893.jpg/1920px-Stadtplan_M%C3%BCnchen_aus_Meyers_Konversationslexikon_1893.jpg",
    width: 3382, height: 2734,
    source: "https://commons.wikimedia.org/wiki/File:Stadtplan_M%C3%BCnchen_aus_Meyers_Konversationslexikon_1893.jpg",
    note: "",
    tags: { place: ["Munich", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Bremen",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "about 1885",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Meyers_b3_s0386a.jpg/960px-Meyers_b3_s0386a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3a/Meyers_b3_s0386a.jpg/1920px-Meyers_b3_s0386a.jpg",
    width: 2048, height: 1626,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b3_s0386a.jpg",
    note: "",
    tags: { place: ["Bremen", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Bremen",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Bremen-Meyers-1905.jpg/960px-Bremen-Meyers-1905.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8b/Bremen-Meyers-1905.jpg/1920px-Bremen-Meyers-1905.jpg",
    width: 3518, height: 4268,
    source: "https://commons.wikimedia.org/wiki/File:Bremen-Meyers-1905.jpg",
    note: "",
    tags: { place: ["Bremen", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Brunswick",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Meyers_b3_s0366a.jpg/960px-Meyers_b3_s0366a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Meyers_b3_s0366a.jpg/1920px-Meyers_b3_s0366a.jpg",
    width: 2048, height: 1648,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b3_s0366a.jpg",
    note: "",
    tags: { place: ["Brunswick", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Brunswick",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "about 1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Braunschweig_Meyers-1905_Wm03360a.jpg/960px-Braunschweig_Meyers-1905_Wm03360a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6e/Braunschweig_Meyers-1905_Wm03360a.jpg/1920px-Braunschweig_Meyers-1905_Wm03360a.jpg",
    width: 2179, height: 3371,
    source: "https://commons.wikimedia.org/wiki/File:Braunschweig_Meyers-1905_Wm03360a.jpg",
    note: "",
    tags: { place: ["Brunswick", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Leipzig",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Meyers_b10_s0662a.jpg/960px-Meyers_b10_s0662a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Meyers_b10_s0662a.jpg/1920px-Meyers_b10_s0662a.jpg",
    width: 2048, height: 1598,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b10_s0662a.jpg",
    note: "",
    tags: { place: ["Leipzig", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Leipzig and its suburbs",
    maker: "Meyers Konversations-Lexikon, 5th edition",
    year: "about 1895",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Leipzig_Stadtplan_mit_Umgebung_1892-1898.jpg/960px-Leipzig_Stadtplan_mit_Umgebung_1892-1898.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6f/Leipzig_Stadtplan_mit_Umgebung_1892-1898.jpg/1920px-Leipzig_Stadtplan_mit_Umgebung_1892-1898.jpg",
    width: 2523, height: 3150,
    source: "https://commons.wikimedia.org/wiki/File:Leipzig_Stadtplan_mit_Umgebung_1892-1898.jpg",
    note: "",
    tags: { place: ["Leipzig", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Mainz",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Meyers_b11_s0120a.jpg/960px-Meyers_b11_s0120a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ad/Meyers_b11_s0120a.jpg/1920px-Meyers_b11_s0120a.jpg",
    width: 3167, height: 2579,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b11_s0120a.jpg",
    note: "",
    tags: { place: ["Mainz", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Mainz and Kastel",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "about 1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Mainz_und_Kastel_Zeno6.Aufl_Wm13132a.jpg/960px-Mainz_und_Kastel_Zeno6.Aufl_Wm13132a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/Mainz_und_Kastel_Zeno6.Aufl_Wm13132a.jpg/1920px-Mainz_und_Kastel_Zeno6.Aufl_Wm13132a.jpg",
    width: 3503, height: 2240,
    source: "https://commons.wikimedia.org/wiki/File:Mainz_und_Kastel_Zeno6.Aufl_Wm13132a.jpg",
    note: "",
    tags: { place: ["Mainz", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Stuttgart",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Meyers_b15_s0408a.jpg/960px-Meyers_b15_s0408a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f0/Meyers_b15_s0408a.jpg/1920px-Meyers_b15_s0408a.jpg",
    width: 6437, height: 4940,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b15_s0408a.jpg",
    note: "",
    tags: { place: ["Stuttgart", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Stuttgart",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "1909",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Stuttgart%2C_Stadtplan%2C_1909.jpg/960px-Stuttgart%2C_Stadtplan%2C_1909.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Stuttgart%2C_Stadtplan%2C_1909.jpg/1920px-Stuttgart%2C_Stadtplan%2C_1909.jpg",
    width: 6981, height: 3460,
    source: "https://commons.wikimedia.org/wiki/File:Stuttgart,_Stadtplan,_1909.jpg",
    note: "",
    tags: { place: ["Stuttgart", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Wiesbaden and its surroundings",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Wiesbaden_MKL_Bd._16_1890_%28128536037%29.jpg/960px-Wiesbaden_MKL_Bd._16_1890_%28128536037%29.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Wiesbaden_MKL_Bd._16_1890_%28128536037%29.jpg/1920px-Wiesbaden_MKL_Bd._16_1890_%28128536037%29.jpg",
    width: 2228, height: 3668,
    source: "https://commons.wikimedia.org/wiki/File:Wiesbaden_MKL_Bd._16_1890_(128536037).jpg",
    note: "",
    tags: { place: ["Wiesbaden", "Europe"], kind: ["Town plan", "Regional map"] }
  },
  {
    title: "Wiesbaden",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "about 1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Wiesbaden_Zeno6.Aufl.-Wm20614a.jpg/960px-Wiesbaden_Zeno6.Aufl.-Wm20614a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Wiesbaden_Zeno6.Aufl.-Wm20614a.jpg/1920px-Wiesbaden_Zeno6.Aufl.-Wm20614a.jpg",
    width: 3473, height: 4223,
    source: "https://commons.wikimedia.org/wiki/File:Wiesbaden_Zeno6.Aufl.-Wm20614a.jpg",
    note: "",
    tags: { place: ["Wiesbaden", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Wilhelmshaven",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Wilhelmshaven_MKL_Bd._16_1890_%28128536066%29.jpg/960px-Wilhelmshaven_MKL_Bd._16_1890_%28128536066%29.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Wilhelmshaven_MKL_Bd._16_1890_%28128536066%29.jpg/1920px-Wilhelmshaven_MKL_Bd._16_1890_%28128536066%29.jpg",
    width: 2006, height: 1450,
    source: "https://commons.wikimedia.org/wiki/File:Wilhelmshaven_MKL_Bd._16_1890_(128536066).jpg",
    note: "",
    tags: { place: ["Wilhelmshaven", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Wilhelmshaven",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "about 1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Wilhelmshaven_Wm20644a.jpg/960px-Wilhelmshaven_Wm20644a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Wilhelmshaven_Wm20644a.jpg/1920px-Wilhelmshaven_Wm20644a.jpg",
    width: 3547, height: 2146,
    source: "https://commons.wikimedia.org/wiki/File:Wilhelmshaven_Wm20644a.jpg",
    note: "",
    tags: { place: ["Wilhelmshaven", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Breslau, now Wrocław",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "about 1885",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Meyers_b3_s0403a.jpg/960px-Meyers_b3_s0403a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Meyers_b3_s0403a.jpg/1920px-Meyers_b3_s0403a.jpg",
    width: 2048, height: 1653,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b3_s0403a.jpg",
    note: "",
    tags: { place: ["Wrocław", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Breslau, now Wrocław",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "1903",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Breslau_Meyers6-Wm03394a.jpg/960px-Breslau_Meyers6-Wm03394a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Breslau_Meyers6-Wm03394a.jpg/1920px-Breslau_Meyers6-Wm03394a.jpg",
    width: 4435, height: 3539,
    source: "https://commons.wikimedia.org/wiki/File:Breslau_Meyers6-Wm03394a.jpg",
    note: "",
    tags: { place: ["Wrocław", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Strasbourg",
    maker: "Meyers Konversations-Lexikon, 5th edition",
    year: "1897",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Carte_Strasbourg_Meyers_Konversationslexikon_1888.jpeg/960px-Carte_Strasbourg_Meyers_Konversationslexikon_1888.jpeg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Carte_Strasbourg_Meyers_Konversationslexikon_1888.jpeg/1920px-Carte_Strasbourg_Meyers_Konversationslexikon_1888.jpeg",
    width: 2634, height: 1760,
    source: "https://commons.wikimedia.org/wiki/File:Carte_Strasbourg_Meyers_Konversationslexikon_1888.jpeg",
    note: "",
    tags: { place: ["Strasbourg", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Amsterdam and its surroundings",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Amsterdam_MKL_Bd._1_1890_%28133266768%29.jpg/960px-Amsterdam_MKL_Bd._1_1890_%28133266768%29.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Amsterdam_MKL_Bd._1_1890_%28133266768%29.jpg/1920px-Amsterdam_MKL_Bd._1_1890_%28133266768%29.jpg",
    width: 2007, height: 1289,
    source: "https://commons.wikimedia.org/wiki/File:Amsterdam_MKL_Bd._1_1890_(133266768).jpg",
    note: "",
    tags: { place: ["Amsterdam", "Europe"], kind: ["Town plan", "Regional map"] }
  },
  {
    title: "Amsterdam",
    maker: "Meyers Konversations-Lexikon, 6th edition",
    year: "1905",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Amsterdam_kaart_Meyers_Gro%C3%9Fes_Konversations-Lexikon_1905.jpg/960px-Amsterdam_kaart_Meyers_Gro%C3%9Fes_Konversations-Lexikon_1905.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d0/Amsterdam_kaart_Meyers_Gro%C3%9Fes_Konversations-Lexikon_1905.jpg/1920px-Amsterdam_kaart_Meyers_Gro%C3%9Fes_Konversations-Lexikon_1905.jpg",
    width: 3359, height: 2094,
    source: "https://commons.wikimedia.org/wiki/File:Amsterdam_kaart_Meyers_Gro%C3%9Fes_Konversations-Lexikon_1905.jpg",
    note: "",
    tags: { place: ["Amsterdam", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Genoa",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "about 1885",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Meyers_b7_s0117a.jpg/960px-Meyers_b7_s0117a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Meyers_b7_s0117a.jpg/1920px-Meyers_b7_s0117a.jpg",
    width: 2048, height: 1619,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b7_s0117a.jpg",
    note: "",
    tags: { place: ["Genoa", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Genoa",
    maker: "Meyers Konversations-Lexikon, 5th edition",
    year: "about 1894",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/1894_Genoa_map_from_Meyers_5th_ed.jpg/960px-1894_Genoa_map_from_Meyers_5th_ed.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/1894_Genoa_map_from_Meyers_5th_ed.jpg/1920px-1894_Genoa_map_from_Meyers_5th_ed.jpg",
    width: 3307, height: 2539,
    source: "https://commons.wikimedia.org/wiki/File:1894_Genoa_map_from_Meyers_5th_ed.jpg",
    note: "",
    tags: { place: ["Genoa", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Rome",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Meyers_b13_s0903a.jpg/960px-Meyers_b13_s0903a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Meyers_b13_s0903a.jpg/1920px-Meyers_b13_s0903a.jpg",
    width: 2048, height: 1657,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b13_s0903a.jpg",
    note: "",
    tags: { place: ["Rome", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Lyon",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Meyers_b11_s0010a.jpg/960px-Meyers_b11_s0010a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Meyers_b11_s0010a.jpg/1920px-Meyers_b11_s0010a.jpg",
    width: 2460, height: 1675,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b11_s0010a.jpg",
    note: "",
    tags: { place: ["Lyon", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Paris, inner city",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Meyers_b12_s0719b.jpg/960px-Meyers_b12_s0719b.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Meyers_b12_s0719b.jpg/1920px-Meyers_b12_s0719b.jpg",
    width: 2048, height: 1641,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b12_s0719b.jpg",
    note: "",
    tags: { place: ["Paris", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "London",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Meyers_b10_s0896a.jpg/960px-Meyers_b10_s0896a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/55/Meyers_b10_s0896a.jpg/1920px-Meyers_b10_s0896a.jpg",
    width: 2048, height: 1594,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b10_s0896a.jpg",
    note: "",
    tags: { place: ["London", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Copenhagen",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Meyers_b10_s0060a.jpg/960px-Meyers_b10_s0060a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/00/Meyers_b10_s0060a.jpg/1920px-Meyers_b10_s0060a.jpg",
    width: 2048, height: 1666,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b10_s0060a.jpg",
    note: "",
    tags: { place: ["Copenhagen", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Stockholm",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Stockholm_MKL_Bd._15_1890_%28128661190%29.jpg/960px-Stockholm_MKL_Bd._15_1890_%28128661190%29.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/df/Stockholm_MKL_Bd._15_1890_%28128661190%29.jpg/1920px-Stockholm_MKL_Bd._15_1890_%28128661190%29.jpg",
    width: 3553, height: 2370,
    source: "https://commons.wikimedia.org/wiki/File:Stockholm_MKL_Bd._15_1890_(128661190).jpg",
    note: "",
    tags: { place: ["Stockholm", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "St Petersburg",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/St._Petersburg_MKL_Bd._14_1890_%28128624149%29.jpg/960px-St._Petersburg_MKL_Bd._14_1890_%28128624149%29.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a2/St._Petersburg_MKL_Bd._14_1890_%28128624149%29.jpg/1920px-St._Petersburg_MKL_Bd._14_1890_%28128624149%29.jpg",
    width: 4133, height: 3459,
    source: "https://commons.wikimedia.org/wiki/File:St._Petersburg_MKL_Bd._14_1890_(128624149).jpg",
    note: "",
    tags: { place: ["St Petersburg", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Budapest",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "about 1885",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5f/Meyers_b3_s0587a.jpg/960px-Meyers_b3_s0587a.jpg",
    large: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Meyers_b3_s0587a.jpg",
    width: 1661, height: 2048,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b3_s0587a.jpg",
    note: "",
    tags: { place: ["Budapest", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Constantinople, now Istanbul",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Meyers_b10_s0028a.jpg/960px-Meyers_b10_s0028a.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Meyers_b10_s0028a.jpg/1920px-Meyers_b10_s0028a.jpg",
    width: 2048, height: 1266,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b10_s0028a.jpg",
    note: "",
    tags: { place: ["Istanbul", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "New York and its surroundings",
    maker: "Meyers Konversations-Lexikon, 4th edition",
    year: "1885–1890",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Meyers_b12_s0121a.jpg/960px-Meyers_b12_s0121a.jpg",
    large: "https://upload.wikimedia.org/wikipedia/commons/1/14/Meyers_b12_s0121a.jpg",
    width: 1638, height: 2048,
    source: "https://commons.wikimedia.org/wiki/File:Meyers_b12_s0121a.jpg",
    note: "",
    tags: { place: ["New York"], kind: ["Town plan", "Regional map"] }
  }
];
