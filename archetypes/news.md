---
title: "{{ replace (replaceRE `^\d{4}-\d{2}(-\d{2})?-` "" .File.ContentBaseName) "-" " " | title }}"
date: {{ .Date | time.Format "2006-01-02" }}
# date_precision: month    # uncomment if only the month is known ("April 2026"), or: year
category: News             # News or Event
description: One or two sentences, shown on the news list and to search engines.
image:
  src: photo.jpg           # a photo in this folder, or the name of one in assets/images/
  alt: What the photo shows, for people who cannot see it
---

Write the news here. Each paragraph is separated by an empty line.
