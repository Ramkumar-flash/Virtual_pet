/* ==========================================================================
   AETHERIA CORE APPLICATION LOGIC
   Vanilla JS - High fidelity, dynamic reactive SVG pet engine, stats ticker,
   Web Audio synthesizer, local persistence, customization & shop integration.
   ========================================================================== */

// 1. DYNAMIC SVG PET TEMPLATES ENGINE
const PET_TEMPLATES = {
  dragon: (mood, colorTheme = '#7a1aff') => {
    let eyes = `<circle cx="43" cy="52" r="3.5" fill="#00ffff" class="eye-blink"/>
                <circle cx="57" cy="52" r="3.5" fill="#00ffff" class="eye-blink"/>`;
    let mouth = `<path d="M47 62 Q50 65 53 62" stroke="#ff33cc" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    let expressions = '';

    if (mood === 'happy') {
      eyes = `<path d="M39 54 Q43 49 47 54" stroke="#00ffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <path d="M53 54 Q57 49 61 54" stroke="#00ffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M46 60 Q50 67 54 60 Z" fill="#ff33cc"/>`;
      expressions = `<circle cx="40" cy="58" r="2" fill="#ff0077" opacity="0.6"/>
                     <circle cx="60" cy="58" r="2" fill="#ff0077" opacity="0.6"/>`;
    } else if (mood === 'sad') {
      eyes = `<path d="M39 50 Q43 55 47 50" stroke="#00ffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <path d="M53 50 Q57 55 61 50" stroke="#00ffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M46 64 Q50 59 54 64" stroke="#ff33cc" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      expressions = `<path d="M40 56 L39 64 Q38 67 41 65 Z" fill="#00ffff" opacity="0.7"/>`; // crying tear
    } else if (mood === 'hungry') {
      eyes = `<circle cx="43" cy="52" r="3" fill="#ffd700"/>
              <circle cx="57" cy="52" r="3" fill="#ffd700"/>
              <line x1="39" y1="46" x2="47" y2="49" stroke="#ffd700" stroke-width="2" stroke-linecap="round"/>
              <line x1="61" y1="46" x2="53" y2="49" stroke="#ffd700" stroke-width="2" stroke-linecap="round"/>`;
      mouth = `<path d="M46 62 L54 62" stroke="#ff33cc" stroke-width="2" stroke-linecap="round"/>`;
      expressions = `<circle cx="33" cy="42" r="1.5" fill="#ffd700" opacity="0.6"/>
                     <circle cx="31" cy="48" r="1" fill="#ffd700" opacity="0.4"/>`; // Sweat drops
    } else if (mood === 'sleepy') {
      eyes = `<line x1="39" y1="52" x2="47" y2="52" stroke="#8b85a3" stroke-width="3" stroke-linecap="round"/>
              <line x1="53" y1="52" x2="61" y2="52" stroke="#8b85a3" stroke-width="3" stroke-linecap="round"/>`;
      mouth = `<circle cx="50" cy="62" r="2.5" fill="#ff33cc"/>`;
      expressions = `<g class="sleeping-zzz">
                       <text x="68" y="42" fill="#00ffd5" font-size="6" font-family="monospace" opacity="0.8">Z</text>
                       <text x="73" y="34" fill="#a353ff" font-size="8" font-family="monospace" opacity="0.6">Z</text>
                     </g>`;
    }

    return `
      <svg viewBox="0 0 100 100" class="active-pet-svg">
        <defs>
          <radialGradient id="bodyGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#bf5aff" stop-opacity="0.5"/>
            <stop offset="100%" stop-color="#7a1aff" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Levitation shadow glow -->
        <circle cx="50" cy="50" r="28" fill="url(#bodyGlow)" class="glow-pulse"/>
        <!-- Horns -->
        <path d="M38 32 Q35 15 44 22 Z" fill="#df80ff"/>
        <path d="M62 32 Q65 15 56 22 Z" fill="#df80ff"/>
        <!-- Tail -->
        <path d="M50 78 Q62 86 73 80 Q78 77 75 74 Z" fill="#5900b3" class="tail-anim"/>
        <!-- Wings -->
        <path d="M30 46 Q10 25 32 52 Z" fill="#9933ff" class="wing-left-anim"/>
        <path d="M70 46 Q90 25 68 52 Z" fill="#9933ff" class="wing-right-anim"/>
        <!-- Core Body -->
        <circle cx="50" cy="56" r="24" fill="${colorTheme}"/>
        <!-- Belly -->
        <ellipse cx="50" cy="64" rx="14" ry="12" fill="#d59eff"/>
        <!-- Face Features -->
        ${eyes}
        ${mouth}
        ${expressions}
        <!-- Cute Cheeks -->
        <circle cx="36" cy="58" r="2.5" fill="#ff77a8" opacity="0.4"/>
        <circle cx="64" cy="58" r="2.5" fill="#ff77a8" opacity="0.4"/>
      </svg>
    `;
  },

  cat: (mood, colorTheme = '#00cca3') => {
    let eyes = `<circle cx="43" cy="53" r="3.5" fill="#ffffff" class="eye-blink"/>
                <circle cx="57" cy="53" r="3.5" fill="#ffffff" class="eye-blink"/>`;
    let mouth = `<path d="M47 62 Q50 64 53 62 Q56 64 59 62" stroke="#ff77a8" stroke-width="1.5" fill="none"/>`;
    let expressions = '';

    if (mood === 'happy') {
      eyes = `<path d="M39 55 Q43 51 47 55" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>
              <path d="M53 55 Q57 51 61 55" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M47 60 Q50 65 53 60" stroke="#ff77a8" stroke-width="2" fill="none"/>
               <path d="M50 61 Q50 66 53 66 Q56 66 56 61" stroke="#ff77a8" stroke-width="2" fill="none"/>`;
      expressions = `<circle cx="38" cy="58" r="2" fill="#ff0077" opacity="0.6"/>
                     <circle cx="62" cy="58" r="2" fill="#ff0077" opacity="0.6"/>`;
    } else if (mood === 'sad') {
      eyes = `<path d="M39 51 Q43 56 47 51" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>
              <path d="M53 51 Q57 56 61 51" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      mouth = `<path d="M48 64 Q50 61 52 64" stroke="#ff77a8" stroke-width="1.5" fill="none"/>`;
      expressions = `<circle cx="38" cy="62" r="1.5" fill="#00ffff" opacity="0.8"/>`; // tear
    } else if (mood === 'hungry') {
      eyes = `<ellipse cx="43" cy="53" rx="3.5" ry="1.5" fill="#00ffd5"/>
              <ellipse cx="57" cy="53" rx="3.5" ry="1.5" fill="#00ffd5"/>`;
      mouth = `<path d="M47 62 Q50 65 53 62" stroke="#ff77a8" stroke-width="1.5" fill="none"/>`;
      expressions = `<text x="64" y="44" fill="#00ffd5" font-size="7" font-weight="700" font-family="monospace">?</text>`;
    } else if (mood === 'sleepy') {
      eyes = `<line x1="39" y1="54" x2="47" y2="54" stroke="#8b85a3" stroke-width="2.5" stroke-linecap="round"/>
              <line x1="53" y1="54" x2="61" y2="54" stroke="#8b85a3" stroke-width="2.5" stroke-linecap="round"/>`;
      mouth = `<path d="M48 61 Q50 63 52 61" stroke="#ff77a8" stroke-width="1.5" fill="none"/>`;
      expressions = `<g class="sleeping-zzz">
                       <text x="70" y="40" fill="#00ffd5" font-size="6" opacity="0.8">z</text>
                       <text x="76" y="32" fill="#00ffd5" font-size="9" opacity="0.5">Z</text>
                     </g>`;
    }

    return `
      <svg viewBox="0 0 100 100" class="active-pet-svg">
        <defs>
          <radialGradient id="catBgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#00ffd5" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#005544" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Glow Base -->
        <circle cx="50" cy="54" r="28" fill="url(#catBgGlow)" class="glow-pulse"/>
        <!-- Ears -->
        <polygon points="30,36 43,44 32,52" fill="#00ffd5" />
        <polygon points="33,39 41,45 35,50" fill="#ff9eff" />
        <polygon points="70,36 57,44 68,52" fill="#00ffd5" />
        <polygon points="67,39 59,45 65,50" fill="#ff9eff" />
        <!-- Tail -->
        <path d="M50 74 Q56 86 66 84 Q72 82 70 78 Z" fill="#00997a" class="tail-anim" />
        <!-- Suit Collar -->
        <circle cx="50" cy="56" r="24" fill="${colorTheme}"/>
        <circle cx="50" cy="56" r="21" fill="#00e6b8"/>
        <!-- Collar badge -->
        <circle cx="50" cy="74" r="3" fill="#ffd700"/>
        <!-- Face Features -->
        ${eyes}
        <!-- Nose -->
        <polygon points="50,58 48,56 52,56" fill="#ff77a8"/>
        ${mouth}
        ${expressions}
        <!-- Helmet Glass reflection -->
        <circle cx="50" cy="55" r="25" fill="none" stroke="#00ffd5" stroke-width="1.5" stroke-dasharray="80 20 40 10" opacity="0.75" />
        <circle cx="50" cy="55" r="25" fill="none" stroke="#ffffff" stroke-width="0.75" opacity="0.3" />
      </svg>
    `;
  },

  slime: (mood, colorTheme = '#ff0077') => {
    let eyes = `<circle cx="42" cy="56" r="3" fill="#ffffff" class="eye-blink"/>
                <circle cx="58" cy="56" r="3" fill="#ffffff" class="eye-blink"/>`;
    let mouth = `<path d="M46 64 Q50 68 54 64" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>`;
    let expressions = '';

    if (mood === 'happy') {
      eyes = `<path d="M38 58 L44 54 L40 52 Z" fill="#ffd700"/>
              <path d="M62 58 L56 54 L60 52 Z" fill="#ffd700"/>`;
      mouth = `<path d="M45 61 Q50 69 55 61 Z" fill="#ffd700"/>`;
      expressions = `<circle cx="30" cy="46" r="2" fill="#00ffff" class="bubble-anim-1"/>
                     <circle cx="70" cy="42" r="1.5" fill="#00ffff" class="bubble-anim-2"/>`;
    } else if (mood === 'sad') {
      eyes = `<circle cx="42" cy="56" r="3" fill="#80e5ff"/>
              <circle cx="58" cy="56" r="3" fill="#80e5ff"/>
              <line x1="38" y1="50" x2="44" y2="52" stroke="#80e5ff" stroke-width="1.5"/>
              <line x1="62" y1="50" x2="56" y2="52" stroke="#80e5ff" stroke-width="1.5"/>`;
      mouth = `<path d="M46 66 Q50 62 54 66" stroke="#ffffff" stroke-width="2" fill="none" stroke-linecap="round"/>`;
      expressions = `<path d="M42 59 Q40 64 43 62 Z" fill="#00ffff"/>`; // Slime tear
    } else if (mood === 'hungry') {
      eyes = `<text x="38" y="58" fill="#ffd166" font-size="10" font-family="monospace">@</text>
              <text x="54" y="58" fill="#ffd166" font-size="10" font-family="monospace">@</text>`;
      mouth = `<path d="M46 64 L54 64" stroke="#ffffff" stroke-width="1.5"/>`;
      expressions = `<circle cx="50" cy="36" r="1.5" fill="#ffd166" opacity="0.6"/>`;
    } else if (mood === 'sleepy') {
      eyes = `<path d="M38 56 Q42 58 44 54" stroke="#8b85a3" stroke-width="2.5" fill="none"/>
              <path d="M56 56 Q58 58 62 54" stroke="#8b85a3" stroke-width="2.5" fill="none"/>`;
      mouth = `<circle cx="50" cy="63" r="2" fill="#ffffff" opacity="0.8"/>`;
      expressions = `<g class="sleeping-zzz">
                       <text x="68" y="44" fill="#ff0077" font-size="7" opacity="0.8">Z</text>
                       <text x="74" y="36" fill="#a353ff" font-size="9" opacity="0.6">Z</text>
                     </g>`;
    }

    return `
      <svg viewBox="0 0 100 100" class="active-pet-svg">
        <defs>
          <radialGradient id="slimeBgGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#ff0077" stop-opacity="0.4"/>
            <stop offset="100%" stop-color="#770033" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <!-- Glow Base -->
        <circle cx="50" cy="55" r="28" fill="url(#slimeBgGlow)" class="glow-pulse"/>
        <!-- Main Core Jelly shape -->
        <path d="M28 65 Q25 43 50 38 Q75 43 72 65 Q70 75 50 75 Q30 75 28 65 Z" fill="${colorTheme}" class="slime-bounce"/>
        <!-- Inner sparkles/galaxies -->
        <circle cx="36" cy="48" r="2.5" fill="#ffffff" opacity="0.3"/>
        <circle cx="64" cy="52" r="1.5" fill="#ffffff" opacity="0.4"/>
        <circle cx="50" cy="46" r="2" fill="#ffd700" opacity="0.5"/>
        <!-- Cheek highlights -->
        <ellipse cx="34" cy="60" rx="3" ry="1.5" fill="#ff77a8" opacity="0.5"/>
        <ellipse cx="66" cy="60" rx="3" ry="1.5" fill="#ff77a8" opacity="0.5"/>
        <!-- Face Features -->
        ${eyes}
        ${mouth}
        ${expressions}
      </svg>
    `;
  }
};

const COSMETIC_ICONS = {
  top_hat: '🎩',
  shades: '🕶️',
  crown: '👑',
  halo: '😇'
};

// 2. MAIN VIRTUAL PET STATE CONTROLLER
class VirtualPet {
  constructor() {
    // Config parameters
    this.saveKey = 'Aetheria_Companion_Save';
    
    // Core game state variables
    this.name = '';
    this.species = 'dragon';
    this.level = 1;
    this.xp = 0;
    this.stardust = 100;
    this.health = 100;
    this.hunger = 100;
    this.energy = 100;
    this.happiness = 100;

    // Customization variables
    this.isSleeping = false;
    this.purchasedAccessories = [];
    this.equippedAccessory = null;
    this.purchasedScenes = ['nebula'];
    this.equippedScene = 'nebula';

    // UI elements mapping
    this.bindUI();

    // Load from local storage, or show intro selection screen
    this.initSession();

    // Start background simulation ticker (every 4 seconds)
    this.tickerInterval = setInterval(() => this.tick(), 4000);

    // Starfield particle background drawer
    this.initBackgroundStarfield();
  }

  bindUI() {
    // Screen Elements
    this.introScreen = document.getElementById('intro-screen');
    this.mainDashboard = document.getElementById('main-dashboard');
    
    // Intro Setup Actions
    this.inputName = document.getElementById('pet-name');
    this.speciesCards = document.querySelectorAll('.species-card');
    this.btnAdopt = document.getElementById('btn-adopt');

    // Dashboard HUD displayers
    this.hudName = document.getElementById('display-pet-name');
    this.hudLevel = document.getElementById('pet-level');
    this.hudXP = document.getElementById('current-xp');
    this.hudNextLevelXP = document.getElementById('next-level-xp');
    this.hudXPBarFill = document.getElementById('xp-bar-fill');
    this.hudStardust = document.getElementById('stardust-coins');
    this.petSVGContainer = document.getElementById('active-pet-svg-container');
    this.petDisplayWrapper = document.getElementById('pet-display');
    this.petBubble = document.getElementById('pet-bubble');
    this.consoleLogLine = document.getElementById('console-log-line');

    // Stats Meters
    this.meterHealth = document.getElementById('bar-health');
    this.meterHunger = document.getElementById('bar-hunger');
    this.meterEnergy = document.getElementById('bar-energy');
    this.meterHappiness = document.getElementById('bar-happiness');
    this.lblHealth = document.getElementById('val-health');
    this.lblHunger = document.getElementById('val-hunger');
    this.lblEnergy = document.getElementById('val-energy');
    this.lblHappiness = document.getElementById('val-happiness');

    // Command Action buttons
    this.btnFeedTrigger = document.getElementById('btn-feed-trigger');
    this.foodDrawer = document.getElementById('food-drawer');
    this.foodBtns = document.querySelectorAll('.food-item-btn');
    this.btnPlayGame = document.getElementById('btn-play-game');
    this.btnSleep = document.getElementById('btn-sleep');
    this.lblSleepText = document.getElementById('sleep-text');
    this.btnTrain = document.getElementById('btn-train');
    
    // Header actions
    this.btnOpenShop = document.getElementById('btn-open-shop');
    this.btnResetPet = document.getElementById('btn-reset-pet');

    // Modals
    this.shopModal = document.getElementById('shop-modal');
    this.btnCloseShop = document.getElementById('btn-close-shop');
    this.gameModal = document.getElementById('game-modal');
    this.btnCloseGame = document.getElementById('btn-close-game');

    // Shop items & actions
    this.shopTabBtns = document.querySelectorAll('.shop-tab-btn');
    this.shopTabContents = document.querySelectorAll('.shop-tab-content');
    this.shopBuyBtns = document.querySelectorAll('.shop-buy-btn');
    this.shopStardust = document.getElementById('shop-stardust-coins');

    // Mini-game hooks
    this.btnStartGameLoop = document.getElementById('btn-start-game-loop');
    this.btnRestartGame = document.getElementById('btn-restart-game');
    this.gameStartScreen = document.getElementById('game-start-screen');
    this.gameOverScreen = document.getElementById('game-over-screen');
    this.diffBtns = document.querySelectorAll('.diff-btn');

    // Bind Event Listeners
    this.btnAdopt.addEventListener('click', () => this.handleAdoption());
    
    // Species selection grid clicking
    this.speciesCards.forEach(card => {
      card.addEventListener('click', () => {
        this.speciesCards.forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        this.synthTone(261.63, 0.1, 'sine'); // feedback beep
      });
    });

    // Feeding options
    this.btnFeedTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      this.foodDrawer.classList.toggle('active');
      this.synthTone(329.63, 0.08, 'sine');
    });

    // Close drawers on outside click
    document.addEventListener('click', () => {
      this.foodDrawer.classList.remove('active');
    });

    this.foodBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const foodType = btn.getAttribute('data-food');
        this.feed(foodType);
        this.foodDrawer.classList.remove('active');
      });
    });

    // Train action
    this.btnTrain.addEventListener('click', () => this.train());

    // Sleep state toggle
    this.btnSleep.addEventListener('click', () => this.toggleSleep());

    // Mini Game launching
    this.btnPlayGame.addEventListener('click', () => {
      if (this.isSleeping) {
        this.triggerBubble("Your companion is sleeping soundly. Wake it up first!");
        return;
      }
      this.gameModal.classList.add('active');
      this.gameStartScreen.classList.remove('hidden');
      this.gameOverScreen.classList.add('hidden');
      this.synthTone(392.00, 0.12, 'sine');
    });

    this.btnCloseGame.addEventListener('click', () => {
      this.gameModal.classList.remove('active');
      this.synthTone(220.00, 0.1, 'sine');
    });

    // Difficulty choosing in mini-game
    let selectedDiffSpeed = 1.0;
    this.diffBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.diffBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedDiffSpeed = parseFloat(btn.getAttribute('data-speed'));
        this.synthTone(293.66, 0.08, 'sine');
      });
    });

    // Launch game canvas instance
    this.gameEngine = new StarCatcherGame('game-canvas', 'game-start-screen', 'game-over-screen', 'live-score', 'live-lives');
    
    this.btnStartGameLoop.addEventListener('click', () => {
      this.gameEngine.start(selectedDiffSpeed, (coins, happy) => this.handleGameRewards(coins, happy));
    });

    this.btnRestartGame.addEventListener('click', () => {
      this.gameEngine.start(selectedDiffSpeed, (coins, happy) => this.handleGameRewards(coins, happy));
    });

    // Shop Modals opening/closing
    this.btnOpenShop.addEventListener('click', () => {
      this.shopModal.classList.add('active');
      this.syncShopUI();
      this.synthTone(440.00, 0.12, 'sine');
    });

    this.btnCloseShop.addEventListener('click', () => {
      this.shopModal.classList.remove('active');
      this.synthTone(220.00, 0.1, 'sine');
    });

    // Shop tab switching
    this.shopTabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.shopTabBtns.forEach(b => b.classList.remove('active'));
        this.shopTabContents.forEach(c => c.classList.remove('active'));
        
        btn.classList.add('active');
        const targetTab = btn.getAttribute('data-tab');
        document.getElementById(`shop-tab-${targetTab}`).classList.add('active');
        this.synthTone(293.66, 0.08, 'sine');
      });
    });

    // Shop purchases handling
    this.shopBuyBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        const card = btn.closest('.shop-card');
        const itemId = card.getAttribute('data-item-id');
        const sceneId = card.getAttribute('data-scene-id');
        
        if (itemId) {
          this.handleShopAccessory(itemId, parseInt(card.getAttribute('data-price')));
        } else if (sceneId) {
          this.handleShopScene(sceneId, parseInt(card.getAttribute('data-price')));
        }
      });
    });

    // Reset game button
    this.btnResetPet.addEventListener('click', () => {
      if (confirm("Reset Companion Terminal? This will erase all progress, names, level records, and stardust currencies.")) {
        localStorage.removeItem(this.saveKey);
        location.reload();
      }
    });
  }

  initSession() {
    const rawData = localStorage.getItem(this.saveKey);
    if (rawData) {
      try {
        const data = JSON.parse(rawData);
        
        this.name = data.name;
        this.species = data.species;
        this.level = data.level || 1;
        this.xp = data.xp || 0;
        this.stardust = data.stardust !== undefined ? data.stardust : 100;
        this.health = data.health !== undefined ? data.health : 100;
        this.hunger = data.hunger !== undefined ? data.hunger : 100;
        this.energy = data.energy !== undefined ? data.energy : 100;
        this.happiness = data.happiness !== undefined ? data.happiness : 100;

        this.isSleeping = data.isSleeping || false;
        this.purchasedAccessories = data.purchasedAccessories || [];
        this.equippedAccessory = data.equippedAccessory || null;
        this.purchasedScenes = data.purchasedScenes || ['nebula'];
        this.equippedScene = data.equippedScene || 'nebula';

        // Boot straight into main dashboard
        this.introScreen.classList.remove('active');
        this.mainDashboard.classList.add('active');
        this.updateHUD();
        this.renderPetSVG();
        this.applySceneBackground();

        // Restore sleeping state styling if active
        if (this.isSleeping) {
          document.body.classList.add('sleeping-mode');
          this.lblSleepText.textContent = "WAKE UP";
          this.btnSleep.querySelector('i').className = "fa-solid fa-sun";
        }

        this.logTerminal(`Reconnected core link. welcome back, ${this.name}!`);
        this.triggerBubble(`Aetheria online! Ready to explore, Captain?`);
      } catch (err) {
        console.error("Failed to load save state. Re-routing to introduction.", err);
        this.showIntro();
      }
    } else {
      this.showIntro();
    }
  }

  showIntro() {
    this.introScreen.classList.add('active');
    this.mainDashboard.classList.remove('active');
    this.logTerminal("System initialization. adoption terminal waiting...");
  }

  handleAdoption() {
    const enteredName = this.inputName.value.trim();
    if (!enteredName) {
      alert("Please design a name for your cosmic companion first!");
      this.inputName.focus();
      return;
    }

    const selectedCard = document.querySelector('.species-card.active');
    const selectedSpecies = selectedCard.getAttribute('data-species');

    // Adopt set stats
    this.name = enteredName;
    this.species = selectedSpecies;
    this.level = 1;
    this.xp = 0;
    this.stardust = 100;
    this.health = 100;
    this.hunger = 100;
    this.energy = 100;
    this.happiness = 100;
    this.isSleeping = false;
    this.purchasedAccessories = [];
    this.equippedAccessory = null;
    this.purchasedScenes = ['nebula'];
    this.equippedScene = 'nebula';

    // Transition screens
    this.introScreen.classList.remove('active');
    this.mainDashboard.classList.add('active');

    // Update graphics
    this.updateHUD();
    this.renderPetSVG();
    this.applySceneBackground();
    this.saveSession();

    // Trigger adoption sounds
    this.synthTone(261.63, 0.15, 'sine'); // C4
    setTimeout(() => this.synthTone(329.63, 0.15, 'sine'), 120); // E4
    setTimeout(() => this.synthTone(392.00, 0.15, 'sine'), 240); // G4
    setTimeout(() => this.synthTone(523.25, 0.35, 'sine'), 360); // C5

    this.logTerminal(`Adoption protocol verified. Welcome, ${this.name}!`);
    
    let welcomeMsg = "Greetings! Let's conquer the cosmos!";
    if (this.species === 'cat') welcomeMsg = "Purr! Systems nominal, captain. Let's cruise!";
    if (this.species === 'slime') welcomeMsg = "*Happy squish bubbling noises* Ready!";
    
    this.triggerBubble(welcomeMsg);
    this.spawnParticlesOverlay(12);
  }

  // 3. STATS SIMULATION TICK
  tick() {
    if (this.name === '') return; // Not adopted yet

    // 1. Stats deterioration over time
    if (this.isSleeping) {
      // Resting restores energy, hunger decays slower, happiness decays slower
      this.energy = Math.min(100, this.energy + 8);
      this.hunger = Math.max(0, this.hunger - 1);
      this.happiness = Math.max(0, this.happiness - 1);
      
      if (this.energy === 100 && Math.random() < 0.3) {
        this.logTerminal(`${this.name} is fully rested and bubbling with energy!`);
      }
    } else {
      // Awake decays stats
      this.hunger = Math.max(0, this.hunger - 3);
      this.energy = Math.max(0, this.energy - 2);
      this.happiness = Math.max(0, this.happiness - 3);
    }

    // 2. Health degradation rules
    let criticalStats = 0;
    if (this.hunger <= 10) criticalStats++;
    if (this.energy <= 10) criticalStats++;
    if (this.happiness <= 15) criticalStats++;

    if (criticalStats > 0) {
      // Health decays based on severity of critical stats
      this.health = Math.max(0, this.health - (criticalStats * 4));
      this.logTerminal(`CRITICAL DETECTED: health is deteriorating due to low vitals!`);
      
      if (Math.random() < 0.5) {
        this.synthTone(120, 0.25, 'sawtooth'); // warning alarm note
      }
    } else {
      // Vitals healthy: slowly regenerates health
      if (this.health < 100) {
        this.health = Math.min(100, this.health + 2);
      }
    }

    // 3. Spontaneous bubbles/reactions
    if (Math.random() < 0.15 && !this.isSleeping) {
      this.triggerRandomReaction();
    }

    // 4. Update HUD and Sync
    this.updateHUD();
    this.renderPetSVG();
    this.saveSession();
  }

  // 4. ACTIONS IMPLEMENTATION
  feed(foodType) {
    if (this.isSleeping) {
      this.triggerBubble("Your companion is asleep. You can't feed them now.");
      return;
    }

    let hungerGain = 0;
    let xpGain = 0;
    let happyGain = 0;
    let energyLoss = 0;
    let foodName = "";

    if (foodType === 'berry') {
      hungerGain = 15;
      xpGain = 5;
      foodName = "Cosmic Berry";
    } else if (foodType === 'candy') {
      hungerGain = 30;
      happyGain = 10;
      foodName = "Star Candy";
    } else if (foodType === 'cookie') {
      hungerGain = 45;
      energyLoss = 10;
      foodName = "Quantum Cookie";
    }

    this.hunger = Math.min(100, this.hunger + hungerGain);
    if (happyGain > 0) this.happiness = Math.min(100, this.happiness + happyGain);
    if (energyLoss > 0) this.energy = Math.max(0, this.energy - energyLoss);

    // Apply visual chew shake effect
    this.petDisplayWrapper.classList.remove('levitating');
    this.petDisplayWrapper.classList.add('eating-chew');
    setTimeout(() => {
      this.petDisplayWrapper.classList.remove('eating-chew');
      this.petDisplayWrapper.classList.add('levitating');
    }, 1800);

    // Show floating changes text
    this.showFloatingStat(`+${hungerGain} Hunger`, 'benefit', 30);
    if (xpGain > 0) {
      setTimeout(() => {
        this.gainXP(xpGain);
        this.showFloatingStat(`+${xpGain} XP`, 'happy', -20);
      }, 500);
    }
    if (happyGain > 0) {
      setTimeout(() => this.showFloatingStat(`+${happyGain} Happy`, 'happy', 0), 400);
    }
    if (energyLoss > 0) {
      setTimeout(() => this.showFloatingStat(`-${energyLoss} Energy`, 'penalty', -30), 600);
    }

    // Play feed tones
    this.synthTone(261.63, 0.1, 'sine'); // C4
    setTimeout(() => this.synthTone(329.63, 0.1, 'sine'), 80); // E4
    setTimeout(() => this.synthTone(523.25, 0.15, 'sine'), 160); // C5

    this.logTerminal(`Fed ${this.name} a delicious ${foodName}!`);
    
    // Bubble response
    let message = "Yum! Solar charged berry nutrients!";
    if (this.species === 'cat') message = "Meow! Crunch cookie flavor is stellar!";
    if (this.species === 'slime') message = "*Squish bubble slurp* Mmm!";
    this.triggerBubble(message);
    this.spawnParticlesOverlay(6);

    this.updateHUD();
    this.renderPetSVG();
    this.saveSession();
  }

  train() {
    if (this.isSleeping) {
      this.triggerBubble("Your companion is sleeping. Wake them up to train!");
      return;
    }

    if (this.energy < 20) {
      this.triggerBubble("Companion's energy is too low! Let them sleep first.");
      this.showFloatingStat("Need Energy!", 'penalty', 0);
      this.synthTone(150, 0.2, 'sawtooth');
      return;
    }

    // Train costs
    this.energy = Math.max(0, this.energy - 20);
    this.happiness = Math.max(0, this.happiness - 5);
    const xpGained = Math.floor(Math.random() * 10) + 15; // 15-25 XP

    // Audio synth sweep
    this.synthTone(300, 0.1, 'sawtooth');
    setTimeout(() => this.synthTone(450, 0.1, 'sawtooth'), 100);
    setTimeout(() => this.synthTone(600, 0.15, 'sawtooth'), 200);

    // Apply training jump frame
    this.petDisplayWrapper.classList.remove('levitating');
    this.petDisplayWrapper.classList.add('happy-jump');
    setTimeout(() => {
      this.petDisplayWrapper.classList.remove('happy-jump');
      this.petDisplayWrapper.classList.add('levitating');
    }, 600);

    this.showFloatingStat(`-${20} Energy`, 'penalty', -30);
    setTimeout(() => {
      this.gainXP(xpGained);
      this.showFloatingStat(`+${xpGained} XP`, 'happy', 20);
    }, 450);

    this.logTerminal(`Trained ${this.name}. Telemetry modules adjusted.`);
    this.triggerBubble("Aether-modules calibrated! I feel stronger!");
    this.spawnParticlesOverlay(8);

    this.updateHUD();
    this.renderPetSVG();
    this.saveSession();
  }

  toggleSleep() {
    this.isSleeping = !this.isSleeping;

    if (this.isSleeping) {
      // Go to Sleep
      document.body.classList.add('sleeping-mode');
      this.lblSleepText.textContent = "WAKE UP";
      this.btnSleep.querySelector('i').className = "fa-solid fa-sun";

      this.synthTone(392.00, 0.15, 'sine');
      setTimeout(() => this.synthTone(261.63, 0.35, 'sine'), 120);

      this.logTerminal(`${this.name} has powered down and gone to sleep.`);
      this.triggerBubble("Powering down... Zzz...");
      this.showFloatingStat("Sleep Mode", 'benefit', 0);
    } else {
      // Wake Up
      document.body.classList.remove('sleeping-mode');
      this.lblSleepText.textContent = "SLEEP";
      this.btnSleep.querySelector('i').className = "fa-solid fa-moon";

      this.synthTone(261.63, 0.15, 'sine');
      setTimeout(() => this.synthTone(392.00, 0.35, 'sine'), 120);

      this.logTerminal(`${this.name} woke up, refreshed and telemetry loaded.`);
      this.triggerBubble("Systems online! Day-cycle loaded.");
      this.showFloatingStat("Awake", 'benefit', 0);
    }

    this.updateHUD();
    this.renderPetSVG();
    this.saveSession();
  }

  handleGameRewards(coins, happy) {
    this.stardust += coins;
    this.happiness = Math.min(100, this.happiness + happy);

    this.logTerminal(`Mission complete! Score converting to +${coins} Stardust and +${happy} Happy.`);
    this.updateHUD();
    this.renderPetSVG();
    this.saveSession();

    // Trigger floating texts on dashboard
    setTimeout(() => {
      this.showFloatingStat(`+${coins} Coins`, 'happy', -20);
      if (happy > 0) {
        setTimeout(() => this.showFloatingStat(`+${happy} Happy`, 'benefit', 20), 400);
      }
      this.spawnParticlesOverlay(15);
    }, 800);
  }

  gainXP(amount) {
    this.xp += amount;
    const neededXP = this.level * 100;

    if (this.xp >= neededXP) {
      // LEVEL UP!
      this.xp -= neededXP;
      this.level++;
      
      this.logTerminal(`LEVEL UP! ${this.name} reached Level ${this.level}!`);
      this.triggerBubble(`Hooray! Calibrations complete! Leveled up to Level ${this.level}!`);
      this.showFloatingStat(`LEVEL UP!`, 'happy', 0);

      // Level-up high frequency chime
      this.synthTone(523.25, 0.1, 'sine');
      setTimeout(() => this.synthTone(659.25, 0.1, 'sine'), 100);
      setTimeout(() => this.synthTone(783.99, 0.1, 'sine'), 200);
      setTimeout(() => this.synthTone(1046.50, 0.4, 'sine'), 300);

      this.spawnParticlesOverlay(20);
    }
    this.updateHUD();
  }

  // 5. SHOPPING & SCENE MANAGEMENT
  syncShopUI() {
    this.shopStardust.textContent = this.stardust;
    this.hudStardust.textContent = this.stardust;

    // Synchronize accessory shop cards
    const accessoryCards = document.querySelectorAll('#shop-tab-accessories .shop-card');
    accessoryCards.forEach(card => {
      const itemId = card.getAttribute('data-item-id');
      const btn = card.querySelector('.shop-buy-btn');

      if (this.purchasedAccessories.includes(itemId)) {
        card.classList.add('purchased');
        if (this.equippedAccessory === itemId) {
          card.classList.add('equipped');
          btn.textContent = "Equipped";
        } else {
          card.classList.remove('equipped');
          btn.textContent = "Equip";
        }
      } else {
        card.classList.remove('purchased', 'equipped');
        btn.innerHTML = `<i class="fa-solid fa-star"></i> ${card.getAttribute('data-price')}`;
      }
    });

    // Synchronize scene cockpit cards
    const sceneCards = document.querySelectorAll('#shop-tab-scenes .shop-card');
    sceneCards.forEach(card => {
      const sceneId = card.getAttribute('data-scene-id');
      const btn = card.querySelector('.shop-buy-btn');

      if (this.purchasedScenes.includes(sceneId)) {
        card.classList.add('purchased');
        if (this.equippedScene === sceneId) {
          card.classList.add('equipped');
          btn.textContent = "Equipped";
        } else {
          card.classList.remove('equipped');
          btn.textContent = "Apply";
        }
      } else {
        card.classList.remove('purchased', 'equipped');
        btn.innerHTML = `<i class="fa-solid fa-star"></i> ${card.getAttribute('data-price')}`;
      }
    });
  }

  handleShopAccessory(itemId, price) {
    if (this.purchasedAccessories.includes(itemId)) {
      // Toggle equip
      if (this.equippedAccessory === itemId) {
        this.equippedAccessory = null;
        this.logTerminal(`Unequipped ${itemId.replace('_', ' ')}.`);
        this.synthTone(300, 0.1, 'sine');
      } else {
        this.equippedAccessory = itemId;
        this.logTerminal(`Equipped custom accessory: ${itemId.replace('_', ' ')}!`);
        this.synthTone(400, 0.15, 'sine');
      }
    } else {
      // Purchase
      if (this.stardust >= price) {
        this.stardust -= price;
        this.purchasedAccessories.push(itemId);
        this.equippedAccessory = itemId;
        this.logTerminal(`Purchased and equipped ${itemId.replace('_', ' ')} for ${price} Stardust!`);
        
        // Purchase chime
        this.synthTone(329.63, 0.1, 'sine');
        setTimeout(() => this.synthTone(440.00, 0.25, 'sine'), 100);
      } else {
        this.synthTone(150, 0.25, 'sawtooth');
        alert("Insufficient Stardust coins! Go pilot the mini-game to earn more.");
        return;
      }
    }

    this.syncShopUI();
    this.renderAccessory();
    this.saveSession();
  }

  handleShopScene(sceneId, price) {
    if (this.purchasedScenes.includes(sceneId)) {
      // Apply scene background
      this.equippedScene = sceneId;
      this.applySceneBackground();
      this.logTerminal(`Applied new cockpit room design: ${sceneId.toUpperCase()} View.`);
      this.synthTone(400, 0.15, 'sine');
    } else {
      // Purchase
      if (this.stardust >= price) {
        this.stardust -= price;
        this.purchasedScenes.push(sceneId);
        this.equippedScene = sceneId;
        this.applySceneBackground();
        this.logTerminal(`Purchased spaceship scenery: ${sceneId.toUpperCase()} for ${price} Stardust!`);

        // Purchase chime
        this.synthTone(329.63, 0.1, 'sine');
        setTimeout(() => this.synthTone(440.00, 0.25, 'sine'), 100);
      } else {
        this.synthTone(150, 0.25, 'sawtooth');
        alert("Insufficient Stardust coins! Earn more in the Star Catcher mini-game.");
        return;
      }
    }

    this.syncShopUI();
    this.saveSession();
  }

  applySceneBackground() {
    const ambientOverlay = document.getElementById('ambient-overlay');
    ambientOverlay.className = ''; // remove all background classes
    ambientOverlay.classList.add(`${this.equippedScene}-bg`);
  }

  // 6. VISUAL COMPONENT RENDERING
  renderPetSVG() {
    // Dynamically calculate mood
    let mood = 'neutral';
    if (this.isSleeping) {
      mood = 'sleepy';
    } else if (this.health <= 35) {
      mood = 'sad';
    } else if (this.hunger <= 25) {
      mood = 'hungry';
    } else if (this.happiness <= 35) {
      mood = 'sad';
    } else if (this.happiness >= 80 && this.hunger >= 70 && this.energy >= 60) {
      mood = 'happy';
    }

    // Get reactive template rendering function
    const renderFn = PET_TEMPLATES[this.species] || PET_TEMPLATES.dragon;
    
    // Choose skin theme coloring based on level upgrades
    let skinColor = '#7a1aff'; // Dragon base purple
    if (this.species === 'dragon') {
      if (this.level >= 10) skinColor = '#00e6b8'; // teal upgraded dragon
      else if (this.level >= 5) skinColor = '#ff0077'; // magenta upgraded dragon
    } else if (this.species === 'cat') {
      skinColor = '#00cca3'; // Cat green base
      if (this.level >= 10) skinColor = '#bf5aff'; // purple cat
      else if (this.level >= 5) skinColor = '#ff9f1c'; // orange cat
    } else if (this.species === 'slime') {
      skinColor = '#ff0077'; // Slime pink base
      if (this.level >= 10) skinColor = '#ffd166'; // gold cosmic slime
      else if (this.level >= 5) skinColor = '#00ffd5'; // cyan slime
    }

    this.petSVGContainer.innerHTML = renderFn(mood, skinColor);
    this.renderAccessory();
  }

  renderAccessory() {
    const layer = document.getElementById('accessory-layer');
    layer.className = ''; // clear previous classes
    layer.textContent = ''; // clear content

    if (this.equippedAccessory) {
      const emojiIcon = COSMETIC_ICONS[this.equippedAccessory];
      layer.textContent = emojiIcon;
      layer.classList.add(`cosmetic-hat-${this.equippedAccessory}`);
    }
  }

  updateHUD() {
    this.hudName.textContent = this.name;
    this.hudLevel.textContent = this.level;
    this.hudXP.textContent = this.xp;
    
    const neededXP = this.level * 100;
    this.hudNextLevelXP.textContent = neededXP;
    this.hudXPBarFill.style.width = `${(this.xp / neededXP) * 100}%`;

    this.hudStardust.textContent = this.stardust;

    // Vitals bars
    this.meterHealth.style.width = `${this.health}%`;
    this.lblHealth.textContent = `${this.health}%`;

    this.meterHunger.style.width = `${this.hunger}%`;
    this.lblHunger.textContent = `${this.hunger}%`;

    this.meterEnergy.style.width = `${this.energy}%`;
    this.lblEnergy.textContent = `${this.energy}%`;

    this.meterHappiness.style.width = `${this.happiness}%`;
    this.lblHappiness.textContent = `${this.happiness}%`;

    // Dynamic coloring warning indicators
    this.toggleHUDWarning(this.meterHealth, this.health <= 30);
    this.toggleHUDWarning(this.meterHunger, this.hunger <= 20);
    this.toggleHUDWarning(this.meterEnergy, this.energy <= 20);
    this.toggleHUDWarning(this.meterHappiness, this.happiness <= 20);
  }

  toggleHUDWarning(element, shouldWarn) {
    if (shouldWarn) {
      element.parentElement.classList.add('alert-pulse');
    } else {
      element.parentElement.classList.remove('alert-pulse');
    }
  }

  triggerRandomReaction() {
    const speciesReactions = {
      dragon: [
        "Aetheria shields are purring. Horn energy at 100%!",
        "Flapping tail... did you see those tiny wings glide?",
        "Spotted a celestial body! Can we fly closer?",
        "Ah! A shooting star just flew past the dashboard window!"
      ],
      cat: [
        "Nail scratching cockpit console controls... purr!",
        "Staring into the empty dark void intensely... is there space mice?",
        "Astro-collar hums softly. Glass helmet shiny and clean.",
        "Space meow! I require star candy treats soon."
      ],
      slime: [
        "Jiggling cosmic particles! Splat squish!",
        "Expanding slightly due to micro-gravitational pressures...",
        "Blowing small galactic stardust bubbles inside the cube chamber.",
        "Quantum energy shifting colors inside... wobbling happily!"
      ]
    };

    const reactionsList = speciesReactions[this.species] || speciesReactions.dragon;
    const randomMsg = reactionsList[Math.floor(Math.random() * reactionsList.length)];
    this.triggerBubble(randomMsg);
  }

  triggerBubble(msg) {
    this.petBubble.textContent = msg;
    this.petBubble.style.opacity = 1;
    this.petBubble.style.transform = 'translateY(0px)';

    // Automatically fade speech bubble after 5 seconds
    if (this.bubbleTimeout) clearTimeout(this.bubbleTimeout);
    this.bubbleTimeout = setTimeout(() => {
      this.petBubble.style.opacity = 0;
      this.petBubble.style.transform = 'translateY(-10px)';
    }, 5000);
  }

  logTerminal(logText) {
    this.consoleLogLine.textContent = `> ${logText}`;
  }

  showFloatingStat(text, stateClass, xOffset = 0) {
    const parent = document.getElementById('floating-indicators');
    const floatEl = document.createElement('div');
    floatEl.className = `floating-stat ${stateClass}`;
    floatEl.textContent = text;
    
    // Slight random centering
    floatEl.style.left = `calc(50% + ${xOffset}px + ${(Math.random() - 0.5) * 20}px)`;
    
    parent.appendChild(floatEl);

    // Self cleanup on animation completion
    setTimeout(() => {
      floatEl.remove();
    }, 1300);
  }

  spawnParticlesOverlay(count) {
    const parent = document.getElementById('chamber-particles');
    for (let i = 0; i < count; i++) {
      const p = document.createElement('div');
      p.className = 'particle-element';
      
      // Choose random color
      const colors = ['#00ffd5', '#ff0077', '#a353ff', '#ffd700'];
      p.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      
      const size = Math.random() * 6 + 3;
      p.style.width = `${size}px`;
      p.style.height = `${size}px`;
      
      // Random offsets
      p.style.left = `calc(50% + ${(Math.random() - 0.5) * 60}px)`;
      p.style.top = `60%`;

      // Set custom horizontal translation delta
      p.style.setProperty('--dx', `${(Math.random() - 0.5) * 80}px`);

      parent.appendChild(p);

      // Cleanup
      setTimeout(() => p.remove(), 1500);
    }
  }

  synthTone(frequency, duration, type = 'sine') {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

      gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Web Audio not allowed.", e);
    }
  }

  // 7. BACKGROUND AMBIENT DYNAMIC CANVAS STARFIELD
  initBackgroundStarfield() {
    const canvas = document.getElementById('starfield-bg');
    const ctx = canvas.getContext('2d');

    const resizeStarfield = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', resizeStarfield);
    resizeStarfield();

    const particles = [];
    for (let i = 0; i < 70; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 1.5 + 0.2,
        alpha: Math.random() * 0.7 + 0.3,
        fadeSpeed: (Math.random() * 0.015) + 0.005,
        fadeDir: Math.random() > 0.5 ? 1 : -1
      });
    }

    const drawBgStars = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#06040d';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles.forEach(p => {
        // Twinkling cycle
        p.alpha += p.fadeSpeed * p.fadeDir;
        if (p.alpha >= 1) {
          p.alpha = 1;
          p.fadeDir = -1;
        } else if (p.alpha <= 0.2) {
          p.alpha = 0.2;
          p.fadeDir = 1;
        }

        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(drawBgStars);
    };

    drawBgStars();
  }

  saveSession() {
    const data = {
      name: this.name,
      species: this.species,
      level: this.level,
      xp: this.xp,
      stardust: this.stardust,
      health: this.health,
      hunger: this.hunger,
      energy: this.energy,
      happiness: this.happiness,
      isSleeping: this.isSleeping,
      purchasedAccessories: this.purchasedAccessories,
      equippedAccessory: this.equippedAccessory,
      purchasedScenes: this.purchasedScenes,
      equippedScene: this.equippedScene
    };

    localStorage.setItem(this.saveKey, JSON.stringify(data));
  }
}

// Instantiate core engine on window boot
window.addEventListener('DOMContentLoaded', () => {
  window.app = new VirtualPet();
});
