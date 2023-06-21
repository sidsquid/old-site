---
layout: default
title: "Writing"
date: 2018-11-28T15:15:34+10:00
permalink: "/writing/"
---

<div class="w-full mx-auto">
  {% include heading.html heading=page.title %}
  
  {% for post in site.posts %}
  <hr class="border-black">
  <div class="my-3 md:my-4">
    {% include summary.html post=post %}
  </div>
  {% endfor %}
</div>
