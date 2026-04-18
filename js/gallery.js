const images = [
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820__480.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/16/43/rchids-4202820_1280.jpg',
    description: 'Hokkaido Flower',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/14/22/05/container-4203677_1280.jpg',
    description: 'Container Haulage Freight',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/09/47/beach-4206785_1280.jpg',
    description: 'Aerial Beach View',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2016/11/18/16/19/flowers-1835619_1280.jpg',
    description: 'Flower Blooms',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2018/09/13/10/36/mountains-3674334_1280.jpg',
    description: 'Alpine Mountains',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/23/04/landscape-4208571_1280.jpg',
    description: 'Mountain Lake Sailing',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/09/27/the-alps-4209272_1280.jpg',
    description: 'Alpine Spring Meadows',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/16/21/10/landscape-4208255_1280.jpg',
    description: 'Nature Landscape',
  },
  {
    preview:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843__340.jpg',
    original:
      'https://cdn.pixabay.com/photo/2019/05/17/04/35/lighthouse-4208843_1280.jpg',
    description: 'Lighthouse Coast Sea',
  },
];


const gallery = document.querySelector(".gallery");


//  1. Создаём HTML из массива
const markup = images
  .map(
    (image) => `
    <li class="gallery-item">
      <a class="gallery-link" href="${image.original}">
        <img
          class="gallery-image"
          src="${image.preview}"
          data-source="${image.original}"
          alt="${image.description}"
        />
      </a>
    </li>
  `
  )
  .join("");


//  2. Вставляем в DOM
gallery.innerHTML = markup;


//  3. Один обработчик 
gallery.addEventListener("click", (event) => {
  event.preventDefault();

  // если клик не по картинке — игнор
  if (event.target.nodeName !== "IMG") return;

  const img = event.target;

  //  4. Открываем модалку через библиотеку
  const instance = basicLightbox.create(`
    <img src="${img.dataset.source}" alt="${img.alt}">
  `);

  instance.show();
});



/**const form =  document.querySelector(".form");
const text = form.querySelector("#text");
const output=document.querySelector("#output");
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const inputText = text.value.trim();
    if(inputText){
        output.textContent=inputText;

    }
    else{console.log("Empty");}
})**/



/**<form class="form">
  <input id="name" type="text" placeholder="Name" />
  <input id="age" type="number" placeholder="Age" />
  <button type="submit">Save</button>
</form>

<h2 id="result"></h2>**/
/**const user={
    name:"",
    age:0,
}
const form =document.querySelector(".form");
const nameInput=form.querySelector("#name");
const age=form.querySelector("#age");
const result=document.querySelector("#result");
form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const nameValue = nameInput.value.trim();
    const ageValue= age.value.trim();
    user.name=nameValue;
    user.age=ageValue;
    if(nameValue&&ageValue){
        result.textContent=`Name: ${user.name}, Age: ${user.age}`;
    }
    else{alert("Please fill in all fields");}
})**/
/**const images = [
  { url: "1.jpg", alt: "Image 1" },
  { url: "2.jpg", alt: "Image 2" },
  { url: "3.jpg", alt: "Image 3" }
];**/
