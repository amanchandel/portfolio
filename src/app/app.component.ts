import { Component, AfterViewInit } from '@angular/core';
import { HeroComponent } from './hero/hero.component';
import { SocialsComponent } from './socials/socials.component';
import { JourneysComponent } from './journeys/journeys.component';
import { BeyondTwelveComponent } from './beyond-twelve/beyond-twelve.component';
import { GroupTripComponent } from './group-trip/group-trip.component';
import { CameraRollComponent } from './camera-roll/camera-roll.component';
import { AboutComponent } from './about/about.component';
import { FooterComponent } from './footer/footer.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeroComponent, SocialsComponent, JourneysComponent, BeyondTwelveComponent, GroupTripComponent, CameraRollComponent, AboutComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements AfterViewInit {
  ngAfterViewInit(): void {
    document.documentElement.classList.add('js');
    this.initInteractions();
    this.revealFailsafe();
  }

  private revealFailsafe(): void {
    const check = (instant = false) => {
      const limit = window.innerHeight * 1.15;
      document.querySelectorAll('.reveal:not(.in)').forEach(el => {
        if (el.getBoundingClientRect().top < limit) {
          if (instant) el.classList.add('instant');
          el.classList.add('in');
        }
      });
    };
    const revealAll = () => document.querySelectorAll('.reveal').forEach(el => {
      el.classList.add('instant'); el.classList.add('in');
    });
    window.addEventListener('scroll', () => check(false), { passive: true });
    window.addEventListener('resize', () => check(true));
    window.addEventListener('beforeprint', revealAll);
    setTimeout(revealAll, 1500);
    check();
  }

  private initInteractions(): void {
/* ================================================================
     ★ SOCIAL LINKS — YAHAN LINKS ADD / CHANGE KARO ★
     Naya link add karna hai to list mein ek nayi line jod do:
       { icon:"instagram", name:"Instagram", value:"10K", url:"https://..." }
     url khaali ("") chhoda to tile "Add link" dikhayega.
     ================================================================ */
  var SOCIAL_LINKS = [
    { icon:"instagram", name:"Instagram", value:"10K",     url:"https://www.instagram.com/solobagpacker__/" },
    { icon:"youtube",   name:"YouTube",   value:"Subscribe", url:"https://www.youtube.com/@solobagpacker" },
    { icon:"facebook",  name:"Facebook",  value:"Follow",  url:"https://www.facebook.com/solobagpacker__/" },
    { icon:"linkedin",  name:"LinkedIn",  value:"Connect",  url:"https://www.linkedin.com/in/amandeep-chandel/" }
  ];

  /* ==================== links khatam ==================== */

  var ICONS = {
    instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.15" fill="currentColor" stroke="none"/></svg>',
    youtube:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.5 7.2a2.8 2.8 0 0 0-2-2C18.9 4.8 12 4.8 12 4.8s-6.9 0-8.5.4a2.8 2.8 0 0 0-2 2A29 29 0 0 0 1.2 12a29 29 0 0 0 .3 4.8 2.8 2.8 0 0 0 2 2c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4a2.8 2.8 0 0 0 2-2 29 29 0 0 0 .3-4.8 29 29 0 0 0-.3-4.8ZM9.8 15.5v-7l6 3.5-6 3.5Z"/></svg>',
    facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8.5V6.8c0-.8.5-1 1-1h2.5V2.5H14c-2.5 0-3.5 1.9-3.5 4v2H8v3.5h2.5v9.5H14V12h2.6l.4-3.5H14Z"/></svg>',
    linkedin:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.98 3.5a2.49 2.49 0 1 1 0 4.98 2.49 2.49 0 0 1 0-4.98ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.1 1.4-2.1 2.9V21h-4V9Z"/></svg>'
  };

  var toast = document.getElementById("toast"), toastTimer;
  function showToast(msg){
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function(){ toast.classList.remove("show"); }, 3000);
  }

  function makeLink(item, className, innerHTML){
    var el;
    if(item.url){
      el = document.createElement("a");
      el.href = item.url;
      el.target = "_blank";
      el.rel = "noopener noreferrer";
    } else {
      el = document.createElement("button");
      el.type = "button";
      el.addEventListener("click", function(){
        showToast("Ye link abhi add nahi hua — link bhej do, yahin lag jayega");
      });
    }
    el.className = className + (item.url ? "" : " empty");
    el.innerHTML = innerHTML;
    return el;
  }

  var tiles = document.getElementById("socialTiles");
  SOCIAL_LINKS.forEach(function(item, i){
    var value = item.url ? (item.value || "Follow") : "Add link";
    var el = makeLink(item, "tile",
      '<span class="ic ic-' + item.icon + '">' + ICONS[item.icon] + "</span><b>" + value + "</b><span>" + item.name + "</span>");
    el.style.animationDelay = (0.15 + i * 0.09) + "s";
    tiles.appendChild(el);
  });


  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* prayer flag: entrance on load, replay when scrolling back to top */
  var prayerFlag = document.getElementById("prayerFlag");
  if(prayerFlag && !reduced){
    var playFlag = function(){
      prayerFlag.classList.remove("play");
      void prayerFlag.offsetWidth;
      prayerFlag.classList.add("play");
    };
    playFlag();
    if("IntersectionObserver" in window){
      var flagSeen = false;
      new IntersectionObserver(function(entries){
        entries.forEach(function(e){
          if(e.isIntersecting && !flagSeen){ flagSeen = true; }
          else if(e.isIntersecting && flagSeen){ playFlag(); }
          else if(!e.isIntersecting){ flagSeen = true; }
        });
      }, {threshold:0.35}).observe(prayerFlag);
    }
  }

  /* hero stat counters */
  document.querySelectorAll<HTMLElement>("[data-count]").forEach(function(el){
    var target = parseInt(el.getAttribute("data-count") || "0", 10);
    if(reduced){ el.textContent = String(target); return; }
    el.textContent = '0';
    var start: number | null = null;
    setTimeout(function(){
      function step(ts: number){
        if(!start) start = ts;
        var p = Math.min((ts - start) / 1400, 1);
        el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if(p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }, 500);
  });

  /* hero mouse parallax (desktop, fine pointers only) */
  var hero = document.querySelector(".hero");
  var layers = Array.prototype.slice.call(document.querySelectorAll(".hero-visual [data-depth]"));
  if(hero && !reduced && window.matchMedia("(pointer:fine)").matches){
    hero.addEventListener("mousemove", function(e: MouseEvent){
      var r = hero.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5;
      var y = (e.clientY - r.top) / r.height - 0.5;
      layers.forEach(function(el){
        var d = parseFloat(el.getAttribute("data-depth") || "0");
        el.style.transform = "translate(" + (x * d).toFixed(1) + "px," + (y * d).toFixed(1) + "px)";
      });
    });
    hero.addEventListener("mouseleave", function(){
      layers.forEach(function(el){ el.style.transform = ""; });
    });
  }

  /* reveal on scroll — failsafes so below-fold content never stays blank:
     IntersectionObserver + scroll/resize position check + timeout reveal-all,
     plus reduced-motion / no-IO / print fallbacks. */
  var revealEls = document.querySelectorAll<HTMLElement>(".reveal");
  function revealAll(){ revealEls.forEach(function(el){ el.classList.add("in"); }); }
  function revealAllInstant(){
    revealEls.forEach(function(el){ el.classList.add("instant"); el.classList.add("in"); });
  }
  function checkReveals(instant){
    var limit = window.innerHeight * 1.15;
    revealEls.forEach(function(el){
      if(!el.classList.contains("in") && el.getBoundingClientRect().top < limit){
        if(instant) el.classList.add("instant");
        el.classList.add("in");
      }
    });
  }
  if(reduced || !("IntersectionObserver" in window)){
    revealAll();
  } else {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, {threshold:0.01, rootMargin:"0px 0px 14% 0px"});
    revealEls.forEach(function(el){ io.observe(el); });
    window.addEventListener("scroll", function(){ checkReveals(false); }, {passive:true});
    window.addEventListener("resize", function(){ checkReveals(true); });
    window.addEventListener("orientationchange", function(){ checkReveals(true); });
    window.addEventListener("load", function(){ checkReveals(false); });
    checkReveals(false);
    /* ultimate failsafe: even if IO/scroll never fire, nothing stays blank */
    setTimeout(revealAllInstant, 1500);
  }
  window.addEventListener("beforeprint", revealAllInstant);

  /* My Journeys cards: gentle 3D tilt following the cursor (desktop only) */
  if(!reduced && window.matchMedia("(pointer:fine)").matches){
    document.querySelectorAll<HTMLElement>(".place").forEach(function(card){
      card.addEventListener("mousemove", function(e: MouseEvent){
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "translateY(-6px) perspective(800px) rotateY(" + (x * 6).toFixed(2) + "deg) rotateX(" + (-y * 6).toFixed(2) + "deg)";
      });
      card.addEventListener("mouseleave", function(){ card.style.transform = ""; });
    });
  }

  /* about statement: words light up as you scroll (Apple-style) */
  var statement = document.getElementById("statement");
  var words = statement.textContent.trim().split(/\s+/);
  statement.innerHTML = words.map(function(w){
    return '<span class="w">' + w + "</span>";
  }).join(" ");
  var wordEls = statement.querySelectorAll(".w");
  /* contrast failsafe: full contrast shortly after load even if no scroll
     event ever fires (e.g. full-page capture), matching the reveal failsafe */
  setTimeout(function(){
    statement.classList.add("all-lit");
    wordEls.forEach(function(el){ el.classList.add("lit"); });
  }, 1400);

  /* parallax journey images + progress bar + word lighting, one rAF loop */
  var parallaxImgs = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var progress = document.getElementById("progress");
  var ticking = false;

  function onScroll(){
    var vh = window.innerHeight;

    var doc = document.documentElement;
    var max = doc.scrollHeight - vh;
    progress.style.width = (max > 0 ? (window.scrollY / max) * 100 : 0) + "%";

    if(!reduced){
      parallaxImgs.forEach(function(img){
        var r = img.parentElement.getBoundingClientRect();
        if(r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh; /* -0.5 .. 0.5 */
        img.style.transform = "translateY(" + (p * -7.5).toFixed(2) + "%)";
      });

      var sr = statement.getBoundingClientRect();
      var sp = (vh * 0.95 - sr.top) / (sr.height + vh * 0.15);
      sp = Math.max(0, Math.min(1, sp));
      /* failsafe: once the statement is fully in view (or its top passes
         mid-viewport, e.g. full-page capture), every word is full contrast */
      if(sr.bottom <= vh || sr.top < vh * 0.5) sp = 1;
      var lit = Math.round(sp * wordEls.length);
      wordEls.forEach(function(el, i){
        el.classList.toggle("lit", i < lit);
      });
      if(sp >= 1) statement.classList.add("all-lit");
    }
    ticking = false;
  }
  function requestTick(){
    if(!ticking){ ticking = true; requestAnimationFrame(onScroll); }
  }
  window.addEventListener("scroll", requestTick, {passive:true});
  window.addEventListener("resize", requestTick);
  onScroll();

  }
}
