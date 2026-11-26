// Every price, policy and quote below is taken from palazzosalon.com (read November 2026).

export const links = {
  book: 'https://phorest.com/book/salons/palazzosalonspa',
  gifts: 'https://gift-cards.phorest.com/salons/palazzosalonspa',
  shop: 'http://phore.st/J1EeZ',
  facebook: 'https://www.facebook.com/PalazzoSalonSpa',
  instagram: 'https://www.instagram.com/palazzosalonspa/',
  map: 'https://www.google.com/maps/search/?api=1&query=Palazzo+Salon+%26+Spa+91+East+Main+St+Welland',
  phone: 'tel:+19057354025',
  email: 'mailto:info@palazzosalon.com',
}

export const menu = [
  {
    id: 'hair',
    label: 'Hair',
    note: 'Our team of stylists excel in gender neutral style creation and hair care.',
    groups: [
      {
        title: 'Cuts',
        items: [
          ['Short cut & style', '$40+'],
          ['Medium cut & style', '$50+'],
          ['Long cut & style', '$60+'],
          ['Clipper cut', '$31+'],
          ['Bang trim', '$5'],
          ['Beard trim', '$14'],
          ['Scalp massage with aromatherapy', '$9'],
        ],
      },
      {
        title: 'Styling',
        items: [
          ['Express blowout', '$36+'],
          ['Signature blowout', '$46+'],
          ['Luxury blowout with Redken treatment', '$60+'],
          ['Down style set in curls', '$48+'],
          ['Half up style', '$66+'],
          ['Down style with blow-dry', '$78+'],
          ['Up style', '$78+'],
          ['Perms and Keratin smoothing', 'Consultation'],
        ],
      },
    ],
  },
  {
    id: 'colour',
    label: 'Colour',
    note: '15% off every colour package when you book with a Junior Stylist.',
    groups: [
      {
        title: 'Colour packages',
        items: [
          ['Roots To Ends: root touch up, gloss, treatment, style or cut', '$163'],
          ['Highlite Era: partial highlight, toner, treatment, style or cut', '$186'],
          ['Faceframe: root touch up, faceframing foils, gloss, style or cut', '$198'],
          ['Blonde Bombshell: full highlight, toner, treatment, style or cut', '$227'],
          ['Luxury Blonding: full highlight, Olaplex mask, scalp massage', '$302'],
          ['Roots & Dimension: highlight, ombre or balayage, root colour', '$305'],
        ],
      },
      {
        title: 'Add on',
        items: [
          ['Toner', '$24+'],
          ['Colour or conditioning treatment', '$14+'],
        ],
      },
    ],
  },
  {
    id: 'barber',
    label: 'Barbering',
    note: 'Men are rediscovering the pleasures of the old-fashioned wet shave.',
    groups: [
      {
        title: 'Shaves',
        items: [
          ['Luxury hot towel shave: full face shave, face and scalp massage', '$42'],
          ['Signature line up shave: hot towel, detailed beard line up', '$30'],
          ['Express dry shave', '$18'],
        ],
      },
    ],
  },
  {
    id: 'facials',
    label: 'Facials',
    note: 'Repêchage seaweed facials, with a complimentary makeup touch up after every one.',
    groups: [
      {
        title: 'Signature',
        items: [
          ['BioLight Miracle facial', '$165'],
          ['Vita Cura 5 Phase firming facial', '$147'],
          ['Four Layer facial', '$125'],
          ['Four Layer facial with Rapidex', '$133'],
          ['Hydra Medic acne facial', '$125'],
          ['Hydra 4 Red-Out facial', '$110'],
        ],
      },
      {
        title: 'Express and peels',
        items: [
          ['Seaweed facial on-the-go', '$105'],
          ['Whiskey Stone facial', '$105'],
          ['Peel & Glow facial', '$105'],
          ['Glyco-Sea glycolic peel', '$75'],
          ['Enzymatic peel', '$75'],
          ['Express facial', '$59'],
        ],
      },
    ],
  },
  {
    id: 'massage',
    label: 'Massage',
    note: 'Couples massages are also available. Contact us for details.',
    groups: [
      {
        title: 'Swedish relaxation',
        items: [
          ['Half hour', '$72'],
          ['One hour', '$95'],
          ['Ninety minutes', '$120'],
        ],
      },
      {
        title: 'Hot stone therapy',
        items: [
          ['One hour', '$105'],
          ['Ninety minutes', '$130'],
        ],
      },
      {
        title: 'Aromatherapy relaxation',
        items: [
          ['One hour', '$101'],
          ['Ninety minutes', '$126'],
        ],
      },
    ],
  },
  {
    id: 'nails',
    label: 'Hands & Feet',
    note: 'Gender neutral manicures and pedicures. Bring flip flops for your pedicure.',
    groups: [
      {
        title: 'Manicures',
        items: [
          ['Express', '$33'],
          ['Signature', '$44'],
          ['Aroma', '$54'],
          ['Hot stone', '$54'],
        ],
      },
      {
        title: 'Pedicures',
        items: [
          ['Express', '$49'],
          ['Signature', '$64'],
          ['Aroma', '$78'],
          ['Hot stone', '$78'],
        ],
      },
      {
        title: 'Enhancements',
        items: [
          ['Colour gloss, hands', '$33'],
          ['Colour gloss with manicure', '$54'],
          ['Colour gloss, feet', '$42'],
          ['Colour gloss with pedicure', '$75'],
          ['UV artistic gel with manicure', '$68'],
          ['UV gel tips with manicure', '$74'],
          ['UV gel fill with manicure', '$60'],
        ],
      },
    ],
  },
  {
    id: 'eyes',
    label: 'Lashes & Brows',
    note: 'We suggest a patch test at least 48 hours before lash extensions.',
    groups: [
      {
        title: 'Tint and lift',
        items: [
          ['Eyebrow tinting', '$25'],
          ['Eyelash tinting', '$30'],
          ['Lash lift', '$77'],
          ['Lash lift with tint', '$99'],
        ],
      },
      {
        title: 'Extensions',
        items: [
          ['Classic faux mink, full set', '$121'],
          ['Refill', '$65'],
          ['Special occasion touch up', '$33+'],
          ['Removal', '$33'],
        ],
      },
    ],
  },
  {
    id: 'kids',
    label: 'Kids',
    note: "Don't worry, we have something for the kids too!",
    groups: [
      {
        title: 'For little ones',
        items: [
          ['Short cut & style', '$22+'],
          ['Long cut & style', '$32+'],
          ['Wash & style', '$22+'],
          ['Half-up style', '$39+'],
          ['Updo', '$50+'],
          ['Braiding', '$31+'],
          ['Mini manicure', '$23+'],
          ['Mini pedicure', '$27+'],
        ],
      },
    ],
  },
]

export const packages = [
  { name: 'Night On The Town', time: '2.5 hours', price: '$150', items: ['Signature manicure', 'Signature pedicure', 'Signature blowout'] },
  { name: 'The Day Dream', time: '3.5 hours', price: '$264', items: ['1 hour Swedish massage', 'Signature seaweed facial', 'Signature pedicure'] },
  { name: 'Head To Toe Glow', time: '2.5 hours', price: '$201', items: ['Shea butter aroma body exfoliation', 'Half hour massage', 'Aroma manicure'] },
  { name: 'Call Me Old Fashioned', time: '2.5 hours', price: '$177', items: ['Half hour Swedish massage', 'Whiskey sour pedicure', 'Whiskey sour manicure'] },
  { name: 'Tinker Bell', time: '1 hour', price: '$80', items: ['Mini manicure and pedicure', 'Wash & style', 'Goodie bag, lovely for birthdays'] },
]

export const quotes = [
  ['Stumbled upon Palazzo and was super pleased with my haircut and atmosphere of the place!', 'Michelle'],
  ['I had my hair, makeup, and nails done for a wedding and absolutely loved how I looked!', 'Leyla'],
  ['Have never felt so pampered in my life! Loved the friendly service and how clean it was there!', 'Samantha'],
  ['Great! They take the time to show you around and explain all the services and specials.', 'Jess'],
  ['Loved my massage. Very relaxing, I would like a longer one next time!', 'Lorie'],
  ['My daughter and I enjoyed our facials and haircuts. The staff are very pleasant and did a great job!', 'Jodie'],
]

export const hours = [
  ['Monday', 'Closed'],
  ['Tuesday', '9 to 5'],
  ['Wednesday', '9 to 8'],
  ['Thursday', '9 to 8'],
  ['Friday', '9 to 4'],
  ['Saturday', '9 to 4'],
  ['Sunday', 'Closed'],
]

export const policies = [
  ['Arrive early', 'Please come 15 minutes before your appointment to fill in a short health questionnaire.'],
  ['Booking', 'A credit card is kept on file to reserve your appointment.'],
  ['Changing plans', 'Give 24 hours notice for one treatment, 48 hours for several treatments or a spa package, and 1 week for group parties.'],
  ['Late changes', 'Late cancellations are charged 50% of the service cost. A missed appointment is charged 100%.'],
  ['Pricing', 'Prices are starting prices, vary with your stylist’s level and experience, and can change.'],
  ['Refer a friend', 'You get a $20 credit and your friend gets $20 off a first visit. Your credit applies to services of $100 or more.'],
]
