function timeing(){
    const obj = document.getElementById("root");
    const now = new Date();
    const IndianTime= now.toLocaleTimeString();
    obj.innerHTML= IndianTime;
}
setInterval(timeing,1000);