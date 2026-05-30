console.log("hello welcome my spotify");
let songIndex=0;
let audioElement= new Audio('songs/1.mp3');
let Masterplay= document.getElementById('Masterplay');
let myprogressbar= document.getElementById('myprogressbar');
let gif= document.getElementById('gif');
let songItems= Array.from(document.getElementsByClassName('songItem'));
let mastersong= document.getElementById('mastersong');


let songs=[
    {songName : "jjnsdnds", filepath : "songs/1.mp3", coverpath: "cover/1.jpg" },
    {songName : "jjnsdnds", filepath : "songs/2.mp3", coverpath: "cover/2.jpg" },
    {songName : "jjnsdnds", filepath : "songs/3.mp3", coverpath: "cover/3.jpg" },
    {songName : "jjnsdnds", filepath : "songs/4.mp3", coverpath: "cover/4.jpg" },
    {songName : "jjnsdnds", filepath : "songs/5.mp3", coverpath: "cover/5.jpg" },
]
songItems.forEach((element,i)=>{
    console.log(element,i);
    element.getElementsByTagName("img")[0].src=songs[i].coverpath;
    element.getElementsByClassName("songname")[0].innerText=songs[i].songName;


})

Masterplay.addEventListener('click',()=>{
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
         Masterplay.classList.remove('fa-play');
          Masterplay.classList.add('fa-pause');
          gif.style.opacity=1;
    }
    else{
         audioElement.pause();
         Masterplay.classList.add('fa-play');
          Masterplay.classList.remove('fa-pause');
          gif.style.opacity=0;
    }
   

})


audioElement.addEventListener('timeupdate',()=>{
    // console.log('timeupdate');
      progres =parseInt((audioElement.currentTime/audioElement.duration)*100);
    //   console.log(progres);
      progressbar.value=progres;
})

progressbar.addEventListener('change',()=>{
    audioElement.currentTime=progressbar.value*audioElement.duration/100;
})
  
   
const makeAllPlays=()=>{
    Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
    element.classList.remove('fa-pause');
    element.classList.add('fa-play');
})
        
}
Array.from(document.getElementsByClassName('songitemplay')).forEach((element)=>{
    element.addEventListener('click',(e)=>{
        // console.log(e.target)
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play');
        e.target.classList.add('fa-pause')
    
         audioElement.src=`songs/${songIndex+1}.mp3`;
         mastersong.innerText=songs[songIndex].songName;
         audioElement.currentTime=0;
        audioElement.play();
        gif.style.opacity=1;
        Masterplay.classList.remove('fa-play');
        Masterplay.classList.add('fa-pause');
    })
})
document.getElementById('next').addEventListener('click',()=>{
 if(songIndex>5){
    songIndex=0;
 }
 else{
    songIndex+=1;
 }
  audioElement.src=`songs/${songIndex+1}.mp3`;
         audioElement.currentTime=0;
          mastersong.innerText=songs[songIndex].songName;
        audioElement.play();
        Masterplay.classList.remove('fa-play');
        Masterplay.classList.add('fa-pause');

})
document.getElementById('previous').addEventListener('click',()=>{
 if(songIndex<=0){
    songIndex=0;
 }
 else{
    songIndex-=1;
 }
  audioElement.src=`songs/${songIndex+1}.mp3`;
         audioElement.currentTime=0;
         mastersong.innerText=songs[songIndex].songName;
        audioElement.play();
        Masterplay.classList.remove('fa-play');
        Masterplay.classList.add('fa-pause');

})