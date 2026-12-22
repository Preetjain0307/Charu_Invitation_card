import { mediaConfig } from './mediaConfig';

/**
 * Exact Wedding Patrika Data for Charu & Dishank Ji
 * All names, spellings, invocations, dates, and contacts preserved verbatim from the 6-page Patrika.
 */
export const weddingData = {
  couple: {
    bride: {
      firstName: 'Charu',
      fullName: 'Charu',
      grandParents: 'Late Parudevi Jorawarmalji Taprani',
      parents: 'Smt. Sangeeta Bharat Taprani',
    },
    groom: {
      firstName: 'Dishank Ji',
      fullName: 'Dishank Ji',
      grandParents: 'Pankhuben Ratanchandji Mehta',
      parents: 'Smt. Anita Mahendraji Mehta',
    },
    displayTitle: 'Charu & Dishank Ji',
    hashtag: '#CharuWedsDishank',
  },

  weddingDateDisplay: '2 February 2027',
  weddingDayDate: 'Tuesday, 2nd February 2027',
  displayDates: '1st & 2nd February 2027',

  venue: {
    name: 'Prakash Farm House',
    city: 'Takhatgarh',
    fullAddress: 'Prakash Farm House, Takhatgarh',
    mapUrl: 'https://maps.google.com/?q=Prakash+Farm+House+Takhatgarh+Rajasthan',
  },

  nimantrak: {
    heading: 'निमंत्रकः',
    name: 'श्री जोरावरमलजी गलालजी टापराणी',
    place: 'रेवदर (भायंदर)',
  },

  formalInvitation: {
    invocations: [
      '॥ श्री शांतिनाथाय नमः ॥',
      '॥ श्री आदिनाथाय नमः ॥',
      '॥ श्री पार्श्वनाथाय नमः ॥',
    ],
    salutation: 'श्रीमान् मान्यवर,',
    intro: 'मंगलमय भगवान की असीम कृपा से हमारे यहाँ',
    heading: '॥ का शुभ विवाह ॥',
    closing:
      'के शुभ दिन निश्चित हुआ है। अतः इस शुभ अवसर पर आप सपरिवार पधारकर नव-दंपती को आशीर्वाद प्रदान कर हमें अनुगृहीत करें।',
  },

  events: {
    carnival: {
      id: 'carnival',
      title: 'Carnival',
      date: '1 February 2027',
      time: '2 PM onwards',
      venue: 'Prakash Farm House, Takhatgarh',
      dressCode: {
        men: 'Jacket / Short Kurta',
        women: 'Co-ords / Indo-western (Pastel Colours)',
      },
      highlights: [
        {
          id: 'haldi-pool',
          title: 'Lotus-Pool Haldi',
          description:
            'Couple seated opposite each other in a decorative lotus-shaped shallow pool, playfully applying Haldi.',
        },
        {
          id: 'ring-game',
          title: 'Flower-Petal Ring Hunt',
          description:
            'Joyful ring-finding game in flower-petal-covered water amidst cheers and laughter.',
        },
        {
          id: 'carnival-games',
          title: 'Carnival & Ferris Wheel',
          description:
            'Couple dancing at the sunlit carnival with festive lights, games, and Ferris wheel.',
        },
      ],
      media: mediaConfig.carnival,
    },

    sangeet: {
      id: 'sangeet',
      title: 'Sangeet with DJ',
      date: '1 February 2027',
      time: '7 PM onwards',
      venue: 'Prakash Farm House, Takhatgarh',
      dressCode: {
        men: 'Indo-western',
        women: 'Drape / Saree',
      },
      media: mediaConfig.sangeet,
    },

    wedding: {
      id: 'wedding',
      title: 'Shubh Vivah',
      date: '2 February 2027',
      dayDate: 'Tuesday, 2nd February 2027',
      venue: 'Prakash Farm House, Takhatgarh',
      media: mediaConfig.weddingPheras,
    },

    manglik: {
      id: 'manglik',
      invocations: [
        '॥ श्री गणेशाय नमः ॥',
        '॥ श्री अंबिकामाताय नमः ॥',
        '॥ श्री नाकोड़ा भेरुजी नमः ॥',
      ],
      salutation: 'मान्यवर,',
      intro:
        'परमपिता परमात्मा की परम कृपा से इस आनंदमय बेला का आगमन हुआ है।',
      brideLine:
        'के मंगलमय परिणय पर आप सपरिवार पधारकर वधू को स्नेहिल शुभाशीर्वाद प्रदान कर हमें अनुगृहीत करें।',
      heading: '॥ मांगलिक कार्यक्रम ॥',
      dateHindi: 'दि. 2 फरवरी',
      baratCeremonyHindi: 'बारात स्वागत',
      baratTimeHindi: 'सुबह 11:00 बजे',
      ceremonyHindi: 'हस्त मिलाप',
      timeHindi: 'सुबह 11:30 बजे',
      venueHeading: '॥ शुभ स्थल ॥',
      venueName: 'Prakash Farm House',
      venueCity: '(Takhatgarh)',
      contactHeading: '॥ संपर्क ॥',
      contacts: [
        { name: 'Mafatlal Taprani', phones: ['9969545350'] },
        { name: 'Bharat Taprani', phones: ['8619572202', '7498489887'] },
      ],
    },
  },

  familyPatrika: {
    divyaAshish: {
      heading: '॥ दिव्य आशिष ॥',
      members: [
        'स्व. गलालजी जगाजी',
        'स्व. मगीबाई गलालजी',
        'स्व. कनकाबेन तेजमलजी',
        'स्व. जोरावरमलजी गलालजी',
        'स्व. पारुदेवी जोरावरमलजी',
        'स्व. गेनमलजी गलालजी',
        'स्व. पुखराजजी गलालजी',
        'स्व. उर्मिलादेवी चुनीलालजी',
      ],
    },
    darshanabhilashi: {
      heading: '॥ दर्शनाभिलाषी ॥',
      text: 'चुन्नीलाल, रमणलाल, मफतलाल, भरत, शशिकांत, निकेश, अतुल, विपुल, अंकित, प्रवीण, अंकुर, निलेश, समस्त टापराणी परिवार',
    },
    visheshPrarthi: {
      heading: '॥ विशेष प्रार्थी ॥',
      text: 'इन्द्रादेवी, जवीदेवी, कमलादेवी, मीनाक्षी, संगीता, भानु, मोनिका, शिल्पा, नीलम, टीना, करिश्मा, विनल, अपेक्षा',
    },
    snehashish: {
      heading: '॥ स्नेहाशीष ॥',
      members: [
        'नयना विपुलजी',
        'भाविका संकेतजी',
        'दर्शिका मेहुलजी',
        'रिया दीपकजी',
        'ट्विंकल क्रतिकजी',
      ],
    },
    aagrahAamantran: {
      heading: '॥ आग्रह युक्त आमंत्रण ॥',
      text: 'अविन, काजल, सोहन, प्राची, सुजल, मोक्षित, यक्षित, दिव्य, प्रिशा, हीत, रियान, तनिष्का, ध्वीन, युग, आर्यांश, शैलीना, पाहि, एकांश',
    },
    swagat: {
      heading: '॥ हम भी करेंगे आपका स्वागत ॥',
      text: 'कायरा, आहान, जिवेन, मेहान, पेहेर',
    },
  },

  finalMessage: {
    headline: 'Two Souls, One Eternal Journey',
    quote:
      'Your presence, prayers, and warm blessings mean the world to us as we begin our forever together.',
    signature: 'Charu & Dishank Ji',
    media: mediaConfig.finalSunset,
  },
};
