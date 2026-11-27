# Frontend Mentor - Grid landing page solution

This is a solution to the [Grid landing page challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/grid-landing-page). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- View the optimal layout for the page depending on their device's screen size
- See hover and focus states for all interactive elements on the page
- Open and close the navigation menu at any screen size (optional JavaScript)

### Screenshot

Desktop Ver.
![](./Screenshot%20Frontend%20Mentor%20Grid%20landing%20page%20Desktop%20(1440).png)

Mobile Ver.
![](./Screenshot%20Grid%20landing%20page%20Mobile%20(375).png)

**Note: Delete this note and the paragraphs above when you add your screenshot. If you prefer not to add a screenshot, feel free to remove this entire section.**

### Links

- Solution URL: [Add solution URL here](https://github.com/nazifanwary-git/frontEndMentor-grid-landing-page-main.git)
- Live Site URL: [Add live site URL here](https://fe-mentor-grid-landing-page-main.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow

### What I learned

Overall, I'm satisfied with how I develop web pages with future React components usage in mind using this structure :

```html
<body>
    <header></header>

    <main>
        <!-- hero banner components, section components, etc. goes here -->
    </main>
    
    <footer></footer>
</body>
```

what I'm not confident in, is when writing the CSS. I have two problems and one question in mind :

1. Configuring an elements height :
If we take a look at the design images, we can see that the height of .metrics-card is the same with .hero-container on a small width device, and takes 50% on large screen device. I don't know if I should set the height using the gap properties or should I write it like this:

```css
.metrics-card {
    background-color: var(--bg-blue);
    color: #fff;
    padding: 30px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    height: 90vw;                       <---(this here)
    border-bottom: var(--separator-border);
}
```

I'm still not confident when it comes to setting up element height, i know.

2. Where to place the overlay?
As the title said, I don't know where I should place the overlay element. I first thought maybe i should make sure that the overlay only covers all thing on the main section of the body element, but the design images shows that the footer element is also covered by the overlay when opening the menu. So I just place the overlay element at the very bottom of the body element and tinkered with z-index configuration and absolute position property, hoping the overlay covers the intended element.

3. I also have question regarding the small white borders partitioning each element, I go about it by using border-bottom CSS property, but i would like to know if my take is not the best practice ?

### Continued development

yeah as I've provided my grievance of skills in prior section, I'm still not confident in HTML finer structure and CSS designs (height focus).

### AI Collaboration

I've previously asked chat GPT regarding Z-index and image size grows when configuring a flex element. Here's hoping I don't need to use AI to assist in web development.

## Author

- Frontend Mentor - [@nazifanwary-git](https://www.frontendmentor.io/profile/nazifanwary-git)

## Acknowledgments

I'd like to thank Zach Goll and Free Code Camp (FCC) for guiding me through their HTML, CSS, and Javascript video course, allowing me to solidify my web development fundamentals. 

**Note: Delete this note and edit this section's content as necessary. If you completed this challenge by yourself, feel free to delete this section entirely.**
