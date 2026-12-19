import { useState } from 'react';
import { ChefHat, ChevronDown, Clock, Users } from 'lucide-react';
import type { cuts } from '@/data/cuts';
import { useShop } from '@/shop/useShop';
import { RecipePhoto } from '@/components/ui/RecipePhoto';

type Cut = (typeof cuts)[number]['id'];
type Pair = [string, string];
type RecipeData = {
  title: Pair;
  prep: number;
  cook: number;
  chill?: number;
  rest?: number;
  // Quantities for two portions.
  ingredients: [number, string, string][];
  steps: Pair[];
};

const recipes: Record<Cut, RecipeData> = {
  strips: {
    title: ['Pepper chicken fry', 'మిరియాల చికెన్ ఫ్రై'],
    prep: 10,
    cook: 15,
    ingredients: [
      [250, 'g chicken strips', 'గ్రా చికెన్ స్ట్రిప్స్'],
      [75, 'g sliced onion', 'గ్రా తరిగిన ఉల్లిపాయ'],
      [1, 'tbsp oil', 'టేబుల్ స్పూన్ నూనె'],
      [8, 'curry leaves', 'కరివేపాకులు'],
      [1, 'tsp ginger-garlic paste', 'టీ స్పూన్ అల్లం వెల్లుల్లి పేస్ట్'],
      [1, 'tsp cracked black pepper', 'టీ స్పూన్ నలిపిన మిరియాలు'],
      [2, 'tsp lime juice', 'టీ స్పూన్లు నిమ్మరసం'],
    ],
    steps: [
      [
        'Heat the oil in a wide pan. Fry the onion and curry leaves for 4–5 minutes. Stir in the ginger-garlic paste for 30 seconds.',
        'వెడల్పాటి పాన్‌లో నూనె వేడి చేసి ఉల్లిపాయ, కరివేపాకు 4–5 నిమిషాలు వేయించండి. అల్లం వెల్లుల్లి పేస్ట్ వేసి 30 సెకన్లు కలపండి.',
      ],
      [
        'Season the strips with salt and pepper. Fry in a single layer, turning until browned and cooked through. Work in batches if needed. Finish with lime juice.',
        'స్ట్రిప్స్‌కు ఉప్పు, మిరియాలు పట్టించి ఒకే పొరగా వేసి తిప్పుతూ పూర్తిగా వేయించండి. అవసరమైతే విడతలుగా చేయండి. చివరగా నిమ్మరసం కలపండి.',
      ],
    ],
  },
  cubes: {
    title: ['Chicken tikka', 'చికెన్ టిక్కా'],
    prep: 10,
    chill: 30,
    cook: 18,
    ingredients: [
      [300, 'g chicken cubes', 'గ్రా చికెన్ క్యూబ్స్'],
      [3, 'tbsp thick yogurt', 'టేబుల్ స్పూన్లు చిక్కటి పెరుగు'],
      [1, 'tsp ginger-garlic paste', 'టీ స్పూన్ అల్లం వెల్లుల్లి పేస్ట్'],
      [0.5, 'tsp chilli powder', 'టీ స్పూన్ కారం'],
      [1, 'tsp garam masala', 'టీ స్పూన్ గరం మసాలా'],
      [100, 'g chopped capsicum', 'గ్రా తరిగిన క్యాప్సికమ్'],
      [2, 'tsp oil', 'టీ స్పూన్లు నూనె'],
    ],
    steps: [
      [
        'Mix yogurt, spices, ginger-garlic paste and salt. Coat the chicken and marinate in the fridge for 30 minutes. Heat the oven to 220°C.',
        'పెరుగు, మసాలాలు, అల్లం వెల్లుల్లి పేస్ట్, ఉప్పు కలిపి చికెన్‌కు పట్టించండి. ఫ్రిజ్‌లో 30 నిమిషాలు ఉంచండి. ఓవెన్‌ను 220°Cకు వేడి చేయండి.',
      ],
      [
        'Thread chicken and capsicum onto metal skewers. Brush with oil and roast over a tray for about 18 minutes, turning halfway.',
        'చికెన్, క్యాప్సికమ్ ముక్కలను లోహపు పుల్లలకు గుచ్చి నూనె రాయండి. ట్రే పైన సుమారు 18 నిమిషాలు కాల్చండి. మధ్యలో ఒకసారి తిప్పండి.',
      ],
    ],
  },
  chunks: {
    title: ['Chicken dum biryani', 'చికెన్ దమ్ బిర్యానీ'],
    prep: 20,
    cook: 45,
    rest: 10,
    ingredients: [
      [300, 'g chicken chunks', 'గ్రా పెద్ద చికెన్ ముక్కలు'],
      [150, 'g basmati rice', 'గ్రా బాస్మతి బియ్యం'],
      [150, 'g sliced onion', 'గ్రా తరిగిన ఉల్లిపాయ'],
      [2, 'tbsp ghee', 'టేబుల్ స్పూన్లు నెయ్యి'],
      [3, 'tbsp plain yogurt', 'టేబుల్ స్పూన్లు పెరుగు'],
      [2, 'tsp biryani masala', 'టీ స్పూన్లు బిర్యానీ మసాలా'],
      [1, 'tsp ginger-garlic paste', 'టీ స్పూన్ అల్లం వెల్లుల్లి పేస్ట్'],
      [2, 'tbsp chopped mint', 'టేబుల్ స్పూన్లు తరిగిన పుదీనా'],
    ],
    steps: [
      [
        'Soak the rice for 15 minutes. Brown the onion in half the ghee in a heavy pot. Set half the onion aside.',
        'బియ్యం 15 నిమిషాలు నానబెట్టండి. మందపాటి పాత్రలో సగం నెయ్యితో ఉల్లిపాయను వేయించండి. సగం ఉల్లిపాయ పక్కన పెట్టండి.',
      ],
      [
        'Add chicken, yogurt, masala, ginger-garlic paste and salt to the pot. Simmer until the chicken is cooked and the sauce is thick. Meanwhile boil the rice in salted water until the centre is still firm, then drain.',
        'పాత్రలో చికెన్, పెరుగు, మసాలా, అల్లం వెల్లుల్లి పేస్ట్, ఉప్పు వేసి చికెన్ ఉడికి గ్రేవీ చిక్కబడే వరకు ఉడికించండి. ఉప్పు నీటిలో బియ్యం కొద్దిగా గట్టిగా ఉండే వరకు ఉడికించి వార్చండి.',
      ],
      [
        'Layer the rice over the chicken. Top with mint, reserved onion and remaining ghee. Cover tightly, steam on low for 15 minutes and rest off the heat for 10 minutes.',
        'చికెన్ పైన అన్నం, పుదీనా, మిగిలిన ఉల్లిపాయ, నెయ్యి వేయండి. మూత బిగించి చిన్న మంటపై 15 నిమిషాలు దమ్ చేయండి. మంట ఆపి 10 నిమిషాలు ఉంచండి.',
      ],
    ],
  },
};

export function Recipe({ cut }: { cut: Cut }) {
  const { t } = useShop();
  const [serves, setServes] = useState(2);
  const recipe = recipes[cut];
  const title = t(...recipe.title);
  const minute = t('min', 'ని.');
  return (
    <article className="dish" key={cut}>
      <RecipePhoto cut={cut} title={title} />
      <div className="recipe-copy">
        <p className="eyebrow">
          <ChefHat size={18} />
          {t('Recipe for this cut', 'ఈ కట్‌తో వంటకం')}
        </p>
        <h3 aria-live="polite">{title}</h3>
        <p className="recipe-times">
          <Clock size={17} />
          <span>
            {t('Prep', 'తయారీ')} {recipe.prep} {minute}
          </span>
          {recipe.chill && (
            <span>
              {t('Marinate', 'మసాలాలో ఉంచడం')} {recipe.chill} {minute}
            </span>
          )}
          <span>
            {t('Cook', 'వంట')} ~{recipe.cook} {minute}
          </span>
          {recipe.rest && (
            <span>
              {t('Rest', 'విశ్రాంతి')} {recipe.rest} {minute}
            </span>
          )}
        </p>
        <div className="portions" role="group" aria-label={t('Servings', 'ఎంతమందికి')}>
          <Users size={17} />
          {t('Serves', 'ఎంతమందికి')}
          {[2, 4, 6].map((n) => (
            <button key={n} type="button" aria-pressed={serves === n} onClick={() => setServes(n)}>
              {n}
            </button>
          ))}
        </div>
        <p className="recipe-amount" aria-live="polite">
          {(recipe.ingredients[0][0] * serves) / 2} {t(recipe.ingredients[0][1], recipe.ingredients[0][2])}
        </p>
      </div>
      <details className="recipe-details">
        <summary>
          {t('Ingredients and method', 'కావాల్సినవి, తయారీ విధానం')}
          <ChevronDown size={18} />
        </summary>
        <div className="recipe-body">
          <ul>
            {recipe.ingredients.map(([amount, en, te]) => (
              <li key={en}>
                <b>{(amount * serves) / 2}</b> {t(en, te)}
              </li>
            ))}
            <li>{t('Salt to taste', 'రుచికి సరిపడా ఉప్పు')}</li>
          </ul>
          <div>
            <ol>
              {recipe.steps.map(([en, te]) => (
                <li key={en}>{t(en, te)}</li>
              ))}
            </ol>
            <p>
              {t(
                'Times are approximate. Check the thickest piece with a food thermometer. It should reach at least 74°C.',
                'సమయాలు అంచనా మాత్రమే. మందమైన ముక్క లోపలి ఉష్ణోగ్రత కనీసం 74°C చేరిందో ఫుడ్ థర్మామీటర్‌తో చూడండి.',
              )}
            </p>
          </div>
        </div>
      </details>
    </article>
  );
}
