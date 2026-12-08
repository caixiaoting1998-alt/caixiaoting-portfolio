(() => {
  // Keep the original artwork, labels, order and hotspot rectangles intact.
  // Only the image opened by each existing Foundation hotspot changes.
  const originals = [
    'image-01.png', 'image-02.png', 'image-03.png', 'image-04.png',
    'image-05.jpg', 'image-06.jpg', 'image-09.jpg', 'image-12.png',
    'image-13.png', 'image-14.png', 'image-15.png', 'image-16.png',
    'image-17.png', 'image-18.png', 'image-19.png', 'image-20.png',
    'image-21.png', 'image-22.png', 'image-23.png', 'image-24.png',
    'image-25.png', 'image-26.png', 'image-27.png', 'image-28.png',
    'image-29.png', 'image-30.png', 'image-31.png', 'image-32.png',
    'image-33.png', 'image-34.jpg', 'image-35.jpg', 'image-36.jpg',
    'image-37.jpg', 'image-38.jpg', 'image-39.jpg', 'image-40.jpg',
    'image-41.jpg', 'image-42.png', 'image-43.jpg', 'image-44.jpg',
    'image-45.jpg', 'image-46.jpg', 'image-47.png', 'image-48.jpg',
    'image-49.jpg'
  ];
  for (const item of window.portfolioMedia?.foundation || []) {
    const match = item.src.match(/^\.\/assets\/gallery\/foundation-crop-(\d{2})\.png$/);
    const original = match && originals[Number(match[1])];
    if (original) item.src = './assets/foundation-hd/' + original;
  }
})();
