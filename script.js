const randomcolor=function(){
    const hex="0123456789ABCDEF"
    let color="#"
    for(i=0;i<6;i++){
        color+=hex[Math.floor(Math.random()*16)]
    }
    return color;
}
let intervalid;
const startchangingcolor=function(){
    if(!intervalid){
    intervalid=setInterval(changebgcolor,1000)
    }
}
const stopchangingcolor=function(){
    clearTimeout(intervalid)
    intervalid=null;
}
function changebgcolor(){
    document.body.style.backgroundColor=randomcolor()
}

document.querySelector('#start').addEventListener("click",startchangingcolor);
document.querySelector('#stop').addEventListener("click",stopchangingcolor);