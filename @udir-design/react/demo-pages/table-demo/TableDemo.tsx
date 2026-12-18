import cl from 'clsx/lite';
import type { HTMLAttributes } from 'react';
import { useMemo, useState } from 'react';
import { ArrowsUpDownIcon } from '@udir-design/icons';
import { Alert } from 'src/components/alert';
import { Avatar } from 'src/components/avatar';
import { Checkbox } from 'src/components/checkbox';
import { Chip } from 'src/components/chip';
import { DataList } from 'src/components/dataList';
import { Divider } from 'src/components/divider';
import { Dropdown } from 'src/components/dropdown';
import { ErrorSummary } from 'src/components/errorSummary';
import { Fieldset } from 'src/components/fieldset';
import { Search } from 'src/components/search';
import { Table } from 'src/components/table';
import { Tag } from 'src/components/tag';
import { ToggleGroup } from 'src/components/toggleGroup';
import { Heading } from 'src/components/typography/heading';
import { Paragraph } from 'src/components/typography/paragraph';
import { useCheckboxGroup } from 'src/hooks/useCheckboxGroup';
import classes from './TableDemo.module.css';
import { DeleteDialog } from './components/DeleteDialog';
import { ExportDialog } from './components/ExportDialog';
import PaginationControls from './components/PaginationControls';
import type { Student } from './data/students';
import { STUDENTS } from './data/students';
import { useFilterData } from './utilities/useFilterData';
import useSortableData, {
  type SortDirection,
} from './utilities/useSortableData';

// Ordered from lowest to highest, which is also the sort order
const levels = ['Barnehage', 'Grunnskole', 'Videregående'];

const sortValues = {
  educationLevel: (student: Student) => levels.indexOf(student.educationLevel),
};

const sortOptions: {
  label: string;
  field: keyof Student | null;
  direction: SortDirection;
}[] = [
  { label: 'Ingen sortering', field: null, direction: undefined },
  { label: 'Navn (A–Å)', field: 'name', direction: 'ascending' },
  { label: 'Navn (Å–A)', field: 'name', direction: 'descending' },
  {
    label: 'Utdanningsnivå (lavt–høyt)',
    field: 'educationLevel',
    direction: 'ascending',
  },
  {
    label: 'Utdanningsnivå (høyt–lavt)',
    field: 'educationLevel',
    direction: 'descending',
  },
];

type TableDemoProps = HTMLAttributes<HTMLDivElement>;

export const TableDemo = ({ ...props }: TableDemoProps) => {
  const itemsPerPage = 5;
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [students, setStudents] = useState<Student[]>(STUDENTS);
  const [showErrorSummary, setShowErrorSummary] = useState(false);
  const [selectedStudentIds, setSelectedStudentIds] = useState<string[]>([]);
  const [view, setView] = useState('tabell');
  const [sortMenuOpen, setSortMenuOpen] = useState(false);

  // Merge selected students from different pages.
  const handleCheckboxChange = (newSelectedStudentIds: string[]) => {
    setShowErrorSummary(false);
    const currentPageIds = currentUsers.map((student) => student.id.toString());
    const filteredPrev = selectedStudentIds.filter(
      (val) => !currentPageIds.includes(val),
    );
    setSelectedStudentIds([...filteredPrev, ...newSelectedStudentIds]);
  };

  const { getCheckboxProps } = useCheckboxGroup({
    name: 'my-checkbox',
    value: selectedStudentIds,
    onChange: handleCheckboxChange,
    error: showErrorSummary,
  });

  // Hook for filtering the users.
  const {
    filteredData: filteredByEducation,
    filters,
    updateFilter,
  } = useFilterData(students, { educationLevel: levels });

  // Handle the change of the education filter.
  const handleEducationFilterChange = (level: string) => {
    const currentFilter = filters.educationLevel as string[];
    if (currentFilter.includes(level)) {
      updateFilter(
        'educationLevel',
        currentFilter.filter((filterItem) => filterItem !== level),
      );
    } else {
      updateFilter('educationLevel', [...currentFilter, level]);
    }
    setCurrentPage(1);
  };

  // Filter users based on the search query.
  const filteredStudents = useMemo(() => {
    return searchQuery
      ? filteredByEducation.filter(
          (student) =>
            student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            student.phone.includes(searchQuery),
        )
      : filteredByEducation;
  }, [searchQuery, filteredByEducation]);

  // Hook for sorting the users.
  const { sortedData, sortField, sortDirection, handleSort, setSort } =
    useSortableData(filteredStudents, null, sortValues);

  const activeSortOption = sortOptions.find(
    ({ field, direction }) =>
      field === sortField && direction === sortDirection,
  );

  const totalPages = Math.ceil(sortedData.length / itemsPerPage);

  // Get the users for the current page from the sorted list.
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentUsers = sortedData.slice(startIndex, startIndex + itemsPerPage);

  const isStudentsSelected = selectedStudentIds.length > 0;

  // Handler to delete a student by id.
  const handleDelete = (id: number) => {
    setStudents((prev) => prev.filter((student) => student.id !== id));
  };

  // Handler to export the selected students.
  const handleExport = (
    dialogExportRef: React.RefObject<HTMLDialogElement | null>,
  ) => {
    if (!isStudentsSelected) {
      setShowErrorSummary(true);
    } else {
      setShowErrorSummary(false);
      dialogExportRef.current?.showModal();
    }
  };

  return (
    <div {...props} data-size="auto" id="main-content">
      <div className={cl(classes.card)}>
        <Alert>Elevlisten vil bli oppdatert ved semesterstart.</Alert>
        <Heading data-size="md" className={classes.cardTitle}>
          Elevliste
        </Heading>
        <Divider />
        <div className={classes.tableHeader}>
          <Fieldset>
            <Fieldset.Legend>Filtrer på utdanningsnivå</Fieldset.Legend>
            <div className={classes.tableFilter}>
              {levels.map((level) => (
                <Chip.Checkbox
                  key={level}
                  value={level}
                  defaultChecked
                  onChange={(e) => handleEducationFilterChange(e.target.value)}
                >
                  {level}
                </Chip.Checkbox>
              ))}
            </div>
          </Fieldset>
          <div className={classes.tableActions}>
            <Search className={classes.tableSearch}>
              <Search.Input
                name="search"
                aria-label="Søk"
                placeholder="Søk"
                value={searchQuery}
                autoComplete="off"
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setCurrentPage(1);
                }}
              />
              <Search.Clear onClick={() => setSearchQuery('')} />
            </Search>
            <ToggleGroup aria-label="Visning" value={view} onChange={setView}>
              <ToggleGroup.Item value="tabell">Tabell</ToggleGroup.Item>
              <ToggleGroup.Item value="liste">Liste</ToggleGroup.Item>
            </ToggleGroup>
          </div>
        </div>
        {view === 'liste' ? (
          <div className={classes.list}>
            <div className={classes.listHeader}>
              <Checkbox
                id="checkbox-select-all"
                label="Velg alle på siden"
                {...getCheckboxProps({
                  allowIndeterminate: true,
                  value: 'all',
                })}
              />
              <div className={classes.listSort}>
                {/* Always rendered so screen readers announce sort changes */}
                <Paragraph data-size="sm">
                  {activeSortOption?.field &&
                    `Sortert etter: ${activeSortOption.label}`}
                </Paragraph>
                <Dropdown.TriggerContext>
                  <Dropdown.Trigger
                    variant="secondary"
                    onClick={() => setSortMenuOpen(!sortMenuOpen)}
                  >
                    Sorter
                    <ArrowsUpDownIcon aria-hidden />
                  </Dropdown.Trigger>
                  <Dropdown
                    placement="bottom-end"
                    open={sortMenuOpen}
                    onClose={() => setSortMenuOpen(false)}
                  >
                    <Dropdown.Heading>Sorter etter</Dropdown.Heading>
                    <Dropdown.List>
                      {sortOptions.map((option) => (
                        <Dropdown.Item
                          key={option.label}
                          aria-current={
                            option === activeSortOption || undefined
                          }
                        >
                          <Dropdown.Button
                            onClick={() => {
                              setSort(option.field, option.direction);
                              setSortMenuOpen(false);
                            }}
                          >
                            {option.label}
                          </Dropdown.Button>
                        </Dropdown.Item>
                      ))}
                    </Dropdown.List>
                  </Dropdown>
                </Dropdown.TriggerContext>
              </div>
            </div>
            <DataList aria-label="Elever">
              {currentUsers.map((student) => (
                <DataList.Item
                  key={student.id}
                  data-clickdelegatefor={'checkbox-' + student.id}
                >
                  <Checkbox
                    id={'checkbox-' + student.id}
                    aria-label={'Velg ' + student.name}
                    {...getCheckboxProps({
                      value: student.id.toString(),
                    })}
                    checked={selectedStudentIds.includes(student.id.toString())}
                  />
                  <DataList.Row>
                    <DataList.Title>{student.name}</DataList.Title>
                    <DataList.Value label="Status">
                      <Tag data-color={tagColor(student.status)}>
                        {student.status}
                      </Tag>
                    </DataList.Value>
                  </DataList.Row>
                  <DataList.Row>
                    <DataList.Value label="Utdanningsnivå">
                      {student.educationLevel}
                    </DataList.Value>
                    <DataList.Value>
                      Sist endret {student.edited}
                    </DataList.Value>
                    <DataList.Value>Tlf. {student.phone}</DataList.Value>
                  </DataList.Row>
                  <DataList.Aside>
                    <DeleteDialog
                      student={student}
                      handleDelete={handleDelete}
                    />
                  </DataList.Aside>
                </DataList.Item>
              ))}
            </DataList>
          </div>
        ) : (
          <div className={classes.tableContainer}>
            <Table border className={classes.table}>
              <Table.Head>
                <Table.Row className={classes.row}>
                  <Table.HeaderCell>
                    <Checkbox
                      id="checkbox-select-all"
                      aria-label="Select all"
                      {...getCheckboxProps({
                        allowIndeterminate: true,
                        value: 'all',
                      })}
                    />
                  </Table.HeaderCell>
                  <Table.HeaderCell
                    sort={sortField === 'name' ? sortDirection : 'none'}
                    onClick={() => handleSort('name')}
                  >
                    Navn
                  </Table.HeaderCell>
                  <Table.HeaderCell
                    sort={
                      sortField === 'educationLevel' ? sortDirection : 'none'
                    }
                    onClick={() => handleSort('educationLevel')}
                  >
                    Utdanningsnivå
                  </Table.HeaderCell>
                  <Table.HeaderCell>Sist endret</Table.HeaderCell>
                  <Table.HeaderCell>Telefon</Table.HeaderCell>
                  <Table.HeaderCell>Status</Table.HeaderCell>
                  <Table.HeaderCell>Slett</Table.HeaderCell>
                </Table.Row>
              </Table.Head>
              <Table.Body>
                {currentUsers.map((student) => (
                  <Table.Row className={classes.row} key={student.id}>
                    <Table.Cell>
                      <Checkbox
                        id={'checkbox-' + student.id}
                        aria-label={'Check ' + student.name}
                        {...getCheckboxProps({
                          value: student.id.toString(),
                        })}
                        checked={selectedStudentIds.includes(
                          student.id.toString(),
                        )}
                      />
                    </Table.Cell>
                    <Table.Cell>
                      <div className={classes.student}>
                        <Avatar aria-label={student.name} />
                        {student.name}
                      </div>
                    </Table.Cell>
                    <Table.Cell>{student.educationLevel}</Table.Cell>
                    <Table.Cell>{student.edited}</Table.Cell>
                    <Table.Cell>{student.phone}</Table.Cell>
                    <Table.Cell>
                      <Tag data-color={tagColor(student.status)}>
                        {student.status}
                      </Tag>
                    </Table.Cell>
                    <Table.Cell>
                      <DeleteDialog
                        student={student}
                        handleDelete={handleDelete}
                      />
                    </Table.Cell>
                  </Table.Row>
                ))}
              </Table.Body>
            </Table>
          </div>
        )}
        <div className={classes.tableFooter}>
          <ExportDialog handleExport={handleExport} />
          <PaginationControls
            currentPage={currentPage}
            totalPages={totalPages}
            setCurrentPage={setCurrentPage}
          />
        </div>
        {showErrorSummary && (
          <ErrorSummary>
            <ErrorSummary.Heading>
              For å eksportere liste må du gjøre følgende:
            </ErrorSummary.Heading>
            <ErrorSummary.List>
              <ErrorSummary.Item>
                <ErrorSummary.Link href="#checkbox-select-all">
                  Velge studenter som skal eksporteres
                </ErrorSummary.Link>
              </ErrorSummary.Item>
            </ErrorSummary.List>
          </ErrorSummary>
        )}
      </div>
    </div>
  );
};

const tagColor = (status: string) => {
  switch (status) {
    case 'Ny':
      return 'info';
    case 'Eksportert':
      return 'success';
    case 'Ikke eksportert':
      return 'warning';
    default:
      return 'info';
  }
};
