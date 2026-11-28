TRUSS — LOCAL WIREFRAME PROTOTYPE

PREVIEW

In VS Code, open the workspace-level index.html and select Go Live. This loads the prototype from dist at the site root.

Alternatively, open a terminal in dist and run:
  python -m http.server 4173

Then open http://localhost:4173. Use a current browser; the prototype uses local storage and browser image/file APIs.

SCREENS AND FLOWS

The mobile-first prototype includes the Home feed, Search and filters, events, venues, artists, maps, post details and comments, crew circles, member profile previews with Activity/About/Circles sections, Follow and local Message actions, profile editing, notifications, settings, and local preview flows for posts, events, and spots. The bottom navigation is available throughout the main screens.

DESIGN SYSTEM

Shared visual tokens are defined at the top of dist/app.css and used across screens: warm off-white canvas, white content surfaces, charcoal text, Truss orange accents, neutral chips, and consistent control/card radii. The prototype follows the colors and component language visible in the Truss Showcase Figma file.

DEMO LIMITATIONS

Changes are stored only in this browser. Sign-in, public publishing, cloud sync, real maps/geolocation, messaging delivery, moderation, ticket inventory, reservations with organizers, and payments are not connected. Sample listings and metrics are illustrative and are not verified.

The local PNG previews in dist/assets are captured from the supplied Truss Showcase Figma file because original image exports were not available. Replace them with original Figma exports for full-resolution source images.
