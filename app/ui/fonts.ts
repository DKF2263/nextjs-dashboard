// app/ui/fonts.ts

import { Inter, Lusitana } from 'next/font/google';

// Định nghĩa font Inter (Sử dụng cho toàn bộ dự án)
export const inter = Inter({ subsets: ['latin'] });

// Định nghĩa font Lusitana (Sử dụng cho Acme Logo hoặc tiêu đề)
export const lusitana = Lusitana({
  weight: ['400', '700'],
  subsets: ['latin'],
});