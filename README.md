# Yazan Nazzal: Portfolio

My personal website: who I am, what I have worked on, and how to reach me.

**[Open the live site](https://yazan-nazzal.vercel.app/)**

[![Portfolio home page with an introduction and photo](docs/home.png)](https://yazan-nazzal.vercel.app/)

## What is on the site

- Introduction, skills and work experience
- 11 projects with filters, details, and links to the live sites and code
- CV as a PDF download
- Contact links

![Projects section with category filters](docs/projects.png)

## Built with

React 19, TypeScript, Vite, and Tailwind CSS. The site is hosted on Vercel.

## Run it locally

```sh
git clone https://github.com/YazanNazzal/yazan-portfolio.git
cd yazan-portfolio
npm install
npm run dev
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the local server |
| `npm run build` | Check types and build for production |
| `npm run lint` | Check the code |
| `npm run preview` | Preview the production build |

## Where things are

```text
src/data/portfolio.ts      All text, projects and links
src/components/            Page sections and interface parts
public/                    Photo, icons and CV
scripts/generate_cv.py     Builds the CV
```

## Update the CV

The CV is built from the same data as the site. After a content change, run:

```sh
python scripts/generate_cv.py
```

The script needs `reportlab` and the Calibri fonts. It looks in `C:/Windows/Fonts`, or in the folder set in `CV_FONT_DIR`. It writes `public/Yazan_Nazzal_CV.pdf` and a copy in `output/pdf/`.

## Contact

[LinkedIn](https://www.linkedin.com/in/yazan-nazzal-dev/) | [GitHub](https://github.com/YazanNazzal)
