// Импортируем подключенные версии компонентов
import ConnectedInfo from "./Info";
import ConnectedFields from "./Fields";

// Экспортируем подключенные компоненты
export const Info = ConnectedInfo;
export const Fields = ConnectedFields;

// Экспортируем оригинальные компоненты для тестов
export { Info as InfoComponent } from "./Info";
export { Fields as FieldsComponent } from "./Fields";
