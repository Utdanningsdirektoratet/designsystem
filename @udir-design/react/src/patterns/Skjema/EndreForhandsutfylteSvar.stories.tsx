import { type CSSProperties, useId, useState } from 'react';
import preview from '.storybook/preview';
import { advancedCodeDocs } from '.storybook/utils/sourceTransformers';
import { Button } from 'src/components/button';
import { Field } from 'src/components/field';
import { Fieldset } from 'src/components/fieldset';
import { Input } from 'src/components/input';
import { Radio } from 'src/components/radio';
import { Select } from 'src/components/select';
import { Suggestion } from 'src/components/suggestion';
import { Textarea } from 'src/components/textarea';
import { Heading } from 'src/components/typography/heading';
import { Label } from 'src/components/typography/label';

const meta = preview.meta({
  title: 'patterns/Skjema/Endre forhåndsutfylte svar',
  tags: ['alpha', 'udir'],
  parameters: {
    componentOrigin: { originator: 'self' },
    docs: advancedCodeDocs,
    customStyles: {
      width: '100%',
      maxWidth: '50rem',
    },
  },
});

/**
 * When a prefilled answer changes, the original answer appears next to the field
 * as an additional `Field.Description` linked via `aria-describedby`.
 */
export const ShowChanges = meta.story({
  name: 'Vis endringer',
  render: () => {
    const cities = ['Bergen', 'Bodø', 'Oslo', 'Tromsø', 'Trondheim'];
    const languageOptions = [
      { value: 'nb', label: 'Bokmål' },
      { value: 'nn', label: 'Nynorsk' },
    ];
    const contactMethods = [
      { value: 'epost', label: 'E-post' },
      { value: 'sms', label: 'SMS' },
      { value: 'brev', label: 'Brev' },
    ];
    const notificationOptions = [
      { value: 'meldinger', label: 'Nye meldinger' },
      { value: 'frister', label: 'Frister som nærmer seg' },
      { value: 'nyhetsbrev', label: 'Nyhetsbrev' },
    ];
    const originalAnswers = {
      email: 'ola.nordmann@example.com',
      city: 'Bergen',
      writtenLanguage: 'nb',
      contactMethod: 'epost',
      notifications: ['meldinger', 'frister'],
      additionalInformation: '',
    };

    const [email, setEmail] = useState(originalAnswers.email);
    // Start with a different city to show what a change looks like.
    const [city, setCity] = useState('Oslo');
    const [writtenLanguage, setWrittenLanguage] = useState(
      originalAnswers.writtenLanguage,
    );
    const [contactMethod, setContactMethod] = useState(
      originalAnswers.contactMethod,
    );
    const [notifications, setNotifications] = useState(
      originalAnswers.notifications,
    );
    const [additionalInformation, setAdditionalInformation] = useState(
      originalAnswers.additionalInformation,
    );
    const contactChangeId = useId();

    const labelFor = (
      options: { value: string; label: string }[],
      value: string,
    ) => options.find((option) => option.value === value)?.label;

    const rowStyle: CSSProperties = {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      gap: 'var(--ds-size-2) var(--ds-size-4)',
    };
    const fieldStyle: CSSProperties = { flex: '0 1 18rem' };
    // Checkbox descriptions are smaller by default. Inherit the field's font
    // size to keep change notices consistent across fields.
    const checkboxDescriptionStyle: CSSProperties = { fontSize: 'inherit' };

    return (
      <form
        onSubmit={(event) => event.preventDefault()}
        style={{ display: 'grid', gap: 'var(--ds-size-6)' }}
      >
        <Heading level={2} data-size="xs">
          Kontakt og varsler
        </Heading>

        <Field>
          <Label>E-postadresse</Label>
          <Field.Description>
            Vi sender kvitteringer til denne adressen.
          </Field.Description>
          <div style={rowStyle}>
            <Input
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              style={fieldStyle}
            />
            {email !== originalAnswers.email && (
              <Field.Description>
                Endret fra: {originalAnswers.email || 'tomt felt'}
              </Field.Description>
            )}
          </div>
        </Field>

        <Field>
          <Label>By</Label>
          <div style={rowStyle}>
            <Suggestion
              selected={city}
              onSelectedChange={(item) => setCity(item?.value ?? '')}
              style={fieldStyle}
            >
              <Suggestion.Input />
              <Suggestion.Clear />
              <Suggestion.List>
                <Suggestion.Empty />
                {cities.map((name) => (
                  <Suggestion.Option key={name} label={name} value={name}>
                    {name}
                  </Suggestion.Option>
                ))}
              </Suggestion.List>
            </Suggestion>
            {city !== originalAnswers.city && (
              <Field.Description>
                Endret fra: {originalAnswers.city || 'tomt felt'}
              </Field.Description>
            )}
          </div>
        </Field>

        <Field>
          <Label>Målform</Label>
          <div style={rowStyle}>
            <Select
              value={writtenLanguage}
              onChange={(event) => setWrittenLanguage(event.target.value)}
              style={fieldStyle}
            >
              {languageOptions.map(({ value, label }) => (
                <Select.Option key={value} value={value}>
                  {label}
                </Select.Option>
              ))}
            </Select>
            {writtenLanguage !== originalAnswers.writtenLanguage && (
              <Field.Description>
                Endret fra:{' '}
                {labelFor(languageOptions, originalAnswers.writtenLanguage)}
              </Field.Description>
            )}
          </div>
        </Field>

        {/* Link the change notice to the whole group, not to an individual option. */}
        <Fieldset
          aria-describedby={
            contactMethod !== originalAnswers.contactMethod
              ? contactChangeId
              : undefined
          }
        >
          <Fieldset.Legend>Hvordan vil du bli kontaktet?</Fieldset.Legend>
          <Fieldset.Description>
            Vi kontakter deg bare om saker som gjelder eleven.
          </Fieldset.Description>
          {contactMethods.map(({ value, label }) => (
            <Radio
              key={value}
              label={label}
              name="kontakt"
              value={value}
              checked={contactMethod === value}
              onChange={() => setContactMethod(value)}
            />
          ))}
          {contactMethod !== originalAnswers.contactMethod && (
            <Fieldset.Description id={contactChangeId}>
              Endret fra:{' '}
              {labelFor(contactMethods, originalAnswers.contactMethod)}
            </Fieldset.Description>
          )}
        </Fieldset>

        <Fieldset>
          <Fieldset.Legend>Hva vil du ha varsler om?</Fieldset.Legend>
          {notificationOptions.map(({ value, label }) => {
            const isChecked = notifications.includes(value);
            const wasChecked = originalAnswers.notifications.includes(value);
            return (
              <Field key={value}>
                <Input
                  type="checkbox"
                  value={value}
                  checked={isChecked}
                  onChange={() =>
                    setNotifications(
                      isChecked
                        ? notifications.filter(
                            (notification) => notification !== value,
                          )
                        : [...notifications, value],
                    )
                  }
                />
                <div style={rowStyle}>
                  <Label>{label}</Label>
                  {isChecked !== wasChecked && (
                    <Field.Description style={checkboxDescriptionStyle}>
                      Endret
                    </Field.Description>
                  )}
                </div>
              </Field>
            );
          })}
        </Fieldset>

        <Field>
          <Label>Annen informasjon til skolen</Label>
          <div style={rowStyle}>
            <Textarea
              value={additionalInformation}
              onChange={(event) => setAdditionalInformation(event.target.value)}
              style={fieldStyle}
            />
            {additionalInformation !==
              originalAnswers.additionalInformation && (
              <Field.Description>
                Endret fra:{' '}
                {originalAnswers.additionalInformation || 'tomt felt'}
              </Field.Description>
            )}
          </div>
        </Field>

        <div>
          <Button type="submit">Lagre endringer</Button>
        </div>
      </form>
    );
  },
});

/**
 * The change notice wraps below the field when there isn't room beside it.
 */
export const TextBelowField = ShowChanges.extend({
  name: 'Tekst under feltet',
  parameters: {
    customStyles: { maxWidth: '22rem' },
  },
});
