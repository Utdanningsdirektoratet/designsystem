import { usePagination } from '@digdir/designsystemet-react';
import { useState } from 'react';
import { expect, fn, userEvent, within } from 'storybook/test';
import {
  BellIcon,
  DownloadIcon,
  MenuElipsisVerticalIcon,
  PencilIcon,
  TrashIcon,
} from '@udir-design/icons';
import { withResponsiveDataSize } from '.storybook/decorators/withResponsiveDataSize';
import preview from '.storybook/preview';
import { advancedCodeDocs } from '.storybook/utils/sourceTransformers';
import { Avatar } from 'src/components/avatar';
import { Badge } from 'src/components/badge';
import { Button } from 'src/components/button';
import { Checkbox } from 'src/components/checkbox';
import { Dropdown } from 'src/components/dropdown';
import { Link } from 'src/components/link';
import { Pagination } from 'src/components/pagination';
import { Skeleton } from 'src/components/skeleton';
import { Table } from 'src/components/table';
import { Tag, type TagProps } from 'src/components/tag';
import { ToggleGroup } from 'src/components/toggleGroup';
import { Tooltip } from 'src/components/tooltip';
import { Paragraph } from 'src/components/typography/paragraph';
import { useCheckboxGroup } from 'src/hooks/useCheckboxGroup';
import {
  type School,
  type SchoolStatus,
  schools as allSchools,
} from 'src/patterns/Tabeller/Filtrering/schools';
import { DataList } from '.';

const meta = preview.meta({
  component: DataList,
  subcomponents: {
    'DataList.Item': DataList.Item,
    'DataList.Row': DataList.Row,
    'DataList.Title': DataList.Title,
    'DataList.Value': DataList.Value,
    'DataList.Aside': DataList.Aside,
  },
  tags: [],
  parameters: {
    componentOrigin: {
      originator: 'self',
    },
  },
  decorators: [withResponsiveDataSize],
  args: { children: undefined },
});

/* Tilskuddsordninger */

type GrantStatus = 'Åpen' | 'Kommende' | 'Avsluttet';
type GrantArea = 'Barnehage' | 'Grunnopplæring' | 'Fag- og yrkesopplæring';

type Grant = {
  caseNumber: string;
  title: string;
  status: GrantStatus;
  area: GrantArea;
  recipient: string;
  deadline: string;
  caseworker: string;
};

const grantStatusColor: Record<GrantStatus, TagProps['data-color']> = {
  Åpen: 'success',
  Kommende: 'info',
  Avsluttet: 'neutral',
};

const grants: Grant[] = [
  {
    caseNumber: '0412',
    title: 'Tilskudd til videreutdanning for lærere',
    status: 'Åpen',
    area: 'Grunnopplæring',
    recipient: 'Skoleeiere',
    deadline: '15. februar 2027',
    caseworker: 'Markus',
  },
  {
    caseNumber: '0587',
    title: 'Tilskudd til kompetanseutvikling i barnehager',
    status: 'Kommende',
    area: 'Barnehage',
    recipient: 'Barnehageeiere',
    deadline: '1. mars 2027',
    caseworker: 'Ingrid',
  },
  {
    caseNumber: '0633',
    title: 'Tilskudd til lærlinger i bedrift',
    status: 'Åpen',
    area: 'Fag- og yrkesopplæring',
    recipient: 'Fylkeskommuner',
    deadline: '31. januar 2027',
    caseworker: 'Markus',
  },
  {
    caseNumber: '0298',
    title: 'Tilskudd til leirskoleopplæring',
    status: 'Avsluttet',
    area: 'Grunnopplæring',
    recipient: 'Kommuner',
    deadline: '1. oktober 2026',
    caseworker: 'Sara',
  },
];

export const Preview = meta.story({
  args: { 'aria-label': 'Tilskuddsordninger' },
  render: (args) => (
    <DataList {...args}>
      {grants.map((grant) => (
        <DataList.Item key={grant.caseNumber}>
          <DataList.Row>
            <DataList.Title>{grant.title}</DataList.Title>
            <DataList.Value label="Status">
              <Tag data-color={grantStatusColor[grant.status]}>
                {grant.status}
              </Tag>
            </DataList.Value>
            <DataList.Value>Søknadsfrist {grant.deadline}</DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value label="Område">{grant.area}</DataList.Value>
            <DataList.Value label="Mottaker">{grant.recipient}</DataList.Value>
            <DataList.Value>Saksbehandler {grant.caseworker}</DataList.Value>
          </DataList.Row>
          <DataList.Aside>
            <DataList.Value label="Saksnummer">
              Sak {grant.caseNumber}
            </DataList.Value>
          </DataList.Aside>
        </DataList.Item>
      ))}
    </DataList>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('Renders a list with one item per grant', async () => {
      const list = canvas.getByRole('list', { name: 'Tilskuddsordninger' });
      await expect(within(list).getAllByRole('listitem')).toHaveLength(4);
    });

    await step('Titles are headings', async () => {
      await expect(
        canvas.getByRole('heading', {
          level: 3,
          name: 'Tilskudd til videreutdanning for lærere',
        }),
      ).toBeInTheDocument();
    });

    await step('Values have labels for screen readers', async () => {
      const [firstItem] = canvas.getAllByRole('listitem');
      await expect(firstItem).toHaveTextContent('Status: Åpen');
      await expect(firstItem).toHaveTextContent('Område: Grunnopplæring');
      await expect(firstItem).toHaveTextContent('Saksnummer: Sak 0412');
    });
  },
});

export const MultipleTags = meta.story({
  args: { 'aria-label': 'Tilskuddsordninger' },
  render: (args) => (
    <DataList {...args}>
      {grants.map((grant) => (
        <DataList.Item key={grant.caseNumber}>
          <DataList.Row>
            <DataList.Title>{grant.title}</DataList.Title>
            <DataList.Value label="Status">
              <Tag data-color={grantStatusColor[grant.status]}>
                {grant.status}
              </Tag>
            </DataList.Value>
            <DataList.Value label="Område">
              <Tag data-color="neutral">{grant.area}</Tag>
            </DataList.Value>
            <DataList.Value label="Mottaker">
              <Tag data-color="neutral">{grant.recipient}</Tag>
            </DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value>Søknadsfrist {grant.deadline}</DataList.Value>
            <DataList.Value>Saksbehandler {grant.caseworker}</DataList.Value>
          </DataList.Row>
          <DataList.Aside>
            <DataList.Value label="Saksnummer">
              Sak {grant.caseNumber}
            </DataList.Value>
          </DataList.Aside>
        </DataList.Item>
      ))}
    </DataList>
  ),
});

export const TagInAside = meta.story({
  args: { 'aria-label': 'Tilskuddsordninger' },
  render: (args) => (
    <DataList {...args}>
      {grants.map((grant) => (
        <DataList.Item key={grant.caseNumber}>
          <DataList.Row>
            <DataList.Title>{grant.title}</DataList.Title>
            <DataList.Value>Søknadsfrist {grant.deadline}</DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value label="Område">{grant.area}</DataList.Value>
            <DataList.Value label="Mottaker">{grant.recipient}</DataList.Value>
            <DataList.Value>Saksbehandler {grant.caseworker}</DataList.Value>
          </DataList.Row>
          <DataList.Aside>
            <DataList.Value label="Status">
              <Tag data-color={grantStatusColor[grant.status]}>
                {grant.status}
              </Tag>
            </DataList.Value>
          </DataList.Aside>
        </DataList.Item>
      ))}
    </DataList>
  ),
});

const onOpenGrant = fn();
const onGrantAction = fn();

const grantActions: {
  name: string;
  Icon: typeof PencilIcon;
  color?: 'danger';
}[] = [
  { name: 'Rediger', Icon: PencilIcon },
  { name: 'Slett', Icon: TrashIcon, color: 'danger' },
];

export const WithMenu = meta.story({
  args: { 'aria-label': 'Tilskuddsordninger' },
  render: (args) => (
    <DataList {...args}>
      {grants.map((grant) => (
        <DataList.Item key={grant.caseNumber} clickable>
          <DataList.Row>
            <DataList.Title>
              <Link
                href={`#tilskudd-${grant.caseNumber}`}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenGrant(grant.caseNumber);
                }}
              >
                {grant.title}
              </Link>
            </DataList.Title>
            <DataList.Value label="Status">
              <Tag data-color={grantStatusColor[grant.status]}>
                {grant.status}
              </Tag>
            </DataList.Value>
            <DataList.Value>Søknadsfrist {grant.deadline}</DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value label="Område">{grant.area}</DataList.Value>
            <DataList.Value label="Mottaker">{grant.recipient}</DataList.Value>
            <DataList.Value>Saksbehandler {grant.caseworker}</DataList.Value>
          </DataList.Row>
          <DataList.Aside>
            <Dropdown.TriggerContext>
              <Dropdown.Trigger
                variant="tertiary"
                data-size="sm"
                icon
                aria-label={`Handlinger for ${grant.title}`}
              >
                <MenuElipsisVerticalIcon aria-hidden />
              </Dropdown.Trigger>
              <Dropdown placement="bottom-end">
                <Dropdown.List>
                  {grantActions.map(({ name, Icon, color }) => (
                    <Dropdown.Item key={name}>
                      <Dropdown.Button
                        data-color={color}
                        onClick={() => onGrantAction(grant.caseNumber, name)}
                      >
                        <Icon aria-hidden />
                        {name}
                      </Dropdown.Button>
                    </Dropdown.Item>
                  ))}
                </Dropdown.List>
              </Dropdown>
            </Dropdown.TriggerContext>
          </DataList.Aside>
        </DataList.Item>
      ))}
    </DataList>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    onOpenGrant.mockClear();
    onGrantAction.mockClear();

    await step('Choosing an action does not open the item', async () => {
      await userEvent.click(
        canvas.getByRole('button', {
          name: 'Handlinger for Tilskudd til lærlinger i bedrift',
        }),
      );
      await userEvent.click(
        await canvas.findByRole('button', { name: 'Rediger' }),
      );
      await expect(onGrantAction).toHaveBeenCalledWith('0633', 'Rediger');
      await expect(onOpenGrant).not.toHaveBeenCalled();
    });
  },
});

export const Loading = meta.story({
  args: { 'aria-label': 'Tilskuddsordninger', 'aria-busy': true },
  render: (args) => (
    <DataList {...args}>
      {grants.map((grant) => (
        <DataList.Item key={grant.caseNumber}>
          {/* One skeleton per row, so no dots are shown between them. No
              `DataList.Title`, since an empty heading would be read out. */}
          <DataList.Row>
            <DataList.Value>
              <Skeleton variant="text" width={36} />
            </DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value>
              <Skeleton variant="text" width={30} />
            </DataList.Value>
          </DataList.Row>
          <DataList.Aside>
            <DataList.Value>
              <Skeleton variant="text" width={3} />
            </DataList.Value>
          </DataList.Aside>
        </DataList.Item>
      ))}
    </DataList>
  ),
});

/* Saksbehandlere */

type Caseworker = {
  id: number;
  name: string;
  initials: string;
  role: string;
  department: string;
  email: string;
  unread: number;
};

const caseworkers: Caseworker[] = [
  {
    id: 1,
    name: 'Kari Nordmann',
    initials: 'KN',
    role: 'Seniorrådgiver',
    department: 'Avdeling for eksamen',
    email: 'kari.nordmann@udir.no',
    unread: 3,
  },
  {
    id: 2,
    name: 'Ola Nordmann',
    initials: 'ON',
    role: 'Rådgiver',
    department: 'Avdeling for læreplaner',
    email: 'ola.nordmann@udir.no',
    unread: 0,
  },
  {
    id: 3,
    name: 'Per Hansen',
    initials: 'PH',
    role: 'Seniorrådgiver',
    department: 'Avdeling for tilsyn',
    email: 'per.hansen@udir.no',
    unread: 12,
  },
];

export const WithAvatar = meta.story({
  args: { 'aria-label': 'Saksbehandlere' },
  render: (args) => (
    <DataList {...args}>
      {caseworkers.map((person) => (
        <DataList.Item key={person.id}>
          {/* The name is in the title, so the avatar is only decoration */}
          <Avatar aria-label={person.name} aria-hidden>
            {person.initials}
          </Avatar>
          <DataList.Row>
            <DataList.Title>{person.name}</DataList.Title>
            <DataList.Value label="Stilling">{person.role}</DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value label="Avdeling">
              {person.department}
            </DataList.Value>
            <DataList.Value label="E-post">{person.email}</DataList.Value>
          </DataList.Row>
          {person.unread > 0 && (
            <DataList.Aside>
              <Badge count={person.unread} maxCount={9} aria-hidden />
              <span className="ds-sr-only">
                {person.unread} uleste meldinger
              </span>
            </DataList.Aside>
          )}
        </DataList.Item>
      ))}
    </DataList>
  ),
});

/* Læreplaner */

type CurriculumStatus = 'Gjeldende' | 'Utgått';

type Curriculum = {
  code: string;
  title: string;
  status: CurriculumStatus;
  subjectType: string;
  level: string;
  replacedBy?: string;
};

const curricula: Curriculum[] = [
  {
    code: 'MAT01-05',
    title: 'Læreplan i matematikk 1.–10. trinn',
    status: 'Gjeldende',
    subjectType: 'Fellesfag',
    level: 'Grunnskolen',
  },
  {
    code: 'ENG01-04',
    title: 'Læreplan i engelsk',
    status: 'Gjeldende',
    subjectType: 'Fellesfag',
    level: 'Grunnskolen og videregående',
  },
  {
    code: 'NAT01-04',
    title: 'Læreplan i naturfag',
    status: 'Gjeldende',
    subjectType: 'Fellesfag',
    level: 'Grunnskolen og videregående',
  },
  {
    code: 'NOR01-06',
    title: 'Læreplan i norsk',
    status: 'Utgått',
    subjectType: 'Fellesfag',
    level: 'Grunnskolen og videregående',
    replacedBy: 'NOR01-07',
  },
];

const curriculumStatusColor: Record<CurriculumStatus, TagProps['data-color']> =
  {
    Gjeldende: 'success',
    Utgått: 'neutral',
  };

const onOpenCurriculum = fn();

export const ClickableRows = meta.story({
  args: { 'aria-label': 'Læreplaner' },
  render: (args) => (
    <DataList {...args}>
      {curricula.map((curriculum) => (
        <DataList.Item key={curriculum.code} clickable>
          <DataList.Row>
            <DataList.Title>
              <Link
                href={`#${curriculum.code}`}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenCurriculum(curriculum.code);
                }}
              >
                {curriculum.title}
              </Link>
            </DataList.Title>
            <DataList.Value label="Status">
              <Tag data-color={curriculumStatusColor[curriculum.status]}>
                {curriculum.status}
              </Tag>
            </DataList.Value>
            <DataList.Value label="Læreplankode">
              {curriculum.code}
            </DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value label="Fagtype">
              {curriculum.subjectType}
            </DataList.Value>
            <DataList.Value label="Nivå">{curriculum.level}</DataList.Value>
            {curriculum.replacedBy && (
              <DataList.Value>
                Erstattet av {curriculum.replacedBy}
              </DataList.Value>
            )}
          </DataList.Row>
        </DataList.Item>
      ))}
    </DataList>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    onOpenCurriculum.mockClear();

    await step('Clicking anywhere on the item follows the link', async () => {
      await userEvent.click(canvas.getByText('ENG01-04'));
      await expect(onOpenCurriculum).toHaveBeenCalledWith('ENG01-04');
    });

    await step('The link is reachable with the keyboard', async () => {
      await userEvent.tab();
      await expect(
        canvas.getByRole('link', {
          name: 'Læreplan i matematikk 1.–10. trinn',
        }),
      ).toHaveFocus();
    });
  },
});

/* Høringssvar */

type Response = {
  id: string;
  hearing: string;
  respondent: string;
  status: 'Utkast' | 'Sendt inn';
  changed: string;
};

const responses: Response[] = [
  {
    id: '2026-1187-1',
    hearing: 'Forslag til endringer i forskrift til opplæringsloven',
    respondent: 'Oslo kommune',
    status: 'Utkast',
    changed: '27. november',
  },
  {
    id: '2026-1187-2',
    hearing: 'Forslag til endringer i forskrift til opplæringsloven',
    respondent: 'Bergen kommune',
    status: 'Sendt inn',
    changed: '20. november',
  },
  {
    id: '2026-0954-1',
    hearing: 'Forslag til ny læreplan i matematikk',
    respondent: 'Trondheim kommune',
    status: 'Utkast',
    changed: '26. november',
  },
];

const onOpenResponse = fn();
const onResponseAction = fn();

export const WithActions = meta.story({
  args: { 'aria-label': 'Høringssvar' },
  render: (args) => (
    <DataList {...args}>
      {responses.map((response) => (
        <DataList.Item key={response.id} clickable>
          <DataList.Row>
            <DataList.Title>
              <Link
                href={`#svar-${response.id}`}
                onClick={(event) => {
                  event.preventDefault();
                  onOpenResponse(response.id);
                }}
              >
                {response.hearing}
              </Link>
            </DataList.Title>
            <DataList.Value label="Status">
              <Tag
                data-color={
                  response.status === 'Utkast' ? 'neutral' : 'success'
                }
              >
                {response.status}
              </Tag>
            </DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value label="Avsender">
              {response.respondent}
            </DataList.Value>
            <DataList.Value>Endret {response.changed}</DataList.Value>
          </DataList.Row>
          {response.status === 'Utkast' && (
            <DataList.Aside>
              {[
                { name: 'Rediger', Icon: PencilIcon },
                { name: 'Slett', Icon: TrashIcon, color: 'danger' as const },
              ].map(({ name, Icon, color }) => (
                <Button
                  key={name}
                  variant="tertiary"
                  data-size="sm"
                  data-color={color}
                  onClick={() => onResponseAction(response.id, name)}
                >
                  <Icon aria-hidden />
                  {name}
                  {/* Makes the name unique, and still starts with the
                      visible text */}
                  <span className="ds-sr-only">
                    {' '}
                    svar fra {response.respondent}
                  </span>
                </Button>
              ))}
            </DataList.Aside>
          )}
        </DataList.Item>
      ))}
    </DataList>
  ),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    onOpenResponse.mockClear();
    onResponseAction.mockClear();

    await step('Actions do not trigger the link of the item', async () => {
      await userEvent.click(
        canvas.getByRole('button', {
          name: 'Rediger svar fra Trondheim kommune',
        }),
      );
      await expect(onResponseAction).toHaveBeenCalledWith(
        '2026-0954-1',
        'Rediger',
      );
      await expect(onOpenResponse).not.toHaveBeenCalled();
    });
  },
});

/* Skoler */

const schools = allSchools.slice(0, 10);

const schoolStatusColor: Record<SchoolStatus, TagProps['data-color']> = {
  Ferdig: 'success',
  Behandles: 'info',
  Avvist: 'danger',
};

function SchoolRows({ school, href }: { school: School; href?: string }) {
  return (
    <>
      <DataList.Row>
        <DataList.Title>
          {href ? (
            <Link href={href}>{school.schoolName}</Link>
          ) : (
            school.schoolName
          )}
        </DataList.Title>
        <DataList.Value label="Status">
          <Tag data-color={schoolStatusColor[school.status]}>
            {school.status}
          </Tag>
        </DataList.Value>
      </DataList.Row>
      <DataList.Row>
        <DataList.Value label="År">{school.year}</DataList.Value>
        <DataList.Value label="Kommune">{school.municipality}</DataList.Value>
        <DataList.Value label="System">{school.systemName}</DataList.Value>
      </DataList.Row>
      <DataList.Aside>
        <DataList.Value>Org.nr. {school.organizationNumber}</DataList.Value>
      </DataList.Aside>
    </>
  );
}

export const Selectable = meta.story({
  args: { 'aria-label': 'Skoler som har rapportert' },
  render: function Render(args) {
    const { getCheckboxProps } = useCheckboxGroup({ name: 'valgte-skoler' });
    return (
      <DataList {...args}>
        {schools.slice(0, 4).map((school) => {
          const checkboxId = `datalist-velg-skole-${school.id}`;
          return (
            <DataList.Item key={school.id} data-clickdelegatefor={checkboxId}>
              <Checkbox
                id={checkboxId}
                aria-label={`Velg ${school.schoolName}`}
                {...getCheckboxProps(school.id)}
              />
              <SchoolRows school={school} />
            </DataList.Item>
          );
        })}
      </DataList>
    );
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const checkbox = canvas.getByRole('checkbox', {
      name: 'Velg Ammerud skole',
    });

    await step('Clicking the item toggles its checkbox', async () => {
      await expect(checkbox).not.toBeChecked();
      await userEvent.click(canvas.getByText('Org.nr. 22222222'));
      await expect(checkbox).toBeChecked();
    });

    await step('Clicking the checkbox itself toggles it once', async () => {
      await userEvent.click(checkbox);
      await expect(checkbox).not.toBeChecked();
    });
  },
});

export const Wrapping = meta.story({
  args: { 'aria-label': 'Skoler som har rapportert' },
  render: (args) => (
    <div style={{ maxWidth: '22rem' }}>
      <DataList {...args}>
        {schools.slice(0, 3).map((school) => (
          <DataList.Item key={school.id}>
            <SchoolRows school={school} href={`#skole-${school.id}`} />
          </DataList.Item>
        ))}
      </DataList>
    </div>
  ),
  play: async ({ canvasElement, step }) => {
    await step('Links alone do not make items clickable', async () => {
      for (const item of within(canvasElement).getAllByRole('listitem')) {
        await expect(item).not.toHaveAttribute('data-clickdelegatefor');
      }
    });
  },
});

/* Høringer */

type Hearing = {
  caseNumber: string;
  title: string;
  open: boolean;
  deadline: string;
  type: string;
  published: string;
};

const hearings: Hearing[] = [
  {
    caseNumber: '1187',
    title: 'Høring om nye læreplaner i kroppsøving',
    open: true,
    deadline: '1. februar 2027',
    type: 'Læreplan',
    published: '2. november 2026',
  },
  {
    caseNumber: '0954',
    title: 'Høring om endringer i rammeplanen for SFO',
    open: false,
    deadline: '1. oktober 2026',
    type: 'Rammeplan',
    published: '20. juni 2026',
  },
];

function HearingActions({ caseNumber }: { caseNumber: string }) {
  return (
    <>
      <Tooltip content={`Last ned høringsnotatet for sak ${caseNumber}`}>
        <Button icon variant="tertiary" data-size="sm">
          <DownloadIcon aria-hidden />
        </Button>
      </Tooltip>
      <Tooltip content={`Få varsler om sak ${caseNumber}`}>
        <Button icon variant="tertiary" data-size="sm">
          <BellIcon aria-hidden />
        </Button>
      </Tooltip>
    </>
  );
}

export const MuchContent = meta.story({
  args: { 'aria-label': 'Høringer' },
  render: (args) => (
    <DataList {...args}>
      <DataList.Item clickable>
        <DataList.Row>
          <DataList.Title>
            <Link href="#hoering-2026-1234">
              Høring om endringer i forskrift til opplæringslova om
              standpunktvurdering, eksamen og klagebehandling for elever som
              bytter skole i løpet av skoleåret
            </Link>
          </DataList.Title>
          <DataList.Value label="Status">
            <Tag data-color="success">Åpen</Tag>
          </DataList.Value>
          <DataList.Value>Høringsfrist 15. januar 2027</DataList.Value>
        </DataList.Row>
        <DataList.Row>
          <DataList.Value label="Type">Forskriftsendring</DataList.Value>
          <DataList.Value label="Tema">Vurdering og eksamen</DataList.Value>
          <DataList.Value label="Målgruppe">
            Skoleeiere, skoleledere, lærere og elevorganisasjoner
          </DataList.Value>
          <DataList.Value>Publisert 13. november 2026</DataList.Value>
          <DataList.Value>
            Kontaktperson Markus Johannessen-Bergstrøm
          </DataList.Value>
        </DataList.Row>
        <DataList.Row>
          <DataList.Value label="Sammendrag">
            Elever som bytter skole midt i skoleåret får i dag ikke alltid med
            seg vurderingene fra forrige skole. Vi foreslår at
            halvårsvurderinger, underveisvurderinger og fritak skal følge eleven
            til den nye skolen, og at fristene for klage regnes fra da eleven
            fikk vurderingen.
          </DataList.Value>
        </DataList.Row>
        <DataList.Row>
          <DataList.Value label="Emner">
            <span
              style={{
                display: 'inline-flex',
                flexWrap: 'wrap',
                gap: 'var(--ds-size-2)',
              }}
            >
              <Tag>Standpunkt</Tag>
              <Tag>Eksamen</Tag>
              <Tag>Klage</Tag>
              <Tag>Skolebytte</Tag>
            </span>
          </DataList.Value>
        </DataList.Row>
        <DataList.Aside>
          <DataList.Value>Sak 2026/1234</DataList.Value>
          <HearingActions caseNumber="2026/1234" />
        </DataList.Aside>
      </DataList.Item>
      {hearings.map((hearing) => (
        <DataList.Item key={hearing.caseNumber} clickable>
          <DataList.Row>
            <DataList.Title>
              <Link href={`#hoering-${hearing.caseNumber}`}>
                {hearing.title}
              </Link>
            </DataList.Title>
            <DataList.Value label="Status">
              <Tag data-color={hearing.open ? 'success' : 'neutral'}>
                {hearing.open ? 'Åpen' : 'Avsluttet'}
              </Tag>
            </DataList.Value>
            <DataList.Value>Høringsfrist {hearing.deadline}</DataList.Value>
          </DataList.Row>
          <DataList.Row>
            <DataList.Value label="Type">{hearing.type}</DataList.Value>
            <DataList.Value>Publisert {hearing.published}</DataList.Value>
          </DataList.Row>
          <DataList.Aside>
            <DataList.Value>Sak {hearing.caseNumber}</DataList.Value>
            <HearingActions caseNumber={hearing.caseNumber} />
          </DataList.Aside>
        </DataList.Item>
      ))}
    </DataList>
  ),
});

const PAGE_SIZE = 5;

export const ListOrTable = meta.story({
  args: { 'aria-label': 'Skoler som har rapportert' },
  parameters: { docs: advancedCodeDocs },
  render: function Render(args) {
    const [view, setView] = useState('liste');
    const [page, setPage] = useState(1);

    const totalPages = Math.ceil(schools.length / PAGE_SIZE);
    const currentPage = page;
    const visible = schools.slice(
      (currentPage - 1) * PAGE_SIZE,
      currentPage * PAGE_SIZE,
    );
    const { pages, nextButtonProps, prevButtonProps } = usePagination({
      currentPage,
      totalPages,
      showPages: 5,
      setCurrentPage: setPage,
    });

    return (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--ds-size-6)',
        }}
      >
        <ToggleGroup
          aria-label="Visning"
          value={view}
          onChange={setView}
          style={{ alignSelf: 'start' }}
        >
          <ToggleGroup.Item value="liste">Liste</ToggleGroup.Item>
          <ToggleGroup.Item value="tabell">Tabell</ToggleGroup.Item>
        </ToggleGroup>

        {/* Tells screen reader users that the content changed when they
            switch page, since focus stays on the pagination. */}
        <Paragraph aria-live="polite" data-size="sm">
          Viser {(currentPage - 1) * PAGE_SIZE + 1}–
          {(currentPage - 1) * PAGE_SIZE + visible.length} av {schools.length}{' '}
          skoler
        </Paragraph>

        {view === 'liste' ? (
          <DataList {...args}>
            {visible.map((school) => (
              <DataList.Item key={school.id} clickable>
                <SchoolRows school={school} href={`#skole-${school.id}`} />
              </DataList.Item>
            ))}
          </DataList>
        ) : (
          <Table border>
            <caption className="ds-sr-only">Skoler som har rapportert</caption>
            <Table.Head>
              <Table.Row>
                <Table.HeaderCell>Skolenavn</Table.HeaderCell>
                <Table.HeaderCell>Status</Table.HeaderCell>
                <Table.HeaderCell>År</Table.HeaderCell>
                <Table.HeaderCell>Kommune</Table.HeaderCell>
                <Table.HeaderCell>Fylke</Table.HeaderCell>
                <Table.HeaderCell>System</Table.HeaderCell>
                <Table.HeaderCell>Org.nummer</Table.HeaderCell>
              </Table.Row>
            </Table.Head>
            <Table.Body>
              {visible.map((school) => (
                <Table.Row key={school.id}>
                  <Table.Cell>
                    <Link href={`#skole-${school.id}`}>
                      {school.schoolName}
                    </Link>
                  </Table.Cell>
                  <Table.Cell>
                    <Tag data-color={schoolStatusColor[school.status]}>
                      {school.status}
                    </Tag>
                  </Table.Cell>
                  <Table.Cell>{school.year}</Table.Cell>
                  <Table.Cell>{school.municipality}</Table.Cell>
                  <Table.Cell>{school.county}</Table.Cell>
                  <Table.Cell>{school.systemName}</Table.Cell>
                  <Table.Cell>{school.organizationNumber}</Table.Cell>
                </Table.Row>
              ))}
            </Table.Body>
          </Table>
        )}

        <Pagination aria-label="Sidenavigering for skoler">
          <Pagination.List>
            <Pagination.Item>
              <Pagination.Button
                aria-label="Forrige side"
                {...prevButtonProps}
              />
            </Pagination.Item>
            {pages.map(({ page, itemKey, buttonProps }) => (
              <Pagination.Item key={itemKey}>
                {typeof page === 'number' && (
                  <Pagination.Button
                    aria-label={`Side ${page}`}
                    {...buttonProps}
                  >
                    {page}
                  </Pagination.Button>
                )}
              </Pagination.Item>
            ))}
            <Pagination.Item>
              <Pagination.Button aria-label="Neste side" {...nextButtonProps} />
            </Pagination.Item>
          </Pagination.List>
        </Pagination>
      </div>
    );
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);

    await step('Switching to table shows the same schools', async () => {
      await userEvent.click(canvas.getByText('Tabell'));
      await expect(canvas.getByRole('table')).toBeInTheDocument();
      await userEvent.click(canvas.getByText('Liste'));
      await expect(
        canvas.getByRole('list', { name: 'Skoler som har rapportert' }),
      ).toBeInTheDocument();
    });

    await step('Changing page is announced', async () => {
      await expect(canvas.getByText('Viser 1–5 av 10 skoler')).toHaveAttribute(
        'aria-live',
        'polite',
      );
      await userEvent.click(canvas.getByRole('button', { name: 'Side 2' }));
      await expect(canvas.getByText('Viser 6–10 av 10 skoler')).toBeVisible();
    });
  },
});
