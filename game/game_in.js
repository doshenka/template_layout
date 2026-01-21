let flag = true;

function viewDiv(){
    if(flag){
        document.getElementById("info").style.display = "none";
        document.getElementById("frend").style.display = "flex";
        flag = false;    
    }
    else{
        document.getElementById("frend").style.display = "none";
        document.getElementById("info").style.display = "flex";
        flag = true;
    }
};

function getPlayers(){
    document.getElementById("players").style.display = "none";
    document.getElementById("carts").style.display = "flex";
}