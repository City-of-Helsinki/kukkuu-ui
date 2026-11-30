import * as React from 'react';
import { Checkbox, CheckboxProps } from 'hds-react';
import { useField } from 'formik';
import { useTranslation } from 'react-i18next';
import classNames from 'classnames';

import styles from './checkboxField.module.scss';

type Props = {
  name: string;
  hideErrorText?: boolean;
} & CheckboxProps;

function CheckboxField({
  name,
  onChange,
  className,
  hideErrorText = false,
  ...rest
}: Props) {
  const { t } = useTranslation();
  const [field, meta] = useField({ name });
  const isInvalid = Boolean(meta.touched && meta.error);
  const errorText =
    !hideErrorText && isInvalid ? t(meta.error || '') : undefined;

  // NOTE: It seems like the onChange handlers of the useInput
  // and the custom implementation needs to be combined
  // with a new yet another handler.
  const onChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    field.onChange(e);
    if (onChange) {
      onChange(e);
    }
  };

  return (
    <div>
      <Checkbox
        {...rest}
        {...field}
        className={classNames(styles.checkboxField, className)}
        type="checkbox"
        checked={Boolean(field.value)}
        errorText={errorText}
        aria-invalid={isInvalid || undefined}
        onChange={onChangeHandler}
      />
    </div>
  );
}

export default CheckboxField;
