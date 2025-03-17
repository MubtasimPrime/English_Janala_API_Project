const login = () => {
  const startBtn = document.getElementById("start-btn");
  const nameInput = document.getElementById("name-input");
  const passInput = document.getElementById("pass-input");
  const navTag = document.getElementById("nav-tag");
  const bannerTag = document.getElementById("banner-tag");
  const mainTag = document.getElementById("main-tag");
  // const footerTag = document.getElementById("footer-tag");

  startBtn.addEventListener("click", () => {
    const name = nameInput.value.trim();
    const password = passInput.value.trim();

    if (name === "" || name === "null") {
      alert("Please Tell your Name First");
      return;
    }

    if (password === "123456") {
      bannerTag.classList.add("hidden");
      mainTag.classList.remove("hidden");
      navTag.classList.remove("hidden");
      // footerTag.classList.add("hidden");
      loadLessonTitles();
      Swal.fire({
        title: "অভিনন্দন!",
        text: "চলুন আজ নতুন কিছু শেখা যাক।",
        icon: "success",
      });
      nameInput.value = "";
      passInput.value = "";
    } else {
      alert("Wrong Password! Contact admin to get your Login Code.");
      return;
    }
  });
};

login();

const logout = () => {
  const navTag = document.getElementById("nav-tag");
  const bannerTag = document.getElementById("banner-tag");
  const mainTag = document.getElementById("main-tag");
  bannerTag.classList.remove("hidden");
  mainTag.classList.add("hidden");
  navTag.classList.add("hidden");
};

const showSpinner = () => {
  document.getElementById("spinner").classList.remove("hidden");
  document.getElementById("lesson-cards-div").classList.add("hidden");
};

const hideSpinner = () => {
  document.getElementById("spinner").classList.add("hidden");
  document.getElementById("lesson-cards-div").classList.remove("hidden");
};

const removeActiveClass = () => {
  const activeBtn = document.getElementsByClassName("active");
  for (let btn of activeBtn) {
    btn.classList.remove("active");
  }
};

// Title show
const loadLessonTitles = () => {
  //Fetch
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json())
    .then((data) => displayLessonTitles(data.data));
};

const displayLessonTitles = (titles) => {
  const titleDiv = document.getElementById("lesson-titles-div");
  for (let title of titles) {
    // console.log(title);
    const titleBtn = document.createElement("button");
    titleBtn.innerHTML = `
      <button id="btn-${title.level_no}" onclick="loadLessonByLevel(${title.level_no})" class="btn btn-outline btn-primary font-semibold">
        <i class="fa-solid fa-book-open text-[1rem]"></i>Level - ${title.level_no}</button>
    `;
    titleDiv.append(titleBtn);
  }
};

//Card show
const loadLessonData = () => {
  fetch("https://openapi.programming-hero.com/api/level/5")
    .then((response) => response.json())
    .then((data) => displayLessonData(data.data));
};

const loadWords = (wordId) => {
  // console.log(wordId);
  const url = `https://openapi.programming-hero.com/api/word/${wordId}`;
  fetch(url)
    .then((res) => res.json())
    .then((data) => displayWordsDetails(data.data));
};

const displayWordsDetails = (word) => {
  console.log(word);
  document.getElementById("word_details").showModal();
  const detailsDiv = document.getElementById("details-div");
  const singleSynonyms = word.synonyms
    .map(
      (synonym) =>
        `
        <button
                class="btn bg-[#EDF7FF] text-black hover:bg-gray-100 hover:text-[#422AD5] font-normal text-[1.25rem]"
              >
                ${synonym}
        </button>
    `
    )
    .join("");
  detailsDiv.innerHTML = `
              <h1 class="font-semibold text-4xl mb-8">
              ${word.word} ( <i class="fa-solid fa-microphone-lines"></i> : ${
    word.pronunciation
  })
            </h1>
            <h2 class="mb-3 text-2xl font-semibold">Meaning</h2>
            <p class="mb-8 siliguri-font text-2xl font-medium">${
              word.meaning ? word.meaning : "অর্থ পাওয়া যায় নি ।"
            }</p>
            <h2 class="text-2xl font-semibold mb-3">Example</h2>
            <p class="text-2xl mb-8">
              ${word.sentence}
            </p>
            <h2 class="text-2xl siliguri-font font-medium mb-2">
              সমার্থক শব্দ গুলো
            </h2>
            <div class="space-x-2">
            ${singleSynonyms}
            </div>
  `;
};

const displayLessonData = (lessonData) => {
  const cardsDiv = document.getElementById("lesson-cards-div");
  cardsDiv.innerHTML = "";
  // console.log(lessonData.length);
  if (lessonData.length === 0) {
    cardsDiv.innerHTML = `
            <div
          id="No-lesson-div"
          class="siliguri-font col-span-full place-items-center py-[4rem]"
        >
          <img class="mb-4" src="images/alert-error.png" alt="" />
          <p class="text-[#79716B] text-[.875rem] mb-3">
            এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।
          </p>
          <h1 class="text-4xl text-[#292524]">নেক্সট Lesson এ যান</h1>
        </div>
    `;
    return;
  }
  for (let card of lessonData) {
    // console.log(card);

    const dataDiv = document.createElement("div");
    dataDiv.innerHTML = `
              <div class="bg-white rounded-xl p-12 hover:bg-[#96c7f520] transition delay-100">
            <div class="flex flex-col gap-6 justify-center items-center mb-2">
              <h1 class="text-[32px] font-bold inter">${card.word}</h1>
              <p class="text-xl font-medium inter">Meaning / Pronounciation</p>
              <h2 class="siliguri-font text-gray-700 text-[28px] font-semibold text-center h-[84px]">
                 "${card.meaning ? card.meaning : "অর্থ নেই"} / ${
      card.pronunciation
    }"

              </h2>
            </div>

            <!-- Button Div -->
            <div class="flex justify-between">
              <div>
                <button onclick=loadWords(${
                  card.id
                }) class="btn btn-soft bg-[#1A91FF20] hover:bg-gray-300">
                  <i class="fa-solid fa-circle-info text-xl text-[#374957]"></i>
                </button>
              </div>
              <div>
                <button class="btn btn-soft bg-[#1A91FF20] hover:bg-gray-300">
                  <i class="fa-solid fa-volume-high text-xl text-[#374957]"></i>
                </button>
              </div>
            </div>
          </div>
    `;
    cardsDiv.append(dataDiv);
  }
};

const loadLessonByLevel = (id) => {
  showSpinner();
  const url = `https://openapi.programming-hero.com/api/level/${id}`;
  // console.log(url);
  fetch(url)
    .then((res) => res.json())
    .then((data) => {
      removeActiveClass();
      const clickedBtn = document.getElementById(`btn-${id}`);
      // console.log(clickedBtn);
      clickedBtn.classList.add("active");

      displayLessonData(data.data);
      hideSpinner();
    });
};

// loadLessonTitles();
// loadLessonData();
