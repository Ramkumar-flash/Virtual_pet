/* ==========================================================================
   AETHERIA MINI-GAME ENGINE (STAR CATCHER)
   Vanilla JS Canvas mini-game for virtual pet dashboard integrations.
   ========================================================================== */

class StarCatcherGame {
  constructor(canvasId, startScreenId, gameOverScreenId, liveScoreId, liveLivesId) {
    this.canvas = document.getElementById(canvasId);
    this.ctx = this.canvas.getContext('2d');
    
    // Screens & HUD elements
    this.startScreen = document.getElementById(startScreenId);
    this.gameOverScreen = document.getElementById(gameOverScreenId);
    this.hudScore = document.getElementById(liveScoreId);
    this.hudLives = document.getElementById(liveLivesId);

    // Physics & Game loop variables
    this.isPlaying = false;
    this.animationFrameId = null;
    this.speedMultiplier = 1.0;
    
    // Game entities
    this.player = null;
    this.stars = [];
    this.meteors = [];
    this.particles = [];
    this.starfields = [];

    // Keyboard bindings
    this.keys = {
      ArrowLeft: false,
      ArrowRight: false
    };

    this.onGameOverCallback = null;

    this.initInput();
    this.setupStarfields();
  }

  initInput() {
    // Keyboard inputs
    window.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        this.keys[e.key] = true;
      }
    });

    window.addEventListener('keyup', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        this.keys[e.key] = false;
      }
    });

    // Touch / Click inputs (split canvas in left/right halves)
    this.canvas.addEventListener('mousedown', (e) => {
      if (!this.isPlaying) return;
      const rect = this.canvas.getBoundingClientRect();
      const x = e.clientX - rect.left;
      if (x < rect.width / 2) {
        this.keys.ArrowLeft = true;
      } else {
        this.keys.ArrowRight = true;
      }
    });

    this.canvas.addEventListener('mouseup', () => {
      this.keys.ArrowLeft = false;
      this.keys.ArrowRight = false;
    });

    this.canvas.addEventListener('touchstart', (e) => {
      if (!this.isPlaying) return;
      const rect = this.canvas.getBoundingClientRect();
      const x = e.touches[0].clientX - rect.left;
      if (x < rect.width / 2) {
        this.keys.ArrowLeft = true;
      } else {
        this.keys.ArrowRight = true;
      }
    }, { passive: true });

    this.canvas.addEventListener('touchend', () => {
      this.keys.ArrowLeft = false;
      this.keys.ArrowRight = false;
    });
  }

  setupStarfields() {
    // Backdrop star particles to give 3D depth movement
    for (let i = 0; i < 40; i++) {
      this.starfields.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 1.5 + 0.5
      });
    }
  }

  start(speedMultiplier, onGameOverCallback) {
    this.speedMultiplier = speedMultiplier;
    this.onGameOverCallback = onGameOverCallback;

    // Reset stats
    this.isPlaying = true;
    this.score = 0;
    this.lives = 3;

    // Hide menus & show HUD
    this.startScreen.classList.add('hidden');
    this.gameOverScreen.classList.add('hidden');
    this.updateHUD();

    // Reset Entities
    this.player = {
      x: this.canvas.width / 2 - 35,
      y: this.canvas.height - 50,
      width: 70,
      height: 35,
      speed: 8,
      color: '#00ffd5'
    };
    this.stars = [];
    this.meteors = [];
    this.particles = [];

    // Cancel existing loop
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }

    // Play retro launch sound
    this.playTone(180, 0.15, 'triangle');
    setTimeout(() => this.playTone(320, 0.25, 'sine'), 150);

    this.gameLoop();
  }

  gameLoop() {
    if (!this.isPlaying) return;

    this.update();
    this.draw();

    this.animationFrameId = requestAnimationFrame(() => this.gameLoop());
  }

  update() {
    // 1. Move Background Starfield
    this.starfields.forEach(s => {
      s.y += s.speed * this.speedMultiplier;
      if (s.y > this.canvas.height) {
        s.y = 0;
        s.x = Math.random() * this.canvas.width;
      }
    });

    // 2. Move Player
    if (this.keys.ArrowLeft) {
      this.player.x -= this.player.speed;
      if (this.player.x < 0) this.player.x = 0;
    }
    if (this.keys.ArrowRight) {
      this.player.x += this.player.speed;
      if (this.player.x > this.canvas.width - this.player.width) {
        this.player.x = this.canvas.width - this.player.width;
      }
    }

    // 3. Spawn falling items
    if (Math.random() < 0.025) {
      this.spawnStar();
    }
    if (Math.random() < 0.015) {
      this.spawnMeteor();
    }

    // 4. Move and collide stars
    for (let i = this.stars.length - 1; i >= 0; i--) {
      const star = this.stars[i];
      star.y += star.speed * this.speedMultiplier;

      // Collision with player
      if (this.checkCollision(this.player, star)) {
        this.score += 10;
        this.updateHUD();
        this.spawnParticles(star.x, star.y, '#ffd700', 8);
        this.playTone(523.25, 0.08, 'sine'); // C5 tone
        this.stars.splice(i, 1);
        continue;
      }

      // Out of bounds
      if (star.y > this.canvas.height) {
        this.stars.splice(i, 1);
      }
    }

    // 5. Move and collide meteors
    for (let i = this.meteors.length - 1; i >= 0; i--) {
      const meteor = this.meteors[i];
      meteor.y += meteor.speed * this.speedMultiplier;

      // Rotating trail
      meteor.angle += 0.05;

      // Collision with player
      if (this.checkCollision(this.player, meteor)) {
        this.lives -= 1;
        this.updateHUD();
        this.spawnParticles(meteor.x, meteor.y, '#ff3860', 15);
        this.playTone(150, 0.3, 'sawtooth'); // explosion buzz
        this.meteors.splice(i, 1);

        if (this.lives <= 0) {
          this.gameOver();
        }
        continue;
      }

      // Out of bounds
      if (meteor.y > this.canvas.height) {
        this.meteors.splice(i, 1);
      }
    }

    // 6. Update cosmetic particle sparks
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.alpha -= 0.02;
      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
      }
    }
  }

  draw() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    // 1. Draw Starfield Background
    this.ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
    this.starfields.forEach(s => {
      this.ctx.fillRect(s.x, s.y, s.size, s.size);
    });

    // 2. Draw Space Grid Horizon line
    this.ctx.strokeStyle = 'rgba(163, 83, 255, 0.15)';
    this.ctx.lineWidth = 1;
    this.ctx.beginPath();
    this.ctx.moveTo(0, this.canvas.height - 48);
    this.ctx.lineTo(this.canvas.width, this.canvas.height - 48);
    this.ctx.stroke();

    // 3. Draw Stars
    this.stars.forEach(star => {
      this.ctx.save();
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = '#ffd700';
      this.ctx.fillStyle = '#ffd700';
      this.ctx.beginPath();
      // Draw 5-pointed star
      const spikes = 5;
      const outerRadius = star.size;
      const innerRadius = star.size / 2;
      let rot = Math.PI / 2 * 3;
      let x = star.x;
      let y = star.y;
      let step = Math.PI / spikes;

      this.ctx.moveTo(star.x, star.y - outerRadius);
      for (let i = 0; i < spikes; i++) {
        x = star.x + Math.cos(rot) * outerRadius;
        y = star.y + Math.sin(rot) * outerRadius;
        this.ctx.lineTo(x, y);
        rot += step;

        x = star.x + Math.cos(rot) * innerRadius;
        y = star.y + Math.sin(rot) * innerRadius;
        this.ctx.lineTo(x, y);
        rot += step;
      }
      this.ctx.lineTo(star.x, star.y - outerRadius);
      this.ctx.closePath();
      this.ctx.fill();
      this.ctx.restore();
    });

    // 4. Draw Meteors
    this.meteors.forEach(met => {
      this.ctx.save();
      // Draw meteor body
      this.ctx.shadowBlur = 12;
      this.ctx.shadowColor = '#ff3860';
      
      // Draw tail glow
      const tailGrad = this.ctx.createLinearGradient(met.x, met.y, met.x, met.y - met.size * 2);
      tailGrad.addColorStop(0, 'rgba(255, 56, 96, 0.7)');
      tailGrad.addColorStop(1, 'rgba(255, 0, 119, 0)');
      this.ctx.fillStyle = tailGrad;
      this.ctx.beginPath();
      this.ctx.moveTo(met.x - met.size * 0.7, met.y);
      this.ctx.lineTo(met.x, met.y - met.size * 2.5);
      this.ctx.lineTo(met.x + met.size * 0.7, met.y);
      this.ctx.fill();

      // Rock core
      this.ctx.fillStyle = '#1b1226';
      this.ctx.strokeStyle = '#ff3860';
      this.ctx.lineWidth = 1.5;
      this.ctx.beginPath();
      this.ctx.arc(met.x, met.y, met.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.stroke();

      // Rock details / craters
      this.ctx.fillStyle = '#ff3860';
      this.ctx.beginPath();
      this.ctx.arc(met.x - met.size * 0.3, met.y - met.size * 0.3, met.size * 0.2, 0, Math.PI*2);
      this.ctx.arc(met.x + met.size * 0.4, met.y + met.size * 0.2, met.size * 0.15, 0, Math.PI*2);
      this.ctx.fill();

      this.ctx.restore();
    });

    // 5. Draw Particles
    this.particles.forEach(p => {
      this.ctx.fillStyle = p.color;
      this.ctx.globalAlpha = p.alpha;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
    });
    this.ctx.globalAlpha = 1.0; // reset transparency

    // 6. Draw Player (Futuristic Cosmic Ship)
    this.ctx.save();
    this.ctx.shadowBlur = 15;
    this.ctx.shadowColor = this.player.color;

    // Cockpit base glow
    const shipGrad = this.ctx.createLinearGradient(this.player.x, this.player.y, this.player.x, this.player.y + this.player.height);
    shipGrad.addColorStop(0, 'rgba(0, 255, 213, 1)');
    shipGrad.addColorStop(1, 'rgba(163, 83, 255, 0.4)');

    this.ctx.fillStyle = shipGrad;
    this.ctx.beginPath();
    this.ctx.moveTo(this.player.x + this.player.width / 2, this.player.y); // Nose
    this.ctx.lineTo(this.player.x + this.player.width, this.player.y + this.player.height); // Right wing
    this.ctx.lineTo(this.player.x + this.player.width * 0.75, this.player.y + this.player.height * 0.75); // Inner right
    this.ctx.lineTo(this.player.x + this.player.width * 0.25, this.player.y + this.player.height * 0.75); // Inner left
    this.ctx.lineTo(this.player.x, this.player.y + this.player.height); // Left wing
    this.ctx.closePath();
    this.ctx.fill();

    // Thruster engine flame
    if (this.keys.ArrowLeft || this.keys.ArrowRight || Math.random() > 0.4) {
      this.ctx.fillStyle = '#ff0077';
      this.ctx.beginPath();
      this.ctx.moveTo(this.player.x + this.player.width * 0.45, this.player.y + this.player.height * 0.75);
      this.ctx.lineTo(this.player.x + this.player.width * 0.5, this.player.y + this.player.height * 1.05 + Math.random() * 8);
      this.ctx.lineTo(this.player.x + this.player.width * 0.55, this.player.y + this.player.height * 0.75);
      this.ctx.fill();
    }

    // Shield Dome Overlay
    this.ctx.strokeStyle = 'rgba(0, 255, 213, 0.25)';
    this.ctx.lineWidth = 1.5;
    this.ctx.beginPath();
    this.ctx.arc(this.player.x + this.player.width / 2, this.player.y + this.player.height * 0.5, this.player.width * 0.65, Math.PI, 0);
    this.ctx.stroke();

    this.ctx.restore();
  }

  spawnStar() {
    this.stars.push({
      x: Math.random() * (this.canvas.width - 20) + 10,
      y: -20,
      size: Math.random() * 6 + 7,
      speed: Math.random() * 2 + 2.5
    });
  }

  spawnMeteor() {
    this.meteors.push({
      x: Math.random() * (this.canvas.width - 30) + 15,
      y: -30,
      size: Math.random() * 8 + 9,
      speed: Math.random() * 2.5 + 3,
      angle: 0
    });
  }

  spawnParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 6,
        vy: (Math.random() - 0.5) * 6,
        size: Math.random() * 3 + 1,
        color: color,
        alpha: 1.0
      });
    }
  }

  checkCollision(rect, circle) {
    // Circle vs Rect bounding box simplified
    const closestX = Math.max(rect.x, Math.min(circle.x, rect.x + rect.width));
    const closestY = Math.max(rect.y, Math.min(circle.y, rect.y + rect.height));

    const distanceX = circle.x - closestX;
    const distanceY = circle.y - closestY;

    const distanceSquared = (distanceX * distanceX) + (distanceY * distanceY);
    return distanceSquared < (circle.size * circle.size);
  }

  updateHUD() {
    this.hudScore.textContent = this.score;
    this.hudLives.textContent = this.lives;
  }

  gameOver() {
    this.isPlaying = false;
    if (this.animationFrameId) {
      cancelAnimationFrame(this.animationFrameId);
    }

    // Award calculations
    const finalScore = this.score;
    let coinsMultiplier = this.speedMultiplier === 1.6 ? 0.15 : 0.1;
    const coinsEarned = Math.floor(finalScore * coinsMultiplier);
    const happyEarned = Math.min(50, Math.floor(finalScore * 0.2));

    // Display screens
    document.getElementById('end-score').textContent = finalScore;
    document.getElementById('reward-coins').textContent = coinsEarned;
    document.getElementById('reward-happy').textContent = happyEarned;

    this.gameOverScreen.classList.remove('hidden');

    // Trigger Game Over sounds
    this.playTone(320, 0.2, 'square');
    setTimeout(() => this.playTone(200, 0.4, 'sine'), 200);

    // Call back to dashboard
    if (this.onGameOverCallback) {
      this.onGameOverCallback(coinsEarned, happyEarned);
    }
  }

  playTone(frequency, duration, type = 'sine') {
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      oscillator.type = type;
      oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);

      gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);

      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      oscillator.start();
      oscillator.stop(audioCtx.currentTime + duration);
    } catch (e) {
      console.warn("Web Audio not allowed or failed to compile.", e);
    }
  }
}
