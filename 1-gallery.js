import"./assets/modulepreload-polyfill-B5Qt9EMX.js";import{S as p}from"./assets/vendor-CgTBfC_f.js";const o=[{original:"https://picsum.photos/id/1/800/600",preview:"https://picsum.photos/id/1/400/300",description:"Nature 1"},{original:"https://picsum.photos/id/10/800/600",preview:"https://picsum.photos/id/10/400/300",description:"Nature 2"},{original:"https://picsum.photos/id/100/800/600",preview:"https://picsum.photos/id/100/400/300",description:"Nature 3"},{original:"https://picsum.photos/id/1000/800/600",preview:"https://picsum.photos/id/1000/400/300",description:"City 1"},{original:"https://picsum.photos/id/1001/800/600",preview:"https://picsum.photos/id/1001/400/300",description:"City 2"},{original:"https://picsum.photos/id/1002/800/600",preview:"https://picsum.photos/id/1002/400/300",description:"City 3"}],e=document.querySelector(".gallery");e.insertAdjacentHTML("beforeend",o.map(({original:i,preview:t,description:s})=>`
  <li class="gallery-item">
    <a class="gallery-link" href="${i}">
      <img class="gallery-image" src="${t}" alt="${s}" />
    </a>
  </li>`).join(""));new p(".gallery a",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"});
//# sourceMappingURL=1-gallery.js.map
