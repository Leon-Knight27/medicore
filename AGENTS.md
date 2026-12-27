# MediCore Project Rules

MediCore is a commercial multi-tenant Hospital Management SaaS.

## Product
- Product name: MediCore
- Initial pilot: Fictional hospital
- Future: Multiple hospitals
- Design: Premium modern healthcare
- Colors: White, blue and teal

## Technology
- Next.js
- TypeScript
- Tailwind CSS
- NestJS backend
- PostgreSQL
- Prisma ORM
- Razorpay payments

## Architecture
- Use modular monolith architecture.
- Keep frontend and backend separated.
- All hospital data must be tenant-scoped.
- Enforce authorization on the server.
- Use reusable components.
- Maintain strong TypeScript types.

## Security
- Never use real patient data during development.
- Never expose secrets in source code.
- Never trust client-submitted prices.
- Never trust browser redirects as payment confirmation.
- Maintain audit logs for sensitive operations.
- Preserve financial records.

## Design
- Premium healthcare appearance.
- White, navy blue and teal.
- Responsive layouts.
- Accessible components.
- Professional typography.
- Consistent spacing.
