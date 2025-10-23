# **App Name**: CanteenAI

## Core Features:

- Facial Recognition: Use InsightFace to identify employees via live camera feed.
- Meal Selection UI: Allow employees to select meals from a menu displayed in the UI.
- Time-Based Meal Availability: Restrict meal options based on the current time, as defined in the system (e.g., lunch only between 11 AM and 2 PM).
- Transaction Recording: Record all meal transactions with employee ID, meal type, and timestamp to a MSSQL database.
- Daily Limit Enforcement: Enforce daily limits on services like Tamween and Laundry, allowing each employee only one request per day using database records as a tool.
- Employee Information Display: Show employee name and available meal credits upon successful facial recognition.
- Transaction History: Show the employee's recent transaction history to allow for confirmation of correct transactions

## Style Guidelines:

- Primary color: Forest green (#388E3C) to evoke a sense of nature and freshness, nodding to the canteen environment and balanced nutrition.
- Background color: Very light green (#F1F8E9), subtly tinted to harmonize with the primary color, providing a soft, neutral backdrop that ensures readability.
- Accent color: Soft orange (#FFB74D), a color shifted slightly to the left on the color wheel, but lighter and less saturated. Use for interactive elements to add a friendly, inviting touch without overwhelming the overall scheme.
- Body and headline font: 'PT Sans' for a modern and warm feel.
- Code font: 'Source Code Pro' for displaying any code snippets or technical information.
- Use clear, simple icons to represent meal types and services, ensuring quick identification.
- Subtle animations on facial recognition and transaction confirmations to provide user feedback without being intrusive.