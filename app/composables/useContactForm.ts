import { profile } from '~/data/profile'

interface ContactFields {
  name: string
  email: string
  message: string
}

type ContactErrors = Partial<Record<keyof ContactFields, string>>

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}
  if (fields.name.trim().length < 2) errors.name = 'من فضلك اكتب اسمك.'
  if (!EMAIL_PATTERN.test(fields.email.trim())) errors.email = 'البريد الإلكتروني غير صحيح.'
  if (fields.message.trim().length < 10) errors.message = 'اكتب تفاصيل أكثر عن مشروعك (10 أحرف على الأقل).'
  return errors
}

function buildMailto({ name, email, message }: ContactFields): string {
  const subject = `مشروع جديد من ${name.trim()}`
  const body = `${message.trim()}\n\n— ${name.trim()} (${email.trim()})`
  return `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

/**
 * Contact form state + validation.
 * There is no backend: on submit the visitor's mail client opens
 * with a pre-filled message addressed to the portfolio owner.
 */
export function useContactForm() {
  const fields = reactive<ContactFields>({ name: '', email: '', message: '' })
  const errors = ref<ContactErrors>({})
  const submitted = ref(false)

  function submit() {
    errors.value = validate(fields)
    if (Object.keys(errors.value).length > 0) return

    window.location.href = buildMailto(fields)
    submitted.value = true
  }

  return { fields, errors, submitted, submit }
}
