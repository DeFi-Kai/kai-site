+++
date = '2026-12-16T09:00:00-05:00'
draft = false
title = 'Finding Federal Funding Opportunities for WestEd'
description = 'A source-led research project that screens federal notices and develops opportunity briefs using award data and organizational experience.'
tags = ['Data & Methods', 'Research']
research_group = 'applied-research'
+++

How do you turn a long list of federal funding notices into a shortlist worth investigating? I built a research workflow using WestEd, a nonprofit education research and service agency, as a case study. It combines public notices, historical awards, and descriptions of WestEd's work to identify potential opportunities for closer review.

**[Explore the interactive opportunity tracker and briefs →](https://defi-kai.github.io/kai-site/wested-case-study/)**

## Research approach

I started with 675 selected historical awards and public descriptions of WestEd's work. Searches of Grants.gov returned a December 2026 snapshot of 1,142 posted and forecasted notices. Python rules screened each notice's text, status, and dates, while separate evidence packets matched notices with potentially relevant awards and organizational experience. I used those packets as starting points for AI-assisted and analyst research on selected opportunities.

The resulting [opportunity tracker](https://defi-kai.github.io/kai-site/wested-case-study/opportunity-tracker/) lets readers search and sort the 1,142 records and download the screening data. Two [opportunity briefs](https://defi-kai.github.io/kai-site/wested-case-study/) examine specific pursuit routes in more detail:

- [Treasury's FY2027 SIPPRA round](https://defi-kai.github.io/kai-site/wested-case-study/opportunities/sippra/): whether WestEd could pursue independent evaluation work with eligible government applicants, drawing on its previous SIPPRA experience.
- [NSF's IUSE: EDU program](https://defi-kai.github.io/kai-site/wested-case-study/opportunities/iuse/): how WestEd's postsecondary mathematics and institutional-change research could fit the program's Institutional and Community Transformation track.

The briefs distinguish award amounts from evaluation budgets and contract revenue, link to source records, and show the data behind the funding figures. The [methodology](https://defi-kai.github.io/kai-site/wested-case-study/methodology/) explains the screening steps and their limits.

## What the screen can and cannot establish

The tracker is a preliminary research tool, not a comprehensive census or an eligibility determination. Keyword searches and rules can miss relevant notices or misclassify them, and historical awards do not establish future funding or WestEd's available capacity. All recommendations require human verification against current notices and organizational priorities. This is an independent project, not an official WestEd publication or a decision by WestEd to pursue funding.
