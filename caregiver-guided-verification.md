# Guided Caregiver Hub Verification

## Desktop and phone behavior

The Caregiver Hub now opens with the “Tell us what is happening” pathway. The page presents a short situation question, optional concern chips when appropriate, a simple “What would help most today?” question, and three tailored next-resource cards. At desktop and 390px widths, the controls remain readable and use visible selected states without relying on color alone.

The practical follow-on section gives three concise choices: preparing for an appointment, making a simple care information sheet, and planning for backup help. Each card explains what information to gather and links to an existing Ability Village guide or private planning tool. The guidance makes clear that it is not diagnostic, legal, or eligibility advice and that the starting-guide answers remain in the browser.

## Newsletter confirmation route

The former 404 destination at `/newsletter/confirm` now renders a dedicated, accessible confirmation page. A deliberately invalid test token correctly displays the “This confirmation link is no longer active” state rather than a Not Found page, with return-home and podcast links. The valid confirmation procedure remains server-backed and preserves the one-time confirmation token behavior.
