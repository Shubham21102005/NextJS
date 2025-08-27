import {connect} from '@/dbConfig/dbConfig';
import User from '@/models/userModel';
import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';

connect();

export async function POST(request: NextRequest){
    try {
        const reqBody = await request.json();
        const {name, email, password}= reqBody;

        if(!name || !email || !password){
            return NextResponse.json({message: 'Please fill all the fields'}, {status: 400})
        }

        const existingUser = await User.findOne({email});
        if(existingUser){
            return NextResponse.json({message: 'User already exists'}, {status: 400});
        }

        const salt= await bcrypt.genSalt(10);
        const hashedPassword= await bcrypt.hash(password, salt);

        const newUser= new User({
            name, 
            email,
            password: hashedPassword
        })

        const savedUser= await newUser.save();
        return NextResponse.json({message:'user created successfully', user: savedUser}, {status: 201});

    } catch (error: any) {
        return NextResponse.json({message: error.message}, {status: 500})
    }


}

