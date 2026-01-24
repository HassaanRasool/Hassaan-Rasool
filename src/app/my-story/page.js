
import MyStory from '@/components/MyStory';

export const metadata = {
  title: "My Story | Hassaan - FullStack Developer",
  description: "Discover the journey of Hassaan, a passionate FullStack web developer specializing in React, Next.js, TypeScript, and modern web technologies. Learn about his experiences, skills, and dedication to building exceptional web applications.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#ffffff",
};

export default function MyStoryPage() {
    return (
        <>
            <MyStory />
        </>
    );
}