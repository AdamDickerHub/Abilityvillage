# Mobile Usability Verification

## Phone-sized checks

On August 14, 2026, the public home page and directory were reviewed at a 390 × 844 viewport. The mobile hamburger is visible at the upper-right edge of the white header row, separated from the logo, and remains within the viewport. The directory view also retains the same visible mobile trigger above the global directory header.

The listing-detail action regression uses a real professional record with a website and phone number. It verifies that **Visit Website**, **Call Now**, and **Close** have equal widths, equal heights, and shared top alignment; it also verifies that the action row is below the hamburger control.

| Surface | Verified result |
|---|---|
| Homepage | Hamburger visible at the top-right on a 390px phone layout. |
| Directory | Hamburger visible above the directory search interface. |
| Listing details | The three bottom actions share an equal 76px minimum height and equal grid columns without overlapping mobile controls. |
