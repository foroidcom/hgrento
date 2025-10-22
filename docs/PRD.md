# Rent Flow HQ - Project Overview & Technical Documentation

## 1. About the App

**Rent Flow HQ** is a mobile tenant management application designed for landlords and property managers to streamline their rental operations. The app simplifies the day-to-day challenges of managing tenants by providing tools to track payments, manage expenses, generate reminder letters, and maintain important contacts—all in one place. 

Rent Flow HQ focuses on the essential features landlords need most: organizing tenant information, setting payment due dates, generating reminder letters, tracking property expenses, analyzing revenue, and keeping artisan contacts readily accessible. Built as an MVP, it prioritizes simplicity and functionality over complexity, making property management less stressful and more organized.

---

## 2. App Flow (User Journey)

**Onboarding & Home**
1. User opens the app and lands on the **Dashboard** screen
2. Dashboard displays key metrics: total tenants, pending payments, monthly revenue, and recent expenses
3. Tab bar navigation provides access to all major sections

**Managing Tenants**
1. User taps "Tenants" from the tab bar
2. Views complete list of all tenants with basic info (name, property, next due date)
3. Can tap "Add Tenant" button to navigate to Add Tenant screen
4. Fills in tenant details and saves
5. Navigates back to updated tenant list

**Setting Due Dates & Reminder Letters**
1. User selects a tenant from the list
2. Views tenant detail page showing payment information
3. Sets or edits the payment due date
4. When needed, user can tap "Generate Reminder Letter" 
5. Previews the reminder letter and can share it via device sharing options

**Tracking Expenses**
1. User navigates to "Expenses" tab
2. Views list of all property-related expenses
3. Taps "Add Expense" to navigate to expense form
4. Fills in expense details (description, amount, date)
5. Can mark expenses as "Done/Paid" by tapping on them

**Viewing Revenue Stats**
1. User accesses "Analytics" tab
2. Views simple statistics showing:
   - Total revenue collected
   - Total expenses
   - Monthly summary
3. Can see basic trends over time

**Managing Artisan Contacts**
1. User opens "Contacts" tab
2. Views list of saved service providers
3. Can add new artisan with name, trade, and phone number
4. Quick-dial directly from the app

---

## 3. App Page Screens

> **Note:** For detailed design specifications of each screen, see [AllScreensDesign.md](./AllScreensDesign.md)

### Main Screens (Tab Navigation)
1. **Dashboard** - Overview with key metrics and quick actions
2. **Tenants List** - All tenants displayed in scrollable list
3. **Expenses** - List of all property expenses
4. **Analytics** - Simple charts and financial statistics
5. **Contacts** - Directory of service providers

### Secondary Screens
6. **Add Tenant** - Form screen for creating new tenant
7. **Tenant Detail** - Individual tenant profile with payment info
8. **Edit Tenant** - Form to update tenant information
9. **Add Expense** - Form for logging new expense
10. **Edit Expense** - Form to update expense details
11. **Add Artisan** - Form for saving new artisan contact
12. **Edit Artisan** - Form to update artisan information
13. **Generate Reminder Letter** - Screen to preview and share reminder letter

### Modals & Pop-ups
14. **Date Picker Modal** - Simple date picker for due dates
15. **Delete Confirmation** - Confirmation before deleting items
16. **Success Toast** - Brief success message after actions

---

## 4. Tech Stack

> **Note:** For setup and installation instructions, see Phase 1 in [ImplementationPlans.md](./ImplementationPlans.md)

### Core Framework
- **React Native** - Cross-platform mobile development
- **Expo** - Development toolchain and managed workflow
- **Expo Router** - File-based routing system

### Data Storage
- **AsyncStorage** - Simple local data persistence

### Forms & Validation
- **React Hook Form** - Form handling
- **Zod** - Simple schema validation

### Date Handling
- **date-fns** - Date formatting

### Charts
- **react-native-gifted-charts** - Simple bar and line charts

### Document Generation
- **Expo Print** - Generate reminder letters as PDF
- **Expo Sharing** - Share generated documents

### Utilities
- **Expo Linking** - Phone calls to artisans
- **Expo Haptics** - Tactile feedback

---

## 5. Color Palette Options

### Modern Indigo
- **Primary:** `#4F46E5` (Indigo 600) - Modern, professional
- **Secondary:** `#EC4899` (Pink 500) - Energy and warmth
- **Background:** `#F8FAFC` (Slate 50)
- **Surface:** `#FFFFFF` (White)
- **Text Primary:** `#0F172A` (Slate 900)
- **Text Secondary:** `#64748B` (Slate 500)
- **Success:** `#22C55E` (Green 500)
- **Error:** `#F43F5E` (Rose 500)

---

## 6. Font Suggestions

### Option 1: Inter + Manrope
- **Headings:** **Manrope** (Semi-Bold 600, Bold 700)
  - Modern geometric sans with friendly rounded characters
  - Excellent for titles and important UI elements
- **Body Text:** **Inter** (Regular 400, Medium 500)
  - Optimized for screen readability
  - Clean and professional for longer text

---

## 7. Design Style

> **Note:** These design principles are applied across all screens detailed in [AllScreensDesign.md](./AllScreensDesign.md)

### Recommended Style: **Soft Minimal with Card-Based Layout**

**Core Principles:**
- **Clean & Spacious** - Generous whitespace, uncluttered screens
- **Card-Based Components** - Content organized in subtle elevated cards with soft shadows
- **Rounded Corners** - Consistent 12-16px border radius for modern, friendly feel
- **Icon-Driven Navigation** - Clear, recognizable icons paired with labels
- **Simple Data Display** - Easy-to-read numbers and basic charts

**Visual Characteristics:**
- Consistent padding and spacing system (8px base unit)
- Simple transitions
- Bottom tab navigation for main sections
- Floating action button for primary "Add" actions
- Status indicators using color + icon combinations
- List items with icon on left, info in center, action on right

**Why This Works for Rent Flow HQ:**
This style balances professionalism with approachability—perfect for landlords who want serious functionality without overwhelming complexity. The card-based layout naturally organizes different data types (tenants, expenses, stats), while the soft aesthetic reduces stress when dealing with financial matters. It's distinctive enough to feel modern but simple enough for MVP development.