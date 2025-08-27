import { NextRequest } from "next/server";
import jwt, { JwtPayload } from "jsonwebtoken";

export const getDataFromToken = (request: NextRequest): string => {
  try {
    const token = request.cookies.get("token")?.value;

    if (!token) throw new Error("Token not found");

    // verify token and decode payload
    const decoded = jwt.verify(
      token,
      process.env.TOKEN_DATA as string
    ) as JwtPayload;

    return decoded.id; // return user id stored in token
  } catch (error: any) {
    throw new Error("Invalid token");
  }
};
