
// เรียกข้อมูลอากาศจาก API

async function getWeather(){


let lat =
document.getElementById("lat").value;


let lon =
document.getElementById("lon").value;



if(lat=="" || lon==""){

alert("กรุณากรอก Latitude และ Longitude");

return;

}



let url = 
`https://api.open-meteo.com/v1/forecast?
latitude=${lat}
&longitude=${lon}
&current_weather=true`;



try{


let response = await fetch(url);


let data = await response.json();



console.log(data);



showWeather(data);



}

catch(error){

alert("ไม่สามารถเชื่อมต่อ API ได้");

console.log(error);

}



}



// แสดงผลข้อมูล

function showWeather(data){



document.getElementById("temp").innerHTML =
data.current_weather.temperature;



document.getElementById("wind").innerHTML =
data.current_weather.windspeed;



document.getElementById("time").innerHTML =
data.current_weather.time;



document.getElementById("location").innerHTML =
"📍 Latitude : "
+
data.latitude
+
" Longitude : "
+
data.longitude;



}





// ดึงตำแหน่ง GPS ปัจจุบัน

function getLocation(){


if(navigator.geolocation){


navigator.geolocation.getCurrentPosition(

(position)=>{


let lat =
position.coords.latitude;


let lon =
position.coords.longitude;



document.getElementById("lat").value =
lat;


document.getElementById("lon").value =
lon;



getWeather();



}


);



}

else{


alert("Browser ไม่รองรับ GPS");


}



}
