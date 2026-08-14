# Review Access Reminder — Visual Verification

## Desktop

The person profile clearly announces **“Review access: 1 share link expires within 3 days”** immediately below the site header. The prompt gives a compact explanation and an adjacent **Review access** action. In the Share with SLP section, the exact expiring link displays its expiry status and a dedicated **Review access before this link expires** control beside copy, renew, and revoke actions.

## Phone

At 390px wide, the reminder wraps within the alert without horizontal overflow. The action remains visible in the alert, and the share-link card preserves separate touch targets for copy, renew, revoke, and access review. The page’s card stack and footer remain legible at the tested width.

## Authenticated functional coverage

The authenticated browser test creates a temporary profile and share link expiring in two days, verifies the banner and its management anchor, opens the per-link review panel, confirms both **Renew for 30 days** and **Revoke access**, captures both viewports, and deletes all test data afterward.
