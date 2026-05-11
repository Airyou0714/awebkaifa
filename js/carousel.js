/**
 * 横向轮播：位移、圆点、自动播放、悬停暂停
 */
(function (global) {
  function SiteCarousel(root, options) {
    if (!root) return;
    this.root = root;
    this.viewport = root.querySelector(".site-carousel__viewport");
    this.track = root.querySelector(".site-carousel__track");
    this.slides = root.querySelectorAll(".site-carousel__slide");
    this.btnPrev = root.querySelector(".site-carousel__btn--prev");
    this.btnNext = root.querySelector(".site-carousel__btn--next");
    this.dotsWrap = root.querySelector(".site-carousel__dots");
    this.opts = options || {};
    this.index = 0;
    this.timer = null;
    var self = this;
    this._resizeBound = function () {
      self.update(false);
    };

    if (!this.track || !this.slides.length) return;

    this.intervalMs =
      parseInt(root.getAttribute("data-autoplay"), 10) ||
      this.opts.intervalMs ||
      0;

    this._buildDots();
    this.update(false);
    this._bind();
    if (this.intervalMs > 0) this._play();
  }

  SiteCarousel.prototype._buildDots = function () {
    if (!this.dotsWrap) return;
    this.dotsWrap.innerHTML = "";
    var self = this;
    for (var i = 0; i < this.slides.length; i++) {
      (function (idx) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "site-carousel__dot";
        b.setAttribute("aria-label", "第 " + (idx + 1) + " 张");
        b.addEventListener("click", function () {
          self.go(idx);
        });
        self.dotsWrap.appendChild(b);
      })(i);
    }
    this.dots = this.dotsWrap.querySelectorAll(".site-carousel__dot");
  };

  SiteCarousel.prototype._bind = function () {
    var self = this;
    if (this.btnPrev) {
      this.btnPrev.addEventListener("click", function () {
        self.prev();
      });
    }
    if (this.btnNext) {
      this.btnNext.addEventListener("click", function () {
        self.next();
      });
    }
    this.root.addEventListener("mouseenter", function () {
      self._pause();
    });
    this.root.addEventListener("mouseleave", function () {
      if (self.intervalMs > 0) self._play();
    });
    window.addEventListener("resize", this._resizeBound);
  };

  SiteCarousel.prototype.update = function (useTransition) {
    if (!this.viewport) return;
    var w = this.viewport.offsetWidth;
    var offset = -this.index * w;
    var animate = useTransition !== false;
    this.track.style.transition = animate
      ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
      : "none";
    this.track.style.transform = "translate3d(" + offset + "px,0,0)";

    for (var i = 0; i < this.slides.length; i++) {
      this.slides[i].setAttribute("aria-hidden", i === this.index ? "false" : "true");
    }
    if (this.dots) {
      for (var j = 0; j < this.dots.length; j++) {
        this.dots[j].classList.toggle("is-active", j === this.index);
      }
    }
  };

  SiteCarousel.prototype.go = function (i) {
    var n = this.slides.length;
    this.index = ((i % n) + n) % n;
    this.update(true);
  };

  SiteCarousel.prototype.next = function () {
    this.go(this.index + 1);
  };

  SiteCarousel.prototype.prev = function () {
    this.go(this.index - 1);
  };

  SiteCarousel.prototype._play = function () {
    var self = this;
    this._pause();
    this.timer = setInterval(function () {
      self.next();
    }, this.intervalMs);
  };

  SiteCarousel.prototype._pause = function () {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  };

  SiteCarousel.prototype.destroy = function () {
    this._pause();
    window.removeEventListener("resize", this._resizeBound);
  };

  global.SiteCarousel = SiteCarousel;
})(window);
