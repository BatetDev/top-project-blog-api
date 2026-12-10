import passport from 'passport';
import { Strategy as JwtStrategy, ExtractJwt } from 'passport-jwt';
import prisma from '../lib/prisma.js';

// Configuration options for the JWT Strategy
const options = {
  // 1. Where to look for the token: in the 'Authorization: Bearer <token>' header
  jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
  // 2. The secret key used to verify the token's cryptographic signature
  secretOrKey: process.env.JWT_SECRET,
};

// Define the verification logic
passport.use(
  new JwtStrategy(options, async (jwtPayload, done) => {
    try {
      // jwtPayload is the decoded object we stored in the token when signing it
      const user = await prisma.user.findUnique({
        where: { id: jwtPayload.id },
      });

      if (user) {
        // Token is valid and user exists in the database!
        return done(null, user);
      } else {
        // Token is valid, but the user was deleted from the DB
        return done(null, false);
      }
    } catch (error) {
      return done(error, false);
    }
  }),
);

export default passport;
