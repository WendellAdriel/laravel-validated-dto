---
layout: home

hero:
  name: Validated DTO
  text: Typed, validated data for Laravel
  tagline: Define the data shape once, validate it with the rules you already know, and pass typed objects between requests, jobs, commands, and services.
  image:
    src: /hero.webp
    alt: Validated DTO for Laravel PHP
  actions:
    - theme: brand
      text: Get started
      link: /getting-started/installation
    - theme: alt
      text: Overview
      link: /overview
    - theme: alt
      text: Type casting
      link: /type-casting/introduction

features:
  - title: Laravel validation rules
    details: Validate DTOs with the same rules, messages, and attribute names you use in Form Requests, or declare them next to each property with the Rules attribute.
  - title: Typed properties
    details: Read validated data from public PHP properties, with casts for scalars, enums, collections, models, and nested DTOs.
  - title: Built from anywhere
    details: Create DTOs from a request, an array, JSON, a model, or a console command, so every entry point shares one data contract.
  - title: Generators included
    details: Run make:dto to scaffold a class, with --simple for DTOs without validation and --resource for API response objects.
  - title: Livewire ready
    details: Wireable DTOs move between Livewire requests without losing their types.
  - title: TypeScript definitions
    details: Generate TypeScript types from your DTO classes so the frontend reads the same shape as the backend.
---
