const fs = require('fs')
const path = require('path')
const express = require('express')
const app = express()

const p = path.resolve('./users.json')
const parseData = (req, res, next) => {
    let body = ''
    req.on('data', (chunk) => {
        body += chunk
    })
    req.on('end', () => {
        try {
            req.body = JSON.parse(body)
            next()
        } catch(error) {
            res.writeHead(400, {"content-type": "application/json"})
            res.end('{"message":"Invalid JSON"}')
        }
    })
}
////////////////////////////////////////////////////////////1
app.post('/user', parseData, (req, res) => {
    try {
        let newUser = req.body
        let oldUser = JSON.parse(fs.readFileSync(p, {encoding: "utf-8"}))
        let result = oldUser.findIndex((v) => v.email === newUser.email)
        if(result !== -1) {
            res.writeHead(400, {"content-type": "application/json"})
            res.end('{"message":"email already exists"}')
            return
        }
        newUser.id = Date.now()
        oldUser.push(newUser)
        fs.writeFileSync(p, JSON.stringify(oldUser))
        res.writeHead(201, {"content-type": "application/json"})
        res.end('{"message":"User added Successfully"}')
    } catch(error) {
        res.writeHead(500, {"content-type": "application/json"})
        res.end('{"message":"error"}')
    }
})
///////////////////////////////////////////////////////2
app.patch('/user/:id', parseData, (req, res) => {
    try {
        let id=req.params.id
        let newUser=req.body
        let oldUser=JSON.parse(fs.readFileSync(p, {encoding: "utf-8"}))
        let result=oldUser.findIndex((v)=>v.id == id)
        if(result === -1) {
            res.writeHead(404, {"content-type": "application/json"})
            res.end('{"message":"user id not found"}')
            return
        }
        for(let key in newUser) {
            if(key == "name" || key == "age" || key == "email") {
                oldUser[result][key] = newUser[key]
            }
        }
        fs.writeFileSync(p, JSON.stringify(oldUser))
        res.writeHead(200, {"content-type": "application/json"})
        res.end('{"message":"User Updated Successfully"}')
    } catch(error) {
        res.writeHead(500, {"content-type": "application/json"})
        res.end('{"message":"error"}')
    }
})
/////////////////////////////////////////////////3
const deleteUser=(req, res) => {
    try {
        let id=req.params.id || req.body.id
        let user=JSON.parse(fs.readFileSync(p, {encoding: "utf-8"}))
        let result=user.findIndex((v)=>v.id == id)
        if(result === -1) {
            res.writeHead(404, {"content-type": "application/json"})
            res.end('{"message":"user id not found"}')
            return
        }
        user = user.filter((v) => v.id != id)
        fs.writeFileSync(p, JSON.stringify(user))
        res.writeHead(200, {"content-type": "application/json"})
        res.end('{"message":"User Deleted Successfully"}')
    }catch(error){
        res.writeHead(500, {"content-type": "application/json"})
        res.end('{"message":"error"}')
    }
}
app.delete('/user/:id', deleteUser)
app.delete('/user', parseData, deleteUser)
///////////////////////////////////////////////4
app.get('/user/getByName', (req, res) => {
    try {
        let name=req.query.name
        let user=JSON.parse(fs.readFileSync(p, {encoding: "utf-8"}))
        let result=user.filter((v)=> v.name === name)
        if(result.length === 0) {
            res.writeHead(404, {"content-type": "application/json"})
            res.end('{"message":"user not found"}')
            return
        }
        res.writeHead(200, {"content-type": "application/json"})
        res.end(JSON.stringify(result))
    } catch(error) {
        res.writeHead(500, {"content-type": "application/json"})
        res.end('{"message":"error"}')
    }
})
///////////////////////////////////////////////////5
app.get('/user', (req, res) => {
    try {
        let user=JSON.parse(fs.readFileSync(p, {encoding: "utf-8"}))
        res.writeHead(200, {"content-type": "application/json"})
        res.end(JSON.stringify(user))
    }catch(error){
        res.writeHead(500, {"content-type": "application/json"})
        res.end('{"message":"error"}')
    }
})
////////////////////////////////////////6
app.get('/user/filter', (req, res) => {
    try {
        let minAge=Number(req.query.minAge)
        let user=JSON.parse(fs.readFileSync(p, {encoding: "utf-8"}))
        let result = user.filter((v)=>v.age >= minAge)
        res.writeHead(200, {"content-type": "application/json"})
        res.end(JSON.stringify(result))
    }catch(error){
        res.writeHead(500, {"content-type": "application/json"})
        res.end('{"message":"error"}')
    }
})
////////////////////////////////////7
app.get('/user/:id', (req, res) => {
    try {
        let id=req.params.id
        let user=JSON.parse(fs.readFileSync(p, {encoding: "utf-8"}))
        let result=user.find((v) => v.id == id)
        if(!result) {
            res.writeHead(404, {"content-type": "application/json"})
            res.end('{"message":"user id not found"}')
            return
        }
        res.writeHead(200, {"content-type": "application/json"})
        res.end(JSON.stringify(result))
    }catch(error){
        res.writeHead(500, {"content-type": "application/json"})
        res.end('{"message":"error"}')
    }
})

app.listen(3000, () => {
    console.log("Server is Running")
})
