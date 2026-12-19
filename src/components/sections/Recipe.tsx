import { useShop } from '@/shop/useShop';
import { imageUrl } from '@/utils/imageUrl';
import { ChefHat } from 'lucide-react';

export function Recipe({ cut }: { cut: string }) {
  const { t } = useShop();
  const [title, method] =
    cut === 'strips'
      ? [
          t('Pepper chicken fry', 'మిరియాల చికెన్ ఫ్రై'),
          t(
            'Sauté sliced onion and curry leaves. Stir-fry the strips with ginger, garlic and crushed black pepper until cooked through. Finish with lime.',
            'ఉల్లిపాయలు, కరివేపాకు వేయించండి. చికెన్ స్ట్రిప్స్, అల్లం, వెల్లుల్లి, మిరియాల పొడి వేసి పూర్తిగా ఉడికే వరకు వేయించండి. చివరగా నిమ్మరసం కలపండి.',
          ),
        ]
      : cut === 'cubes'
        ? [
            t('Chicken tikka', 'చికెన్ టిక్కా'),
            t(
              'Coat the cubes in thick yogurt, ginger, garlic, chilli and garam masala. Thread onto skewers with peppers and grill, turning until cooked through. Serve with mint chutney.',
              'చికెన్ ముక్కలకు పెరుగు, అల్లం, వెల్లుల్లి, కారం, గరం మసాలా పట్టించండి. క్యాప్సికంతో కలిపి పుల్లలకు గుచ్చి తిప్పుతూ పూర్తిగా కాల్చండి. పుదీనా చట్నీతో వడ్డించండి.',
            ),
          ]
        : [
            t('Chicken dum biryani', 'చికెన్ దమ్ బిర్యానీ'),
            t(
              'Cook the chunks through with yogurt, biryani masala and browned onions. Layer with parboiled basmati, mint and ghee. Cover and steam gently until the rice is tender.',
              'పెరుగు, బిర్యానీ మసాలా, వేయించిన ఉల్లిపాయలతో చికెన్ పూర్తిగా ఉడికించండి. సగం ఉడికిన బాస్మతి బియ్యం, పుదీనా, నెయ్యి పొరలుగా వేసి మూత పెట్టి అన్నం ఉడికే వరకు దమ్ చేయండి.',
            ),
          ];
  return (
    <article className="dish" key={cut} aria-live="polite">
      <img src={imageUrl('/images/recipe-' + cut + '.webp')} loading="lazy" alt={title} />
      <div>
        <p className="eyebrow">
          <ChefHat size={18} />
          {t('Recipe for this cut', 'ఈ కట్‌తో వంటకం')}
        </p>
        <h3>{title}</h3>
        <p>{method}</p>
      </div>
    </article>
  );
}
