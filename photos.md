---
layout: default
title: "Photos"
permalink: "/photos/"
---

<div class="w-full mx-auto">
  {% include heading.html heading=page.title %}

{% for photo in site.photos %}

  <div class="py-2 md:py-2 hover:bg-gray-50">
    <a href="{{ photo.url | relative_url }}" class="">
      <h2 class="">{{ photo.title }}</h2>
    </a>
  </div>
  <hr />
  {% endfor %}
</div>
