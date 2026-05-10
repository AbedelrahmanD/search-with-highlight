export type Article = {
  id: number;
  title: string;
  date: string;
  content: string;
};

export const articles: Article[] = [
  {
    id: 1,
    title: 'Understanding the difference between grid-template and grid-auto',
    date: 'Oct 09, 2018',
    content: 'With all the new properties related to CSS Grid Layout, one of the distinctions that always confused me was the difference between the grid-template-* and grid-auto-* properties. Specifically the difference between grid-template-rows/columns and grid-auto-rows/columns.'
  },
  {
    id: 2,
    title: 'Re-rendering components in Vue.js',
    date: 'Sep 25, 2019',
    content: 'Sometimes you need to force a component to re-render. There are several ways to do this in Vue, but most of them are considered anti-patterns. We will explore why you might need it and the best way to achieve it using the key attribute.'
  },
  {
    id: 3,
    title: 'A Guide to CSS Flexbox',
    date: 'Jan 12, 2020',
    content: 'Flexbox is a powerful layout module that makes it easy to align and distribute items in a container. It solves many common layout problems like centering, equal heights, and reordering elements without changing the HTML.'
  },
  {
    id: 4,
    title: 'Mastering TypeScript Interfaces',
    date: 'Mar 15, 2021',
    content: 'Interfaces are one of the most powerful features in TypeScript. They allow you to define the shape of objects, ensuring type safety and better code organization across your application.'
  },
  {
    id: 5,
    title: 'Modern Web Design Trends',
    date: 'May 20, 2022',
    content: 'Web design is constantly evolving. From glassmorphism to dark mode and micro-interactions, staying up to date with the latest trends is essential for creating engaging user experiences.'
  },
  {
    id: 6,
    title: 'Building Accessible Forms',
    date: 'Jul 04, 2023',
    content: 'Accessibility is not an afterthought. Learn how to create forms that everyone can use by using semantic HTML, proper labels, and ARIA attributes where necessary.'
  }
];
