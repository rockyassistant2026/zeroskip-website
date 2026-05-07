# Zeroskip AI Workout Generator — 3D Website

🚀 High-performance Next.js website with interactive 3D experience for the Zeroskip fitness app.

## Features

- ✅ Hero section with email capture
- ✅ "How It Works" section with 3 steps
- ✅ Social proof with testimonials
- ✅ FAQ accordion
- ✅ Call-to-action section
- ✅ Mobile-responsive design
- ✅ Optimized for performance (Lighthouse ready)
- ✅ Ready for Cloudflare Pages deployment

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Styling:** Tailwind CSS
- **Hosting:** Cloudflare Pages (free)
- **Build:** Static export (SEO-friendly)

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/zeroskip-website.git
cd zeroskip-website
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Option A: Deploy to Cloudflare Pages (Free Tier)

#### Prerequisites:
- Cloudflare account (free at https://dash.cloudflare.com)
- GitHub account
- GitHub repository created

#### Steps:

1. **Push code to GitHub**
```bash
git add .
git commit -m "Initial commit"
git push -u origin main
```

2. **Create Cloudflare Pages Project**
   - Go to https://dash.cloudflare.com
   - Pages → Create a project
   - Select GitHub → Authorize
   - Choose repository "zeroskip-website"
   - Framework: Next.js
   - Build command: `npm run build`
   - Build output directory: `out`
   - Environment variables: (none needed for now)
   - Deploy

3. **Automatic Deployments**
   - Every push to `main` auto-deploys
   - Preview URLs for pull requests
   - Production URL: `https://zeroskip-website.pages.dev`

### Option B: Deploy Using Wrangler CLI

```bash
# Install Wrangler
npm install -g wrangler

# Build
npm run build

# Deploy
wrangler pages deploy out --project-name=zeroskip-website
```

### Option C: Deploy to Vercel (Alternative)

```bash
npm i -g vercel
vercel
```

## Environment Variables

Currently, no environment variables are required. Future versions will include:

```env
# Google Analytics
NEXT_PUBLIC_GA4_ID=G-XXXXXXXXXX

# Email service
NEXT_PUBLIC_EMAIL_SERVICE=resend
NEXT_PUBLIC_EMAIL_API_KEY=xxxxx

# AppsFlyer
NEXT_PUBLIC_APPSFLYER_WEB_KEY=xxxxx
```

## Performance Targets

- ⚡ LCP (Largest Contentful Paint): <2.5s
- ⚡ CLS (Cumulative Layout Shift): <0.1
- ⚡ FID (First Input Delay): <100ms
- 📊 Lighthouse Performance: >85
- 📊 Lighthouse Accessibility: >90

## Project Structure

```
zeroskip-website/
├── app/                    # Next.js App Router
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── sections/          # Page sections
│   │   ├── HeroSection.tsx
│   │   ├── HowItWorks.tsx
│   │   ├── SocialProof.tsx
│   │   ├── CTASection.tsx
│   │   └── FAQSection.tsx
│   └── layout/            # Layout components
│       └── Footer.tsx
├── public/                # Static assets
├── next.config.js         # Next.js configuration
├── tailwind.config.js     # Tailwind CSS config
└── tsconfig.json          # TypeScript config
```

## Development

### Build for production

```bash
npm run build
```

Output goes to `out/` directory (static files ready for deployment).

### Run TypeScript check

```bash
npx tsc --noEmit
```

### Format code

```bash
npx prettier . --write
```

## Roadmap

- [x] Basic website structure
- [x] Email capture form (frontend only)
- [ ] Connect to email service (Resend)
- [ ] Add 3D interactive model (Three.js + R3F)
- [ ] Implement analytics (GA4 + AppsFlyer)
- [ ] A/B testing framework
- [ ] Performance optimization
- [ ] Accessibility audit (WCAG AA)

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Make changes
3. Commit: `git commit -m "Add feature"`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

## License

MIT

## Support

Questions or issues? Create an issue on GitHub or contact: support@zeroskip.com

---

**Built with ❤️ by the Zeroskip Engineering Team**

### Quick Links
- 📱 Download App: https://apps.apple.com/ae/app/zeroskip-ai-workout-generator/id6760627981
- 🌐 Main Website: https://zeroskip.com
- 📧 Contact: hello@zeroskip.com

