
import e from 'express';
import { connect } from 'mongoose';
import { DB_URL_LOCAL } from '../../config/config.service.js';

async function dbTestConnection (){
    try {
        connect(DB_URL_LOCAL)
  console.log('Connected!')
    } catch (error) {
        console.log("connection error ",error);
        
    }
}

export default dbTestConnection