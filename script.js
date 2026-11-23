const navEl= document.querySelector('.nav');
const headerEl = document.querySelector('.header');



const callback= function(entries){


  const entry = entries[0];

  if(!entry.isIntersecting){navEl.classList.add('nav_top');}

  else{navEl.classList.remove('nav_top');}

}



const options = {
  root: null,
  rootMargin: "-90px",
  threshold: 0,
};

const observer = new IntersectionObserver(callback, options);


observer.observe(headerEl)




window.onscroll= function(){
  if(pageYOffset < 100){
    navEl.style.transform = 'translateY(-1rem)';
    setTimeout(()=>{
       navEl.style.transform = 'translateY(0)';
    },1000)
  }
}