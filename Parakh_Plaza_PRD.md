# PARAKH PLAZA

## Product Requirements Document (PRD)

**Product:** Bilingual Showroom Catalogue & Enquiry Platform\
**Version:** 1.0\
**Date:** 7 December 2026\
**Status:** Scope approved for implementation planning; content subject
to owner verification.

------------------------------------------------------------------------

## 1. Product Overview

### 1.1 Product Vision

Build a modern, responsive website for Parakh Plaza that allows
customers to discover electronics, home appliances and furniture
available at the showroom.

Customers can browse categories, view product details, optionally see
prices and send enquiries directly to the showroom through WhatsApp.

The owners can independently manage the product catalogue through a
secure admin dashboard without requiring developer assistance for
routine updates.

### 1.2 Business Background

The following information was extracted from the existing business
profile and must be confirmed by the owners before production launch.

  Field              Extracted information
  ------------------ --------------------------------------------------
  Business name      PARAKH PLAZA
  Established        1992
  Business type      Retailer and wholesaler
  Owners             Mr. मनीष पारख and Mr. मनोज पारख
  Address            Opposite Bus Stand, Malkapur, Maharashtra 443101
  Primary WhatsApp   +91 9422324126
  Additional phone   +91 9422180889
  Email              manoj_parakh@yahoo.co.in
  Existing profile   https://fabvisitingcard.in/parakh-plaza
  Google Maps        https://maps.app.goo.gl/FNHXH3ZkmVo2UDVb7

### 1.3 Problem Statement

The existing digital profile provides basic business information and
product enquiries. The new platform should provide:

-   A more professional brand presence.
-   A structured and searchable product catalogue.
-   A better mobile browsing experience.
-   English and Marathi language support.
-   Independent product management by the owners.
-   Product-specific WhatsApp enquiries.

## 2. Project Objectives

  -----------------------------------------------------------------------
  ID                      Objective               Success condition
  ----------------------- ----------------------- -----------------------
  OBJ-01                  Improve business        Professional,
                          presence                responsive website

  OBJ-02                  Display products        Dynamic product
                                                  catalogue

  OBJ-03                  Support bilingual users English/Marathi
                                                  language switching

  OBJ-04                  Generate enquiries      Product-specific
                                                  WhatsApp CTA

  OBJ-05                  Enable owner management Secure admin dashboard

  OBJ-06                  Support catalogue       Owners can add
                          growth                  products, subject to
                                                  platform limits

  OBJ-07                  Improve discoverability SEO-friendly pages and
                                                  metadata
  -----------------------------------------------------------------------

## 3. User Roles

### 3.1 Public Customer

A visitor who does not need to log in.

**Permissions:** - View the homepage. - Browse product categories. -
Search and filter products. - View product details. - Switch
languages. - View optional product prices. - Contact the showroom
through WhatsApp or phone. - View business details, gallery and
location.

### 3.2 Admin / Showroom Owner

An authenticated and authorized owner.

**Permissions:** - Log in securely. - Access the admin dashboard. - Add
products. - Edit existing products. - Delete or archive products. -
Upload product images. - Manage product categories. - Enter English and
Marathi product information. - Add or update optional prices. - Publish
or unpublish products.

**Access restriction:** Public visitors must never be able to access
admin operations. Only authorized owner accounts can modify business
content.

## 4. Functional Requirements

### 4.1 Public Website

  ID      Requirement                       Priority
  ------- --------------------------------- ----------
  FR-01   Responsive homepage               High
  FR-02   Navigation menu                   High
  FR-03   English/Marathi language toggle   High
  FR-04   Product category listing          High
  FR-05   Product search                    High
  FR-06   Category filtering                High
  FR-07   Product detail page               High
  FR-08   Optional price display            High
  FR-09   WhatsApp enquiry CTA              High
  FR-10   Business contact information      High
  FR-11   About section                     Medium
  FR-12   Gallery section                   Medium
  FR-13   Customer testimonials             Medium
  FR-14   Google Maps integration           Medium
  FR-15   Footer and social/contact links   Medium

### 4.2 Product Catalogue

Each product should support the following fields:

  Field                    Description             Required
  ------------------------ ----------------------- -----------
  Product ID               Unique identifier       Yes
  Product name (English)   English name            Yes
  Product name (Marathi)   Marathi-script name     Yes
  Description (English)    English description     No
  Description (Marathi)    Marathi description     No
  Category                 Associated category     Yes
  Price                    Product price           No
  Image                    Main product image      Yes
  Additional images        Product gallery         No
  Featured                 Highlight product       No
  Published                Visible to customers    Yes
  Created date             Creation timestamp      Automatic
  Updated date             Last update timestamp   Automatic

**Pricing behaviour:** - If a product has a price, display it. - If the
price is empty, display an enquiry CTA instead. - Never display zero or
fabricated prices as a substitute for missing data.

### 4.3 Admin Dashboard

Required pages: 1. Admin login. 2. Dashboard overview. 3. Product
management. 4. Add product. 5. Edit product. 6. Category management. 7.
Basic business settings.

Dashboard overview should show: - Total products. - Published
products. - Unpublished products. - Total categories.

Product management should include: - Product table or card list. -
Search products. - Filter by category and status. - Add, edit and delete
actions. - Image preview. - Publish/unpublish toggle.

### 4.4 WhatsApp Enquiry System

**Customer journey:** 1. Customer opens a product page. 2. Customer
clicks "Enquire on WhatsApp". 3. WhatsApp opens with a pre-filled
message. 4. Customer sends the enquiry to the showroom.

**Primary WhatsApp number:** `919422324126`

Example message:

``` text
Hello Parakh Plaza,

I am interested in the following product:
LED TV

Please share more details and availability.

Thank you.
```

Technical requirements: - Use `https://wa.me/919422324126`. - URL-encode
the message safely. - Use the product name in the currently selected
language. - Do not require customer login. - Do not claim to track
WhatsApp enquiries or store them in the website database.

The additional number `+91 9422180889` may be used for a separate call
action, subject to owner confirmation. It must not be used as the
WhatsApp number unless the owner explicitly changes the requirement.

### 4.5 Bilingual Functionality

All customer-facing text must support English and Marathi.

  English           Marathi
  ----------------- ------------
  Home              मुख्यपृष्ठ
  Products          उत्पादने
  About Us          आमच्याबद्दल
  Contact Us        संपर्क
  Enquire Now       चौकशी करा
  Refrigerator      रेफ्रिजरेटर
  Washing Machine   वॉशिंग मशीन
  Sofa Set          सोफा सेट

Rules: 1. Use actual Marathi script, not phonetic English text. 2. Store
English and Marathi product names separately. 3. Admin must enter both
versions when creating a product. 4. Switching languages must update
navigation, headings, labels, product names and descriptions. 5. The
language selector must be accessible on desktop and mobile. 6. Remember
the selected language across page navigation. A persistent browser
preference is acceptable. 7. Do not automatically generate Marathi
translations as final published content without owner approval.

## 5. Initial Product Catalogue

The existing website contains 15 product/service entries. These should
form the initial catalogue, subject to owner confirmation.

    No. Existing entry
  ----- -----------------------------
      1 LED TV
      2 फ्रीज
      3 वॉशिंग मशिन
      4 AC
      5 मायक्रो ओव्हन
      6 चक्की
      7 होम थेटर
      8 सोफा सेट अँड टी पोई
      9 कपाट + शोकेस
     10 पलंग
     11 डायनिंग टेबल
     12 ऑफिस फर्निचर
     13 कूलर + फॅन
     14 मिक्सर ज्यूसर व R.O वॉटर फिल्टर
     15 Easy Finance Available

The existing About section also mentions a wider product range,
including gas stoves, fans, water filters, sandwich toasters, induction
cooktops, irons, geysers, sewing machines, chairs, mattresses and more.

These additional items are potential catalogue entries, not confirmed
individually available products. Do not publish them as available
products until the owners confirm them.

## 6. Website Pages and Navigation

  Route                   Purpose
  ----------------------- ----------------------
  `/`                     Homepage
  `/products`             All products
  `/products/:slug`       Product detail
  `/categories/:slug`     Category products
  `/about`                Business information
  `/gallery`              Showroom gallery
  `/contact`              Contact and location
  `/admin/login`          Admin login
  `/admin`                Dashboard
  `/admin/products`       Product management
  `/admin/products/new`   Add product
  `/admin/categories`     Category management

All admin routes must be protected.

## 7. Technical Architecture

### 7.1 Recommended Technology Stack

  Layer             Technology
  ----------------- --------------------
  Frontend          React + TypeScript
  Build tool        Vite
  Styling           Tailwind CSS
  Backend           Supabase
  Database          PostgreSQL
  Authentication    Supabase Auth
  Image storage     Supabase Storage
  Deployment        Vercel
  Version control   Git + GitHub

### 7.2 Database Schema

#### Table: `categories`

  Column       Type
  ------------ ----------------
  id           UUID
  name_en      Text
  name_mr      Text
  slug         Text
  image_url    Text, nullable
  sort_order   Integer
  created_at   Timestamp

#### Table: `products`

  Column           Type
  ---------------- -------------------
  id               UUID
  category_id      UUID, foreign key
  name_en          Text
  name_mr          Text
  slug             Text, unique
  description_en   Text, nullable
  description_mr   Text, nullable
  price            Numeric, nullable
  image_url        Text
  featured         Boolean
  is_published     Boolean
  created_at       Timestamp
  updated_at       Timestamp

#### Table: `profiles`

  Column       Type
  ------------ ----------------------------
  id           UUID, references Auth user
  full_name    Text
  role         Text
  created_at   Timestamp

### 7.3 Supabase Security and Row Level Security

Required policies: - Public users can read only published products and
public categories. - Public users cannot insert, update or delete
products. - Only authorized admin users can manage products and
categories. - Admin profile and role data must be protected from public
modification. - Storage uploads, updates and deletions must be
restricted to authorized admins. - Never expose the Supabase
service-role key in frontend code.

Admin authorization must be enforced by Supabase policies, not only by
frontend route checks.

### 7.4 Suggested Storage Structure

``` text
product-images/
    electronics/
    furniture/
    appliances/

gallery/
    showroom/

branding/
    logo/
    banners/
```

## 8. Non-Functional Requirements

  ID       Requirement
  -------- ----------------------------------------------------
  NFR-01   Mobile-first responsive design
  NFR-02   Good performance on mobile networks
  NFR-03   Optimized WebP/AVIF images where supported
  NFR-04   Semantic HTML and accessibility
  NFR-05   Secure admin authentication
  NFR-06   Database access protected by RLS
  NFR-07   SEO-friendly page titles and metadata
  NFR-08   Marathi Unicode font support
  NFR-09   Useful error, empty and loading states
  NFR-10   Compatible with modern mobile and desktop browsers

## 9. Visual Design Direction

The website should have a premium, trustworthy Indian retail showroom
identity.

**Design characteristics:** - Modern editorial layout. - Strong
typography. - Large product photography. - Clean navigation. - Clear
category hierarchy. - Consistent spacing. - Restrained, purposeful
animations. - Prominent enquiry buttons.

Existing reference brand colours:

  Token        Existing profile colour
  ------------ -------------------------
  Primary      `#2196F3`
  Secondary    `#29A71A`
  Accent       `#51B14D`
  Background   `#FFFFFF`
  Text         `#555555`

These are reference colours, not mandatory final design tokens. The new
website may refine the palette while retaining brand recognizability.

## 10. Out of Scope

The following features are explicitly excluded from Version 1:

-   Shopping cart.
-   Checkout.
-   Online payments.
-   Order management.
-   Delivery tracking.
-   Inventory or stock management.
-   Customer registration and login.
-   Automated invoicing.
-   CRM.
-   WhatsApp Business API integration.
-   Automated enquiry analytics.

Any additional functionality must be separately discussed and approved.

## 11. Acceptance Criteria

The project is ready for handover when:

-   [ ] All public pages work on desktop and mobile.
-   [ ] English/Marathi toggle works correctly.
-   [ ] Initial product catalogue is populated with owner-approved
    content.
-   [ ] Product search and category filters work.
-   [ ] Product prices are optional.
-   [ ] Product-specific WhatsApp links open with correct pre-filled
    messages.
-   [ ] Owners can log in securely.
-   [ ] Owners can add, edit, publish and delete products.
-   [ ] Product images upload successfully.
-   [ ] Public users cannot perform admin operations.
-   [ ] RLS policies have been tested.
-   [ ] Business contact details and map link are correct.
-   [ ] No broken image or navigation links remain.
-   [ ] Website is deployed and domain configured.
-   [ ] Owners receive a basic admin usage demonstration.

## 12. Assumptions and Pending Client Approvals

The following items must be confirmed before production launch:

-   [ ] Permission to reuse existing profile images and gallery
    photographs.
-   [ ] Final logo and brand assets.
-   [ ] Final English and Marathi business descriptions.
-   [ ] Marathi product names and translations.
-   [ ] Which product categories should be shown initially.
-   [ ] Which prices, if any, should be displayed.
-   [ ] Confirmation of both phone numbers and selected WhatsApp number.
-   [ ] Final showroom address and Google Maps pin.
-   [ ] Whether existing reviews may be republished.
-   [ ] Domain name approval.
-   [ ] Owner/admin account details.

## 13. Development Milestones

  Phase   Deliverable
  ------- ---------------------------------------------
  1       UI design and website structure
  2       Responsive frontend and bilingual interface
  3       Supabase database and product catalogue
  4       Admin dashboard and authentication
  5       WhatsApp enquiry integration
  6       Content migration and image optimization
  7       Testing, security checks and deployment
  8       Owner training and handover

## 14. Final Product Definition

Parakh Plaza is a bilingual showroom catalogue and enquiry platform
with: - A responsive public website. - Dynamic product and category
management. - Owner-managed admin dashboard. - Optional product
pricing. - English and Marathi language support. - Product-specific
WhatsApp enquiries. - Business information, gallery and location.

**Scope status:** Core requirements approved. Content, brand assets,
domain and production details remain subject to owner verification.

**Reference website:** https://fabvisitingcard.in/parakh-plaza
