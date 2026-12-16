if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
 const observer = new IntersectionObserver(entries => {
  for (const entry of entries) if (entry.isIntersecting) {
   entry.target.animate([{opacity:0,transform:'translateY(32px)'},{opacity:1,transform:'translateY(0)'}],{duration:750,easing:'cubic-bezier(.2,.8,.2,1)'})
   observer.unobserve(entry.target)
  }
 },{rootMargin:'0px 0px -5%'})
 document.querySelectorAll('section:not(:first-child)>div').forEach(group=>observer.observe(group))
}
