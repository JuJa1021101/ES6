const fetchData = async () => {
    try {
        const response = await fetch('http://t.weather.itboy.net/api/weather/city/101010100');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        console.log(data);
        console.log(data.message);
        console.log(data.cityInfo.city);
        console.log(`${data.cityInfo.city}现在时间是${data.cityInfo.updateTime}`);
        
        
        
    } catch (error) {
        console.error("Fetch failed:", error);
    }
};

// 调用函数
fetchData();

