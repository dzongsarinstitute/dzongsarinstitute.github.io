---
title: "{{ replace .File.ContentBaseName "-" " " | title }}"
date: {{ .Date | time.Format "2006-01-02" }}
author: Name of the author
description: One or two sentences, shown on the articles list.
document_language: English     # the language the article itself is written in
# For an article shared as a PDF, put the PDF in this folder and uncomment:
# pdf: file-name.pdf
# pdf_pages: 12
---

Write the article here (not needed for a PDF article).
