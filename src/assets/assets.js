// Carrega TODAS as imagens dessa pasta de uma vez usando import.meta.glob do Vite.
// Funciona com qualquer nome de arquivo (espaços, parênteses, acentos, etc).
// Depois mapeia os nomes amigáveis (ids usados no <Pixel id="..." />) para os arquivos.

const all = import.meta.glob('./*.{png,webp,jpg,jpeg,svg}', { eager: true })

const url = (filename) => {
  const mod = all[`./${filename}`]
  return mod?.default ?? null
}

export const ASSETS = {
  // ---------- BACKGROUNDS ----------
  bg_day: url('img fundo de dia.webp'),
  bg_night: url('stardew_vally_fundo noite.png'),
  logo: url('Logo_StardewVally.png'),

  // ---------- CHARACTERS ----------
  abigail: url('Abigail.png'),
  alex: url('Alex.png'),
  elliott: url('Elliott.png'),
  emily: url('Emily.png'),
  haley: url('Haley.png'),
  harvey: url('Harvey.png'),
  leah: url('Leah.png'),
  maru: url('Maru.png'),
  penny: url('Penny.png'),
  sam: url('Sam.png'),
  sebastian: url('Sebastian.png'),
  shane: url('Shane.png'),
  robin: url('Robin_building.png'),

  // ---------- LOCATIONS ----------
  pelican_town: url('600px-Pelican_Town.png'),
  cindersap_forest: url('500px-CindersapForest.png'),
  community_center: url('200px-Community_Center_PT.png'),
  jojamart: url('200px-Jojamart_PT.png'),
  greenhouse: url('170px-Greenhouse.png'),

  // ---------- BUILDINGS ----------
  farmhouse: url('House_(tier_1).png'),
  bee_house: url('Bee_House.png'),
  barn: url('celeiro.png'),
  coop: url('galinheiro.png'),

  // ---------- ANIMALS ----------
  cat: url('Cat_3.png'),
  chicken_blue: url('Blue_Chicken.png'),
  chicken_golden: url('Golden_Chicken.png'),
  chicken_void: url('Void_Chicken.png'),
  cow_brown: url('Brown_Cow.png'),
  cow_white: url('White_Cow.png'),
  duck: url('Duck.png'),
  horse: url('Horse.png'),
  rabbit: url('Rabbit.png'),
  sheep: url('Sheep.png'),

  // ---------- CROPS ----------
  strawberry: url('Strawberry.png'),
  cauliflower: url('Cauliflower.png'),
  corn: url('Corn.png'),
  carrot: url('Carrot.png'),
  melon: url('Melon.png'),
  starfruit: url('Starfruit.png'),
  ancient_fruit: url('Ancient_Fruit.png'),
  cactus_fruit: url('Cactus_Fruit.png'),

  // ---------- TREE FRUITS ----------
  cherry: url('Cherry_Stage_5_Fruit.png'),
  orange: url('Orange_Stage_5_Fruit.png'),
  peach: url('Peach_Stage_5_Fruit.png'),

  // ---------- FLOWERS ----------
  blue_jazz: url('Blue_Jazz.png'),
  fairy_rose: url('Fairy_Rose.png'),
  summer_spangle: url('Summer_Spangle.png'),
  sunflower: url('Sunflower.png'),
  tulip: url('Tulip.png'),

  // ---------- JUNIMOS (sleeping) ----------
  junimo_gray: url('48px-Gray_Sleeping_Junimo.png'),
  junimo_green: url('48px-Green_Sleeping_Junimo.png'),
  junimo_orange: url('48px-Orange_Sleeping_Junimo.png'),
  junimo_red: url('48px-Red_Sleeping_Junimo.png'),
  junimo_yellow: url('48px-Yellow_Sleeping_Junimo.png'),

  // ---------- ITEMS / FOOD ----------
  cowboy_hat: url('Cowboy_Hat.png'),
  galaxy_sword: url('Galaxy_Sword.png'),
  pink_cake: url('Pink_Cake.png'),
  cheese: url('Cheese.png'),
  coffee: url('Coffee.png'),
  red_mushroom: url('Red_Mushroom.png'),
  queen_of_sauce: url('120px-Queen_of_Sauce.png'),

  // ---------- UI ----------
  dialogue_love: url('DialogueBubbleLove.png'),
  clock: url('Clock_PT.png'),
  status_wind_spring: url('StatusWindSpring.png')
}

export default ASSETS
