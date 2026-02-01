# Arince - Premium Enterprise Portfolio

A high-end, visually stunning portfolio website designed for enterprise and MATLAB-level professional clients.

## Features

- **Modern 3D Design**: Depth, perspective, and subtle parallax effects
- **Smooth Animations**: GPU-optimized CSS and JS animations
- **Professional Interactions**: Hover effects, micro-interactions, and smooth scrolling
- **Responsive Design**: Mobile-first, pixel-perfect on all devices
- **Payment Integration**: Razorpay (India) and Stripe (International)
- **Performance Optimized**: Targeting Lighthouse 90+ scores

## Tech Stack

- Pure HTML5, CSS3, Modern JavaScript (ES6+)
- No heavy frameworks
- Netlify Forms for contact
- GPU-friendly animations (transform, opacity)

## Sections

- Hero with 3D depth animation
- About / Expertise
- Services with animated cards
- Portfolio / Case Studies
- Testimonials slider
- Pricing with payment integration
- Contact form

## Payment Setup

### Stripe (International)
Replace the test key in `js/payments.js`:
```javascript
stripe: {
    publishableKey: 'pk_live_XXXXXXXX', // Your live key
}
```

### Razorpay (India)
Replace the test key in `js/payments.js`:
```javascript
razorpay: {
    keyId: 'rzp_live_XXXXXXXX', // Your live key
}
```

## Deployment

This is a static site ready to deploy on Netlify, Vercel, or GitHub Pages.

### Netlify
1. Connect your repository
2. Build command: `echo 'Static site ready'`
3. Publish directory: `.`

## License

MIT
