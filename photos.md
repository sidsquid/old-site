---
layout: default
title: "Photos"
permalink: "/photos/"
---

<div class="w-full mx-auto">
  {% include heading.html heading=page.title %}

{% for photo in site.photos %}

  <div class="my-3 md:my-3">
    <a href="{{ photo.url | relative_url }}" class="hover:underline">
      <h2 class="md:text-lg">{{ photo.title }}</h2>
    </a>
  </div>
  {% endfor %}
</div>
