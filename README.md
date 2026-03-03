 Sending Email with OTP (Signup Verification)
 Overview

عند تسجيل مستخدم جديد، يتم إرسال OTP (One-Time Password) إلى البريد الإلكتروني للتحقق من ملكية الحساب قبل تفعيله.

 Workflow
User Signup
     ↓
Generate OTP
     ↓
Save OTP in Database
     ↓
Send Email with OTP
     ↓
User submits OTP
     ↓
Verify Account
 Why OTP Verification?

 التأكد من صحة البريد الإلكتروني

 منع الحسابات الوهمية

 زيادة أمان النظام

 تفعيل الحسابات فقط بعد verification

 Generate OTP Example
function generateOTP() {
  return Math.floor(100000 + Math.random() * 900000);
}

Example output:

483921
 Sending Email (Node.js + Nodemailer)
import nodemailer from "nodemailer";

async function sendEmail(to, otp) {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL,
      pass: process.env.EMAIL_PASS,
    },
  });

  await transporter.sendMail({
    from: "Saraha App",
    to,
    subject: "Verify your account",
    html: `<h2>Your OTP is: ${otp}</h2>`,
  });
}
 Store OTP in Database
{
  email: "user@gmail.com",
  otp: 483921,
  otpExpire: Date.now() + 10 * 60 * 1000
}

OTP صالح لمدة 10 دقائق فقط.

 Verification Logic
if (user.otp !== enteredOtp) {
  throw new Error("Invalid OTP");
}
 Asymmetric Encryption
 Overview

Asymmetric Encryption هو نظام تشفير يستخدم مفتاحين مختلفين بدل مفتاح واحد.

Public Key → للتشفير

Private Key → لفك التشفير

 Concept
Public Key  🔓 → Encrypt data
Private Key 🔐 → Decrypt data

أي شخص يمكنه التشفير باستخدام الـ Public Key، لكن فقط المالك للـ Private Key يستطيع فك التشفير.

 Symmetric vs Asymmetric Encryption
Type	Keys	Example
Symmetric	Key واحد	AES
Asymmetric	مفتاحين	RSA
 Example (RSA Encryption — Node.js)
Encrypt using Public Key
import crypto from "crypto";

const encrypted = crypto.publicEncrypt(
  publicKey,
  Buffer.from("Hello World")
);
Decrypt using Private Key
const decrypted = crypto.privateDecrypt(
  privateKey,
  encrypted
);

console.log(decrypted.toString());

Output:

Hello World
 Real World Usage

Asymmetric Encryption يُستخدم في:

HTTPS / SSL Certificates

Google Authentication

JWT (RS256 Algorithm)

Secure APIs

Digital Signatures

 Advantages

أمان أعلى

مناسب لتبادل البيانات عبر الإنترنت

لا يحتاج مشاركة secret key

 Summary
Email OTP

Generate OTP

Store OTP with expiration

Send via email

Verify before account activation

Asymmetric Encryption

Uses public & private keys

Public key encrypts data

Private key decrypts data

Used in modern authentication systems