# Shimla Resort Abbottabad — Official Website

A production-quality, responsive website designed for **Shimla Resort Abbottabad, Khyber Pakhtunkhwa, Pakistan**. Built with an editorial aesthetic for a mountain retreat, prioritizing atmospheric visual quality, verified facilities, honest guest information, and booking inquiry functionality.

---

## 🌲 Brand Identity & Design System

- **Brand Name:** Shimla Resort
- **Location:** Abbottabad, Khyber Pakhtunkhwa, Pakistan
- **Brand Personality:** Peaceful, premium, welcoming, elegant, nature-inspired, trustworthy.
- **Color Palette:**
  - Deep Forest Green: `#123D2B` (Header, CTAs, accents)
  - Dark Evergreen: `#09291F` (Hero overlay, footer, mobile drawer)
  - Primary Green: `#176342` (Buttons, highlights, badges)
  - Soft Ivory: `#F7F8F4` (Spacious section backgrounds)
  - Pure White: `#FFFFFF` (Cards, image borders)
  - Muted Sage: `#DDE7DE` (Borders, subtle dividers, tags)
  - Text Charcoal: `#26342D` (High-contrast typography)
- **Typography:**
  - Headings: Editorial serif (*Cormorant Garamond*)
  - Body: Modern geometric sans (*Plus Jakarta Sans*)

---

## ✨ Features & Architecture

1. **Cinematic Hero:**
   - Atmospheric pine-covered hill photography with subtle readability gradient.
   - Left-aligned headline: *"Escape to the Serenity of the Hills"*.
   - Integrated Stay Inquiry Bar allowing quick entry of dates, guests, and accommodation type.

2. **Refined Welcome & Brand Story:**
   - Editorial introduction focusing on crisp mountain air, natural tranquility, and authentic hospitality without fabricated awards.

3. **Rooms & Stays Showcase:**
   - Multi-angle photo gallery per room with interactive thumbnail selector.
   - Verified room capacities (Deluxe Valley Room, Executive Mountain Suite, Family Pine Cottage/Villa).
   - *"Enquire About This Room"* button that pre-selects the room and scrolls to the inquiry form.

4. **Confirmed Facilities & Regional Highlights:**
   - Exclusively confirmed on-site amenities (Free private parking, pine views, 24/7 hot water & room heating, Wi-Fi, garden terraces, fresh dining, caretaker, generator backup).
   - Surrounding attractions guide (Shimla Hill Viewpoint, Ilyasi Mosque, Thandiani, Nathiagali).

5. **Responsive Photo Gallery with Lightbox:**
   - Category filtering (All, Mountain Views, Lodge & Grounds, Rooms, Pine Forest Trails).
   - Accessible keyboard-friendly modal Lightbox (`Esc`, `←`, `→`).

6. **Booking Inquiry Engine:**
   - Validates future dates, enforces check-out > check-in, verifies phone number.
   - Stores inquiries persistently in `localStorage`.
   - Generates reference numbers (e.g. `#SR-849201`).
   - One-tap WhatsApp fallback link with pre-formatted inquiry text.
   - Honest disclaimer that submissions are stay inquiries confirmed by phone/WhatsApp, not automated card payments.

7. **Location & Driving Guide:**
   - Embedded interactive OpenStreetMap centered on Abbottabad (34.1688° N, 73.2215° E).
   - Direct Google Maps driving directions link.
   - Highway travel times from Islamabad via M-15 Hazara Motorway (~2.25 hrs), Peshawar (~2.75 hrs), and Cantonment (~10 mins).

8. **Resort Staff & Inquiries Portal:**
   - Accessible from the footer or mobile menu.
   - Inspect, filter, and track status (`New`, `Contacted`, `Confirmed`) of real inquiries.
   - Export inquiry records directly to CSV.
   - Webhook & Formspree configuration panel for backend forwarding.

---

## 🚀 Running the Project

```bash
# Navigate to the project directory
cd "C:\Users\Admin\.gemini\antigravity\scratch\shimla-resort-abbottabad"

# Install dependencies (if not already installed)
npm install

# Start the Vite development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```
