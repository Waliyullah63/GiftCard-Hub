export interface GiftCard {
  id: string;
  name: string;
  platform: 'Steam' | 'Xbox' | 'App Store' | 'PlayStation' | 'Nintendo' | 'Spotify';
  price: number;
  image: string;
  color: string;
  description: string;
}

export const GIFT_CARDS: GiftCard[] = [
  {
    id: '1',
    name: '$50 Steam Wallet Card',
    platform: 'Steam',
    price: 50,
    image: 'https://picsum.photos/seed/steam1/400/250',
    color: 'from-slate-800 to-slate-900',
    description: 'Add funds to your Steam Wallet and enjoy your favorite games.'
  },
  {
    id: '2',
    name: '$25 Xbox Gift Card',
    platform: 'Xbox',
    price: 25,
    image: 'https://picsum.photos/seed/xbox1/400/250',
    color: 'from-emerald-600 to-emerald-700',
    description: 'Get the latest games, add-ons, and more on Xbox and Windows.'
  },
  {
    id: '3',
    name: '$100 App Store & iTunes',
    platform: 'App Store',
    price: 100,
    image: 'https://picsum.photos/seed/apple1/400/250',
    color: 'from-blue-500 to-indigo-600',
    description: 'One card for everything Apple: products, accessories, apps, and more.'
  },
  {
    id: '4',
    name: '$50 PlayStation Store',
    platform: 'PlayStation',
    price: 50,
    image: 'https://picsum.photos/seed/ps1/400/250',
    color: 'from-blue-700 to-blue-800',
    description: 'Download the latest games and add-ons from the PlayStation Store.'
  },
  {
    id: '5',
    name: '$20 Nintendo eShop',
    platform: 'Nintendo',
    price: 20,
    image: 'https://picsum.photos/seed/nintendo1/400/250',
    color: 'from-red-600 to-red-700',
    description: 'Choose from over 1,000 games to download directly to your system.'
  },
  {
    id: '6',
    name: '$30 Spotify Premium',
    platform: 'Spotify',
    price: 30,
    image: 'https://picsum.photos/seed/spotify1/400/250',
    color: 'from-green-500 to-green-600',
    description: 'Listen to your favorite music ad-free and offline.'
  },
  {
    id: '7',
    name: '$100 Steam Wallet Card',
    platform: 'Steam',
    price: 100,
    image: 'https://picsum.photos/seed/steam2/400/250',
    color: 'from-slate-800 to-slate-900',
    description: 'The ultimate gift for any PC gamer.'
  },
  {
    id: '8',
    name: '$50 Xbox Gift Card',
    platform: 'Xbox',
    price: 50,
    image: 'https://picsum.photos/seed/xbox2/400/250',
    color: 'from-emerald-600 to-emerald-700',
    description: 'More games, more fun. The perfect gift for Xbox fans.'
  }
];
