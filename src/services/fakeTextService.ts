import {faker} from '@faker-js/faker';

const TITLE_WORD_COUNT = {min: 4, max: 8};
const BODY_SENTENCE_COUNT = {min: 2, max: 4};
const BODY_SENTENCE_WORD_COUNT = {min: 6, max: 12};

function capitalize(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function generateSentence(): string {
  return `${capitalize(faker.word.words({count: BODY_SENTENCE_WORD_COUNT}))}.`;
}

export function generatePostTitle(): string {
  return capitalize(faker.word.words({count: TITLE_WORD_COUNT}));
}

export function generatePostBody(): string {
  const sentenceCount = faker.number.int(BODY_SENTENCE_COUNT);
  return Array.from({length: sentenceCount}, generateSentence).join(' ');
}
