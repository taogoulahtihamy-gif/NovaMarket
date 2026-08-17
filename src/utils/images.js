export const productPlaceholder = '/product-placeholder.svg';

export function handleImageError(event) {
  const image = event.currentTarget;
  if (image.src.endsWith(productPlaceholder)) return;
  image.onerror = null;
  image.src = productPlaceholder;
  image.classList.add('image-fallback');
}
