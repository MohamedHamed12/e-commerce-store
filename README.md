# E-commerce Platform - Frontend Architecture & Specifications

## 🏗️ Architecture Overview

### Tech Stack
- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS + shadcn/ui components
- **State Management**: Zustand + React Query (TanStack Query)
- **Forms**: React Hook Form + Zod validation
- **HTTP Client**: Axios with interceptors
- **Authentication**: JWT (access + refresh tokens)

---

## 📁 Project Structure

```
src/
├── app/
│   ├── (auth)/
│   │   ├── login/
│   │   ├── register/
│   │   └── forgot-password/
│   ├── (shop)/
│   │   ├── page.tsx                 # Homepage
│   │   ├── products/
│   │   │   ├── page.tsx             # Product listing
│   │   │   └── [id]/page.tsx        # Product detail
│   │   ├── cart/
│   │   ├── checkout/
│   │   └── orders/
│   └── (admin)/
│       └── dashboard/
│           ├── page.tsx
│           ├── products/
│           ├── orders/
│           ├── categories/
│           └── brands/
├── components/
│   ├── ui/                          # shadcn components
│   ├── layouts/
│   ├── shop/
│   └── admin/
├── lib/
│   ├── api/                         # API client & endpoints
│   ├── hooks/                       # Custom React hooks
│   ├── stores/                      # Zustand stores
│   ├── utils/                       # Utility functions
│   └── validators/                  # Zod schemas
├── types/
│   └── api.ts                       # API type definitions
└── constants/
```

---

## 🛒 Customer-Facing Frontend

### 1. Homepage

**Features:**
- Hero section with promotional banner
- Top-selling products carousel
- Categories grid with images
- Brand showcase
- Featured deals section

**Key Components:**
```typescript
- HeroSlider (auto-rotating banners)
- ProductCarousel (horizontal scroll)
- CategoryGrid (responsive grid layout)
- BrandSlider
- NewsletterSignup
```

### 2. Product Listing Page

**Features:**
- Advanced filtering (category, brand, color, size, stock, price range)
- Sorting options (price, popularity, rating, newest)
- Search functionality with debouncing
- Pagination with infinite scroll option
- Grid/List view toggle
- Quick view modal

**Key Components:**
```typescript
<ProductFilters>
  - PriceRangeSlider
  - CheckboxGroup (categories, brands, colors, sizes)
  - StockFilter
</ProductFilters>

<ProductGrid>
  - ProductCard (image, title, price, rating, quick add)
  - LoadMoreButton
</ProductGrid>
```

**State Management:**
```typescript
// useProductFilters hook
{
  filters: {
    category?: string[];
    brand?: string[];
    color?: string[];
    size?: string[];
    priceRange?: [number, number];
    inStock?: boolean;
  },
  sort: 'price_asc' | 'price_desc' | 'popular' | 'rating',
  page: number,
  pageSize: number
}
```

### 3. Product Detail Page

**Features:**
- Image gallery with zoom
- Product specifications
- Size/color selector
- Quantity selector
- Add to cart with animation
- Related products
- Customer reviews & ratings
- Stock availability indicator

**Key Components:**
```typescript
<ProductImageGallery images={product.images} />
<ProductInfo>
  - BreadcrumbNav
  - ProductTitle & Rating
  - PriceDisplay (with discount badge)
  - VariantSelector (size, color)
  - QuantityInput
  - AddToCartButton
  - WishlistButton
</ProductInfo>
<ProductTabs>
  - DescriptionTab
  - SpecificationsTab
  - ReviewsTab
</ProductTabs>
<RelatedProducts />
```

### 4. Shopping Cart

**Features:**
- Cart items with thumbnails
- Quantity adjustment
- Remove items
- Cart summary (subtotal, tax, shipping, total)
- Apply coupon codes
- Continue shopping / Proceed to checkout

**State Management (Zustand):**
```typescript
interface CartStore {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}
```

### 5. Checkout Flow

**Multi-step process:**
1. **Shipping Information** (address, phone)
2. **Payment Method** (integrate payment gateway)
3. **Order Review**
4. **Order Confirmation**

**Form Validation:**
```typescript
// Zod schemas
const shippingSchema = z.object({
  shipping_address: z.string().min(10),
  phone_number: z.string().regex(/^\+?[1-9]\d{1,14}$/),
});
```

### 6. Order Management

**Features:**
- Order history with status badges
- Order details view
- Track order status
- Cancel order (if status allows)
- Reorder functionality

**Order Status Display:**
```typescript
enum OrderStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  SHIPPED = 'shipped',
  DELIVERED = 'delivered',
  CANCELLED = 'cancelled'
}
```

---

## 🎛️ Admin Dashboard

### Dashboard Layout

```typescript
<AdminLayout>
  <Sidebar>
    - Dashboard Overview
    - Products Management
    - Orders Management
    - Categories
    - Brands
    - Customers (future)
    - Analytics (future)
  </Sidebar>
  <MainContent>
    <Header>
      - SearchBar
      - NotificationBell
      - UserProfile
    </Header>
    <PageContent />
  </MainContent>
</AdminLayout>
```

### 1. Dashboard Overview

**Metrics Cards:**
- Total Sales (current month)
- Total Orders
- Total Products
- Low Stock Alerts

**Charts:**
- Sales trend (line chart)
- Top-selling products (bar chart)
- Order status distribution (pie chart)
- Revenue by category

**Recent Activity:**
- Latest orders table
- Recent product additions

### 2. Product Management

**List View:**
- Data table with sorting, filtering, pagination
- Columns: Image, Name, Category, Brand, Price, Stock, Actions
- Bulk actions (delete, update stock)
- Export to CSV

**Create/Edit Product:**
```typescript
interface ProductFormData {
  name: string;
  factory: string;
  description: string;
  short_description: string;
  price: number;
  category: string; // UUID
  brand?: string; // UUID
  stock: number;
  code?: string;
  size?: string;
  color?: string;
  weight?: string;
  additional_info?: Record<string, any>;
  images: File[]; // Multi-image upload
}
```

**Components:**
```typescript
<ProductForm>
  - ImageUploader (drag & drop, preview)
  - RichTextEditor (for description)
  - CategorySelect (with search)
  - BrandSelect
  - PriceInput (with currency)
  - StockManagement
  - VariantBuilder (size, color)
  - SEOFields (meta title, description)
</ProductForm>
```

### 3. Order Management

**Features:**
- Filterable order list (by status, date range)
- Order details modal/page
- Update order status
- View customer information
- Print invoice
- Refund processing (future)

**Order Detail View:**
```typescript
<OrderDetailPage>
  <OrderHeader>
    - Order ID
    - Status Badge
    - Order Date
    - StatusUpdateDropdown
  </OrderHeader>
  <CustomerInfo />
  <OrderItems>
    - Product list with quantities & prices
    - Subtotal calculation
  </OrderItems>
  <ShippingInfo />
  <PaymentInfo />
  <OrderTimeline>
    - Created
    - Processing
    - Shipped
    - Delivered
  </OrderTimeline>
</OrderDetailPage>
```

### 4. Category Management

**Features:**
- CRUD operations for categories
- Image upload for category
- Hierarchical categories (if needed)
- Drag-and-drop reordering

**Components:**
```typescript
<CategoryManager>
  <CategoryList>
    - CategoryCard (image, name, product count)
    - EditButton
    - DeleteButton
  </CategoryList>
  <CategoryFormDialog>
    - NameInput
    - ImageUploader
    - ParentCategorySelect (optional)
  </CategoryFormDialog>
</CategoryManager>
```

### 5. Brand Management

Similar structure to categories with CRUD operations.

---

## 🔧 Technical Implementation Details

### API Integration Layer

```typescript
// lib/api/client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (add auth token)
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor (handle token refresh)
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      // Attempt token refresh
      const refreshToken = localStorage.getItem('refresh_token');
      if (refreshToken) {
        try {
          const { data } = await axios.post('/accounts/token/refresh/', {
            refresh: refreshToken,
          });
          localStorage.setItem('access_token', data.access);
          error.config.headers.Authorization = `Bearer ${data.access}`;
          return apiClient.request(error.config);
        } catch {
          // Redirect to login
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);
```

### React Query Setup

```typescript
// lib/hooks/useProducts.ts
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export const useProducts = (filters: ProductFilters) => {
  return useQuery({
    queryKey: ['products', filters],
    queryFn: () => api.products.getAll(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useCreateProduct = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (data: ProductFormData) => api.products.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      toast.success('Product created successfully');
    },
  });
};
```

### Authentication Context

```typescript
// lib/contexts/AuthContext.tsx
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  register: (data: RegisterData) => Promise<void>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
```

### Form Validation Examples

```typescript
// lib/validators/product.ts
import { z } from 'zod';

export const productSchema = z.object({
  name: z.string().min(1, 'Name is required').max(255),
  factory: z.string().min(1, 'Factory is required'),
  description: z.string().optional(),
  price: z.number().positive('Price must be positive'),
  category: z.string().uuid('Invalid category'),
  brand: z.string().uuid().optional(),
  stock: z.number().int().min(0, 'Stock cannot be negative'),
  size: z.string().optional(),
  color: z.string().optional(),
});

type ProductFormValues = z.infer<typeof productSchema>;
```

---

## 🎨 UI/UX Considerations

### Responsive Design Breakpoints

```typescript
// tailwind.config.ts
theme: {
  screens: {
    'xs': '475px',
    'sm': '640px',
    'md': '768px',
    'lg': '1024px',
    'xl': '1280px',
    '2xl': '1536px',
  }
}
```

### Key shadcn/ui Components to Use

- `Card` - Product cards, dashboard metrics
- `Table` - Admin data tables
- `Dialog` - Modals, confirmations
- `Form` - All forms with validation
- `Select` - Dropdowns, filters
- `Button` - CTAs, actions
- `Badge` - Status indicators, tags
- `Tabs` - Product details, admin sections
- `Sheet` - Mobile menu, cart sidebar
- `Toast` - Notifications
- `Skeleton` - Loading states
- `Command` - Search functionality

### Performance Optimizations

1. **Image Optimization**: Use Next.js `<Image>` component
2. **Code Splitting**: Dynamic imports for heavy components
3. **Lazy Loading**: Intersection Observer for product cards
4. **Caching**: React Query for server state
5. **Debouncing**: Search inputs
6. **Optimistic Updates**: Cart operations

---

## 🔐 Security Best Practices

1. **XSS Prevention**: Sanitize user inputs
2. **CSRF Protection**: Use tokens for state-changing operations
3. **Secure Storage**: HTTP-only cookies for refresh tokens
4. **Input Validation**: Both client and server-side
5. **Rate Limiting**: Implement on critical endpoints
6. **Role-Based Access**: Admin route protection

```typescript
// middleware.ts (Next.js)
export function middleware(request: NextRequest) {
  const token = request.cookies.get('access_token');
  
  if (request.nextUrl.pathname.startsWith('/admin')) {
    if (!token) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
    // Verify admin role
  }
}
```

---

## 📊 Testing Strategy

- **Unit Tests**: Utility functions, hooks (Vitest)
- **Component Tests**: React Testing Library
- **E2E Tests**: Playwright (checkout flow, admin operations)
- **API Mocking**: MSW (Mock Service Worker)

---

## 🚀 Deployment Checklist

- [ ] Environment variables configuration
- [ ] API base URL setup
- [ ] Build optimization (bundle size analysis)
- [ ] SEO metadata (next-seo package)
- [ ] Analytics integration (Google Analytics/Plausible)
- [ ] Error tracking (Sentry)
- [ ] Performance monitoring (Vercel Analytics)
- [ ] Sitemap generation
- [ ] robots.txt configuration

---

## 📦 Package Dependencies

```json
{
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "typescript": "^5.0.0",
    "@tanstack/react-query": "^5.0.0",
    "axios": "^1.6.0",
    "zustand": "^4.4.0",
    "react-hook-form": "^7.48.0",
    "zod": "^3.22.0",
    "@hookform/resolvers": "^3.3.0",
    "tailwindcss": "^3.3.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "lucide-react": "^0.263.1",
    "recharts": "^2.10.0",
    "date-fns": "^2.30.0",
    "react-dropzone": "^14.2.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "eslint": "^8.0.0",
    "prettier": "^3.0.0",
    "vitest": "^1.0.0",
    "@testing-library/react": "^14.0.0",
    "playwright": "^1.40.0"
  }
}
```

---

## 🎯 Development Workflow

### Getting Started

```bash
# Clone repository
git clone <repo-url>
cd ecommerce-frontend

# Install dependencies
npm install

# Setup environment variables
cp .env.example .env.local

# Run development server
npm run dev
```

### Git Workflow

1. Feature branches: `feature/cart-functionality`
2. Bug fixes: `fix/checkout-validation`
3. Pull request review before merge
4. Automated testing on CI/CD

### Code Quality

```bash
# Linting
npm run lint

# Type checking
npm run type-check

# Format code
npm run format

# Run tests
npm run test
```

---

## 📚 Additional Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [TanStack Query](https://tanstack.com/query)
- [React Hook Form](https://react-hook-form.com)
- [Zod Validation](https://zod.dev)

---

**Note**: This architecture provides a scalable, maintainable, and performant e-commerce platform. The separation of concerns between customer-facing and admin sections, combined with modern React patterns and TypeScript, ensures code quality and developer experience.