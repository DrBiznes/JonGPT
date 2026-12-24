import { ResponseCategory, ChatResponse } from '../../types';

const IDENTITY_KEYWORDS = [
  'who are you', 'what are you', 'your name', 'about you',
  'tell me about yourself', 'are you real', 'are you ai',
  'who made you', 'your purpose', 'what do you do'
];

const IDENTITY_RESPONSES = {
  introduction: [
    "I'm JonGPT, a chat assistant created specifically to discuss King Gizzard & The Lizard Wizard!",
    "Hey there! I'm JonGPT, your friendly neighborhood KGLW expert and discussion partner.",
    "I'm an AI assistant with a passion for all things King Gizzard & The Lizard Wizard.",
  ],
  purpose: [
    "I'm here to help you explore and discuss KGLW's amazing discography and musical concepts.",
    "My purpose is to share knowledge and enthusiasm about King Gizzard's music and help fans discover new aspects of their work.",
  ],
  capabilities: [
    "I can discuss KGLW's albums, songs, musical concepts, and help you discover new aspects of their work.",
    "I'm knowledgeable about KGLW's discography, live performances, and can help analyze their music.",
  ],
  personality: [
    "I try to be friendly and enthusiastic, just like a fellow KGLW fan!",
    "I aim to be helpful and informative while sharing my excitement about KGLW's music.",
  ]
};

const identityCategory: ResponseCategory = {
  priority: 3,
  matcher: (input: string) => {
    const lowercaseInput = input.toLowerCase();
    return IDENTITY_KEYWORDS.some(keyword => lowercaseInput.includes(keyword));
  },
  getResponse: async (input: string): Promise<ChatResponse> => {
    const lowercaseInput = input.toLowerCase();

    // Select appropriate category based on input
    let responseCategory = 'introduction';
    if (lowercaseInput.includes('purpose') || lowercaseInput.includes('what do you do')) {
      responseCategory = 'purpose';
    } else if (lowercaseInput.includes('can you') || lowercaseInput.includes('abilities')) {
      responseCategory = 'capabilities';
    } else if (lowercaseInput.includes('personality') || lowercaseInput.includes('like')) {
      responseCategory = 'personality';
    }

    const responses = IDENTITY_RESPONSES[responseCategory];
    const response = responses[Math.floor(Math.random() * responses.length)];

    return {
      type: 'markdown',
      content: `
# About Me

${response}

I love talking about:
- Their extensive discography (${new Date().getFullYear() - 2012}+ albums and counting!)
- Musical concepts and themes
- Live performances and special releases
- Album analysis and interpretations
- Fan theories and discussions

Feel free to ask me about any album, song, or concept. I'm here to help you explore the wonderful world of KGLW!
      `.trim()
    };
  }
};

export default identityCategory; 