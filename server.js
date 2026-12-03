import express from 'express' 
import dotenv from 'dotenv' 
import cors from  'cors'
import nodemailer from 'nodemailer'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'


// use dotenv
dotenv.config()

const projectDirectory = dirname(fileURLToPath(import.meta.url))



// middleware
// express.use()


// step 1 - create a server instance using express 

const server = express() 


// use cors to whitelist your IP address 


server.use(cors(
    {
    origin: ['http://localhost:3000/', 'http://localhost:3000/']
}))

// use json middleware
server.use(express.json())





const portNumber = Number(process.env.PORTNUMBER) || 3000

// GET response

server.get('/', function(req, res){
   res.sendFile(join(projectDirectory, 'index.html'))
})

server.get('/registration-form.js', function(req, res){
   res.sendFile(join(projectDirectory, 'registration-form.js'))
})

server.get('/info', function(req, res){
    res.json({'info': 'infomation board!'})
})






// create a post route to accept form messages from the frontend
server.post('/send-message', function(req, res){
    const registerationmessage = req.body
    res.json({message: 'message sent!'})

    console.log(registerationmessage)

})

const nodemailertransporter = nodemailer.createTransport({
    service: 'gmail',
    auth:{
        user: process.env.EMAIL_ADDRESS,
        pass: process.env.GOOGLE_KEY
    }
})

server.post('/send-mail', async function(req, res){
  try{
    const formfill = req.body || {}
    const { fullName, phone, email, service, message } = formfill
    const requiredFields = [phone, email, service, message]
    const name = typeof fullName === 'string' ? fullName.trim() : ''

    if (
      (fullName !== undefined && typeof fullName !== 'string') ||
      requiredFields.some((value) => typeof value !== 'string' || !value.trim()) ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      message.trim().length < 10
    ) {
        return res.status(400).json({message: 'Please provide a valid email, phone number, service, and a message of at least 10 characters.'})
    }

    const mailoptions = {
        from: process.env.EMAIL_ADDRESS,
        to: process.env.EMAIL_ADDRESS,
        replyTo: email.trim(),
        subject: `New inquiry${name ? ` from ${name}` : ''}`,
        text: [
          `Name: ${name || 'Not provided'}`,
          `Phone: ${phone.trim()}`,
          `Email: ${email.trim()}`,
          `Service: ${service.trim()}`,
          '',
          'Message:',
          message.trim()
        ].join('\n')
    }
    
    await nodemailertransporter.sendMail(mailoptions)
    return res.status(200).json({message: 'Message sent successfully!'})


  }catch(error){
    console.log(error)
    return res.status(500).json({message: 'Unable to send your message right now. Please try again later.'})

  }
})

// listen to the created server 
server.listen(portNumber, function(){
    console.log(`Server running on port ${portNumber}`)
})