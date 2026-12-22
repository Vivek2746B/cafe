<div align="center">

<h1>Cafe Website</h1>

<p>A multi-page cafe website, hand-built with React.</p>

<p>
  <a href="https://cafe-nine-peach.vercel.app"><img src="https://img.shields.io/badge/Live%20Demo-000000?style=for-the-badge&logo=vercel&logoColor=white" /></a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/React%20Router-6-CA4245?style=flat-square&logo=reactrouter&logoColor=white" />
  <img src="https://img.shields.io/badge/Create%20React%20App-09D3AC?style=flat-square&logo=createreactapp&logoColor=black" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" />
</p>

</div>

---

> **Front-end demo.** This is a static website built to practise React and layout.
> The cafe, the menu, the reviews and the contact details are all made-up sample
> content, written by hand to show how a real cafe site would be laid out.
> There is no backend, no database and no ordering system.

## About

- One of my early React projects, written from scratch without a template.
- Three pages: Home, Menu and Contact, with client-side routing.
- Every component has its own folder with its own stylesheet.
- Colours and spacing come from shared CSS variables.
- A working order basket, shared across pages with React Context and kept in `localStorage`.

## Pages

| Page | What's on it |
|---|---|
| **Home** | Hero banner, the cafe's story, and a two-column wall of reviews |
| **Menu** | 21 dishes across Breakfast, Lunch, Drinks and Desserts, with filters, veg/egg/non-veg markers and allergen tags |
| **Contact** | Address, hours, an embedded map, and a message form |
| **Order** | The cart &mdash; quantities, line totals, and a mock checkout |

## Built With

- **React 18** with function components and hooks
- **React Router 6** for page navigation
- **React Context** for the order basket, saved to `localStorage`
- **Create React App** as the build setup
- **Plain CSS**, one stylesheet per component, with shared variables

## Project Structure

```text
cafe/
├── public/
│   └── images/        # Dish and hero photos
├── src/
│   ├── assets/        # Images imported by components
│   ├── components/    # Navbar, Footer, Hero, MenuCard, Testimonial, ContactForm
│   ├── context/       # CartContext - the shared order state
│   ├── data/          # menuItems.js - the menu card, edit dishes here
│   ├── pages/         # Home, Menu, Contact, Cart
│   ├── styles/        # Shared base styles and variables
│   ├── App.js         # Page routes
│   └── index.jsx
└── package.json
```

## Run It Locally

```bash
git clone https://github.com/Vivek2746B/cafe.git
cd cafe
npm install
npm start
```

Then open `http://localhost:3000`.

| Command | What it does |
|---|---|
| `npm start` | Starts the dev server |
| `npm run build` | Builds for production |

## Adding a Dish

The menu lives in `src/data/menuItems.js`. Add an object with a new unique `id`,
a `category`, a `diet` of `veg`, `egg` or `nonveg`, and an `image` path pointing
into `public/images`. Set `image` to `null` and the card shows a tasteful
placeholder until a photo is added.

Seven dishes are waiting on photos. Drop a JPEG into `public/images` with the
name below and set its `image` path to match:

| Dish | Expected file |
|---|---|
| Akuri on Sourdough | `Akuri.jpg` |
| Paneer Tikka Panini | `Paneer-Tikka-Panini.jpg` |
| Keema Pav | `Keema-Pav.jpg` |
| Madras Kaapi | `Madras-Kaapi.jpg` |
| Masala Chai | `Masala-Chai.jpg` |
| Gulab Jamun Cheesecake | `Gulab-Jamun-Cheesecake.jpg` |
| Tiramisu | `Tiramisu.jpg` |

## Known Limitations

- Placing an order just shows a confirmation; nothing is sent anywhere.
- Seven dishes show a placeholder instead of a photo (see above).
- The contact form logs to the console instead of sending anything.
- `src/App.test.js` is the unchanged Create React App starter test, so `npm test` fails. It needs rewriting or removing.
- The photos are large and uncompressed, so first load is slow.

---

<div align="center">

Built by <a href="https://github.com/Vivek2746B">Vivek S Nair</a>

</div>
