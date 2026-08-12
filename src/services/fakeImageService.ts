import {faker} from '@faker-js/faker';

const THUMBNAIL_SIZE = 32;
const DETAIL_IMAGE_SIZE = 300;

function generateSquareImageUrl(size: number): string {
  return faker.image.url({width: size, height: size});
}

export function generateThumbnailUrl(): string {
  return generateSquareImageUrl(THUMBNAIL_SIZE);
}

export function generateDetailImageUrl(): string {
  return generateSquareImageUrl(DETAIL_IMAGE_SIZE);
}
