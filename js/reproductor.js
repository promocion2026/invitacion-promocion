/**
 * REPRODUCTOR.JS - Controlador del reproductor de música con ecualizador animado
 */
class ReproductorGraduacion {
  constructor() {
    this.player = null;
    this.playBtn = document.getElementById('playPauseBtn');
    this.playIcon = document.getElementById('playIcon');
    this.pauseIcon = document.getElementById('pauseIcon');
    this.progressBar = document.getElementById('musicProgressBar');
    this.currentTimeLabel = document.getElementById('musicCurrentTime');
    this.totalDurationLabel = document.getElementById('musicDuration');
    this.waveformContainer = document.getElementById('waveformVisualizer');
    this.repeatBtn = document.getElementById('repeatTrackBtn');
    this.prevBtn = document.getElementById('prevTrackBtn');
    this.nextBtn = document.getElementById('nextTrackBtn');
    this.vinylDisk = document.getElementById('musicVinylDisk');
    this.likeBtn = document.getElementById('btnLikeMusic');
    this.errorLabel = document.getElementById('musicPlayerError');

    this.isPlaying = false;
    this.isDragging = false;
    this.playerReady = false;
    this.pendingPlay = false;
    this.loopEnabled = false;
    this.progressTimer = null;

    this.init();
  }

  init() {
    this.loadYouTubeApi();

    // Botón repetir canción
    if (this.repeatBtn) {
      this.repeatBtn.addEventListener('click', () => {
        this.loopEnabled = !this.loopEnabled;
        this.repeatBtn.setAttribute('aria-pressed', String(this.loopEnabled));
        this.repeatBtn.classList.toggle('text-champagne', this.loopEnabled);
        this.repeatBtn.classList.toggle('text-beige-nude/80', !this.loopEnabled);
        this.repeatBtn.classList.toggle('bg-marfil/15', this.loopEnabled);
      });
    }

    // Botón "Me encanta"
    if (this.likeBtn) {
      this.likeBtn.addEventListener('click', () => {
        const liked = this.likeBtn.classList.toggle('text-rosa-viejo');
        this.likeBtn.classList.toggle('text-beige-nude/80', !liked);
        this.likeBtn.classList.toggle('scale-110', liked);
      });
    }

    if (this.playBtn) {
      this.playBtn.addEventListener('click', () => this.togglePlay());
    }

    if (this.prevBtn) {
      this.prevBtn.addEventListener('click', () => this.seekBy(-10));
    }

    if (this.nextBtn) {
      this.nextBtn.addEventListener('click', () => this.seekBy(10));
    }

    if (this.progressBar) {
      this.progressBar.addEventListener('input', () => {
        this.isDragging = true;
      });

      this.progressBar.addEventListener('change', () => {
        const duration = this.getDuration();
        if (duration) {
          this.player.seekTo((this.progressBar.value / 100) * duration, true);
        }
        this.isDragging = false;
      });
    }
  }

  loadYouTubeApi() {
    if (window.YT && window.YT.Player) {
      this.createPlayer();
      return;
    }

    const previousCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousCallback === 'function') {
        previousCallback();
      }
      this.createPlayer();
    };

    const script = document.createElement('script');
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => {
      this.showPlayerError('No se pudo cargar el reproductor de YouTube.');
      console.error('No se pudo cargar la API de YouTube.');
    };
    document.head.appendChild(script);
  }

  createPlayer() {
    if (this.player || !window.YT || !window.YT.Player) return;

    this.player = new window.YT.Player('youtubePlayer', {
      width: '320',
      height: '200',
      videoId: '1KmQnyMvJ6s',
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        playsinline: 1,
        rel: 0
      },
      events: {
        onReady: (event) => {
          this.playerReady = true;
          event.target.setVolume(80);
          event.target.getIframe().title = 'Mi Destino - Tercer Cielo';
          if (this.pendingPlay) {
            this.play();
          }
        },
        onStateChange: (event) => this.handlePlayerStateChange(event.data),
        onError: (event) => this.handlePlayerError(event.data)
      }
    });
  }

  handlePlayerStateChange(state) {
    if (state === window.YT.PlayerState.PLAYING) {
      this.hidePlayerError();
      this.setPlayingState(true);
      this.updateTotalDuration();
      this.startProgressTimer();
    } else if (state === window.YT.PlayerState.PAUSED) {
      this.setPlayingState(false);
      this.stopProgressTimer();
      this.updateProgress();
    } else if (state === window.YT.PlayerState.ENDED) {
      this.stopProgressTimer();
      if (this.loopEnabled) {
        this.player.seekTo(0, true);
        this.player.playVideo();
      } else {
        this.setPlayingState(false);
        if (this.progressBar) this.progressBar.value = 0;
        if (this.currentTimeLabel) this.currentTimeLabel.textContent = '0:00';
      }
    } else if (state === window.YT.PlayerState.CUED) {
      this.updateTotalDuration();
    }
  }

  handlePlayerError(code) {
    const message = code === 101 || code === 150
      ? 'Este video no permite reproducirse aquí.'
      : 'No se pudo reproducir este video.';
    this.showPlayerError(message);
    this.setPlayingState(false);
    console.error(`Error del reproductor de YouTube: ${code}`);
  }

  showPlayerError(message) {
    if (!this.errorLabel) return;
    this.errorLabel.textContent = message;
    this.errorLabel.classList.remove('hidden');

    const link = document.createElement('a');
    link.href = 'https://youtu.be/1KmQnyMvJ6s';
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'ml-1 underline';
    link.textContent = 'Abrir en YouTube';
    this.errorLabel.appendChild(link);
  }

  hidePlayerError() {
    if (!this.errorLabel) return;
    this.errorLabel.textContent = '';
    this.errorLabel.classList.add('hidden');
  }

  getDuration() {
    return this.playerReady ? this.player.getDuration() : 0;
  }

  seekBy(seconds) {
    if (!this.playerReady) return;
    const duration = this.getDuration();
    const currentTime = this.player.getCurrentTime();
    this.player.seekTo(Math.max(0, Math.min(duration, currentTime + seconds)), true);
  }

  startProgressTimer() {
    this.stopProgressTimer();
    this.progressTimer = window.setInterval(() => this.updateProgress(), 500);
  }

  stopProgressTimer() {
    if (this.progressTimer !== null) {
      window.clearInterval(this.progressTimer);
      this.progressTimer = null;
    }
  }

  togglePlay() {
    if (!this.playerReady) {
      if (this.pendingPlay) {
        this.pendingPlay = false;
      } else {
        this.play();
      }
      return;
    }

    const state = this.player.getPlayerState();
    if (state === window.YT.PlayerState.PLAYING || state === window.YT.PlayerState.BUFFERING) {
      this.pause();
    } else {
      this.play();
    }
  }

  play() {
    if (!this.playerReady) {
      this.pendingPlay = true;
      return;
    }
    this.pendingPlay = false;
    this.player.playVideo();
  }

  pause() {
    this.pendingPlay = false;
    if (this.playerReady) this.player.pauseVideo();
    this.setPlayingState(false);
  }

  setPlayingState(playing) {
    this.isPlaying = playing;
    if (this.playIcon && this.pauseIcon) {
      this.playIcon.classList.toggle('hidden', playing);
      this.pauseIcon.classList.toggle('hidden', !playing);
    }

    if (this.waveformContainer) {
      this.waveformContainer.classList.toggle('waveform-playing', playing);
    }

    if (this.vinylDisk) {
      this.vinylDisk.classList.toggle('anim-vinyl-spin', playing);
    }
  }

  formatTime(seconds) {
    if (isNaN(seconds) || seconds === null) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  }

  updateProgress() {
    const duration = this.getDuration();
    if (!duration || !this.playerReady) return;
    const currentTime = this.player.getCurrentTime();
    const progressPercent = (currentTime / duration) * 100;
    if (this.progressBar) {
      this.progressBar.value = progressPercent;
    }
    if (this.currentTimeLabel) {
      this.currentTimeLabel.textContent = this.formatTime(currentTime);
    }
  }

  updateTotalDuration() {
    const duration = this.getDuration();
    if (!duration) return;
    if (this.totalDurationLabel) {
      this.totalDurationLabel.textContent = this.formatTime(duration);
    }
  }
}

let reproductorGraduacionInstance = null;
document.addEventListener('DOMContentLoaded', () => {
  reproductorGraduacionInstance = new ReproductorGraduacion();
  window.reproductorGraduacion = reproductorGraduacionInstance;
});
