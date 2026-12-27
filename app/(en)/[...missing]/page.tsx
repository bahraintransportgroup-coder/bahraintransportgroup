import { notFound } from 'next/navigation';

/** Unknown URLs land here so the 404 page renders inside the normal site layout. */
export default function MissingPage() {
  notFound();
}
