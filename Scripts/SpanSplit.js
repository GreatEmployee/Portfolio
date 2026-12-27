$(document).ready(function() {
    const spanSplit = document.querySelectorAll('.spanSplit');
    for(var i=0; i < spanSplit.length; i++){
        var target = spanSplit[i];
        target.innerHTML = target.innerText.replace(/./g, "<span>$&</span>");
        target.innerHTML += "<span id='cursorType'>|</span>";

        const spans = target.querySelectorAll('span');
        for(var s=0; s < spans.length; s++){
            spans[s].style.setProperty('--n',
                1 / (1 + Math.exp(-6*(s - spans.length/2) / spans.length))
            )
        }
    }
});