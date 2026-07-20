# Ace Custom Tailors — Content Management Guide (for the Client)

This guide shows you how to update your website's **products, images, and
content** yourself — no developer needed — using your CMS (Strapi).

---

## 1. Logging in

**Admin URL:** https://ace-tailors-strapi.onrender.com/admin

Use the email + password you set up. Once in, you'll see the **Content Manager**
in the left sidebar — this is where all your editable content lives.

> ⏱️ **Note:** the first time you open it after a while, it may take ~30 seconds
> to "wake up" (the hosting sleeps when idle to save cost). This is normal.

---

## 2. How editing works (the basics)

1. Left sidebar → **Content Manager**
2. Pick the content type you want to edit (e.g. **Product**)
3. Click an entry to edit it, or **+ Create new entry**
4. Change text, prices, or images
5. Click **Save**, then **Publish** (if it has a publish button)
6. Your website updates within ~1 minute

**To change an image:** click the image field → **Replace media** → upload a new
file (or pick from the Media Library). Images are stored on Cloudinary and load
fast worldwide.

---

## 3. What you can edit — and where it shows on the site

### ✅ LIVE NOW — edits appear on the site immediately

| What you edit in Strapi | Where it shows on the website |
|---|---|
| **Product** (name, price, sale price, images, description, fabric, sizes, fits, tabs) | Shop page (`/shop`), product detail pages (`/shop/[product]`), and search results |
| **Category** (name, image) | Shop filters + category labels |
| **Testimonial** (name, review, rating) — set *isApproved = true* to show | Homepage & landing-page testimonial sliders |
| **Product images** | Everywhere that product appears |

**Example — change a product price:**
Content Manager → **Product** → click "Modern Burgundy Suit" → change **Sale
Price** → Save & Publish → the shop page shows the new price within a minute.

### 🟡 EDITABLE IN STRAPI — wiring to the site is in progress

These content types are set up and hold your content, but the matching website
pages currently show fixed (developer-set) content. Once we connect them (next
phase), your edits here will drive those pages live:

| Strapi content type | Future page it will control |
|---|---|
| **Custom Suits Page** | `/custom-made-suits` |
| **Wedding Suits Page** | `/wedding-suits` |
| **Made to Measure Page** | `/made-to-measure` |
| **Alterations Page** | `/alterations` |
| **Custom Dresses Page** | `/women/custom-suits` |
| **About Page** | `/about` |
| **Contact Info** | footer + contact page details |
| **FAQ** | FAQ sections |

> You can safely fill these in now — they'll be ready the moment the pages are
> connected.

### 📥 FORMS — submissions land in Strapi automatically

When a customer submits a form on the site, it's saved here (nothing for you to
set up):

| Content type | Comes from |
|---|---|
| **Appointment** | Book Appointment form |
| **Lead Inquiry** | Contact form |
| **Suit Build Order** | Build Your Suit wizard |
| **Rental Order** | Rental enquiry |
| **Order** | Checkout |

Open any of these in Content Manager to see customer submissions.

---

## 4. Page-by-page: what controls what

| Website page | Live? | Edit it in Strapi under… |
|---|---|---|
| Home | partial | Testimonials, (Featured Products when enabled) |
| **Shop** `/shop` | ✅ live | **Product**, **Category** |
| **Product detail** `/shop/[slug]` | ✅ live | **Product** |
| **Search** | ✅ live | **Product** (searches names/types) |
| Custom Made Suits | 🟡 soon | **Custom Suits Page** |
| Wedding Suits | 🟡 soon | **Wedding Suits Page** |
| Made to Measure | 🟡 soon | **Made to Measure Page** |
| Alterations | 🟡 soon | **Alterations Page** |
| Women / Custom | 🟡 soon | **Custom Dresses Page** |
| About | 🟡 soon | **About Page** |
| Contact / Footer | 🟡 soon | **Contact Info** |

---

## 5. Adding a NEW product (most common task)

1. Content Manager → **Product** → **+ Create new entry**
2. Fill in: **Name**, **Slug** (auto-fills), **Price**, **Sale Price**
3. **Category** → pick from the dropdown
4. **Images** → upload photos (first image is the main one)
5. Optional: **Product Type** (e.g. "Formal Suit"), **rating**, fabric/fit
   details, and the **Description / Fabric / Instruction / Shipping** tabs
6. Toggle **isActive = true** (and **isFeatured** if it should appear on the
   homepage)
7. **Save → Publish**

The new product appears on the shop page and gets its own detail page + search
result automatically.

---

## 6. Tips & good practice

- **Always Publish** after saving (draft changes don't show on the site).
- **Image sizes:** upload reasonably sized photos (under ~2MB); Cloudinary
  optimizes them automatically.
- **Testimonials:** only ones with **isApproved = true** appear publicly.
- **Don't delete** the form-submission types (Appointment, Order, etc.) — those
  are customer records.
- If something doesn't appear after a minute, hard-refresh the page (Ctrl+Shift+R).

---

## Quick links

- **CMS admin:** https://ace-tailors-strapi.onrender.com/admin
- **Live website:** https://ace-custom-tailors.vercel.app
