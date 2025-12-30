const express = require("express")
const app = express()
const hbs = require('hbs');
const path = require("path")
const port = process.env.PORT || 3000

// إعداد المسارات
const publicDirectory = path.join(__dirname, "../public")
const viewsPath = path.join(__dirname, "../views")

// إعداد المحرك والمجلدات
app.set('view engine', 'hbs');
app.set("views", viewsPath)
app.use(express.static(publicDirectory))

const request = require("request")

  const geocode = require("./tools/geocode")
  const forecast = require("./tools/forcast");


app.get("/", (req, res) => {
    // التعديل هنا: شيلنا .hbs من اسم الملف
    res.render("index", {
        title: "weather app"
    })
})



app.get("/weather", (req, res) => {
    if (!req.query.address) {
        return res.send({
            error: "You must provide an address!"
        });
    }

    // استخدمنا {} = لتجنب الانهيار إذا كان العنوان غير صحيح
    geocode(req.query.address, (error, { latitude, longitude, location } = {}) => {
        if (error) {
            return res.send({ error }); // إرسال الخطأ بتنسيق JSON
        }

        forecast(latitude, longitude, (error, forecastData) => {
            if (error) {
                return res.send({ error });
            }

            // إرسال البيانات النهائية للمتصفح
            res.send({
                forecast: forecastData,
                location: location,
                address: req.query.address
            });
            
            console.log("Everything is ok!");
        });
    });``
});


app.listen(port , ()=>{
    console.log(" you done great job")
})







