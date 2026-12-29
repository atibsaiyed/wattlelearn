import { Question } from '../types';

/**
 * Generates a calm, non-spoiler tutoring hint for any WattleLearn question.
 * Uses an explicit q.tip when authored; otherwise provides a smart strategy
 * clue tailored to the question's domain, kind, and topic.
 */
export function getQuestionHint(q: Question): string {
  if (q.tip && q.tip.trim().length > 0) {
    return q.tip;
  }

  const t = q.topic.toLowerCase();

  if (q.kind === 'spot_error') {
    return 'Read the sentence slowly word by word—say tricky words out loud and watch for silent letters, double consonants, or Australian spellings (-our, -ise).';
  }

  if (q.domain === 'reading') {
    if (t.includes('vocab')) {
      return 'Expand the text and re-read the sentence right before and after the word—try swapping each option in to see which sounds most natural.';
    }
    if (t.includes('infer') || t.includes('feel') || t.includes('character') || t.includes('symbol')) {
      return 'The exact answer might not be printed word-for-word. Look for actions, body language, or descriptive clues that hint at what’s really going on.';
    }
    if (t.includes('purpose') || t.includes('argument') || t.includes('rhetor') || t.includes('counter')) {
      return 'Ask yourself: is the author trying to entertain, inform, or convince the reader? Notice strong verbs and contrasting words like “yet” or “instead”.';
    }
    return 'Tap “Expand text” and scan for the key noun or number from the question—then check that the whole option matches what the passage actually says.';
  }

  if (q.domain === 'conventions') {
    if (t.includes('apostrophe')) {
      return 'Ask: does it show ownership (belonging to someone), or a missing letter (contraction)? Plain plurals never take an apostrophe!';
    }
    if (t.includes('homophone')) {
      return 'Try testing each choice’s meaning in the blank—for example, swap “too” with “also” or “it’s” with “it is”.';
    }
    if (t.includes('speech')) {
      return 'Check where the closing speech marks sit—punctuation for the spoken words belongs inside the speech marks.';
    }
    if (t.includes('comma') || t.includes('colon') || t.includes('semicolon') || t.includes('clause')) {
      return 'Read where you naturally pause for two independent thoughts. Two full sentences need a semicolon, full stop, or conjunction—never just a comma.';
    }
    if (t.includes('tense')) {
      return 'Look at the first verb or time word in the sentence (like “Yesterday” or “When it cleared”)—keep every verb in the same time zone.';
    }
    if (t.includes('pronoun')) {
      return 'Say the sentence aloud with just the pronoun (drop the other person’s name) or check whether it follows a preposition like “between” or “with”.';
    }
    return 'Eliminate the options that sound awkward when read aloud, then double-check capital letters and end punctuation.';
  }

  // Numeracy hints
  if (t.includes('place value')) {
    return 'Label the columns from right to left: Ones, Tens, Hundreds.';
  }
  if (t.includes('time') || t.includes('timetable')) {
    return 'Hop forward to the next clean hour first (e.g. :00), then add the leftover minutes.';
  }
  if (t.includes('money') || t.includes('discount')) {
    return t.includes('discount')
      ? 'First find the discount amount (e.g. 10% + half for 15%), then subtract it from the original price.'
      : 'Find the total spent first, then subtract from the note you paid with.';
  }
  if (t.includes('fraction') || t.includes('decimal')) {
    return 'For decimals, add trailing zeros so every number has the same length. For fractions, scale top and bottom by the exact same factor.';
  }
  if (t.includes('perimeter')) {
    return 'Perimeter adds ALL sides around the outside—don’t leave any side out!';
  }
  if (t.includes('area') || t.includes('volume')) {
    return t.includes('volume')
      ? 'Volume = length × width × height. Multiply carefully in two easy steps.'
      : 'Area of a rectangle = length × width (answer in square units).';
  }
  if (t.includes('angle') || t.includes('triangle')) {
    return 'Angles inside any triangle always add up to 180°. Obtuse angles are between 90° and 180°.';
  }
  if (t.includes('ratio')) {
    return 'Find the multiplier that scales the known side of the ratio, then multiply the other side by the exact same number.';
  }
  if (t.includes('algebra') || t.includes('equation')) {
    return 'Undo addition/subtraction first on both sides, then undo multiplication/division to isolate the variable.';
  }
  if (t.includes('percentage') || t.includes('interest')) {
    return 'Convert percentages to decimals (e.g. 20% = 0.20, 5% = 0.05) before multiplying or dividing.';
  }
  if (t.includes('pythagoras')) {
    return 'Use a² + b² = c² where c is the longest side (hypotenuse), then take the square root.';
  }
  if (t.includes('index')) {
    return 'With the same base: add powers when multiplying, subtract powers when dividing.';
  }
  if (t.includes('mean') || t.includes('data') || t.includes('graph')) {
    return 'Read the axis or row labels carefully. To find the mean, add all values together and divide by how many values there are.';
  }
  if (t.includes('order of operations')) {
    return 'Remember BOMDAS: multiply or divide BEFORE adding or subtracting.';
  }
  return 'Break the problem into two small steps, write down the key numbers from the prompt, and check your answer makes sense!';
}
