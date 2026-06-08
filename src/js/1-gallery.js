import SimpleLightbox from 'simplelightbox';
import 'simplelightbox/dist/simple-lightbox.min.css';

const images = [
  { original: 'https://picsum.photos/id/1/800/600', preview: 'https://picsum.photos/id/1/400/300', alt: 'Nature 1' },
  { original: 'https://picsum.photos/id/10/800/600', preview: 'https://picsum.photos/id/10/400/300', alt: 'Nature 2' },
  { original: 'https://picsum.photos/id/100/800/600', preview: 'https://picsum.photos/id/100/400/300', alt: 'Nature 3' },
  { original: 'https://picsum.photos/id/1000/800/600', preview: 'https://picsum.photos/id/1000/400/300', alt: 'City 1' },
  { original: 'https://picsum.photos/id/1001/800/600', preview: 'https://picsum.photos/id/1001/400/300', alt: 'City 2' },
  { original: 'https://picsum.photos/id/1002/800/600', preview: 'https://picsum.photos/id/1002/400/300', alt: 'City 3' },
];

const gallery = document.querySelector('.gallery');

gallery.insertAdjacentHTML(
  'beforeend',
  images
    .map(
      ({ original, preview, alt }) => `
  <li class="gallery-item">
    <a class="gallery-link" href="${original}">
      <img class="gallery-image" src="${preview}" alt="${alt}" />
    </a>
  </li>`
    )
    .join('')
);

const lightbox = new SimpleLightbox('.gallery a', {
  captionsData: 'alt',
  captionDelay: 250,
  captionPosition: 'bottom',
});