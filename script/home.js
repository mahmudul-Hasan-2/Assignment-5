document.getElementById('search-btn').addEventListener('click', () => {
  const searchInput = document.getElementById('search-input');
  const value = searchInput.value.trim().toLowerCase();

  manageSpinner(true)

  fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${value}`)
    .then(response => response.json())
    .then(data => {
      removeBtn();
      const allIssues = data.data;
      let filteringCards = allIssues.filter(allIssue => {
        let finding = allIssue.title.toLowerCase().includes(value.toLowerCase());
        return finding;
      });
      displayLessons(filteringCards);
    })

  setTimeout(() => {
    manageSpinner(false)
  }, 2000);

  searchInput.value = "";
})

const manageSpinner = (status) => {
  if (status === true) {
    document.getElementById('spinner').classList.remove('hidden');
    document.getElementById('main-container').classList.add('hidden');
  } else {
    document.getElementById('spinner').classList.add('hidden');
    document.getElementById('main-container').classList.remove('hidden');
  }
}

document.getElementById('search-btn2').addEventListener('click', () => {
  const searchInput = document.getElementById('search-input2');
  const value = searchInput.value.trim().toLowerCase();

  manageSpinner(true)
  fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issues/search?q=${value}`)
    .then(response => response.json())
    .then(data => {
      removeBtn();
      const allIssues = data.data;
      let filteringCards = allIssues.filter(allIssue => {
        let finding = allIssue.title.toLowerCase().includes(value.toLowerCase());
        return finding;
      });
      displayLessons(filteringCards);
    })
  setTimeout(() => {
    manageSpinner(false)
  }, 2000);
  searchInput.value = "";
})

const loadModalDetails = (id) => {
  fetch(`https://phi-lab-server.vercel.app/api/v1/lab/issue/${id}`)
    .then(res => res.json())
    .then(data => displayModal(data.data));
}

const displayModal = (details) => {
  const issueContainer = document.getElementById('issue-container');
  issueContainer.innerHTML = `
        <div class="space-y-2">
          <div>
            <h2 class="text-2xl font-bold">${details.title}</h2>
          </div>
          <div class="flex items-center space-x-7 space-y-2 flex-wrap">
            <span class="p-1 px-2 text-xs text-white bg-yellow-500 rounded-full" id="status-box">${details.status}</span>
            <li class="text-xs">Opened by ${details.author}</li>
            <li class="text-xs">${details.createdAt}</li>
          </div>
        </div>

        <div class="">${createElement(details.labels)}</div>

        <div>
          <p class="text-xs">${details.description}</p>
        </div>

        <div class="p-4 bg-[#F8FAFC] grid grid-cols-2 gap-2">
          <div class="space-y-1">
            <p>Assignee:</p>
            <p class="font-bold">${details.author}</p>
          </div>
          <div class="space-y-1">
            <p >Priority:</p>
            <span class="px-4 text-xs text-white py-1 bg-yellow-800 rounded-full">${details.priority}</span>
          </div>
        </div>
  `
  document.getElementById('issue_modal').showModal();
}

const createElement = (arr) => {
  let htmlElement = arr.map(el => `<span class="px-3 py-2 rounded-full bg-yellow-500 text-white text-xs">${el}</span>`);
  return htmlElement.join(' ');
}

const activeBtn = (id) => {
  let clickedBtn = document.getElementById(id);
  clickedBtn.classList.add('active');
}

const removeBtn = () => {
  let allButtons = document.querySelectorAll('.activeBtn');
  allButtons.forEach(btn => {
    btn.classList.remove('active');
  });
}

let allIssue = [];

const buttonClick = (id) => {
  if (id === "all") {
    removeBtn();
    displayLessons(allIssue);
    activeBtn('active-all');
    manageSpinner(true)
  } else if (id === "open") {
    removeBtn();
    const openIssue = allIssue.filter(item => item.status === "open");
    displayLessons(openIssue);
    activeBtn('active-open');
    manageSpinner(true)
  } else {
    removeBtn();
    const closeIssue = allIssue.filter(item => item.status === "closed");
    displayLessons(closeIssue);
    activeBtn('active-closed');
    manageSpinner(true)
  }
  setTimeout(() => {
    manageSpinner(false);
  }, 2000);
}

const loadLessons = () => {
  manageSpinner(true);
  fetch('https://phi-lab-server.vercel.app/api/v1/lab/issues')
    .then(response => response.json())
    .then(data => {
      displayLessons(data.data);
      allIssue = data.data;
    });
}

const displayLessons = (lessons) => {
  const allContainer = document.getElementById('all-container');
  allContainer.innerHTML = "";
  const count = document.getElementById('count');
  count.innerText = lessons.length;

  lessons.forEach(lesson => {
    const newBox = document.createElement('div');
    if (lesson.status === "open") {
      newBox.classList.add('border-top-green');
    }
    if (lesson.status === "closed") {
      newBox.classList.add('border-top-red');
    }
    newBox.innerHTML = `
    <div onclick="loadModalDetails(${lesson.id})" class="p-4 w-full bg-white shadow-sm space-y-4 h-full">
    <div class="flex items-center">
    <button class="py-1 bg-red-200 text-red-700 px-8 rounded-full text-xs">${lesson.priority}</button>
    </div>
    <div class="space-y-2">
    <h2 class="font-bold">${lesson.title}</h2>
    <p class="text-xs">${lesson.description}</p>
    </div>
    
    <div class="flex space-x-2">
    <div class=" gap-2 flex-wrap">${createElement(lesson.labels)}</div>
    </div>
        
    <hr class="border-1 border-[#33333338] col-span-full">
        
        <div class="space-y-2">
        <p class="text-[#64748B]">#${lesson.id}
        by ${lesson.author
      }</p>
        <p class="text-[#64748B]">1/15/2024</p>
        </div>
        </div>
        `
    allContainer.append(newBox);
  })
  setTimeout(() => {
    manageSpinner(false);
  }, 2000);
};

loadLessons();