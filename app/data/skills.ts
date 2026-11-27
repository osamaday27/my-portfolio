import type { SkillGroup } from '~/types'

export const skillGroups: SkillGroup[] = [
  {
    title: 'الواجهة الخلفية',
    description: 'أنظمة تفاعلية سريعة وسهلة الصيانة.',
    skills: [
      { name: 'PHP', icon: 'logos:php' },
      { name: 'Laravel', icon: 'logos:laravel' },
      { name: 'Livewire', icon: 'ph:lightning-bold' },
      { name: 'MySQL', icon: 'logos:mysql-icon' },
    ],
  },
  {
    title: 'الواجهة الأمامية',
    description: 'واجهات سريعة التحميل وصديقة لمحركات البحث.',
    skills: [
      { name: 'Vue', icon: 'logos:vue' },
      { name: 'Nuxt', icon: 'logos:nuxt-icon' },
      { name: 'JavaScript', icon: 'logos:javascript' },
      { name: 'TypeScript', icon: 'logos:typescript-icon' },
    ],
  },
  {
    title: 'أدوات وسير العمل',
    description: 'من التصميم إلى النشر بدون فجوات.',
    skills: [
      { name: 'Git', icon: 'logos:git-icon' },
      { name: 'Figma', icon: 'logos:figma' },
      { name: 'Flutter', icon: 'logos:flutter' },
      { name: 'Docker', icon: 'logos:docker-icon' },
    ],
  },
]
