# Navigation and Utility Controls — v2.3

- Primary navigation labels are uppercase through CSS, preserving accessible text casing.
- Search, dark-mode and language controls are siblings of the primary navigation, not children of the collapsible mobile menu. They remain visible when the mobile menu is closed.
- The three controls have independent hit areas and deliberate spacing; a subtle separator distinguishes the utility group from primary navigation.
- Search opens a search field and uses the browser's in-page text find. It is page-local search, not a site-wide index.
- The language control remains a limited interface-label demonstration. It translates selected navigation labels only; complete French page translations are not included.
- Dark mode continues to persist the user's preference in local storage.

Responsive layout has been checked structurally at desktop, tablet and mobile CSS breakpoints. A live-browser visual QA pass remains necessary after deployment.
