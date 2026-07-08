# AI-Powered Mock Interview Platform

## Technical Showcase & Products
[AI-Interviewer Github](https://github.com/vinaychauhannumber/Ai-interviewer)

<img width="1901" height="874" alt="Landing Page" src="https://github.com/user-attachments/assets/39ced7a0-22a4-4329-93a5-0d9991dba2c9" />

## Description
This is a premium, highly interactive AI-powered mock interview platform designed to help job seekers practice, build confidence, and master technical and behavioral interviews. Built with **Next.js 14**, **Framer Motion** animations, **PostgreSQL** (Neon Serverless), **Drizzle ORM**, **Google Gemini AI**, and **Clerk Auth**, it delivers a state-of-the-art interview simulation.

## Key Features
- **1:1 Live Conversational AI Interview (New)**: Engaging live interview mode where the AI speaks questions aloud using the Web Speech Synthesis API, with real-time mic voice transcription and dynamic follow-up logic.
- **Custom Resume (PDF) & Job Description Parsing**: Tailor conversational interview rounds specifically to a target job description and your own uploaded resume PDF.
- **AI-driven Structured Mock Interviews**: Generates mock technical profiles on-demand based on role, stack, and experience.
- **Instant Ratings & Detailed Feedback**: Evaluates answers in real-time, providing quantitative scores (out of 10), highlights of strengths, and growth recommendations.
- **Micro-Animations & Premium Dark/Light UI**: Liquid transitions, floating interactive card lists, and dark mode responsiveness powered by Tailwind CSS and Framer Motion.
- **PayPal Payment Integration**: Custom smart payment options integrated on the Upgrade page for testing checkouts.

## Getting Started

To get started with the AI-Powered Mock Interview Platform, follow these steps:

1. **Clone this repository**:
   ```bash
   git clone https://github.com/vinaychauhannumber/Ai-interviewer.git
   ```

2. **Navigate to the project directory**:
   ```bash
   cd Ai-interviewer
   ```

3. **Install dependencies**:
   ```bash
   npm install
   ```

4. **Set up Environment Variables**:
   Create a `.env.local` file at the root of the project and populate it with:
   ```env
   DRIZZLE_DB_URL=your_neon_postgres_db_url
   GEMINI_API_KEY=your_google_gemini_api_key
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
   CLERK_SECRET_KEY=your_clerk_secret_key
   NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
   NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
   NEXT_PUBLIC_PAYPAL_CLIENT_ID=test
   ```

5. **Push Database Schema**:
   Make sure to sync your Neon database schema by running:
   ```bash
   npm run db:push
   ```

6. **Start the local server**:
   ```bash
   npm run dev
   ```

7. **Access the Application**:
   Open [http://localhost:3001](http://localhost:3001) in your browser.

## Technologies Used
- **Next.js**: React server/client framework.
- **Gemini API**: Conducts conversations, transcribes recordings, and evaluates responses.
- **Neon Serverless PostgreSQL**: High performance cloud database.
- **Drizzle ORM**: Clean and modular SQL client.
- **Clerk**: Secure, ready-to-use user authentication.
- **Framer Motion**: Smooth entry and hover animations.
- **PayPal SDK**: Smart checkout buttons.

## Feedback

If you have any feedback or inquiries, please reach out to **Vinay Chauhan** at [mr.vin004@gmail.com](mailto:mr.vin004@gmail.com) or connect on [GitHub](https://github.com/vinaychauhannumber).

## Support

Show your support by starring 🌟 the project!
