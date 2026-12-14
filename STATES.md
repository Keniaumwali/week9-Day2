# Week 9 - Day 2: Loading, Error and Empty State Patterns

## Project Overview

This project demonstrates loading, success, empty, error, refreshing, and stale-with-error states in a mini-shop application built with React.

The application retrieves product information from the DummyJSON API.

## 1. Loading State

Skeleton placeholders are displayed while products are being retrieved.

**Component:** `ProductGridSkeleton`

![Loading State](screenshots/01-loading.png)

## 2. Success State

Products are displayed successfully with their images, names, and prices.

![Success State](screenshots/02-success.png)

## 3. Empty State

A helpful message is displayed when a search returns no matching products.

**Component:** `EmptyState`

![Empty State](screenshots/03-empty.png)

The application also demonstrates:
- First use: Your cart is empty.
- No results: No search results.
- Completed: All orders delivered.

## 4. Error State

An error message and a Try Again button appear when the application cannot retrieve products.

**Component:** `ErrorState`

![Error State](screenshots/04-error.png)

## 5. Refreshing State

Previous products remain visible with reduced opacity while new products are loading. A delayed refreshing indicator appears after 300 milliseconds.

**Components:** `RefreshingBadge`, `useDelayedFlag`

![Refreshing State](screenshots/05-refreshing.png)

## 6. Stale-with-Error State

When refreshing fails, previous products remain visible with an error message and a Try Again option.

![Stale with Error State](screenshots/06-stale-with-error.png)

## 7. Error Boundary State

Error Boundaries catch rendering errors and display a fallback interface instead of allowing the application or Reviews Widget to crash.

**Components:** `ErrorBoundary`, `WidgetFallback`

![Error Boundary State](screenshots/07-error-boundary.png)

## 8. Accessibility

The application uses `aria-live="polite"` to announce product loading and status changes to assistive technologies.

Other accessibility features include:
- Accessible labels for search and category controls.
- `role="status"` for loading indicators.
- `role="alert"` for error messages.
- Screen-reader-only status text.

## 9. Testing

The following tests were performed:

- Product loading and display.
- Product search.
- Category filtering.
- Refreshing when changing categories.
- Server error and retry.
- Invalid API endpoint (404).
- Offline network behavior.
- Recovery after restoring the internet connection.
- Reviews Error Boundary.
- Application-level Error Boundary.
- Empty search results.

## Conclusion

The mini-shop application demonstrates the main loading, error, refreshing, and empty-state patterns required for Week 9 - Day 2.