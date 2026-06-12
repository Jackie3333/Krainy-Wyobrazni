import React from 'react';

export interface NavLink {
  path: string;
  label: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  priceStart?: string;
  color: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  text: string;
  source?: string;
  link?: string;
}