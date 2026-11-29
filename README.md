# RedCarpG.github.io

> The source of my portfolio website: [redcarpg.github.io](https://redcarpg.github.io/)

## Overview

-----------------------------

This is my personally designed Portfolio website.

![img](https://raw.githubusercontent.com/RedCarpG/assets/main/website_portfolio/WebsitePortfolio.png)
![img](https://raw.githubusercontent.com/RedCarpG/assets/main/website_portfolio/WebsitePortfolio2.png)
![img](https://raw.githubusercontent.com/RedCarpG/assets/main/website_portfolio/WebsitePortfolio3.png)

### Compatability

Tested on:

- **`Chrome`**
- **`Microsoft Edge`**

## 🚀 Run

-----------------------------

Needs Node 20 or later.

```bash
npm install
npm run dev      # dev server
npm run build    # type-check, then build into `build`
npm run preview  # serve the built files
```

Every push to `master` builds the site and publishes it to <https://redcarpg.github.io/>
(`.github/workflows/pages.yml`).

## 🔮 Overview of the files

-----------------------------

|   |   |
| --------------------------------- |   --------------------------------- |
|  📃 `index.html`      | Index html root file                                                  |
|  📃 `vite.config.ts`  | Vite configuration                                                    |
|  📃 `tailwind.config.cjs` / `postcss.config.cjs` | Configuration files for `TailwindCss` and `PostCss` |
|  📂 `public`          | Public static web files                                               |
|  📂 `src`             | Folder to store source code and files                                 |
|  -> 📂 `assets`       | Assets as images, svgs, etc.                                          |
|  -> 📂 `components`   | Stores each React Component                                           |
|  -> 📂 `pages`        | Stores each router page                                               |
|  -> 📂 `style`        | Stylesheet folder stores overall styles and Tailwind imports, etc.    |
|  -> 📃 `App.tsx`      | React Application of the project                                      |
|  -> 📃 `index.tsx`    | Entry file of the web app                                             |
|  📂 `build`           | Built deployment folder (not committed)                               |

### Built File size

|               |           |           |                           |
| -----         | -----     | -----     | -----                     |
| **Total**     | JS        | CSS       | Media(Images/SVGs/etc.)   |
| **3.0 MB**    | 408 KB    | 40 KB     | 2.5 MB                    |


## 💡 Design

-----------------------------

### ♦ **SVG**

SVGs are designed using the tools from website **[Figma](https://www.figma.com/)**.

|     |     |
| --  | --  |
| ![svg design](https://raw.githubusercontent.com/RedCarpG/assets/main/website_portfolio/SVGDesign.jpg) | ![svg design](https://raw.githubusercontent.com/RedCarpG/assets/main/website_portfolio/BGDesign.png) |
|     |     |

### ✒ **Font**

For font, I'm using **[Cairo](https://fonts.google.com/specimen/Cairo?query=Cairo)** and **[Supermercado One](https://fonts.google.com/specimen/Supermercado+One?query=Supermercado+One)** from [Google Font](https://fonts.google.com/).

### 🍦 **Icons**

Small Icons from Font Awesome from [React Icons](https://react-icons.github.io/react-icons/)

## 🔧 Tools

-----------------------------

- `JavaScript` / `TypeScript` / `HTML` / `CSS`
- [ReactJS](https://react.dev/) (JS Front-End framework)
- [Vite](https://vite.dev/) (Build tool)
- [TailwindCSS](https://tailwindcss.com/) / [PostCSS](https://postcss.org/) (Stylesheet framworks)
- [Scroll Magic](https://scrollmagic.io/) (Scroll Animations)
- [GSAP](https://greensock.com/gsap/) (Animation)
- [Figma](https://www.figma.com/) (SVG Design)

## 💁‍♂️ Author

-----------------------------

- [LinkedIn](https://www.linkedin.com/in/peng-gao-fr/) - GP
- [Github](https://github.com/RedCarpG) - RedCarpG
