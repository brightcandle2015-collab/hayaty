
const contEls = document.querySelectorAll('.cont');
const lineEls = document.querySelectorAll('.line');
  

window.addEventListener('scroll', ()=>{
  lineEls.forEach((el,i)=>{
    if(el.getBoundingClientRect().y < window.innerHeight/3){
      el.classList.add('weam');
      contEls[i].classList.add('active')
  
    }
    else{el.classList.remove('weam'); contEls[i].classList.remove('active')}

  })
  
})