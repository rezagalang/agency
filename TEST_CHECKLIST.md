# Agency Site - Test Checklist

## Dev Environment
- Backend: http://localhost:4000 ✓
- Frontend: http://localhost:5173 ✓
- Database: PostgreSQL seeded with images ✓

## Public Pages (Test All Routes)
- [ ] `/` - Homepage loads, images display
- [ ] `/about` - About page renders
- [ ] `/services` - Services list shows 4 items
- [ ] `/services/business-financial-advisory` - Detail page loads
- [ ] `/case-studies` - 5 case studies display
- [ ] `/blog` - 4 blog posts show
- [ ] `/blog/preparing-for-growth` - Article detail loads
- [ ] `/contact` - Form renders, validation works

## Contact Form
- [ ] Empty submit shows validation errors
- [ ] Invalid email shows error
- [ ] Valid submit succeeds, shows success message
- [ ] Form resets after success
- [ ] API POST to `/api/public/contact` works

## Admin CMS
- [ ] Navigate to `/admin/login`
- [ ] Login with admin@example.com / ChangeMe123!@#
- [ ] Dashboard loads with stats
- [ ] Edit section: hero (title, description, image)
- [ ] Save changes persist
- [ ] Media library shows upload button
- [ ] Upload image succeeds
- [ ] CRUD service: create, read, update, delete
- [ ] Logout works, redirects to login

## Images
- [ ] Hero image displays
- [ ] Service cards show images
- [ ] Case study photos display
- [ ] Blog thumbnails load
- [ ] Partner logos render
- [ ] All Unsplash URLs load without 404

## Responsive (Manual Check)
- [ ] Desktop (1440×900): full layout, no horizontal scroll
- [ ] Tablet (768×1024): 2-column → 1-column, images scale
- [ ] Mobile (375×812): single column, touch targets adequate

## API Endpoints
```bash
# Public endpoints
curl http://localhost:4000/api/public/home
curl http://localhost:4000/api/public/services
curl http://localhost:4000/api/public/case-studies

# Admin (requires JWT token from login)
curl -X POST http://localhost:4000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"ChangeMe123!@#"}'
```

## Browser Console
- [ ] No JavaScript errors
- [ ] No network 404s
- [ ] No console warnings related to images

## Build Test
```bash
npm run build  # Frontend production build
```
- [ ] Vite build succeeds
- [ ] No warnings about missing dependencies

---

## Critical Issues Found
(Document any bugs here as you test)

---

## Sign-Off
- Tester: ___________________
- Date: ___________________
- Status: _____ PASS / _____ FAIL
