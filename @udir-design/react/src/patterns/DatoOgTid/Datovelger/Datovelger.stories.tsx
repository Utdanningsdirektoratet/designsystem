import {
  format,
  isSameDay,
  isValid,
  isWeekend,
  isWithinInterval,
  parse,
} from 'date-fns';
import { nb } from 'date-fns/locale/nb';
import { type SyntheticEvent, useState } from 'react';
import DatePicker from 'react-datepicker';
import { expect, userEvent, within } from 'storybook/test';
import preview from '.storybook/preview';
import { advancedCodeDocs } from '.storybook/utils/sourceTransformers';
// oxlint-disable-next-line no-restricted-imports -- react-datepicker only ships CSS in dist/
import 'react-datepicker/dist/react-datepicker.css';
import './datepicker.css';
import { Field } from '../../../components/field';
import { Input } from '../../../components/input';
import { Label } from '../../../components/typography/label';
import { Paragraph } from '../../../components/typography/paragraph';
import { ValidationMessage } from '../../../components/typography/validationMessage';
import { CustomContainer, CustomHeader } from './docs/DatePickerParts';

const meta = preview.meta({
  title: 'Patterns/Dato og tid/Datovelger',
  tags: ['alpha', 'udir'],
  parameters: {
    componentOrigin: { originator: 'self' },
    layout: 'centered',
  },
});

export const UtsattEksamen = meta.story({
  parameters: {
    docs: { ...advancedCodeDocs, story: { height: '560px' } },
  },

  render() {
    const period = { start: new Date(2027, 0, 4), end: new Date(2027, 1, 12) };
    const blockedDays = [
      { date: new Date(2027, 0, 4), message: 'Planleggingsdag' },
      { date: new Date(2027, 0, 12), message: 'Skriftlig eksamen' },
      { date: new Date(2027, 0, 14), message: 'Skriftlig eksamen' },
      { date: new Date(2027, 0, 19), message: 'Skriftlig eksamen' },
      { date: new Date(2027, 0, 21), message: 'Skriftlig eksamen' },
    ];

    const getError = (date: Date) => {
      if (!isWithinInterval(date, period)) {
        return 'Datoen er utenfor perioden. Velg en dato mellom 4. januar og 12. februar 2027.';
      }
      if (isWeekend(date)) {
        return 'Eksamen kan ikke holdes i helgen. Velg en hverdag.';
      }
      const blocked = blockedDays.find((day) => isSameDay(day.date, date));
      if (blocked) {
        return `${format(date, 'd. MMMM', { locale: nb })} kan ikke velges (${blocked.message.toLowerCase()}). Velg en annen dag.`;
      }
      return undefined;
    };

    const [text, setText] = useState('');
    const [showFormatError, setShowFormatError] = useState(false);

    const isComplete = /^\d{1,2}\.\d{1,2}\.\d{4}$/.test(text);
    const typedDate = parse(text, 'dd.MM.yyyy', new Date());
    const error = !isComplete
      ? showFormatError && text
        ? 'Skriv datoen som dd.mm.åååå, for eksempel 26.01.2027.'
        : undefined
      : !isValid(typedDate)
        ? 'Datoen finnes ikke. Sjekk dag og måned.'
        : getError(typedDate);
    const selected = isComplete && !error ? typedDate : null;

    return (
      <Field style={{ maxWidth: '28rem' }}>
        <Label>Dato for muntlig utsatt eksamen</Label>
        <Field.Description>
          Velg en hverdag mellom 4. januar og 12. februar 2027. Disse dagene kan
          ikke velges: 4. januar (planleggingsdag) og 12., 14., 19. og 21.
          januar (skriftlig eksamen).
        </Field.Description>
        <DatePicker
          value={text}
          selected={selected}
          onChangeRaw={(event) => {
            // Typing is handled here, so the input keeps what the user wrote
            if (!(event?.target instanceof HTMLInputElement)) return;
            setText(event.target.value);
            setShowFormatError(false);
          }}
          onChange={(date: Date | null, event?: SyntheticEvent) => {
            if (event?.target instanceof HTMLInputElement) return;
            setText(date ? format(date, 'dd.MM.yyyy') : '');
          }}
          onBlur={() => setShowFormatError(true)}
          // onBlur doesn't fire while the calendar is open
          onCalendarClose={() => setShowFormatError(true)}
          minDate={period.start}
          maxDate={period.end}
          openToDate={selected ?? period.start}
          filterDate={(date) => !isWeekend(date)}
          excludeDates={blockedDays}
          locale={nb}
          dateFormat="dd.MM.yyyy"
          chooseDayAriaLabelPrefix="Velg"
          disabledDayAriaLabelPrefix="Ikke tilgjengelig:"
          showPopperArrow={false}
          calendarClassName="uds-datepicker"
          portalId="uds-datepicker-portal"
          popperPlacement="bottom-start"
          placeholderText="dd.mm.åååå"
          customInput={<Input style={{ maxWidth: '10em' }} />}
          renderCustomHeader={CustomHeader}
          calendarContainer={CustomContainer}
        />
        {error && <ValidationMessage>{error}</ValidationMessage>}
        <Paragraph data-size="sm" aria-live="polite">
          {selected &&
            `Valgt dato: ${format(selected, 'EEEE d. MMMM yyyy', { locale: nb })}`}
        </Paragraph>
      </Field>
    );
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const popup = within(canvasElement.ownerDocument.body);
    const input = canvas.getByLabelText('Dato for muntlig utsatt eksamen');

    await step('Weekends and exam days cannot be selected', async () => {
      await userEvent.click(input);
      popup.getByRole('gridcell', {
        name: 'Ikke tilgjengelig: lørdag 9. januar 2027',
      });
      await userEvent.click(
        popup.getByRole('gridcell', {
          name: 'Ikke tilgjengelig: tirsdag 12. januar 2027',
        }),
      );
      expect(input).toHaveValue('');
    });

    await step('Selecting an available day confirms the date', async () => {
      await userEvent.click(
        popup.getByRole('gridcell', { name: 'Velg tirsdag 26. januar 2027' }),
      );
      expect(input).toHaveValue('26.01.2027');
      expect(
        canvas.getByText('Valgt dato: tirsdag 26. januar 2027'),
      ).toBeInTheDocument();
    });

    await step('Typing a blocked date explains why', async () => {
      await userEvent.clear(input);
      await userEvent.type(input, '14.01.2027');
      expect(
        canvas.getByText(
          '14. januar kan ikke velges (skriftlig eksamen). Velg en annen dag.',
        ),
      ).toBeInTheDocument();
      expect(input).toHaveValue('14.01.2027');
      expect(input).toHaveAttribute('aria-invalid', 'true');
      expect(canvas.queryByText(/^Valgt dato/)).not.toBeInTheDocument();
      await userEvent.keyboard('{Escape}');
    });
  },
});

export const Heldagsprove = meta.story({
  name: 'Heldagsprøve',
  parameters: {
    docs: { ...advancedCodeDocs, story: { height: '600px' } },
  },

  render() {
    const period = { start: new Date(2027, 0, 4), end: new Date(2027, 1, 12) };
    const plannedTests = [
      { date: '2027-01-13', holidayName: 'Heldagsprøve i matematikk' },
      { date: '2027-01-21', holidayName: 'Prøve i engelsk' },
      { date: '2027-01-26', holidayName: 'Prøve i naturfag' },
      { date: '2027-02-03', holidayName: 'Heldagsprøve i samfunnskunnskap' },
    ];

    const getError = (date: Date) => {
      if (!isWithinInterval(date, period)) {
        return 'Datoen er utenfor perioden. Velg en dato mellom 4. januar og 12. februar 2027.';
      }
      if (isWeekend(date)) {
        return 'Heldagsprøven kan ikke være i helgen. Velg en hverdag.';
      }
      return undefined;
    };

    const [text, setText] = useState('');
    const [showFormatError, setShowFormatError] = useState(false);

    const isComplete = /^\d{1,2}\.\d{1,2}\.\d{4}$/.test(text);
    const typedDate = parse(text, 'dd.MM.yyyy', new Date());
    const error = !isComplete
      ? showFormatError && text
        ? 'Skriv datoen som dd.mm.åååå, for eksempel 26.01.2027.'
        : undefined
      : !isValid(typedDate)
        ? 'Datoen finnes ikke. Sjekk dag og måned.'
        : getError(typedDate);
    const selected = isComplete && !error ? typedDate : null;
    const testOnSelectedDay =
      selected &&
      plannedTests.find((test) => test.date === format(selected, 'yyyy-MM-dd'));

    return (
      <Field style={{ maxWidth: '28rem' }}>
        <Label>Dato for heldagsprøve i norsk</Label>
        <Field.Description>
          Velg en hverdag mellom 4. januar og 12. februar 2027. På dager med
          prikk har klassen allerede prøve: 13. januar (matematikk), 21. januar
          (engelsk), 26. januar (naturfag) og 3. februar (samfunnskunnskap).
        </Field.Description>
        <DatePicker
          value={text}
          selected={selected}
          onChangeRaw={(event) => {
            // Typing is handled here, so the input keeps what the user wrote
            if (!(event?.target instanceof HTMLInputElement)) return;
            setText(event.target.value);
            setShowFormatError(false);
          }}
          onChange={(date: Date | null, event?: SyntheticEvent) => {
            if (event?.target instanceof HTMLInputElement) return;
            setText(date ? format(date, 'dd.MM.yyyy') : '');
          }}
          onBlur={() => setShowFormatError(true)}
          // onBlur doesn't fire while the calendar is open
          onCalendarClose={() => setShowFormatError(true)}
          minDate={period.start}
          maxDate={period.end}
          openToDate={selected ?? period.start}
          filterDate={(date) => !isWeekend(date)}
          holidays={plannedTests}
          locale={nb}
          dateFormat="dd.MM.yyyy"
          chooseDayAriaLabelPrefix="Velg"
          disabledDayAriaLabelPrefix="Ikke tilgjengelig:"
          showPopperArrow={false}
          calendarClassName="uds-datepicker"
          portalId="uds-datepicker-portal"
          popperPlacement="bottom-start"
          placeholderText="dd.mm.åååå"
          customInput={<Input style={{ maxWidth: '10em' }} />}
          renderCustomHeader={CustomHeader}
          calendarContainer={CustomContainer}
        />
        {error && <ValidationMessage>{error}</ValidationMessage>}
        <Paragraph data-size="sm" aria-live="polite">
          {selected &&
            `Valgt dato: ${format(selected, 'EEEE d. MMMM yyyy', { locale: nb })}.`}
          {testOnSelectedDay &&
            ` Klassen har allerede ${testOnSelectedDay.holidayName.toLowerCase()} denne dagen.`}
        </Paragraph>
      </Field>
    );
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const popup = within(canvasElement.ownerDocument.body);
    const input = canvas.getByLabelText('Dato for heldagsprøve i norsk');

    await step(
      'Days with a planned test are marked and described',
      async () => {
        await userEvent.click(input);
        const testDay = popup.getByRole('gridcell', {
          name: 'Velg onsdag 13. januar 2027',
        });
        expect(testDay).toHaveAccessibleDescription(
          'Heldagsprøve i matematikk',
        );
      },
    );

    await step('Selecting a marked day tells what is planned', async () => {
      await userEvent.click(
        popup.getByRole('gridcell', { name: 'Velg onsdag 13. januar 2027' }),
      );
      expect(input).toHaveValue('13.01.2027');
      expect(
        canvas.getByText(
          'Valgt dato: onsdag 13. januar 2027. Klassen har allerede heldagsprøve i matematikk denne dagen.',
        ),
      ).toBeInTheDocument();
    });

    await step('Typing a free day only confirms the date', async () => {
      await userEvent.clear(input);
      await userEvent.type(input, '14.01.2027');
      expect(
        canvas.getByText('Valgt dato: torsdag 14. januar 2027.'),
      ).toBeInTheDocument();
    });

    await step('Marked days are also shown in the next month', async () => {
      await userEvent.click(popup.getByRole('button', { name: 'Neste måned' }));
      expect(
        popup.getByRole('gridcell', { name: 'Velg onsdag 3. februar 2027' }),
      ).toHaveAccessibleDescription('Heldagsprøve i samfunnskunnskap');
      await userEvent.keyboard('{Escape}');
    });
  },
});
