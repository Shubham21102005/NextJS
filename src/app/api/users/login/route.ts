import {connect} from '@/dbConfig/dbConfig';
import User from '@/models/userModel';
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken'
connect();

export async function POST(request:NextRequest) {
    try {
        const reqBody= await request.json();
        console.log(reqBody);
        const {email, password}=  reqBody;
        if(!email || !password){
            return NextResponse.json({message: 'Please fill all the fields'}, {status: 400})
        }
        const existingUser= await User.findOne({email});
        if(!existingUser){
            console.log('!existingUser');
            return NextResponse.json({message: 'User does not exist'}, {status: 400});
        }else{
            console.log('existingUser');
        }

        const isPasswordCorrect= await bcrypt.compare(password, existingUser.password);
        if(!isPasswordCorrect){
            return NextResponse.json({message: 'Invalid credentials'}, {status: 400});
        }

        const tokenData= {
            id: existingUser._id,
            email: existingUser.email,
            name: existingUser.name
        }

        const token= jwt.sign(tokenData, process.env.TOKEN_DATA!, {expiresIn: '2h'});
        
        const response= NextResponse.json({message: 'User logged in successfully',}, {status: 200});
        response.cookies.set('token', token, {httpOnly: true, maxAge: 2*60*60});
        return response;


    } catch (error: any) {
        return NextResponse.json({message: (error as Error).message}, {status: 500})
    }
}