// random quoutes
let a=[
'The only way to do great work is to love what you do.', 'In the middle of difficulty lies opportunity.', 'It is never too late to be what you might have been.', 'Turn your wounds into wisdom.', 'Everything you can imagine is real.', 'Do what you can, with what you have, where you are.', 'Happiness depends upon ourselves.', 'Whatever you are, be a good one.', 'Simplicity is the ultimate sophistication.', 'Act as if what you do makes a difference. It does.', 'Never regret anything that made you smile.', 'We are what we repeatedly do. Excellence, then, is not an act, but a habit.', 'What we think, we become.', 'If you tell the truth, you dont have to remember anything.', 'Well done is better than well said.', 'The best way out is always through.', 'Not all those who wander are lost.', 'May you live every day of your life.', 'A room without books is like a body without a soul.', 'You miss 100% of the shots you dont take.'    
]



let btn=document.querySelector("button")
let heading=document.querySelector("h1")
btn.addEventListener("click",()=>{
    const idx=Math.floor(Math.random()*20)
    heading.innerHTML=a[idx]
    

})