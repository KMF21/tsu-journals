/**
 * Separate root layout for the Studio so the public site's styles and
 * live-content listener never load inside the editor.
 */
export default function StudioRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
