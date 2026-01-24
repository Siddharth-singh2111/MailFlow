# 📬 MailFlow — Email Automation & Follow-up Platform

MailFlow is a **full-stack email automation platform** that enables users to create email campaigns, send emails via CSV uploads, track email opens using tracking pixels, and automatically send follow-up emails to recipients who do not open the initial email.

The system is intentionally designed to reflect **real-world email marketing platforms** (such as Mailchimp or HubSpot), including realistic constraints around email delivery and tracking.

---

## ✨ Key Features

### 🔐 Authentication
- User registration and login
- JWT-based authentication
- Protected backend APIs and frontend routes

### 📣 Campaign Creation
- Create campaigns with:
  - Campaign name
  - Email subject
  - Sender email
  - HTML email content
- Optional follow-up automation:
  - Delay (in hours)
  - Separate follow-up email HTML

### 📄 CSV-Based Email Sending
- Upload CSV files containing recipient email addresses
- CSV must include a column named `email`
- Emails are sent sequentially to avoid SMTP throttling
- Each sent email is recorded in the database

### 📬 Email Sending
- Emails sent using **Nodemailer with Gmail SMTP**
- Correct sender configuration to avoid spoofing
- HTML emails supported
- Tracking pixel injected automatically per recipient

### 👀 Email Open Tracking
- Each email includes a unique 1×1 tracking pixel
- When images are loaded, the backend records an open event
- Tracking works via a publicly accessible backend URL (e.g., ngrok or deployed backend)

> ⚠️ **Note**  
> Open tracking depends on email client behavior. Some clients block or cache images, which may prevent opens from being recorded. This is expected and mirrors real-world platforms.

### 🔁 Automated Follow-ups
- Background follow-up jobs powered by **BullMQ + Redis**
- If an email is not opened within the configured delay:
  - A follow-up email is sent automatically
  - The database records that a follow-up was sent
- Follow-ups are processed asynchronously via a worker

### 📊 Campaign Analytics
- Live analytics per campaign:
  - Total emails sent
  - Opened count
  - Open rate
  - Follow-ups sent
  - Pending (not opened)
- Frontend polls analytics periodically
- Manual refresh supported

### 🖥️ Frontend Dashboard
- Built with **Next.js (App Router)** and **TypeScript**
- Clean SaaS-style UI:
  - Login & register pages
  - Protected dashboard layout
  - Campaign creation flow
  - Campaign analytics page
- Responsive layout with sidebar and navbar
- Clear UX messaging around open-tracking limitations

---

## 🛠️ Tech Stack

### Backend
- Node.js + Express
- TypeScript
- PostgreSQL
- Prisma ORM
- JWT Authentication
- Nodemailer (Gmail SMTP)
- BullMQ + Redis (background jobs)
- CSV parsing
- ngrok (for local open-tracking development)

### Frontend
- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Axios
- React Hook Form
- Lucide Icons

---

## 📂 Project Structure
mailflow/
├── email-automation-backend/
│ ├── src/
│ │ ├── modules/
│ │ │ ├── auth
│ │ │ ├── campaigns
│ │ │ ├── emails
│ │ │ ├── followups
│ │ │ └── tracking
│ │ ├── config/
│ │ ├── app.ts
│ │ └── server.ts
│ ├── prisma/
│ └── package.json
│


├── mailflow-frontend/
│ ├── app/
│ │ ├── (auth)
│ │ ├── dashboard
│ │ ├── campaigns
│ │ └── page.tsx
│ ├── components/
│ ├── services/
│ └── package.json


---

## ⚙️ Environment Variables

### Backend (`.env`)
```env
DATABASE_URL=postgresql://...
JWT_SECRET=your_jwt_secret

SMTP_USER=your_gmail@gmail.com
SMTP_PASS=your_gmail_app_password

BACKEND_URL=https://<public-backend-url>
PORT=8080

Frontend (.env.local)
NEXT_PUBLIC_API_URL=http://localhost:8080

▶️ Running the Project Locally
Backend
cd email-automation-backend
npm install
npx prisma migrate dev
npm run dev

Redis (required for follow-ups)
redis-server

Follow-up Worker
npm run worker

Frontend
cd mailflow-frontend
npm install
npm run dev

🌍 Open Tracking in Development

Email open tracking requires a publicly accessible backend URL.

For local development:

Use ngrok (can be run via Docker)

Set BACKEND_URL to the ngrok HTTPS URL

Restart the backend

Send a new campaign

Old emails will not update analytics.

⚠️ Known & Expected Limitations

These are intentional and realistic, not bugs:

Open tracking depends on image loading

Some email clients (especially Gmail mobile) may block or cache images

Open counts may be lower than actual opens

Gmail SMTP is not suitable for high-volume production sending

This behavior matches real email marketing platforms.

🧪 Current Project Status

✅ Backend complete

✅ Frontend fully integrated

✅ Email sending functional

✅ Follow-up automation working

✅ Campaign analytics implemented (within email client constraints)

🚧 Planned Enhancements

Per-recipient delivery & open status table

Charts for open-rate trends

Click tracking

Campaign lifecycle states (Draft / Sent / Completed)

Deployment (Render / Railway / Vercel)

Production email provider (AWS SES / SendGrid / Mailgun)

📌 Final Note

MailFlow is built as a realistic, production-aligned system, not a toy project.
All architectural decisions intentionally reflect actual constraints of email infrastructure.
