# Calvin Dsouza — personal website

Static personal site and small shop for [calvin.makes.fyi](https://calvin.makes.fyi).

**Stack:** Next.js 16 (static export), React 19, Tailwind CSS v4, hand-written CSS.
Content is edited in Decap CMS. There is no UI component library.

## Pages

| Route         | Focus                                  |
| ------------- | -------------------------------------- |
| `/`           | Home — identity, index, currently      |
| `/developer/` | Software work, roles, education, CV    |
| `/studio/`    | 3D practice and BlendKit portfolio     |
| `/craft/`     | Crochet and pattern notes              |
| `/templates/` | GitHub template catalog                |
| `/work/`      | Legacy redirect stub → `/developer/`   |

## Develop

```bash
npm install
npm run dev
```

Node 22 is what CI uses. Copy `.env.example` to `.env.local` only if you need
analytics or the CMS preview token; the site builds without it.

## Build and deploy

```bash
npm run build   # static export -> out/
```

Pushing `main` runs `.github/workflows/deploy.yml`: build, package, scp to the
server, and run the server-side deploy script. CMS edits do not go to `main`
directly — Decap commits to the `content` branch, and
`./scripts/pull` is not used: promote with:

```bash
./scripts/promote-content.sh
```

Content model and admin setup: [CMS.md](CMS.md). Engineering, security and
framework rules: [PRACTICES.md](PRACTICES.md).

## Profiles

- [LinkedIn](https://www.linkedin.com/in/dscalvin)
- [GitHub](https://github.com/dscalvin97)
- [Gumroad](https://dscalvin.gumroad.com/)
