async function getWeatherByLocation(lat, lon) {
    const city = document.getElementById("citySelect")?.value;
    const apiKey = "81c9e78421183c65ddf5831f74c5b711";

    let url = "";
    if (lat && lon) {
        url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`;
    } else if (city) {
        url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric`;
    } else {
        url = `https://api.openweathermap.org/data/2.5/forecast?q=Cairo&appid=${apiKey}&units=metric`;
    }

    const res = await fetch(url);
    const data = await res.json();

    document.getElementById("city").innerText = "City: " + data.city.name;

    // الإندكسات بتاعة كل يوم
    const daysIndex = [0, 8, 16, 24, 32];

    daysIndex.forEach((i, dayNumber) => {
        const day = data.list[i];
        if (!day) return;

        const date = new Date(day.dt * 1000);
        const dayName = date.toLocaleDateString("ar-EG", { weekday: "long" });
        const icon = day.weather[0].icon;

        document.getElementById(`day${dayNumber + 1}-name`).innerText = dayName;
        document.getElementById(`day${dayNumber + 1}-temp`).innerText = day.main.temp + " °C";
        document.getElementById(`day${dayNumber + 1}-max`).innerText = day.main.temp_max + " °C";
        document.getElementById(`day${dayNumber + 1}-min`).innerText = day.main.temp_min + " °C";
        document.getElementById(`day${dayNumber + 1}-condition`).innerText = day.weather[0].main;
        document.getElementById(`day${dayNumber + 1}-icon`).src =
            `https://openweathermap.org/img/wn/${icon}@2x.png`;
    });
}


// استدعاء الدالة باستخدام الموقع التلقائي
navigator.geolocation.getCurrentPosition(
    (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        getWeatherByLocation(lat, lon);
    },
    (error) => {
        console.log("المستخدم رفض مشاركة الموقع أو حصل خطأ:", error);
        // استدعاء الدالة بدون lat & lon → يستخدم المدينة الافتراضية "Cairo"
        getWeatherByLocation();
    }
);

// فورم لتغيير المدينة بدون إعادة تحميل الصفحة
document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault(); // يمنع إعادة تحميل الصفحة
    getWeatherByLocation(); // يعرض الطقس للمدينة المختارة
});

// تحديث الطقس مباشرة عند اختيار مدينة جديدة
document.getElementById("citySelect").addEventListener("change", () => {
    getWeatherByLocation();
});
