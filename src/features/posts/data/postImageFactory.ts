import { faker } from '@faker-js/faker';

export type PostImageFactory = {
  createListImageUri: () => string;
  createDetailsImageUri: () => string;
};

export const postImageFactory: PostImageFactory = {
  createListImageUri: () =>
    faker.image.urlLoremFlickr({ width: 32, height: 32, category: 'avatar' }),
  createDetailsImageUri: () =>
    faker.image.urlLoremFlickr({ width: 300, height: 300, category: 'nature' }),
};
