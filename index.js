// // // console.log('hello world!!');
// // console.log(process.env.USER);
// // console.log(process.platform);


// // const { EventEmitter} = require('events');
// // const eventEmitter = new EventEmitter();

// // eventEmitter.on('lunch', ()=>{
// //     console.log('yum :3')
// // })

// // eventEmitter.emit('lunch');
// // eventEmitter.emit('lunch');


// // const { readFile, readFileSync } = require('fs');

// // const txt = readFileSync('./hello.txt', 'utf8', (err, txt)=> {
// //     console.log(txt);
// // });
// // console.log(txt);
// // readFile('./hello.txt', 'utf8', (err, txt)=> {
// //     console.log(txt);
// // });
// // console.log('do this asap');


// const {readFile} = require('fs').promises;

// async function hello() {
//     const file = await readFile('./hello.txt', 'utf8');
// }


// const myModule = require('./my-module');

// console.log(myModule);
const { readFile } = require('fs').promises;
const express = require('express')
const app = express();


app.get('/', async (request, response) =>{
    // readFile('./home.html', 'utf8', (err, html) => {

    //     if (err) {
    //         response.status(500).send('sorry, out of order');
    //     }
    //     response.send(html);
    // })
    try {
        response.send( await readFile('./home.html', 'utf8') );
    } catch (err) {
        response.status(500).send('sorry, out of order');
    }
});


app.listen(process.env.PORT || 3000, () => console.log(`App available on http://localhost:3000`))

// const { readFile } = require('fs').promises;
// const express = require('express');
// const app = express();

// app.get('/', async (request, response) => {
//     try {
//         response.send(await readFile('./home.html', 'utf8'));
//     } catch (err) {
//         response.status(500).send('sorry, out of order');
//     }
// });

// app.listen(process.env.PORT || 3000, () => console.log(`App available on http://localhost:3000`));