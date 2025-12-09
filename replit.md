# ConferLabs - Laboratory Information System SaaS

## Overview

ConferLabs is a cloud-based Laboratory Information System (LIS) designed for diagnostic laboratories, pathology centers, and hospital labs. The platform streamlines sample tracking, automates test processing, and delivers accurate results faster. Built as a modern SaaS application, it targets both the Indian market (with ABHA/ABDM integration) and international markets (with HIPAA/CAP/CLIA compliance).

The application is a marketing/landing page showcasing the product's features, benefits, and compliance capabilities. It includes region-specific content (India vs. International) and emphasizes precision-driven laboratory management with real-time insights.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Technology Stack:**
- **Framework**: React 18 with TypeScript
- **Routing**: Wouter (lightweight client-side routing)
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Radix UI primitives with shadcn/ui component library
- **State Management**: TanStack React Query for server state
- **Build Tool**: Vite

**Design System:**
- Typography: Inter font family (Google Fonts)
- Color scheme: Healthcare-focused with primary cyan/teal accent colors
- Component library: shadcn/ui (New York style variant)
- Responsive design with mobile-first approach
- Custom CSS variables for theming

**Component Structure:**
- Modular section-based components (HeroSection, FeaturesSection, TestimonialsSection, etc.)
- Reusable UI components from shadcn/ui library
- Region-aware components with conditional rendering for India/International markets
- Example components for development/testing purposes

### Backend Architecture

**Server Framework:**
- Express.js with TypeScript
- ESM module system
- Development and production build configurations

**API Design:**
- RESTful API structure (routes prefixed with `/api`)
- Currently minimal backend implementation (placeholder routes)
- Session-based approach with connect-pg-simple middleware configured
- Request/response logging middleware for API endpoints

**Storage Layer:**
- In-memory storage implementation (MemStorage class) for development
- Interface-based design (IStorage) allowing easy swap to database implementation
- User management methods defined (getUser, getUserByUsername, createUser)

**Development Features:**
- Vite middleware integration for HMR in development
- Custom error overlay for runtime errors
- Replit-specific plugins for development environment

### Data Storage

**Database Configuration:**
- Drizzle ORM configured for PostgreSQL
- Neon Database serverless driver (@neondatabase/serverless)
- Schema location: `shared/schema.ts`
- Migrations directory: `./migrations`

**Schema Design:**
- Users table with UUID primary keys
- Username/password authentication fields
- Drizzle-Zod integration for schema validation

**Current State:**
- Database setup configured but not actively used
- In-memory storage used for current implementation
- Ready for PostgreSQL migration when needed

### Authentication & Authorization

**Current Implementation:**
- Basic user schema defined
- No active authentication flow implemented
- Session infrastructure configured via connect-pg-simple

**Design Approach:**
- Credential-based authentication planned
- Session-based approach (not JWT)
- User data stored with hashed passwords

### External Dependencies

**UI & Component Libraries:**
- Radix UI - Accessible component primitives
- shadcn/ui - Pre-built component library
- Lucide React - Icon library
- class-variance-authority - Component variant handling
- tailwind-merge & clsx - Class name utilities

**Data & Forms:**
- React Hook Form - Form management
- Zod - Schema validation
- TanStack React Query - Server state management
- date-fns - Date manipulation

**Database & ORM:**
- Drizzle ORM - Type-safe SQL query builder
- @neondatabase/serverless - Serverless PostgreSQL driver
- drizzle-kit - Database migration tool
- connect-pg-simple - PostgreSQL session store

**Development Tools:**
- TypeScript - Type safety
- Vite - Build tool and dev server
- esbuild - Production bundler for server
- tsx - TypeScript execution for development
- Replit plugins - Development environment integration

**Fonts & Assets:**
- Google Fonts (Inter) - Typography
- Custom generated images in attached_assets directory
- Favicon support

**Compliance & Regional Features:**
- ABHA/ABDM integration messaging for Indian market
- HIPAA/CAP/CLIA compliance messaging for international market
- Region selector component for market-specific content