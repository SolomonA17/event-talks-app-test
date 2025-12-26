document.addEventListener('DOMContentLoaded', () => {
  const scheduleContainer = document.getElementById('schedule-container');
  const searchInput = document.getElementById('searchInput');
  let talks = [];

  fetch('schedule.json')
    .then(response => response.json())
    .then(data => {
      talks = data;
      renderSchedule(talks);
    });

  function renderSchedule(talksToRender) {
    scheduleContainer.innerHTML = '';
    talksToRender.forEach(talk => {
      const talkElement = document.createElement('div');
      talkElement.classList.add('talk');

      const timeElement = document.createElement('div');
      timeElement.classList.add('talk-time');
      timeElement.innerHTML = `${talk.startTime}<br>-<br>${talk.endTime}`;
      talkElement.appendChild(timeElement);

      const detailsElement = document.createElement('div');
      detailsElement.classList.add('talk-details');

      const titleElement = document.createElement('h2');
      titleElement.textContent = talk.title;
      detailsElement.appendChild(titleElement);

      if (talk.speakers.length > 0) {
        const speakersElement = document.createElement('div');
        speakersElement.classList.add('talk-speakers');
        speakersElement.textContent = `by ${talk.speakers.join(', ')}`;
        detailsElement.appendChild(speakersElement);
      }

      const descriptionElement = document.createElement('p');
      descriptionElement.textContent = talk.description;
      detailsElement.appendChild(descriptionElement);

      if (talk.category.length > 0) {
        const categoryElement = document.createElement('div');
        categoryElement.classList.add('talk-category');
        talk.category.forEach(cat => {
          const span = document.createElement('span');
          span.textContent = cat;
          categoryElement.appendChild(span);
        });
        detailsElement.appendChild(categoryElement);
      }

      talkElement.appendChild(detailsElement);
      scheduleContainer.appendChild(talkElement);
    });
  }

  searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase();
    const filteredTalks = talks.filter(talk => {
      return talk.category.some(cat => cat.toLowerCase().includes(searchTerm));
    });
    renderSchedule(filteredTalks);
  });
});
