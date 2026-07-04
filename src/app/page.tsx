import { redirect } from 'next/navigation';

// Redirect bare / → /he (default locale)
export default function RootPage() {
  redirect('/he');
}
