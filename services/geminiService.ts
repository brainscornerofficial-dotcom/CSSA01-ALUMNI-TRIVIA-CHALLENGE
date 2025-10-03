
import { GoogleGenAI, Type } from "@google/genai";
import { Question, Difficulty } from '../types';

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
];


const triviaSchema = {
  type: Type.OBJECT,
  properties: {
    questions: {
      type: Type.ARRAY,
      description: 'A list of 5 trivia questions.',
      items: {
        type: Type.OBJECT,
        properties: {
          questionText: {
            type: Type.STRING,
            description: 'The text of the trivia question.',
          },
          options: {
            type: Type.ARRAY,
            description: 'An array of four possible answers.',
            items: {
              type: Type.STRING,
            },
          },
          correctAnswerIndex: {
            type: Type.INTEGER,
            description: 'The 0-based index of the correct answer in the options array.',
          },
        },
        required: ['questionText', 'options', 'correctAnswerIndex'],
      },
    },
  },
  required: ['questions'],
};


/**
 * Generates trivia questions based on difficulty.
 * - Easy: Fetches questions about CSSA Abakaliki from the Gemini API.
 * - Medium: Returns a hardcoded list of questions about students.
 * - Hard: Returns a hardcoded list of questions about teachers/staff.
 * @param difficulty - The chosen difficulty level.
 * @returns A promise that resolves to an array of Question objects.
 */
export const generateTriviaQuestions = async (difficulty: Difficulty): Promise<Question[]> => {
  switch (difficulty) {
    case Difficulty.EASY:
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: "Generate 5 easy multiple-choice trivia questions about Command Secondary School, Abakaliki, Ebonyi State, Nigeria. Important: The school was established in 1984. The questions should be suitable for alumni and cover general knowledge about the school. Provide four options for each question, and identify the correct answer's index.",
          config: {
            responseMimeType: "application/json",
            responseSchema: triviaSchema,
          },
        });
        
        const jsonText = response.text.trim();
        const parsed = JSON.parse(jsonText);
        
        if (!parsed.questions || parsed.questions.length === 0) {
          throw new Error("AI returned no questions.");
        }
        
        return parsed.questions;
      } catch (error) {
        console.error("Error generating trivia questions from Gemini API:", error);
        throw new Error("Could not generate questions. The AI might be busy. Please try again later.");
      }
    case Difficulty.MEDIUM:
      return Promise.resolve(mediumQuestions);
    case Difficulty.HARD:
      return Promise.resolve(hardQuestions);
    default:
        return Promise.resolve([]);
  }
};
