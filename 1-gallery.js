import"./assets/modulepreload-polyfill-B5Qt9EMX.js";import{S as p}from"./assets/vendor-CgTBfC_f.js";const o=[{original:"https://picsum.photos/id/1/800/600",preview:"https://picsum.photos/id/1/400/300",alt:"Nature 1"},{original:"https://picsum.photos/id/10/800/600",preview:"https://picsum.photos/id/10/400/300",alt:"Nature 2"},{original:"https://picsum.photos/id/100/800/600",preview:"https://picsum.photos/id/100/400/300",alt:"Nature 3"},{original:"https://picsum.photos/id/1000/800/600",preview:"https://picsum.photos/id/1000/400/300",alt:"City 1"},{original:"https://picsum.photos/id/1001/800/600",preview:"https://picsum.photos/id/1001/400/300",alt:"City 2"},{original:"https://picsum.photos/id/1002/800/600",preview:"https://picsum.photos/id/1002/400/300",alt:"City 3"}],a=document.querySelector(".gallery");a.insertAdjacentHTML("beforeend",o.map(({original:t,preview:i,alt:s})=>`
  <li class="gallery-item">
    <a class="gallery-link" href="${t}">
      <img class="gallery-image" src="${i}" alt="${s}" />
    </a>
  </li>`).join(""));new p(".gallery a",{captionsData:"alt",captionDelay:250,captionPosition:"bottom"});
//# sourceMappingURL=1-gallery.js.map
