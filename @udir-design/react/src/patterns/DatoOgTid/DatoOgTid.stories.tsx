import { format, getISOWeek } from 'date-fns';
import { nb } from 'date-fns/locale/nb';
import { useId, useState } from 'react';
import { expect, userEvent, within } from 'storybook/test';
import preview from '.storybook/preview';
import { advancedCodeDocs } from '.storybook/utils/sourceTransformers';
import { Field } from '../../components/field';
import { Fieldset } from '../../components/fieldset';
import { Link } from '../../components/link';
import { Radio } from '../../components/radio';
import { Select } from '../../components/select';
import { Textfield } from '../../components/textfield';
import { Label } from '../../components/typography/label';
import { Paragraph } from '../../components/typography/paragraph';
import { ValidationMessage } from '../../components/typography/validationMessage';

const meta = preview.meta({
  title: 'Patterns/Dato og tid',
  tags: ['alpha', 'udir'],
  parameters: {
    componentOrigin: {
      originator: 'digdir',
      details: (
        <>
          Tekst og eksempler er tilpasset Udir.{' '}
          <Link href="https://designsystemet.no/no/patterns/date-and-time">
            Se Digdirs mønster om dato og tid.
          </Link>
        </>
      ),
    },
    layout: 'centered',
  },
});

export const KnownDates = meta.story({
  parameters: { docs: advancedCodeDocs },

  render() {
    type DateParts = { day: string; month: string; year: string };

    // Accepts "5" and "05" for day and month, and "90" and "1990" for year
    const parseBirthDate = ({ day, month, year }: DateParts) => {
      const missing = [!day && 'dag', !month && 'måned', !year && 'år'].filter(
        (part) => part !== false,
      );
      if (missing.length > 0) {
        const parts = new Intl.ListFormat('nb').format(missing);
        return { error: `Skriv inn ${parts}.` };
      }
      if (!/^\d{1,2}$/.test(day) || +day < 1 || +day > 31) {
        return { error: 'Dag må være et tall fra 1 til 31.' };
      }
      if (!/^\d{1,2}$/.test(month) || +month < 1 || +month > 12) {
        return { error: 'Måned må være et tall fra 1 til 12.' };
      }
      if (!/^(\d{2}|\d{4})$/.test(year)) {
        return {
          error:
            'Skriv året med fire eller to siffer, for eksempel 1987 eller 87.',
        };
      }
      const today = new Date();
      const currentYear = today.getFullYear();
      const fullYear =
        year.length === 4
          ? +year
          : +year + (+year > currentYear % 100 ? 1900 : 2000);
      const date = new Date(fullYear, +month - 1, +day);
      if (date.getMonth() !== +month - 1) {
        const monthName = format(new Date(fullYear, +month - 1), 'MMMM', {
          locale: nb,
        });
        const daysInMonth = new Date(fullYear, +month, 0).getDate();
        return {
          error: `Datoen finnes ikke. Det er bare ${daysInMonth} dager i ${monthName} ${fullYear}.`,
        };
      }
      if (fullYear < 1900) {
        return { error: 'Sjekk året. Det kan ikke være før 1900.' };
      }
      if (date > today) {
        return { error: 'Fødselsdatoen kan ikke være frem i tid.' };
      }
      return { date };
    };

    const [parts, setParts] = useState<DateParts>({
      day: '',
      month: '',
      year: '',
    });
    const [result, setResult] = useState<{ error?: string; date?: Date }>({});

    const update = (key: keyof DateParts, value: string) => {
      const next = { ...parts, [key]: value };
      setParts(next);
      // Remove the error as soon as it is fixed, but don't show new errors while the user types
      if (result.error && parseBirthDate(next).date) {
        setResult({});
      }
    };

    // The fields don't notice a ValidationMessage outside themselves, so link it to each input
    const errorId = useId();
    const errorProps = result.error
      ? { 'aria-invalid': true, 'aria-describedby': errorId }
      : {};

    return (
      <Fieldset
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) {
            setResult(parseBirthDate(parts));
          }
        }}
      >
        <Fieldset.Legend data-size="lg">Når ble du født?</Fieldset.Legend>
        <Fieldset.Description>For eksempel 24 7 1987</Fieldset.Description>
        <div style={{ display: 'flex', gap: 'var(--ds-size-6)' }}>
          <Textfield
            label="Dag"
            style={{ maxWidth: '3.5em' }}
            autoComplete="bday-day"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={2}
            value={parts.day}
            onChange={(event) => update('day', event.target.value.trim())}
            {...errorProps}
          />
          <Textfield
            label="Måned"
            style={{ maxWidth: '3.5em' }}
            autoComplete="bday-month"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={2}
            value={parts.month}
            onChange={(event) => update('month', event.target.value.trim())}
            {...errorProps}
          />
          <Textfield
            label="År"
            style={{ maxWidth: '6.5em' }}
            autoComplete="bday-year"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={4}
            value={parts.year}
            onChange={(event) => update('year', event.target.value.trim())}
            {...errorProps}
          />
        </div>
        {result.error && (
          <ValidationMessage id={errorId}>{result.error}</ValidationMessage>
        )}
        {result.date && (
          <Paragraph>
            Fødselsdato: {format(result.date, 'd. MMMM yyyy', { locale: nb })}
          </Paragraph>
        )}
      </Fieldset>
    );
  },

  async play({ canvasElement, step }) {
    const canvas = within(canvasElement);
    const day = canvas.getByRole('textbox', { name: 'Dag' });
    const month = canvas.getByRole('textbox', { name: 'Måned' });
    const year = canvas.getByRole('textbox', { name: 'År' });

    await step(
      'A date that does not exist explains what is wrong',
      async () => {
        await userEvent.type(day, '30');
        await userEvent.type(month, '2');
        await userEvent.type(year, '1990');
        await userEvent.tab();
        await expect(
          await canvas.findByText(
            'Datoen finnes ikke. Det er bare 28 dager i februar 1990.',
          ),
        ).toBeVisible();
        await expect(day).toHaveAttribute('aria-invalid', 'true');
        await expect(day).toHaveAccessibleDescription(
          expect.stringContaining('Datoen finnes ikke'),
        );
      },
    );

    await step('Fixing the day removes the error at once', async () => {
      await userEvent.clear(day);
      await userEvent.type(day, '5');
      await expect(
        canvas.queryByText(/Datoen finnes ikke/),
      ).not.toBeInTheDocument();
    });

    await step('A two-digit year is read as a full year', async () => {
      await userEvent.clear(year);
      await userEvent.type(year, '90');
      await userEvent.tab();
      await expect(
        await canvas.findByText('Fødselsdato: 5. februar 1990'),
      ).toBeVisible();
    });

    await userEvent.clear(day);
    await userEvent.clear(month);
    await userEvent.clear(year);
  },
});

export const PredefinedOptions1 = meta.story({
  render() {
    return (
      <Fieldset>
        <Fieldset.Legend>
          Når vil du delta på webinaret om nye læreplaner?
        </Fieldset.Legend>
        <Fieldset.Description>
          Velg blant de neste fem webinarene, eller finn et senere tidspunkt.
        </Fieldset.Description>
        <Radio
          label="Tirsdag 2. feb. kl. 10:00"
          value="2027-02-02T10:00"
          name="webinarTime"
        />
        <Radio
          label="Tirsdag 2. feb. kl. 14:00"
          value="2027-02-02T14:00"
          name="webinarTime"
        />
        <Radio
          label="Torsdag 4. feb. kl. 13:30"
          value="2027-02-04T13:30"
          name="webinarTime"
        />
        <Radio
          label="Tirsdag 9. feb. kl. 09:00"
          value="2027-02-09T09:00"
          name="webinarTime"
        />
        <Radio
          label="Torsdag 11. feb. kl. 12:00"
          value="2027-02-11T12:00"
          name="webinarTime"
        />
        <Link
          href="#la-brukerne-begrense-utvalget"
          style={{ display: 'flex', marginTop: 'var(--ds-size-6)' }}
        >
          Finn webinarer lenger frem i tid
        </Link>
      </Fieldset>
    );
  },
});

export const PredefinedOptions2 = meta.story({
  parameters: { docs: advancedCodeDocs },

  render() {
    const availableTimes = [
      '2027-02-08T09:00',
      '2027-02-09T10:00',
      '2027-02-11T12:30',
      '2027-02-23T08:30',
      '2027-02-23T12:00',
      '2027-02-24T15:00',
      '2027-03-01T10:30',
      '2027-03-02T13:00',
      '2027-03-04T09:00',
      '2027-03-12T14:30',
      '2027-03-17T13:30',
      '2027-03-23T15:00',
      '2027-03-26T10:00',
      '2027-04-08T12:00',
    ].map((time) => new Date(time));

    const [week, setWeek] = useState('');
    const [day, setDay] = useState('tirsdag');
    const [hours, setHours] = useState('');

    const [fromHour, toHour] = hours.split('-').map(Number);
    const matches = availableTimes.filter(
      (time) =>
        (!week || getISOWeek(time) === Number(week)) &&
        (!day || format(time, 'EEEE', { locale: nb }) === day) &&
        (!hours || (time.getHours() >= fromHour && time.getHours() < toHour)),
    );

    return (
      <Fieldset>
        <Fieldset.Legend data-size="lg">
          Når vil du ha veiledningssamtale?
        </Fieldset.Legend>
        <Fieldset.Description>
          Vi viser bare uker med ledige tidspunkter. Foretrekker du tirsdager,
          kan du velge en bestemt ukedag i stedet for uke. Da vises alle ledige
          tidspunkter på tirsdager fremover.
        </Fieldset.Description>
        <div
          style={{
            display: 'flex',
            gap: 'var(--ds-size-6)',
            flexWrap: 'wrap',
          }}
        >
          <Field>
            <Label>Velg foretrukket uke</Label>
            <Select value={week} onChange={(e) => setWeek(e.target.value)}>
              <Select.Option value="">Alle uker</Select.Option>
              <Select.Option value="6">Uke 6 (8.–14. feb.)</Select.Option>
              <Select.Option value="8">Uke 8 (22.–28. feb.)</Select.Option>
              <Select.Option value="9">Uke 9 (1.–7. mars)</Select.Option>
              <Select.Option value="10">Uke 10 (8.–14. mars)</Select.Option>
              <Select.Option value="11">Uke 11 (15.–21. mars)</Select.Option>
              <Select.Option value="12">Uke 12 (22.–28. mars)</Select.Option>
              <Select.Option value="14">Uke 14 (5.–11. april)</Select.Option>
            </Select>
          </Field>
          <Field>
            <Label>Velg foretrukket dag</Label>
            <Select value={day} onChange={(e) => setDay(e.target.value)}>
              <Select.Option value="">Alle dager</Select.Option>
              <Select.Option value="mandag">Mandag</Select.Option>
              <Select.Option value="tirsdag">Tirsdag</Select.Option>
              <Select.Option value="onsdag">Onsdag</Select.Option>
              <Select.Option value="torsdag">Torsdag</Select.Option>
              <Select.Option value="fredag">Fredag</Select.Option>
            </Select>
          </Field>
          <Field>
            <Label>Velg foretrukket klokkeslett</Label>
            <Select value={hours} onChange={(e) => setHours(e.target.value)}>
              <Select.Option value="">Hele dagen</Select.Option>
              <Select.Option value="8-11">Mellom 08:00 og 11:00</Select.Option>
              <Select.Option value="11-14">Mellom 11:00 og 14:00</Select.Option>
              <Select.Option value="14-16">Mellom 14:00 og 16:00</Select.Option>
            </Select>
          </Field>
        </div>
        <Fieldset style={{ marginTop: 'var(--ds-size-6)' }}>
          <Fieldset.Legend>Velg et av de ledige tidspunktene</Fieldset.Legend>
          <Fieldset.Description aria-live="polite">
            {matches.length
              ? `${matches.length} ledige tidspunkter`
              : 'Ingen ledige tidspunkter passer med valgene dine. Prøv en annen uke, dag eller et annet klokkeslett.'}
          </Fieldset.Description>
          {matches.map((time) => {
            const label = format(time, "EEEE d. MMM 'kl.' HH:mm", {
              locale: nb,
            });
            return (
              <Radio
                key={time.toISOString()}
                label={label[0].toUpperCase() + label.slice(1)}
                value={time.toISOString()}
                name="meetingTime"
              />
            );
          })}
        </Fieldset>
      </Fieldset>
    );
  },
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement);
    const select = (label: string, value: string) =>
      userEvent.selectOptions(canvas.getByLabelText(label), value);

    await step('Tuesdays are shown by default', async () => {
      expect(canvas.getAllByRole('radio')).toHaveLength(5);
    });

    await step('Choosing a week and time narrows the list', async () => {
      await select('Velg foretrukket dag', '');
      await select('Velg foretrukket uke', '8');
      expect(canvas.getAllByRole('radio')).toHaveLength(3);
      await select('Velg foretrukket klokkeslett', '14-16');
      expect(canvas.getAllByRole('radio')).toHaveLength(1);
      expect(
        canvas.getByRole('radio', { name: 'Onsdag 24. feb. kl. 15:00' }),
      ).toBeInTheDocument();
    });

    await step('No matches explains what to do', async () => {
      await select('Velg foretrukket dag', 'tirsdag');
      expect(canvas.queryAllByRole('radio')).toHaveLength(0);
      expect(
        canvas.getByText(/^Ingen ledige tidspunkter passer/),
      ).toBeInTheDocument();
    });
  },
});

export const NearFuturePast = meta.story({
  render() {
    return (
      <Textfield
        label="Når er fristen for oppmelding til eksamen?"
        type="date"
        style={{ maxWidth: '14em' }}
      />
    );
  },
});

export const StartEndDate = meta.story({
  parameters: { docs: advancedCodeDocs },

  render() {
    const [start, setStart] = useState('');
    const [end, setEnd] = useState('');
    const [lastChanged, setLastChanged] = useState<'start' | 'end'>();
    const [errorField, setErrorField] = useState<'start' | 'end'>();

    // ISO dates (yyyy-mm-dd) can be compared as strings
    const isInvalid = (from: string, to: string) => !!from && !!to && to < from;

    const change = (field: 'start' | 'end', value: string) => {
      const next = { start, end, [field]: value };
      if (field === 'start') setStart(value);
      else setEnd(value);
      setLastChanged(field);
      // Changing either date can fix the error, regardless of which field shows it
      if (errorField && !isInvalid(next.start, next.end)) {
        setErrorField(undefined);
      }
    };

    // Validate on blur, since Chrome sends change events while users browse months in the picker
    const validate = () => {
      setErrorField(isInvalid(start, end) ? lastChanged : undefined);
    };

    return (
      <Fieldset>
        <Fieldset.Legend data-size="lg">
          Når skal skolen gjennomføre nasjonale prøver?
        </Fieldset.Legend>
        <Fieldset.Description>
          Oppgi første og siste dag skolen gjennomfører prøvene
        </Fieldset.Description>
        <div
          style={{
            display: 'flex',
            gap: 'var(--ds-size-6)',
            flexWrap: 'wrap',
          }}
        >
          <Textfield
            label="Startdato"
            type="date"
            style={{ width: '12rem' }}
            value={start}
            onChange={(event) => change('start', event.target.value)}
            onBlur={validate}
            error={
              errorField === 'start' &&
              'Startdatoen kan ikke være etter sluttdatoen.'
            }
          />
          <Textfield
            label="Sluttdato"
            type="date"
            style={{ width: '12rem' }}
            value={end}
            onChange={(event) => change('end', event.target.value)}
            onBlur={validate}
            error={
              errorField === 'end' &&
              'Sluttdatoen kan ikke være før startdatoen.'
            }
          />
        </div>
      </Fieldset>
    );
  },

  async play({ canvasElement, step }) {
    const canvas = within(canvasElement);
    const start = canvas.getByLabelText('Startdato');
    const end = canvas.getByLabelText('Sluttdato');

    await step('An end date before the start date shows an error', async () => {
      await userEvent.type(start, '2027-03-10');
      await userEvent.type(end, '2027-03-08');
      await userEvent.tab();
      await expect(
        await canvas.findByText('Sluttdatoen kan ikke være før startdatoen.'),
      ).toBeVisible();
      await expect(end).toHaveAttribute('aria-invalid', 'true');
    });

    await step('Fixing the start date also removes the error', async () => {
      await userEvent.clear(start);
      await userEvent.type(start, '2027-03-01');
      await expect(
        canvas.queryByText('Sluttdatoen kan ikke være før startdatoen.'),
      ).not.toBeInTheDocument();
    });

    await step(
      'A start date after the end date shows the error on start',
      async () => {
        await userEvent.clear(start);
        await userEvent.type(start, '2027-03-12');
        await userEvent.tab();
        await expect(
          await canvas.findByText(
            'Startdatoen kan ikke være etter sluttdatoen.',
          ),
        ).toBeVisible();
        await expect(start).toHaveAttribute('aria-invalid', 'true');
      },
    );

    await userEvent.clear(start);
    await userEvent.clear(end);
  },
});

export const StartEndTime = meta.story({
  render() {
    return (
      <Fieldset>
        <Fieldset.Legend data-size="lg">Når foregår eksamen?</Fieldset.Legend>
        <Fieldset.Description>Oppgi start- og sluttid</Fieldset.Description>
        <div style={{ display: 'flex', gap: 'var(--ds-size-6)' }}>
          <Textfield label="Fra kl." type="time" style={{ minWidth: '7rem' }} />
          <Textfield label="Til kl." type="time" style={{ minWidth: '7rem' }} />
        </div>
      </Fieldset>
    );
  },
});

export const ApproximateDate = meta.story({
  render() {
    const months = [
      'Januar',
      'Februar',
      'Mars',
      'April',
      'Mai',
      'Juni',
      'Juli',
      'August',
      'September',
      'Oktober',
      'November',
      'Desember',
    ];
    const years = Array.from({ length: 37 }, (_, index) => 2026 - index);

    return (
      <Fieldset>
        <Fieldset.Legend data-size="lg">
          Når fullførte du videregående opplæring?
        </Fieldset.Legend>
        <Fieldset.Description>
          Oppgi omtrentlig tidspunkt. Velg «Vet ikke» hvis du ikke husker
          måneden.
        </Fieldset.Description>
        <div
          style={{
            display: 'flex',
            gap: 'var(--ds-size-6)',
            flexWrap: 'wrap',
          }}
        >
          <Field>
            <Label>Måned</Label>
            <Select defaultValue="">
              <Select.Option value="" disabled>
                Velg måned …
              </Select.Option>
              <Select.Option value="vet-ikke">Vet ikke</Select.Option>
              {months.map((month) => (
                <Select.Option key={month} value={month.toLowerCase()}>
                  {month}
                </Select.Option>
              ))}
            </Select>
          </Field>
          <Field>
            <Label>År</Label>
            <Select defaultValue="">
              <Select.Option value="" disabled>
                Velg år …
              </Select.Option>
              {years.map((year) => (
                <Select.Option key={year} value={year}>
                  {year}
                </Select.Option>
              ))}
            </Select>
          </Field>
        </div>
      </Fieldset>
    );
  },
});

export const RelativeDate = meta.story({
  render() {
    return (
      <Field>
        <Label>Når vil du ha påminnelse om eksamensdagen?</Label>
        <Field.Description>
          Eksamen er tirsdag 18. mai 2027 kl. 09:00
        </Field.Description>
        <Select defaultValue="1 dag før" style={{ maxWidth: '12rem' }}>
          <Select.Option value="1 time før">1 time før</Select.Option>
          <Select.Option value="2 timer før">2 timer før</Select.Option>
          <Select.Option value="1 dag før">1 dag før</Select.Option>
          <Select.Option value="2 dager før">2 dager før</Select.Option>
          <Select.Option value="3 dager før">3 dager før</Select.Option>
          <Select.Option value="1 uke før">1 uke før</Select.Option>
        </Select>
      </Field>
    );
  },
});
