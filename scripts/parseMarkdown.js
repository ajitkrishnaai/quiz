import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const rootDir = join(__dirname, '..');

// ============================================
// Parse Questions from Markdown
// ============================================
function parseQuestions() {
  console.log('📚 Parsing questions...');

  const content = readFileSync(join(rootDir, 'questions/living-earth-questions.md'), 'utf-8');
  const questions = [];

  // Split by question headers (### Question N)
  const questionBlocks = content.split(/### Question \d+/).slice(1);

  let id = 1;
  let currentUnit = 1;
  let currentUnitName = 'Ecology';

  for (const block of questionBlocks) {
    // Check for unit changes (## Unit N:)
    const unitMatch = content.substring(0, content.indexOf(block)).match(/## Unit (\d+): ([^\n]+)/g);
    if (unitMatch && unitMatch.length > 0) {
      const lastUnit = unitMatch[unitMatch.length - 1];
      const unitNumMatch = lastUnit.match(/## Unit (\d+): ([^\n]+)/);
      if (unitNumMatch) {
        currentUnit = parseInt(unitNumMatch[1]);
        currentUnitName = unitNumMatch[2].split('(')[0].trim();
      }
    }

    // Parse topic and difficulty
    const topicMatch = block.match(/\*\*Topic:\*\* ([^|]+)\|/);
    const difficultyMatch = block.match(/\*\*Difficulty:\*\* (\w+)/);

    const topic = topicMatch ? topicMatch[1].trim() : 'General';
    const difficulty = difficultyMatch ? difficultyMatch[1].toLowerCase() : 'medium';

    // Parse question text (everything between difficulty line and first answer)
    const lines = block.split('\n').filter(l => l.trim());
    let questionText = '';
    let answerStartIndex = 0;

    for (let i = 0; i < lines.length; i++) {
      if (lines[i].trim().startsWith('- A)')) {
        answerStartIndex = i;
        break;
      }
      if (!lines[i].includes('**Topic:**') && !lines[i].includes('**Difficulty:**')) {
        questionText += lines[i].trim() + ' ';
      }
    }
    questionText = questionText.trim();

    if (!questionText) continue;

    // Parse answers
    const choices = {};
    let correctAnswer = '';

    for (let i = answerStartIndex; i < answerStartIndex + 4 && i < lines.length; i++) {
      const line = lines[i];
      const answerMatch = line.match(/- ([A-D])\) (.+)/);
      if (answerMatch) {
        const letter = answerMatch[1];
        let answerText = answerMatch[2].trim();

        // Check if this is the correct answer (has checkmark)
        if (answerText.includes('✓')) {
          correctAnswer = letter;
          answerText = answerText.replace('✓', '').trim();
        }

        choices[letter] = answerText;
      }
    }

    // Parse explanation
    const explanationMatch = block.match(/\*\*Explanation:\*\* ([^\n]+(?:\n(?!\*\*|###|---).*)*)/);
    const explanation = explanationMatch ? explanationMatch[1].trim() : '';

    if (Object.keys(choices).length === 4 && correctAnswer && questionText) {
      questions.push({
        id,
        unit: currentUnit,
        unitName: currentUnitName,
        topic,
        difficulty,
        question: questionText,
        choices,
        correctAnswer,
        explanation
      });
      id++;
    }
  }

  console.log(`✅ Parsed ${questions.length} questions`);
  return questions;
}

// ============================================
// Parse Slang from Markdown
// ============================================
function parseSlang() {
  console.log('🗣️ Parsing slang responses...');

  const content = readFileSync(join(rootDir, 'responses/slang.md'), 'utf-8');

  const correct = [];
  const incorrect = [];

  // Split by main sections
  const correctSection = content.split('# Part 1: Correct Answer Responses')[1]?.split('# Part 2:')[0] || '';
  const incorrectSection = content.split('# Part 2: Incorrect Answer Responses')[1]?.split('# Usage Notes')[0] || '';

  // Parse correct responses
  const correctMatches = correctSection.match(/^\d+\. "([^"]+)"/gm);
  if (correctMatches) {
    for (const match of correctMatches) {
      const text = match.match(/^\d+\. "([^"]+)"/)?.[1];
      if (text) correct.push(text);
    }
  }

  // Parse incorrect responses
  const incorrectMatches = incorrectSection.match(/^\d+\. "([^"]+)"/gm);
  if (incorrectMatches) {
    for (const match of incorrectMatches) {
      const text = match.match(/^\d+\. "([^"]+)"/)?.[1];
      if (text) incorrect.push(text);
    }
  }

  console.log(`✅ Parsed ${correct.length} correct responses, ${incorrect.length} incorrect responses`);

  return { correct, incorrect };
}

// ============================================
// Main
// ============================================
function main() {
  console.log('🚀 Starting markdown parsing...\n');

  // Ensure data directory exists
  const dataDir = join(rootDir, 'src/data');
  mkdirSync(dataDir, { recursive: true });

  // Parse and write questions
  const questions = parseQuestions();
  const questionsOutput = {
    metadata: {
      course: 'Living Earth: Biology, Ecology, Earth Systems',
      grade: 9,
      district: 'Mount Diablo USD',
      standard: 'California NGSS',
      totalQuestions: questions.length,
      generatedDate: new Date().toISOString().split('T')[0]
    },
    questions
  };
  writeFileSync(
    join(dataDir, 'questions.json'),
    JSON.stringify(questionsOutput, null, 2)
  );
  console.log('📝 Written: src/data/questions.json');

  // Parse and write slang
  const slang = parseSlang();
  writeFileSync(
    join(dataDir, 'slang.json'),
    JSON.stringify(slang, null, 2)
  );
  console.log('📝 Written: src/data/slang.json');

  console.log('\n✨ Done!');
}

main();
