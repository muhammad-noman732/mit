# MIT Programmer - Mobile App Development Platform

## Overview

MIT Programmer is a full-stack web application built as a modern business website for a mobile app development company specializing in AI-powered Flutter applications. The platform showcases the company's services, team, projects, and provides contact functionality. It's built using a monorepo structure with React frontend, Express backend, PostgreSQL database with Drizzle ORM, and Tailwind CSS with shadcn/ui components.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript and Vite for development
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: Tailwind CSS with shadcn/ui component library using Radix UI primitives
- **State Management**: React Query (TanStack Query) for server state management
- **Forms**: React Hook Form with Zod validation
- **Styling**: CSS variables for theming with light/dark mode support

### Backend Architecture
- **Framework**: Express.js with TypeScript
- **API Structure**: RESTful endpoints for contact forms, newsletter subscriptions, team data, and blog posts
- **Request Handling**: JSON and URL-encoded middleware with custom logging
- **Error Handling**: Centralized error handling with appropriate HTTP status codes
- **Development**: Hot module replacement via Vite integration in development mode

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Schema**: Structured tables for users, contacts, newsletters, team members, and blog posts
- **Validation**: Zod schemas for type-safe data validation
- **Migrations**: Drizzle Kit for database migrations and schema management

### Component Architecture
- **Layout Components**: Modular header, footer, and page layouts
- **Section Components**: Reusable sections like hero, testimonials, pricing, and team previews
- **UI Components**: Comprehensive shadcn/ui component library with consistent design system
- **Form Components**: Integrated form handling with validation and error states

### Authentication & Data Storage
- **Storage Interface**: Abstracted storage layer with in-memory implementation for development
- **Data Models**: Typed interfaces for all data entities (users, contacts, team members, blog posts)
- **Validation**: Schema-based validation using Drizzle-Zod integration

## External Dependencies

### Core Dependencies
- **@neondatabase/serverless**: Neon Database PostgreSQL driver for serverless environments
- **drizzle-orm**: TypeScript ORM for PostgreSQL database operations
- **@tanstack/react-query**: Server state management and data fetching
- **@hookform/resolvers**: Form validation integration with React Hook Form

### UI & Styling
- **@radix-ui/**: Comprehensive suite of accessible UI primitives (dialog, dropdown, navigation, etc.)
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Utility for creating component variants with Tailwind
- **embla-carousel-react**: Carousel component for image/content sliders

### Development Tools
- **vite**: Modern build tool and development server
- **tsx**: TypeScript execution for Node.js development
- **@replit/vite-plugin-runtime-error-modal**: Development error overlay integration
- **esbuild**: Fast JavaScript/TypeScript bundler for production builds

### Session & Security
- **connect-pg-simple**: PostgreSQL session store for Express sessions
- **zod**: Runtime type validation and schema validation library

### Additional Integrations
- **date-fns**: Date manipulation and formatting library
- **cmdk**: Command palette component for enhanced user interactions
- **wouter**: Minimalist routing library for single-page applications