const request = require("request")
const forecast = (longitude,latitude , callback)=>{
    const url ="https://api.weatherapi.com/v1/current.json?key=1c73654d39a8422298e162136250512&q="+longitude+","+latitude

    request( {url, json:true} ,(error, response)=>{
        if(error){
            callback("ERROR HAS OCCURED" , undefined)
        }else if (response.body.error){
            callback(response.body.error.message,undefined)
        }else{
            callback(undefined,response.body.location.name + 
            ' It is ' + response.body.current.condition.text + ' and temp is ' + response.body.current.temp_c)
        }

    } )
}

module.exports = forecast;
