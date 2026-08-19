import { redirect } from 'next/navigation'

/** The Categories nav item lands on the combined Categories & Archive page. */
export default function CategoriesIndex() {
  redirect('/ko/archive')
}
