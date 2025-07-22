# Interview Questionnaire Generator

## Overview

This is a Korean interview questionnaire generation tool that helps product managers, designers, and entrepreneurs create high-quality customer interview questions. The application uses AI (OpenAI) to generate structured questionnaires based on user input about their project context and interview goals.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

The application follows a modern full-stack architecture with a clear separation between frontend and backend components:

### Frontend Architecture
- **Framework**: React 18 with TypeScript
- **Styling**: Tailwind CSS with shadcn/ui component library
- **State Management**: React Query (TanStack Query) for server state, local React state for UI state
- **Routing**: Wouter for lightweight client-side routing
- **Form Handling**: React Hook Form with Zod validation
- **Build Tool**: Vite for fast development and optimized builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript throughout the stack
- **API Design**: RESTful API with clear endpoint structure
- **Data Validation**: Zod schemas for type-safe data validation
- **Development**: Hot reload support with Vite integration

## Key Components

### 1. Multi-Step Wizard Interface
The application uses a step-by-step wizard approach to gather user requirements:
- **Step 1**: Interview purpose selection (discovery vs validation)
- **Step 2**: Detailed goal selection based on chosen purpose
- **Step 3**: Project details and target user information
- **Step 4**: Generated questionnaire display and editing

### 2. AI-Powered Question Generation
- Integrates with OpenAI GPT-4o for intelligent question generation
- Context-aware prompting based on user inputs
- Generates questions categorized into four types:
  - Rapport building questions
  - Background understanding questions
  - Core exploration questions
  - Closing questions

### 3. Question Management System
- Full CRUD operations on generated questions
- Real-time editing capabilities
- Add custom questions to any category
- Export functionality (copy to clipboard, download as TXT)

### 4. Responsive UI Components
- Mobile-first design with responsive breakpoints
- Accessible UI components from shadcn/ui
- Korean language support with Noto Sans KR font
- Toast notifications for user feedback

## Data Flow

1. **User Input Collection**: Multi-step wizard collects user requirements
2. **Data Validation**: Zod schemas validate input data on both client and server
3. **AI Processing**: Server sends structured prompt to OpenAI API
4. **Response Processing**: AI-generated questions are parsed and structured
5. **Storage**: Questionnaire data is stored in memory (MemStorage implementation)
6. **Client Update**: Generated questionnaire is returned to client for display/editing

## External Dependencies

### Core Dependencies
- **OpenAI API**: For AI-powered question generation
- **Radix UI**: Accessible UI primitives underlying shadcn/ui components
- **Drizzle ORM**: Database ORM (configured for PostgreSQL)
- **Neon Database**: Serverless PostgreSQL (based on connection string usage)

### Development Dependencies
- **Vite**: Build tool and development server
- **TypeScript**: Type safety across the stack
- **ESBuild**: Fast bundling for production builds

## Deployment Strategy

### Development
- Vite development server with hot module replacement
- Express server with TypeScript compilation via tsx
- Environment-based configuration for different stages

### Production Build
- Frontend: Vite builds optimized static assets
- Backend: ESBuild creates bundled Node.js application
- Unified build output in `dist/` directory

### Environment Configuration
- Database connection via `DATABASE_URL` environment variable
- OpenAI API key via environment variables
- Replit-specific optimizations and banner integration

### Storage Strategy
The application currently uses in-memory storage (MemStorage) but is architected to support database persistence:
- Interface-based storage abstraction (IStorage)
- Drizzle ORM schema defined for PostgreSQL
- Migration support configured
- Easy swap from memory to database storage

This architecture supports both rapid prototyping with memory storage and production deployment with persistent database storage.