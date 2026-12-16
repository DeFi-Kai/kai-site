# Personal Portfolio

This repo hosts my personal website.

## WestEd case study

`static/wested-case-study/` is a published snapshot of the separate WestEd Hugo project. The case-study write-up is in `content/case-studies/federal-funding-opportunities-for-wested.md`. To refresh the snapshot after editing its source, run this from the WestEd project directory (replace the destination with your local checkout path):

```sh
hugo --gc --minify \
  --baseURL 'https://defi-kai.github.io/kai-site/wested-case-study/' \
  --destination '/path/to/kai-site/static/wested-case-study' \
  --cleanDestinationDir
```

Then run `hugo --minify` in this repository and commit the updated snapshot.
