# Jez Young - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and custom CSS modules. Features smooth animations, interactive components, and a contact form with email functionality.

## 🌟 Features

- **Responsive Design**: Fully responsive layout that works across all devices
- **Modern Tech Stack**: Built with Next.js 14, TypeScript, and CSS Modules
- **Interactive UI**: Smooth scroll animations and hover effects
- **Contact Form**: Working contact form with email integration via Nodemailer
- **Performance Optimized**: Server-side rendering and optimized images
- **Modular Components**: Reusable UI components with TypeScript interfaces
- **Professional Portfolio**: Showcases work experience, skills, and projects

## 🚀 Live Demo

Visit the live site: [jezy.vercel.app](https://jezy.vercel.app)

## 🛠️ Tech Stack

### Frontend

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **CSS Modules** - Scoped styling
- **Custom Fonts** - IBM Plex Mono (via `@fontsource`) and Ubuntu (via `next/font`)

### Backend

- **Node.js** - Runtime environment
- **Nodemailer** - Email sending functionality
- **Gmail SMTP** - Email service integration

### Development Tools

- **ESLint** - Code linting
- **Git** - Version control
- **Vercel** - Deployment platform

## 📦 Installation

**Requirements:** Node.js 24.x (pinned in `package.json` `engines` and `.nvmrc`; run `nvm use` to switch).

1. **Clone the repository**

   ```bash
   git clone https://github.com/Panic417/Portfolio.git
   cd Portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up environment variables**

   Create a `.env.local` file in the root directory:

   ```env
   EMAIL_USERNAME=your-gmail@gmail.com
   EMAIL_PASSWORD=your-app-password
   ```

   These are read only by the server-side `/api/email` route. Don't give them a `NEXT_PUBLIC_` prefix: Next.js inlines `NEXT_PUBLIC_` variables into browser JavaScript wherever they are referenced.

   **Note**: Use Gmail App Passwords for secure authentication. [Learn how to create an App Password](https://support.google.com/accounts/answer/185833)

4. **Run the development server**

   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/
│   ├── api/email/route.ts          # Email API endpoint
│   ├── globals.css                 # Global styles and CSS variables
│   ├── layout.tsx                  # Root layout component
│   └── page.tsx                    # Main page component
├── Components/
│   ├── PageSections/               # Main page sections
│   │   ├── About.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Module.tsx              # Reusable section wrapper
│   │   ├── PersonalInformation.tsx
│   │   ├── Topbar.tsx
│   │   └── WorkExperience.tsx
│   └── UI/                         # Reusable UI components
│       ├── Cards/
│       │   ├── Card.tsx
│       │   ├── ProfileCard.tsx
│       │   └── WorkCard.tsx
│       ├── Button.tsx
│       ├── ContactForm.tsx
│       ├── Icon.tsx
│       ├── Line.tsx
│       ├── Skill.tsx
│       ├── Tag.tsx
│       ├── Text.tsx
│       └── TextField.tsx
├── Design/
│   ├── Colours.ts                  # Colour palette and theme
│   ├── FontStyles.ts               # Typography system
│   └── Icons/                      # SVG icon components
├── Styles/                         # CSS Module files
│   ├── *.module.css
├── public/
│   ├── Images/                     # Image assets
│   └── Files/                      # Downloadable files (CV)
└── README.md
```

## 🎨 Design System

### Colors

- **Background Primary**: `#292F36` - Main dark background
- **Background Secondary**: `#1A1E23` - Secondary dark areas
- **Brand Primary**: `#12F7D6` - Cyan accent color
- **Brand Secondary**: `#98FAEC` - Light cyan
- **White**: `#FFFFFF` - Text color
- **Grey**: `#43454D` - Neutral elements

### Typography

- **Display Font**: Ubuntu - For headings and large text
- **Code Font**: IBM Plex Mono - For technical content and UI elements

### Components

- **Modular Architecture**: Each component is self-contained with its own styles
- **TypeScript Interfaces**: Fully typed component props
- **Responsive Design**: Mobile-first approach with breakpoints

## 📱 Responsive Breakpoints

- **Desktop**: 1024px and above
- **Tablet**: 768px to 1023px
- **Mobile**: Below 768px

## 🔧 Configuration

### Email Setup

The contact form uses Gmail SMTP. To set up email functionality:

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password for the application
3. Add your credentials to `.env.local`

### Customization

- **Colours**: Modify `Design/Colours.ts` and CSS variables in `globals.css`
- **Fonts**: Update `Design/FontStyles.ts` and font imports
- **Content**: All copy lives in `src/content/` (`profile.ts`, `about.ts`, `experience.ts`, `projects.ts`, `skills.ts`, `navigation.ts`). Edit those files rather than the components.

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically on every push

The Node.js runtime is set by `"engines": { "node": "24.x" }` in `package.json`, which overrides the Node.js version selected in the Vercel project settings.

### Other Platforms

The project can be deployed on any platform that supports Next.js:

- Netlify
- Heroku
- Railway
- DigitalOcean App Platform

## 📊 Performance Features

- **Image Optimization**: Next.js automatic image optimization
- **Code Splitting**: Automatic code splitting for faster loading
- **SEO Optimized**: Meta tags and structured data
- **Intersection Observer**: Smooth scroll animations
- **CSS Modules**: Scoped styles prevent conflicts

## 🔄 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## 📞 Contact

- **LinkedIn**: [linkedin.com/in/jezyoung](https://linkedin.com/in/jezyoung)
- **Portfolio**: [jezy.vercel.app](https://jezy.vercel.app)

---

Made by [Jez Young](https://jezy.vercel.app)
