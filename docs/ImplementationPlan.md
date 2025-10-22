# Rent Flow HQ - Simplified MVP Implementation Plan

## Overview
Build a working tenant management app in 7 phases. Each phase delivers working features. No over-engineering.

**Timeline:** 4 weeks (7 phases)  
**Approach:** Build fast, keep it simple, ship it.

---

## Phase 0: Project Setup (Day 1-2)

### Goal: Running app with navigation

### Tasks:

#### 1. Create Project
```bash
npx create-expo-app@latest rent-flow-hq --template tabs
cd rent-flow-hq
```

#### 2. Install Dependencies
```bash
npx expo install @react-native-async-storage/async-storage
npm install date-fns
npx expo install expo-print expo-sharing expo-linking
npm install react-native-toast-message
```

**Added toast component for better user feedback.** Still keeping it simple - no forms library, no validation library, no charts library yet.

#### 3. Setup Folders
```
/app
  /(tabs)
    index.tsx          # Dashboard
    tenants.tsx        # Tenants List
    expenses.tsx       # Expenses List
    contacts.tsx       # Artisan Contacts
  /tenant
    add.tsx
    [id].tsx
  /expense
    add.tsx
  /contact
    add.tsx
    edit/
      [id].tsx
/lib
  storage.ts           # All storage functions in ONE file
  types.ts             # Data types
/constants
  Colors.ts
```

**No complex folder structure.** Keep it flat and simple.

#### 4. Create Colors
```typescript
// constants/Colors.ts
export const Colors = {
  primary: '#4F46E5',
  secondary: '#EC4899',
  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  textLight: '#64748B',
  success: '#22C55E',
  error: '#F43F5E',
  border: '#E2E8F0',
};
```

#### 5. Create Storage Helper (ONE file)
```typescript
// lib/storage.ts
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  TENANTS: '@tenants',
  EXPENSES: '@expenses',
  CONTACTS: '@contacts',
};

export const storage = {
  // Get all tenants
  getTenants: async () => {
    const data = await AsyncStorage.getItem(KEYS.TENANTS);
    return data ? JSON.parse(data) : [];
  },
  
  // Save all tenants
  saveTenants: async (tenants) => {
    await AsyncStorage.setItem(KEYS.TENANTS, JSON.stringify(tenants));
  },
  
  // Get all expenses
  getExpenses: async () => {
    const data = await AsyncStorage.getItem(KEYS.EXPENSES);
    return data ? JSON.parse(data) : [];
  },
  
  // Save all expenses
  saveExpenses: async (expenses) => {
    await AsyncStorage.setItem(KEYS.EXPENSES, JSON.stringify(expenses));
  },
  
  // Get all contacts
  getContacts: async () => {
    const data = await AsyncStorage.getItem(KEYS.CONTACTS);
    return data ? JSON.parse(data) : [];
  },
  
  // Save all contacts
  saveContacts: async (contacts) => {
    await AsyncStorage.setItem(KEYS.CONTACTS, JSON.stringify(contacts));
  },
};
```

**One storage file. Simple CRUD. That's it.**

#### 6. Setup Toast Component

Add to root layout (`/app/_layout.tsx`):
```typescript
import Toast from 'react-native-toast-message';

export default function RootLayout() {
  return (
    <>
      {/* Your existing layout */}
      <Toast />
    </>
  );
}
```

**Simple toast setup. Use throughout app for feedback.**

**Deliverable:** App runs with empty tabs and toast component ready

---

## Phase 1: Tenant Data & List (Days 3-4)

### Goal: Display and add tenants

### Data Model
```typescript
// lib/types.ts
interface Tenant {
  id: string;
  name: string;
  property: string;
  annualRent: number;
  dueDate: string;
  phone: string;
  status: 'paid' | 'pending';
}
```

**Simple. No extra fields for MVP.**

### Day 3: Tenants List Screen

File: `/app/(tabs)/tenants.tsx`

```typescript
- Fetch tenants from storage
- Show in FlatList
- Each card shows: name, property, rent, status badge
- "Add" button at top
- Empty state if no tenants
```

**UI:**
- Use React Native's built-in components
- `View`, `Text`, `FlatList`, `TouchableOpacity`
- No custom card components yet
- Keep styling inline for now

### Day 4: Add Tenant Screen

File: `/app/tenant/add.tsx`

```typescript
Form fields:
1. Name (TextInput)
2. Property (TextInput)
3. Annual Rent (TextInput with keyboardType="numeric")
4. Due Date (Button → opens native DatePicker)
5. Phone (TextInput)

On Save:
- Create tenant object with random ID
- Add to tenants array
- Save to storage
- Go back
```

**No validation library.** Just check if name and rent are filled.

**Deliverable:** Can view tenant list and add new tenants

---

## Phase 2: Tenant Management (Days 5-6)

### Goal: Complete tenant CRUD operations

### Day 5: Tenant Detail Screen

File: `/app/tenant/[id].tsx`

```typescript
Display:
- All tenant info
- "Mark as Paid" / "Mark as Pending" button
- "Edit" button
- "Delete" button (with Alert.alert confirmation)
```

**That's it.** No fancy UI. Just buttons and text.

### Day 6: Edit Tenant

Copy Add screen, pre-fill fields, update instead of create.

**Deliverable:** Full tenant CRUD working

---

## Phase 3: Expenses (Days 7-8)

### Goal: Track property expenses

### Data Model
```typescript
interface Expense {
  id: string;
  description: string;
  amount: number;
  date: string;
  property: string;
  status: 'paid' | 'pending';
}
```

### Day 7: Expenses List

File: `/app/(tabs)/expenses.tsx`

```typescript
- Show all expenses
- Newest first
- Show: description, amount, date
- Tap to toggle paid/pending
- "Add" button
```

### Day 8: Add/Edit Expense

File: `/app/expense/add.tsx`

```typescript
Fields:
1. Description
2. Amount
3. Date (DatePicker)
4. Property (optional)

Simple form. No fancy stuff.
```

**Deliverable:** Expenses working

---

## Phase 4: Dashboard (Days 9-10)

### Goal: Display key metrics and statistics

### Day 9-10: Dashboard

File: `/app/(tabs)/index.tsx`

```typescript
Show:
1. Total Tenants (count)
2. Pending Payments (count)
3. Expected Revenue (sum of all annual rents)
4. Collected Revenue (sum of paid tenant rents)
5. Total Expenses (sum of all expenses)

Calculate on every render. No caching.
```

**Keep it simple:**
- Just numbers in cards
- No charts
- No fancy animations
- Use basic View components

**Deliverable:** Dashboard shows correct statistics

---

## Phase 5: Artisan Contacts (Days 11-12)

### Goal: Manage artisan contacts with full CRUD

### Day 11-12: Artisan Contacts

Files: `/app/(tabs)/contacts.tsx`, `/app/contact/add.tsx`, and `/app/contact/edit/[id].tsx`

```typescript
Data Model:
interface Contact {
  id: string;
  name: string;
  service: string;
  phone: string;
}

List:
- Show all contacts
- Tap name to call (using Linking.openURL)
- "Add" button
- Swipe or long press for edit/delete options
- Empty state if no contacts

Add Form:
- Name, Service, Phone
- Save and go back
- Show success toast

Edit Form:
- Pre-fill existing contact data
- Update and go back
- Show success toast

Delete:
- Confirmation alert
- Remove from storage
- Show success toast
```

**Full CRUD for contacts with toast feedback.**

**Deliverable:** Can add/edit/delete/call contacts with toast notifications

---

## Phase 6: Reminder Letters (Days 13-14)

### Goal: Generate and share PDF reminder letters

### Day 13-14: Reminder Letter

File: `/app/reminder/[id].tsx`

```typescript
- Get tenant by ID
- Create simple HTML template:

const html = `
  <h1>Rent Payment Reminder</h1>
  <p>Dear ${tenant.name},</p>
  <p>Your annual rent of ₦${tenant.annualRent} is due on ${tenant.dueDate}.</p>
  <p>Property: ${tenant.property}</p>
  <p>Thank you.</p>
`;

- Use expo-print to create PDF
- Use expo-sharing to share
```

**No preview.** Just generate and share immediately.

**Deliverable:** Can generate and share PDF reminder letters

---

## Phase 7: Polish & Testing (Days 15-18)

### Goal: Final polish and comprehensive testing

### Day 15-16: UI Polish

**Do these ONLY:**
1. Add loading spinner when fetching data
2. Replace Alert.alert with toast messages for better UX
3. Make sure all buttons are clearly labeled
4. Add icons to tabs (use Expo's built-in icons)
5. Consistent spacing (use same padding everywhere: 16)
6. Setup toast component in root layout

**Skip:**
- ❌ Custom animations
- ❌ Haptic feedback
- ❌ Complex loading states
- ❌ Multiple toast types (just success/error)

### Day 17-18: Testing

**Test:**
1. Add 5 tenants → works?
2. Mark as paid → updates?
3. Add 5 expenses → works?
4. Dashboard calculates correctly?
5. Generate PDF → shares?
6. Delete tenant → actually deletes?
7. Close app → reopen → data still there?

**Fix bugs. That's it.**

**Deliverable:** Working app, no crashes

---

#
## Simple Code Patterns

### Storage Pattern
```typescript
// Get all
const tenants = await storage.getTenants();

// Add one
tenants.push(newTenant);
await storage.saveTenants(tenants);

// Update one
const updated = tenants.map(t => t.id === id ? {...t, ...changes} : t);
await storage.saveTenants(updated);

// Delete one
const filtered = tenants.filter(t => t.id !== id);
await storage.saveTenants(filtered);
```

**That's it. Same pattern for everything.**

### Form Pattern
```typescript
import Toast from 'react-native-toast-message';

const [name, setName] = useState('');
const [rent, setRent] = useState('');

const handleSave = async () => {
  if (!name || !rent) {
    Toast.show({
      type: 'error',
      text1: 'Error',
      text2: 'Please fill all fields'
    });
    return;
  }
  
  const tenant = {
    id: Date.now().toString(),
    name,
    property,
    annualRent: parseFloat(rent),
    status: 'pending',
  };
  
  const tenants = await storage.getTenants();
  tenants.push(tenant);
  await storage.saveTenants(tenants);
  
  Toast.show({
    type: 'success',
    text1: 'Success',
    text2: 'Tenant added successfully'
  });
  
  router.back();
};
```

**Simple state, simple save, toast feedback, simple navigation.**

### List Pattern
```typescript
const [tenants, setTenants] = useState([]);

useEffect(() => {
  loadTenants();
}, []);

const loadTenants = async () => {
  const data = await storage.getTenants();
  setTenants(data);
};

return (
  <FlatList
    data={tenants}
    renderItem={({item}) => <TenantCard tenant={item} />}
  />
);
```

**Load, display, done.**

### Contact CRUD Pattern
```typescript
// Add Contact
const handleAddContact = async () => {
  const contact = {
    id: Date.now().toString(),
    name,
    service,
    phone,
  };
  
  const contacts = await storage.getContacts();
  contacts.push(contact);
  await storage.saveContacts(contacts);
  
  Toast.show({
    type: 'success',
    text1: 'Success',
    text2: 'Contact added successfully'
  });
};

// Edit Contact
const handleEditContact = async (id, updates) => {
  const contacts = await storage.getContacts();
  const updated = contacts.map(c => c.id === id ? {...c, ...updates} : c);
  await storage.saveContacts(updated);
  
  Toast.show({
    type: 'success',
    text1: 'Success',
    text2: 'Contact updated successfully'
  });
};

// Delete Contact
const handleDeleteContact = async (id) => {
  Alert.alert(
    'Delete Contact',
    'Are you sure you want to delete this contact?',
    [
      { text: 'Cancel', style: 'cancel' },
      { 
        text: 'Delete', 
        style: 'destructive',
        onPress: async () => {
          const contacts = await storage.getContacts();
          const filtered = contacts.filter(c => c.id !== id);
          await storage.saveContacts(filtered);
          
          Toast.show({
            type: 'success',
            text1: 'Success',
            text2: 'Contact deleted successfully'
          });
        }
      }
    ]
  );
};
```

**Simple CRUD with confirmation and toast feedback.**

---

## MVP Success Checklist

Before submitting:

**Must Have:**
- [ ] Can add tenant
- [ ] Can see tenant list
- [ ] Can mark paid/pending
- [ ] Can delete tenant
- [ ] Can add expense
- [ ] Can see expense list
- [ ] Dashboard shows correct numbers
- [ ] Can generate and share PDF reminder
- [ ] Can add, edit, delete, and call contacts
- [ ] Toast notifications work for all CRUD operations
- [ ] Data persists after closing app
- [ ] App doesn't crash

**Nice to Have (Skip for now):**
- ~~Charts~~
- ~~Edit contacts~~
- ~~Custom animations~~
- ~~Advanced analytics~~
- ~~Notification system~~

---

## Key Principles

**1. Use React Native Basics**
- TextInput, View, Text, FlatList, TouchableOpacity
- StyleSheet for styles
- No custom components until needed

**2. One Feature at a Time**
- Finish tenants completely before expenses
- Don't jump between features

**3. Manual Testing is Enough (user will do that)**
- Open app, try features, fix bugs
- No automated testing for MVP

**4. Build for One User**
- Your own device
- Your own data
- Make it work for you first

**5. Skip the Nice-to-Haves**
- No animations
- No fancy transitions
- No complex validations
- No charts
- No analytics beyond basic numbers

---