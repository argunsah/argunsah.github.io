// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Publications reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses I taught",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-people",
          title: "people",
          description: "mentors, collaborators and supervised students",
          section: "Navigation",
          handler: () => {
            window.location.href = "/people/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Edit the `_data/repositories.yml` and change the `github_users` and `github_repos` lists to include your own GitHub profile and repositories.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "news-i-started-my-postoc-in-neuronal-circuit-assembly-lab-of-theofanis-karayannis-at-uzh",
          title: 'I started my postoc in Neuronal Circuit Assembly lab of Theofanis Karayannis at...',
          description: "",
          section: "News",},{id: "news-i-won-the-best-presentation-award-in-turkish-neuroscience-meeting",
          title: 'I won the best presentation award in Turkish Neuroscience Meeting.',
          description: "",
          section: "News",},{id: "news-together-with-ertunç-erdil-and-devrim-ünay-we-just-finished-writing-a-book-chapter-called-applications-of-computer-vision-and-machine-learning-in-bioimaging-that-will-appear-in-the-book-called-bioimaging-modalities-in-bioengineering",
          title: 'Together with Ertunç Erdil and Devrim Ünay, we just finished writing a book...',
          description: "",
          section: "News",},{id: "news-our-paper-learning-reorganizes-dendritic-and-stabilizes-axon-initial-segment-inhibitory-synapses-in-ca1-pyramidal-neurons-has-been-published-in-nature-communications",
          title: 'Our paper “Learning reorganizes dendritic and stabilizes axon initial segment inhibitory synapses in...',
          description: "",
          section: "News",},{id: "news-our-paper-acute-psilocybin-or-ethocybin-leads-to-a-sustained-increase-in-pavlovian-aversion-memory-in-male-mice-has-been-published-in-frontiers-in-pharmacology",
          title: 'Our paper “Acute psilocybin or ethocybin leads to a sustained increase in Pavlovian...',
          description: "",
          section: "News",},{id: "news-our-paper-layer-1-ndnf-interneurons-contribute-to-interhemispheric-sensory-processing-in-the-developing-barrel-cortex-has-been-accepted-for-publication-in-eneuro",
          title: 'Our paper “Layer 1 NDNF+ Interneurons Contribute to Interhemispheric Sensory Processing in the...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%61%72%67%75%6E%73%61%68@%68%69%66%6F.%75%7A%68.%63%68", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/argunsah", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0002-3082-3775", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=zGne9YAAAAAJ", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/aoargunsah", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
