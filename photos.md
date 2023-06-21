---
layout: default
title: "Photos"
permalink: "/photos/"
---

<div class="w-full mx-auto">
  {% include heading.html heading=page.title %}

{% for photo in site.photos %}

  <hr class="border-black">
  <div class="my-3 md:my-4 font-medium font-serif">
    <a href="{{ photo.url | relative_url }}" class="hover:text-blue-text">
      <h2 class="text-lg md:text-xl mb-1">{{ photo.title }}</h2>
    </a>
  </div>
  {% endfor %}
</div>
