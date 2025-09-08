const items = document.querySelectorAll('.item');
const island = document.getElementById('island');
const weatherOverlay = document.getElementById('weatherOverlay');
const questListElement = document.getElementById('questList');

const userRewards = {
  coins: 0,
  specialItems: [],
  allQuestsRewarded: false 
};

const specialItemsCatalog = {
  basicHouse: {
    name: "Basic House",
    type: "building",
    description: "A simple cozy house for your island",
    icon: "three-dimensional-house-model_23-2151003965-removebg-preview.png",
    unlocked: false,
  },
  rareTiger: {
    name: "Rare Tiger",
    type: "animal",
    description: "A majestic rare tiger to add to your island",
    icon: "tiger.png",
    unlocked: false
  },
  luxuryCar: {
    name: "Luxury Car",
    type: "vehicle",
    description: "A sleek luxury car for your island roads",
    icon: "luxury-car.png",
    unlocked: false
  },
  crystalHouse: {
    name: "Crystal House",
    type: "building",
    description: "A sparkling crystal house for your island",
    icon: "crystal-house.png",
    unlocked: false
  }
};


let draggedElement = null;
let offsetX = 0;
let offsetY = 0;
let selectedItem = null;
let thunderstormCooldown = false;

// -------- Island Builder Drag & Drop --------

items.forEach(item => {
  item.addEventListener('dragstart', dragStartFromSidebar);
});

function dragStartFromSidebar(e) {
  e.dataTransfer.setData('text/plain', e.currentTarget.dataset.type);
  draggedElement = null;
}

island.addEventListener('dragover', e => {
  e.preventDefault();
});

island.addEventListener('drop', e => {
  e.preventDefault();

  if (!draggedElement) {
    const type = e.dataTransfer.getData('text/plain');

    const newItem = document.createElement('div');
    newItem.classList.add('placed-item');
    newItem.style.left = `${e.offsetX - 50}px`;
    newItem.style.top = `${e.offsetY - 50}px`;
    newItem.style.width = '200px';
    newItem.style.height = '200px';
    newItem.style.position = 'absolute';
    newItem.style.cursor = 'grab';

    const img = document.createElement('img');
    img.src = getImageSrc(type);
    img.alt = type;
    img.draggable = false;
    img.style.width = '100%';
    img.style.height = '100%';

    newItem.appendChild(img);
    newItem.setAttribute('draggable', 'true');
    newItem.addEventListener('dragstart', moveStart);

    newItem.addEventListener('click', (event) => {
      event.stopPropagation();
      if (selectedItem && selectedItem !== newItem) {
        removeResizeControls(selectedItem);
      }
      selectedItem = newItem;
      addResizeControls(newItem);
    });

    island.appendChild(newItem);

    // **UPDATE QUEST PROGRESS**
    updateItemCount(type);

  } else {
    draggedElement.style.left = `${e.offsetX - offsetX}px`;
    draggedElement.style.top = `${e.offsetY - offsetY}px`;
    draggedElement = null;
  }
});

function moveStart(e) {
  draggedElement = e.target.closest('.placed-item');
  offsetX = e.offsetX;
  offsetY = e.offsetY;
}

function addResizeControls(item) {
  removeResizeControls(item);

  const controls = document.createElement('div');
  controls.classList.add('resize-controls');

  const plusBtn = document.createElement('button');
  plusBtn.textContent = '+';
  plusBtn.title = 'Increase size';
  plusBtn.style.color = 'white';
  plusBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    resizeItem(item, 1.2);
  });

  const minusBtn = document.createElement('button');
  minusBtn.textContent = '−';
  minusBtn.title = 'Decrease size';
  minusBtn.style.color = 'white';
  minusBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    resizeItem(item, 0.8);
  });

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️';
  deleteBtn.title = 'Delete item';
  deleteBtn.style.color = 'red';
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (item === selectedItem) {
      selectedItem = null;
    }
    item.remove();
  });

  controls.appendChild(plusBtn);
  controls.appendChild(minusBtn);
  controls.appendChild(deleteBtn);

  item.appendChild(controls);
}

function removeResizeControls(item) {
  const existing = item.querySelector('.resize-controls');
  if (existing) {
    existing.remove();
  }
}

function resizeItem(item, scale) {
  let width = item.offsetWidth * scale;
  let height = item.offsetHeight * scale;
  width = Math.min(Math.max(width, 30), 800);
  height = Math.min(Math.max(height, 30), 800);
  item.style.width = width + 'px';
  item.style.height = height + 'px';

  const img = item.querySelector('img');
  if (img) {
    img.style.width = '100%';
    img.style.height = '100%';
  }
}

function clearSelection() {
  if (selectedItem) {
    removeResizeControls(selectedItem);
    selectedItem = null;
  }
}

function getImageSrc(type) {
  switch (type) {
    case 'tree': return 'tree.png';
    case 'animal': return 'cow.png';
    case 'flower': return 'lotus-6404566_960_720-removebg-preview.png';
    case 'house': return 'new-houses-pictures-xkuyiidgdfmvtq2p-removebg-preview.png';
    case 'dog': return '2011_194_048_711-removebg-preview.png';
    case 'dog1': return 'OIP-removebg-preview.png';
    case 'house1': return 'R__1_-removebg-preview.png';
    case 'house2': return 'R-removebg-preview.png';
    case 'palmtree': return 'R(1)-removebg-preview.png';
    case 'bird': return 'photo-1448227922836-6d05b3f8b663-removebg-preview.png';
    case 'car': return 'car.png';
    case 'car1': return 'ai-generated-suv-car-side-view-png-removebg-preview.png';
    case 'car2' : return 'OIP__1_-removebg-preview (1).png';
    case 'pool': return 'pool-removebg-preview.png';
    case 'umbrella': return '122_15-removebg-preview.png';
    case 'light': return 'Best-Solar-Powered-Outdoor-Lights-3-removebg-preview.png';

    // Special Items
    case 'basicHouse': return 'three-dimensional-house-model_23-2151003965-removebg-preview.png';
    case 'rareTiger': return 'tiger.png';
    case 'luxuryCar': return 'luxury-car.png';
    case 'crystalHouse': return 'crystal-house.png';
    default: return '';
  }
}

island.addEventListener('click', (e) => {
  if (!e.target.closest('.placed-item')) {
    clearSelection();
  }
});

// -------- Weather Animation --------

const weatherTypes = ['sunny', 'rainy', 'mist', 'thunderstorm', 'night'];

function clearWeather() {
  weatherOverlay.innerHTML = '';
  weatherOverlay.className = 'weather-overlay';
  const lingeringMist = document.querySelectorAll('.mist');
  lingeringMist.forEach(m => m.remove());
}

function createSun() {
  const sun = document.createElement('div');
  sun.classList.add('sun');
  weatherOverlay.appendChild(sun);
  setTimeout(() => sun.remove(), 25000);
}

function createRain() {
  for (let i = 0; i < 100; i++) {
    const drop = document.createElement('div');
    drop.classList.add('raindrop');
    drop.style.left = Math.random() * 100 + 'vw';
    drop.style.animationDuration = (0.5 + Math.random()) + 's';
    drop.style.animationDelay = (Math.random() * 5) + 's';
    drop.style.top = (-Math.random() * 100) + 'vh';
    weatherOverlay.appendChild(drop);
  }
}

function createMist() {
  if (document.querySelector('.mist')) return;
  const mist = document.createElement('img');
  mist.src = '360_F_378834417_Z8aOKACD3HE451kZjjfKgdN0iMPY4IKT-removebg-preview.png';
  mist.classList.add('mist');
  weatherOverlay.appendChild(mist);
  setTimeout(() => mist.remove(), 25000);
}

function createThunderstorm() {
  createRain();
  const lightning = document.createElement('div');
  lightning.classList.add('lightning');
  weatherOverlay.appendChild(lightning);

  let lightningInterval;
  function flashLightning() {
    lightning.style.opacity = '1';
    setTimeout(() => { lightning.style.opacity = '0'; }, 200);
  }

  lightningInterval = setInterval(flashLightning, 500);

  setTimeout(() => {
    clearInterval(lightningInterval);
    lightning.remove();
  }, 5000);
}

function createNight() {
  const nightOverlay = document.createElement('div');
  nightOverlay.classList.add('night-overlay');

  const moon = document.createElement('div');
  moon.classList.add('moon');
  nightOverlay.appendChild(moon);

  const starsContainer = document.createElement('div');
  starsContainer.classList.add('stars-container');
  nightOverlay.appendChild(starsContainer);

  for (let i = 0; i < 50; i++) {
    const star = document.createElement('div');
    star.classList.add('star');
    star.style.top = Math.random() * 100 + '%';
    star.style.left = Math.random() * 100 + '%';
    star.style.width = (Math.random() * 2 + 1) + 'px';
    star.style.height = star.style.width;
    starsContainer.appendChild(star);
  }

  weatherOverlay.appendChild(nightOverlay);
}

function setWeather(type) {
  clearWeather();

  switch (type) {
    case 'sunny':
      weatherOverlay.classList.add('weather-sunny');
      createSun();
      break;
    case 'rainy':
      createRain();
      break;
    case 'mist':
      createMist();
      break;
    case 'thunderstorm':
      if (!thunderstormCooldown) {
        createThunderstorm();
        thunderstormCooldown = true;
        setTimeout(() => {
          thunderstormCooldown = false;
        }, 120000);
      } else {
        createRain();
      }
      break;
    case 'night':
      createNight();
      break;
  }
}

function startWeatherCycle() {
  let current = 0;
  setWeather(weatherTypes[current]);

  setInterval(() => {
    current = (current + 1) % weatherTypes.length;
    setWeather(weatherTypes[current]);
  }, 30000);
}

window.addEventListener('load', () => {
  startWeatherCycle();
  renderQuests();
});

document.querySelectorAll('#weatherPicker button').forEach(button => {
  button.addEventListener('click', () => {
    const weather = button.getAttribute('data-weather');
    setWeather(weather);
  });
});

// -------- Quest System --------
const quests = [
  { 
  id: 1, 
  description: "Plant 5 trees", 
  type: "tree", 
  target: 5, 
  completed: false, 
  unlocked: true, 
  reward: [
    { type: 'coins', amount: 100 },
    { type: 'specialItem', name: 'basicHouse' }
  ]
},

  { id: 2, description: "Build 2 houses", type: "house", target: 2, completed: false, unlocked: false, reward: { type: 'coins', amount: 200 } },
  { id: 3, description: "Place 1 pool and 1 umbrella", type: ["pool", "umbrella"], target: 1, completed: false, unlocked: false, reward: { type: 'specialItem', name: 'Golden Shovel' } },
  { id: 4, description: "Add 3 dogs", type: "dog", target: 3, completed: false, unlocked: false, reward: { type: 'coins', amount: 150 } },
  { id: 5, description: "Place 2 cars", type: "car", target: 2, completed: false, unlocked: false, reward: { type: 'coins', amount: 180 } },
  { id: 6, description: "Plant 4 flowers", type: "flower", target: 4, completed: false, unlocked: false, reward: { type: 'specialItem', name: 'Flower Crown' } },
  { id: 7, description: "Add 2 palm trees", type: "palmtree", target: 2, completed: false, unlocked: false, reward: { type: 'coins', amount: 220 } },
  { id: 8, description: "Add 1 bird and 1 light", type: ["bird", "light"], target: 1, completed: false, unlocked: false, reward: { type: 'specialItem', name: 'Bird Whistle' } },
  { id: 9, description: "Build 3 more houses", type: "house1", target: 3, completed: false, unlocked: false, reward: { type: 'coins', amount: 300 } },
  { id: 10, description: "Complete your island decoration!", type: ["dog1", "house2", "car1"], target: 1, completed: false, unlocked: false, reward: { type: 'specialItem', name: 'Island Trophy' } }
];


const itemCounts = {};
function updateItemCount(type) {
  if (Array.isArray(type)) {
    type.forEach(t => {
      itemCounts[t] = (itemCounts[t] || 0) + 1;
    });
  } else {
    itemCounts[type] = (itemCounts[type] || 0) + 1;
  }
  checkQuests();
  renderQuests();
}

function checkQuests() {
  quests.forEach((quest, index) => {
    if (quest.unlocked && !quest.completed) {
      let completed = false;

      if (Array.isArray(quest.type)) {
        completed = quest.type.every(t => (itemCounts[t] || 0) >= quest.target);
      } else {
        completed = (itemCounts[quest.type] || 0) >= quest.target;
      }

      if (completed) {
        quest.completed = true;

        // Give reward
        if (Array.isArray(quest.reward)) {
          quest.reward.forEach(r => {
            if (r.type === 'coins') {
              userRewards.coins += r.amount;
            } else if (r.type === 'specialItem') {
              userRewards.specialItems.push(r.name);
              if (specialItemsCatalog[r.name]) {
                specialItemsCatalog[r.name].unlocked = true;
              }
            }
          });
        } else {
          if (quest.reward.type === 'coins') {
            userRewards.coins += quest.reward.amount;
          } else if (quest.reward.type === 'specialItem') {
            userRewards.specialItems.push(quest.reward.name);
            if (specialItemsCatalog[quest.reward.name]) {
              specialItemsCatalog[quest.reward.name].unlocked = true;
            }
          }
        }

        updateRewardDisplay();
        updateSidebarSpecialItems();

        // Build reward message
        let rewardMessage = '';
        if (Array.isArray(quest.reward)) {
          rewardMessage = quest.reward.map(r => {
            if (r.type === 'coins') {
              return `${r.amount} coins`;
            } else if (r.type === 'specialItem') {
              return r.name;
            }
          }).join(' and ');
        } else {
          if (quest.reward.type === 'coins') {
            rewardMessage = `${quest.reward.amount} coins`;
          } else if (quest.reward.type === 'specialItem') {
            rewardMessage = quest.reward.name;
          }
        }

        showCustomMessage(`Quest complete: ${quest.description}! You earned ${rewardMessage}`);

        // Unlock next quest if available
        if (quests[index + 1]) {
          quests[index + 1].unlocked = true;
        }
      }
    }
  });

  checkAllQuestsCompleted();
  renderQuests();
}


function checkAllQuestsCompleted() {
  const allCompleted = quests.every(quest => quest.completed);

  if (allCompleted && !userRewards.allQuestsRewarded) {
    userRewards.coins += 100;
    userRewards.specialItems.push("Golden Trophy");
    userRewards.allQuestsRewarded = true;

    alert("🎉 You completed ALL quests! Bonus: 100 coins and a Golden Trophy!");
    updateRewardDisplay();
  }
}

function updateRewardDisplay() {
  document.getElementById('coinsCount').textContent = userRewards.coins;
  document.getElementById('specialItemsList').textContent = userRewards.specialItems.length > 0 
    ? userRewards.specialItems.join(', ') 
    : 'None';
}

function renderQuests() {
  questListElement.innerHTML = '';
  quests.forEach(quest => {
    if (!quest.unlocked) return;  // Skip locked quests

    const li = document.createElement('li');
    let progress;
    if (Array.isArray(quest.type)) {
      progress = Math.min(...quest.type.map(t => itemCounts[t] || 0));
    } else {
      progress = itemCounts[quest.type] || 0;
    }
    
    // Cap progress to target, so it doesn't show higher than needed
    progress = Math.min(progress, quest.target);
    
    li.textContent = `${quest.description} (${progress}/${quest.target})`;
    if (quest.completed) {
      li.classList.add('quest-completed');
    }
    questListElement.appendChild(li);
  });
}


const toggleQuestsBtn = document.getElementById('toggleQuestsBtn');
const questContainer = document.getElementById('questContainer');
const questList = document.getElementById('questList');

toggleQuestsBtn.addEventListener('click', () => {
  if (questList.style.display === 'none') {
    questList.style.display = 'block';
    toggleQuestsBtn.textContent = '−'; // minus sign for collapse
  } else {
    questList.style.display = 'none';
    toggleQuestsBtn.textContent = '+'; // plus sign for expand
  }
});

function showCustomMessage(message, duration = 3000) {
  const msgBox = document.getElementById('customMessageBox');
  msgBox.textContent = message;
  msgBox.style.display = 'block';

  setTimeout(() => {
    msgBox.style.display = 'none';
  }, duration);
}

function showCustomMessage(message) {
  // Create a div for the message
  const messageBox = document.createElement('div');
  messageBox.textContent = message;
  messageBox.style.position = 'fixed';
  messageBox.style.top = '50%';
  messageBox.style.left = '50%';
  messageBox.style.transform = 'translate(-50%, -50%)';
  messageBox.style.backgroundColor = 'rgba(0,0,0,0.8)';
  messageBox.style.color = 'white';
  messageBox.style.padding = '20px';
  messageBox.style.borderRadius = '10px';
  messageBox.style.zIndex = 9999;
  messageBox.style.fontSize = '1.2em';
  messageBox.style.textAlign = 'center';

  document.body.appendChild(messageBox);

  // Remove message after 3 seconds
  setTimeout(() => {
    messageBox.remove();
  }, 3000);
}

function giveReward(questId) {
  const quest = quests.find(q => q.id === questId);
  if (!quest) return;

  // Support both array or single reward object
  const rewards = Array.isArray(quest.reward) ? quest.reward : [quest.reward];

  rewards.forEach(reward => {
    if (reward.type === 'coins') {
      userRewards.coins += reward.amount;
    } 
    else if (reward.type === 'specialItem') {
      const itemKey = reward.name;

      if (specialItemsCatalog[itemKey]) {
        // Unlock special item
        specialItemsCatalog[itemKey].unlocked = true;

        // Add to user rewards if not already there
        if (!userRewards.specialItems.includes(itemKey)) {
          userRewards.specialItems.push(itemKey);
        }

        updateSidebarSpecialItems();
        updateRewardDisplay();

        // ✅ Show animated modal reward
        showSpecialRewardModal(itemKey);  // <-- ADD IT HERE
      }
    }
  });

  updateRewardDisplay();
}



function updateRewardDisplay() {
  document.getElementById('coinsCount').textContent = userRewards.coins;

  const specialItemsList = document.getElementById('specialItemsList');
  specialItemsList.innerHTML = ''; // clear previous

  if (userRewards.specialItems.length === 0) {
    specialItemsList.textContent = 'None';
  } else {
    userRewards.specialItems.forEach(itemKey => {
      const item = specialItemsCatalog[itemKey];
      const itemElem = document.createElement('div');
      itemElem.classList.add('special-item');

      const icon = document.createElement('img');
      icon.src = item.icon;
      icon.alt = item.name;
      icon.title = item.description;
      icon.style.width = '24px';
      icon.style.height = '24px';
      icon.style.marginRight = '8px';

      const name = document.createElement('span');
      name.textContent = item.name;

      itemElem.appendChild(icon);
      itemElem.appendChild(name);
      specialItemsList.appendChild(itemElem);
    });
  }
}

function updateSidebarSpecialItems() {
  const specialItemsContainer = document.getElementById('specialItemsContainer');
  if (!specialItemsContainer) return;

  specialItemsContainer.innerHTML = '';

  Object.entries(specialItemsCatalog).forEach(([key, item]) => {
    if (item.unlocked) {
      const itemDiv = document.createElement('div');
      itemDiv.classList.add('sidebar-item');
      itemDiv.setAttribute('draggable', 'true');
      itemDiv.dataset.type = key;

      const img = document.createElement('img');
      img.src = item.icon;
      img.alt = item.name;
      img.title = item.description;
      img.style.width = '100%';
      img.style.height = '100%';

      itemDiv.appendChild(img);
      specialItemsContainer.appendChild(itemDiv);

      // Add dragstart event for placing the item (same as your existing sidebar items)
      itemDiv.addEventListener('dragstart', dragStartFromSidebar);
    }
  });
}

window.addEventListener('load', () => {
  startWeatherCycle();
  renderQuests();
  updateSidebarSpecialItems(); // show unlocked special items on load
});
function showSpecialRewardModal(itemKey) {
  const item = specialItemsCatalog[itemKey];
  if (!item) return;

  const modal = document.getElementById('specialRewardModal');
  const image = document.getElementById('rewardItemImage');
  const name = document.getElementById('rewardItemName');
  const okBtn = document.getElementById('rewardOkBtn');

  image.src = item.icon;
  name.textContent = item.name;

  modal.style.display = 'flex';

  okBtn.onclick = () => {
    modal.style.display = 'none';
  };
}
function addSpecialItemToSidebar(itemKey) {
  const specialItemsContainer = document.getElementById('specialItemsContainer');
  const item = specialItemsCatalog[itemKey];
  if (!item) return;

  // Check if already added to avoid duplicates
  if (specialItemsContainer.querySelector(`[data-item-key="${itemKey}"]`)) return;

  const itemDiv = document.createElement('div');
  itemDiv.classList.add('special-item');
  itemDiv.setAttribute('data-item-key', itemKey);
  itemDiv.textContent = item.name; // Or add image here too
  specialItemsContainer.appendChild(itemDiv);
}
function completeQuest(questId) {
  // Find the quest by ID (or however you track quests)
  const quest = quests.find(q => q.id === questId);
  if (!quest || quest.completed) return;

  // Mark quest as completed
  quest.completed = true;

  // Example reward from the quest
  const reward = {
    coins: quest.rewardCoins || 0,
    specialItemKey: quest.rewardSpecialItemKey || null
  };

  // Update coins display
  const coinsCountEl = document.getElementById('coinsCount');
  coinsCountEl.textContent = parseInt(coinsCountEl.textContent) + reward.coins;

  // Update special items display if you add the item
  if (reward.specialItemKey) {
    addSpecialItemToSidebar(reward.specialItemKey);
    showSpecialRewardModal(reward.specialItemKey);
  }

  // Optionally update quest UI, e.g., remove or mark completed
  updateQuestUI();
}








