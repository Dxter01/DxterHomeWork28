
function Slider(selector, config) {
    this.config = Object.assign({ interval: 3000, showIndicators: true }, config);
    this.sliderContainer = document.querySelector(selector);
    this.images = this.sliderContainer.querySelectorAll('img');
    this.images.forEach((img) => {
        img.draggable = false
    })


this.currentIndex = 0;
this.intervalId = null;
this.isAutoPlaying = true
this.startX = 0;
this.endX = 0;
}
Slider.prototype.restartAutoPlay = function() {
    if (this.isAutoPlaying) {
        clearInterval(this.intervalId)
        this.intervalId = setInterval(this.nextSlide.bind(this), this.config.interval)
    }
}
Slider.prototype.showSlide = function() {
    this.images.forEach((img) => { img.hidden = true })
    this.images[this.currentIndex].hidden = false

    if (this.indicators) {
        this.indicators.forEach((dot) => dot.classList.remove('active'))
        this.indicators[this.currentIndex].classList.add('active')
    }
}

   Slider.prototype.nextSlide = function() {
    
        this.currentIndex++
        if (this.currentIndex === this.images.length) {
            this.currentIndex = 0
        }
        this.showSlide()
        this.restartAutoPlay()
   }

   Slider.prototype.previousSlide = function() {
    
        this.currentIndex--
        
        if (this.currentIndex <0) {
            this.currentIndex = this.images.length - 1
        }
        this.showSlide()
        this.restartAutoPlay()
    }
Slider.prototype.handleKeyboard = function() {
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') {
            this.buttonNext.click()
        }
        if (e.key === 'ArrowLeft') {
            this.buttonPrevious.click()
        }
        if (e.code === 'Space') {
            if (this.isAutoPlaying) {
                e.preventDefault()
                this.stop()
            } else {
                e.preventDefault()
                this.play()
            }
        }
    })
}
Slider.prototype.handleSwipe = function() {
    this.sliderContainer.addEventListener('mousedown',(e) => {
        this.startX = e.clientX
        
    })

    this.sliderContainer.addEventListener('mouseup', (e) => {
        this.endX = e.clientX
        if (this.startX - this.endX > 30) {
            this.buttonNext.click()
        }
        if (this.endX - this.startX > 30) {
            this.buttonPrevious.click()
        }
    })
}
Slider.prototype.handleTouchSwipe = function() {
   this.sliderContainer.addEventListener('touchstart', (e) => {
    this.startX = e.touches[0].clientX
   })

   this.sliderContainer.addEventListener('touchend', (e) => {
    this.endX = e.changedTouches[0].clientX
    if (this.startX - this.endX > 30) {
        e.preventDefault()
        this.buttonNext.click()
    }
    if (this.endX - this.startX > 30) {
        e.preventDefault()
        this.buttonPrevious.click()
    }
   })
}

    Slider.prototype.play = function() {
        this.isAutoPlaying = true
        clearInterval(this.intervalId)
        this.intervalId = setInterval(this.nextSlide.bind(this), this.config.interval)
    }

    Slider.prototype.stop = function() {
        this.isAutoPlaying = false
        clearInterval(this.intervalId)
    }
    Slider.prototype.handleIndicatorClick = function() {
    if (!this.indicators) return
    this.indicators.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            this.currentIndex = index
            this.showSlide()
            this.restartAutoPlay()
        })
    })
}
    
Slider.prototype.createControls = function() {
    this.buttonPrevious = document.createElement('button')
    this.buttonPrevious.id = 'previous'
    this.buttonPrevious.textContent = 'Previous'

    this.buttonNext = document.createElement('button')
    this.buttonNext.id = 'next'
    this.buttonNext.textContent = 'Next'

    this.buttonPlay = document.createElement('button')
    this.buttonPlay.id = 'play'
    this.buttonPlay.textContent = 'Play'

    this.buttonStop = document.createElement('button')
    this.buttonStop.id = 'stop'
    this.buttonStop.textContent = 'Stop'

    

    const controlsContainer = document.createElement('div')
    controlsContainer.classList.add('controls')
    controlsContainer.appendChild(this.buttonPrevious)
    controlsContainer.appendChild(this.buttonNext)
    controlsContainer.appendChild(this.buttonPlay)
    controlsContainer.appendChild(this.buttonStop)

    this.sliderContainer.appendChild(controlsContainer)
}

Slider.prototype.createIndicators = function() {
    if (!this.config.showIndicators) return
    const indicatorsContainer = document.createElement('div')
    indicatorsContainer.classList.add('indicators')

    this.images.forEach(() => {
        const dot = document.createElement('span')
        dot.classList.add('dot')
        indicatorsContainer.appendChild(dot)
    })

    this.sliderContainer.appendChild(indicatorsContainer)
    this.indicators = indicatorsContainer.querySelectorAll('.dot')
}
    


Slider.prototype.init = function() {
    this.createControls()

    this.buttonNext.onclick = this.nextSlide.bind(this)
    this.buttonPrevious.onclick = this.previousSlide.bind(this)
    this.buttonPlay.onclick = this.play.bind(this)
    this.buttonStop.onclick = this.stop.bind(this) 
    
    this.createIndicators()

    this.handleSwipe()
    this.handleTouchSwipe()
    this.handleIndicatorClick()
    this.handleKeyboard()

    this.showSlide()
    this.play()
}
const slider = new Slider('.slider')
slider.init()
