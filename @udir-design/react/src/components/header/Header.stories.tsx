import { useEffect, useRef, useState } from 'react';
import { expect, userEvent, waitFor, within } from 'storybook/test';
import { BriefcaseIcon, LanguageIcon, LeaveIcon } from '@udir-design/icons';
import { withResponsiveDataSize } from '.storybook/decorators/withResponsiveDataSize';
import preview from '.storybook/preview';
import { css } from '.storybook/utils/css';
import { advancedCodeDocs } from '.storybook/utils/sourceTransformers';
import { Avatar } from 'src/components/avatar';
import { Badge } from 'src/components/badge';
import { Button } from 'src/components/button';
import { DemoBanner } from 'src/components/demoBanner';
import { Divider } from 'src/components/divider';
import { Dropdown } from 'src/components/dropdown';
import { Link } from 'src/components/link';
import { List } from 'src/components/list';
import { Search } from 'src/components/search';
import { Table } from 'src/components/table';
import { Tag } from 'src/components/tag';
import { Heading } from 'src/components/typography/heading';
import { Paragraph } from 'src/components/typography/paragraph';
import { Prose } from 'src/components/typography/prose';
import { Header as FakeHeader } from './docs/FakeHeader';
import { HeaderMenu } from './docs/FakeHeaderMenu';
import { HeaderMenuButton } from './docs/FakeHeaderMenuButton';
import { HeaderMenuLink } from './docs/FakeHeaderMenuLink';
import { HeaderNavigationItem } from './docs/FakeHeaderNavigationItem';
import { HeaderSearch } from './docs/FakeHeaderSearch';
import { HeaderThemeMenuButton } from './docs/FakeHeaderThemeMenuButton';
import { HeaderUserButton } from './docs/FakeHeaderUserButton';
import { HeaderNavigation } from './headerNavigation/HeaderNavigation';
import { Header } from '.';

const meta = preview.meta({
  component: FakeHeader,
  subcomponents: {
    'Header.UserButton': HeaderUserButton,
    'Header.Search': HeaderSearch,
    'Header.Navigation': HeaderNavigation,
    'Header.Navigation.Item': HeaderNavigationItem,
    'Header.MenuButton': HeaderMenuButton,
    'Header.Menu': HeaderMenu,
    'Header.Menu.Link': HeaderMenuLink,
    'Header.ThemeMenuButton': HeaderThemeMenuButton,
  },
  tags: ['udir'],
  parameters: {
    componentOrigin: {
      originator: 'self',
    },
    layout: 'fullscreen',
    customStyles: {
      padding: 0,
    },
  },
  args: {
    applicationName: 'Tjenestenavn',
  },
  decorators: [withResponsiveDataSize],
});

export const Preview = meta.story({
  args: {
    sticky: false,
  },
  render: (args) => <Header {...args} data-testid="header" />,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const header = canvas.getByTestId('header');

    await step('Header is rendered', async () => {
      await expect(header).toBeInTheDocument();
    });
  },
});

const profileImage =
  'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D';

export const WithUserButton = meta.story({
  render: (args) => (
    <Header {...args}>
      <Header.UserButton
        name="Stian Hansen"
        description="Admin"
        popoverTarget="usermenu"
        avatar={
          <Avatar aria-hidden>
            <img src={profileImage} alt="Stian Hansen" />
          </Avatar>
        }
        data-color="accent"
        data-show="sm"
      />
      <Dropdown
        id="usermenu"
        placement="bottom-end"
        autoPlacement={false}
        data-testid="dropdown"
      >
        <Dropdown.Heading>Bytt profil</Dropdown.Heading>
        <Dropdown.List>
          <Dropdown.Item>
            <Dropdown.Button aria-label="Grålum skole, 10 varsler">
              <Badge.Position overlap="circle">
                <Avatar aria-hidden>
                  <BriefcaseIcon />
                </Avatar>
                <Badge
                  count={10}
                  maxCount={9}
                  aria-hidden
                  data-color="danger"
                />
              </Badge.Position>
              Grålum skole
            </Dropdown.Button>
          </Dropdown.Item>
          <Divider />
          <Dropdown.Item>
            <Button variant="tertiary">
              <LeaveIcon aria-hidden />
              Logg ut
            </Button>
          </Dropdown.Item>
        </Dropdown.List>
      </Dropdown>

      {/* Small screen: swap UserButton with avatar button on "sm" */}
      <Button popoverTarget="usermenuSmall" variant="tertiary" data-hide="sm">
        <Avatar aria-label="Stian Hansen">
          <img src={profileImage} alt="" />
        </Avatar>
      </Button>
      <Dropdown id="usermenuSmall" placement="bottom-end" autoPlacement={false}>
        <Dropdown.Heading>Detaljer</Dropdown.Heading>
        <Dropdown.List>
          <Dropdown.Item style={{ marginLeft: 'var(--ds-size-4)' }}>
            <Paragraph>Stian Hansen</Paragraph>
          </Dropdown.Item>
          <Dropdown.Item
            style={{
              marginLeft: 'var(--ds-size-4)',
              marginBottom: 'var(--ds-size-4)',
            }}
          >
            <Paragraph>Admin</Paragraph>
          </Dropdown.Item>
          <Divider />
        </Dropdown.List>
        <Dropdown.Heading>Bytt profil</Dropdown.Heading>
        <Dropdown.List>
          <Dropdown.Item>
            <Dropdown.Button aria-label="Grålum skole, 10 varsler">
              <Badge.Position overlap="circle">
                <Avatar aria-hidden>
                  <BriefcaseIcon />
                </Avatar>
                <Badge
                  count={10}
                  maxCount={9}
                  aria-hidden
                  data-color="danger"
                />
              </Badge.Position>
              Grålum skole
            </Dropdown.Button>
          </Dropdown.Item>
          <Divider />
          <Dropdown.Item>
            <Button variant="tertiary">
              <LeaveIcon aria-hidden />
              Logg ut
            </Button>
          </Dropdown.Item>
        </Dropdown.List>
      </Dropdown>
    </Header>
  ),
});

// Additional story for testing because we render the story inline in docs: https://github.com/storybookjs/storybook/issues/22893
export const WithUserButton_Test = meta.story({
  parameters: {
    customStyles: { story: { height: 295 } },
  },
  render: WithUserButton.input.render,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const userButton = canvas.getByRole('button', {
      name: /Stian Hansen/i,
    });
    const dropdown = canvas.getByTestId('dropdown');

    await step('Userbutton opens dropdown', async () => {
      await expect(dropdown).not.toBeVisible();
      await userEvent.click(userButton);
      await waitFor(() => {
        expect(dropdown?.matches(':popover-open')).toBe(true);
      });
    });
  },
});

export const WithSearch = meta.story({
  parameters: { docs: advancedCodeDocs },
  render(args) {
    const [value, setValue] = useState('');
    return (
      <Header {...args}>
        <Header.Search>
          <Search.Input
            aria-label="Søk"
            placeholder="Søk"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />
          <Search.Clear onClick={() => setValue('')} />
        </Header.Search>
      </Header>
    );
  },
});

export const WithNavigationLinks = meta.story({
  parameters: {
    css: css`
      .header-with-nav-links-header-menu-nav {
        max-width: 800px;
        display: flex;
        padding: var(--ds-size-5) var(--ds-size-15) var(--ds-size-10);
        gap: var(--ds-size-4);
        row-gap: var(--ds-size-10);
        justify-items: center;
      }
    `,
  },
  render: (args) => (
    <Header {...args}>
      <Header.Navigation data-show="sm">
        <Header.Navigation.Item href="#">Navlink 1</Header.Navigation.Item>
        <Header.Navigation.Item href="#" active>
          Navlink 2
        </Header.Navigation.Item>
        <Header.Navigation.Item href="#">Navlink 3</Header.Navigation.Item>
      </Header.Navigation>
      <Header.MenuButton data-hide="sm" />
      <Header.Menu>
        <nav
          aria-label="Menynavigasjon"
          className="header-with-nav-links-header-menu-nav"
        >
          <List.Unordered>
            <Header.Menu.Link href="#">Navlink 1</Header.Menu.Link>
            <Header.Menu.Link href="#">Navlink 2</Header.Menu.Link>
            <Header.Menu.Link href="#">Navlink 3</Header.Menu.Link>
          </List.Unordered>
        </nav>
      </Header.Menu>
    </Header>
  ),
});

export const WithNavigationLinks_Test = meta.story({
  render: (args) => (
    <Header {...args}>
      <Header.Navigation>
        <Header.Navigation.Item href="#" active={false}>
          Navlink 1
        </Header.Navigation.Item>
        <Header.Navigation.Item href="#" active>
          Navlink 2
        </Header.Navigation.Item>
        <Header.Navigation.Item href="#" active={false}>
          Navlink 3
        </Header.Navigation.Item>
      </Header.Navigation>
    </Header>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('Active navigation item has aria-current="page"', async () => {
      const activeLink = canvas.getByRole('link', { name: 'Navlink 2' });
      await expect(activeLink).toHaveAttribute('aria-current', 'page');
    });

    await step(
      'Inactive navigation items do not have aria-current',
      async () => {
        const inactiveLink = canvas.getByRole('link', { name: 'Navlink 1' });
        await expect(inactiveLink).not.toHaveAttribute('aria-current');
      },
    );
  },
});

const menuLinks = [
  {
    heading: 'Designprofil',
    links: [
      {
        title: 'Identitet',
        href: 'https://www.udir.no/om-udir/designprofil/identitet/',
      },
      {
        title: 'Farger',
        href: 'https://www.udir.no/om-udir/designprofil/farger/',
      },
      {
        title: 'Typografi',
        href: 'https://www.udir.no/om-udir/designprofil/typografi/',
      },
    ],
  },
  {
    heading: 'Illustrasjoner',
    links: [
      {
        title: 'Illustrasjoner',
        href: 'https://www.figma.com/design/QeYBL9fzDCk87WNWcDSQi7/01-Illustrasjoner---barnehage?node-id=457-13863',
      },
      {
        title: 'Symboler',
        href: 'https://www.figma.com/design/SSdGSjSYPDSyX2IfHLfmEL/Symbolbibliotek?node-id=0-1&p=f&m=dev',
      },
      {
        title: 'Ikoner',
        href: 'https://www.figma.com/design/W4tl2t6G22muQfVF8jGeQX/Ikonbibliotek?node-id=9-2879&p=f&m=dev',
      },
    ],
  },
  {
    heading: 'Nyttige lenker',
    links: [
      { title: 'Komponenter', href: 'https://design.udir.no/' },
      {
        title: 'Figma',
        href: 'https://www.figma.com/files/1290654482467394866/team/1306917640909073413/Team?fuid=1464219835118877209',
      },
      {
        title: 'Github',
        href: '#',
      },
    ],
  },
];

export const WithMenu = meta.story({
  parameters: {
    css: css`
      .header-with-menu-header-menu-nav {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
        max-width: 800px;
        margin: 0 auto;
        padding: var(--ds-size-5) var(--ds-size-15) var(--ds-size-10);
        gap: var(--ds-size-4);
        row-gap: var(--ds-size-10);
        justify-items: center;
      }
      @media (max-width: 34.375rem) {
        .header-with-menu-header-menu-nav {
          justify-items: flex-start;
        }
      }
    `,
  },
  render: (args) => (
    <Header {...args}>
      <Header.MenuButton />
      <Header.Menu>
        <nav
          aria-labelledby="header-menu-navigation"
          className="header-with-menu-header-menu-nav"
        >
          <h2 id="header-menu-navigation" className="ds-sr-only">
            Menynavigasjon
          </h2>
          {menuLinks.map((column) => (
            <Prose key={column.heading}>
              <Heading level={3} data-size="xs">
                <Link href="#">{column.heading}</Link>
              </Heading>
              <List.Unordered>
                {column.links.map((link) => (
                  <Header.Menu.Link
                    key={column.heading + link.title}
                    href={link.href}
                  >
                    {link.title}
                  </Header.Menu.Link>
                ))}
              </List.Unordered>
            </Prose>
          ))}
        </nav>
      </Header.Menu>
    </Header>
  ),
});

export const WithMenu_Test = meta.story({
  parameters: {
    customStyles: { story: { height: 400 } },
    css: WithMenu.input.parameters?.css,
  },
  render: WithMenu.input.render,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const menuButton = canvas.getByRole('button', { name: /meny/i });

    await step('Escape closes the menu', async () => {
      await userEvent.click(menuButton);
      const menu = canvasElement.querySelector('.uds-header__menu') as Element;
      await waitFor(() => {
        expect(menu.matches(':popover-open')).toBe(true);
      });
      // delay is necessary for test to pass when run through Vitest
      await userEvent.keyboard('{Escape}', { delay: 500 });
      await waitFor(() => {
        expect(menu.matches(':popover-open')).toBe(false);
      });
    });
  },
});

const themeMenu1 = Array.from({ length: 3 }, (_, i) => ({
  heading: `Overskrift ${i + 1}`,
  links: Array.from({ length: i === 1 ? 4 : 3 }, (_, linkIndex) => ({
    title: `Link ${linkIndex + 1}`,
    href: '#',
  })),
}));

const themeMenu2 = Array.from({ length: 2 }, (_, i) => ({
  heading: `Overskrift ${i + 4}`,
  links: Array.from({ length: i === 1 ? 4 : 3 }, (_, linkIndex) => ({
    title: `Link ${linkIndex + 1}`,
    href: '#',
  })),
}));

export const WithThemeMenus = meta.story({
  parameters: {
    css: css`
      :is(#header-education-menu, #header-learning-menu, #header-mobile-menu)
        > nav {
        display: grid;
        margin: 0 auto;
        padding: var(--ds-size-5) var(--ds-size-15) var(--ds-size-10);
        gap: var(--ds-size-4);
        row-gap: var(--ds-size-10);
      }
      :is(#header-education-menu, #header-mobile-menu) > nav {
        grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
        max-width: 800px;
      }
      :is(#header-education-menu, #header-learning-menu) > nav {
        justify-items: center;
      }
      #header-learning-menu > nav {
        grid-template-columns: 1fr 1fr;
        max-width: 500px;
      }
    `,
  },
  render(args) {
    return (
      <Header {...args}>
        <Header.ThemeMenuButton
          popoverTarget="header-education-menu"
          data-show="md"
        >
          Temameny 1
        </Header.ThemeMenuButton>
        <Header.Menu id="header-education-menu">
          <nav aria-labelledby="header-menu-theme1-navigation">
            <h2 id="header-menu-theme1-navigation" className="ds-sr-only">
              Temameny 1 navigasjon
            </h2>
            {themeMenu1.map((column) => (
              <Prose key={column.heading}>
                <Heading level={3} data-size="xs">
                  {column.heading}
                </Heading>
                <List.Unordered>
                  {column.links.map((link) => (
                    <Header.Menu.Link
                      key={column.heading + link.title}
                      href={link.href}
                    >
                      {link.title}
                    </Header.Menu.Link>
                  ))}
                </List.Unordered>
              </Prose>
            ))}
          </nav>
        </Header.Menu>
        <Header.ThemeMenuButton
          popoverTarget="header-learning-menu"
          data-show="md"
        >
          Temameny 2
        </Header.ThemeMenuButton>
        <Header.Menu id="header-learning-menu">
          <nav aria-labelledby="header-menu-theme2-navigation">
            <h2 id="header-menu-theme2-navigation" className="ds-sr-only">
              Temameny 2 navigasjon
            </h2>
            {themeMenu2.map((column) => (
              <Prose key={column.heading}>
                <Heading level={3} data-size="xs">
                  {column.heading}
                </Heading>
                <List.Unordered>
                  {column.links.map((link) => (
                    <Header.Menu.Link
                      key={column.heading + link.title}
                      href={link.href}
                    >
                      {link.title}
                    </Header.Menu.Link>
                  ))}
                </List.Unordered>
              </Prose>
            ))}
          </nav>
        </Header.Menu>
        <Header.MenuButton data-hide="md" popoverTarget="header-mobile-menu" />
        <Header.Menu id="header-mobile-menu">
          <nav aria-labelledby="header-menu-navigation">
            <h2 id="header-menu-navigation" className="ds-sr-only">
              Menynavigasjon
            </h2>
            {themeMenu1.map((column) => (
              <Prose key={column.heading + 'mobile'}>
                <Heading level={3} data-size="xs">
                  {column.heading}
                </Heading>
                <List.Unordered>
                  {column.links.map((link) => (
                    <Header.Menu.Link
                      key={column.heading + link.title + 'mobile'}
                      href={link.href}
                    >
                      {link.title}
                    </Header.Menu.Link>
                  ))}
                </List.Unordered>
              </Prose>
            ))}
            {themeMenu2.map((column) => (
              <Prose key={column.heading + 'mobile'}>
                <Heading level={3} data-size="xs">
                  {column.heading}
                </Heading>
                <List.Unordered>
                  {column.links.map((link) => (
                    <Header.Menu.Link
                      key={column.heading + link.title + 'mobile'}
                      href={link.href}
                    >
                      {link.title}
                    </Header.Menu.Link>
                  ))}
                </List.Unordered>
              </Prose>
            ))}
          </nav>
        </Header.Menu>
      </Header>
    );
  },
});

const navAndMenuLinks = Array.from({ length: 3 }, (_, i) => ({
  heading: `Overskrift ${i + 1}`,
  links: Array.from({ length: i === 1 ? 4 : 3 }, (_, linkIndex) => ({
    title: `Link ${linkIndex + 1}`,
    href: '#',
  })),
}));

export const WithNavigationLinksAndMenu = meta.story({
  parameters: {
    css: css`
      .header-with-nav-links-and-menu-header-menu-nav {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(13rem, 1fr));
        max-width: 800px;
        margin: 0 auto;
        padding: var(--ds-size-5) var(--ds-size-10) var(--ds-size-10);
        gap: var(--ds-size-4);
        row-gap: var(--ds-size-10);
        justify-items: center;
      }
      @media (max-width: 34.375rem) {
        .header-with-nav-links-and-menu-header-menu-nav {
          justify-items: flex-start;
        }
      }
    `,
  },
  render: (args) => (
    <Header {...args}>
      <Header.Navigation data-show="sm">
        <Header.Navigation.Item href="#" active>
          Navlink 1
        </Header.Navigation.Item>
        <Header.Navigation.Item href="#">Navlink 2</Header.Navigation.Item>
      </Header.Navigation>
      <Header.MenuButton />
      <Header.Menu>
        <nav
          aria-labelledby="header-menu-navigation"
          className="header-with-nav-links-and-menu-header-menu-nav"
        >
          <h2 id="header-menu-navigation" className="ds-sr-only">
            Menynavigasjon
          </h2>
          <div data-hide="sm">
            <Heading
              level={3}
              data-size="xs"
              style={{ marginBottom: 'var(--ds-size-3)' }}
            >
              Navlinker
            </Heading>
            <List.Unordered>
              <Header.Menu.Link href="#">Navlink 1</Header.Menu.Link>
              <Header.Menu.Link href="#">Navlink 2</Header.Menu.Link>
            </List.Unordered>
          </div>
          {navAndMenuLinks.map((column) => (
            <Prose key={column.heading}>
              <Heading level={3} data-size="xs">
                {column.heading}
              </Heading>
              <List.Unordered>
                {column.links.map((link) => (
                  <Header.Menu.Link
                    key={column.heading + link.title}
                    href={link.href}
                  >
                    {link.title}
                  </Header.Menu.Link>
                ))}
              </List.Unordered>
            </Prose>
          ))}
        </nav>
      </Header.Menu>
    </Header>
  ),
});

export const LongApplicationName = meta.story({
  parameters: {
    docs: advancedCodeDocs,
    css: css`
      @media (max-width: 30rem) {
        .uds-header__logo > :last-child {
          font-size: var(--ds-font-size-4);
        }
        @media (max-width: 23rem) {
          .header-long-application-name-menu-span {
            /* Visually hidden but accessible for screen readers */
            border: 0;
            clip: rect(0 0 0 0);
            height: 1px;
            overflow: hidden;
            padding: 0;
            position: absolute;
            white-space: nowrap;
            width: 1px;
          }
        }
      }
    `,
  },
  render: () => {
    return (
      <Header applicationName="Foreldre&shy;undersøkelsen i barnehage">
        <Header.MenuButton>
          <span className="header-long-application-name-menu-span">Meny</span>
        </Header.MenuButton>
        <Header.Menu>{/* Menyinnhold her*/}</Header.Menu>
      </Header>
    );
  },
});

export const WithTag = meta.story({
  render(args) {
    return (
      <Header {...args}>
        <Tag data-color="accent">Dev</Tag>
      </Header>
    );
  },
});

export const WithLanguagePicker = meta.story({
  parameters: {
    docs: advancedCodeDocs,
  },
  render(args) {
    const languages = ['nb', 'nn', 'se', 'en'] as const;
    type Language = (typeof languages)[number];

    const languageText: Record<Language, string> = {
      nb: 'Bokmål',
      nn: 'Nynorsk',
      se: 'Davvisámegiella',
      en: 'English',
    };
    const [currentLang, setCurrentLang] = useState<Language>('nn');
    const buttonRef = useRef<HTMLButtonElement>(null);

    return (
      <Header {...args}>
        <Button
          variant="tertiary"
          popoverTarget="language-picker"
          lang="en"
          ref={buttonRef}
        >
          <LanguageIcon aria-hidden />
          Language
        </Button>
        <Dropdown id="language-picker">
          <Dropdown.List>
            {languages.map((lang) => (
              <Dropdown.Item
                key={lang}
                {...(currentLang === lang && { 'aria-current': true })}
              >
                <Dropdown.Button
                  lang={lang}
                  onClick={() => {
                    setCurrentLang(lang);
                    buttonRef.current?.click();
                    buttonRef.current?.focus();
                  }}
                >
                  {languageText[lang]}
                </Dropdown.Button>
              </Dropdown.Item>
            ))}
          </Dropdown.List>
        </Dropdown>
      </Header>
    );
  },
});

export const WithTwoLanguages = meta.story({
  parameters: {
    docs: advancedCodeDocs,
  },
  render(args) {
    const [language, setLanguage] = useState<'nb' | 'nn'>('nb');
    const text = {
      nn: 'Bytt til bokmål',
      nb: 'Bytt til nynorsk',
    };
    return (
      <Header {...args}>
        <Button
          variant="tertiary"
          lang={language}
          onClick={() => setLanguage((prev) => (prev === 'nb' ? 'nn' : 'nb'))}
        >
          <LanguageIcon aria-hidden />
          {text[language]}
        </Button>
      </Header>
    );
  },
});

const responsiveLinks = ['Navlinker', 'Overskrift 1', 'Overskrift 2'].map(
  (heading, index) => ({
    heading,
    links: Array.from(
      { length: index === 1 ? 5 : index === 2 ? 4 : 3 },
      (_, i) => ({
        title: heading === 'Navlinker' ? `Navlink ${i + 1}` : `Link ${i + 1}`,
        href: '',
      }),
    ),
  }),
);

export const Responsive = meta.story({
  parameters: {
    css: css`
      .header-responsive-header-menu-user-button {
        margin: 0 var(--ds-size-5);
        justify-self: end;
      }
      .header-responsive-header-menu-nav {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
        max-width: 800px;
        margin: 0 auto;
        padding: var(--ds-size-10);
        gap: var(--ds-size-4);
        row-gap: var(--ds-size-10);
        justify-items: center;
      }
      @media (max-width: 34.375rem) {
        .header-responsive-header-menu-nav {
          justify-items: flex-start;
        }
      }
    `,
  },
  render(args) {
    return (
      <Header {...args}>
        <Header.Navigation data-show="lg">
          <Header.Navigation.Item href="#">Navlink 1</Header.Navigation.Item>
          <Header.Navigation.Item href="#" active>
            Navlink 2
          </Header.Navigation.Item>
          <Header.Navigation.Item href="#">Navlink 3</Header.Navigation.Item>
        </Header.Navigation>
        <Header.UserButton
          name="Stian Hansen"
          description="Admin"
          popoverTarget="usermenu2"
          data-show="md"
          avatar={<Avatar aria-hidden>SH</Avatar>}
        />
        <Dropdown id="usermenu2" placement="bottom-end" autoPlacement={false}>
          <Dropdown.Heading>Bytt profil</Dropdown.Heading>
          <Dropdown.List>
            <Dropdown.Item>
              <Dropdown.Button aria-label="Grålum skole, 10 varsler">
                <Badge.Position overlap="circle">
                  <Avatar aria-hidden>
                    <BriefcaseIcon />
                  </Avatar>
                  <Badge
                    count={10}
                    maxCount={9}
                    aria-hidden
                    data-color="danger"
                  />
                </Badge.Position>
                Grålum skole
              </Dropdown.Button>
            </Dropdown.Item>
            <Divider />
            <Dropdown.Item>
              <Button variant="tertiary">
                <LeaveIcon aria-hidden />
                Logg ut
              </Button>
            </Dropdown.Item>
          </Dropdown.List>
        </Dropdown>
        <Header.MenuButton />
        <Header.Menu>
          <Header.UserButton
            name="Stian Hansen"
            description="Admin"
            popoverTarget="usermenuInMenu"
            avatar={<Avatar aria-hidden>SH</Avatar>}
            data-hide="md"
            className="header-responsive-header-menu-user-button"
          />
          <Dropdown
            id="usermenuInMenu"
            placement="bottom-end"
            autoPlacement={false}
          >
            <Dropdown.Heading>Bytt profil</Dropdown.Heading>
            <Dropdown.List>
              <Dropdown.Item>
                <Dropdown.Button aria-label="Grålum skole, 10 varsler">
                  <Badge.Position overlap="circle">
                    <Avatar aria-hidden>
                      <BriefcaseIcon />
                    </Avatar>
                    <Badge
                      count={10}
                      maxCount={9}
                      aria-hidden
                      data-color="danger"
                    />
                  </Badge.Position>
                  Grålum skole
                </Dropdown.Button>
              </Dropdown.Item>
              <Divider />
              <Dropdown.Item>
                <Button variant="tertiary">
                  <LeaveIcon aria-hidden />
                  Logg ut
                </Button>
              </Dropdown.Item>
            </Dropdown.List>
          </Dropdown>
          <nav
            aria-labelledby="header-menu-navigation"
            className="header-responsive-header-menu-nav"
          >
            <h2 id="header-menu-navigation" className="ds-sr-only">
              Menynavigasjon
            </h2>
            {responsiveLinks.map((column) => (
              <Prose
                key={column.heading}
                data-hide={column.heading === 'Navlinker' ? 'lg' : ''}
              >
                <Heading level={3} data-size="xs">
                  {column.heading}
                </Heading>
                <List.Unordered>
                  {column.links.map((link) => (
                    <Header.Menu.Link
                      key={column.heading + link.title}
                      href={link.href}
                    >
                      {link.title}
                    </Header.Menu.Link>
                  ))}
                </List.Unordered>
              </Prose>
            ))}
          </nav>
        </Header.Menu>
      </Header>
    );
  },
});

export const AutoHideSticky = meta.story({
  parameters: {
    customStyles: {
      height: '1200px',
      overflow: 'visible',
    },
    css: css`
      .header-auto-hide-sticky-header-menu-nav {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(12rem, 1fr));
        max-width: 800px;
        margin: 0 auto;
        padding: var(--ds-size-5) var(--ds-size-15) var(--ds-size-10);
        gap: var(--ds-size-4);
        row-gap: var(--ds-size-10);
        justify-items: center;
      }
      @media (max-width: 34.375rem) {
        .header-auto-hide-sticky-header-menu-nav {
          justify-items: flex-start;
        }
      }
      .header-auto-hide-sticky-main {
        padding: var(--ds-size-18);
        display: flex;
        flex-direction: column;
        gap: var(--ds-size-4);
        max-width: 800px;
        margin: 0 auto;
      }
      .header-auto-hide-sticky-main hr {
        margin-top: var(--ds-size-30);
      }
      .header-auto-hide-sticky-main hr + p {
        margin-top: calc(var(--ds-size-30) * 2);
        margin-bottom: calc(var(--ds-size-30) * 2);
      }
    `,
  },
  render(args) {
    return (
      <>
        <Header {...args}>
          <Header.Navigation data-show="md">
            <Header.Navigation.Item href="#">Navlink 1</Header.Navigation.Item>
            <Header.Navigation.Item href="#" active>
              Navlink 2
            </Header.Navigation.Item>
            <Header.Navigation.Item href="#">Navlink 3</Header.Navigation.Item>
          </Header.Navigation>
          <Header.MenuButton variant="secondary" />
          <Header.Menu data-testid="header-menu">
            <nav
              aria-labelledby="header-menu-navigation"
              className="header-auto-hide-sticky-header-menu-nav"
            >
              <h2 id="header-menu-navigation" className="ds-sr-only">
                Menynavigasjon
              </h2>
              {responsiveLinks.map((column) => (
                <Prose
                  key={column.heading}
                  data-hide={column.heading === 'Navlinker' ? 'md' : ''}
                >
                  <Heading level={3} data-size="xs">
                    {column.heading}
                  </Heading>
                  <List.Unordered>
                    {column.links.map((link) => (
                      <Header.Menu.Link
                        key={column.heading + link.title}
                        href={link.href}
                      >
                        {link.title}
                      </Header.Menu.Link>
                    ))}
                  </List.Unordered>
                </Prose>
              ))}
            </nav>
          </Header.Menu>
        </Header>
        <main className="header-auto-hide-sticky-main">
          <Prose>
            <Heading level={1} data-size="lg">
              Samisk i skolen
            </Heading>
            <Paragraph>
              Alle elever skal lære om samer og samiske forhold i skolen. Retten
              til også å få undervisning i samiske språk og undervisning på
              samisk i andre fag, er ulik innenfor og utenfor samiske distrikt.
              I de samiske distriktene er norsk og samisk sidestilte i
              opplæringen.
            </Paragraph>
            <Heading level={2}>
              Rett til opplæring i samisk i videregående opplæring
            </Heading>
            <Paragraph>
              Det er innført en rett til opplæring i samisk i videregående
              opplæring for alle elever som har hatt opplæring i eller på samisk
              i grunnskolen. Dette gjelder uavhengig av om eleven har samisk
              bakgrunn eller ikke.
            </Paragraph>
            <Paragraph>
              Bakgrunnen for rettigheten er at elever som har hatt opplæring i
              samisk som første- eller andrespråk i grunnskolen får mulighet til
              å fortsette med opplæringen i samisk, og sikre eleven et helhetlig
              opplæringsløp. Det er ikke stilt krav om lengden på eller
              innholdet i opplæringen i grunnskolen, eks. om eleven har hatt
              samisk som første- eller andrespråk. Elevene har ikke rett til å
              velge et annet samisk språk i videregående opplæring enn det
              elevene hadde på grunnskolen.
            </Paragraph>
            <Paragraph>
              Retten til opplæring i samisk for samiske elever i videregående
              opplæring er videreført.
            </Paragraph>
            <Heading level={2}>
              Tilbud om del av opplæringen i et samiskspråklig miljø
            </Heading>
            <Paragraph>
              Det er tatt inn i loven at kommunen og fylkeskommunen skal gi
              eleven tilbud om del av opplæringen i et samiskspråklig miljø
              dersom det er nødvendig for at opplæringen skal være pedagogisk
              forsvarlig. Dette står i{' '}
              <Link href="#">
                § 3-2 for grunnskolen og § 6-2 for videregående opplæring
              </Link>{' '}
              Denne regelen tar i hovedsak sikte på tilfeller der opplæringen i
              samisk blir gitt som fjernundervisning.
            </Paragraph>
            <Paragraph>
              Vurderingen av om det er «nødvendig for at opplæringen skal være
              pedagogisk forsvarlig», handler om hvorvidt eleven skal kunne nå
              kompetansemålene i læreplanen. Det kan ikke knyttes til ytre
              rammer for eksempel hvor mange andre som snakker det samiskspråket
              i området, økonomi og ressurser.
            </Paragraph>
            <Paragraph>
              Hvor store deler av opplæringen i samisk det eventuelt er
              nødvendig å gi i et samiskspråklig miljø, kommer an på en konkret
              vurdering av om opplæringen gir eleven grunnlag for å nå
              kompetansemålene i læreplanen eller ikke.
            </Paragraph>
            <Divider />
            <Paragraph>(Annet innhold)</Paragraph>
            <Divider />
          </Prose>
        </main>
      </>
    );
  },
});

// Additional story for testing because we render the story inline in docs: https://github.com/storybookjs/storybook/issues/22893
export const AutoHideSticky_Test = meta.story({
  parameters: {
    css: AutoHideSticky.input.parameters?.css,
  },
  render: AutoHideSticky.input.render,
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const menuButton = canvas.getByRole('button');
    const menu = canvas.getByTestId('header-menu');
    const header = canvasElement.querySelector('header');
    const nextFrame = () =>
      new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    const pause = () => new Promise((resolve) => setTimeout(resolve, 500));
    const scrollPerFrame = async (frames: number, pxPerFrame: number) => {
      for (let i = 0; i < frames; i++) {
        window.scrollBy({ top: pxPerFrame, behavior: 'instant' });
        await nextFrame();
      }
    };
    const expectDirection = (dir: 'up' | 'down') =>
      waitFor(() =>
        expect(header).toHaveAttribute('data-scroll-direction', dir),
      );

    await step('Hides when scrolling down slowly', async () => {
      window.scrollTo({ top: 0, behavior: 'instant' });
      await scrollPerFrame(100, 5);
      await expect(window.scrollY).toBe(500);
      await expectDirection('down');
    });

    await step('Stays hidden when scrolling up slowly', async () => {
      await scrollPerFrame(40, -3);
      await pause();
      await expectDirection('down');
    });

    await step('Reveals when scrolling up fast', async () => {
      await scrollPerFrame(4, -30);
      await expectDirection('up');
    });

    await step('Hides when jumping down after a pause', async () => {
      await pause();
      await scrollPerFrame(1, 40);
      await expectDirection('down');
    });

    await step('Reveals when jumping up after a pause', async () => {
      await pause();
      await scrollPerFrame(1, -100);
      await expect(window.scrollY).toBe(200);
      await expectDirection('up');

      window.scrollTo({ top: 0, behavior: 'instant' });
    });

    await step('Tabing through menu works as expected', async () => {
      await expect(menu).not.toBeVisible();

      // tab to menu and open with keyboard
      for (let i = 0; i < 5; i++) {
        await userEvent.keyboard('{Tab}');
      }
      await userEvent.keyboard('{Enter}');
      await expect(menu).toBeVisible();

      // tab out of menu to close
      for (let i = 0; i < 10; i++) {
        await userEvent.keyboard('{Tab}');
      }
      await waitFor(() => {
        expect(menu).not.toBeVisible();
      });
    });

    await step('Can open the menu with button', async () => {
      await expect(menu).not.toBeVisible();
      await userEvent.click(menuButton);
      await expect(menu).toBeVisible();
    });
  },
});

const stickyContentRows = Array.from({ length: 40 }, (_, i) => ({
  week: i + 1,
  submitted: 120 + ((i * 37) % 90),
  approved: 80 + ((i * 53) % 70),
}));

/** Shows whether `Header` is hidden, and the upward scroll speed over the last 100 ms. */
function ScrollStatus() {
  const [status, setStatus] = useState({ hidden: false, upSpeed: 0 });

  useEffect(() => {
    let samples: { t: number; y: number }[] = [];
    let frame = 0;
    const update = () => {
      const now = performance.now();
      samples = [...samples, { t: now, y: window.scrollY }].filter(
        (s) => now - s.t <= 100,
      );
      const oldest = samples[0];
      const upSpeed =
        (oldest.y - window.scrollY) / Math.max(16, now - oldest.t);
      const hidden =
        document
          .querySelector('.uds-header')
          ?.getAttribute('data-scroll-direction') === 'down';
      setStatus({ hidden, upSpeed: Math.max(0, upSpeed) });
      frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <Tag
      className="header-sticky-content-status"
      data-color="neutral"
      aria-hidden
    >
      {status.hidden ? 'Header skjult' : 'Header vises'} · opp{' '}
      {status.upSpeed.toFixed(2)} px/ms
    </Tag>
  );
}

const stickyContentParameters = {
  customStyles: {
    overflow: 'visible',
  },
  css: css`
    .header-sticky-content-main {
      padding: var(--ds-size-10) var(--ds-size-6);
      max-width: 800px;
      margin: 0 auto;
    }
    .header-sticky-content-main thead > tr > :is(th, td) {
      top: var(--uds-header-offset);
      transition: top var(--uds-header-transition);
    }
    .header-sticky-content-status {
      position: fixed;
      inset-block-end: var(--ds-size-4);
      inset-inline-end: var(--ds-size-4);
      z-index: 10;
      font-variant-numeric: tabular-nums;
    }
  `,
};

function StickyContentMain() {
  return (
    <main className="header-sticky-content-main">
      <Prose>
        <Heading level={1} data-size="lg">
          Innsendte søknader per uke
        </Heading>
        <Paragraph>
          Tabellen viser hvor mange søknader om godkjenning av utenlandsk
          utdanning som ble sendt inn og godkjent hver uke i 2026. Tallene
          oppdateres hver natt. Søknader som fortsatt er til behandling, er ikke
          med i kolonnen for godkjente.
        </Paragraph>
      </Prose>
      <Table stickyHeader zebra>
        <Table.Head>
          <Table.Row>
            <Table.HeaderCell>Uke</Table.HeaderCell>
            <Table.HeaderCell>Innsendt</Table.HeaderCell>
            <Table.HeaderCell>Godkjent</Table.HeaderCell>
          </Table.Row>
        </Table.Head>
        <Table.Body>
          {stickyContentRows.map((row) => (
            <Table.Row key={row.week}>
              <Table.Cell>Uke {row.week}</Table.Cell>
              <Table.Cell>{row.submitted}</Table.Cell>
              <Table.Cell>{row.approved}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
    </main>
  );
}

/**
 * Shows how `Header` behaves on a page with its own sticky content. It hides after a short scroll
 * down, and only comes back on a fast scroll up, so scrolling up slowly to re-read doesn't cover
 * the table header. The table header uses `--uds-header-offset` to lie just below `Header`.
 */
export const AutoHideStickyWithStickyContent = meta.story({
  parameters: stickyContentParameters,
  render: (args) => (
    <>
      <Header {...args} />
      <StickyContentMain />
      <ScrollStatus />
    </>
  ),
});

/** `AutoHideStickyWithStickyContent` inside `DemoBanner`. */
export const AutoHideStickyWithStickyContentAndDemoBanner = meta.story({
  parameters: stickyContentParameters,
  render: (args) => (
    <DemoBanner>
      <Header {...args} />
      <div>
        <StickyContentMain />
        <ScrollStatus />
      </div>
    </DemoBanner>
  ),
});

const linksUdirNo = [
  {
    heading: 'Utdanningsløpet',
    links: [
      { title: 'Barnehage', href: '#' },
      { title: 'Grunnskole', href: '#' },
      { title: 'Videregående', href: '#' },
      { title: 'Opplæring i bedrift', href: '#' },
      { title: 'Voksenopplæring', href: '#' },
      { title: 'SFO', href: '#' },
      { title: 'Kulturskolen', href: '#' },
      { title: 'Folkehøgskole', href: '#' },
    ],
  },
  {
    heading: 'Læring og trivsel',
    links: [
      { title: 'Rammeplaner', href: '#' },
      { title: 'Læreplaner', href: '#' },
      { title: 'Skolemiljø', href: '#' },
      { title: 'Tilpasset opplæring', href: '#' },
      { title: 'Spesialpedagogikk', href: '#' },
      { title: 'Fravær', href: '#' },
    ],
  },
  {
    heading: 'Prøver og vurdering',
    links: [
      { title: 'Eksamen', href: '#' },
      { title: 'Kartleggingsprøver', href: '#' },
      { title: 'Nasjonale prøver', href: '#' },
      { title: 'Vitnemål og kompetansebevis', href: '#' },
      { title: 'Realkompetansevurdering', href: '#' },
    ],
  },
  {
    heading: 'Kompetanse og tilskudd',
    links: [
      { title: 'Lede kvalitetsutvikling', href: '#' },
      { title: 'Videreutdanning', href: '#' },
      { title: 'Kompetansetilbud', href: '#' },
      { title: 'Sikkerhet og beredskap', href: '#' },
      { title: 'Kvalitet i læremidler', href: '#' },
      { title: 'Digital praksis', href: '#' },
      { title: 'Tilskudd', href: '#' },
    ],
  },
  {
    heading: 'Tall og forskning',
    links: [
      { title: 'Elevundersøkelsen', href: '#' },
      { title: 'Læringsundersøkelsen', href: '#' },
      { title: 'Foreldreundersøkelsen i barnehage', href: '#' },
      { title: 'Statistikk', href: '#' },
      { title: 'Forskning', href: '#' },
      { title: 'Internasjonale studier', href: '#' },
      { title: 'Kunnskapsoversikter', href: '#' },
      { title: 'Datainnsamling', href: '#' },
    ],
  },
  {
    heading: 'Regelverk og tilsyn',
    links: [
      { title: 'Regelverk for barnehage', href: '#' },
      { title: 'Regelverk for skole og opplæring', href: '#' },
      { title: 'Tilsyn', href: '#' },
      { title: 'Melde bekymring', href: '#' },
    ],
  },
];

export const UdirNo = meta.story({
  parameters: {
    docs: { source: { type: 'dynamic' } },
    css: css`
      .header-udir-no-header-menu-nav {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 20rem), 1fr));
        max-width: 1280px;
        margin: 0 auto;
        padding: var(--ds-size-10) var(--ds-size-15);
        gap: var(--ds-size-4);
        row-gap: var(--ds-size-10);
      }
      .header-udir-no-header-search {
        max-width: 280px;
      }
      .header-udir-no-header-menu-search {
        width: auto;
        margin: var(--ds-size-5) var(--ds-size-5) 0;
      }
    `,
  },
  render() {
    return (
      <Header
        applicationName="Utdanningsdirektoratet"
        href="https://www.udir.no/"
      >
        <Search className="header-udir-no-header-search" data-show="sm">
          <Search.Input aria-label="Søk" placeholder="Søk" />
          <Search.Clear />
        </Search>
        <Header.MenuButton variant="secondary" />
        <Header.Menu>
          <Search className="header-udir-no-header-menu-search" data-hide="sm">
            <Search.Input aria-label="Søk" placeholder="Søk" />
            <Search.Clear />
          </Search>
          <nav
            aria-labelledby="header-menu-navigation"
            className="header-udir-no-header-menu-nav"
          >
            <h2 id="header-menu-navigation" className="ds-sr-only">
              Menynavigasjon
            </h2>
            {linksUdirNo.map((column) => (
              <Prose key={column.heading}>
                <Heading level={3} data-size="xs">
                  {column.heading}
                </Heading>
                <List.Unordered>
                  {column.links.map((link) => (
                    <Header.Menu.Link key={link.title} href={link.href}>
                      {link.title}
                    </Header.Menu.Link>
                  ))}
                </List.Unordered>
              </Prose>
            ))}
          </nav>
        </Header.Menu>
      </Header>
    );
  },
});

export const PrideLogo = meta.story({
  render(args) {
    return <Header variant="pride" {...args} />;
  },
});
