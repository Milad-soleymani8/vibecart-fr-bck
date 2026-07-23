export type FieldType =
  | "text"
  | "textarea"
  | "number"
  | "checkbox"
  | "url"
  | "select"
  | "date";

export interface FieldConfig<T> {
  key: keyof T;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: { label: string; value: string }[];
}

export interface ColumnConfig<T> {
  key: keyof T;
  label: string;
  render?: (item: T) => React.ReactNode;
}
