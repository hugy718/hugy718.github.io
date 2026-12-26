/* The map room reads its plates from this list, in this order.
   Maps of the same city sit together, oldest first, so they can be compared.
   That is the order of the grid; flipping through goes by year instead.
   To add a map, copy one { ... } block and change the values.

   image   picture shown in the gallery, about 960px wide
   large   bigger picture shown when the plate is opened
   width, height   size of the picture in pixels (only the proportions matter)
   crop    optional: the part of the picture to show, when there is more around the
           map. Left, top, right, bottom in thousandths of the picture
   source  the page the map comes from
   note    optional: why you like it, or what to look for
   year    the period slider uses (and flipping through is sorted by) the first four-digit year written here
   tags    the Place and Kind filters are made from these. A map can have
           several of each. A new tag shows up by itself, so just spell it
           the same way each time.

   To lay a map over the modern one ("On the map"), it also needs these two.
   Without them it simply does not appear in that view.

   corners  longitude and latitude of the scan's corners: top left, top right,
            bottom right, bottom left. Found by matching churches, gates and
            bridges on the sheet with the same places today
   edge     outline of the part to show, leaving out margins, street indexes and
            inset maps. Points are x, y in thousandths of the scan, from the top left
   rough    optional: true when the sheet itself is too inexact to fit well       */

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
    tags: { place: ["Singapore", "Southeast Asia"], kind: ["Town plan"] },
    corners: [[103.839245, 1.274667], [103.846328, 1.31587], [103.871456, 1.311551], [103.864393, 1.270359]],
    edge: [[30, 55], [965, 38], [975, 945], [30, 945]]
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
    tags: { place: ["Singapore", "Southeast Asia"], kind: ["Town plan", "Regional map"] },
    corners: [[103.597436, 1.567988], [104.124366, 1.536558], [104.038371, 0.734929], [103.511441, 0.766369]],
    edge: [[60, 55], [945, 53], [948, 512], [62, 512]],
    rough: true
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
    tags: { place: ["Vienna", "Europe"], kind: ["Town plan"] },
    corners: [[16.36017, 48.239471], [16.423314, 48.20404], [16.377417, 48.167708], [16.314273, 48.203165]],
    edge: [[12, 12], [985, 12], [985, 590], [790, 590], [640, 850], [600, 950], [360, 985], [12, 945]]
  },
  {
    title: "Vienna",
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/1844_map_of_Vienna_by_Joseph_Meyer.jpg/960px-1844_map_of_Vienna_by_Joseph_Meyer.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/1844_map_of_Vienna_by_Joseph_Meyer.jpg/1920px-1844_map_of_Vienna_by_Joseph_Meyer.jpg",
    width: 8243, height: 10294,
    source: "https://commons.wikimedia.org/wiki/File:1844_map_of_Vienna_by_Joseph_Meyer.jpg",
    note: "Sheet 23.",
    tags: { place: ["Vienna", "Europe"], kind: ["Town plan"] },
    corners: [[16.37356, 48.252833], [16.441708, 48.214761], [16.370322, 48.158015], [16.302174, 48.196129]],
    edge: [[222, 185], [945, 185], [945, 590], [770, 600], [735, 720], [690, 770], [660, 870], [330, 870], [280, 800], [200, 700], [55, 680], [55, 305], [222, 305]]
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
    tags: { place: ["Vienna", "Europe"], kind: ["Town plan"] },
    corners: [[16.331511, 48.231651], [16.395453, 48.232586], [16.397228, 48.17874], [16.333285, 48.177804]],
    edge: [[250, 58], [940, 50], [940, 920], [70, 920], [65, 198], [250, 198]]
  },
  {
    title: "Berlin",
    maker: "Meyer's Hand-Atlas",
    year: "about 1849",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Berlin._%28with%29_Berlin_und_Umgegend._Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_berlin-with-berlin-und-umgegend-stich-druck-und-verlag-des-geographisc-00684037%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Berlin._%28with%29_Berlin_und_Umgegend._Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_berlin-with-berlin-und-umgegend-stich-druck-und-verlag-des-geographisc-00684037%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [143, 160, 822, 798],
    source: "https://commons.wikimedia.org/wiki/File:Berlin._%28with%29_Berlin_und_Umgegend._Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_berlin-with-berlin-und-umgegend-stich-druck-und-verlag-des-geographisc-00684037%29.jpg",
    note: "Sheet 124. The sheet has no date; the ones numbered around it are from 1849. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Berlin", "Europe"], kind: ["Town plan"] }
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
    tags: { place: ["Berlin", "Europe"], kind: ["Town plan"] },
    corners: [[13.335867, 52.544063], [13.457635, 52.542701], [13.455808, 52.482257], [13.33404, 52.483621]],
    edge: [[21, 28], [838, 28], [838, 130], [975, 130], [975, 957], [21, 957]]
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
    tags: { place: ["Berlin", "Europe"], kind: ["Regional map"] },
    corners: [[13.155558, 52.617531], [13.595915, 52.618268], [13.596863, 52.408902], [13.156506, 52.408161]],
    edge: [[40, 30], [825, 30], [825, 135], [970, 135], [970, 955], [40, 955]]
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
    tags: { place: ["Berlin", "Europe"], kind: ["Regional map"] },
    corners: [[13.157832, 52.611103], [13.592569, 52.613217], [13.595209, 52.412721], [13.160471, 52.410596]],
    edge: [[42, 25], [835, 25], [835, 155], [965, 155], [965, 955], [42, 955]]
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
    tags: { place: ["Berlin", "Europe"], kind: ["Town plan"] },
    corners: [[13.353897, 52.534273], [13.436191, 52.534136], [13.436015, 52.494932], [13.353721, 52.495069]],
    edge: [[38, 22], [845, 22], [845, 140], [985, 140], [985, 978], [38, 978]]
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
    tags: { place: ["Berlin", "Europe"], kind: ["Town plan"] },
    corners: [[13.352025, 52.535273], [13.438301, 52.535169], [13.438166, 52.493302], [13.35189, 52.493406]],
    edge: [[35, 45], [825, 45], [825, 148], [958, 148], [958, 952], [35, 952]]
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
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Plan_von_Munchen%2C_1844._Aus_der_Geographischen_Graviranstalt_des_Bibliograph._Instituts_zu_Hildburghsn.%2C_Amsterdam_%28IA_dr_plan-von-munchen-1844-aus-der-geographischen-graviranstalt-des-bibliograp-00684021%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Plan_von_Munchen%2C_1844._Aus_der_Geographischen_Graviranstalt_des_Bibliograph._Instituts_zu_Hildburghsn.%2C_Amsterdam_%28IA_dr_plan-von-munchen-1844-aus-der-geographischen-graviranstalt-des-bibliograp-00684021%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [58, 34, 862, 925],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_Munchen%2C_1844._Aus_der_Geographischen_Graviranstalt_des_Bibliograph._Instituts_zu_Hildburghsn.%2C_Amsterdam_%28IA_dr_plan-von-munchen-1844-aus-der-geographischen-graviranstalt-des-bibliograp-00684021%29.jpg",
    note: "Sheet 47. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Munich", "Europe"], kind: ["Town plan"] }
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
    tags: { place: ["Bremen", "Europe"], kind: ["Town plan"] },
    corners: [[8.784275, 53.104319], [8.856192, 53.078749], [8.822395, 53.044444], [8.750479, 53.070034]],
    edge: [[127, 195], [328, 195], [328, 33], [862, 33], [862, 525], [745, 525], [745, 734], [127, 734]]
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
    tags: { place: ["Bremen", "Europe"], kind: ["Town plan"] },
    corners: [[8.775384, 53.093156], [8.839739, 53.093241], [8.839911, 53.046337], [8.775555, 53.046252]],
    edge: [[15, 27], [805, 27], [805, 140], [950, 140], [950, 580], [333, 580], [333, 540], [230, 457], [15, 457]]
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
    tags: { place: ["Leipzig", "Europe"], kind: ["Town plan"] },
    corners: [[12.33532, 51.352662], [12.419221, 51.352903], [12.419523, 51.312004], [12.335623, 51.311762]],
    edge: [[128, 33], [862, 33], [862, 783], [128, 783]]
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
    tags: { place: ["Leipzig", "Europe"], kind: ["Town plan"] },
    corners: [[12.304768, 51.388696], [12.442197, 51.38894], [12.442685, 51.281749], [12.305256, 51.281504]],
    edge: [[50, 45], [960, 45], [960, 885], [775, 885], [775, 960], [333, 960], [333, 873], [50, 873]]
  },
  {
    title: "Mainz",
    maker: "Meyer's Hand-Atlas",
    year: "1849",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Plan_von_Mainz%2C_1849._%28Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-mainz-1849-aus-der-geographischen-graviranstalt-des-bibliograph-00684025%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/Plan_von_Mainz%2C_1849._%28Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-mainz-1849-aus-der-geographischen-graviranstalt-des-bibliograph-00684025%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [115, 156, 846, 811],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_Mainz%2C_1849._%28Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-mainz-1849-aus-der-geographischen-graviranstalt-des-bibliograph-00684025%29.jpg",
    note: "Sheet 123. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Mainz", "Europe"], kind: ["Town plan"] }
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
    title: "Frankfurt",
    maker: "Meyer's Hand-Atlas",
    year: "1845",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Frankfurt_am_Mayn%2C_1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_frankfurt-am-mayn-1845-aus-der-geographischen-graviranstalt-des-bibliogra-00684024%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Frankfurt_am_Mayn%2C_1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_frankfurt-am-mayn-1845-aus-der-geographischen-graviranstalt-des-bibliogra-00684024%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [79, 54, 876, 907],
    source: "https://commons.wikimedia.org/wiki/File:Frankfurt_am_Mayn%2C_1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_frankfurt-am-mayn-1845-aus-der-geographischen-graviranstalt-des-bibliogra-00684024%29.jpg",
    note: "Sheet 62. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Frankfurt", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Potsdam",
    maker: "Meyer's Hand-Atlas",
    year: "about 1849",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Potsdam._In_Stahl_gest._v._J._Zipter._Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_potsdam-in-stahl-gest-v-j-zipter-stich-druck-und-verlag-des-geographi-00684038%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/29/Potsdam._In_Stahl_gest._v._J._Zipter._Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_potsdam-in-stahl-gest-v-j-zipter-stich-druck-und-verlag-des-geographi-00684038%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [113, 167, 804, 817],
    source: "https://commons.wikimedia.org/wiki/File:Potsdam._In_Stahl_gest._v._J._Zipter._Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_potsdam-in-stahl-gest-v-j-zipter-stich-druck-und-verlag-des-geographi-00684038%29.jpg",
    note: "Sheet 122. The sheet has no date; the ones numbered around it are from 1848 and 1849. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Potsdam", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Aachen",
    maker: "Meyer's Hand-Atlas",
    year: "about 1849",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Aachen._%28Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_1860%29_%28IA_dr_aachen-stich-druck-und-verlag-des-geographischen-anstalt-des-bibliograph-00684042%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Aachen._%28Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_1860%29_%28IA_dr_aachen-stich-druck-und-verlag-des-geographischen-anstalt-des-bibliograph-00684042%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [143, 163, 814, 810],
    source: "https://commons.wikimedia.org/wiki/File:Aachen._%28Stich%2C_Druck_und_Verlag_des_geographischen_Anstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_1860%29_%28IA_dr_aachen-stich-druck-und-verlag-des-geographischen-anstalt-des-bibliograph-00684042%29.jpg",
    note: "Sheet 125. The sheet has no date; the ones numbered around it are from 1849. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Aachen", "Europe"], kind: ["Town plan"] }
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
    title: "Amsterdam",
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Plan_von_Amsterdam%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-amsterdam-1844-verlag-des-bibliographischen-instituts-zu-hildbur-00684058%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/Plan_von_Amsterdam%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-amsterdam-1844-verlag-des-bibliographischen-instituts-zu-hildbur-00684058%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [75, 46, 870, 938],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_Amsterdam%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-amsterdam-1844-verlag-des-bibliographischen-instituts-zu-hildbur-00684058%29.jpg",
    note: "Sheet 35. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Amsterdam", "Europe"], kind: ["Town plan"] }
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
    title: "Brussels",
    maker: "Meyer's Hand-Atlas",
    year: "about 1847",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Brussel%2C_Bruxelles._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_brussel-bruxelles-aus-der-geographischen-graviranstalt-des-bibliographisc-00684059%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/92/Brussel%2C_Bruxelles._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_brussel-bruxelles-aus-der-geographischen-graviranstalt-des-bibliographisc-00684059%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [69, 44, 869, 944],
    source: "https://commons.wikimedia.org/wiki/File:Brussel%2C_Bruxelles._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_brussel-bruxelles-aus-der-geographischen-graviranstalt-des-bibliographisc-00684059%29.jpg",
    note: "Sheet 109. The sheet has no date; the ones numbered around it are from 1847. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Brussels", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Antwerp",
    maker: "Meyer's Hand-Atlas",
    year: "1845",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Antwerpen._Plan_topographique_d%27Anvers%2C_1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_antwerpen-plan-topographique-danvers-1845-aus-der-geographischen-gravir-00684060%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/54/Antwerpen._Plan_topographique_d%27Anvers%2C_1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_antwerpen-plan-topographique-danvers-1845-aus-der-geographischen-gravir-00684060%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [125, 100, 839, 831],
    source: "https://commons.wikimedia.org/wiki/File:Antwerpen._Plan_topographique_d%27Anvers%2C_1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_%28IA_dr_antwerpen-plan-topographique-danvers-1845-aus-der-geographischen-gravir-00684060%29.jpg",
    note: "Sheet 77. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Antwerp", "Europe"], kind: ["Town plan"] }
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
    title: "Naples",
    maker: "Meyer's Hand-Atlas",
    year: "1845",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Neapel%2C_Napoli%2C_1845._%28with_view%29_Castello_nuovo%2C_Castello_St._Elmo._%28with_view%29_Aus_der_Geographischen_Graviranstalt_des_%28IA_dr_neapel-napoli-1845-with-view-castello-nuovo-castello-st-elmo-with-00684012%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Neapel%2C_Napoli%2C_1845._%28with_view%29_Castello_nuovo%2C_Castello_St._Elmo._%28with_view%29_Aus_der_Geographischen_Graviranstalt_des_%28IA_dr_neapel-napoli-1845-with-view-castello-nuovo-castello-st-elmo-with-00684012%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [99, 38, 874, 934],
    source: "https://commons.wikimedia.org/wiki/File:Neapel%2C_Napoli%2C_1845._%28with_view%29_Castello_nuovo%2C_Castello_St._Elmo._%28with_view%29_Aus_der_Geographischen_Graviranstalt_des_%28IA_dr_neapel-napoli-1845-with-view-castello-nuovo-castello-st-elmo-with-00684012%29.jpg",
    note: "Sheet 56. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Naples", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Lisbon",
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Lissabon%2C_Lisboa%2C_1844._%28with_view%29_Lissabon_von_der_Quinta_da_Torrinha-Val_de_Pereiro._%28with%29_Umgebunge_von_Lissabon._Aus_der_%28IA_dr_lissabon-lisboa-1844-with-view-lissabon-von-der-quinta-da-torrinha-val-00674081%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fb/Lissabon%2C_Lisboa%2C_1844._%28with_view%29_Lissabon_von_der_Quinta_da_Torrinha-Val_de_Pereiro._%28with%29_Umgebunge_von_Lissabon._Aus_der_%28IA_dr_lissabon-lisboa-1844-with-view-lissabon-von-der-quinta-da-torrinha-val-00674081%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [80, 49, 881, 916],
    source: "https://commons.wikimedia.org/wiki/File:Lissabon%2C_Lisboa%2C_1844._%28with_view%29_Lissabon_von_der_Quinta_da_Torrinha-Val_de_Pereiro._%28with%29_Umgebunge_von_Lissabon._Aus_der_%28IA_dr_lissabon-lisboa-1844-with-view-lissabon-von-der-quinta-da-torrinha-val-00674081%29.jpg",
    note: "Sheet 45. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Lisbon", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Madrid",
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Plan_von_Madrid%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-madrid-1844-verlag-des-bibliographischen-instituts-zu-hildburgha-00684002%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Plan_von_Madrid%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-madrid-1844-verlag-des-bibliographischen-instituts-zu-hildburgha-00684002%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [69, 61, 854, 916],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_Madrid%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-madrid-1844-verlag-des-bibliographischen-instituts-zu-hildburgha-00684002%29.jpg",
    note: "Sheet 33. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Madrid", "Europe"], kind: ["Town plan"] }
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
    title: "Paris",
    maker: "Meyer's Hand-Atlas",
    year: "about 1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Westliche_Halfte_von_Paris_..._Ostliche_Halfte_von_Paris._Enthaltend_die_Quartiere._Verlag_vom_Bibliographischen_Instituts._%28IA_dr_westliche-halfte-von-paris-ostliche-halfte-von-paris-enthaltend-die-qu-00684004%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7b/Westliche_Halfte_von_Paris_..._Ostliche_Halfte_von_Paris._Enthaltend_die_Quartiere._Verlag_vom_Bibliographischen_Instituts._%28IA_dr_westliche-halfte-von-paris-ostliche-halfte-von-paris-enthaltend-die-qu-00684004%29.jpg/1920px-thumbnail.jpg",
    width: 12361, height: 8945,
    crop: [41, 40, 915, 925],
    source: "https://commons.wikimedia.org/wiki/File:Westliche_Halfte_von_Paris_..._Ostliche_Halfte_von_Paris._Enthaltend_die_Quartiere._Verlag_vom_Bibliographischen_Instituts._%28IA_dr_westliche-halfte-von-paris-ostliche-halfte-von-paris-enthaltend-die-qu-00684004%29.jpg",
    note: "Sheets 14 and 15, joined. The sheets have no date; the ones numbered around them are from 1844. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Paris", "Europe"], kind: ["Town plan"] }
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
    maker: "Meyer's Hand-Atlas",
    year: "1845",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/London%2C_1845%2C_nach_den_besten_Materialien_entworfen._%28Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_london-1845-nach-den-besten-materialien-entworfen-verlag-des-bibliograp-00684009%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/London%2C_1845%2C_nach_den_besten_Materialien_entworfen._%28Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_london-1845-nach-den-besten-materialien-entworfen-verlag-des-bibliograp-00684009%29.jpg/1920px-thumbnail.jpg",
    width: 13935, height: 9250,
    crop: [48, 35, 949, 900],
    source: "https://commons.wikimedia.org/wiki/File:London%2C_1845%2C_nach_den_besten_Materialien_entworfen._%28Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_london-1845-nach-den-besten-materialien-entworfen-verlag-des-bibliograp-00684009%29.jpg",
    note: "Sheets 63 and 64, joined. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["London", "Europe"], kind: ["Town plan"] }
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
    title: "Edinburgh",
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Plan_von_Edinburgh%2C_1844._%28with_view%29_Edinburgh_Castle._Verlag_des_Bibliogr._Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-edinburgh-1844-with-view-edinburgh-castle-verlag-des-bibliogr-00684010%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Plan_von_Edinburgh%2C_1844._%28with_view%29_Edinburgh_Castle._Verlag_des_Bibliogr._Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-edinburgh-1844-with-view-edinburgh-castle-verlag-des-bibliogr-00684010%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [82, 57, 871, 907],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_Edinburgh%2C_1844._%28with_view%29_Edinburgh_Castle._Verlag_des_Bibliogr._Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-edinburgh-1844-with-view-edinburgh-castle-verlag-des-bibliogr-00684010%29.jpg",
    note: "Sheet 22. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Edinburgh", "Europe"], kind: ["Town plan"] }
  },
  {
    title: "Copenhagen",
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Copenhagen._Kiobenhaven%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia_%28IA_dr_copenhagen-kiobenhaven-1844-verlag-des-bibliographischen-instituts-zu-hi-00684062%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Copenhagen._Kiobenhaven%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia_%28IA_dr_copenhagen-kiobenhaven-1844-verlag-des-bibliographischen-instituts-zu-hi-00684062%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [78, 65, 875, 923],
    source: "https://commons.wikimedia.org/wiki/File:Copenhagen._Kiobenhaven%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia_%28IA_dr_copenhagen-kiobenhaven-1844-verlag-des-bibliographischen-instituts-zu-hi-00684062%29.jpg",
    note: "Sheet 28. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Copenhagen", "Europe"], kind: ["Town plan"] }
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
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Plan_von_Stockholm%2C_1844._Verlag_des_Bibliograph._Instituts_zu_Hildburghsn.%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-stockholm-1844-verlag-des-bibliograph-instituts-zu-hildburghsn-00694004%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/61/Plan_von_Stockholm%2C_1844._Verlag_des_Bibliograph._Instituts_zu_Hildburghsn.%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-stockholm-1844-verlag-des-bibliograph-instituts-zu-hildburghsn-00694004%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [71, 39, 889, 943],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_Stockholm%2C_1844._Verlag_des_Bibliograph._Instituts_zu_Hildburghsn.%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-stockholm-1844-verlag-des-bibliograph-instituts-zu-hildburghsn-00694004%29.jpg",
    note: "Sheet 40. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Stockholm", "Europe"], kind: ["Town plan"] }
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
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Plan_von_St._Petersburg%2C_Sanktpeterburga%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-st-petersburg-sanktpeterburga-1844-verlag-des-bibliographische-00694007%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/Plan_von_St._Petersburg%2C_Sanktpeterburga%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-st-petersburg-sanktpeterburga-1844-verlag-des-bibliographische-00694007%29.jpg/1920px-thumbnail.jpg",
    width: 10713, height: 7649,
    crop: [24, 45, 904, 949],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_St._Petersburg%2C_Sanktpeterburga%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-st-petersburg-sanktpeterburga-1844-verlag-des-bibliographische-00694007%29.jpg",
    note: "Sheet 8. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["St Petersburg", "Europe"], kind: ["Town plan"] }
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
    title: "New York",
    maker: "Meyer's Hand-Atlas",
    year: "1844",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Plan_von_New-York%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-new-york-1844-verlag-des-bibliographischen-instituts-zu-hildburg-00694061%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bb/Plan_von_New-York%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-new-york-1844-verlag-des-bibliographischen-instituts-zu-hildburg-00694061%29.jpg/1920px-thumbnail.jpg",
    width: 7575, height: 9850,
    crop: [107, 102, 874, 834],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_New-York%2C_1844._Verlag_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam%2C_Paris_u._Philadelphia%2C_%281860%29_%28IA_dr_plan-von-new-york-1844-verlag-des-bibliographischen-instituts-zu-hildburg-00694061%29.jpg",
    note: "Sheet 27. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["New York", "North America"], kind: ["Town plan"] }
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
    tags: { place: ["New York", "North America"], kind: ["Town plan", "Regional map"] }
  },
  {
    title: "Philadelphia",
    maker: "Meyer's Hand-Atlas",
    year: "about 1847",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Philadelphia._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_philadelphia-aus-der-geographischen-graviranstalt-des-bibliographischen-in-00694064%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Philadelphia._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_philadelphia-aus-der-geographischen-graviranstalt-des-bibliographischen-in-00694064%29.jpg/1920px-thumbnail.jpg",
    width: 7575, height: 9850,
    crop: [110, 113, 886, 840],
    source: "https://commons.wikimedia.org/wiki/File:Philadelphia._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_philadelphia-aus-der-geographischen-graviranstalt-des-bibliographischen-in-00694064%29.jpg",
    note: "Sheet 106. The sheet has no date; the ones numbered around it are from 1846 and 1847. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Philadelphia", "North America"], kind: ["Town plan"] }
  },
  {
    title: "Washington",
    maker: "Meyer's Hand-Atlas",
    year: "1845",
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Plan_von_Washington._1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-washington-1845-aus-der-geographischen-graviranstalt-des-bibliog-00704001%29.jpg/960px-thumbnail.jpg",
    large: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Plan_von_Washington._1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-washington-1845-aus-der-geographischen-graviranstalt-des-bibliog-00704001%29.jpg/1920px-thumbnail.jpg",
    width: 9850, height: 7575,
    crop: [134, 105, 867, 874],
    source: "https://commons.wikimedia.org/wiki/File:Plan_von_Washington._1845._Aus_der_Geographischen_Graviranstalt_des_Bibliographischen_Instituts_zu_Hildburghausen%2C_Amsterdam_%28IA_dr_plan-von-washington-1845-aus-der-geographischen-graviranstalt-des-bibliog-00704001%29.jpg",
    note: "Sheet 61. Scan: David Rumsey Map Collection, David Rumsey Map Center, Stanford Libraries.",
    tags: { place: ["Washington", "North America"], kind: ["Town plan"] }
  }
];
