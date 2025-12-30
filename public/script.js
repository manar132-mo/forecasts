let form = document.getElementById("form1")
let address = document.getElementById("address")
let error = document.getElementById("error")
let forecast = document.getElementById("forecast")

let locationDisply = document.getElementById("location")

form.addEventListener("submit", (e)=>{
    e.preventDefault()
    weatherfunction()
    console.log(address.value)
})

let weatherfunction = async ()=>{
    try{
        const Address= address.value
        const res =await fetch("http://localhost:3000/weather?address="+Address)
        const data = await res.json()
        console.log(data)

        if(data.error){
            error.innerText = data.error
            locationDisply.innerText =""
            forecast.innerText = ""
            console.log("error")
        }else{
            locationDisply.innerText = data.locaion
            forecast.innerText = data.forecast
            error.innerText =""
          console.log("Forecast received:", data.forecast);
        }

    }
    catch(e){
        console.log(e)
    }

}