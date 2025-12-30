const API_KEY="45c0a65cb7ee0508d9f6f7e508e63795";
const city="hyderabad";
const encodedcity=encodeURIComponent(city);
const url=`https://api.openweathermap.org/data/2.5/weather?q=${encodedcity}&appid=${API_KEY}&units=metric`;
console.log("request url:",url);
fetch(url)
    .then(res => {
        if(!res.ok) {
            throw new Error(`HTTP Error : ${res.status}`);
        }       
        return res.json();
    })    .then(data => {
        console.log(data);
    })
    .catch(err => {
        console.error("fetch failed:",err.message);
    });
