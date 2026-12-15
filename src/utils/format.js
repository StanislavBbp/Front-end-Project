export function pluralizeReviews(count) {
  return `${count} ${count === 1 ? 'review' : 'reviews'}`;
}

export function describeRating(rating, reviews = 0) {
  if (!rating) return 'No ratings yet';
  return `Rating ${rating} out of 5, ${pluralizeReviews(reviews)}`;
}
