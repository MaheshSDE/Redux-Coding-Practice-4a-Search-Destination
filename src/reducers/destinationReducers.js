const initialState = {
  searchInput: '',
  destinationsList: [
    {
      id: 1,
      name: 'Taj Mahal',
      description:
        'An ivory-white marble mausoleum on the southern bank of the river Yamuna in the Indian city of Agra.',
      location: 'Agra, Uttar Pradesh',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967169/taj-mahal_cy7lel.webp',
    },
    {
      id: 2,
      name: 'Qutub Minar',
      description:
        'A minaret and "victory tower" that forms part of the Qutb complex, a UNESCO World Heritage Site in the Mehrauli area of New Delhi, India.',
      location: 'New Delhi',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967169/Qutub-Minar-Delhi_qr4dez.webp',
    },
    {
      id: 3,
      name: 'Red Fort',
      description:
        'A historic fort in the city of Delhi in India that served as the main residence of the Mughal Emperors.',
      location: 'New Delhi',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967169/Red-fort-Delhi-India-iStock-470939498_vhli6e.webp',
    },
    {
      id: 4,
      name: 'Gateway of India',
      description:
        'An arch-monument built in the early twentieth century in the city of Mumbai, India.',
      location: 'Mumbai, Maharashtra',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967169/gateway_ayxqbz.jpg',
    },
    {
      id: 5,
      name: 'Hawa Mahal',
      description:
        'A palace in Jaipur, India. It is constructed of red and pink sandstone.',
      location: 'Jaipur, Rajasthan',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967169/hawamahal_xlrow0.png',
    },
    {
      id: 6,
      name: 'Mysore Palace',
      description:
        'A historical palace and a royal residence at Mysore in the Indian state of Karnataka.',
      location: 'Mysore, Karnataka',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967169/Mysore_Palace_Morning_lyxaiz.jpg',
    },
    {
      id: 7,
      name: 'Charminar',
      description:
        'A mosque located in Hyderabad, Telangana, India. It is a landmark monument and mosque.',
      location: 'Hyderabad, Telangana',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967168/char_minarjpg_pemiwu.jpg',
    },
    {
      id: 8,
      name: 'Ajanta Caves',
      description:
        'Thirty rock-cut Buddhist cave monuments which date from the 2nd century BCE to about 480 CE in the Aurangabad district of Maharashtra, India.',
      location: 'Aurangabad, Maharashtra',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967168/ajanta-caves_r0se3f.jpg',
    },
    {
      id: 9,
      name: 'Sundarbans National Park',
      description:
        'A national park, tiger reserve, and biosphere reserve in West Bengal, India.',
      location: 'West Bengal',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967169/Sundarban_Tiger_jjiq5o.jpg',
    },
    {
      id: 10,
      name: 'Meenakshi Temple',
      description:
        'A historic Hindu temple located on the southern bank of the Vaigai River in the temple city of Madurai, Tamil Nadu, India.',
      location: 'Madurai, Tamil Nadu',
      imgUrl:
        'https://res.cloudinary.com/dpvbaiyus/image/upload/v1718967168/Meenakshi-Temple_ohmelk.jpg',
    },
  ],
}

const destinationReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'SET_SEARCH_INPUT':
      return {
        ...state,
        searchInput: action.payload,
      }
    default:
      return state
  }
}

export default destinationReducer
