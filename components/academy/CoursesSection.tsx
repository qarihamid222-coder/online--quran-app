import { COURSES } from '@/lib/academy/courses';
import { SECTION_IDS } from '@/lib/academy/sections';
import { CourseCard } from './CourseCard';
import { getMessages } from '@/lib/i18n/server';
import { SectionHeading } from './SectionHeading';

export async function CoursesSection() {
  const { t } = await getMessages();
  return (
    <section
      id={SECTION_IDS.courses}
      className="bg-surface relative scroll-mt-16 px-4 py-20 sm:px-6 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="via-accent/60 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent"
      />
      <div
        aria-hidden="true"
        className="pattern-islamic absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_45%)] opacity-40"
      />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={t.courses.eyebrow}
          title={t.courses.title}
          description={t.courses.description}
        />
        <ul className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {COURSES.map((course) => (
            <CourseCard key={course.slug} course={course} />
          ))}
        </ul>
      </div>
    </section>
  );
}
