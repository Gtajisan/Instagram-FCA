# Design Guidelines Not Applicable

This project is a **backend library/API wrapper** - not a user-facing application with a visual interface. It's a Node.js package that developers will install via npm and use programmatically in their code.

## What This Project Actually Needs:

### 1. **Code Architecture** (Not Visual Design)
- Well-structured modular codebase following fca's architecture pattern
- Clear separation of concerns (login, messaging, media, user operations)
- Promise and callback API patterns for developer flexibility

### 2. **Developer Documentation**
- Comprehensive README.md with installation and quick start
- API method reference documentation (similar to fca's DOCS.md)
- Code examples showing common use cases
- TypeScript definitions for IDE autocomplete

### 3. **File Structure** (Similar to fca)
```
instagram-fca/
├── src/           # Core API methods
├── lib/           # Helper utilities
├── examples/      # Usage examples
├── docs/          # Documentation
├── index.js       # Main entry point
├── index.d.ts     # TypeScript definitions
├── package.json
└── README.md
```

### 4. **No Visual Interface Required**
- This is a library that runs in Node.js backend
- No HTML, CSS, or UI components needed
- No design system, colors, or typography
- Developers interact with it purely through code

## Summary

**Visual design guidelines are not applicable to this project.** This is a developer tool that provides programmatic access to Instagram functionality. The focus should be on clean code architecture, comprehensive API documentation, and developer experience - not visual aesthetics.