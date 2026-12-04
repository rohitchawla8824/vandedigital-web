import 'dotenv/config';
import express from 'express';
import mongoose from 'mongoose';
import {rateLimit} from 'express-rate-limit';
import {appendFile,mkdir} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const app=express();
app.disable('x-powered-by');
app.use(express.json({limit:'16kb'}));
const production=process.env.NODE_ENV==='production';
// Render terminates HTTPS at its reverse proxy.
if(process.env.RENDER==='true') app.set('trust proxy',1);
const mongoUri=process.env.MONGODB_URI?.trim();
if(mongoUri){
  if(/<[^>]+>/.test(mongoUri)){
    console.error('MONGODB_URI contains placeholder values. Replace them with your MongoDB Atlas credentials and cluster hostname.');
    process.exit(1);
  }
  await mongoose.connect(mongoUri);
  console.log('MongoDB connected');
}
else if(production){console.error('MONGODB_URI is required in production.');process.exit(1);}
else console.log('Development mode: enquiries saved to private server/data/enquiries.jsonl');
const Enquiry=mongoose.model('Enquiry',new mongoose.Schema({name:{type:String,required:true,maxlength:100},email:{type:String,required:true,maxlength:160},phone:{type:String,required:true,maxlength:25},interest:{type:String,required:true,maxlength:180},message:{type:String,required:true,maxlength:2000},consent:{type:Boolean,required:true}},{timestamps:true}));
app.get('/api/health',(_req,res)=>{const ready=!mongoUri||mongoose.connection.readyState===1;res.status(ready?200:503).json({ok:ready,storage:mongoUri?'mongodb':'local-development'});});
app.post('/api/enquiries',rateLimit({windowMs:15*60*1000,limit:10,standardHeaders:true,legacyHeaders:false}),async(req,res)=>{try{const {name,email,phone,interest,message,consent}=req.body??{};const values=[name,email,phone,interest,message];const limits=[100,160,25,180,2000];if(values.some((v,i)=>typeof v!=='string'||!v.trim()||v.trim().length>limits[i])||!/^\S+@\S+\.\S+$/.test(email)||!/^\+?[\d ()-]{7,25}$/.test(phone)||consent!=='yes')return res.status(400).json({error:'Invalid enquiry details.'});const doc={name:name.trim(),email:email.trim(),phone:phone.trim(),interest:interest.trim(),message:message.trim(),consent:true};if(mongoUri)await Enquiry.create(doc);else{const dir=path.join(root,'server','data');await mkdir(dir,{recursive:true});await appendFile(path.join(dir,'enquiries.jsonl'),JSON.stringify({...doc,createdAt:new Date().toISOString()})+'\n',{mode:0o600});}return res.status(201).json({ok:true});}catch(e){console.error('Enquiry save failed',e.name);return res.status(500).json({error:'Could not save enquiry.'});}});
app.use('/api',(_req,res)=>res.status(404).json({error:'Not found'}));
const dist=path.join(root,'dist');if(existsSync(dist)){app.use(express.static(dist));app.get('*',(_req,res)=>res.sendFile(path.join(dist,'index.html')));}
app.listen(Number(process.env.PORT)||5000,'0.0.0.0',()=>console.log('Vande Digital server running'));
