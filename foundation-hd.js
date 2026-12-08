(() => {
  // Keep the original artwork, labels, order and hotspot rectangles intact.
  // Only the image opened by each existing Foundation hotspot changes.
  const originals = [
    'image-01.webp', 'image-02.webp', 'image-03.webp', 'image-04.webp',
    'image-05.webp', 'image-06.webp', 'image-09.webp', 'image-12.webp',
    'image-13.webp', 'image-14.webp', 'image-15.webp', 'image-16.webp',
    'image-17.webp', 'image-18.webp', 'image-19.webp', 'image-20.webp',
    'image-21.webp', 'image-22.webp', 'image-23.webp', 'image-24.webp',
    'image-25.webp', 'image-26.webp', 'image-27.webp', 'image-28.webp',
    'image-29.webp', 'image-30.webp', 'image-31.webp', 'image-32.webp',
    'image-33.webp', 'image-34.webp', 'image-35.webp', 'image-36.webp',
    'image-37.webp', 'image-38.webp', 'image-39.webp', 'image-40.webp',
    'image-41.webp', 'image-42.webp', 'image-43.webp', 'image-44.webp',
    'image-45.webp', 'image-46.webp', 'image-47.webp', 'image-48.webp',
    'image-49.webp'
  ];
  for (const item of window.portfolioMedia?.foundation || []) {
    const match = item.src.match(/^\.\/assets\/gallery\/foundation-crop-(\d{2})\.png$/);
    const original = match && originals[Number(match[1])];
    if (original) item.src = './assets/foundation-hd/' + original;
  }
})();
