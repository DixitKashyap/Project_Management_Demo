import {Router} from "express";
import {changeCurrentPassword, forgotPasswordRequest, getCurrentUser, login, logoutUser, refreshAccessToken, registerUser, resendEmailVerification, resetForgotPassword, verifyEmail} from "../controllers/auth.controller.js";
import { validate } from "../middlewares/validator.middleware.js";
import { userRegisterValidator,userLoginValidator, userForgotPasswordValidator, userResetForgotPasswordValidator, userChangeCurrentPasswordValidator } from "../validators/index.js";

import {verifiedJWT} from "../middlewares/auth.middleware.js"

const router = Router();


//unsecured routes
router.route('/register').post(userRegisterValidator(),validate,registerUser);

router.route('/login').post(userLoginValidator(),validate,login);

router.route('/verify-email/:verificationToken').get(verifyEmail);

router.route('/refresh-token').post(refreshAccessToken);

router.route('/forgot-password').post(userForgotPasswordValidator(),validate,forgotPasswordRequest);

router.route("/reset-password/:resetToken").post(userResetForgotPasswordValidator(),validate,resetForgotPassword)

//Secure Routes
router.route("/logout").post(verifiedJWT, logoutUser);
router.route('/current-user').post(verifiedJWT,getCurrentUser);
router.route('/change-password').post(verifiedJWT,userChangeCurrentPasswordValidator(),validate,changeCurrentPassword);

router.route("/resent-email-verification").post(verifiedJWT,resendEmailVerification);



export default router;