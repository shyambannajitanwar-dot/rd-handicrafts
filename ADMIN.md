# RD Handicrafts administration
- Navigate to /admin and use the approved Google owner account.
- The storefront reads a single Firestore catalog document. When the document is absent, the existing 107 products in app/products.ts are the initial catalog. Saving establishes the dynamic catalog; IDs and all existing variants are preserved.
- Preview and production use separate documents (storeCatalogs/preview and storeCatalogs/production), chosen by VERCEL_ENV. Preview changes are not automatically migrated.
- Firestore rules in firestore.rules restrict writes to the verified Google owner and expose only public catalog metadata and product photos. Do not store customer data here.
- Uploaded images are compressed JPEGs, max 750k encoded characters each, immutable separate documents. No billing upgrade or Cloudinary account required. For a larger catalog, migrate media to object storage.
- Products can be hidden/restored instead of permanently deleted; export JSON backup from Overview.
- Orders, customer records, coupon management, review moderation and custom categories are not implemented in this first catalog administration release. Existing WhatsApp flow is unchanged.
