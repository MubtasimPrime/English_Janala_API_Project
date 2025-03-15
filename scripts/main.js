const loadLessonTitles = () => {
  //Fetch
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((response) => response.json())
    .then((data) => displayLessonTitles(data.data));
};
loadLessonTitles();

const displayLessonTitles = (titles) => {
  const titleDiv = document.getElementById("lesson-titles-div");
  for (let title of titles) {
    console.log(title);
    const titleBtn = document.createElement("button");
    titleBtn.innerHTML = `
      <button class="btn btn-outline btn-primary font-semibold">
        <i class="fa-solid fa-book-open text-[1rem]"></i>${title.lessonName}</button>
    `;
    titleDiv.append(titleBtn);
  }
};
