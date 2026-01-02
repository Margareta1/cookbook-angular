export type AlertType = 'success' | 'error';

export interface AlertMessage {
  type: AlertType;
  text: string;
}
