document.addEventListener("click", function(e) {
    let effect = document.createElement("span");
    effect.className = "effect";
    effect.style.left = (e.pageX - 10) + "px";
    effect.style.top = (e.pageY - 10) + "px";
    document.body.appendChild(effect);
    // امسح العنصر بعد الانيميشن
    setTimeout(() => {
    effect.remove();
    }, 600);
});
var flog = document.getElementById("flog")
var blog = document.getElementById("blog")
var fclose = document.getElementById("fclose")
blog.addEventListener("click",function (){
    flog.style.transition = "opacity 2s"
    flog.style.opacity = "1"
    flog.style.display = "block"
})
fclose.addEventListener("click",function (){
    flog.style.transition = "2s"
    flog.style.opacity = "0"
    flog.style.display = "none"
})

