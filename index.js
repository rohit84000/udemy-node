const fs = require('fs')
const superagent = require('superagent')

fs.readFile('dog.txt', (err, data)=>{
    console.log(`Breed: ${data}`);

    // 1- Use Callback function:
    // superagent.get(`https://dog.ceo/api/breed/${data}/images/random`, (err, res)=>{
    //     if(err){
    //         return console.log(err.message);   
    //     }
    //     console.log(res.body.message);
    //     fs.writeFile('dog-img.txt', res.body.message, (err)=>{
    //         if(err){
    //             return console.log( "error: "+ err.message); 
    //         }
    //         console.log("Image linked save in the File");
            
    //     })
        
    // })

    // 2- use Promises:

    superagent.get(`https://dog.ceo/api/breed/${data}/images/random`).then((res)=>{
            console.log(res.body.message);

        fs.writeFile('dog-img.txt', res.body.message, (err, res)=>{
            if (err) {
                return console.log(err.message);   
            }
            return console.log("Genrated Liked successfully stored!");
            
        })
            
    }).catch(err=>{
        console.log("Error: " + err.message);
        
    })
})


