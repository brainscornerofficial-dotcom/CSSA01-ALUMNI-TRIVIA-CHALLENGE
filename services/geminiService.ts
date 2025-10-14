
import { Question, Difficulty } from '../types';

// Questions for Easy difficulty
const easyQuestions: Question[] = [
  {
    questionText: "When was Command Secondary School, Abakaliki (CSSA) established?",
    options: ["1980", "1984", "1991", "1976"],
    correctAnswerIndex: 1,
  },
  {
    questionText: "What is the official motto of CSSA?",
    options: ["Discipline and Knowledge", "For God and Country", "Knowledge is Power", "The Utmost for the Highest"],
    correctAnswerIndex: 0,
  },
  {
    questionText: "What is the name of the large field used for parades and sports in CSSA?",
    options: ["The Arena", "Liberation Field", "Unity Square", "Parade Ground"],
    correctAnswerIndex: 3,
  },
  {
    questionText: "In which Nigerian state is CSSA located?",
    options: ["Enugu", "Anambra", "Ebonyi", "Benue"],
    correctAnswerIndex: 2,
  },
  {
    questionText: "The student dormitories in CSSA are referred to as what?",
    options: ["Halls", "Houses", "Hostels", "Dorms"],
    correctAnswerIndex: 2,
  },
];


// Questions about alumni/students for Medium difficulty
const mediumQuestions: Question[] = [
  {
    questionText: "What was Kenneth Bromi's nickname back in CSSA?",
    options: ["The Don", "Big Guy", "Jemba", "Jazzy"],
    correctAnswerIndex: 2,
  },
  {
    questionText: "What is Stephen Obuh's nickname back in Command?",
    options: ["Lechivo", "Leechyvoo", "Lechyvoo", "Leechyvo"],
    correctAnswerIndex: 1,
  },
  {
    questionText: "Who's nickname is SHY back in CSSA.",
    options: ["Jane Nwosuagwu", "Blessing Onwurah", "Aisha Yekini", "Jane Obasi"],
    correctAnswerIndex: 2,
  },
  {
    questionText: 'What does "Oza swor" mean in CSSA parlance?',
    options: ["Slap him", "Run away", "Hug him", "Fight him"],
    correctAnswerIndex: 1,
  },
  {
    questionText: "What does 'Maliza' mean in CSSA parlance?",
    options: ["Someone with nice fragrance", "Someone with bad fragrance", "Somebody with many friends", "Somebody with long legs"],
    correctAnswerIndex: 1,
  },
  {
    questionText: 'The nickname "Kakaki" is to Micheal Bromi, as "Naked Wire" is to?',
    options: ["Iniabasi Udoh", "Ojima Jisu", "Lucky Eyong", "Kasim Hamza"],
    correctAnswerIndex: 2,
  },
];

// Questions about teachers/staff for Hard difficulty
const hardQuestions: Question[] = [
  {
    questionText: "What was Our Chemistry Teacher's nickname?",
    options: ["Chemo", "Clamo", "Clemo", "Labo"],
    correctAnswerIndex: 2,
  },
  {
    questionText: "What was IYOLE's office in CSSA?",
    options: ["Bussary", "Kitchen", "Labour", "Library"],
    correctAnswerIndex: 1, // Corresponds to 'Kitchen'
  },
  {
    questionText: "What was the name of the Commandant during our JSS1.",
    options: ["LT COL OMEDE", "COL AGADA", "COL BASSEY", "COL ISIRAOJE"],
    correctAnswerIndex: 2,
  },
  {
    questionText: "Which AO locked NEPA officials in the guardroom?",
    options: ["AO AGIDI", "AO AGABO", "AO AGADA", "AO AGOBI"],
    correctAnswerIndex: 2,
  },
  {
    questionText: "what prefect was Ibrahim Tefa back in CSSA?",
    options: ["Dinning Hall Prefect", "Sports Prefect", "Labour Prefect", "House Captain"],
    correctAnswerIndex: 3,
  },
  {
    questionText: "Whose nickname is Timex?",
    options: ["Onu Chikodili", "Imeh Emmanuel", "Kingsley Anamasonye", "Ibrahim Tefa"],
    correctAnswerIndex: 1,
  },
  {
    questionText: "Who amongst these is a Matron in the Girls Hostel.",
    options: ["Aunty Obu", "Aunty Franca", "Mrs Ugwu", "Alowere"],
    correctAnswerIndex: 3,
  },
];


/**
 * Retrieves a predefined set of trivia questions based on difficulty.
 * @param difficulty - The chosen difficulty level.
 * @returns A promise that resolves to an array of Question objects.
 */
export const generateTriviaQuestions = async (difficulty: Difficulty): Promise<Question[]> => {
  switch (difficulty) {
    case Difficulty.EASY:
      return Promise.resolve(easyQuestions);
    case Difficulty.MEDIUM:
      return Promise.resolve(mediumQuestions);
    case Difficulty.HARD:
      return Promise.resolve(hardQuestions);
    default:
        return Promise.resolve([]);
  }
};
